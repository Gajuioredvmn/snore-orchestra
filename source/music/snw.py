# 以 WORLD 聲碼器：真鼾聲的頻譜包絡（含顎動起伏）＋指定音高＋氣音
import numpy as np,soundfile as sf,pyworld as pw,os
from scipy.signal import butter,sosfilt
from scipy.ndimage import gaussian_filter1d
SR=44100; E='/home/claude/dl/esc/snoring/'; FP=3.
def hz(m): return 440*2**((m-69)/12)
SRC=dict(deep=('3-151557-B-28.wav',1.48,3.02),rough=('1-20545-A-28.wav',.0,.98),nasal=('4-183882-A-28.wav',.05,1.33),nasal2=('4-183882-B-28.wav',.4,1.75),man=('5-233312-A-28.wav',3.2,4.45),light=('5-244459-A-28.wav',1.48,2.28),light2=('5-244459-A-28.wav',3.95,4.6),mid=('3-151557-A-28.wav',1.85,3.0),snap=('2-52001-B-28.wav',.0,1.6),buzz=('2-52001-B-28.wav',3.1,4.95),dog=('5-234145-A-28.wav',1.5,3.25))
_c={}
def ana(k,fd=170.):
    if k in _c: return _c[k]
    f,a,b=SRC[k]; w,sr=sf.read(E+f); w=w[int(a*sr):int(b*sr)].astype('f8'); w=sosfilt(butter(2,55/(sr/2),'high',output='sos'),w); w/=np.abs(w).max(); n=int(len(w)/sr*1000/FP)+1; t=np.arange(n)*FP/1000; f0=np.full(n,fd); sp=pw.cheaptrick(w,f0,t,sr,fft_size=2048); e=np.sqrt(sp.sum(1)); on=np.where(e>e.max()*.12)[0]; sp=sp[on[0]:on[-1]+1]; _c[k]=sp; return sp
def warpf(sp,r): # 共鳴位移
    n=sp.shape[1]; x=np.arange(n); return np.exp(np.stack([np.interp(x/r,x,np.log(s+1e-14)) for s in sp]))
def synth(m,d,src,fs=1.,ap=.25,glide=.84,gt=.05,vib=.005,vr=5.2,vd=.25,flat=.0,part=(0,1),keep=1.,tilt=0.,drift=.006,seed=0,fall=0.,boost=None):
    """flat：削掉多少天然起伏；ap：氣音比例；part：取用原鼾聲的哪一段"""
    r=np.random.default_rng(seed+int(m*7)); sp=ana(src); n=int(d*1000/FP)+1; a,b=int(part[0]*(len(sp)-1)),int(part[1]*(len(sp)-1)); L=b-a; N0=int(n*keep); 
    if N0<=L: ix=a+np.linspace(0,min(L,max(N0,L*.75)),n)
    else: # 比原聲長：中段來回走，避免聽出重複
        st=int(L*.35); mid=np.arange(st,int(L*.85)); pp=np.concatenate([mid,mid[::-1]]); k=int(np.ceil((n-st)/len(pp)))+1; ix=a+np.concatenate([np.arange(st),np.tile(pp,k)])[:n]
    i0=np.clip(ix.astype(int),0,len(sp)-2); fr=(ix-i0)[:,None]; S=np.exp((1-fr)*np.log(sp[i0]+1e-14)+fr*np.log(sp[i0+1]+1e-14))
    e=np.sqrt(S.sum(1)); slow=gaussian_filter1d(e,60/FP); S=S/(slow[:,None]**2+1e-12) # 只留快速的顎動
    if flat: e2=np.sqrt(S.sum(1)); S=S/(e2[:,None]**(2*flat)+1e-9)
    if fs!=1: S=warpf(S,fs)
    fr=np.arange(S.shape[1])/(S.shape[1]-1)*SR/2
    if tilt: S=S*np.clip(fr/1000,.05,None)[None]**(tilt)
    if boost: 
        for (c,w,g) in boost: S=S*(1+g*np.exp(-((fr-c)/w)**2))[None]
    t=np.arange(n)*FP/1000; f0=hz(m)*(1-(1-glide)*np.exp(-t/gt))*(1+vib*np.sin(2*np.pi*vr*t+r.uniform(0,6))*np.clip((t-vd)/.3,0,1)); dr=gaussian_filter1d(r.normal(size=n+80),18)[40:40+n]; dr/=np.abs(dr).max()+1e-9; f0=f0*(1+drift*dr)*(1-fall*np.clip((t-d*.55)/(d*.45),0,1)**2)
    A=np.clip(ap+(1-ap)*np.clip((fr-1800)/6500,0,1)**.8,0,.995)[None].repeat(n,0); y=pw.synthesize(f0.astype('f8'),np.ascontiguousarray(S*1e-3).astype('f8'),np.ascontiguousarray(A).astype('f8'),SR,FP); y=y[:int(d*SR)]; return y/(np.sqrt((y**2).mean())+1e-9)
