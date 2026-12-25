# 每個人的睡姿（用 posing 的骨架；角度超過就報錯）
import numpy as np,math; import posing as ps,toybody as tb,actors,kit,bl,sculpt
from posing import V,Body,drape,rect,BONE; from sculpt import S,rot,align,hexc
LOG=[]
class Lie:
    """head 中心 (x,yH)，z0 床面高度，f 體型倍率"""
    def __init__(s,k,x,yH,z0,sc,pat,pj,seed=1,W=1.,belly=1.,yaw=0,roll=0,pitch=30,dx=0,side=0,pants=None,sleeve='long',leg='long',hz=.310,name=None,sock=None):
        s.f=f=sc/.285; s.k=k; s.n=name or k; s.x=x; s.z0=z0; s.sc=sc; s.pat=pat; s.seed=seed; s.o,s.M=tb.headobj(k,(x+dx*f,yH,z0+hz*f),sc,pitch,yaw,roll,id=name); s.yN=yH-.250*f; s.b=Body(k,x,s.yN,z0,f,W,belly,pj,pants,None,sleeve,leg,side,s.n); s.pj=pj; s.zz=None; s.start=Lie.START; s.fl=Lie.FL
        if sock: s.b.sock=sock
    def p(s,a,b,z=0): return V(s.x+a*s.f,s.yN+b*s.f,s.z0+z*s.f) # 以脖子為原點的位置
    def on(s,a,b,r=.05): x,y=s.x+a*s.f,s.yN+b*s.f; z=s.zz(x,y) if s.zz else -9; z=max(z,s.z0); return V(x,y,z+r*s.f) # 放在被子上
    def legs(s,L=(-.115,-1.50),R=(.115,-1.50),toe=((-.30,-.10,1.),(.30,-.10,1.)),u=(1,1),hint=((-.15,0,1),(.15,0,1)),z=(.05,.05),bare=False):
        for i,(q,t) in enumerate(((-1,L),(1,R))): s.b.setleg(q,s.p(t[0],t[1],z[i]),hint[i],toe[i],under=u[i],bare=bare)
    def quilt(s,yt=-.085,yf=-1.44,hw=1.10,skew=None,it=260,b=.115,floor=None,name=None,**k):
        sk={q:(a*s.f,c*s.f) for q,(a,c) in (skew or {}).items()}; s.hw=hw*Lie.HWK*.285*s.f; s.zz,s.P=drape(name or 'quilt_'+s.n,rect(s.x+k.pop('ox',0)*s.f,s.yN+yf*s.f,s.yN+yt*s.f,s.hw,sk,s.seed),s.b.caps(),s.z0,s.pat,th=.056*s.f,b=b*s.f,seed=s.seed,it=it,floor=floor,**k); return s.zz
    def grip(s,q,a=.150): # 手從被子裡伸出來抓住被頭
        s._g=getattr(s,'_g',[])+[(q,a)]
    def arm(s,q,a,b,r=.052,hint=None,dirv=None,**k): s.b.setarm(q,s.on(a,b,r),hint if hint is not None else (q*1.,-.2,.25),dirv); s.b.arm[q].update(k)
    def armat(s,q,w,hint,dirv=None,**k): s.b.setarm(q,w,hint,dirv); s.b.arm[q].update(k)
    def build(s,extra=None,cuff='#fff3df',collar=True,h=None,faces=8200,pad=(.62,1.72,.20,.72)):
        f=s.f; b=s.b; S_=S(s.pj)
        if b.side: q=b.side; S_.ell(tuple(s.p(0,-.10,.16)),(.135*f,.20*f,.155*f),k=0,col=s.pj); S_.cap(tuple(b.sh[-1]),tuple(b.sh[1]),.085*f,k=.05,col=s.pj); S_.tor(tuple(s.p(0,.035,.155)),.080*f,.080*f,.022*f,1,(90,0,0),k=.01,col=cuff,ck=.003)
        else: tb.shoulders(S_,s.x,s.yN-.005*f,s.z0+.112*f,.150*f*b.W,s.pj,cuff,collar=collar)
        b.limbs(S_,cuff=cuff)
        for q,a in getattr(s,'_g',[]): p=s.on(a*q*b.W,-.095,.030); tb.paw(S_,p[0],p[1],p[2]+.012*f,q,b.skin,1.06*f,cuff=s.pj,k=.002)
        if extra: extra(s,S_)
        lo=(s.x-pad[0]*f,s.yN-pad[1]*f,s.z0-.10-.35*(pad[3]>.9)); hi=(s.x+pad[0]*f,s.yN+pad[2]*f+.10,s.z0+min(pad[3],.95)*f); tb.sdact('body_'+s.n,S_,lo,hi,h or .0098*max(.72,f),faces); LOG.append(b.report())
        C=[c for q,l in b.leg.items() if not l['u'] for c in((l['h'],l['k'],.086*f,.070*f),(l['k'],l['a'],.070*f,.046*f))]+[c for q,a in b.arm.items() if not a['u'] for c in((a['s'],a['e'],.054*f,.050*f),(a['e'],a['w'],.047*f,.040*f))]; s.C=C
        if s.start is not None and s.zz: ps.lane(s.n,s.x,s.start,s.yN-.085*f,ps.surf(C,s.zz,s.fl or (lambda x,y:s.z0)))
        return s
Lie.START=None; Lie.FL=None; Lie.HWK=1.
PAT=dict(fan=dict(p=1,q=2,c=['#e2483d','#ffc64a','#fff0c8','#c23030']),zhen=dict(p=2,q=1,c=['#b65aa8','#ffc4dc','#ffe07a','#ffffff']),xia=dict(p=3,q=1,c=['#e9f7e4','#2f9a78','#ffffff','#2f9a78'],cb='#fffaf0'),mo=dict(p=8,q=1,c=['#3f5fa8','#ffe08a','#dfe9ff','#8fb0ff'],cb='#f4f7ff'),
 hu=dict(p=9,q=0,c=['#7b8a52','#efe9cc','#ffffff','#7b8a52'],cb='#f3f1e6'),meng=dict(p=9,q=0,c=['#8a8a5a','#efe9cc','#ffffff','#8a8a5a'],cb='#f3f1e6'),fang=dict(p=9,q=0,c=['#6f8060','#efe9cc','#ffffff','#6f8060'],cb='#f3f1e6'),yao=dict(p=9,q=0,c=['#84804e','#efe9cc','#ffffff','#84804e'],cb='#f3f1e6'))
