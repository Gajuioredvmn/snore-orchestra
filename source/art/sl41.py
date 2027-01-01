# 第四十一關 夜間動物園：四隻動物坐著睡，加一個關在籠子裡的管理員
import math,numpy as np; import sleepers as sl, toybody as tb, posing as ps, toy; from sleepers import *
mixc=toy.mixc
tb.SK.update(xiang='#9fabbe',hema='#a98aa8',shi='#f0bd6a',lan='#8a7358',guan='#efc39a')
def body(k,x,y,sc,c,c2,bw=1.,bh=1.,hz=.76,tilt=8,roll=0,yaw=0,feet=None,toes=None,pad='#f2b6b8'):
    f=sc/.285; o,M=tb.headobj(k,(x,y-.03*f,hz*f),sc,R=tb.actors.upright(tilt,roll,yaw)); S_=S(c); P=lambda u,v,w: (x+u*f,y+v*f,w*f)
    S_.ell(P(0,0,.27*bh),(.265*f*bw,.225*f,.285*f*bh),k=0); S_.cap(P(0,.01,.36*bh),P(0,.0,.52),.165*f*bw,.13*f,k=.06*f,col=c); S_.ell(P(0,-.085,.25*bh),(.195*f*bw,.165*f,.215*f*bh),k=.02*f,col=c2,ck=.02)
    if feet is not None:
        for q in(-1,1):
            S_.cap(P(q*.16*bw,-.05,.12),P(q*.205*bw,-.22,.10),.095*f,.090*f,k=.03*f,col=c,ck=.004); S_.ell(P(q*.210*bw,-.285,.112),(.098*f,.058*f,.100*f),(-8,0,q*-10),k=.02*f,col=feet,ck=.004); S_.ell(P(q*.212*bw,-.336,.108),(.058*f,.014*f,.055*f),(-8,0,q*-10),k=.008*f,col=pad,ck=.006)
            for i in range(3): S_.ell(P(q*.212*bw+(i-1)*.056,-.325,.190-abs(i-1)*.022),(.026*f,.020*f,.026*f),k=.006*f,col=toes or pad,ck=.004)
    return f,P,S_,M
def arm(S_,P,f,q,c,el,wr,r=.060,pw=None,claw=None): # 手臂＋圓掌
    S_.tube(P(q*.19,-.02,.46),P(*el),P(*wr),.072*f,r*1.06*f,r*.98*f,k=.03*f,col=c,ck=.004); S_.ell(P(wr[0],wr[1]-.012,wr[2]),(r*1.18*f,r*1.05*f,r*1.1*f),k=.02*f,col=pw or c,ck=.006)
def done(k,x,y,f,S_,lo=(-.50,-.62,-.02),hi=(.50,.34,.86),h=.0088,faces=10500):
    tb.sdact('body_'+k,S_,(x+lo[0]*f,y+lo[1]*f,lo[2]),(x+hi[0]*f,y+hi[1]*f,hi[2]*f),h,faces); ps.PATHS[k]=[[round(float(c),4) for c in p] for p in ((x,-3.05,0),(x,-2.3,0),(x,-1.6,0),(x,-1.,0),(x,y-.42,.05),(x,y-.34,.22*f),(x,y-.27*f,.36*f),(x,y-.22*f,.46*f),(x,y-.17*f,.52*f))]
def xiang(x,y,sc): # 象樣：兩手捧肚子，戴著售票員的小領巾
    f,P,S_,M=body('xiang',x,y,sc,'#9fabbe','#c9d1de',1.06,1.05,hz=.80,tilt=6,roll=-7,yaw=7,feet='#8b97ad',toes='#fbf6ea',pad='#b9c2d2')
    arm(S_,P,f,-1,'#9fabbe',(-.33,-.10,.33),(-.115,-.255,.27),.066); arm(S_,P,f,1,'#9fabbe',(.34,-.10,.32),(.13,-.262,.23),.066)
    S_.tor(P(0,-.02,.545),.145*f,.135*f,.034*f,1,(6,0,0),k=.004,col='#e2483d',ck=.003); [S_.ell(P(q*.055,-.175,.525),(.055*f,.022*f,.034*f),(0,q*18,0),k=.008,col='#e2483d',ck=.003) for q in(-1,1)]; S_.ell(P(0,-.185,.527),(.022*f,.020*f,.022*f),k=.004,col='#ffd24a',ck=.002)
    done('xiang',x,y,f,S_)
