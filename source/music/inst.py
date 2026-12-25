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
OLD_=dict(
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

from rs import snr,U,seg,comb,hp as rh
SD=[0]
from band import flt
def n_(*L): n=min(len(x) for x,_ in L); return sum(U(x[:n])*g for x,g in L)
def q_(k,fs=1.,rt=.32,dry=.55,voc=.45,dhp=260,flat=.25,ap=.18,glide=.88,**kw): return lambda m,d: snr(k,m,d,fs,rt,dry,voc,flat=flat,s=int(m)+SD[0]*97,dhp=dhp,ap=ap,glide=glide)
def vb(f,rate,dep,t0=.10): # 整顆音一起抖（顫音）
    def g(m,d): y=f(m,d+.02); n=len(y); t=np.arange(n)/SR; p=np.arange(n)+dep/(2*np.pi*rate)*SR*(np.cos(2*np.pi*rate*t)-1)*np.clip((t-t0)/.2,0,1)*-1; return np.interp(p,np.arange(n),y)
    return g
def am(f,rate,dep,sq=0):
    def g(m,d): y=f(m,d); t=np.arange(len(y))/SR; o=.5+.5*np.cos(2*np.pi*rate*t); o=np.clip((o-.5)*4+.5,0,1) if sq else o; return y*(1-dep*o)
    return g
def w_(noise=.3,glide=.92,vib=.008,rate=5.6,a=.022,r=.10,h2=.12,fall=0,un=None,ug=.45,oc=12): # 鼻哨：底下墊一口低八度的真打呼
    def g(m,d):
        w=sn.whistle(m,d+.05,noise,glide,vib,rate,a=a,r=r,h2=h2,fall=fall)
        if not un: return U(w)
        k,fs,dr=un; y=snr(k,m-oc,d,fs,.28,dr,.35,flat=.3,s=int(m)+SD[0]*97,dhp=500); return n_((w,1.),(y,ug))
    return g
stuf=lambda m,d: (lambda y: U(flt(y,None,1300))*1.+U(flt(y,1900))*.22)(snr('buzz',m,d,1.05,.30,.6,.5,flat=.1,s=int(m),dhp=200,glide=.80))
def bell(m,d): t=np.arange(int((d+.05)*SR))/SR; f=440*2**((m-69)/12); return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9)+.25*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*22))*np.exp(-t*2.6)
# 名字: (低,高,函數,真鼾聲底層(來源,量,高通),長音?)
NEW_=dict(
 fan=(38,62,lambda m,d:n_((q_('deep',.96,.44,.50,.50,160,.20)(m,d),1.),(q_('snap',.92,.34,.45,.4,200,.15)(m,d),.40)),None,1),
 zhen=(52,74,q_('nasal',1.20,.34,.42,.45,500,.35),None,1),
 xia=(67,90,w_(.34,.92,.008,5.6,un=('nasal2',1.25,.6),ug=.42),('light2',.16,2200),1),
 lai=(47,70,q_('man',1.06,.36,.50,.45,300,.25),None,1),
 du=(55,78,q_('nasal2',1.46,.30,.50,.40,900,.25,.36,.96),None,0),
 cai=(57,80,vb(q_('nasal2',1.28,.32,.36,.50,700,.35),6.2,.010,.05),None,1),
 ke=(74,96,w_(.12,.80,.012,7.,.018,.09,.30,.03,un=('nasal',1.5,.5),ug=.26,oc=12),('light2',.08,2600),1),
 hu=(38,62,lambda m,d:n_((q_('snap',.94,.46,.46,.50,180,.12,glide=.95)(m,d),1.),(q_('deep',1.02,.40,.40,.5,220,.15)(m,d),.45)),None,1),
 meng=(48,72,q_('man',1.20,.42,.42,.50,300,.25,glide=.95),None,1),
 fang=(33,57,lambda m,d:n_((sn.fart(m,d+.05),1.),(q_('dog',.95,.2,.5,.3,300)(m,d),.30)),None,1),
 yan=(33,58,lambda m,d:n_((q_('buzz',.96,.46,.48,.55,150,.15,glide=.95)(m,d),1.),(q_('deep',.90,.3,.4,.4,180,.2)(m,d),.45)),None,1),
 ba=(36,60,lambda m,d:n_((q_('deep',.80,.46,.48,.52,140,.15,glide=.95)(m,d),1.),(q_('buzz',.80,.38,.45,.45,200,.12)(m,d),.45)),None,1),
 ma=(55,77,am(q_('nasal',1.30,.30,.45,.45,600,.3),8.5,.50),None,1),
 jie=(62,86,w_(.62,.95,.005,5.,.045,.14,.06,un=('nasal2',1.35,.7),ug=.55),('light2',.24,1800),1),
 dog=(48,74,q_('dog',1.10,.28,.50,.45,300,.2,glide=.95),None,0),
 baby=(72,94,w_(.08,1.12,.010,6.,.012,.07,.40,un=('nasal',1.7,.4),ug=.20),None,0),
 mo=(41,65,lambda m,d:n_((q_('man',.98,.34,.52,.45,220,.2)(m,d),1.),(q_('deep',1.0,.3,.4,.4,220,.2)(m,d),.40)),None,1),
 # ---- 安可場 ----
 wen=(53,76,q_('nasal',1.10,.34,.50,.42,450,.30,.30,.92),None,1),
 bao=(40,64,vb(q_('man',.92,.36,.50,.48,240,.25,.24),5.6,.007,.06),None,1),
 lun=(60,83,lambda m,d:n_((q_('nasal2',1.34,.32,.34,.45,800,.4,.28,.93)(m,d),1.),(sn.whistle(m,d+.05,.5,.94,.006,5.2,h2=.08),.42)),None,1),
 tong=(70,93,w_(.22,.86,.010,6.4,.016,.10,.20,un=('nasal2',1.5,.5),ug=.36),('light2',.14,2400),1),
 yu=(38,62,vb(q_('deep',1.06,.38,.42,.50,200,.3,.16,.90),5.,.009,.10),None,1),
 mi=(43,67,am(q_('snap',1.0,.32,.50,.45,240,.15,glide=.95),13.,.62,1),None,1),
 lei=(64,88,w_(.42,.90,.009,5.4,.03,.13,.10,un=('nasal',1.42,.55),ug=.46),('light2',.18,2000),1),
 bian=(50,74,q_('snap',1.18,.36,.44,.45,360,.3,glide=.90),('mid',.08,1000),1),
 hou=(55,78,vb(q_('nasal',1.34,.34,.42,.48,600,.35),5.9,.010,.05),None,1),
 gan=(43,67,stuf,('snap',.12,600),1),
 guo=(62,85,lambda m,d:n_((q_('nasal2',1.42,.26,.62,.35,1000,.2,.42,.88)(m,d),1.),(sn.whistle(m,d+.05,.7,.90,.010,7.5,h2=.05),.38)),None,1),
 liu=(67,90,am(w_(.30,.80,.012,6.,.012,.09,.25,un=('snap',1.45,.55),ug=.55),19.,.50),None,1),
 ao=(62,86,lambda m,d:n_((bell(m,d),1.),(q_('nasal2',1.3,.32,.45,.4,700,.35)(m-12,d),.42)),('light2',.12,2200),1),
 mian=(36,60,q_('deep',.90,.40,.52,.50,150,.25,.18,.88),None,1),
 jing=(58,82,w_(.90,.96,.004,4.6,.06,.18,.04,un=('nasal2',1.2,.8),ug=.50),('light2',.36,1600),1))