PAT['mo3']=dict(PAT['hu'])
# ---- 山屋 ----
def fan(x,yH,z0,sc,seed=2,**k): # 肥肚子、一手擱肚皮、一條腿踢出被子
    s=Lie('fan',x,yH,z0,sc,PAT['fan'],'#7fb2dc',seed,W=1.10,belly=2.1,yaw=-6,roll=4,pants='#7fb2dc',**k); s.legs(L=(-.14,-1.49),R=(.215,-1.27),toe=((-.35,-.1,1),(.80,-.25,.62)),hint=((-.2,0,1),(1.,-.10,.55)),u=(1,0),z=(.05,.055))
    s.quilt(yt=-.10,yf=-1.42,hw=1.06,skew=dict(fr=(-.36,.20),fl=(-.02,.0)),ox=-.01); s.grip(-1,.155); s.arm(1,.085,-.36,.050,hint=(1,-.35,-.1)); return s.build()
def zhen(x,yH,z0,sc,seed=3,**k): # 側睡，兩手合起來墊在臉頰下，膝蓋彎著
    s=Lie('zhen',x,yH,z0,sc,PAT['zhen'],'#ffe0a8',seed,side=1,yaw=16,roll=-9,dx=-.02,**k); s.legs(L=(.02,-1.16),R=(.06,-1.24),toe=((.75,-.55,.10),(.80,-.55,.05)),hint=((1,.12,0),(1,.12,0)),z=(.14,.045),u=('h','h'))
    s.quilt(yt=-.105,yf=-1.36,hw=1.10,ox=.03); s.armat(1,s.p(.185,.055,.075),(1,-.75,-.3),dirv=(-.55,.80,.12),up=(.2,.1,1)); s.armat(-1,s.p(.150,.020,.165),(1,-.80,.15),dirv=(-.45,.88,.05),up=(.4,.1,1)); return s.build()
def xia(x,yH,z0,sc,seed=4,**k): # 躺得筆直，雙手交疊在胸口
    s=Lie('xia',x,yH,z0,sc,PAT['xia'],'#c9d7ee',seed,W=.94,yaw=3,roll=0,**k); s.legs(L=(-.068,-1.50),R=(.068,-1.50),toe=((-.10,-.12,1),(.10,-.12,1)))
    s.quilt(yt=-.115,yf=-1.44,hw=1.06); s.arm(1,.020,-.30,.048,hint=(1,-.35,.0),dirv=(-1,-.10,0)); s.arm(-1,-.035,-.275,.082,hint=(-1,-.35,.0),dirv=(1,-.12,0)); return s.build()

# ---- 寢室：每張床一種 ----
OD='#8c9a63'; OP='#7a8752'
def hu(x,yH,z0,sc,seed=5,**k): # 大字形，一隻手垂到床外，肚子把毯子頂高
    s=Lie('hu',x,yH,z0,sc,PAT['hu'],OD,seed,W=1.06,belly=2.0,yaw=-8,roll=5,pants=OP,sleeve='short',**k); s.legs(L=(-.36,-1.40),R=(.33,-1.42),toe=((-.60,-.12,.9),(.55,-.12,.9)),hint=((-.6,0,.7),(.6,0,.7)))
    s.quilt(yt=-.20,yf=-1.12,hw=1.30); w=s.p(-.475,-.235,-.16); s.armat(-1,w,(-.2,.2,1),up=(-1,0,.1),curl=.5); s.arm(1,.075,-.40,.052,hint=(1,-.4,-.1)); return s.build(pad=(.72,1.62,.20,.80))
def meng(x,yH,z0,sc,seed=6,**k): # 立正睡，還在敬禮
    s=Lie('meng',x,yH,z0,sc,PAT['meng'],OD,seed,yaw=5,roll=-2,pants=OP,sleeve='short',**k); s.legs(L=(-.075,-1.50),R=(.075,-1.50),toe=((-.35,-.10,1),(.35,-.10,1))); s.quilt(yt=-.115,yf=-1.43,hw=1.36)
    R=s.M[:3,:3]; h=s.M[:3,3]+R@V(-1.20,.04,.56); s.armat(-1,h,(-1,.05,-.25),dirv=R@V(.54,.44,.26),up=R@V(-.62,.42,.70),curl=.0); s.grip(1,.150); return s.build(pad=(.66,1.72,.42,.85))
def fang(x,yH,z0,sc,seed=7,**k): # 兩個膝蓋弓起來，把毯子頂成帳篷；手抓著毯子很心虛
    s=Lie('fang',x,yH,z0,sc,PAT['fang'],OD,seed,yaw=7,roll=5,pants=OP,sleeve='short',**k); s.legs(L=(-.14,-1.02),R=(.14,-1.04),toe=((-.2,-1,.05),(.2,-1,.05)),hint=((-.10,-.1,1),(.10,-.1,1)),u=(1,1),z=(.05,.05)); s.quilt(yt=-.060,yf=-1.03,hw=1.32,it=320); s.grip(-1,.135); s.grip(1,.135); return s.build(pad=(.60,1.40,.20,.95))
def yao(x,yH,z0,sc,seed=8,**k): # 雙手枕在腦後、蹺腳
    s=Lie('yao',x,yH,z0,sc,PAT['yao'],OD,seed,yaw=-5,roll=-3,pants=OP,sleeve='short',hz=.345,**k); s.legs(L=(-.10,-1.05),R=(.115,-1.42),toe=((-.15,-1,.05),(.30,-.1,1)),hint=((-.12,-.1,1),(.15,0,1)),u=(0,1)); K=s.b.leg[-1]['k']; s.b.setleg(1,K+V(.055*s.f,.02*s.f,.115*s.f),(1,-.25,.35),(-.42,-.30,.90),under=False)
    s.quilt(yt=-.115,yf=-.80,hw=1.30); 
    for q in(-1,1): s.armat(q,s.p(q*.150,.190,.085),(q,.10,.25),dirv=(-q*.95,.30,-.05),up=(0,.3,1),curl=.1)
    return s.build(pad=(.66,1.40,.46,1.0))