def hema(x,y,sc): # 大口：坐在木頭澡盆裡，手搭盆邊
    f,P,S_,M=body('hema',x,y+.02,sc,'#a98aa8','#d9b0c0',1.,1.,hz=.79,tilt=5,roll=6,yaw=-6); W='#b9793f'
    for i in range(18):
        a=2*math.pi*i/18; S_.box(P(.285*math.sin(a),-.03-.285*math.cos(a),.17),(.046*f,.020*f,.168*f),.010*f,rotz(math.degrees(a)),k=.002,col=(W,'#c98a4e','#ab6c36')[i%3],ck=.001)
    for z in(.075,.275): S_.tor(P(0,-.03,z),.306*f,.306*f,.012*f,1,(0,0,0),k=.002,col='#cfd4da',ck=.002)
    S_.ell(P(0,-.03,.275),(.275*f,.275*f,.030*f),k=.004,col='#8fd6ea',ck=.004); r=np.random.default_rng(4)
    for i in range(22): a=r.uniform(-1.9,1.9); u=r.uniform(.19,.262); S_.ell(P(u*math.sin(a),-.03-u*math.cos(a),.305+r.uniform(-.005,.02)),(.034*f,.034*f,.028*f),k=.012*f,col='#ffffff',ck=.004)
    for q in(-1,1): arm(S_,P,f,q,'#a98aa8',(q*.34,-.10,.44),(q*.205,-.285,.375),.064)
    S_.ell(P(.02,-.265,.345),(.050*f,.060*f,.036*f),k=.002,col='#ffd83a',ck=.002); S_.ell(P(.035,-.285,.395),(.034*f,.034*f,.034*f),k=.008,col='#ffd83a',ck=.002); S_.ell(P(.045,-.322,.390),(.018*f,.020*f,.008*f),k=.002,col='#ff8a2a',ck=.002); [S_.ell(P(.035+q*.020,-.313,.404),(.006*f,.005*f,.007*f),k=.0,col='#22202a',ck=.001) for q in(-1,1)]
    done('hema',x,y+.02,f,S_)
def rotz(a): a=math.radians(a); c,s=math.cos(a),math.sin(a); return np.array(((c,-s,0),(s,c,0),(0,0,1.)))
def shi(x,y,sc): # 獅長：睡袍，手交叉，尾巴繞到前面
    f,P,S_,M=body('shi',x,y,sc,'#f0bd6a','#fff0d0',.98,1.,hz=.80,tilt=8,roll=-6,yaw=5,feet='#f0bd6a',pad='#c9785a')
    arm(S_,P,f,1,'#f0bd6a',(.31,-.12,.33),(-.055,-.262,.300),.058,'#fbe2b0'); arm(S_,P,f,-1,'#f0bd6a',(-.31,-.14,.30),(.065,-.305,.245),.058,'#fbe2b0')
    S_.tube(P(.20,.16,.07),P(.48,.02,.05),P(.40,-.30,.055),.034*f,.032*f,.030*f,k=.01,col='#f0bd6a',ck=.003); S_.ell(P(.375,-.36,.065),(.062*f,.085*f,.058*f),(0,0,-16),k=.02,col='#b5602c',ck=.008)
    done('shi',x,y,f,S_)
