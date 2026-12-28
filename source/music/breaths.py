"""用原專案標記的 CC0 鼾聲製作角色音庫和八關純鼾聲伴奏。
在 source 執行 python music/breaths.py [關卡編號]。只用本機資料、NumPy、SciPy 和 FFmpeg。
"""
from pathlib import Path
from functools import lru_cache
import sys, json, subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from scipy.ndimage import uniform_filter1d

ROOT=Path(__file__).resolve().parents[1]
A=ROOT/'dist/a' if (ROOT/'dist/a').is_dir() else ROOT.parent/'a'
D=Path(__file__).with_suffix('')
SR=44100
# 檔名、起訖秒數、強烈顎動的位置
TAKE={
    'deep':('3-151557-B',1.51,2.99,2.32),
    'burr':('2-52001-B',.09,1.58,.86),
    'rough':('2-52001-B',3.13,4.85,3.4),
    'soft':('1-20545-A',.015,.98,.44),
    'hum':('4-183882-B',.415,1.74,1.08),
    'nose':('4-183882-A',.12,1.28,.62),
    'rasp':('5-233312-A',3.21,4.52,3.93),
    'pup':('5-234145-A',2.28,3.24,2.32),
    'high':('5-244459-A',1.45,2.28,1.59),
    'puff':('5-244459-A',3.95,4.57,4.20),
    'low':('3-151557-A',1.85,3.,2.12)
}
# 每關旋律固定同一個八度位移，保留跨樂句的所有音程。
OCT=[0,-12,0,12,-12,0,0,0,0]
CAST=[None,('deep','hum','high'),('low','hum','rasp','high'),
      ('burr','deep','rough','pup'),('deep','nose','high','pup'),
      ('low','rasp','hum','high'),('hum','low','high','puff'),
      ('deep','burr','hum','rasp'),('rasp','rough','hum','pup')]
def norm(x):
    return x/max(1e-7,np.mean(x*x)**.5)
def bp(x,lo,hi):
    return sosfilt(butter(2,[lo,hi],btype='bandpass',output='sos',fs=SR),x)
def rms(x,w):
    return np.sqrt(np.maximum(1e-10,uniform_filter1d(x*x,round(SR*w))))
def edge(t,a,d,r):
    return np.sin(.5*np.pi*np.clip(t/a,0,1))*np.sin(.5*np.pi*np.clip((d-t)/r,0,1))**2
@lru_cache(None)
def raw(name):
    f,a,b,k=TAKE[name]
    rate,x=wavfile.read(D/(f+'-28.wav'))
    assert rate==SR and x.ndim==1
    return norm(bp(x.astype(float)[round(a*rate):round(b*rate)],75,7500)),k-a
def take(name,d,seed,body=False):
    x,core=raw(name)
    t=np.arange(round(d*SR))/SR
    # 保留起音、顎動及吸吐間的變化。短音取發聲最清楚的部分。
    rng=np.random.default_rng(seed)
    start=core+rng.uniform(-.084,.056) if not body else core-min(.32,d*.38)+rng.uniform(-.12,.05)
    start=max(.003,min(start,len(x)/SR-.26))
    n=len(x)-1
    p=(start+t*rng.uniform(.94,1.045))*SR
    w=np.interp(n-abs(p%(2*n)-n),np.arange(len(x)),x)
    # 長音的吸氣有強弱，快速脈動不壓平。
    return norm(w/np.maximum(.34,rms(w,.075))**.64)
