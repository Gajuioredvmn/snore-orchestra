# 臉：同一套骨架，每個人換比例、五官形狀、皺紋、頭髮。單位：頭半徑約 1，x 右 y 頭頂 z 臉朝前
import numpy as np
from sculpt import S,hexc
def mixc(a,b,t): a=np.array(hexc(a)); b=np.array(hexc(b)); return tuple(a*(1-t)+b*t)
BASE=dict(skin='#d9a283',blush='#d8705c',lip='#b8584e',W=1.,H=1.,skull=1.,cheek=1.,cheeky=-.24,jaw=1.,chin=1.,chinz=0,dbl=0,neck=.42,
 nose=1.,nosew=1.,nosel=1.,nosey=0,bridge=1.,bulb=1.,ear=1.,eard=0,eyew=.33,eyey=.1,eyer=.2,bag=0,brow=1.,mw=.24,mh=.17,my=-.6,lipu=1.,lipl=1.,mz=0,tongue=1.,fold=.5,crow=0,fore=0,jowl=0,philt=1.)
def face(**kw):
    P={**BASE,**kw}; s=S(P['skin']); sk=P['skin']; bl=mixc(sk,P['blush'],.55); W=P['W']; H=P['H']
    dk=mixc(sk,'#5a1f1a',.45)
    s.ell((0,.34*H,-.12),(.84*W*P['skull'],.84*H,.9),k=0)
    s.ell((0,-.2*H,.06),(.74*W,.8*H,.78),k=.25)
    s.ell((0,-.66*H,.26+P['chinz']*.5),(.52*P['jaw'],.36,.46),k=.28)
    s.ell((.42*W,P['cheeky'],.5),(.34*P['cheek'],.32*P['cheek'],.32*P['cheek']),k=.2,mir=1)
    if P['jowl']: s.ell((.47*W,-.62,.36),(.27*P['jowl'],.31*P['jowl'],.28*P['jowl']),k=.16,mir=1)
    s.ell((0,-.9*H,.56+P['chinz']),(.22*P['chin'],.15*P['chin'],.17*P['chin']),k=.16)
    s.cap((0,-.5,-.25),(0,-1.5,-.3),P['neck'],P['neck']*1.12,k=.2)
    if P['dbl']: s.ell((0,-1.03*H,.18),(.52*P['dbl'],.22*P['dbl'],.42*P['dbl']),k=.13); s.ell((0,-1.24*H,-.02),(.62*P['dbl'],.2*P['dbl'],.46*P['dbl']),k=.1)
    # 眉骨 眼窩
    ex,ey,er=P['eyew'],P['eyey'],P['eyer']
    s.cap((ex-.17,ey+.24,.76),(ex+.2,ey+.22,.62),.085*P['brow'],.07*P['brow'],k=.13,mir=1)
    s.ell((ex,ey,.93),(er*1.12,er*.86,.2),op='sub',k=.09,mir=1,ck=-1)
    if P['bag']:
        for i in range(int(np.ceil(P['bag']))): s.tube((ex-.17,ey-.17-.075*i,.84),(ex,ey-.29-.085*i,.9),(ex+.2,ey-.15-.07*i,.72),.012,op='groove',k=.022,ck=.03,col=mixc(sk,'#5b3350',.75),mir=1)
    # 鼻
    ny=-.2+P['nosey']; n=P['nose']; nl=P['nosel']; nw=P['nosew']
    s.cap((0,.2,.78),(0,ny+.05,.94*nl),.085*P['bridge'],.12*n*P['bridge'],k=.12)
    s.ell((0,ny,1.0*nl),(.175*n*P['bulb'],.155*n*P['bulb'],.17*n*P['bulb']),k=.07,col=mixc(sk,P['blush'],.4),ck=.12)
    s.ell((.135*n*nw,ny-.035,.93*nl),(.095*n*nw,.09*n,.12*n),k=.05,mir=1,col=mixc(sk,P['blush'],.3),ck=.1)
    s.ell((.082*n*nw,ny-.115*n,1.0*nl),(.047*n*nw,.06*n,.06*n),(28,0,-12),op='sub',k=.025,mir=1,col=dk,ck=.05)
    # 嘴
    my,mw,mh=P['my'],P['mw'],P['mh']; mz=.8+P['mz']
    s.ell((0,my+.19,mz+.02),(.27*P['philt'],.13,.13),k=.1)
    s.tor((0,my,mz),mw,mh,.062,1.25,k=.075)
    s.ell((0,my,mz+.12),(mw*.98,mh*.98,.5),op='sub',k=.045,col='#4a1216',ck=.03)
    s.ell((0,my-.02,mz-.3),(mw*1.18,mh*1.25,.3),op='sub',k=.03,col='#3a0c12',ck=.02)
    s.tube((-mw*.95,my+.01,mz+.03),(0,my+mh*2.25+.03,mz+.15),(mw*.95,my+.01,mz+.03),.03,.055*P['lipu'],.03,k=.045,col=P['lip'],ck=.035)
    s.tube((-mw*.93,my-.01,mz+.03),(0,my-mh*2.3-.02,mz+.15),(mw*.93,my-.01,mz+.03),.03,.07*P['lipl'],.03,k=.045,col=P['lip'],ck=.035)
    if P['tongue']: s.ell((0,my-mh*.95,mz-.16),(mw*.72*P['tongue'],mh*.42,.24),(14,0,0),k=.02,col='#c4565c',ck=.01)
    if P['fold']: s.tube((.17*n*nw,ny-.02,.92),(.37*W,my+.22,.86),(.38*W,my-.06,.7),.006,op='groove',k=.035*P['fold'],ck=.045,col=mixc(sk,'#7a3328',.6),mir=1)
    if P['crow']:
        for i in range(3): s.tube((ex+.2,ey+.05-.05*i,.72),(ex+.3,ey+.07-.075*i,.62),(ex+.38,ey+.11-.11*i,.48),.004,op='groove',k=.016*P['crow'],ck=.022,col=mixc(sk,'#7a3328',.5),mir=1)
    if P['fore']:
        for i in range(int(P['fore'])): s.tube((-.42,.55+.11*i,.66-.06*i),(0,.6+.115*i,.86-.07*i),(.42,.55+.11*i,.66-.06*i),.004,op='groove',k=.02,ck=.028,col=mixc(sk,'#7a3328',.5))
    # 耳
    e=P['ear']; s.ell((.84*W,.02,-.1),(.075*e,.24*e,.16*e),(0,-22-P['eard'],-6),k=.05,mir=1); s.ell((.885*W+.03*e,.03,-.06),(.05*e,.15*e,.09*e),(0,-22-P['eard'],-6),op='sub',k=.04,mir=1,ck=.05,col=mixc(sk,P['blush'],.4)); s.ell((.83*W,-.2*e,-.05),(.06*e,.075*e,.07*e),k=.04,mir=1)
    # 腮紅
    s.ell((.46*W,-.22,.72),(.24,.17,.3),op='paint',k=.55,ck=.2,col=bl,mir=1)
    s.noise(.006,9.); s.P=P; return s
