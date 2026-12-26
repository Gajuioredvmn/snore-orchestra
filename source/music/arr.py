# 編曲共用：速度曲線、分層、輸出
import numpy as np,soundfile as sf,json,os,subprocess
import orch; from orch import SR,Mix,INS; from scipy.signal import butter,sosfilt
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
    def cover(s): # 每顆旋律音：還醒著的樂團有沒有人在拉它。沒有人拉＝要靠打呼的人唱出來
        D={}
        for st,k,b,d,m,v in s.log:
            if k in band.FAM or base(k) in FAM:
                if not s.gone(base(k),b): D.setdefault(round(b*32),[]).append((int(m),float(v)))
        s.cov=[]
        for q in s.mel:
            c=0
            for o in(-1,0,1): c=max([c]+[v for m,v in D.get(round(q[0]*32)+o,[]) if (m-q[2])%12==0 and m>=q[2]-12])
            s.cov.append(1 if c>0 else 0)
        X=sorted(set(s.X.values())); s.xm=X[-1]
        for x in X: # 旋律從哪一拍開始要靠打呼聲
            w=[c for q,c in zip(s.mel,s.cov) if x<=q[0]<x+10]
            if w and np.mean(w)<.35: s.xm=x; break
        s.xm=dict(s5=44).get(s.name,s.xm); s.cov=[0 if q[0]>=s.xm-.02 else c for q,c in zip(s.mel,s.cov)] # 快樂頌：小提琴一走，剩下的管樂太小聲，旋律就先交出來
        json.dump(dict(cov=s.cov,xm=float(s.xm)),open(OUT+s.name+'_cov.json','w')); print('  旋律交給打呼的拍子',s.xm,'退場',X)
    def ride(s,X,G): # 打呼段的伴奏：強弱跟著原本的管弦樂走，但整體固定退在旋律後面 BED 分貝（旋律由遊戲裡的人唱）
        R='/home/claude/snore/music/orc/'; f=R+s.name+'_A.wav'; SG=[1,.9,1.15,1.12,1.1,1.26,.8,1.28,.86][int(s.name[1])]
        O=sum(sf.read(R+f'{s.name}_{k}.wav',dtype='f4')[0].mean(1) for k in 'ABC')[int(.1*SR):]; N=sum(X[k][:len(O)].mean(1) for k in 'ABC'); w=int(2.*SR); n=min(len(O),len(N))//w; x0=float(s.T(min(s.X.values()))); i0=max(1,int(x0*SR/w)); x1=float(s.T(max(s.X.values())))
        lv=lambda x: 20*np.log10(np.array([band.aw(x[i*w:(i+1)*w])+1e-6 for i in range(n)])); a,b=lv(O),lv(N); wt=(np.arange(n)+.5)*w/SR; k0=np.mean((b-a)[:i0]); md=np.median(a[wt>x1])
        vm=np.interp(wt,[float(s.T(q[0])) for q in s.mel],[q[3] for q in s.mel]); TL=-20.8+20*np.log10((.62+.4*vm)/.94) # 旋律在遊戲裡大概多大聲
        tg=TL-float(os.environ.get('BED',dict(s2=7.,s3=7.,s5=7.).get(s.name,8.)))+np.clip((a-md)*.45,-4,1.5)-20*np.log10(G*.9*SG) # 換算回這裡的音量
        xm=float(s.T(s.xm)); mid=np.interp(wt,[xm-1.5,xm+1.5],[0,1]); r=np.clip(tg-b,-24,9)*mid+np.clip(a+k0-b-.6,-3,7)*(1-mid); r[:i0]=0; r=np.convolve(np.pad(r,2,'edge'),[.1,.2,.4,.2,.1],'valid'); g=10**(np.interp(np.arange(len(X['B']))/w-.5,np.arange(n),r)/20); f0=np.clip((np.arange(len(g))/SR-x0)/2.,0,1); g=1+(g-1)*f0
        for k in 'BC': X[k]*=g[:,None].astype('f4')
        m2=np.interp(np.arange(len(g))/SR,[x0-1,x0+1,xm+1,xm+3],[.45,.85,.95,1.]); X['A']*=(1+(g-1)*m2)[:,None].astype('f4'); print('  伴奏音量 dB',np.round(r[::3],1).tolist())
        # 補洞：伴奏忽然變得太空的地方推上來一點，玩家漏一顆音也不會整個安靜掉
        N=sum(X[k].mean(1) for k in 'ABC'); h=int(.1*SR); W_=int(.45*SR); K=(len(N)-W_)//h; l=np.array([20*np.log10(band.aw(N[i*h:i*h+W_])+1e-6) for i in range(K)]); tt=(np.arange(K)*h+W_/2)/SR; fl=np.maximum(np.interp(tt,wt,tg)-5.,-31.5-20*np.log10(G*.9*SG)); u=np.clip(fl-l,0,8)*np.interp(tt,[xm,xm+2],[0,1])*(tt<float(s.T(s.beats-3)))*(l>-75); u=np.convolve(np.pad(u,3,'edge'),np.hanning(9)[1:-1]/np.hanning(9)[1:-1].sum(),'valid'); q=10**(np.interp(np.arange(len(N))/SR,tt,u)/20)
        for k in 'ABC': X[k]*=q[:,None].astype('f4')
        print('  補洞',round(float((u>1).mean()),2),'最多',round(float(u.max()),1),'dB')
    def eq(s,X): # 樂團退場後，伴奏收掉一點亮度和中頻，把位置讓給旋律
        x0=float(s.T(min(s.X.values()))); x1=float(s.T(max(s.X.values()))); n=len(X['A']); f=np.interp(np.arange(n)/SR,[min(x0,float(s.T(s.xm))-1),float(s.T(s.xm))+1.5],[0,1]).astype('f4')[:,None]; h=butter(1,1150/(SR/2),'high',output='sos'); m=butter(1,[380/(SR/2),1050/(SR/2)],'band',output='sos')
        for k in 'ABC': X[k]=(X[k]-f*(.42*sosfilt(h,X[k],axis=0)+.26*sosfilt(m,X[k],axis=0))).astype('f4')
    def render(s,gain=1.,kb=(80,96,96),wet=1.):
        X={}; s.info={}
        if getattr(s,'pre',None):
            for k in 'ABC': s.S[k].dry*=s.pre; s.S[k].wet*=s.pre
        if s.ev:
            L={}
            for b,_,m,*_r in s.mel: L.setdefault(round(float(b),3),[]).append(int(m))
            pd_=[]
            for x0,x1,br in (s.pad if getattr(s,'pad',None) is not None else [(max(s.X.values()),s.beats-1,4)]): pd_+=band.chords(s.log,L,s.T,x0,x1,br,n=s.name)
            s.info=band.render(s.ev,s.S,L,s.T,pads=pd_,n=s.name); print(s.name,'打呼樂團',s.info)
        for k in 'ABC': X[k]=s.S[k].out(wet); s.S[k]=None
        if s.ev: s.cover(); s.eq(X)
        z=int(float(s.T(max(s.X.values())))*SR) if s.ev else None; pk=np.percentile(np.abs(sum(X[k][:z] for k in 'ABC')).max(1),99.95); G=.82/pk*gain; res={} # 以開場的樂團定音量
        if s.ev: s.ride(X,G); s.dozeoff(X,wet)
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
