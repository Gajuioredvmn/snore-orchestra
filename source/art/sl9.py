# 第九關 會議室坐姿：主管、加班的、實習生、會計；老闆坐在會轉的大椅子上
import math,numpy as np; import sleepers as sl, toybody as tb, posing as ps, sl2, sl3; from sleepers import *
tb.SK.update(kai='#eab58c',cheng='#f4c6a0',jia='#f6d0b0',gong='#fde0cb',qian='#efbd94')
def tie(b,S_,c,c2,loose=0): # 領帶貼著胸口
    n=b.neck; f=b.f; S_.ell(tuple(n+V(0,-.112*f,(-.045-loose)*f)),(.030*f,.018*f,.026*f),k=.003,col=c,ck=.002); S_.tube(tuple(n+V(0,-.122*f,(-.07-loose)*f)),tuple(n+V(.006*f,-.158*f,(-.17-loose)*f)),tuple(n+V(.0,-.168*f,(-.28-loose)*f)),.019*f,.030*f,.036*f,k=.004,col=c,ck=.002); [S_.box(tuple(n+V(0,-.165*f,(-.12-.06*i-loose)*f)),(.05*f,.04*f,.007*f),.002,(0,24,0),op='paint',k=1.,ck=.002,col=c2) for i in range(3)]
def card(b,S_,x=.075,z=-.20): # 識別證
    n=b.neck; f=b.f; S_.box(tuple(n+V(x*f,-.168*f,z*f)),(.034*f,.007*f,.046*f),.004*f,(-8,0,4),k=.0,col='#ffffff',ck=.001); S_.box(tuple(n+V(x*f,-.176*f,(z+.012)*f)),(.018*f,.004*f,.018*f),.002,(-8,0,4),k=.0,col='#7fb4e8',ck=.001)
def cheng(x,seat,sc,**k): # 程報：西裝、領帶，一手還握著簡報遙控器
    s=Sit('cheng',x,seat,sc,'#3d5a96','#3a4668',tilt=12,roll=-8,yaw=5,**k); s.legs(d=(.12,.13),shoe=('#4a2c20','#22140e')); f=s.f; p=s.lap(.110,-.300,.135); s.grab(-1,s.lap(-.110,-.285,.115),(-1,.0,-.25),dirv=(.35,-.92,-.05),up=V(0,-.3,1)); s.grab(1,p,(1,.0,-.25),dirv=(-.40,-.90,.08),up=V(.4,-.5,.8)); s.arm[1].update(fist=True)
    def ex(b,S_):
        n=b.neck; S_.box(tuple(n+V(0,-.108*f,-.15*f)),(.060*f,.030*f,.13*f),.02*f,(-6,0,0),k=.004,col='#ffffff',ck=.002); tie(b,S_,'#e0483a','#ffd36a')
        for q in(-1,1): S_.box(tuple(n+V(q*.072*f,-.118*f,-.12*f)),(.030*f,.018*f,.115*f),.010*f,(-8,q*-14,q*-16),k=.004,col='#34508a',ck=.002)
        a=b.arm[1]; c=a['w']+a['g']*.075*f; S_.cap(tuple(c+V(-.010,-.028,.004)*f),tuple(c+V(-.030,-.095,.026)*f),.0165*f,k=.001,col='#22242e',ck=.001); S_.ell(tuple(c+V(-.030,-.098,.028)*f),(.010*f,.010*f,.010*f),k=.0,col='#ff4a3a',ck=.001)
    return s.build(ex,collar=False,cuff='#ffffff')
def jia(x,seat,sc,**k): # 賈班：白襯衫、領帶鬆掉，抱著一個大馬克杯
    s=Sit('jia',x,seat,sc,'#f1f3f8','#4d4a60',W=1.04,tilt=4,roll=9,yaw=-5,slouch=.35,**k); s.legs(d=(.15,.15),out=(.15,.15),shoe=('#3a3440','#1c1820')); f=s.f; p=s.lap(.0,-.265,.215); s.grab(-1,p+V(-.088,-.050,-.010)*f,(-1,.0,-.30),dirv=(.80,-.55,.05),up=V(0,-1,.2)); s.grab(1,p+V(.098,-.050,.018)*f,(1,.0,-.30),dirv=(-.80,-.55,.05),up=V(0,-1,.2))
    def ex(b,S_):
        tie(b,S_,'#7a5ab8','#d9c8ff',.05); card(b,S_,-.10,-.16); S_.cap(tuple(p+V(0,0,-.055)*f),tuple(p+V(0,0,.062)*f),.064*f,.068*f,k=.0,col='#ffb02e',ck=.001); S_.box(tuple(p+V(0,0,.145)*f),(.1*f,.1*f,.055*f),.004,op='sub',k=.004,ck=-1); S_.ell(tuple(p+V(0,0,.086)*f),(.056*f,.056*f,.008*f),k=.001,col='#4a2414',ck=.001)
    return s.build(ex,cuff='#dfe4ee')