from rs import grv
def G_(src,fs=1.,mo='ㄛ',flut=34.,dep=.6,br=.10,vib=.004,glide=.96,sub=0,jit=.006,mix=None,lo=0,w=None): # 真鼾動顆粒；w＝疊一點鼻哨
    def g(m,d):
        y=grv(m,d,src,fs,mo,flut,dep,br,vib,glide,sub,jit,SD[0],mix,lo)
        if w: z=sn.whistle(m+(w[1] if len(w)>1 else 0),d+.05,.5,.94,.006,5.2,h2=.08); return n_((y,1.),(z,w[0]))
        return y
    return g
GR_=dict( # 每個人的顆粒、體型、嘴型、顎動快慢都不一樣
 fan=[G_('dog',.94,'ㄛ',30,.65,lo=300),G_('snap',.95,'ㄚ',30,.6,mix=('dog',.6))],
 zhen=[G_('snap',1.22,'鼻',38,.6,vib=.008),G_('dog',1.25,'鼻',36,.6,mix=('nasal',.4))],
 lai=[G_('snap',1.06,'ㄛ',32,.55,mix=('man',.5)),G_('dog',1.08,'ㄚ',34,.6)],
 du=[G_('dog',1.42,'ㄨ',42,.6),G_('snap',1.40,'ㄟ',44,.6)],
 cai=[am(G_('dog',1.30,'鼻',40,.5,vib=.014),6.2,.25),am(G_('snap',1.30,'ㄟ',40,.5,vib=.014),6.2,.25)],
 hu=[G_('snap',.95,'ㄍ',28,.75,lo=260),G_('dog',.92,'ㄍ',27,.75,mix=('rough',.4))],
 meng=[G_('dog',1.14,'ㄨ',34,.5),G_('snap',1.12,'ㄨ',36,.5,mix=('mid',.5))],
 fang=[lambda m,d:n_((sn.fart(m,d+.05),1.),(grv(m,d,'dog',.95,'ㄨ',28,.4,.05,seed=SD[0]),.6))],
 yan=[G_('snap',.93,'ㄟ',29,.6,lo=240,mix=('dog',.6)),G_('dog',.93,'ㄟ',29,.6,lo=240)],
 ba=[G_('dog',.80,'ㄚ',25,.7,lo=240),G_('dog',.82,'ㄛ',25,.7,mix=('snap',.6),lo=240)],
 ma=[am(G_('snap',1.26,'鼻',36,.4),8.5,.45),am(G_('dog',1.28,'鼻',38,.4),8.5,.45)],
 dog=[G_('dog',1.12,'ㄍ',40,.7,glide=.90),G_('dog',1.0,'ㄍ',34,.6)],
 mo=[G_('dog',1.0,'ㄛ',31,.55,mix=('man',.5)),G_('snap',1.0,'ㄛ',31,.55,mix=('man',.5))],
 wen=[G_('dog',1.18,'ㄟ',37,.5,mix=('light',.4)),G_('snap',1.18,'ㄟ',37,.5)],
 bao=[G_('dog',.94,'ㄚ',30,.5,vib=.010),G_('snap',.95,'ㄛ',30,.5,vib=.010)],
 lun=[G_('dog',1.32,'鼻',42,.5,w=(.40,)),G_('snap',1.32,'鼻',42,.5,w=(.40,))],
 yu=[G_('dog',.95,'ㄨ',30,.45,vib=.012,lo=260),G_('snap',.96,'ㄨ',30,.45,vib=.012,lo=260)],
 mi=[am(G_('snap',1.02,'ㄍ',34,.5),13.,.60,1),am(G_('dog',1.02,'ㄍ',34,.5),13.,.60,1)],
 bian=[G_('snap',1.12,'ㄚ',35,.6,mix=('dog',.5)),G_('dog',1.12,'ㄛ',35,.6,mix=('mid',.4))],
 hou=[G_('snap',1.34,'鼻',40,.5,vib=.012),G_('dog',1.34,'ㄟ',40,.5,vib=.012)],
 gan=[lambda m,d:(lambda y: U(flt(y,None,1300))+U(flt(y,1900))*.22)(grv(m,d,'snap',1.02,'鼻',30,.7,.35,seed=SD[0])),lambda m,d:(lambda y: U(flt(y,None,1500))+U(flt(y,1900))*.2)(grv(m,d,'dog',1.05,'ㄨ',30,.7,.3,seed=SD[0]))],
 guo=[G_('snap',1.42,'ㄟ',46,.6,br=.25,vib=.010,w=(.38,)),G_('dog',1.42,'鼻',46,.6,br=.25,vib=.010,w=(.38,))],
 mian=[G_('dog',.88,'ㄨ',26,.5,lo=240),G_('snap',.88,'ㄛ',26,.5,lo=240,mix=('dog',.6))])
