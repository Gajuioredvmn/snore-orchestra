# 結局：全場站著，指揮睡著；團員踮腳尖離場
import c0; from c0 import *
CAM=dict(at=(0,.05,.86),el=9,dist=7.0,fov=26.4); GROUPS=['N','L']; dream=None
NOSH=lambda n: n.startswith('walk_') or (n.startswith('head_') and n!='head_mo')
WX=dict(yan=1.7,fan=.85,zhen=0.,xia=-.85,cai=-1.7)
def build():
    import sleepers as sl,toybody as tb,posing as ps,s3
    c0.STAND=True; c0.OFF=2.0; c0.build(); wd=wood('podw','#3c1c0e','#7a4424',(2,9,9),.35,.1); vr=velvet('podv','#7a1222'); g=gold('podg')
    fl=wood('stg','#6d3d1e','#b0713d',(1.2,16,16),.22,.05); [box((i*.26,-1.4,-.03),(.257,4.6,.06),fl,.003,'set') for i in range(-12,13)]
    box((0,.10,.150),(1.45,1.0,.30),wd,.02,'set'); box((0,.10,.306),(1.40,.95,.03),vr,.01,'set'); box((0,-.405,.285),(1.45,.03,.035),g,.008,'set')
    # 指揮的高腳椅
    seat=.70; box((0,.16,seat-.035),(.46,.42,.07),vr,.030,'set',seg=4); box((0,.40,seat+.30),(.44,.06,.52),vr,.030,'set',(-8,0,0),seg=4); [cyl((q*.18,y,.32),(q*.17,y*.96+.006,seat-.06),.018,g,col='set',seg=14) for q in(-1,1) for y in(.0,.34)]
    s=sl.Sit('mo',0,seat,.262,sl.TAIL,sl.TAIL,tilt=20,roll=12,yaw=-3,W=.98,yb=.24,hd=(.03,-.02)); s.legs(d=(.10,.11),shoe=('#15161f','#0b0c12')); f=s.f; s.shoe=('#15161f','#0b0c12')
    for q in(-1,1): l=s.leg[q]; h=l['h']; a=V(h[0]+q*.01,h[1]-.40*f,.385); s.setleg_(q,a,V(0,-.4,1.),(q*.10,-1,0))
    s.grab(-1,s.lap(-.150,-.285,.115),(-1,.0,-.25),dirv=(.35,-.92,-.10),up=V(-.2,-.2,1)); s.grab(1,s.lap(.155,-.290,.115),(1,.0,-.25),dirv=(-.35,-.92,-.10),up=V(.2,-.2,1))
    base=.322
    def foot_(S_,a,t,q,l): fz=s.f; r=np.array((-t[1],t[0],0)); B=np.stack([r,t,V(0,0,1)],1); P=lambda u,v,w: tuple(V(a[0],a[1],base)+(r*u+t*v)*fz+V(0,0,w*fz)); S_.ell(P(0,.048,.052),(.058*fz,.108*fz,.046*fz),B,k=.012,col='#15161f',ck=.002); S_.ell(P(0,-.012,.062),(.048*fz,.052*fz,.052*fz),B,k=.02,col='#15161f',ck=.002)
    s.foot=foot_; S_=S(sl.TAIL); s.torso(S_,'#ffffff',collar=False); sl.tails(s,S_); s.limbs(S_,cuff='#ffffff'); tb.sdact('body_mo',S_,(-.42,-.62,.28),(.42,.42,s.neck[2]+.16),.0092,9000)
    # 大家幫他蓋的花被子：從肩膀包到膝蓋（薄膜貼著身體往前垂）
    n=s.neck; nu,nv=97,70; u=np.linspace(-1,1,nu); t=np.linspace(0,1,nv); P=np.zeros((nv,nu,3)); a=u*2.10
    for j,q in enumerate(t):
        R=np.interp(q,[0,.10,.30,.55,.78,1],[.150,.255,.305,.365,.430,.470]); z=np.interp(q,[0,.08,.30,.55,.80,1],[n[2]+.005,n[2]-.075,n[2]-.27,n[2]-.46,n[2]-.66,n[2]-.80]); fd=1+.040*np.sin(a*7+q*3)*q+.018*np.sin(a*15)*q; yf=np.interp(q,[0,.3,.55,.8,1],[.80,1.00,1.28,1.42,1.45]); P[j,:,0]=R*np.sin(a)*fd; P[j,:,1]=n[1]-.01-R*np.cos(a)*fd*np.where(np.cos(a)>0,yf,.62); P[j,:,2]=z+.010*np.sin(a*9)*q
    for _ in range(2): P[1:-1,1:-1]=(P[1:-1,1:-1]*2+P[:-2,1:-1]+P[2:,1:-1]+P[1:-1,:-2]+P[1:-1,2:])/6
    ff=s.f; cp=[(l['h'],l['k'],.095*ff,.082*ff) for l in s.leg.values()]+[(l['k'],l['a'],.080*ff,.050*ff) for l in s.leg.values()]+[(a_['s'],a_['e'],.066*ff,.060*ff) for a_ in s.arm.values()]+[(a_['e'],a_['w']+a_['g']*.10*ff,.058*ff,.052*ff) for a_ in s.arm.values()]+[(s.leg[-1]['k'],s.leg[1]['k'],.080*ff,.080*ff)]; P=sl.pushout(P,cp,.030)
    P=P[::-1]; X=np.broadcast_to(u[None],(nv,nu)); T_=np.broadcast_to(t[:,None],(nv,nu)); C=np.zeros((nv,nu,3)); C[:]=np.array(hexc('#e0606e')); C[(1-T_)<.07]=hexc('#fff3e2'); tb.mats(); import actors; o=actors.cloth('wrap',P,C,T_,X,D.materials['tquilt'],stage=False,flip=False); tb.reg('wrap',o,T_,X,L=.98,meta=dict(kind='q',p=10,q=4,c=['#d4283a','#ffd3df','#ffd24a','#2f9a5a'],cb='#fff3e2',b=.065,s=3,L=.98,W=.78,nu=nu))
    # 踮腳尖的團員
    def stripes(c): return lambda S_,b: [S_.box(tuple(b.neck+np.array((0,0,-z_*b.f))),(.5,.5,.013*b.f),.002,op='paint',k=.9,ck=.004,col=c) for z_ in np.arange(.02,.80,.085)]
    def dots(c,sd=3): 
        def g_(S_,b):
            r=np.random.default_rng(sd)
            for i in range(24): a=r.uniform(-1.9,1.9); h=r.uniform(-.02,.62); w_=.155+.05*(h>.35); S_.ell(tuple(b.neck+np.array((w_*math.sin(a)*b.f,-w_*.86*math.cos(a)*b.f,-h*b.f))),(.034*b.f,.055*b.f,.034*b.f),op='paint',k=1.,ck=.003,col=c if isinstance(c,str) else c[i%len(c)])
        return g_
    PJ=dict(yan=dict(pj='#6f7d4c',pants='#6f7d4c',c2='#5f6d40'),fan=dict(pj='#6fa8dc',pants='#6fa8dc',c2='#ffffff',deco=stripes('#e8f3ff'),W=1.10,belly=1.8),zhen=dict(pj='#ff9fc0',pants='#fff0f4',c2='#ffffff',deco=dots('#ffffff'),hemL=.20),xia=dict(pj='#8fd0bc',pants='#8fd0bc',c2='#ffffff',deco=stripes('#e8fff6'),W=.94),cai=dict(pj='#b98ad0',pants='#5a4f78',c2='#ffe08a',deco=dots(['#ffe08a','#ffffff','#ffb8cc'],5),belly=1.15))
    for k,x in WX.items():
        r=np.random.default_rng(5); cm=(lambda S_,b: s3.camo(S_,[tuple(b.neck+np.array((.21*math.sin(a)*b.f,-.17*math.cos(a)*b.f,-r.uniform(.0,.95)*b.f))) for a in r.uniform(-1.8,1.8,80)],r,.50)) if k=='yan' else None
        sl.walker(k,x,-1.35,.232,camo=cm,**PJ[k])
    print('\n'.join(sl.LOG),flush=True)
def V(*a): return np.array(a,float)
def camera(): return s1.camera(CAM)
def lights(g):
    c0.lights(g)
    if g=='N': bl.area((-1.4,-4.4,4.0),(0,0,.8),.6,130,(.6,.72,1.))
    if g=='L': bl.area((-1.6,-4.2,4.4),(0,-.1,.9),.5,210,(1,.86,.66)); bl.area((1.9,1.5,4.0),(0,0,.9),.4,190,(1,.70,.40))
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g)
    if len(sys.argv)>2:
        for o in bpy.data.objects:
            if (o.name.startswith('walk_') or o.name.startswith('head_') and o.name!='head_mo'): o.hide_render=True
    camera(); bl.render(f'/tmp/c6_{g}{len(sys.argv)}.png')
