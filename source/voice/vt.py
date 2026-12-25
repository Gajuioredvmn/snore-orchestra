# 語音服務、聽寫核對、量測
import io,json,os,re,time,urllib.request,uuid,numpy as np,soundfile as sf
V='/home/claude/vo'
def post(url,fields,files=None,timeout=900):
    b='----'+uuid.uuid4().hex; body=b''
    for k,v in fields.items(): body+=f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
    for k,(n,d) in (files or {}).items(): body+=f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{n}"\r\nContent-Type: audio/wav\r\n\r\n'.encode()+d+b'\r\n'
    body+=f'--{b}--\r\n'.encode(); r=urllib.request.Request(url,body,{'Content-Type':'multipart/form-data; boundary='+b})
    op=urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with op.open(r,timeout=timeout) as f: return f.read()
def say(text,ref=None,seed=1,port=9931,n=None,**kw):
    f=dict(input=text,seed=seed,**kw)
    if n: f['n_predict']=n
    fs={'speaker_ref':('ref.wav',open(ref,'rb').read())} if ref else None
    for k in range(4):
        try: w,sr=sf.read(io.BytesIO(post(f'http://127.0.0.1:{port}/tts',f,fs)),dtype='float32'); return (w if w.ndim==1 else w.mean(1)),sr
        except Exception as e:
            if k==3: raise
            time.sleep(6)
_asr=None
def asr():
    global _asr
    if _asr is None:
        import sherpa_onnx as S; d=V+'/m/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17/'
        _asr=S.OfflineRecognizer.from_sense_voice(model=d+'model.int8.onnx',tokens=d+'tokens.txt',num_threads=1,use_itn=False,language='zh')
    return _asr
def to16(w,sr):
    from scipy.signal import resample_poly; from math import gcd; g=gcd(int(sr),16000); return resample_poly(w,16000//g,int(sr)//g).astype('float32')
def hear(w,sr):
    r=asr(); s=r.create_stream(); x=to16(w,sr); x=np.concatenate([np.zeros(4800,'float32'),x,np.zeros(4800,'float32')]); s.accept_waveform(16000,x); r.decode_stream(s); q=s.result; return q.text,getattr(q,'emotion',''),getattr(q,'event','')
from pypinyin import lazy_pinyin,Style
def py(t,tone=True): return lazy_pinyin(re.sub(r'[^\u4e00-\u9fff]','',t),style=Style.TONE3 if tone else Style.NORMAL,neutral_tone_with_five=True)
def soft(L):
    o=[]
    for q in L:
        q=re.sub('^zh','z',q); q=re.sub('^ch','c',q); q=re.sub('^sh','s',q); q=re.sub('^r','l',q); q=re.sub(r'(i|e)ng(\d?)$',r'\1n\2',q); o.append(q)
    return o
def dist(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        p,d[0]=d[0],i
        for j,y in enumerate(b,1): p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(x!=y))
    return d[-1]
def per(t,h): a,b=soft(py(t,False)),soft(py(h,False)); return dist(a,b)/max(1,len(a))
def f0(w,sr):
    import pyworld as pw; x=to16(w,sr).astype('float64'); f,t=pw.harvest(x,16000,f0_floor=55,f0_ceil=560,frame_period=10); return f
def meas(w,sr):
    f=f0(w,sr); v=f[f>0]; e=np.sqrt(np.convolve(w**2,np.ones(int(sr*.02))/int(sr*.02),'same')); on=np.where(e>max(1e-4,e.max()*.05))[0]; a,b=(on[0]/sr,on[-1]/sr) if len(on) else (0,0)
    S=np.abs(np.fft.rfft(w*np.hanning(len(w))))**2; fr=np.fft.rfftfreq(len(w),1/sr); c=(S*fr).sum()/S.sum()
    q=lambda p:round(float(np.percentile(v,p))) if len(v) else 0
    return dict(dur=round(len(w)/sr,2),on=round(a,2),off=round(b,2),f0=q(50),lo=q(10),hi=q(90),cen=round(float(c)),peak=round(float(np.abs(w).max()),2))
from opencc import OpenCC
T2S=OpenCC('t2s').convert
def spoken(t):
    for a,b in (('滷','魯'),('檯','台'),('牠','它'),('祂','他'),('喔','哦')): t=t.replace(a,b)
    return T2S(t)