KEEP='baby'.split() # 舊配方本來就清楚，照舊
SEL=dict(fan='顆1',zhen='顆0',lai='顆0',du='顆1',cai='顆1',hu='顆1',meng='淨',fang='共',yan='淨',ba='淨',ma='顆0',dog='混',mo='舊',xia='共',ke='共',jie='舊',wen='顆1',bao='舊',lun='顆1',yu='顆0',mi='淨',bian='顆0',hou='顆0',gan='淨',guo='淨',mian='淨',tong='共',lei='舊',liu='淨',ao='共',jing='舊',baby='舊') # pick.py 挑出來的
_syn=synth; GL=[0.]
def synth(m,d,src,**k): # 「淨」：起音不往上滑（會像車子催油門），也不墊重複的沙沙聲
    if GL[0]: k['glide']=max(k.get('glide',.84),GL[0])
    return _syn(m,d,src,**k)
def cl(f):
    def g(m,d):
        GL[0]=.95
        try: return f(m,d)
        finally: GL[0]=0.
    return g
def ent(k):
    a,b,q=OLD_[k],NEW_[k],SEL[k]
    if q=='舊': return a
    if q=='淨': return (a[0],a[1],cl(a[2]),None,a[4])
    if q=='共': return b
    if q=='混': return (a[0],a[1],lambda m,d:n_((cl(a[2])(m,d),1.),(GR_[k][0](m,d),.8)),None,a[4])
    return (a[0],a[1],GR_[k][int(q[1])],None,a[4])