def voiced(w,m,seed):
    # 依每 18ms 鼾聲的頻譜，在原譜音高及倍頻取樣，再套回該口呼嚕的快速顎動。
    # 不混入任何樂器錄音，穩定基頻可避免鼻哨蓋過旋律。
    t=np.arange(len(w))/SR
    f=440*2**((m-69)/12)
    h=np.arange(1,min(15,int(6000/f)+1))
    hop=800; win=1536
    spectrum=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(
        np.pad(w,win//2,mode='reflect'),win)[::hop]*np.hanning(win),axis=1))
    ix=np.round(h*f*win/SR).astype(int)
    power=np.sqrt(spectrum[:,ix-1]**2+spectrum[:,ix]**2+spectrum[:,ix+1]**2)
    color=(power/(power.mean(axis=1,keepdims=True)+1e-6)+.15)**.57
    color*=h**(-.86)
    color[:,0]=1.6
    color[:,1:]=np.minimum(color[:,1:],.93)
    p=np.arange(len(color))*hop/SR
    v=np.zeros_like(w)
    # 嘴型只在起音稍微往上滑，之後保持音高。
    phase=2*np.pi*f*(t+.0010*np.exp(-t/.009))
    for j,u in enumerate(h):
        v+=np.interp(t,p,color[:,j])*np.sin(u*phase+u*u*.18+seed*.67)
    env=np.clip(rms(w,.004)/np.maximum(.28,rms(w,.055)),.10,2.0)
    return norm(v*(.48+.52*env)*np.clip(rms(w,.042),.4,1.6)**.42)
def throat(name,m,d,seed,role='solo'):
    w=take(name,d,seed,role=='bass')
    t=np.arange(len(w))/SR
    v=voiced(w,m,seed)
    # 實際錄音中喉頭顫動與鼻腔毛邊完整保留。低音保留更大比例的原始呼吸。
    dry=norm(bp(w,155 if role=='bass' else 330,6000))
    if role=='bass':
        z=.74*v+1.09*dry
    elif role=='chord':
        z=v+.62*dry
    else:
        z=v+dry*(.59+.48*np.exp(-t/.049))
    z=norm(np.tanh(z*.30))
    return z*edge(t,.008 if role!='chord' else .014,d,min(.076,d*.27))
def encode(path,x,bitrate=128):
    x=np.ascontiguousarray(x,dtype='<f4')
    x[round(.05*SR)]=.99
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
        '-ac',str(1 if x.ndim==1 else x.shape[1]),'-i','-','-c:a','libmp3lame',
        '-b:a',str(bitrate)+'k',str(path)],input=x.tobytes(),check=True)
def song(n):
    m=json.loads((A/f'm{n}.json').read_text())
    b=np.arange(0,m['beats']+16,1/48)
    bpm=np.interp(b,*zip(*m['tempo']))
    tt=np.r_[0,np.cumsum(60/bpm[:-1]/48)]
    return m,lambda x: float(np.interp(x,b,tt))
def lead(n):
    s,T=song(n)
    lengths={}
    for b,d,m,v in s['mel']:
        key=m+OCT[n]
        lengths[key]=max(lengths.get(key,0),round(min(2.35,max(.70,T(b+d)-T(b)+.1)),3))
    clips=[np.zeros(round(.1*SR))];offset=len(clips[0])
    meta={'tr':[[0,OCT[n]]],'s':{},'air':{}}
    for i,name in enumerate(CAST[n]):
        notes=meta['s'][i]=[]
        for key,d in sorted(lengths.items()):
            w=throat(name,key,d,100*n+key+i*9)
            notes.append([key,offset/SR,len(w)/SR])
            clip=np.r_[w*.143,np.zeros(1323)]
            clips.append(clip);offset+=len(clip)
        w=take(name,.42,n*8+i)
        w=norm(bp(w,170,5800))*edge(np.arange(len(w))/SR,.005,.42,.09)
        meta['air'][i]=[offset/SR,.42]
        clips.append(np.r_[np.tanh(w*.19)*.68,np.zeros(1323)]);offset+=len(clips[-1])
    encode(A/f'breath{n}.mp3',np.concatenate(clips),112)
    (A/f'breath{n}.json').write_text(json.dumps(meta,separators=(',',':')))
    print(n,len(lengths),'pitches',round(offset/SR,2),'s',flush=True)
if __name__=='__main__':
    for n in map(int,sys.argv[1:] or range(1,9)):
        lead(n)