# ---- 寢室四張床並排：比較窄的版本 ----
def hu4(x,yH,z0,sc,seed=5,**k): # 一隻手垂到床外，一手擱在肚皮上，腳開開
    s=Lie('hu',x,yH,z0,sc,PAT['hu'],OD,seed,W=1.06,belly=2.0,yaw=-7,roll=5,pants=OP,sleeve='short',**k); s.legs(L=(-.25,-1.44),R=(.22,-1.46),toe=((-.55,-.12,.9),(.50,-.12,.9)),hint=((-.35,0,.9),(.35,0,.9)))
    s.quilt(yt=-.20,yf=-1.35,hw=1.30); w=s.p(-.455,-.255,-.16); s.armat(-1,w,(-.2,.2,1),up=(-1,0,.1),curl=.5); s.arm(1,.050,-.37,.054,hint=(.50,-.62,.42)); return s.build(pad=(.72,1.62,.20,.80))
def yao4(x,yH,z0,sc,seed=8,**k): # 雙手枕在腦後、蹺腳
    s=Lie('yao',x,yH,z0,sc,PAT['yao'],OD,seed,yaw=-5,roll=-3,pants=OP,sleeve='short',hz=.345,**k); s.legs(L=(-.10,-1.05),R=(.115,-1.42),toe=((-.15,-1,.05),(.30,-.1,1)),hint=((-.12,-.1,1),(.15,0,1)),u=(0,1)); K=s.b.leg[-1]['k']; s.b.setleg(1,K+V(.055*s.f,.02*s.f,.115*s.f),(1,-.25,.35),(-.42,-.30,.90),under=False)
    s.quilt(yt=-.115,yf=-.80,hw=1.30)
    for q in(-1,1): s.armat(q,s.p(q*.140,.190,.085),(q*.75,.16,.55),dirv=(-q*.95,.30,-.05),up=(0,.3,1),curl=.1)
    return s.build(pad=(.66,1.40,.46,1.0))
# ---- 音樂廳前排 ----
SAT=lambda a,b,s=1: dict(p=11,q=3,c=[a,'#e6b84a','#fff4d6',b],cb='#fff6e4',s=s)
PAT.update(fan5=SAT('#c8402e','#8a2a1c'),meng5=SAT('#4f7a4a','#33512f'),jie5=SAT('#7a55c0','#523a88'),ke5=SAT('#2a7ba0','#1b566f'))
def drum(s,S_,x,y,z,a=0,m=1.): # 雞腿抱枕
    f=s.f*m; R=rot(0,0,a); P=lambda u,v,w: tuple(V(x,y,z)+R@(V(u,v,w)*f)); S_.ell(P(0,.10,0),(.125*f,.15*f,.095*f),R,k=.002,col='#d98a3c',ck=.002); S_.ell(P(0,-.02,0),(.075*f,.12*f,.065*f),R,k=.05,col='#d98a3c',ck=.004); S_.cap(P(0,-.10,0),P(0,-.20,0),.034*f,k=.012,col='#fff4e0',ck=.003); [S_.ell(P(q*.030,-.215,0),(.034*f,.034*f,.032*f),k=.008,col='#fff4e0',ck=.003) for q in(-1,1)]; [S_.ell(P(u,v,.085),(.018*f,.010*f,.02*f),R,op='paint',k=.8,ck=.01,col='#b5682a') for u,v in((-.05,.14),(.03,.18),(.05,.07),(-.03,.05))]
def kitty(s,S_,x,y,z,a=0,m=1.): # 小貓玩偶
    f=s.f*m; R=rot(0,0,a); P=lambda u,v,w: tuple(V(x,y,z)+R@(V(u,v,w)*f)); c='#fff3f6'; S_.ell(P(0,-.06,-.01),(.085*f,.10*f,.07*f),R,k=.002,col='#ffb8cb',ck=.002); S_.ell(P(0,.085,.02),(.108*f,.092*f,.085*f),R,k=.01,col=c,ck=.002)
    for q in(-1,1): S_.cap(P(q*.062,.145,.02),P(q*.082,.205,.02),.036*f,.010*f,k=.01,col=c,ck=.002); S_.ell(P(q*.036,.092,.100),(.010*f,.014*f,.010*f),R,k=.001,col='#2a1a20',ck=.001); S_.ell(P(q*.066,.066,.088),(.016*f,.011*f,.012*f),R,op='paint',k=.8,ck=.006,col='#ff8fa8'); S_.ell(P(q*.09,-.04,.03),(.032*f,.045*f,.032*f),k=.008,col=c,ck=.002)
    S_.ell(P(0,.072,.106),(.009*f,.007*f,.007*f),k=.001,col='#ff8fa8',ck=.001)
def fan5(x,yH,z0,sc,seed=2,**k): # 抱著雞腿抱枕，腳開開
    s=Lie('fan',x,yH,z0,sc,PAT['fan5'],'#ffd9a0',seed,W=1.10,belly=1.9,yaw=-6,roll=4,**k); s.legs(L=(-.20,-1.47),R=(.21,-1.46),toe=((-.45,-.1,1),(.45,-.1,1))); s.quilt(yt=-.105,yf=-1.40,hw=1.14); s.arm(1,.060,-.345,.150,hint=(1,-.3,.25)); s.arm(-1,-.120,-.250,.150,hint=(-1,-.3,.25)); p=s.on(-.03,-.30,.085); return s.build(extra=lambda b,S_: drum(b,S_,p[0],p[1],p[2]-.010,24,.95))
def meng5(x,yH,z0,sc,seed=6,**k): # 一手貼胸口、一手伸出來比一
    s=Lie('meng',x,yH,z0,sc,PAT['meng5'],'#cfe0b8',seed,yaw=5,roll=-3,**k); s.legs(L=(-.09,-1.50),R=(.13,-1.46)); s.quilt(yt=-.110,yf=-1.42,hw=1.14); s.arm(-1,-.02,-.235,.052,hint=(-1,-.4,0),dirv=(1,-.05,0)); s.grip(1,.155); return s.build()
