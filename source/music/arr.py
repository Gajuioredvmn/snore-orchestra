# 編曲共用：速度曲線、分層、輸出
import numpy as np,soundfile as sf,json,os,subprocess
import orch; from orch import SR,Mix,INS
OUT='/home/claude/snore/music/out/'; os.makedirs(OUT,exist_ok=True)
import band; from band import base,FAM
# 樂團退場的拍子：W 木管 R 銅管 D 打擊 V 小提琴中提琴 L 低音弦樂。過了這一拍，那一組的音全部換成打呼聲
XT=dict(s1=dict(W=20,R=20,D=20,V=32,L=44),s2=dict(W=20,R=20,V=28,D=36,L=36),s3=dict(W=20,R=20,V=20,D=20,L=36),s4=dict(W=48,R=48,V=64,D=80,L=80),s5=dict(L=36,D=36,V=44,R=48,W=56),s6=dict(W=16,R=16,D=16,V=24,L=24),s7=dict(W=24,R=24,V=32,D=40,L=40),s8=dict(W=16,R=16,D=16,V=32,L=42))
if os.environ.get('ORCH'): XT={}
class Song:
    def __init__(s,name,beats,tempo,lead=0.): # tempo: [(拍,BPM)...] 線性內插
        s.name=name; s.beats=beats; s.tp=tempo; g=np.arange(0,beats+16,1/48); b=np.interp(g,[x for x,_ in tempo],[y for _,y in tempo]); s.g=g; s.tt=np.concatenate([[0],np.cumsum(60/b[:-1]/48)])+lead; s.lead=lead; s.len=float(s.T(beats)); s.S={k:Mix(s.len) for k in 'ABC'}; s.mel=[]; s.log=[]; s.r=np.random.default_rng(3); s.X=XT.get(name); s.ev=[]
    def T(s,b): return np.interp(b,s.g,s.tt)
    def n(s,st,k,b,d,m,v=.6,g=1.,hum=.006,rel=None): # 樂器音
        t=float(s.T(b)); d=float(s.T(b+d))-t; lo,hi=INS[k][1],None
        if s.gone(base(k),b): s.ev.append((st,'n',round(float(b),3),t,max(.06,d),int(m),float(np.clip(v,.05,1)),g,k)); s.log.append((st,k,round(b,3),d,m,v)); return
        s.S[st].play(k,t+s.r.normal()*hum,m,max(.06,d),float(np.clip(v*(1+s.r.normal()*.05),.05,1)),g,rel); s.log.append((st,k,round(b,3),d,m,v))
    def gone(s,k,b): return bool(s.X) and b>=s.X[FAM[k]]-1e-6
    def chord(s,st,k,b,d,ms,v=.6,g=1.): [s.n(st,k,b,d,m,v,g) for m in ms]
    def hit(s,st,name,b,v,g=1.,cut=None,pan=0.,rv=.35):
        if s.gone('bd',b): s.ev.append((st,'h',round(float(b),3),float(s.T(b)),cut or 0,0,float(v),g,name)); return
        s.S[st].hit(name,float(s.T(b))+s.r.normal()*.003,v,g,pan,rv,cut)
    def timp(s,st,b,m,v,g=1.):
        if s.gone('timp',b): s.ev.append((st,'t',round(float(b),3),float(s.T(b)),.24,int(m),float(v),g,'timp')); return
        s.S[st].timp(float(s.T(b)),m,v,g)
    def roll(s,st,b,d,m,v0,v1,g=1.,rate=15):
        if s.gone('timp',b): s.ev.append((st,'r',round(float(b),3),float(s.T(b)),float(s.T(b+d)-s.T(b)),int(m),(float(v0),float(v1)),g,'roll')); return
        a,z=float(s.T(b)),float(s.T(b+d)); N=max(2,int((z-a)*rate)); [s.S[st].timp(a+(z-a)*i/N,m,v0+(v1-v0)*i/N,g*.8) for i in range(N)]
    def glock(s,st,b,m,v,g=1.):
        if s.gone('gl',b): s.ev.append((st,'n',round(float(b),3),float(s.T(b)),.3,int(m),float(v),g*.8,'pcS')); return
        s.S[st].glock(float(s.T(b)),m,v,g)
    def dozeoff(s,X,wet=1.): # 每一組退場：最後那個音越拉越低，睡著。音量只比當下大一點點，不會突然嚇人
        done={}; Z_=Mix(s.len); T_=X['A']+X['B']+X['C']
        def loc(t): a,b=max(0,int((t-2.2)*SR)),int((t+1.2)*SR); q=[band.aw(T_[i:i+SR//2].mean(1)) for i in range(a,b,SR//2)]; return float(np.sqrt(np.mean(np.square(sorted(q)[len(q)//3:]))))
        for f,x in sorted(s.X.items(),key=lambda q:q[1]):
            t=float(s.T(x)); j=done.get(x,0); done[x]=j+1; t+=j*.10
            if f=='D':
                y=orch.timp(43,.55); gd=min(.75,loc(t)*1.05/band.aw(y[:SR//2].mean(1))); [Z_.timp(t+dt,43,v,gd) for dt,v in((0.,.55),(.26,.42),(.60,.30),(1.06,.20))]
                continue
            L=[q for q in s.log if FAM.get(base(q[1]))==f and x-4<=q[2]<x-1e-6]
            if not L: continue
            b1=max(q[2] for q in L); L=[q for q in L if q[2]>b1-1.01]; P={}
            for q in L: P.setdefault(int(q[4]),q)
            K=sorted(P)[::-1][:3] if f!='L' else sorted(P)[:2]
            Y=[]
            for i,m in enumerate(K):
                k=base(P[m][1]); k=dict(cb='vc',gl='fl',hp='fl',cel='fl',tu='tb').get(k,k); mm=m
                lo,hi=dict(vn=(55,88),va=(48,76),vc=(38,64),fl=(62,88),ob=(60,84),cl=(52,82),bn=(36,62),hn=(40,70),tp=(56,80),tb=(40,64),pc=(74,96))[k]
                while mm<lo: mm+=12
                while mm>hi: mm-=12
                y=orch.note(k,mm,2.0,.62,rel=.05); n=int(1.5*SR); u=np.arange(n)/SR; p=np.cumsum(2**(-(8.5*(u/1.5)**1.7+.25*np.sin(2*np.pi*5*u)*np.clip(u/.5,0,1))/12)); p=p[p<len(y)-2]; j_=p.astype(int); fr=(p-j_)[:,None]; z=y[j_]*(1-fr)+y[j_+1]*fr; e=np.interp(np.arange(len(z))/SR,[0,.03,.7,1.5],[.3,1.,.8,0])**1.2; Y.append((i,k,(z*e[:,None]).astype('f4')*INS[k][5]))
            N_=max(len(y) for _,_,y in Y); q=np.zeros((N_,2),'f4')
            for _,_,y in Y: q[:len(y)]+=y
            gd=loc(t)*1.15/np.sqrt(sum(abs(v-x)<1e-6 for v in s.X.values()))/band.aw(q[:int(.8*SR)].mean(1))
            for i,k,y in Y: Z_.add(t+i*.02,y,INS[k][3],.4,gd)
        y=Z_.out(wet); n=min(len(y),len(X['A'])); X['A'][:n]+=y[:n]
    def ride(s,X): # 打呼段的音量曲線跟著原本管弦樂的強弱走（只推 B、C，低音與帶頭的人不動）
        R='/home/claude/snore/music/orc/'; f=R+s.name+'_A.wav'
        if not os.path.exists(f): return
        O=sum(sf.read(R+f'{s.name}_{k}.wav',dtype='f4')[0].mean(1) for k in 'ABC')[int(.1*SR):]; N=sum(X[k][:len(O)].mean(1) for k in 'ABC'); w=int(2.*SR); n=min(len(O),len(N))//w; x0=float(s.T(min(s.X.values()))); i0=max(1,int(x0*SR/w))
        lv=lambda x: np.array([band.aw(x[i*w:(i+1)*w])+1e-6 for i in range(n)]); a,b=lv(O),lv(N); k0=np.exp(np.mean(np.log(b[:i0]/a[:i0]))); x1=float(s.T(max(s.X.values()))); wt=(np.arange(n)+.5)*w/SR; mid=(wt>x0-1)&(wt<x1+1); r=np.clip(20*np.log10(a*k0/b)-.6,-3,np.where(mid,7.,getattr(s,'rmax',4.))); r[:i0]=0; r=np.convolve(np.pad(r,2,'edge'),[.1,.2,.4,.2,.1],'valid'); g=10**(np.interp(np.arange(len(X['B']))/w-.5,np.arange(n),r)/20); f0=np.clip((np.arange(len(g))/SR-x0)/2.,0,1); g=1+(g-1)*f0
        for k in 'BC': X[k]*=g[:,None].astype('f4')
        md=np.interp(np.arange(len(g))/SR,[x0-1,x0+1,x1,x1+2],[.45,.85,.85,.45]); X['A']*=(1+(g-1)*md)[:,None].astype('f4'); print('音量跟隨 dB',np.round(r[::3],1).tolist())
    def render(s,gain=1.,kb=(80,96,96),wet=1.):
        X={}; s.info={}
        if getattr(s,'pre',None):
            for k in 'ABC': s.S[k].dry*=s.pre; s.S[k].wet*=s.pre
        if s.ev:
            L={}
            for b,_,m,*_r in s.mel: L.setdefault(round(float(b),3),[]).append(int(m))
            pd_=[]
            for x0,x1,br in (s.pad if getattr(s,'pad',None) is not None else [(max(s.X.values()),s.beats-1,4)]): pd_+=band.chords(s.log,L,s.T,x0,x1,br)
            s.info=band.render(s.ev,s.S,L,s.T,pads=pd_); print(s.name,'打呼樂團',s.info)
        for k in 'ABC': X[k]=s.S[k].out(wet); s.S[k]=None
        if s.ev: s.ride(X); s.dozeoff(X,wet)
        tot=X['A']+X['B']; tot+=X['C']; pk=np.percentile(np.abs(tot).max(1),99.95); G=.82/pk*gain; res={}
        n=int((s.len+3.2)*SR)
        for i,k in enumerate('ABC'):
            x=np.tanh(X[k][:n]*G*1.02); f=int(1.6*SR); x[-f:]*=np.linspace(1,0,f)[:,None]**2; p=np.zeros((int(.1*SR),2),'f4'); p[int(.05*SR)]=.95; y=np.concatenate([p,x]).astype('f4'); X[k]=None # 開頭放一個對時脈衝
            w=f'{OUT}{s.name}_{k}.wav'; sf.write(w,y,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-c:a','libmp3lame','-b:a',f'{kb[i]}k','-joint_stereo','1',w[:-3]+'mp3'],check=True); res[k]=(round(float(np.sqrt((x**2).mean())),3),round(float(np.abs(x).max()),2),os.path.getsize(w[:-3]+'mp3'))
        print(s.name,'長',round(s.len,1),'s',res,flush=True); return res
def merge_mono(L): # 同時刻取最高音當旋律
    d={}
    for b,l,m,*_ in L:
        k=round(b,3)
        if k not in d or m>d[k][2]: d[k]=(b,l,m)
    return [d[k] for k in sorted(d)]
