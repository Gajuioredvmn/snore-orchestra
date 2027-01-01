# 第二十五關 巷口公寓：四個人站著睡，每個人抱一包「垃圾」
import math,numpy as np; import sleepers as sl, toybody as tb, posing as ps; from sleepers import *
tb.SK.update(dai='#dfa070',lin='#f6cba8',dab='#fbd6b4',xib='#fbd6b4')
BAGS=[]
def bag(S_,p,f,c,m=1.,a=(0,0,0),seed=1,c2=None):
    B=S(c); bag_(B,p,f,c,m,a,seed,c2); BAGS.append((B,p,f*m))
def bag_(S_,p,f,c,m=1.,a=(0,0,0),seed=1,c2=None): # 打結的垃圾袋：下面鼓、脖子收緊、兩隻耳朵。p＝結的位置
    R=rot(*a); f=f*m; P=lambda u,v,w: tuple(p+R@(V(u,v,w)*f)); r=np.random.default_rng(seed); c2=c2 or mixc(c,'#ffffff',.35)
    S_.ell(P(0,0,-.255),(.165*f,.140*f,.150*f),R,k=.0,col=c,ck=.002); S_.ell(P(0,0,-.13),(.095*f,.085*f,.11*f),R,k=.06,col=c,ck=.004); S_.cap(P(0,0,-.06),P(0,0,0),.036*f,.026*f,k=.03,col=c,ck=.003)
    for i in range(7): t=i*.9+r.uniform(-.2,.2); S_.ell(P(math.sin(t)*.105,-abs(math.cos(t))*.085-.02,-.27+r.uniform(-.07,.06)),(.062*f,.060*f,.058*f),R,k=.030,col=c,ck=.004)
    S_.tor(P(0,0,-.012),.034*f,.034*f,.014*f,1,R,k=.003,col=c2,ck=.003)
    for q in(-1,1): S_.ell(P(q*.050,-.004,.045),(.030*f,.014*f,.058*f),R@rot(0,q*34,0),k=.012,col=c2,ck=.004)
def mixc(a,b,t): import toy; return toy.mixc(a,b,t)
def stand(k,x,y,sc,pj,pants,W=1.,belly=1.,sleeve='long',leg='long',tilt=10,roll=0,yaw=0,d=.100,out=0,shoe=None,lean=0,hd=(0,0),K=.62,step=(0,0)):
    f=sc/.285; zn=.062+(BONE['sh']+BONE['th']*.985)*f*K+BONE['torso']*.93*f*.78; s=Stand(k,x,y,zn,sc,pj,pants,W=W,belly=belly,tilt=tilt,roll=roll,yaw=yaw,sleeve=sleeve,leg=leg,lean=lean,kl=K); s.shoe=shoe; s.zn=zn
    for i,q in enumerate((-1,1)): s.setleg_(q,V(x-lean*.4*f+q*(d+.01)*f,y-.02*f-step[i]*f,.060),V(q*(.1+out),-1,.2),(q*(.18+out),-1,0))
    return s
def done(s,deco,c2,hemL=.14,hemw=.200,cuff=None,collar=True,h=.0084,faces=11500):
    S_=S(s.pj); s.torso(S_,c2,collar); hemL and s.hem(S_,c2,hemL,hemw); s.limbs(S_,cuff=cuff or c2); deco(s,S_); f=s.f; x=s.x; y=s.neck[1]
    tb.sdact('body_'+s.n,S_,(x-.50*max(1,s.W),y-.75*f,-.02),(x+.50*max(1,s.W),y+.26,s.zn+.12),h,faces); B,p,g=BAGS.pop(); p=np.array(p); tb.sdact('bag_'+s.n,B,tuple(p+V(-.24,-.26,-.46)*g),tuple(p+V(.24,.22,.14)*g),.0075,4200); LOG.append(s.report()); zn=s.neck[2]; ps.PATHS[s.n]=[[round(float(c),4) for c in p] for p in ((x,-3.05,0),(x,-2.3,0),(x,-1.6,0),(x,-1.,0),(x,y-.32,.05),(x,y-.26,zn*.45),(x,y-.24,zn*.7),(x,y-.22,zn-.12),(x,y-.16,zn-.02))]; return s
def buttons(s,S_,c): f=s.f; [S_.ell(tuple(s.neck+V(0,(-.128-.120*min(1,i)*(s.belly-1)-.028*min(1,i))*f,(-.095-.10*i)*f)),(.015*f,.012*f,.015*f),k=.001,col=c,ck=.001) for i in range(3)]
def dai(x,y,sc): # 袋伯：白汗衫、花短褲、藍白拖，一手提著、一手抓肚皮
    s=stand('dai',x,y,sc,'#fbf8ee','#3f7fb8',W=1.10,belly=1.55,sleeve='none',leg='short',tilt=6,roll=-7,yaw=7,d=.13,out=.12,shoe='flip'); f=s.f; n=s.neck
    s.grab(-1,n+V(-.235,-.170,-.370)*f,(-1,.15,-.2),dirv=(-.10,-.20,-1),up=V(-1,0,.1),curl=1.2); s.grab(1,n+V(.125,-.265,-.300)*f,(1,-.05,-.25),dirv=(-.95,-.25,.05),up=V(0,-1,.2))
    def ex(b,S_):
        a=b.arm[-1]; g=a['w']+a['g']*.085*f; bag(S_,g+V(0,-.010,.012)*f,f,'#4f93dc',.98,(0,6,0),2)
        for q in(-1,1): S_.tube(tuple(n+V(q*.085*f,-.065*f,.0)),tuple(n+V(q*.095*f,-.105*f,-.06*f)),tuple(n+V(q*.075*f,-.140*f,-.12*f)),.030*f,.030*f,.030*f,op='paint',k=1.,ck=.003,col='#fbf8ee')
        r=np.random.default_rng(4); [S_.ell(tuple(b.hip+V(r.uniform(-.2,.2),-.12+r.uniform(-.05,.05),r.uniform(-.26,-.05))*f),(.026*f,.06*f,.026*f),op='paint',k=.9,ck=.003,col=('#ffe15a','#ffffff','#ff8a5a')[i%3]) for i in range(16)]
    return done(s,ex,'#fbf8ee',hemL=.06,hemw=.165,collar=False)