def jie5(x,yH,z0,sc,seed=9,**k): # 側睡抱著抱枕（被子鼓一包），一手墊在臉下
    s=Lie('jie',x,yH,z0,sc,PAT['jie5'],'#ffb3c6',seed,side=-1,yaw=-14,roll=8,dx=.02,**k); s.legs(L=(-.05,-1.22),R=(-.02,-1.12),toe=((-.8,-.55,.05),(-.75,-.55,.10)),hint=((-1,.12,0),(-1,.12,0)),z=(.045,.14),u=('h','h')); s.quilt(yt=-.105,yf=-1.38,hw=1.14,ox=-.02); s.armat(-1,s.p(-.185,.050,.075),(-1,-.75,-.3),dirv=(.55,.80,.12),up=(-.2,.1,1)); s.arm(1,-.120,-.250,.050,hint=(.6,-.6,.5)); return s.build()
def ke5(x,yH,z0,sc,seed=10,**k): # 刺青大哥抱小貓玩偶
    s=Lie('ke',x,yH,z0,sc,PAT['ke5'],'#2f3140',seed,W=1.10,yaw=-6,roll=-4,sleeve='short',**k); s.legs(L=(-.14,-1.49),R=(.18,-1.45),toe=((-.35,-.1,1),(.45,-.1,1))); s.quilt(yt=-.110,yf=-1.41,hw=1.14); s.arm(1,.095,-.300,.120,hint=(1,-.3,.2)); s.arm(-1,-.095,-.300,.120,hint=(-1,-.3,.2)); p=s.on(0,-.235,.075); return s.build(extra=lambda b,S_: kitty(b,S_,p[0],p[1],p[2],-6,1.0))

# ---- 客廳：一家人蓋同一條紅花大棉被 ----
def fam(W_,yH,z0,sc,pat,hw,yf,floor,b=.105):
    """W_=[(x,k)]；回傳 Lie 清單與共用棉被的高度"""
    f=sc/.285; L=[]; PJ=dict(ba='#f7f4ee',ma='#8fc7a4',jie='#ffb3c6',mo='#9fb4e0'); T=dict(ba=(('ba',),dict(W=1.08,belly=2.0,yaw=7,roll=4)),ma=(('ma',),dict(yaw=-7,roll=-4)),jie=(('jie',),dict(yaw=5,roll=4)),mo=(('mo',),dict(yaw=0,roll=0,W=.96)))
    for i,(x,k) in enumerate(W_):
        if k=='dog': L.append(None); continue
        s=Lie(k,x,yH,z0,sc,pat,PJ[k],i+3,sleeve='short' if k=='ba' else 'long',**T[k][1]); s.start=None; s.legs(L=(-.098/f,-1.50),R=(.098/f,-1.50),toe=(None,None),u=(1,1)); L.append(s)
    C=[c for s in L if s for c in s.b.caps()]; 
    for x,k in W_:
        if k=='dog': C+=[(V(x,yH-.34*f,z0+.12*f),V(x,yH-1.0*f,z0+.11*f),.155*f,.150*f)]+[(V(x+q*.10*f,yH-1.05*f,z0+.05*f),V(x+q*.11*f,yH-1.55*f,z0+.045*f),.062*f,.05*f) for q in(-1,1)]
    yt=yH-(.250+.085)*f; zz,P=drape('quilt',rect(0,yf,yt,hw,None,3),C,z0,pat,th=.050,b=b,seed=3,nu=171,nv=96,wav=.008,floor=floor)
    for s in L:
        if s: s.zz=zz; s.hw=hw
    return L,zz
def remote(s,S_,p,a): # 電視遙控器
    R=rot(0,0,a); S_.box(tuple(p),(.026,.075,.013),.010,R,k=.001,col='#2a2c38',ck=.001); [S_.ell(tuple(p+R@V(u,v,.014)),(.0075,.0075,.004),k=.001,col=c,ck=.001) for u,v,c in((0,.052,'#ff5a4a'),(-.011,.028,'#dfe4ee'),(.011,.028,'#dfe4ee'),(-.011,.006,'#dfe4ee'),(.011,.006,'#dfe4ee'),(-.011,-.016,'#dfe4ee'),(.011,-.016,'#dfe4ee'))]
def phone(s,S_,p,a): R=rot(0,0,a); S_.box(tuple(p),(.040,.075,.009),.012,R,k=.001,col='#ff8fb0',ck=.001); S_.ell(tuple(p+R@V(-.018,.050,.010)),(.012,.012,.005),k=.001,col='#3a3a4a',ck=.001)
def family(L,zz):
    for s in L:
        if not s: continue
        f=s.f
        if s.k=='ba': # 一手枕在腦後，一手還握著遙控器
            s.armat(-1,s.p(-.160,.185,.080),(-1,.10,.25),dirv=(.95,.30,-.05),up=(0,.3,1),curl=.1); s.arm(1,.050,-.330,.054,hint=(1,-.4,-.1),dirv=(-1,.10,0),curl=.9); w=s.b.arm[1]; p=w['w']+w['g']*.060*f+V(0,0,.036*f); s.build(extra=lambda b,S_: remote(b,S_,p,-14),pad=(.66,.72,.46,.80))
        elif s.k=='ma': # 睡著還伸手拍老公，另一手抓被子
            s.arm(-1,-.42,-.200,.052,hint=(-.2,-.8,.35)); s.grip(1,.150); s.build(pad=(.70,.72,.24,.80))
        elif s.k=='jie': # 滑手機滑到睡著，手機蓋在胸口
            s.arm(1,.085,-.300,.050,hint=(1,-.4,.0)); s.arm(-1,-.085,-.315,.050,hint=(-1,-.4,.0)); p=s.on(0,-.235,.018); s.build(extra=lambda b,S_: phone(b,S_,p,8),pad=(.62,.72,.24,.80))
        else: s.grip(-1,.150); s.grip(1,.150); s.build(pad=(.62,.72,.24,.80))
