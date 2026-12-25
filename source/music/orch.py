# 管弦樂取樣器（VSCO-2-CE，CC0）
import numpy as np,soundfile as sf,os,re,glob,json
from scipy.signal import oaconvolve
from scipy.signal import fftconvolve,butter,sosfilt,resample_poly
from math import gcd
SR=44100; V='/home/claude/dl/vsco/'; CA='/home/claude/snore/music/cache2/'; os.makedirs(CA,exist_ok=True)
NN=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
INS={ # 名: (資料夾, 期望音域低, 起音修剪, 釋放, 聲像, 殘響, 增益)
 'vn':('Strings/Violin Section/susVib',55,.16,-.45,.30,1.),'vnS':('Strings/Violin Section/Spic',55,.10,-.45,.30,1.15),'vnP':('Strings/Violin Section/Pizz',55,.25,-.45,.32,1.25),'vnT':('Strings/Violin Section/Trem',55,.14,-.45,.3,1.),
 'va':('Strings/Viola Section/susvib',48,.16,.18,.3,1.),'vaS':('Strings/Viola Section/spic',48,.1,.18,.3,1.15),'vaP':('Strings/Viola Section/pizz',48,.25,.18,.32,1.2),'vaT':('Strings/Viola Section/trem',48,.14,.18,.3,1.),
 'vc':('Strings/Cello Section/susvib',36,.16,.42,.28,1.),'vcS':('Strings/Cello Section/spic',36,.1,.42,.28,1.15),'vcP':('Strings/Cello Section/pizzT',36,.28,.42,.3,1.2),'vcT':('Strings/Cello Section/trem',36,.14,.42,.28,1.),
 'cb':('Strings/Solo Contrabass/SusVib',28,.18,.55,.26,1.1),'cbS':('Strings/Solo Contrabass/Spic',28,.12,.55,.26,1.2),'cbP':('Strings/Solo Contrabass/Pizz',28,.3,.55,.28,1.3),
 'fl':('Woodwinds/Flute/susvib',60,.1,-.12,.34,.8),'flS':('Woodwinds/Flute/stac',60,.08,-.12,.34,.9),'pc':('Woodwinds/Piccolo/Sus',72,.09,-.2,.34,.5),'pcS':('Woodwinds/Piccolo/Stac',72,.08,-.2,.34,.6),
 'ob':('Woodwinds/Oboe/Vib',58,.1,.08,.32,.75),'obS':('Woodwinds/Oboe/Stacc',58,.08,.08,.32,.8),'cl':('Woodwinds/Clarinet/susLong',50,.1,-.05,.32,.85),'clS':('Woodwinds/Clarinet/stac',50,.08,-.05,.32,.9),'bn':('Woodwinds/Bassoon/sus',34,.1,.14,.3,.9),'bnS':('Woodwinds/Bassoon/stac',34,.08,.14,.3,1.),
 'hn':('Brass/F Horn/sus',34,.14,-.3,.4,.85),'hnS':('Brass/F Horn/stac',34,.1,-.3,.4,.95),'tp':('Brass/Trumpet/sus',54,.1,.25,.36,.7),'tpS':('Brass/Trumpet/stac',54,.08,.25,.36,.75),'tb':('Brass/Tenor Trombone/sus',34,.12,.38,.36,.75),'tbS':('Brass/Tenor Trombone/stac',34,.09,.38,.36,.8),'tu':('Brass/Tuba/sus',28,.12,.5,.32,.9),'tuS':('Brass/Tuba/stac',28,.1,.5,.32,1.),
 'hp':('Strings/Harp',28,.6,-.6,.34,1.1)}
