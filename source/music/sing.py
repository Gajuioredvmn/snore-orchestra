# 會唱旋律的打呼聲：每一顆音都在旋律真正的音高上（不再依每個人的音域搬八度）
#   一顆音 = 喉嚨的呼嚕（該唱的音）＋ 高八度的鼻哨（同一個人的鼻孔）＋ 一開口的「ㄍㄏ」顎動 ＋ 收尾吐氣
import numpy as np,soundfile as sf,json,os,sys,subprocess,snw,snore as sn
from snw import synth
from rs import grv,mouth,seg,raw,U,hp,lp
from band import flt,aw
SR=44100
# 角色：(顆粒來源, 體型, 嘴型, 顎動Hz, 混另一種, 人聲層來源, 喉嚨量, 鼻哨量, 鼻哨氣音, 抖音深度, 抖音速度)
V=dict(
 fan=('dog',.92,'ㄛ',28,('snap',.6),'man',1.,.50,.40,.003,5.0), zhen=('snap',1.20,'鼻',36,('nasal',.4),'nasal',1.,.55,.28,.008,5.6), xia=('snap',1.36,'鼻',42,None,'nasal2',.62,1.0,.30,.008,5.6),
 lai=('snap',1.06,'ㄛ',32,('man',.5),'man',1.,.50,.35,.004,5.2), cai=('snap',1.30,'ㄟ',40,None,'nasal2',1.,.55,.22,.016,6.2), du=('dog',1.40,'ㄨ',42,None,'light',1.,.60,.45,.004,5.0), ke=('snap',1.45,'鼻',44,None,'nasal',.60,1.0,.14,.010,7.0),
 hu=('snap',.95,'ㄍ',28,('dog',.6),'deep',1.,.45,.40,.003,5.0), meng=('dog',1.14,'ㄨ',34,None,'mid',1.,.50,.35,.005,5.2), fang=('fart',.95,'ㄨ',28,None,'deep',1.,.50,.45,.003,5.0),
 ba=('dog',.82,'ㄚ',25,('snap',.5),'deep',1.,.50,.40,.004,4.8), ma=('snap',1.26,'鼻',36,None,'nasal',1.,.55,.30,.007,5.8), jie=('snap',1.32,'鼻',42,None,'nasal2',.62,1.0,.50,.005,5.0), dog=('dog',1.12,'ㄍ',38,None,'dog',1.,.50,.25,.004,6.0),
 wen=('dog',1.18,'ㄟ',37,('light',.4),'light',1.,.52,.42,.005,5.0), bao=('snap',.94,'ㄛ',30,None,'man',1.,.50,.35,.010,5.6), lun=('snap',1.32,'鼻',42,None,'nasal2',.85,.75,.40,.006,5.2), tong=('snap',1.42,'鼻',44,None,'nasal2',.60,1.0,.22,.010,6.4),
 yu=('dog',.95,'ㄨ',30,None,'deep',1.,.50,.35,.010,5.0), mi=('snap',1.02,'ㄍ',34,None,'mid',1.,.50,.35,.004,5.0), bian=('snap',1.12,'ㄚ',35,('dog',.5),'mid',1.,.50,.35,.005,5.2), lei=('snap',1.36,'鼻',42,None,'nasal',.65,1.0,.36,.009,5.4),
 hou=('snap',1.32,'鼻',40,None,'nasal',1.,.58,.25,.012,5.9), gan=('snap',1.02,'鼻',30,None,'snap',1.,.40,.50,.003,5.0), guo=('snap',1.40,'ㄟ',46,None,'light',.95,.65,.55,.010,7.5), liu=('snap',1.40,'鼻',44,None,'nasal2',.65,1.0,.28,.010,6.0))
def cut(L): n=min(len(x) for x,_ in L); return sum(U(x[:n])*g for x,g in L)
def note(k,m,d,kind='s',s=0,rasp=.55,wl=1.,dep=.22):
    """kind：s 短（自然往下收）、m 長（撐住）、l 夾鼻子（越來越大聲）、b 放手（爆開）"""
    src,fs,mo,fl,mix,vs,bg,wg,wn,vb,vr=V[k]; D=d+.06; n=int(D*SR); t=np.arange(n)/SR
    if src=='fart': g=sn.fart(m,D+.05); sn.rng=np.random.default_rng(s*31+int(m)); g=cut([(g,1.),(grv(m,D,'dog',.95,'ㄨ',28,.25,.04,vib=vb,glide=.985,seed=s),.7)])
    else: g=grv(m,D,src,fs,mo,fl,dep,.05,vib=vb,glide=.985,jit=.004,seed=s,mix=mix)
    v=synth(m,D,vs,fs=fs,ap=.10,flat=.55,glide=.985,vib=vb,vr=vr,seed=s); b=cut([(g,1.),(v,.75)]) # 喉嚨：顆粒＋人聲
    b=U(b+lp(b,900)*.5 if m<60 else b)
    sn.rng=np.random.default_rng(s*77+int(m)); w=U(sn.whistle(m+12,D+.05,wn,.985,vb,vr,a=.012,r=.05,h2=.10)[:n]); r=grv(m,.22,'dog' if src=='fart' else src,fs,'ㄍ',fl,.85,.30,glide=.95,seed=s+5)[:int(.17*SR)]; r=r*np.interp(np.arange(len(r))/SR,[0,.004,.05,.17],[0,1,.8,0])
    if k=='gan': b=U(lp(b,1500))+U(hp(b,1900))*.15
    y=b[:n]*bg; L=min(len(y),len(w)); y=y[:L]+w[:L]*wg*wl; y=U(y); q=min(len(r),L); y[:q]+=hp(r[:q],250)*rasp; t=np.arange(L)/SR
    if kind in('m','l') and d>.5: br=U(sn.breath(L,700,6000)); y+=br*.10*np.interp(t,[0,d*.55,d*.9,d+.06],[0,.15,1,.2]) # 尾巴吐氣
    E=dict(s=([0,.10,.24,.45,1.],[1.,.92,.62,.34,.12]),m=([0,.06,.35,.8,1.],[1.,.94,.84,.62,.30]),l=([0,.06,1.],[.42,.5,1.]),b=([0,.05,.3,1.],[1.,1.,.55,.08]))[kind]; y=y*np.interp(t/d,*E); a=int((.005 if kind!='l' else .03)*SR); y[:a]*=np.sin(np.linspace(0,np.pi/2,a)); z=int((.05 if d<.7 else .09)*SR); e=int(d*SR); y=y[:e]; y[-z:]*=np.cos(np.linspace(0,np.pi/2,z))**1.3
    return y
def lev(y): # 耳機和手機喇叭（380 Hz 以下放不出來）各聽一次取中間，低音才不會在手機上消失
    z=y[int(.004*SR):int(.20*SR)]; return float(np.sqrt(aw(z)*aw(hp(hp(z,380),380))*1.12))
def fin(y,ref=.105,pk=.93): # 每顆音的耳感音量一樣（人耳加權），尖峰軟壓：聲音密一點，同樣的峰值聽起來比較大聲
    p=np.sort(np.abs(y[:int(.25*SR)]))[-int(.002*SR)]; y=np.tanh(y/p*1.5)/np.tanh(1.5); y=y/lev(y)*ref; p=np.abs(y).max(); return np.tanh(y/pk*1.15)*pk if p>pk*.75 else y