def doggy(x,yH,z0,sc,zz,hw): # 肚子朝上，兩隻前腳縮在胸前
    f=sc/.285; o,M=tb.headobj('dog',(x,yH,z0+.265*f),sc,30,-8,-5); S_=S('#e8b06c'); S_.ell((x,yH-.30*f,z0+.10*f),(.20*f,.17*f,.14*f),k=0); S_.ell((x,yH-.29*f,z0+.15*f),(.13*f,.13*f,.10*f),k=.03,col='#fff0d8',ck=.02)
    for q in(-1,1): z=zz(x+q*.105*f,yH-.40*f); S_.cap((x+q*.16*f,yH-.30*f,z0+.16*f),(x+q*.105*f,yH-.42*f,z+.055*f),.056*f,.052*f,k=.01,col='#e8b06c',ck=.003); S_.ell((x+q*.100*f,yH-.455*f,z+.052*f),(.060*f,.058*f,.046*f),k=.012,col='#fff0d8',ck=.006); [S_.ell((x+q*.100*f+b*f,yH-.508*f,z+.050*f),(.020*f,.020*f,.020*f),k=.005,col='#fff0d8',ck=.003) for b in(-.034,0,.034)]
    S_.tor((x,yH-.205*f,z0+.175*f),.135*f,.115*f,.024*f,1,(64,0,0),k=.003,col='#e2483d',ck=.002); S_.ell((x,yH-.300*f,z0+.262*f),(.032*f,.030*f,.032*f),k=.002,col='#ffc940',ck=.002); tb.sdact('body_dog',S_,(x-.32*f,yH-.62*f,z0-.05),(x+.32*f,yH+.02*f,z0+.52*f),.0078,3600); return M
# ---- 坐著睡 ----
class Sit(Body):
    """坐姿：x 右、z 上、-y 朝前。骨長與角度限制跟躺著一樣"""
    def __init__(s,k,x,seat,sc,pj,pants,W=1.,belly=1.,sleeve='long',leg='long',tilt=10,roll=0,yaw=0,lean=0,slouch=0,yb=-.02,name=None,skin=None,hd=(0,0)):
        s.f=f=sc/.285; s.k=k; s.n=name or k; s.x=x; s.W=W; s.pj=pj; s.pt=pants; s.sl=sleeve; s.lg=leg; s.skin=skin or tb.SK[k]; s.side=0; s.belly=belly; s.log=[]; s.arm={}; s.leg={}; s.seat=seat; s.sc=sc
        s.hip=V(x,yb-.085-slouch*.10,seat+.098*f); t=BONE['torso']*.93*f; an=math.radians(slouch*18+2); s.neck=s.hip+V(lean*t,t*math.sin(an),t*math.cos(an)); s.sh={q:s.neck+V(q*BONE['sw']*f*W,0,-.030*f) for q in(-1,1)}; s.hp={q:s.hip+V(q*BONE['hw']*f*(.4+.6*W),0,0) for q in(-1,1)}
        s.o,s.M=tb.headobj(k,tuple(s.neck+V(hd[0]*f,-.045*f+hd[1]*f,.262*f)),sc,R=tb.actors.upright(tilt,roll,yaw),id=name)
    def lap(s,a,b,c): return s.hip+V(a,b,c)*s.f
    def legs(s,d=(.13,.13),out=(.0,.0),fwd=(0,0),shoe=None,toe=((-.10,-1,0),(.10,-1,0))): # 腳踩地：腳踝離地 .055
        s.shoe=shoe; f=s.f
        for i,q in enumerate((-1,1)): h=s.hp[q]; ank=V(s.x+q*d[i]*f,h[1]-BONE['th']*f-(.02+fwd[i])*f,.060); s.setleg_(q,ank,V(q*out[i],-.35,1.),toe[i])
    def setleg_(s,q,ank,hint,toe):
        f=s.f; K=getattr(s,'kl',1.); k_,a=ps.ik(s.hp[q],ank,BONE['th']*f*K,BONE['sh']*f*K,hint); s.chk('膝',ps.ang(s.hp[q],k_,a),*ps.LIM['knee']); t=V(*toe); t/=np.linalg.norm(t); s.chk('踝',ps.ang(k_,a,a+t),*ps.LIM['ankle']); s.leg[q]=dict(h=s.hp[q],k=k_,a=a,foot=t,u=False,bare=False)
    def grab(s,q,p,hint=(0,0,-1),dirv=None,**k): s.setarm(q,p,hint,dirv); s.arm[q].update(dict(up=V(0,-1,.25)),**k)
    def foot(s,S_,a,t,q,l): # 鞋子
        f=s.f; c,c2=s.shoe if isinstance(s.shoe,tuple) else (s.skin,None); r=np.array((-t[1],t[0],0)); B=np.stack([r,t,V(0,0,1)],1); P=lambda u,v,w: tuple(V(a[0],a[1],0)+(r*u+t*v)*f+V(0,0,w*f))
        if s.shoe=='flip': # 藍白拖：看得到腳趾
            S_.ell(P(0,.045,.056),(.050*f,.100*f,.036*f),B,k=.012,col=s.skin,ck=.002); [S_.ell(P((i-2)*.0215*q,.142-abs(i-1)*.010,.052),(.0135*f,.020*f,.015*f),B,k=.005,col=s.skin,ck=.002) for i in range(5)]; S_.box(P(0,.050,.014),(.058*f,.118*f,.013*f),.012*f,B,k=.002,col='#2f6fd0',ck=.002); S_.ell(P(0,.078,.072),(.062*f,.036*f,.042*f),B,k=.003,col='#f4f6fa',ck=.002)
        else: S_.ell(P(0,.048,.052),(.058*f,.108*f,.046*f),B,k=.012,col=c,ck=.002); S_.ell(P(0,-.012,.062),(.048*f,.052*f,.052*f),B,k=.02,col=c,ck=.002); S_.box(P(0,.046,.012),(.060*f,.114*f,.012*f),.012*f,B,k=.003,col=c2 or '#2a2426',ck=.002)
    def torso(s,S_,cuff,collar=True,open_=None):
        f=s.f; h=s.hip; n=s.neck; W=s.W; m=h+(n-h)*.42; S_.cap(tuple(h+V(0,0,.02*f)),tuple(n+V(0,0,-.10*f)),.140*f*W,.118*f*W,k=0 if not S_.o else .02,col=s.pj); S_.ell(tuple(m+V(0,-.035*f*s.belly,-.02*f)),(.150*f*W,.125*f*s.belly,.150*f),k=.05,col=s.pj); S_.cap(tuple(s.sh[-1]+V(.02*f,0,0)),tuple(s.sh[1]-V(.02*f,0,0)),.074*f,k=.05,col=s.pj); S_.ell(tuple(h+V(0,-.02*f,-.015*f)),(.165*f*W,.150*f,.088*f),k=.03,col=s.pt,ck=.004)
        S_.cap(tuple(n+V(0,-.01*f,-.04*f)),tuple(n+V(0,-.02*f,.05*f)),.060*f,k=.02,col=s.skin,ck=.004)
        if collar:
            for q in(-1,1): S_.box(tuple(n+V(q*.048*f,-.098*f,-.012*f)),(.044*f,.014*f,.034*f),.010*f,(-18,0,q*-26),k=.006,col=cuff,ck=.002)
    def hem(s,S_,c2,L=.15,w=.185): # 上衣蓋過屁股：往下張開、底邊切平、一圈滾邊
        f=s.f; h=s.hip; W=.45+.55*s.W; S_.cap(tuple(h+V(0,0,.12*f)),tuple(h+V(0,0,-L*f)),.142*f*W,w*f*W,k=.03,col=s.pj,ck=.003); S_.box(tuple(h+V(0,0,-(L+.31)*f)),(.6,.6,.30*f),.006,op='sub',k=.010,ck=-1); S_.box(tuple(h+V(0,0,-(L-.012)*f)),(.6,.6,.016*f),.002,op='paint',k=1.,ck=.003,col=c2)
    def build(s,extra=None,cuff='#ffffff',collar=True,h=.0092,faces=9500):
        S_=S(s.pj); s.torso(S_,cuff,collar); s.limbs(S_,cuff=cuff)
        if extra: extra(s,S_)
        f=s.f; tb.sdact('body_'+s.n,S_,(s.x-.46*max(1,s.W),-1.0,-.02),(s.x+.46*max(1,s.W),.24,s.neck[2]+.16),h,faces); LOG.append(s.report())
        kn=[s.leg[q]['k'] for q in(-1,1)]; ky=(kn[0][1]+kn[1][1])/2; kz=max(kn[0][2],kn[1][2])+.075*f; ch=V(s.x,s.hip[1]-.14*f*s.belly,s.hip[2]+.30*f); P=[(s.x,-3.05,.0),(s.x,-2.3,.0),(s.x,-1.6,.0),(s.x,ky-.42,.0),(s.x,ky-.10,kz*.55),(s.x,ky+.02,kz),(s.x,(ky+s.hip[1])/2-.03,kz+.01),tuple(ch),tuple(s.neck+V(0,-.17*f,.02*f))]; ps.PATHS[s.n]=[[round(float(c),4) for c in p] for p in P]; return s
