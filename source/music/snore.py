# 鼾聲樂器：真人打呼的單顆鼾動（CC0）依音高重排；哨音、磨牙、奶嘴用合成
import numpy as np,soundfile as sf,os,sys
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly,find_peaks,fftconvolve
SR=44100; E='/home/claude/dl/esc/snoring/'; rng=np.random.default_rng(7)
def rd(f): w,sr=sf.read(f); return w.astype('f8')
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo/(SR/2),min(.98,hi/(SR/2))],'band',output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,min(.98,f/(SR/2)),'low',output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f/(SR/2),'high',output='sos'),x)
def shift(x,r): # 共鳴位移：重取樣（r>1 變小變尖）
    n=int(len(x)/r); return np.interp(np.arange(n)*r,np.arange(len(x)),x)
def grains(f,a,b,dist=.018,pre=.0025,ln=.03,top=40):
    w=hp(rd(E+f),70)[int(a*SR):int(b*SR)]; e=np.sqrt(np.convolve(w**2,np.ones(90)/90,'same')); p,_=find_peaks(e,distance=int(dist*SR),height=np.percentile(e,70)); G=[]
    for q in p:
        s0=max(0,q-int(.004*SR)); k=s0+int(np.argmax(np.abs(w[s0:q+int(.004*SR)]))); i0=k-int(pre*SR); i1=i0+int(ln*SR)
        if i0<0 or i1>len(w): continue
        g=w[i0:i1].copy(); n=len(g); env=np.ones(n); a0=int(.0018*SR); env[:a0]=.5-.5*np.cos(np.pi*np.arange(a0)/a0); env[int(n*.35):]*=np.cos(np.linspace(0,np.pi/2,n-int(n*.35)))**1.6; g=(g-g.mean())*env; g/=np.sqrt((g**2).sum())+1e-9
        if g[np.argmax(np.abs(g))]<0: g=-g
        G.append((e[q],g))
    G=[g for _,g in sorted(G,key=lambda t:-t[0])[:top]]; return G
SRC=dict(deep=('3-151557-B-28.wav',1.6,2.9),rough=('1-20545-A-28.wav',.02,.8),snap=('2-52001-B-28.wav',0,1.6),nasal=('4-183882-A-28.wav',.1,1.2),man=('5-233312-A-28.wav',3.3,4.25),light=('5-244459-A-28.wav',1.55,2.2),mid=('3-151557-A-28.wav',1.95,2.9),dog=('5-234145-A-28.wav',2.3,3.2))
_g={}
def gr(k):
    if k not in _g: _g[k]=grains(*SRC[k])
    return _g[k]
_br=None
def breath(n,lo=500,hi=6000):
    global _br
    if _br is None: w=rd(E+'1-20545-A-28.wav')[int(2.8*SR):int(3.6*SR)]; _br=w/np.sqrt((w**2).mean())
    o=np.zeros(n+4000); i=0; h=len(_br)//2; win=np.hanning(h*2)
    while i<n: s=rng.integers(0,max(1,len(_br)-2*h+1)); seg=_br[s:s+2*h]*win[:len(_br[s:s+2*h])]; o[i:i+len(seg)][:len(o)-i]+=seg[:len(o)-i]; i+=h
    return bp(o[:n],lo,hi)
