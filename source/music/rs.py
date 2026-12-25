# 真打呼錄音＋調音共鳴：錄音本來的沙沙聲、顎動都留著，只讓它唱在音上
import numpy as np,soundfile as sf; import snw,snore as sn
from snw import SRC,E,synth
from scipy.signal import lfilter,butter,sosfilt
SR=44100; U=lambda x: x/(np.sqrt((x**2).mean())+1e-9)
def hz(m): return 440*2**((m-69)/12)
_r={}
def raw(k,fs=1.): # 原錄音的一口；fs>1＝個子小的人
    if (k,fs) in _r: return _r[(k,fs)]
    f,a,b=SRC[k]; w,sr=sf.read(E+f); x=sosfilt(butter(2,60/(SR/2),'high',output='sos'),w[int(a*sr):int(b*sr)].astype('f8'))
    if fs!=1: n=int(len(x)/fs); x=np.interp(np.arange(n)*fs,np.arange(len(x)),x)
    # 把整口的慢速起伏攤平，之後再自己給起伏
    e=np.sqrt(np.convolve(x**2,np.hanning(int(.16*SR))/np.hanning(int(.16*SR)).sum(),'same'))+1e-4; x=x/np.maximum(e,.18*np.percentile(e,90)); _r[(k,fs)]=U(x); return _r[(k,fs)]
def seg(k,d,fs=1.,s=0): # 取一段 d 秒；不夠長就來回接
    x=raw(k,fs); n=int(d*SR)
    if len(x)>=n+800: r=np.random.default_rng(s); i=int(r.uniform(.05,.6)*(len(x)-n)); return x[i:i+n].copy()
    f=int(.10*SR); y=x.copy(); k_=0
    while len(y)<n:
        z=x[int(.12*len(x)):int(.92*len(x))]; z=z[::-1] if k_%2==0 else z; k_+=1; t=np.linspace(0,1,f); y=np.concatenate([y[:-f],y[-f:]*np.sqrt(1-t)+z[:f]*np.sqrt(t),z[f:]])
    return y[:n]
def comb(x,m,rt=.25,damp=.3,vib=0,gl=0): # 調音共鳴
    f=hz(m); D=SR/f-damp; N=int(D); fr=D-N; g=10**(-3/f/rt); a=np.zeros(N+3); c=1-damp; a[N]+=c*(1-fr); a[N+1]+=c*fr+damp*(1-fr); a[N+2]+=damp*fr; den=-g*a; den[0]+=1; return lfilter([1.],den,x)
def hp(x,f): return sosfilt(butter(2,f/(SR/2),'high',output='sos'),x)
def lp(x,f): return sosfilt(butter(2,min(.98,f/(SR/2)),'low',output='sos'),x)
def snr(k,m,d,fs=1.,rt=.3,dry=.35,voc=.35,flat=.3,s=0,dhp=200,oct_=0,ap=.18,glide=.9):
    x=seg(k,d+.06,fs,s); c=U(comb(comb(x,m,rt),m,rt*.5) if oct_ else comb(x,m,rt)); y=c*1.+U(hp(x,dhp))*dry
    if voc: v=U(synth(m,d+.06,k,fs=fs,ap=ap,flat=flat,glide=glide,seed=s)); n=min(len(v),len(y)); y=y[:n]+v[:n]*voc
    return U(y[:int((d+.05)*SR)])
def pit(y,m): # 能量有多少落在這個音的諧波上
    S=np.abs(np.fft.rfft(y*np.hanning(len(y)),1<<18))**2; f=np.fft.rfftfreq(1<<18,1/SR); f0=hz(m); w=(f>f0*.6)&(f<4000); h=np.abs(f/f0-np.round(f/f0))*f0; return float((S*(h<f0*.03)*w).sum()/(S*w).sum())

_n={}
def nat(k,d,fs=1.): # 整口真打呼，天然的起伏全留著；長度不合就微微快慢、收尾淡出
    f,a,b=SRC[k]; 
    if (k,fs) not in _n:
        w,sr=sf.read(E+f); x=sosfilt(butter(2,55/(SR/2),'high',output='sos'),w[int(a*sr):int(b*sr)].astype('f8')); n=int(len(x)/fs); _n[(k,fs)]=U(np.interp(np.arange(n)*fs,np.arange(len(x)),x))
    x=_n[(k,fs)]; r=np.clip(len(x)/SR/d,.80,1.25); n=int(len(x)/r); y=np.interp(np.arange(n)*r,np.arange(len(x)),x); m=int(d*SR); y=y[:m] if len(y)>=m else np.concatenate([y,np.zeros(m-len(y))]); L=min(len(y),n); q=int(.10*SR); i=int(.035*SR); y[:i]*=np.linspace(0,1,i)**.7; y[max(0,L-q):L]*=np.cos(np.linspace(0,np.pi/2,min(q,L)))**1.3; return y
def lead(k,m,d,fs=1.,rt=.30,dry=.75): # 帶頭打呼的人：整口真打呼，共鳴調在根音上
    x=nat(k,d,fs); c=comb(x,m,rt); e=np.sqrt(np.convolve(x**2,np.ones(2205)/2205,'same'))+1e-6; c=U(c*(e/ (np.sqrt(np.convolve(c**2,np.ones(2205)/2205,'same'))+1e-6))); return U(c+U(x)*dry)
# ---- 真鼾動顆粒：每個音高週期放一顆真打呼裡的顎動，再加嘴型共鳴。最像打呼、音也最準 ----
from scipy.signal import iirpeak
MOU=dict(鼻=[(.55),(350,220,.9),(1150,320,.8),(2500,600,.5)],ㄛ=[(.4),(480,200,1.),(900,260,.7),(2600,600,.35)],ㄟ=[(.5),(420,180,.8),(1700,420,.8),(2700,600,.5)],ㄚ=[(.45),(720,240,1.),(1180,300,.8),(2600,600,.4)],ㄨ=[(.4),(330,160,1.),(700,240,.7),(2300,600,.25)],ㄍ=[(.5),(560,240,.9),(1450,360,.9),(3100,700,.5)])
def mouth(y,k,fs=1.):
    F=MOU[k]; o=y*F[0]
    for f,bw,g in F[1:]: f=f*fs; b,a=iirpeak(min(.95,f/(SR/2)),f/(bw*fs)); o=o+lfilter(b,a,y)*g
    return o
def grv(m,d,src='dog',fs=1.,mo='ㄛ',flut=34.,dep=.6,br=.12,vib=.004,glide=.96,sub=0,jit=.006,seed=0,mix=None,lo=0):
    sn.rng=np.random.default_rng(seed*1009+int(m)*17+5); y=sn.snore(m,d+.05,src,fs=fs,flut=flut,dep=dep,br=br,jit=jit,vib=vib,glide=glide,sub=sub,mix=mix)
    if mo: y=mouth(y,mo,.92+.35*(fs-1))
    if lo: y=y+lp(y,lo)*.8
    return U(y)