def leek(s,S_,p,d,n=9,L=.62): # 一把蔥
    f=s.f; d=V(*d)/np.linalg.norm(d); r=np.random.default_rng(6); u=np.cross(d,V(0,1,0)); u/=np.linalg.norm(u); w=np.cross(d,u)
    for i in range(n): a=r.uniform(0,6.28); q=.024*math.sqrt(r.uniform(0,1))*f; o=p+u*q*math.cos(a)+w*q*math.sin(a); sp=u*r.uniform(-.10,.10)+w*r.uniform(-.03,.05); S_.cap(tuple(o-d*.20*f),tuple(o+d*.08*f+sp*.2*f),.0165*f,k=.002,col='#fbfbee',ck=.003); S_.cap(tuple(o+d*.08*f+sp*.2*f),tuple(o+d*(L-.20+r.uniform(-.05,.05))*f+sp*f),.0165*f,.0095*f,k=.002,col=('#59b04e','#3f9640','#7cc763')[i%3],ck=.012)
    S_.tor(tuple(p-d*.03*f),.040*f,.040*f,.011*f,1,align(d)@rot(90,0,0),k=.002,col='#e2483d',ck=.002)
def lai(x,seat,sc,**k): # 上班族：往後癱、嘴開開，公事包放腿上用一手壓著，另一手垂在椅子上
    s=Sit('lai',x,seat,sc,'#4a5678','#39425e',tilt=-2,roll=-9,yaw=8,slouch=.55,hd=(-.03,.03),**k); s.legs(d=(.13,.15),fwd=(.16,.22),shoe=('#2c2224','#17120f')); f=s.f; s.grab(-1,s.lap(-.285,-.03,.045),(-1,.1,-.2),up=V(-1,0,.2)); s.grab(1,s.lap(.075,-.245,.225),(1,-.05,-.3),dirv=(-1,-.12,-.05),up=V(0,-.35,1))
    def ex(b,S_): p=b.lap(-.010,-.275,.130); S_.box(tuple(p),(.165*f,.110*f,.048*f),.020*f,(-4,0,3),k=.002,col='#8a5433',ck=.002); S_.box(tuple(p+V(0,-.112*f,.0)),(.150*f,.006,.004),.002,(-4,0,3),k=.001,col='#5f3720',ck=.002); S_.ell(tuple(p+V(0,-.114*f,.012*f)),(.020*f,.008*f,.014*f),k=.001,col='#ffcf4a',ck=.001); S_.box(tuple(b.neck+V(0,-.128*f,-.10*f)),(.050*f,.012*f,.085*f),.010*f,(-10,0,0),k=.004,col='#ffffff',ck=.002)
    return s.build(ex)
def cai_(x,seat,sc,hold=True,**k): # 阿嬤：兩手抱著一把蔥
    s=Sit('cai',x,seat,sc,'#a873b8','#4a4560',tilt=14,roll=7,yaw=-6,belly=1.15,**k); s.legs(d=(.085,.085),shoe=('#3a3448','#d9c9a6')); f=s.f; s.grab(-1,s.lap(-.075,-.215,.180),(-1,.05,-.35),dirv=(.92,-.20,.15),up=V(0,-1,.2)); s.grab(1,s.lap(.085,-.225,.265),(1,.05,-.30),dirv=(-.92,-.20,.10),up=V(0,-1,.2))
    def ex(b,S_):
        if hold: leek(b,S_,b.lap(.015,-.215,.215),(.52,-.05,1.))
    return s.build(ex,cuff='#8d57a0')