def gong(x,seat,sc,**k): # 白工：開襟毛衣，抱著一大疊資料夾
    s=Sit('gong',x,seat,sc,'#ff9f7a','#5f7fb0',W=.95,tilt=13,roll=-9,yaw=6,**k); s.legs(d=(.08,.09),shoe=('#ffffff','#ff7a5c')); f=s.f; p=s.lap(.0,-.235,.185); s.grab(-1,p+V(-.070,-.090,-.02)*f,(-1,.0,-.30),dirv=(.93,-.22,.06),up=V(0,-1,.1)); s.grab(1,p+V(.090,-.092,.050)*f,(1,.0,-.30),dirv=(-.93,-.22,.05),up=V(0,-1,.1))
    def ex(b,S_):
        for i,(c,dx,a) in enumerate((('#4fb3e8',.0,-2),('#ffd24a',.012,3),('#58c98a',-.010,-4))): S_.box(tuple(p+V(dx,.030-.022*i,.02+.010*i)*f),(.125*f,.0095*f,.155*f),.004*f,(-6,0,a),k=.0,col=c,ck=.001); S_.box(tuple(p+V(dx,.030-.022*i,.026+.010*i)*f),(.117*f,.0075*f,.156*f),.003*f,(-6,0,a),k=.0,col='#fffdf4',ck=.001)
        S_.box(tuple(p+V(-.010,-.026,.10)*f),(.060*f,.004*f,.020*f),.002,(-6,0,-4),k=.0,col='#ffffff',ck=.001)
    return s.build(ex,cuff='#fff0dc')
def qian(x,seat,sc,**k): # 錢仁：毛背心、袖套，計算機擱在腿上
    s=Sit('qian',x,seat,sc,'#8a6fc0','#6b5d58',W=.98,tilt=10,roll=8,yaw=-5,**k); s.legs(d=(.11,.10),shoe=('#7a4a2c','#3a2214')); f=s.f; p=s.lap(.0,-.335,.120); s.grab(-1,s.lap(-.105,-.300,.120),(-1,.0,-.25),dirv=(.55,-.82,-.05),up=V(0,-.4,1)); s.grab(1,s.lap(.070,-.290,.150),(1,.0,-.25),dirv=(-.55,-.82,-.10),up=V(0,-.3,1))
    pj=s.pj; o=s.limbs
    def limbs(S_,only=None,cuff='#ffffff'): s.pj='#fbf7ea'; o(S_,only,cuff); s.pj=pj
    s.limbs=limbs
    def ex(b,S_):
        n=b.neck; tie(b,S_,'#2f8f6a','#c8ffe0'); S_.box(tuple(p),(.070*f,.095*f,.013*f),.006*f,(-9,0,-6),k=.0,col='#3a3f4c',ck=.001); S_.box(tuple(p+V(.006,.060,.014)*f),(.055*f,.022*f,.004*f),.002,(-9,0,-6),k=.0,col='#c8f0c0',ck=.001)
        for i in range(3):
            for j in range(3): S_.box(tuple(p+V((-.036+.036*i)-.004*j,.022-.036*j,.0145-.0055*j)*f),(.012*f,.011*f,.006*f),.002,(-9,0,-6),k=.0,col='#ff8a5a' if i==2 and j==0 else '#f2f0ea',ck=.001)
    return s.build(ex,cuff='#2f3440')
# ---- 老闆：連人帶椅子一整塊，可以繞著椅柱轉 ----
def boss(x,y,seat,sc):
    f=sc/.285; s=Stand('kai',x,y,seat+.62*f,sc,'#2f3247','#2f3247',W=1.12,tilt=0); s.setarm(-1,V(x-.235,y-.30,seat+.265),(-1,.1,-.4),dirv=(.10,-1,-.06)); s.setarm(1,V(x+.235,y-.30,seat+.265),(1,.1,-.4),dirv=(-.10,-1,-.06)); [s.arm[q].update(up=V(0,0,1)) for q in(-1,1)]
    S_=S(s.pj); s.torso(S_,'#ffffff',collar=False); s.limbs(S_,cuff='#ffffff'); n=s.neck
    S_.box(tuple(n+V(0,-.108*f,-.15*f)),(.064*f,.030*f,.13*f),.02*f,(-6,0,0),k=.004,col='#ffffff',ck=.002); tie(s,S_,'#d8a92e','#fff0b0'); [S_.box(tuple(n+V(q*.078*f,-.120*f,-.13*f)),(.034*f,.020*f,.125*f),.010*f,(-8,q*-14,q*-16),k=.004,col='#262a3e',ck=.002) for q in(-1,1)]
    L='#8c3a24'; L2='#6f2a1a'; yb=y+.235
    S_.box((x,yb,seat+.47),(.300,.060,.500),.055,(-6,0,0),k=.0,col=L,ck=.001); S_.box((x,yb-.045,seat+.98),(.215,.060,.110),.055,(-6,0,0),k=.02,col=L,ck=.001) # 椅背、頭枕
    for i in range(3): S_.cap((x-.27,yb+.075+.02*i*0,seat+.24+.21*i),(x+.27,yb+.075,seat+.24+.21*i),.011,op='groove',k=.02,ck=.010,col=L2)
    for i in range(3):
        for j in(-1,0,1): S_.ell((x+j*.17,yb+.078-.010*i,seat+.34+.21*i),(.017,.012,.017),k=.004,col='#d9a93a',ck=.002)
    S_.box((x,y-.02,seat-.035),(.290,.270,.050),.045,k=.0,col=L,ck=.001)
    for q in(-1,1): S_.box((x+q*.300,y-.06,seat+.185),(.040,.200,.028),.024,k=.0,col=L2,ck=.001); S_.box((x+q*.300,y+.05,seat+.08),(.020,.030,.11),.012,k=.0,col='#d9a93a',ck=.001)
    # 坐著的大腿
    for q in(-1,1): S_.cap((x+q*.10,y-.02,seat+.085),(x+q*.125,y-.36,seat+.090),.092,.080,k=.03,col=s.pj,ck=.002); S_.cap((x+q*.125,y-.37,seat+.080),(x+q*.125,y-.40,seat-.24),.074,.062,k=.02,col=s.pj,ck=.002)
    tb.sdact('bust_kai',S_,(x-.48,y-.52,seat-.33),(x+.48,y+.40,seat+1.16),.0125,15000); tb.CL[-1]['meta']=dict(kind='b',pv=[x,y,seat]); LOG.append(s.report()); return s