def lids(P,col=None,lash='#2a1712',lw=.028):
    """眼皮：上下各一片球殼，閉眼時交界是向下彎的弧線；原點＝眼球中心"""
    r=P['eyer']; c=mixc(P['skin'],'#8a4a38',.16) if col is None else col; R=r*3.; cy=R-r*.36; b=r*1.5
    up=S(c); up.shell((0,0,0),(r*1.12,)*3,r*.07,k=0); up.ell((0,cy,0),(R,R,R),op='isec',k=.012); up.half((0,0,-r*.5),(-90,0,0),op='isec',k=.02)
    up.tor((0,0,0),r*1.13,r*1.13,.001,k=0,op='add') if False else None
    import math
    # 睫毛：沿著交界弧
    A=[]; 
    for t in (-1.05,-.5,0,.5,1.05):
        x=math.sin(t)*r*1.16; y=cy-math.sqrt(R*R-x*x); z=math.sqrt(max(0,(r*1.16)**2-x*x-y*y)); A.append((x,y,z))
    up.tube(A[0],tuple(2*np.array(A[1])-.5*(np.array(A[0])+np.array(A[2]))),A[2],lw*.45,lw,lw,k=.008,col=lash,ck=.004); up.tube(A[2],tuple(2*np.array(A[3])-.5*(np.array(A[2])+np.array(A[4]))),A[4],lw,lw,lw*.45,k=.008,col=lash,ck=.004)
    lo=S(c); lo.shell((0,0,0),(r*1.09,)*3,r*.07,k=0); lo.ell((0,cy,0),(R,R,R),op='sub',k=.012,ck=-1); lo.half((0,0,-r*.5),(-90,0,0),op='isec',k=.02)
    return up.mesh((-b,-b,-b),(b,b,b),.0105,900,ao=0),lo.mesh((-b,-b,-b),(b,b,b),.0105,560,ao=0)