def hz(m): return 440*2**((m-69)/12)
def env(n,a,r,shape=None): e=np.ones(n); A=int(a*SR); R=int(r*SR); e[:A]=np.sin(np.linspace(0,np.pi/2,A))**1.3; e[-R:]*=np.cos(np.linspace(0,np.pi/2,R))**1.5; return e if shape is None else e*np.interp(np.linspace(0,1,n),*shape)
def snore(m,d,src='deep',fs=1.,flut=28.,dep=.55,br=.12,glide=.8,vib=.004,jit=.006,sub=0,shape=None,a=.012,r=.09,mix=None,body=1.):
    """m 音高、d 秒：每個週期丟一顆真鼾動，再用 25~32 Hz 的顎動起伏保留「呼嚕」感"""
    n=int(d*SR); f0=hz(m); t=np.arange(n)/SR; f=f0*(1-(1-glide)*np.exp(-t/.032))*(1+vib*np.sin(2*np.pi*5.4*t)*np.clip((t-.25)/.4,0,1)); ph=np.cumsum(f)/SR; N=int(ph[-1]); T=np.interp(np.arange(N),ph,np.arange(n)); G=[shift(g,fs) for g in gr(src)]; G2=[shift(g,fs) for g in gr(mix[0])] if mix else None
    x=np.zeros(n+6000); fl=max(1,round(f0/flut)); 
    for i,q in enumerate(T):
        g=G[rng.integers(0,min(len(G),14))]; k=int(q+rng.normal()*jit*SR/f0); amp=1-dep*(.5-.5*np.cos(2*np.pi*((i%fl)/fl)))**1. if fl>1 else 1.; amp*=1+rng.normal()*.07
        if sub and i%2: amp*=1-sub
        if k<0: continue
        x[k:k+len(g)]+=g*amp
        if G2: h=G2[rng.integers(0,min(len(G2),14))]; x[k:k+len(h)]+=h*amp*mix[1]
    x=x[:n]; x/=np.sqrt((x**2).mean())+1e-9; e=env(n,a,r,shape); y=x*e*body
    if br: b=breath(n); fm=.6+.4*np.cos(2*np.pi*flut*t); y+=b/np.sqrt((b**2).mean())*br*e*fm
    return y
