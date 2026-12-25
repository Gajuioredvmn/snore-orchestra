# 編曲共用：速度曲線、分層、輸出
import numpy as np,soundfile as sf,json,os,subprocess
import orch; from orch import SR,Mix,INS
OUT='/home/claude/snore/music/out/'; os.makedirs(OUT,exist_ok=True)
class Song:
    def __init__(s,name,beats,tempo,lead=0.): # tempo: [(拍,BPM)...] 線性內插
        s.name=name; s.beats=beats; s.tp=tempo; g=np.arange(0,beats+16,1/48); b=np.interp(g,[x for x,_ in tempo],[y for _,y in tempo]); s.g=g; s.tt=np.concatenate([[0],np.cumsum(60/b[:-1]/48)])+lead; s.lead=lead; s.len=float(s.T(beats)); s.S={k:Mix(s.len) for k in 'ABC'}; s.mel=[]; s.log=[]; s.r=np.random.default_rng(3)
    def T(s,b): return np.interp(b,s.g,s.tt)
    def n(s,st,k,b,d,m,v=.6,g=1.,hum=.006,rel=None): # 樂器音
        t=float(s.T(b)); d=float(s.T(b+d))-t; lo,hi=INS[k][1],None
        s.S[st].play(k,t+s.r.normal()*hum,m,max(.06,d),float(np.clip(v*(1+s.r.normal()*.05),.05,1)),g,rel); s.log.append((st,k,round(b,3),d,m,v))
    def chord(s,st,k,b,d,ms,v=.6,g=1.): [s.n(st,k,b,d,m,v,g) for m in ms]
    def hit(s,st,name,b,v,g=1.,cut=None,pan=0.,rv=.35): s.S[st].hit(name,float(s.T(b))+s.r.normal()*.003,v,g,pan,rv,cut)
    def timp(s,st,b,m,v,g=1.): s.S[st].timp(float(s.T(b)),m,v,g)
    def roll(s,st,b,d,m,v0,v1,g=1.,rate=15):
        a,z=float(s.T(b)),float(s.T(b+d)); N=max(2,int((z-a)*rate)); [s.S[st].timp(a+(z-a)*i/N,m,v0+(v1-v0)*i/N,g*.8) for i in range(N)]
    def glock(s,st,b,m,v,g=1.): s.S[st].glock(float(s.T(b)),m,v,g)
    def render(s,gain=1.,kb=(80,96,96),wet=1.):
        X={}
        for k in 'ABC': X[k]=s.S[k].out(wet); s.S[k]=None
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
