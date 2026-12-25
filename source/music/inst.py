# 鼾聲樂器取樣組：每人 短音／長音（漸強，給夾鼻子用）／爆發 → 一人一個 mp3 ＋ 位置表
import numpy as np,soundfile as sf,sys,json,os,subprocess,snw,snore as sn
from snw import synth,SR,SRC,E
O='/home/claude/snore/dist/a/'; W='/home/claude/snore/music/inst/'; os.makedirs(W,exist_ok=True)
rng=np.random.default_rng(5)
def real(src,d,g=1.,hpf=900):
    f,a,b=SRC[src]; w,sr=sf.read(E+f); w=w[int(a*sr):int(b*sr)].astype('f8'); w=sn.hp(w,hpf); w/=np.sqrt((w**2).mean())+1e-9; n=int(d*SR); 
    if len(w)<n: w=np.concatenate([w]+[w[::-1],w]*int(n/len(w)+1))
    return w[:n]*g
def two(m,d,s1,s2,k,kw1={},kw2={}): return synth(m,d,s1,**kw1)*(1-k)+synth(m,d,s2,**kw2)*k
def ma_(m,d): y=synth(m,d,'nasal',fs=1.3,ap=.2,vib=.006); t=np.arange(len(y))/SR; return y*(1-.45*(.5+.5*np.cos(2*np.pi*8.5*t)))
# 名字: (低,高,函數,真鼾聲底層(來源,量,高通),長音?)
I=dict(
 fan=(38,62,lambda m,d:two(m,d,'deep','snap',.35,dict(ap=.2,glide=.8),dict(ap=.25,glide=.8)),('rough',.16,300),1),
 zhen=(52,74,lambda m,d:synth(m,d,'nasal',fs=1.12,ap=.2,vib=.008),('light',.2,1400),1),
 xia=(67,90,lambda m,d:sn.norm(sn.whistle(m,d,.34,.92,.008,5.6),9,1.)*.85+synth(m-12,d,'light',fs=1.2,ap=.5)*.3,('light2',.22,2000),1),
 lai=(47,70,lambda m,d:two(m,d,'mid','man',.45,dict(ap=.22),dict(ap=.2)),('man',.16,700),1),
 du=(55,78,lambda m,d:synth(m,d,'light',fs=1.2,ap=.35,glide=.9),('light',.26,1500),0),
 cai=(57,80,lambda m,d:synth(m,d,'nasal2',fs=1.35,ap=.24,vib=.02,vr=6.2,vd=.05),('nasal2',.16,1600),1),
 ke=(74,96,lambda m,d:sn.norm(sn.whistle(m,d,.12,.8,.012,7.,a=.018,r=.09,h2=.3,fall=.03),9,1.),('light2',.1,2500),1),
 hu=(38,62,lambda m,d:two(m,d,'snap','rough',.45,dict(ap=.22,glide=.78),dict(ap=.25,glide=.78)),('rough',.18,400),1),
 meng=(48,72,lambda m,d:synth(m,d,'mid',fs=1.15,ap=.2,glide=.86),('snap',.14,900),1),
 fang=(33,57,lambda m,d:sn.norm(sn.fart(m,d),9,1.),None,1),
 yan=(33,58,lambda m,d:two(m,d,'buzz','deep',.4,dict(ap=.18,glide=.82),dict(ap=.2,glide=.82)),('snap',.14,300),1),
 ba=(36,60,lambda m,d:two(m,d,'deep','rough',.4,dict(fs=.78,ap=.2,glide=.76),dict(fs=.85,ap=.25,glide=.76)),('rough',.2,250),1),
 ma=(55,77,ma_,('light',.18,1500),1),
 jie=(62,86,lambda m,d:sn.norm(sn.whistle(m,d,.6,.95,.005,5.,a=.045,r=.14,h2=.06),9,1.)*.9+synth(m-12,d,'light2',fs=1.25,ap=.6)*.25,('light2',.24,1800),1),
 dog=(48,74,lambda m,d:synth(m,d,'dog',fs=1.05,ap=.25,glide=.74),('dog',.2,700),0),
 baby=(72,94,lambda m,d:sn.norm(sn.whistle(m,d,.08,1.12,.01,6.,a=.012,r=.07,h2=.4),9,1.),None,0),
 mo=(41,65,lambda m,d:two(m,d,'man','deep',.45,dict(ap=.22),dict(ap=.2)),('man',.18,500),1),
 # ---- 安可場 ----
 wen=(53,76,lambda m,d:two(m,d,'light','man',.35,dict(fs=1.1,ap=.32,glide=.9),dict(fs=1.12,ap=.24)),('light',.22,1300),1),
 bao=(40,64,lambda m,d:two(m,d,'man','mid',.5,dict(fs=.9,ap=.26,vib=.010,vr=5.6,vd=.08),dict(fs=.92,ap=.24,vib=.010,vr=5.6,vd=.08)),('man',.20,500),1),
 lun=(60,83,lambda m,d:synth(m,d,'nasal2',fs=1.22,ap=.30,vib=.006,glide=.92)*.8+sn.norm(sn.whistle(m,d,.5,.94,.006,5.2,h2=.08),9,1.)*.45,('light2',.22,1700),1),
 tong=(70,93,lambda m,d:sn.norm(sn.whistle(m,d,.22,.86,.010,6.4,a=.016,r=.10,h2=.20),9,1.)*.85+synth(m-12,d,'light2',fs=1.4,ap=.55)*.30,('light2',.18,2300),1),
 yu=(38,62,lambda m,d:synth(m,d,'deep',fs=1.05,ap=.16,vib=.014,vr=5.0,vd=.12,glide=.9),('mid',.12,700),1),
 mi=(43,67,lambda m,d:two(m,d,'mid','rough',.4,dict(fs=.95,ap=.2,glide=.8),dict(fs=1.0,ap=.25,glide=.8))*(1+.35*np.sign(np.sin(2*np.pi*13*np.arange(int(d*SR))/SR))*np.clip(np.arange(int(d*SR))/SR/.1,0,1)*.5),('rough',.18,500),1),
 lei=(64,88,lambda m,d:sn.norm(sn.whistle(m,d,.42,.90,.009,5.4,a=.03,r=.13,h2=.10),9,1.)*.9+synth(m-12,d,'light2',fs=1.3,ap=.5)*.35,('light2',.22,1900),1),
 bian=(50,74,lambda m,d:two(m,d,'mid','light',.4,dict(fs=1.08,ap=.22,glide=.88),dict(fs=1.1,ap=.32)),('mid',.14,900),1),
 hou=(55,78,lambda m,d:synth(m,d,'nasal',fs=1.3,ap=.20,vib=.016,vr=5.9,vd=.06),('light',.18,1500),1),
 gan=(43,67,lambda m,d:sn.lp(two(m,d,'buzz','snap',.5,dict(ap=.3,glide=.76),dict(fs=1.05,ap=.3,glide=.76)),1500)*1.3+.16*sn.hp(synth(m+12,d,'nasal',fs=1.2,ap=.6),1800),('snap',.30,500),1),
 guo=(62,85,lambda m,d:synth(m,d,'light',fs=1.35,ap=.42,vib=.012,vr=7.5,vd=.03,glide=.86)*.8+sn.norm(sn.whistle(m,d,.7,.90,.010,7.5,h2=.05),9,1.)*.4,('light2',.36,1700),1),
 liu=(67,90,lambda m,d:sn.norm(sn.whistle(m,d,.3,.80,.012,6.,a=.012,r=.09,h2=.25),9,1.)*(1-.55*(.5+.5*np.cos(2*np.pi*19*np.arange(int(d*SR))/SR)))+synth(m-12,d,'snap',fs=1.45,ap=.35)*.35,('snap',.22,1200),1),
 ao=(62,86,lambda m,d:(lambda t:(np.sin(2*np.pi*440*2**((m-69)/12)*t)+.45*np.sin(2*np.pi*440*2**((m-69)/12)*2.76*t)*np.exp(-t*9)+.25*np.sin(2*np.pi*440*2**((m-69)/12)*5.4*t)*np.exp(-t*22))*np.exp(-t*2.6))(np.arange(int(d*SR))/SR)+synth(m-12,d,'light2',fs=1.2,ap=.6)*.28,('light2',.16,2000),1),
 mian=(36,60,lambda m,d:synth(m,d,'deep',fs=.92,ap=.18,vib=.006,glide=.84),('deep',.14,300),1),
 jing=(58,82,lambda m,d:sn.norm(sn.whistle(m,d,.9,.96,.004,4.6,a=.06,r=.18,h2=.04),9,1.)*.7+synth(m-12,d,'light2',fs=1.1,ap=.8)*.3,('light2',.40,1500),1))