def cai(x,seat,sc,**k): return cai_(x,seat,sc,**k)
def du(x,seat,sc,**k): # 高中生：書包抱在胸前當枕頭，下巴靠上去
    s=Sit('du',x,seat,sc,'#cfe4f7','#33446e',sleeve='short',leg='short',tilt=20,roll=-8,yaw=9,hd=(.0,-.055),**k); s.legs(d=(.11,.12),shoe=('#ffffff','#e2483d')); f=s.f; s.grab(-1,s.lap(-.060,-.345,.250),(-1,-.05,-.35),dirv=(1,-.12,.05),up=V(0,-1,.1)); s.grab(1,s.lap(.075,-.350,.330),(1,-.05,-.30),dirv=(-1,-.12,.0),up=V(0,-1,.1))
    def ex(b,S_): p=b.lap(0,-.225,.245); S_.box(tuple(p),(.130*f,.070*f,.165*f),.060*f,(-6,0,2),k=.002,col='#ff9a3d',ck=.002); S_.box(tuple(p+V(0,-.062*f,-.070*f)),(.095*f,.034*f,.075*f),.030*f,(-6,0,2),k=.012,col='#ff8526',ck=.002); S_.box(tuple(p+V(0,-.076*f,.055*f)),(.090*f,.005,.005),.002,(-6,0,2),k=.001,col='#7a3a1a',ck=.002); S_.ell(tuple(p+V(.062*f,-.095*f,-.055*f)),(.022*f,.012*f,.022*f),k=.002,col='#ffe08a',ck=.001)
    return s.build(ex)
def ke(x,seat,sc,**k): # 刺青大哥：兩手抱胸、腿開開、藍白拖
    s=Sit('ke',x,seat,sc,'#2f3140','#5d79a8',W=1.14,sleeve='none',leg='short',tilt=13,roll=5,yaw=-7,**k); s.legs(d=(.19,.19),out=(.55,.55),shoe='flip',toe=((-.35,-1,0),(.35,-1,0))); f=s.f; s.grab(-1,s.lap(.070,-.185,.305),(-1,-.12,-.35),dirv=(1,.02,.10),up=V(0,-1,.2)); s.grab(1,s.lap(-.075,-.225,.350),(1,-.12,-.35),dirv=(-1,.04,.08),up=V(0,-1,.2))
    def ex(b,S_):
        r=np.random.default_rng(7)
        for q in(-1,1):
            a=b.arm[q]
            for i in range(20): t=r.uniform(.1,1.75); c=a['s']+(a['e']-a['s'])*t if t<1 else a['e']+(a['w']-a['e'])*(t-1); c=c+r.normal(size=3)*.030*f; S_.ell(tuple(c),tuple(r.uniform(.012,.030,3)*f),op='paint',k=.85,ck=.006,col=('#3f7f9a','#2f5f8a','#d2586a','#3f9a78')[i%4])
        S_.tor(tuple(b.neck+V(0,-.055*f,-.050*f)),.100*f,.080*f,.013*f,1,(-50,0,0),k=.002,col='#ffc940',ck=.002)
    return s.build(ex,collar=False,cuff='#2f3140')
def mo2(x,seat,sc,**k): # 莫眠坐車：雙手交握放腿上，睜著眼
    s=Sit('mo',x,seat,sc,'#5d6486','#3d4058',tilt=3,W=.98,**k); s.legs(d=(.10,.10),shoe=('#2c2224','#17120f')); f=s.f; s.grab(-1,s.lap(-.060,-.300,.115),(-1,.0,-.25),dirv=(.85,-.45,-.05),up=V(0,-.4,1)); s.grab(1,s.lap(.070,-.315,.135),(1,.0,-.25),dirv=(-.85,-.45,-.05),up=V(0,-.4,1))
    def ex(b,S_): n=b.neck; S_.tor(tuple(n+V(0,-.020*f,.010*f)),.105*f,.100*f,.042*f,1,(-10,0,0),k=.004,col='#e2586a',ck=.002); S_.box(tuple(n+V(-.050*f,-.125*f,-.110*f)),(.040*f,.018*f,.105*f),.016*f,(6,4,0),k=.006,col='#e2586a',ck=.002); [S_.box(tuple(n+V(-.050*f,-.143*f,(-.185+.03*i)*f)),(.042*f,.006*f,.006*f),.002,(6,4,0),op='paint',k=1.,ck=.003,col='#fff3df') for i in range(2)]; [S_.ell(tuple(n+V(.0,(-.142-.006*i)*f,(-.18-.10*i)*f)),(.013*f,.008*f,.013*f),k=.001,col='#ffcf4a',ck=.001) for i in range(3)]
    return s.build(ex,collar=False)

# ---- 站著的人（指揮、踮腳尖離場）----
class Stand(Sit):
    def __init__(s,k,x,y,zn,sc,pj,pants,W=1.,belly=1.,sleeve='long',leg='long',R=None,tilt=5,roll=0,yaw=0,name=None,lean=0,kt=.78,kl=.62):
        s.kt=kt; s.kl=kl; s.f=f=sc/.285; s.k=k; s.n=name or k; s.x=x; s.W=W; s.pj=pj; s.pt=pants; s.sl=sleeve; s.lg=leg; s.skin=tb.SK[k]; s.side=0; s.belly=belly; s.log=[]; s.arm={}; s.leg={}; s.seat=1; s.sc=sc; s.neck=V(x,y,zn); s.hip=V(x-lean*.4*f,y,zn-BONE['torso']*.93*f*kt)
        s.sh={q:s.neck+V(q*BONE['sw']*f*W,0,-.030*f) for q in(-1,1)}; s.hp={q:s.hip+V(q*BONE['hw']*f*(.4+.6*W),0,0) for q in(-1,1)}; s.shoe=None; s.o,s.M=tb.headobj(k,tuple(s.neck+V(0,-.045*f,.262*f)),sc,R=tb.actors.upright(tilt,roll,yaw),id=name)
TAIL='#262a3c'
def tails(b,S_): # 燕尾服前襟、白襯衫、領結
    f=b.f; n=b.neck; S_.ell(tuple(n+V(0,-.095*f,-.20*f)),(.082*f,.070*f,.185*f),k=.012,col='#ffffff',ck=.003); [S_.box(tuple(n+V(q*.078*f,-.150*f,-.155*f)),(.028*f,.014*f,.150*f),.010*f,(0,q*13,q*-14),k=.006,col='#11131f',ck=.003) for q in(-1,1)]
    for q in(-1,1): S_.ell(tuple(n+V(q*.050*f,-.150*f,-.028*f)),(.044*f,.020*f,.028*f),(0,q*10,0),k=.004,col='#ffffff',ck=.002)
    S_.ell(tuple(n+V(0,-.158*f,-.028*f)),(.017*f,.016*f,.018*f),k=.003,col='#ffffff',ck=.002); [S_.ell(tuple(n+V(0,(-.166+.012*i)*f,(-.12-.085*i)*f)),(.009*f,.006*f,.009*f),k=.001,col='#262a3c',ck=.001) for i in range(3)]
