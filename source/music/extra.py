# 片尾〈搖籃曲〉（音樂盒→弦樂→鼾聲合唱）、彩蛋垃圾車〈少女的祈禱〉
import numpy as np,soundfile as sf,subprocess,os,sys; sys.path.insert(0,'/home/claude/snore/music'); import pd as P,inst,snore as sn
from orch import SR,Mix; from scipy.signal import butter,sosfilt
O='/home/claude/snore/dist/a/'
def enc(y,name,kb=80): 
    pre=np.zeros((int(.1*SR),y.shape[1]) if y.ndim>1 else int(.1*SR)); pre[int(.05*SR)]=.95; sf.write('/tmp/x.wav',np.concatenate([pre,y]),SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/x.wav','-c:a','libmp3lame','-b:a',f'{kb}k',O+name],check=True); print(name,round(len(y)/SR,1),'s',os.path.getsize(O+name)//1024,'KB')
TN={}
def lull():
    global tone,fin; from tune import tone; from sing import fin
    d,T=P.load('lull'); v=[(t-.0,l,m) for t,l,m,_ in T[0][3] if t<54]; a=[(t,l,m) for t,l,m,_ in T[1][3] if t<54]; bpm=80.; q=60/bpm
    # 旋律：把切分連音合起來
    v.sort(); mel=[]
    for t,l,m in v:
        if mel and mel[-1][2]==m and abs(mel[-1][0]+mel[-1][1]-t)<.02: mel[-1][1]+=l
        else: mel.append([t,l,m])
    t0=mel[0][0]-.5; body=54-t0; L=(body*2+5)*q; M=Mix(L); S=np.zeros(int((L+1)*SR)); r=np.random.default_rng(2)
    for rep in(0,1):
        off=(rep*body-t0+.2)
        for t,l,m in mel:
            b=(t+off)*q; 
            if rep==0: M.glock(b,m+12,.5,.55); M.play('hp',b,m,l*q,.34,.55)
            else:
                M.play('vn',b,m+12 if m<72 else m,l*q*.98,.46,.55); M.play('cl',b,m,l*q*.95,.40,.45)
                k=('zhen','xia','ke','cai')[int(t/3)%4]; dd=round(min(1.3,max(.45,l*q*.95)),2) # 四個人輪流唱，全部在同一個八度
                if (k,m,dd) not in TN: TN[(k,m,dd)]=fin(tone(k,m,dd,'m'),.085)
                y=TN[(k,m,dd)]; i=int(b*SR); S[i:i+len(y)]+=y[:max(0,len(S)-i)]*.72
        for t,l,m in a:
            if t<t0-.6: continue
            b=(t+off)*q
            if b<0: continue
            if m<52: M.play('hp',b,m,l*q,.36,.7); (M.play('vcP',b,m if m>=36 else m+12,l*q,.4,.6) if rep else None)
            else: M.play('hp',b+.012*r.uniform(),m,l*q,.26,.5); (M.play('va',b,m,l*q,.26,.34) if rep and m>=50 else None)
    e=(2*body-.3+.2)*q
    for i,m in enumerate((39,46,51,55,58,63,67,70,75,79,82,87)): M.play('hp',e+i*.085,m,3.,.36,.8)
    M.glock(e+1.05,87,.4,.5); M.play('vn',e,75,3.2,.34,.4); M.play('va',e,58,3.2,.34,.4); M.play('vc',e,39+12,3.2,.36,.5)
    x=M.out(1.25); n=min(len(x),len(S)); x=x[:n]; x+=S[:n,None]*.55*np.abs(x).max()/.8; x*=.72/np.percentile(np.abs(x).max(1),99.95); f=int(2.4*SR); x[-f:]*=np.linspace(1,0,f)[:,None]**1.5; enc(np.tanh(x),'credits.mp3',96)
def truck():
    d,T=P.load('maid'); t=T[0][3]; q=60/116.; out=np.zeros(int(9.2*4*q*SR)); 
    for b in range(9):
        for tt,l,m,_ in t:
            if not (b*4-1e-3<=tt<b*4+4-1e-3): continue
            i=int(tt*q*SR); n=int(min(l,1.6)*q*SR*1.02); x=np.arange(n)/SR; f=440*2**((m+12-69)/12); e=np.minimum(1,x*300)*np.exp(-x*1.7)*np.clip((n/SR-x)/.03,0,1); s=np.sign(np.sin(2*np.pi*f*x))*.5+np.sin(2*np.pi*f*x)*.5+.25*np.sin(4*np.pi*f*x); k=min(n,len(out)-i); out[i:i+k]+=(s*e*.3)[:k]
    s=butter(3,[480/(SR/2),3300/(SR/2)],'band',output='sos'); y=np.tanh(sosfilt(s,out)*2.6)*.5; n=len(y); tt=np.arange(n)/SR; w=np.interp(np.cumsum(1+.010*np.cos(np.pi*tt/tt[-1])),np.arange(n),y); r=np.random.default_rng(1); en=sosfilt(butter(2,[45/(SR/2),190/(SR/2)],'band',output='sos'),r.normal(size=n)); en*=(1+.6*np.sin(2*np.pi*11.5*tt)); en/=np.abs(en).max(); d1=int(.11*SR); w=w+.35*np.concatenate([np.zeros(d1),w[:-d1]]); enc((w*.85+en*.14).astype('f4'),'truck.mp3',56)
if __name__=='__main__': [dict(truck=truck,lull=lull)[k]() for k in (sys.argv[1:] or ['truck','lull'])]