def fin(y,d,a,r,shape=None,rms=.17,pk=.92):
    y=y[:int(d*SR)]; y=y*sn.env(len(y),a,r,shape); k=np.abs(y); q=np.sort(np.convolve(y**2,np.ones(2205)/2205,'same'))[-int(len(y)*.12)]; y=y/np.sqrt(q+1e-12)*rms*1.35; p=np.abs(y).max(); return np.tanh(y/pk)*pk if p>pk*.8 else y
def make(k):
    lo,hi,fn,rl,lg=I[k]; S=np.zeros(int(.1*SR)); S[int(.05*SR)]=.95; out=[S]; pos=.1; J=dict(s=[],l=[],b=[]); g={'fan':1.05,'ba':1.05,'xia':.62,'ke':.5,'jie':.72,'baby':.5,'fang':1.05,'yan':1.05,'tong':.60,'lei':.66,'liu':.72,'ao':.7,'jing':.6,'guo':.8,'gan':1.1}.get(k,.9)
    def put(q,m,y):
        nonlocal pos
        J[q].append([m,round(pos,4),round(len(y)/SR,3)]); z=np.zeros(int(.05*SR)); out.append(y*g); out.append(z); pos+=(len(y)+len(z))/SR
    for m in range(lo,hi+1,2):
        d=.46 if m<58 else .40; y=fn(m,d+.02); 
        if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*(1 if m<60 else 1.5),rl[2])[:int(d*SR)]
        put('s',m,fin(y,d,.007,.13))
    if lg:
        for m in range(lo+1,hi+1,4):
            d=2.9; y=fn(m,d+.02); 
            if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*1.2,rl[2])[:int(d*SR)]
            put('l',m,fin(y,d,.03,.1,([0,.06,1],[.42,.5,1.])))
        for m in range(lo+2,hi+1,7):
            d=.95; y=fn(m,d+.02); 
            if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*2.2,max(300,rl[2]*.6))[:int(d*SR)]
            t=np.arange(int(d*SR))/SR; fl=1-.55*(.5+.5*np.sin(2*np.pi*(17-7*t)*t))*np.clip(t/.1,0,1); put('b',m,fin(y[:len(fl)]*fl,d,.004,.45,None,.21))
    x=np.concatenate(out); w=W+k+'.wav'; sf.write(w,x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-c:a','libmp3lame','-b:a','56k',O+f'i_{k}.mp3'],check=True); J['g']=1; json.dump(J,open(W+k+'.json','w')); print(k,round(len(x)/SR,1),'s',os.path.getsize(O+f'i_{k}.mp3')//1024,'KB','峰',round(float(np.abs(x[8820:]).max()),2),flush=True)
if __name__=='__main__':
    for k in(sys.argv[1].split(',') if len(sys.argv)>1 else I): make(k)
    json.dump({k:json.load(open(W+k+'.json')) for k in I if os.path.exists(W+k+'.json')},open(O+'inst.json','w'),separators=(',',':'))