def brows(P,col,th=.05,arch=.06,tilt=0,ln=1.,dy=0,s=None):
    s=s or S(col); ex,ey=P['eyew'],P['eyey']; y=ey+.27+dy
    x0=max(ex-.2*ln,th*1.3+.035); s.tube((x0,y-tilt,.83),(ex+.02,y+arch*2+tilt*.2,.9),(ex+.24*ln,y-.01+tilt,.64),th,th*1.05,th*.5,k=.0 if not s.o else .02,col=col,ck=.004,mir=1); return s
def balls(rng,n,f,r,col,s,k=.03,**kw):
    """一團團頭髮：f(i)->中心"""
    for i in range(n): c,q=f(i,rng); s.ell(c,q,k=k,col=col,**kw)
def cap_hair(P,col,line=.62,back=1.,th=.05,k=.05,rough=.02,part=None):
    """貼頭皮的短髮：頭殼外擴，再用平面切出髮際"""
    W,H=P['W'],P['H']; s=S(col); s.ell((0,.34*H,-.12),(.84*W*P['skull']+th,.84*H+th,.9+th),k=0); s.ell((0,-.1*H,-.35),(.76*W+th,.75*H,.62+th),k=.2)
    s.half((0,line,.55),(118,0,0),op='isec',k=k); s.box((0,-.9,.0),(2,.72,2),.05,op='sub',k=.06,ck=-1); s.ell((.9*W,-.08,-.02),(.25,.33,.26),op='sub',k=.05,mir=1,ck=-1); s.noise(rough,7.); return s

def teeth(P,ups=(1,)*6,col='#efe6d2',w=.062,hh=.05,z=0,low=False,brace=None):
    """上排牙：跟著嘴形的弧排，1=有 0=缺"""
    t=S(col); n=len(ups); mw,mh,my=P['mw'],P['mh'],P['my']; mz=.8+P['mz']; import math
    for i,q in enumerate(ups):
        if not q: continue
        x=(i-(n-1)/2)*w*1.04; y=(my-mh*.86+hh*.55) if low else (my+mh*.98-hh*.62-abs(x)*abs(x)*1.3); zz=mz-.075-x*x*1.5+z
        t.box((x,y,zz),(w*.49*q,hh,.03),.018,(0,math.degrees(math.atan(x*3.)),0),k=0 if not t.o else .002)
        if brace: t.box((x,y,zz+.03),(.016,.016,.012),.004,k=.001,col=brace,ck=.002)
    if brace: X=(n-1)/2*w*1.04; t.tube((-X,my+mh*.98-hh*.62-X*X*1.3,mz-.045-X*X*1.5),(0,my+mh*.98-hh*.62+X*X*1.3,mz-.045+X*X*1.5),(X,my+mh*.98-hh*.62-X*X*1.3,mz-.045-X*X*1.5),.008,k=.001,col=brace,ck=.002)
    return t