def ac(x,sr,lo,hi): # 自相關量音高
    x=x-x.mean(); n=min(len(x),int(sr*.5)); x=x[:n]*np.hanning(n); f=np.fft.rfft(x,2*n); r=np.fft.irfft(np.abs(f)**2); a,b=int(sr/hi),min(int(sr/lo),n-2); k=max(1,a+int(np.argmax(r[a:b]/(1-np.arange(a,b)/(n*1.4))))); 
    y0,y1,y2=r[k-1],r[k],r[k+1]; d=(y0-y2)/(2*(y0-2*y1+y2)+1e-12); q=k+d; return sr/q if np.isfinite(q) and q>1 else sr/k
def tune(x,mid):
    if len(x)<2000: return 0.
    x=x*np.hanning(len(x)); N=1<<18; S=np.abs(np.fft.rfft(x,N)); c=np.linspace(-.6,.6,121); f=440*2**((mid+c-69)/12); q=sum(np.interp(f*h,np.arange(len(S))*SR/N,S)/h**.3 for h in(1,2,3,4,5)); j=int(np.argmax(q)); return float(c[j]) if 0<j<120 else 0.
def rdw(p):
    w,sr=sf.read(p,always_2d=True); w=w[:,:2] if w.shape[1]>1 else np.repeat(w,2,1)
    if sr!=SR: g=gcd(sr,SR); w=resample_poly(w,SR//g,sr//g,axis=0)
    return w.astype('f4')
_I={}
def load(k):
    if k in _I: return _I[k]
    c=CA+k
    if os.path.exists(c+'.json'):
        J=json.load(open(c+'.json')); A=np.load(c+'.npy',mmap_mode='r'); Z={}
        for m,v,a,b,g,ct in J: Z.setdefault(m,{}).setdefault(v,[]).append((A[a:b],ct,g))
        _I[k]=Z; return Z
    d,lo,rel,pan,rv,g=INS[k]; Z={}; off=[]
    fs=sorted(glob.glob(V+d+'/*.wav')); T=[]
    for p in fs:
        b=os.path.basename(p); m=re.search(r'_([A-G])(#|b)?(-?\d)[_.]',b)
        if not m: continue
        n=NN[m[1]]+(1 if m[2]=='#' else -1 if m[2]=='b' else 0)+12*(int(m[3])+1); v=re.search(r'_v(\d)',b); T.append((p,n,int(v[1]) if v else 1))
    raw=[]
    for p,n,v in T:
        w=rdw(p); e=np.abs(w).max(1); pk=e.max(); 
        if pk<1e-4: continue
        i=int(np.argmax(e>pk*.03)); w=w[max(0,i-60):]; mid=n+(0 if k=='hp' else 12); a=int((.12 if k[-1] not in 'SP' else .02)*SR); ct=tune(w[a:a+int(.9*SR)].mean(1).astype('f8'),mid); Z.setdefault(mid,{}).setdefault(v,[]).append((w[:int(4.4*SR)],ct))
    J=[];P=[];o=0
    for m in sorted(Z):
        for v in Z[m]:
            for w,ct in Z[m][v]: g=float(np.abs(w).max()); P.append((w/g*32700).astype('i2')); J.append((m,v,o,o+len(w),g/32700,ct)); o+=len(w)
    np.save(c+'.npy',np.concatenate(P)); json.dump(J,open(c+'.json','w')); print(k,'notes',len(Z),min(Z),max(Z),flush=True); return load(k)
def rms0(w): return float(np.sqrt((w[:int(.35*SR)].astype('f4')**2).mean())+1e-6)
_rr={}
def note(k,m,dur,vel,rel=None):
    Z=load(k); n=min(Z,key=lambda q:(abs(q-m),q<m)); L=sorted(Z[n]); v=L[min(len(L)-1,int(vel*.999*len(L)))]; A=Z[n][v]; i=_rr.get((k,n),0); _rr[(k,n)]=i+1; w,ct,g0=A[i%len(A)]; w=w.astype('f4')*g0; r=2**((m-n-ct)/12); rel=INS[k][2] if rel is None else rel
    N=int((dur+rel)*SR)+1; need=N*r+3
    if need>len(w) and k[-1] not in 'SP' and k!='hp': # 長音：尾段交叉淡化循環
        a,b=int(len(w)*.35),int(len(w)*.82); x=4000; seg=w[a:b].copy(); t=np.linspace(0,1,x)[:,None]; loop=seg[:-x].copy(); loop[:x]=seg[:x]*np.sqrt(t)+seg[-x:]*np.sqrt(1-t); P=[w[:b-x+0]]; tot=b-x
        first=w[b-x:b]*np.sqrt(1-t)+loop[:x]*0; P=[w[:a+len(loop)]]; tot=a+len(loop)
        while tot<need: P.append(loop); tot+=len(loop)
        w=np.concatenate(P)
    N=min(N,int((len(w)-3)/r)); q=np.arange(N)*r; j=q.astype(int); f=(q-j)[:,None].astype('f4'); y=w[j]*(1-f)+w[j+1]*f; g=(.28+.72*vel**1.35); base=.09/max(rms0(w),.004) if k[-1] not in 'SP' else .12/max(np.abs(w[:int(.15*SR)]).max(),.02)*1.6; y=y*g*min(base,30.)
    R=min(int(rel*SR),N); y[N-R:]*=(np.cos(np.linspace(0,np.pi/2,R))**1.6)[:,None]; 
    if N<int(.02*SR): return y
    return y
PC=dict(bd=('Percussion/BDrumNewhit_v{}_rr1_Sum.wav',[2,4,6,7],1.,.3,0),cy=None)
_P={}
def perc(name,vel):
    """定音鼓以外的打擊：回傳取樣"""
    M=dict(bd=[f'Percussion/BDrumNewhit_v{i}_rr1_Sum.wav' for i in(2,4,5,7)],
      sn=[V+f'Percussion/Snare2-HitSN_v{i}_rr1_Sum.wav' for i in(1,3,5,7)],
      cym=[V+'VSCO 1 Percussion/varMetal/Cymbals/clash/crash_hit_'+q+'.wav' for q in('pp_loose','mp_loose','ff_loose','fff_loose')],sus=[V+'VSCO 1 Percussion/varMetal/Cymbals/susp/susp_hit_softmall_'+q+'.wav' for q in('p','mp','f','ff')],roll=[V+'VSCO 1 Percussion/varMetal/Cymbals/susp/susp_hit_softmall_roll2_cresc.wav'],wood=[V+'VSCO 1 Percussion/varWood/wood_click_'+q+'.wav' for q in('pp_1','mp','f','ff_2')],tam=[V+'VSCO 1 Percussion/varWood/tambourine_'+q+'.wav' for q in('up','up_2','Down','down_2')],shk=[V+'VSCO 1 Percussion/varWood/maraca%d.wav'%i for i in(1,2,3)],rat=[V+'VSCO 1 Percussion/varWood/ratchet1.wav'],slap=[V+'VSCO 1 Percussion/varWood/slapstick%d.wav'%i for i in(1,2)],tri=[x for x in sorted(glob.glob(V+'VSCO 1 Percussion/varMetal/triangle/**/*.wav',recursive=True)) if 'hit' in x.lower() or True][:3],wb=['Percussion/Claves1_Hit_v2_rr1_Sum.wav','Percussion/Claves1_Hit_v3_rr1_Sum.wav'])
    L=M[name]; i=min(len(L)-1,int(vel*.999*len(L))); p=L[i] if L[i].startswith('/') else V+L[i]
    if p not in _P: w=rdw(p); e=np.abs(w).max(1); w=w[max(0,int(np.argmax(e>e.max()*.05))-40):]; _P[p]=w/max(np.abs(w).max(),1e-3)
    return _P[p]*(.25+.75*vel**1.3)
TI=[(1,41.5),(2,46.8),(3,49.5),(4,52.4)]
_T={}
def timp(m,vel):
    i,b=min(TI,key=lambda q:abs(q[1]-m)); v=1 if vel<.4 else 3; p=V+f'Percussion/Timpani/Timpani{i}_Hit_v{v}_rr1_Sum.wav'
    if p not in _T: w=rdw(p); e=np.abs(w).max(1); w=w[max(0,int(np.argmax(e>e.max()*.05))-40):]; _T[p]=w/np.abs(w).max()
    w=_T[p]; r=2**((m-b)/12); n=int((len(w)-3)/r); q=np.arange(n)*r; j=q.astype(int); f=(q-j)[:,None]; return (w[j]*(1-f)+w[j+1]*f)*(.25+.75*vel**1.2)
def glock(m,vel):
    L=[(79,'G4'),(84,'C5'),(91,'G5'),(96,'C6'),(103,'G6'),(108,'C7')]; b,nm=min(L,key=lambda q:abs(q[0]-m)); p=V+f'Percussion/Glock/glock_medium_{nm}.wav'
    if p not in _T: w=rdw(p); e=np.abs(w).max(1); w=w[max(0,int(np.argmax(e>e.max()*.05))-40):]; _T[p]=w/np.abs(w).max()
    w=_T[p]; r=2**((m-b-.1)/12); n=int((len(w)-3)/r); q=np.arange(n)*r; j=q.astype(int); f=(q-j)[:,None]; return (w[j]*(1-f)+w[j+1]*f)*(.3+.7*vel)
def ir(rt=1.9,sec=2.4,seed=1,pre=.018,lo=5200):
    r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR; x=r.normal(size=(n,2))*np.exp(-6.9*t/rt)[:,None]; x[:int(pre*SR)]=0; sos=butter(1,lo/(SR/2),output='sos'); x=sosfilt(sos,x,axis=0); x=sosfilt(butter(1,160/(SR/2),'high',output='sos'),x,axis=0)
    for d,g in((.011,.5),(.019,.42),(.027,.36),(.037,.3),(.049,.25)): x[int(d*SR),0]+=g*9*r.choice([-1,1])*.3; x[int(d*SR*1.07),1]+=g*9*r.choice([-1,1])*.3
    return x/np.sqrt((x**2).sum(0))
_IR=None
class Mix:
    def __init__(s,sec): s.n=int((sec+4)*SR); s.dry=np.zeros((s.n,2),'f4'); s.wet=np.zeros((s.n,2),'f4')
    def add(s,t,y,pan=0.,rv=.3,g=1.):
        i=int(round(t*SR)); 
        if i<0: y=y[-i:]; i=0
        n=min(len(y),s.n-i); 
        if n<=0: return
        l,r=np.cos((pan+1)*np.pi/4)*1.414,np.sin((pan+1)*np.pi/4)*1.414; m=y[:n]*g; q=np.stack([m[:,0]*l*.8+m[:,1]*l*.2,m[:,1]*r*.8+m[:,0]*r*.2],1); s.dry[i:i+n]+=q*(1-rv*.45); s.wet[i:i+n]+=q*rv
    def play(s,k,t,m,d,v,g=1.,rel=None): 
        y=note(k,m,d,v,rel); I=INS[k]; s.add(t,y,I[3],I[4],I[5]*g)
    def hit(s,name,t,v,g=1.,pan=0.,rv=.35,cut=None):
        y=perc(name,v); 
        if cut: n=min(len(y),int(cut*SR)); y=y[:n]*np.cos(np.linspace(0,np.pi/2,n))[:,None]**.7
        s.add(t,y,pan,rv,g)
    def timp(s,t,m,v,g=1.): s.add(t,timp(m,v),.1,.4,g)
    def glock(s,t,m,v,g=1.): s.add(t,glock(m,v),-.35,.4,g)
    def out(s,wet=1.,rt=1.9):
        global _IR
        if _IR is None: _IR=ir(rt)
        
        for c in(0,1): s.dry[:,c]+=oaconvolve(s.wet[:,c],_IR[:,c].astype('f4'))[:s.n].astype('f4')*wet
        return s.dry
if __name__=='__main__':
    for k in INS: Z=load(k); print(k,len(Z))