I={k:ent(k) for k in OLD_}
def fin(y,d,a,r,shape=None,rms=.17,pk=.92):
    y=y[:int(d*SR)]; y=y*sn.env(len(y),a,r,shape); k=np.abs(y); q=np.sort(np.convolve(y**2,np.ones(2205)/2205,'same'))[-int(len(y)*.12)]; y=y/np.sqrt(q+1e-12)*rms*1.35; p=np.abs(y).max(); return np.tanh(y/pk)*pk if p>pk*.8 else y
def sal(y,m): # 音準清不清楚：正確音高的諧波能量，比旁邊半音之間強多少
    N=1<<17; y=y[:int(.7*SR)]; S=np.abs(np.fft.rfft(y*np.hanning(len(y)),N)); g=np.arange(len(S))*SR/N; c=np.linspace(-.9,.9,91); f=440*2**((m+c-69)/12); q=sum(np.interp(f*h,g,S)/h**.4 for h in(1,2,3,4,5)); return float(q[np.abs(c)<.16].max()/(q[np.abs(c)>.35].max()+1e-9))
def best(fn,m,d,n=6):
    B=None
    for i in range(n):
        SD[0]=i; y=fn(m,d); q=sal(y,m)
        if B is None or q>B[0]: B=(q,y)
        if q>2.6: break
    SD[0]=0; Q_.append((round(B[0],2),m)); return B[1]
Q_=[]
def make(k):
    lo,hi,fn,rl,lg=I[k]; S=np.zeros(int(.1*SR)); S[int(.05*SR)]=.95; out=[S]; pos=.1; J=dict(s=[],l=[],b=[]); g={'fan':.70,'ba':1.15,'xia':.62,'ke':.5,'jie':.72,'baby':.5,'fang':1.10,'yan':1.14,'hu':.68,'bian':.68,'lai':.78,'du':.80,'mian':1.08,'mi':1.08,'tong':.60,'lei':.66,'liu':.72,'ao':.7,'jing':.6,'guo':.8,'gan':1.1}.get(k,.9)
    def put(q,m,y):
        nonlocal pos
        J[q].append([m,round(pos,4),round(len(y)/SR,3)]); z=np.zeros(int(.05*SR)); out.append(y*g); out.append(z); pos+=(len(y)+len(z))/SR
    for m in range(lo,hi+1,2):
        d=.46 if m<58 else .40; y=best(fn,m,d+.02); 
        if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*(1 if m<60 else 1.5),rl[2])[:int(d*SR)]
        put('s',m,fin(y,d,.007,.13))
    if lg:
        for m in range(lo+1,hi+1,4):
            d=2.9; y=best(fn,m,d+.02,3); 
            if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*1.2,rl[2])[:int(d*SR)]
            put('l',m,fin(y,d,.03,.1,([0,.06,1],[.42,.5,1.])))
        for m in range(lo+2,hi+1,7):
            d=.95; y=fn(m,d+.02); 
            if rl: y=y[:int(d*SR)]+real(rl[0],d,rl[1]*2.2,max(300,rl[2]*.6))[:int(d*SR)]
            t=np.arange(int(d*SR))/SR; fl=1-.55*(.5+.5*np.sin(2*np.pi*(17-7*t)*t))*np.clip(t/.1,0,1); put('b',m,fin(y[:len(fl)]*fl,d,.004,.45,None,.21))
    x=np.concatenate(out); w=W+k+'.wav'; sf.write(w,x,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-ac','1','-c:a','libmp3lame','-b:a','56k',O+f'i_{k}.mp3'],check=True); J['g']=1; json.dump(J,open(W+k+'.json','w')); print(k,'最不清楚的音',sorted(Q_)[:3],end=' '); Q_.clear(); print(k,round(len(x)/SR,1),'s',os.path.getsize(O+f'i_{k}.mp3')//1024,'KB','峰',round(float(np.abs(x[8820:]).max()),2),flush=True)
if __name__=='__main__':
    for k in(sys.argv[1].split(',') if len(sys.argv)>1 else I): make(k)
    json.dump({k:json.load(open(W+k+'.json')) for k in I if os.path.exists(W+k+'.json')},open(O+'inst.json','w'),separators=(',',':'))