def whistle(m,d,noise=.35,glide=.93,vib=.006,rate=5.2,a=.03,r=.12,h2=.12,fall=0,shape=None):
    """鼻哨：很窄的氣流哨音，前面滑進來"""
    n=int(d*SR); f0=hz(m); t=np.arange(n)/SR; dr=np.convolve(rng.normal(size=n//400+8),np.ones(5)/5,'same'); dr=np.interp(np.arange(n)/400,np.arange(len(dr)),dr); f=f0*(1-(1-glide)*np.exp(-t/.05))*(1+vib*np.sin(2*np.pi*rate*t)*np.clip((t-.12)/.3,0,1)+.0022*dr); 
    if fall: f*=1-fall*np.clip((t-d*.6)/(d*.4),0,1)**2
    ph=2*np.pi*np.cumsum(f)/SR; b=lp(rng.normal(size=n),38); b/=np.sqrt((b**2).mean()); s=np.sin(ph)*(1+.35*b*noise*2)+h2*np.sin(2*ph+.4)+.03*np.sin(3*ph); z=lp(rng.normal(size=n),f0*.12); c=lp(rng.normal(size=n),f0*.12); nb=(z*np.cos(ph)-c*np.sin(ph)); nb/=np.sqrt((nb**2).mean()); w=hp(rng.normal(size=n),2500); w/=np.sqrt((w**2).mean()); e=env(n,a,r,shape); return (s*.7+nb*noise*.5+w*.035)*e
def fart(m,d,shape=None):
    n=int(d*SR); f0=hz(m); t=np.arange(n)/SR; f=f0*(1.16-.16*np.clip(t/.05,0,1))*(1.004-.012*t/d); ph=np.cumsum(f)/SR; x=np.zeros(n+3000); 
    for i in range(int(ph[-1])):
        k=int(np.interp(i,ph,np.arange(n))+rng.normal()*SR/f0*.035); L=int(SR/f0*rng.uniform(.42,.58)); 
        if k<0: continue
        g=np.sin(np.linspace(0,np.pi,L))**.7*(1+rng.normal()*.12); x[k:k+L]+=g; x[k+L:k+2*L]-=g*.7
    x=x[:n]; x=lp(x,900,2)+.35*bp(x,260,760)+.12*bp(np.sign(x)*rng.normal(size=n),600,2600); x-=x.mean(); x/=np.sqrt((x**2).mean()); return x*env(n,.008,.06,shape)
def grind(d,rate=17,up=0,seed=0):
    """磨牙：木頭與骨頭的喀喀摩擦"""
    r=np.random.default_rng(seed); n=int(d*SR); x=np.zeros(n+4000); t=0
    while t<d:
        k=int(t*SR); L=int(r.uniform(.006,.013)*SR); q=np.arange(L)/SR; f=r.uniform(1700,2600)*(1+up*t/d); g=(np.sin(2*np.pi*f*q)+.6*np.sin(2*np.pi*f*1.53*q)+.5*r.normal(size=L))*np.exp(-q*420); x[k:k+L]+=g*r.uniform(.6,1); t+=r.uniform(.7,1.3)/rate/3.2
    x=x[:n]; x=bp(x,900,7000)+.5*bp(x,300,900); x/=np.sqrt((x**2).mean())+1e-9; return x*env(n,.01,.04)
def norm(x,pk=.9,rms=.17):
    x=x/(np.sqrt((x[:int(SR*.5)]**2).mean())+1e-9)*rms; q=np.abs(x).max(); 
    if q>pk: x=np.tanh(x/pk*1.0)*pk
    return x
# 每個人的樂器： 名字 → (低音,高音,函數(m,d,shape))
I=dict(
 fan=(36,60,lambda m,d,s:snore(m,d,'deep',.86,26,.5,.1,.78,shape=s,mix=('rough',.5))),
 zhen=(52,74,lambda m,d,s:snore(m,d,'nasal',1.12,31,.42,.09,.86,vib=.007,shape=s,mix=('light',.4))),
 xia=(72,93,lambda m,d,s:whistle(m,d,.32,.92,.008,5.6,shape=s)),
 lai=(47,69,lambda m,d,s:snore(m,d,'man',1.0,29,.45,.1,.82,shape=s,mix=('mid',.3))),
 du=(57,79,lambda m,d,s:snore(m,d,'light',1.22,33,.36,.12,.88,shape=s)),
 cai=(59,81,lambda m,d,s:snore(m,d,'nasal',1.5,34,.3,.1,.9,vib=.022,shape=s,mix=('snap',.35))),
 ke=(76,96,lambda m,d,s:whistle(m,d,.12,.8,.012,7.,a=.018,r=.09,h2=.3,fall=.03,shape=s)),
 hu=(40,64,lambda m,d,s:snore(m,d,'rough',.92,24,.58,.12,.76,shape=s,mix=('deep',.4))),
 meng=(50,74,lambda m,d,s:snore(m,d,'mid',1.12,30,.35,.08,.84,shape=s,mix=('man',.3))),
 fang=(36,62,lambda m,d,s:fart(m,d,s)),
 yan=(35,60,lambda m,d,s:snore(m,d,'deep',.98,22,.5,.08,.8,shape=s,mix=('snap',.6))),
 ba=(35,60,lambda m,d,s:snore(m,d,'rough',.78,23,.6,.14,.74,shape=s,mix=('deep',.7))),
 ma=(54,77,lambda m,d,s:snore(m,d,'nasal',1.28,9.,.5,.08,.9,vib=.006,shape=s,mix=('light',.5))),
 jie=(64,88,lambda m,d,s:whistle(m,d,.6,.95,.005,5.,a=.045,r=.14,h2=.06,shape=s)),
 dog=(45,72,lambda m,d,s:snore(m,d,'dog',1.05,27,.4,.1,.72,shape=s)),
 baby=(76,96,lambda m,d,s:whistle(m,d,.08,1.12,.01,6.,a=.012,r=.07,h2=.4,shape=s)),
 mo=(36,72,lambda m,d,s:snore(m,d,'man',.95,27,.5,.1,.8,shape=s,mix=('deep',.6))),
)
SH=dict(s=([0,.12,.55,1],[.85,1,.72,.35]),l=([0,.05,.6,1],[.5,.6,1,.95]),b=([0,.04,.3,1],[1,1,.6,.1]))
def make(k,m,kind):
    lo,hi,f=I[k]; d={'s':.62,'l':3.2,'b':.75}[kind]; return norm(f(m,d,SH[kind]),rms=.2 if kind=='b' else .17)
if __name__=='__main__':
    import sherpa_onnx as S; D='/home/claude/dl/sherpa-onnx-ced-mini-audio-tagging-2024-04-19/'; T=S.AudioTagging(S.AudioTaggingConfig(model=S.AudioTaggingModelConfig(ced=D+'model.int8.onnx',num_threads=1),labels=D+'class_labels_indices.csv',top_k=5))
    def tag(x): s=T.create_stream(); s.accept_waveform(SR,x.astype('f4')); return [(e.name,round(e.prob,2)) for e in T.compute(s)]
    for k in SRC: print(k,len(gr(k)),end=' | ')
    print(); o=[]
    for k,(lo,hi,f) in I.items():
        a=np.concatenate([np.r_[make(k,m,'s'),np.zeros(6000)] for m in np.linspace(lo+3,hi-3,5).astype(int)]+[make(k,(lo+hi)//2,'l')]); sf.write(f'/tmp/sn_{k}.wav',a,SR); print(k,tag(a)[:4],flush=True)