def lan(x,y,sc): # 等等：下巴靠在樹枝上，兩手掛過去，爪子垂下來
    f,P,S_,M=body('lan',x,y+.06,sc,'#8a7358','#b9a27e',.90,1.,hz=.79,tilt=14,roll=8,yaw=-7,feet='#7a654c',toes='#f0e6cc',pad='#c9b08a'); B='#8f5f3a'
    for q in(-1,1): S_.cap(P(q*.325,-.20,-.01),P(q*.315,-.205,.50),.030*f,.026*f,k=.0,col=B,ck=.002); S_.cap(P(q*.315,-.205,.46),P(q*.375,-.215,.58),.020*f,.014*f,k=.01,col=B,ck=.003)
    S_.cap(P(-.43,-.215,.415),P(.43,-.205,.435),.036*f,.032*f,k=.008,col=B,ck=.002); [S_.ell(P(u,-.225+.01*i,.47-.01*i),(.055*f,.018*f,.026*f),(0,a,0),k=.0,col=('#63b85a','#4f9a4a')[i%2],ck=.003) for i,(u,a) in enumerate(((-.40,-24),(-.34,20),(.41,18)))]
    for q in(-1,1):
        S_.tube(P(q*.19,-.0,.47),P(q*.20,-.16,.565),P(q*.15,-.270,.425),.066*f,.058*f,.052*f,k=.03*f,col='#8a7358',ck=.004); S_.ell(P(q*.147,-.285,.385),(.050*f,.040*f,.062*f),k=.02*f,col='#7a654c',ck=.006); [S_.cap(P(q*.147+(i-1)*.028,-.300,.345),P(q*.147+(i-1)*.030,-.318,.265),.0125*f,.0055*f,k=.003,col='#f6eeda',ck=.002) for i in range(3)]
    done('lan',x,y+.06,f,S_)
def guan(x,y,sc): # 管哲：坐在小板凳上，手電筒擱腿上；前面是籠子
    tb.SK.setdefault('guan','#efc39a'); s=Sit('guan',x,.30,sc,'#8a9a5a','#6a5a3a',tilt=14,roll=-8,yaw=6,yb=y); s.legs(d=(.11,.11),shoe=('#4a3424','#2a1c14')); f=s.f; p=s.lap(.055,-.290,.135); s.grab(-1,s.lap(-.110,-.285,.115),(-1,.0,-.25),dirv=(.35,-.92,-.05),up=V(0,-.3,1)); s.grab(1,p,(1,.0,-.25),dirv=(-.40,-.90,.08),up=V(.4,-.5,.8)); s.arm[1].update(fist=True)
    S_=S(s.pj); s.torso(S_,'#a9b878',True); s.limbs(S_,cuff='#a9b878'); a=s.arm[1]; c=a['w']+a['g']*.075*f; S_.cap(tuple(c+V(.03,-.0,.0)*f),tuple(c+V(-.14,-.05,.02)*f),.024*f,k=.001,col='#2a2d36',ck=.001); S_.cap(tuple(c+V(-.14,-.05,.02)*f),tuple(c+V(-.19,-.065,.027)*f),.024*f,.044*f,k=.001,col='#ffcf4a',ck=.001)
    for q in(-1,1): S_.box(tuple(s.neck+V(q*.07*f,-.135*f,-.17*f)),(.036*f,.014*f,.040*f),.006*f,(-8,0,0),k=.003,col='#77864c',ck=.002)
    tb.sdact('body_guan',S_,(x-.44*f,y-.78*f,-.02),(x+.44*f,y+.24*f,s.neck[2]+.16*f),.0092,8000); LOG.append(s.report())
    C=S('#c9ced6'); n=17; rr=.50; top=1.36 # 圓頂鳥籠，前半圈的鐵條
    for i in range(n): a=math.radians(-80+160*i/(n-1)); px,py=x+rr*math.sin(a),y-.12-rr*math.cos(a); C.cap((px,py,.03),(px,py,top),.0135,k=0 if i==0 else .004); C.tube((px,py,top),(x+rr*.72*math.sin(a),y-.12-rr*.72*math.cos(a),top+.26),(x,y-.12,top+.40),.0135,.0135,.0135,k=.004)
    for z in(.05,.70,top): 
        P_=[(x+rr*math.sin(math.radians(a)),y-.12-rr*math.cos(math.radians(a)),z) for a in range(-84,85,12)]; [C.cap(P_[i],P_[i+1],.017,k=.004) for i in range(len(P_)-1)]
    C.ell((x,y-.12,top+.45),(.05,.05,.06),k=.01,col='#ffcf4a',ck=.004); tb.sdact('cage',C,(x-.58,y-.70,0),(x+.58,y+.02,top+.54),.0105,15000); ps.PATHS['guan']=ps.PATHS.get('guan') or [[x,-3.05,0],[x,y-.6,0],[x,y-.3,.4],[x,y-.2,.6]]