def baton(S_,p,d,f): d=V(*d)/np.linalg.norm(d); S_.cap(tuple(p-d*.05*f),tuple(p+d*.46*f),.0105*f,.0055*f,k=.001,col='#d9a86a',ck=.001) # 竹筷
def conductor(zn=1.30,sc=.26): # 左右手分開（遊戲裡繞肩膀擺動）
    s=Stand('mo',0,0,zn,sc,TAIL,TAIL,W=.98,kt=.84,kl=1.); f=s.f; [s.setleg_(q,V(q*.085*f,.0,zn-(BONE['torso']*.93*.84+.915)*f),V(0,-1,.1),(0,-1,0)) for q in(-1,1)]; s.shoe=('#15161f','#0b0c12'); s.foot=lambda *a: None
    S_=S(TAIL); s.torso(S_,'#ffffff',collar=False); s.hem(S_,TAIL,L=.10,w=.150); tails(s,S_); s.limbs(S_); tb.sdact('body_mo',S_,(-.34,-.34,.26),(.34,.24,zn+.14),.0092,8600); s.leg={}
    for q,nm in((-1,'arm_R'),(1,'arm_L')):
        s.arm={}; s.setarm(q,s.neck+V(q*.335*f,-.235*f,.010*f),(q*.9,.1,-.75),dirv=(q*.10,-.50,.86) if q<0 else (-q*.12,-.45,.88)); a=s.arm[q]; a.update(up=V(0,-1,-.4),curl=1.1 if q<0 else .2,fist=q<0); A=S(TAIL); s.limbs(A,cuff='#ffffff')
        if q<0: baton(A,a['w']+a['g']*.075*f+V(0,-.030*f,0),(-.10,-.42,.90),f)
        tb.sdact(nm,A,(min(0,q*.72)-.02,-.62,zn-.42),(max(0,q*.72)+.02,.16,zn+.78),.0088,4600); actors.CL[-1]['meta']=dict(kind='b',pv=[round(float(c),4) for c in s.sh[q]])
    LOG.append(s.report()); return s
def walker(k,x,y,sc,pj,pants,c2='#ffffff',W=1.,belly=1.,camo=None,deco=None,hemL=.15,sleeve='long'): # 睡衣、踮腳尖、兩手提在胸前
    f=sc/.285; K=.62; zn=.070*f+(BONE['sh']+BONE['th']*.985)*f*K+BONE['torso']*.93*f*.78; s=Stand(k,x,y,zn,sc,pj,pants,W=W,belly=belly,tilt=7,sleeve=sleeve); s.shoe=None
    for q in(-1,1):
        lift=q>0; ank=V(x+q*.095*f,y-(.15 if lift else -.02)*f,(.075+(.11 if lift else 0))*f); s.setleg_(q,ank,V(q*.05,-1,.3),(0,-.86,-.50) if not lift else (0,-.95,-.32)); s.grab(q,s.neck+V(q*.125*f,-.350*f,-.120*f),(q*.8,.25,-.7),dirv=(-q*.12,-.95,.10),up=V(0,.0,1),curl=.9)
    s.foot=lambda *a_: None; S_=S(pj); s.torso(S_,c2); s.hem(S_,c2,hemL,.205); s.limbs(S_,cuff=c2)
    for q in(-1,1):
        l=s.leg[q]; a=l['a']; t=l['foot']; r=np.cross(t,V(0,0,1)); r/=np.linalg.norm(r); n=np.cross(r,t); B=np.stack([r,t,n],1); P=lambda u,v,w: tuple(a+(r*u+t*v+n*w)*f); S_.ell(P(0,.055,-.010),(.050*f,.100*f,.036*f),B,k=.012,col=s.skin,ck=.002); S_.ell(P(0,-.012,-.004),(.042*f,.048*f,.040*f),B,k=.02,col=s.skin,ck=.002); [S_.ell(P((i-2)*.0205,.148-abs(i-2)*.007,-.004),(.0155*f,.020*f,.016*f),B,k=.005,col=s.skin,ck=.002) for i in range(5)]
    # 印花在頂點上會糊成一塊，改素色、配白邊和釦子
    if camo: pass
    else: [S_.ell(tuple(s.neck+V(0,(-.128-.125*min(1,i)*(s.belly-1)-.030*min(1,i))*f,(-.095-.10*i)*f)),(.015*f,.012*f,.015*f),k=.001,col=c2,ck=.001) for i in range(3)]
    tb.sdact('walk_'+k,S_,(x-.42*max(1,W),y-.62*f,-.02),(x+.42*max(1,W),y+.26,zn+.12),.0084,11000); LOG.append(s.report()); return s
def mo(x,yH,z0,sc,seed=4,**k): # 莫眠：直挺挺躺著，兩手揪著被頭，睜眼
    k.setdefault('pat',PAT['mo']); pat=k.pop('pat'); s=Lie('mo',x,yH,z0,sc,pat,'#9fb4e0',seed,W=.96,**k); s.legs(L=(-.075,-1.50),R=(.075,-1.50),toe=((-.12,-.12,1),(.12,-.12,1))); s.quilt(yt=-.045,yf=-1.43,hw=1.08); s.grip(-1,.150); s.grip(1,.150); return s.build()
def mo3(x,yH,z0,sc,**k): return mo(x,yH,z0,sc,pat=PAT['mo3'],**k)

def pushout(P,caps,m,it=8): # 把布推到身體外面（只往前或往外）
    sh=P.shape; 
    for _ in range(it):
        Q=P.reshape(-1,3)
        for a,b,ra,rb in caps:
            d=b-a; t=np.clip(((Q-a)@d)/(d@d+1e-9),0,1); c=a+t[:,None]*d; e=Q-c; r=ra+(rb-ra)*t+m; e[:,1]=np.minimum(e[:,1],-.02); L=np.linalg.norm(e,axis=1); ins=np.linalg.norm(Q-c,axis=1)<r; Q=np.where(ins[:,None],c+e/L[:,None]*r[:,None],Q)
        P=Q.reshape(sh).copy(); P[1:-1,1:-1]=(P[1:-1,1:-1]*2+P[:-2,1:-1]+P[2:,1:-1]+P[1:-1,:-2]+P[1:-1,2:])/6
    return P
