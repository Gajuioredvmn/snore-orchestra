# 打呼樂團：把樂譜裡每一個樂器音換成打呼聲（低音、和弦、旋律墊底、節奏全部都是）
import numpy as np,os,hashlib; import snw,snore as sn,orch
from snw import synth
from scipy.signal import butter,sosfilt
SR=44100; CA='/home/claude/snore/music/cache3/'; os.makedirs(CA,exist_ok=True)
def flt(x,lo=None,hi=None,o=2):
    if lo: x=sosfilt(butter(o,lo/(SR/2),'high',output='sos'),x)
    if hi: x=sosfilt(butter(o,min(.98,hi/(SR/2)),'low',output='sos'),x)
    return x
_aw={}
def aw(x): # 人耳加權後的音量
    n=len(x); 
    if n not in _aw:
        f=np.fft.rfftfreq(n,1/SR); f2=f*f; _aw[n]=((12194**2*f2**2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589).astype('f4')
    X=np.fft.rfft(x)*_aw[n]; return float(np.sqrt((np.abs(X)**2).sum()*2)/n)+1e-9
def rm(x): return float(np.sqrt((x**2).mean()))+1e-9
U=lambda x: x/rm(x)
def mixv(*L): n=min(len(x) for x,_ in L); return sum(U(x[:n])*g for x,g in L)
# ---- 音色：真打呼錄音調上音高，角色 → 幾個人，每個人的錄音和口型不一樣 ----
from rs import snr,raw,seg,comb,lead,hp as hp_
from rs import grv,mouth
def bass(m,d,v):
    k,fs,mo=[('dog',.93,'ㄛ'),('snap',.93,'ㄚ')][v%2]; y=grv(m,d,k,fs,mo,[33,29][v%2],.62,.03,.003,1.0,seed=v,lo=230); z=U(synth(m+12,d+.05,'deep',fs=.98,ap=.14,flat=.35,glide=.97,seed=v+9)); n=min(len(y),len(z)); return flt(y[:n]+z[:n]*.30,45,3200)
def bari(m,d,v):
    k,fs,mo,mx=[('snap',.99,'ㄛ',('man',.5)),('dog',1.02,'ㄨ',None),('snap',1.04,'ㄟ',('dog',.6))][v%3]; return flt(grv(m,d,k,fs,mo,[40,44,37][v%3],.68,.02,.003,1.0,seed=v,mix=mx),80,4600)
def mid(m,d,v):
    k,fs,mo,mx=[('dog',1.14,'鼻',None),('snap',1.14,'ㄛ',('mid',.4)),('dog',1.10,'ㄟ',('man',.4)),('snap',1.18,'ㄨ',None)][v%4]; return flt(grv(m,d,k,fs,mo,[44,41,48,46][v%4],.62,.02,.004,1.0,seed=v,mix=mx),150,6000)
def high(m,d,v):
    k,fs,mo=[('snap',1.32,'鼻'),('dog',1.32,'ㄛ'),('snap',1.38,'ㄟ')][v%3]; y=grv(m,d,k,fs,mo,[50,54,47][v%3],.55,.02,.005,1.0,seed=v); w=sn.whistle(m,d+.05,.30,.95,.006,5.3,a=.03,r=.10,h2=.10); n=min(len(y),len(w)); return flt(U(y[:n])+U(w[:n])*.40,260,8000)
def wh(m,d,v): w=U(sn.whistle(m,d+.05,[.40,.26,.55][v%3],.93,.007,[5.2,5.8,4.9][v%3],a=.022 if d<.4 else .05,r=.10,h2=[.10,.16,.06][v%3])); b=U(hp_(seg('light2',d+.05,1.3,v),1500)); n=min(len(w),len(b)); return flt(w[:n]+b[:n]*.20,400,11000)
def brass(m,d,v): # 嘴唇噗嚕嚕
    k,fs=[('snap',1.06),('dog',1.10)][v%2]; y=grv(m,d,k,fs,['ㄍ','ㄚ'][v%2],[41,46][v%2],.62,.03,.003,1.0,seed=v); z=U(synth(m,d+.05,'nasal',fs=1.2,ap=.15,flat=.6,glide=.96,seed=v+2)); n=min(len(y),len(z)); return flt(y[:n]+z[:n]*.45,150,6500)
def pop(m,d,v): # 嘴唇一放：噗
    n=int(.20*SR); t=np.arange(n)/SR; y=U(synth(m,.21,['mid','man','nasal'][v%3] if m>45 else 'deep',fs=1.05 if m>45 else .92,ap=.12,flat=.6,glide=1.12,gt=.018,seed=v)[:n]); q=U(comb(seg('snap',.20,1.1,v),m,.16))[:n]; y=(y+q*.8)*np.exp(-t/(.055 if m>50 else .080)); c=flt(sn.rng.normal(size=n),900,5000)*np.exp(-t/.004); return y+U(c)*.35*np.exp(-t/.004)
def snt(m,d,v): # 短短一聲：齁
    k,fs,mo=[('snap',1.02,'ㄛ'),('dog',1.06,'ㄍ'),('snap',1.10,'鼻'),('dog',1.0,'ㄚ')][v%4]; fs=fs if m>=50 else fs*.93; n=int(.23*SR); t=np.arange(n)/SR; y=grv(m,.23,k,fs,mo,34,.55,.14,.002,.93,seed=v,lo=0 if m>=50 else 240)[:n]; e=np.interp(t,[0,.010,.05,.13,.23],[0,1.,.92,.55,0]); return flt(y*e,60 if m<50 else 130,5600)
def trem(m,d,v): # 抖弓 → 一連串小小的「齁齁齁齁」
    y=(mid if m<67 else high)(m,d,v); n=len(y); r=7.4+.5*(v%3); u=(np.arange(n)/SR*r+.13*v)%1; return y*(.16+.84*np.where(u<.10,np.sin(u/.10*np.pi/2),np.clip(np.cos((u-.10)/.90*np.pi/2),0,1)**1.2))
def inh(m,d,v): # 吸一口：越來越大聲，最後收掉
    k,fs,mo=[('dog',1.06,'鼻'),('snap',1.02,'ㄛ'),('dog',1.02,'ㄍ'),('snap',1.10,'ㄟ')][v%4]; y=grv(m,d,k,fs,mo,[42,38,45,40][v%4],.70,.03,.003,.97,seed=v); n=len(y); t=np.linspace(0,1,n); return flt(y,90,5200)*np.interp(t,[0,.05,.72,.90,1],[0,.34,1.,.80,0])
def exh(m,d,v): # 吐一口：氣音加一點鼻哨，往下滑
    y=U(synth(m,d+.05,'light2',fs=1.15,ap=.60,flat=.4,glide=.97,seed=v,fall=.012)); w=U(sn.whistle(m+12,d+.05,.65,.98,.004,5.,a=.06,r=.2,h2=.05,fall=.03)); b=U(sn.breath(int((d+.05)*SR),500,5000)); n=min(len(y),len(w),len(b)); t=np.linspace(0,1,n); return (y[:n]+.34*w[:n]+.30*b[:n])*np.interp(t,[0,.10,.35,1],[0,1.,.75,0])
def sigh(m,d,v): # 吐一口氣：咻～，只有氣，沒有音高，不會跟旋律打架
    n=int((d+.05)*SR); sn.rng=np.random.default_rng(v*7+3); y=U(sn.breath(n,700,5200))+U(synth(m,d+.05,'light2',fs=[1.1,1.2,1.0][v%3],ap=.96,flat=.4,glide=.97,seed=v)[:n])*.6; t=np.linspace(0,1,n); return y*np.interp(t,[0,.10,.35,1],[0,1.,.7,0])
R=dict(sigh=sigh,bass=bass,bari=bari,mid=mid,high=high,wh=wh,brass=brass,pop=pop,snt=snt,trem=trem,inh=inh,exh=exh); NV=dict(sigh=3,bass=2,bari=3,mid=4,high=3,wh=3,brass=2,pop=3,snt=4,trem=3,inh=4,exh=3)
_c={}
def dq(d,r=''): # 音長取整，樣本才能重複用
    if r in('inh','exh','sigh'): return round(d/.05)*.05
    return round(min(d,.6)/.05+.499)*.05 if d<.6 else round(d/.2+.499)*.2
def smp(r,v,m,d):
    k=(r,v,int(m),round(d,2))
    if k in _c: return _c[k]
    f=CA+'%s%d_%d_%d.npy'%(r,v,m,round(d*100))
    if os.path.exists(f): _c[k]=np.load(f).astype('f4')/8000.; return _c[k]
    y=U(R[r](m,d+(0 if r in('inh','exh','sigh') else .14),v)); y=U(y+flt(y,1100)*{'bass':1.7,'bari':1.5,'mid':1.0,'snt':1.4,'inh':1.2,'brass':.7,'trem':.8}.get(r,0)); p=np.abs(y).max(); y=np.tanh(y/3.4)*3.4 if p>3.4 else y; q_=f+'.%d.npy'%os.getpid(); np.save(q_,(y*8000).clip(-32767,32767).astype('i2')); os.replace(q_,f); _c[k]=y.astype('f4'); return _c[k]
def tone(r,v,m,d): # 一顆音：樣本＋起音收尾
    y=smp(r,v,m,dq(d,r))
    if r in('pop','snt','inh','exh','sigh'): return y.copy()
    sh=d<.42; rel=.055 if sh else .12; n=min(len(y),int((d+rel)*SR)); y=y[:n].copy(); a=int((.006 if sh else .030 if r!='wh' else .045)*SR); y[:a]*=np.sin(np.linspace(0,np.pi/2,a))**1.2; q=min(n,int(rel*SR)); y[-q:]*=np.cos(np.linspace(0,np.pi/2,q))**1.4
    if sh: y*=np.interp(np.linspace(0,1,n),[0,.12,.55,1],[.72,1.,.90,.55])
    else: t=np.linspace(0,1,n); y*=np.interp(t,[0,.10,.6,1],[.80,1.,.76,.50])
    return y
# ---- 節奏 ----
def _b(d,lo,hi,seed): sn.rng=np.random.default_rng(seed); return U(sn.breath(int(d*SR),lo,hi))
_p={}
def drum(name,v,i=0):
    k=(name,int(v*4),i%4)
    if k in _p: return _p[k]
    j=i%4
    if name=='bd': n=int(.20*SR); t=np.arange(n)/SR; y=U(flt(synth(31+j%2,.21,'deep',fs=.8,ap=.05,flat=.3,glide=1.7,gt=.03,seed=j)[:n],35,190))*np.exp(-t/.060)*1.5+U(flt(synth(43,.21,'rough',fs=.9,ap=.2,seed=j)[:n],200,1600))*np.exp(-t/.022)*.30
    elif name=='sn': n=int(.17*SR); t=np.arange(n)/SR; y=U(flt(synth(55+j,.18,'snap',fs=1.15,ap=.55,flat=.1,glide=1.2,gt=.02,seed=j)[:n],420,6500))*np.exp(-t/.045)+_b(.17,1500,8000,j)*np.exp(-t/.035)*.7
    elif name=='shk': n=int(.075*SR); t=np.arange(n)/SR; y=_b(.075,3200,10000,j)*np.minimum(1,t/.008)*np.exp(-t/.026)
    elif name=='wood': y=pop(74+(j%2)*5,.2,j)*.9
    elif name in('cym','sus','tam'): d=1.5 if name=='cym' else 1.1; n=int(d*SR); t=np.arange(n)/SR; y=_b(d,900,8500,j+7)*np.minimum(1,t/.03)*np.exp(-t/(.42 if name=='cym' else .32))+U(flt(synth(48,d,'light',fs=1.2,ap=.9,flat=.8,seed=j)[:n],700,5000))*np.exp(-t/.25)*.35
    elif name=='roll': d=1.7; n=int(d*SR); t=np.arange(n)/SR; y=_b(d,1100,8000,j+17)*(t/d)**1.8*np.minimum(1,(d-t)/.03)
    elif name=='tri': n=int(.16*SR); y=sn.whistle(98+j%2,.16,.12,.9,.004,6.,a=.004,r=.10,h2=.25)[:n]
    else: raise KeyError(name)
    _p[k]=(y/max(np.abs(y).max(),1e-6)).astype('f4'); return _p[k]
FAM={}
for f,L in dict(W='fl pc ob cl hp gl cel',R='hn tp tb tu',V='vn va',L='vc cb bn',D='bd sn shk wood cym sus roll tri timp tam').items():
    for q in L.split(): FAM[q]=f
def base(k): return k if k in FAM else k.rstrip('SPT') if k.rstrip('SPT') in FAM else k[:2]
def role(k,m,d):
    b,a=base(k),k[len(base(k)):] if k not in FAM else ''
    if a=='P' or b=='hp': return 'snt' if m<74 else 'wh'
    if a=='S' and m<62 and d<.30: return 'snt' # 低音的短音：一聲一聲的「齁」，不要連成馬達
    if a=='T': return 'trem' if m>=48 else 'bari'
    if b in('cb','tu'): return 'bass'
    if b in('vc','bn'): return 'bass' if m<43 else 'bari' if m<60 else 'mid'
    if b=='tb': return 'bari' if m<50 else 'brass'
    if b=='tp': return 'brass' if m<80 else 'high'
    if b in('va','hn'): return 'bari' if m<53 else 'mid' if m<70 else 'high'
    if b in('vn','cl','ob'): return 'bari' if m<53 else 'mid' if m<67 else 'high' if m<85 else 'wh'
    return 'wh' if m>=74 else 'high' if m>=62 else 'mid'
PAN=dict(bass=.05,bari=.22,mid=-.05,high=-.25,wh=.35,brass=-.35,pop=.12,snt=.12,trem=.15); RV=dict(bass=.14,bari=.2,mid=.28,high=.3,wh=.42,brass=.26,pop=.24,snt=.20,trem=.32)
DB=dict(bass=1.45,bari=1.12,mid=.92,high=.86,wh=.62,brass=.95,pop=1.1,snt=1.15,trem=.85) # 跟原本樂器一樣響之後，再乘這個
_lv={}
def level(k,m,d,v): # 原本那個樂器這顆音有多響
    q=(k,int(m),round(min(d,.8),1),round(v,1))
    if q not in _lv: y=orch.note(k,m,min(d,.8),max(.05,q[3])); y=y.mean(1); n=min(len(y),int(max(.12,min(d,.5))*SR)); _lv[q]=aw(y[:n])*orch.INS[k][5]
    return _lv[q]
TRB={1:[(0,-12),(47.98,0),(81.98,-12),(153.48,0),(169.98,-12)],2:[(0,0)],3:[(0,12)],4:[(0,-12)],5:[(0,0)],6:[(0,0),(39.9,12),(59.9,0)],7:[(0,0),(129.5,12)],8:[(0,0),(173.98,12)]} # 旋律唱在哪個八度：(從第幾拍起, 移幾個半音)。整段一起移，不會一人一個八度
def tr_(n,b): return [t for x,t in TRB[int(str(n).strip('s'))] if b>=x-1e-6][-1]
HINT=.38; LG=float(os.environ.get('LG','2.5')); IG=float(os.environ.get('IG','1.3')); LEQ=float(os.environ.get('LEQ','0')) # 帶頭那口真打呼、吸氣的量
def render(ev,S,mel,T,r=None,pads=None,n=0):
    """ev：[(層,種類,拍,秒,長,音高,力度,倍率)]；S：各層的 Mix；mel：{拍:音高} 旋律"""
    r=r or np.random.default_rng(4); G={}; cnt={}; mk=np.array(sorted(mel)) if mel else np.zeros(0); mt=np.array([float(T(b)) for b in mk]); mp=np.array([max(mel[b])+tr_(n,b) for b in mk]) if len(mk) else mk
    def top(t,d): # 這段時間裡，旋律唱到的最低音
        if not len(mt): return 99
        i=max(0,np.searchsorted(mt,t+.02)-1); j=max(i+1,np.searchsorted(mt,t+min(d,.6)-.02)); return float(mp[i:j].min())
    def ismel(b,m):
        if not len(mk): return False
        i=np.searchsorted(mk,b-.03); return i<len(mk) and abs(mk[i]-b)<.03 and any((m-q)%12==0 for q in mel[mk[i]]) and m>=53
    for st,kd,b,t,d,m,v,g,k in ev:
        if kd!='n': continue
        f=base(k); lead=f in('vn','fl','pc','ob','cl','tp','gl','cel') and ismel(b,m)
        if lead: # 旋律留給玩家點；這裡只剩很小聲的提示
            if st=='B': continue
            if st=='C': continue
            key=(st,round(t,2),'mel'); q_=[u for u in mel[mk[min(len(mk)-1,np.searchsorted(mk,b-.03))]] if (m-u)%12==0]; m2=(q_[0] if q_ else m)+tr_(n,b)
            q=G.get(key); 
            if q is None: G[key]=dict(t=t,d=d,m=m2,v=v,g=g*HINT,k=k,r='mid' if m2<62 else 'high' if m2<82 else 'wh',st=st,n=1,mel=1)
            continue
        key=(st,round(t*40)/40,int(m)); q=G.get(key)
        if q is None: G[key]=dict(t=t,d=d,m=m,v=v,g=g,k=k,r=role(k,m,d),st=st,n=1)
        else: q['n']+=1; q['d']=max(q['d'],d); q['v']=max(q['v'],v); q['g']=max(q['g'],g)
    E=sorted(G.values(),key=lambda q:q['t']); low={}; nr=[0,0]
    for q in E: # 讓位：伴奏的音不要壓在旋律上面或黏著旋律，搬到旋律下面去；搬不下去的就變小聲
        if q.get('mel') or q['r'] in('bass','pop'): continue
        tp_=top(q['t'],q['d']); lim=tp_-3; m=q['m']
        if m<=lim:
            if (tp_-m)%12==0 and tp_-m<13: q['g']*=.3 # 剛好低八度跟著旋律走的，收小一點，免得分不清哪個才是旋律
            continue
        while m>lim and m-12>=43: m-=12
        if m<=lim: q['m']=m; q['r']=role(q['k'],m,q['d']); q['g']*=.85*(.3 if (tp_-m)%12==0 and tp_-m<13 else 1); nr[0]+=1
        else: q['g']*=.38; nr[1]+=1
    print('  讓位：搬低',nr[0],'變小',nr[1],'其他',len(E)-sum(nr))
    for q in E: # 低音區不要兩個人擠在一起，會糊
        if q['r'] in('bari','bass') and q['m']<52: low.setdefault((q['st'],round(q['t']*40)/40),[]).append(q)
    drop=set()
    for L in low.values():
        L.sort(key=lambda q:q['m'])
        for a,c in zip(L,L[1:]):
            if c['m']-a['m']<5: drop.add(id(c))
    Bs=sorted((q for q in E if q['r']=='bass' and id(q) not in drop),key=lambda q:(q['st'],q['t']))
    for a_,c_ in zip(Bs,Bs[1:]+[None]):
        gap=(c_['t']-a_['t']) if c_ and c_['st']==a_['st'] else 1.2
        if gap>.30 and a_['v']<.90: a_['d']=max(a_['d'],min(gap*.84,.95))
    for q in E:
        if id(q) in drop: continue
        rl=q['r']; i=cnt.get(rl,0); cnt[rl]=i+1;
        if os.environ.get('SOLO') and rl not in os.environ['SOLO'].split(','): continue
        nv=NV[rl]; lv=level(q['k'],q['m'],q['d'],q['v'])*q['g']*DB[rl]*(1+.18*min(q['n']-1,3)); N=2 if (q['n']>=3 and q['d']>.35 and rl not in('bass','pop','snt')) else 1; m=q['m']
        if rl=='bass':
            while m<29: m+=12
        for j in range(N):
            y=tone(rl,(i+j*1)%nv,m,q['d']); n=min(len(y),int(max(.12,min(q['d'],.5))*SR)); a=aw(y[:n]); w=y*(lv/a/np.sqrt(N)); t=q['t']+r.normal()*.005+j*.012; pan=np.clip(PAN[rl]+((i*7+j*3)%5-2)*.17,-.7,.7); S[q['st']].add(t,np.stack([w,w],1).astype('f4'),pan,RV[rl],1.)
    if pads and 'nopad' not in os.environ.get('SOLO',''): cnt['pad']=breath_(pads,S,r)
    if 'nodrum' in os.environ.get('SOLO',''): ev=[]
    # 節奏
    for st,kd,b,t,d,m,v,g,k in ev:
        i=cnt.get(kd+str(k),0); cnt[kd+str(k)]=i+1
        if kd=='h': y=drum(k,v,i); q={'bd':.95,'sn':.55,'shk':.45,'wood':.50,'cym':.50,'sus':.42,'roll':.42,'tri':.30,'tam':.5}.get(k,.5); y=y*q*(.25+.75*v**1.3)*g; S[st].add(t,np.stack([y,y],1),{'shk':.35,'wood':-.3,'sn':.12,'cym':-.2,'sus':.25,'tri':.45}.get(k,0.),.22 if k in('bd','shk') else .32,1.)
        if kd=='t': 
            m2=m
            while m2<33: m2+=12
            y=tone('bass',i%2,m2,max(.18,min(d or .26,.3))); y=y/np.abs(y).max(); z=drum('bd',v,i); n=max(len(y),len(z)); w=np.zeros(n,'f4'); w[:len(y)]+=y*.62; w[:len(z)]+=z*.55; w*=(.25+.75*v**1.2)*g*.62; S[st].add(t,np.stack([w,w],1),.1,.24,1.)
        if kd=='r': # 滾奏：一口長長的呼嚕，越來越大聲
            m2=m; v0,v1=v
            while m2<33: m2+=12
            y=grv(m2,d+.08,'dog',.92,'ㄍ',33,.75,.03,.003,1.0,seed=i,lo=240); z=grv(m2+12,d+.08,'snap',1.0,'ㄛ',36,.6,.02,.003,1.0,seed=i+3); n=min(len(y),len(z)); u=np.arange(n)/SR; tq_=.5-.5*np.cos(2*np.pi*(9.5*u+1.6*u*u/max(.6,d))); w=U(flt(U(y[:n])+.55*U(z[:n]),45,3000))*(.22+.78*tq_); e=np.interp(np.arange(n)/SR,[0,d*.9,d+.1],[.25+.75*v0**1.2,.25+.75*v1**1.2,0]); w=w*e*g*.16; S[st].add(t,np.stack([w,w],1).astype('f4'),.1,.25,1.)
    return dict(cnt)

def chords(log,mel,T,b0,b1,bar=4,n=0): # 從整份樂譜推出每半口氣的和弦： [(拍,秒,長,低音,(和弦音),力度,吸?)]
    o=[]; b=b0; prev=(55,59,62); i=0; ev=sorted((x[2],x[2]+max(.25,x[3] if 0 else 0),x) for x in log)
    B=np.array([x[2] for x in log]); 
    while b<b1-1e-6:
        h=next((q for q in((1.5,3) if bar==3 else (1,2,4)) if T(b+q)-T(b)>=.84),4 if bar!=3 else 3); h=min(h,b1-b); w=np.zeros(12); lo=99; vs=[]; 
        for j in range(np.searchsorted(B,b-4.) if 0 else 0,0): pass
        ix=np.where((B>=b-.02)&(B<b+h-.02))[0]
        for j in ix: _,k,bb,d,m,v=log[j]; w[int(m)%12]+=v*(.35+min(d,h))*(1.3 if m<56 else 1.); lo=min(lo,int(m)); vs.append(v)
        t=float(T(b)); L=float(T(b+h))-t; hm=[min(v)+tr_(n,q) for q,v in mel.items() if b-.02<=q<b+h-.02]; hi=int(np.clip((min(hm) if hm else 71)-4,53,67)) # 和弦疊在旋律下面
        if len(vs)>=2:
            p=[q for q in np.argsort(-w)[:4] if w[q]>.30*w.max()][:3]; V=[]
            for q in p:
                c=[n for n in range(max(41,hi-15),hi+1) if n%12==q]; V.append(min(c,key=lambda n:min(abs(n-u) for u in prev)+.05*abs(n-hi+5)))
            V=sorted(set(V)); V=[n for a,n in enumerate(V) if a==0 or n-V[a-1]>=2]; prev=tuple(V); o.append((b,t,L,lo,tuple(V),float(np.mean(vs)),i%2==0))
        b+=h; i+=1
    return o
LD=[('deep',1.0),('nasal',1.02),('man',1.0),('mid',1.0),('nasal2',1.05),('snap',.98)]
_ld={}
def breath_(pads,S,r):
    n_=0; q=0
    for b,t,L,lo,V,v,up in pads:
        if up and V: # 帶頭的那一口，一定聽得出是打呼
            m=lo%12+36; m=m+12 if m<41 else m; k,fs=LD[q%len(LD)]; q+=1; key=(k,m,round(L,2)); 
            if key not in _ld: y_=lead(k,m,L*1.04,fs); y_=flt(y_+flt(y_,900)*.9,60,8000); _ld[key]=U(y_-LEQ*sosfilt(butter(2,[360/(SR/2),1350/(SR/2)],'band',output='sos'),y_)) # 中間挖掉一塊，留給旋律
            w=_ld[key]*.078*LG*(.45+.75*v); S['A'].add(t+r.normal()*.004,np.stack([w,w],1).astype('f4'),(-.18,.2,0.)[q%3],.20,1.); n_+=1
        elif V: # 吐氣：咻
            d=min(L*.9,1.1); y=tone('sigh',q%3,64,d); w=y*.017*(.45+.75*v); S['A'].add(t+.03,np.stack([w,w],1).astype('f4'),(.2,-.2,.05)[q%3],.34,1.)
        for u,m in enumerate(V):
            d=L*(1.02 if up else .92); y=tone('inh' if up else 'exh',(int(b)+u*1)%(4 if up else 3),m if up or m<56 else m-12,d); w=y*(.017*IG if up else .008)*(.35+.9*v); S['B'].add(t+(-.015 if up else .02)+u*.012+r.normal()*.004,np.stack([w,w],1).astype('f4'),(-.45,.4,.0)[u%3],.30,1.); n_+=1
    return n_