def lin(x,y,sc): # 林太太：粉紅浴袍，兩手抱著一包像抱小孩
    s=stand('lin',x,y,sc,'#ff9fc0','#ffd3e0',tilt=12,roll=8,yaw=-6,d=.085,shoe=('#ffffff','#ff6fa8')); f=s.f; n=s.neck; p=n+V(.005,-.265,-.170)*f
    s.grab(-1,p+V(-.085,-.100,-.155)*f,(-1,.0,-.45),dirv=(.95,-.18,.10),up=V(0,-1,.1)); s.grab(1,p+V(.095,-.120,-.080)*f,(1,.0,-.40),dirv=(-.95,-.18,.05),up=V(0,-1,.1))
    def ex(b,S_):
        bag(S_,p+V(0,0,.035)*f,f,'#ffd84f',.92,(-4,8,0),3)
        for q in(-1,1): S_.tube(tuple(n+V(q*.075*f,-.060*f,.01*f)),tuple(n+V(q*.060*f,-.125*f,-.07*f)),tuple(n+V(-.01*f,-.150*f,-.17*f)),.034*f,.034*f,.030*f,k=.006,col='#fff3f6',ck=.002)
        S_.tor(tuple(b.hip+V(0,-.01*f,.055*f)),.150*f,.138*f,.020*f,1,(0,0,0),k=.004,col='#ff6f9f',ck=.002)
    return done(s,ex,'#fff3f6',hemL=.24,hemw=.225,collar=False,cuff='#fff3f6')
def dab(x,y,sc): # 大寶：藍條紋睡衣，兩手拎著垂在膝蓋前
    s=stand('dab',x,y,sc,'#5fa8f0','#4a8fd8',K=.50,W=.92,tilt=16,roll=-9,yaw=6,d=.085,shoe=None,hd=(0,-.01),step=(.03,-.02)); f=s.f; n=s.neck; g=n+V(.0,-.285,-.315)*f
    s.grab(-1,g+V(-.060,.045,.035)*f,(-1,.2,-.6),dirv=(.55,-.55,-.55),up=V(-.3,-1,.3),curl=1.2); s.grab(1,g+V(.060,.040,.045)*f,(1,.2,-.6),dirv=(-.55,-.55,-.55),up=V(.3,-1,.3),curl=1.2)
    def ex(b,S_): bag(S_,g+V(0,-.020,.0)*f,f,'#79cf9a',.80,(3,-5,0),5); buttons(b,S_,'#ffffff')
    feet(s); return done(s,ex,'#ffffff',hemL=.15)
def xib(x,y,sc): # 小寶：黃條紋睡衣，臉頰貼著抱在懷裡的那一包
    s=stand('xib',x,y,sc,'#ffc452','#f2a93a',K=.50,W=.92,tilt=14,roll=12,yaw=-8,d=.085,step=(-.02,.03)); f=s.f; n=s.neck; p=n+V(-.005,-.260,-.120)*f
    s.grab(-1,p+V(-.080,-.095,-.215)*f,(-1,.05,-.5),dirv=(.93,-.20,.08),up=V(0,-1,.1)); s.grab(1,p+V(.090,-.110,-.120)*f,(1,.05,-.4),dirv=(-.93,-.20,.05),up=V(0,-1,.1))
    def ex(b,S_): bag(S_,p+V(0,0,.030)*f,f,'#b48af0',.90,(-3,-8,0),7)
    feet(s); return done(s,ex,'#fff6e0',hemL=.15)
def feet(s): # 光腳
    f=s.f
    def foot(S_,a,t,q,l):
        r=np.array((-t[1],t[0],0)); B=np.stack([r,t,V(0,0,1)],1); P=lambda u,v,w: tuple(V(a[0],a[1],0)+(r*u+t*v)*f+V(0,0,w*f)); S_.ell(P(0,.045,.040),(.052*f,.100*f,.038*f),B,k=.014,col=s.skin,ck=.002); S_.ell(P(0,-.014,.050),(.044*f,.050*f,.046*f),B,k=.02,col=s.skin,ck=.002); [S_.ell(P((i-2)*.0210*q,.140-abs(i-1)*.010,.030),(.0150*f,.020*f,.017*f),B,k=.005,col=s.skin,ck=.002) for i in range(5)]
    s.foot=foot
if __name__=='__main__':
    import sys,bpy,bl; bl.reset(12,(1200,760)); bl.world((.8,.85,1),.7)
    for k,x in(('dai',-.84),('lin',-.28),('dab',.28),('xib',.84)): globals()[k](x,0,.235)
    bl.area((-2,-4,5),(0,0,.6),2.5,420,(1,.95,.88)); from kit import *; box((0,0,-.03),(6,6,.06),bl.mat('g',H('#8a8f98'),rough=.8),0,'set'); print('\n'.join(LOG))
    bl.camera((0,0,.62),8,9,21) if hasattr(bl,'camera') else None
    import s3b; s3b.camera(dict(at=(0,0,.62),el=8,dist=9.,fov=21)); bl.render('/tmp/sl25.png')
