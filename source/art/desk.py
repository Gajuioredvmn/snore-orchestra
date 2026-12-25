# 床頭櫃（選關背景）
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,props
from kit import *
def build():
    wd=wood('desk','#3a1d10','#8a5128',(1.1,13,13),.34,.12); wd.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.4; box((0,0,-.05),(3.1,4.6,.1),wd,.05); 
    dk=wood('floor','#120a08','#2e1a12',(1,9,9),.5,.2); box((0,0,-2.2),(9,9,.1),dk,0)
    # 蕾絲墊
    s=S('#f1e8d6'); s.cyl((0,0,0),.47,.010,.006,(90,0,0),k=0)
    for i in range(28): a=i/28*6.283; s.tor((.49*math.cos(a),.49*math.sin(a),0),.045,.045,.014,.8,k=.006); s.ell((.40*math.cos(a),.40*math.sin(a),0),(.020,.020,.05),op='sub',k=.004)
    for i in range(16): a=i/16*6.283; s.ell((.27*math.cos(a),.27*math.sin(a),0),(.026,.045,.05),(0,0,math.degrees(a)+90),op='sub',k=.004)
    for i in range(8): a=i/8*6.283; s.ell((.13*math.cos(a),.13*math.sin(a),0),(.022,.040,.05),(0,0,math.degrees(a)+90),op='sub',k=.004)
    lace=bl.mat('lace',vcol=True,rough=.95,sheen=.4,bump=(120,.35,3)); sdf(s,(-.58,-.58,-.03),(.58,.58,.03),.0085,26000,lace,(-.60,1.42,.012)); sdf(s,(-.58,-.58,-.03),(.58,.58,.03),.0085,26000,lace,(.72,1.50,.012),(0,0,8),.72)
    # 檯燈
    br=bl.mat('brs',H('#c79a4a'),rough=.28,metal=1.); cyl((-.60,1.42,.02),(-.60,1.42,.06),.20,br,.185,seg=48,bev=.01); cyl((-.60,1.42,.05),(-.60,1.42,.62),.022,br,seg=20); ball((-.60,1.42,.18),.075,br,sc=(1,1,1.2)); 
    sh=bl.mat('shade',H('#f2d39a'),rough=.9,emit=H('#ffb85c'),est=1.7,bump=(90,.2,2)); v=[];f=[];n=72
    for j,(r,z) in enumerate(((.40,.46),(.24,.92))):
        for i in range(n): a=i/n*2*math.pi; q=1+.022*math.cos(a*18); v.append((r*q*math.cos(a),r*q*math.sin(a),z))
    o=bl.mesh('sh',v,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],mat=sh); o.location=(-.60,1.42,0); tor((-.60,1.42,.46),.40,.012,br); tor((-.60,1.42,.92),.24,.010,br); ball((-.60,1.42,.70),.075,bl.mat('bulbd',(1,.8,.5),emit=H('#ffd9a0'),est=26.))
    # 鬧鐘 3:07
    rd=bl.mat('clk',H('#b9302c'),rough=.25,coat=.8); wh=bl.mat('face',H('#fbf4e2'),rough=.4); bk=bl.mat('hand',H('#1a1416'),rough=.4); C=np.array((.66,1.52,.0)); 
    from mathutils import Matrix; rt=(40,0,0); R=np.array(sculpt.rot(*rt)); P=lambda x,y,z: tuple(C+np.array((0,0,.27))+R@np.array((x,y,z)))
    ax=R@np.array((0,0,1.)); cyl(P(0,0,-.10),P(0,0,.06),.25,rd,seg=56,bev=.02); cyl(P(0,0,.055),P(0,0,.066),.222,wh,seg=56); tor(P(0,0,.062),.232,.018,br,rt)
    for i in range(12): a=i/12*2*math.pi; box(P(.185*math.sin(a),.185*math.cos(a),.069),(.012,.036 if i%3 else .052,.004),bk,0,None,(rt[0],0,-math.degrees(a))) if 0 else cyl(P(.170*math.sin(a),.170*math.cos(a),.069),P(.203*math.sin(a),.203*math.cos(a),.069),.0055 if i%3 else .0085,bk,seg=8)
    ma=7/60*2*math.pi; ha=(3+7/60)/12*2*math.pi; cyl(P(0,0,.074),P(.165*math.sin(ma),.165*math.cos(ma),.074),.0065,bk,seg=8); cyl(P(0,0,.080),P(.105*math.sin(ha),.105*math.cos(ha),.080),.0095,bk,seg=8); ball(P(0,0,.08),.016,rd)
    for q in(-1,1): ball(P(q*.155,.275,-.02),.085,br,sc=(1,1,.75)); cyl(P(q*.10,-.20,-.02),P(q*.16,-.30,.0),.018,br,seg=12)
    cyl(P(0,.245,-.02),P(0,.33,-.02),.010,br,seg=10); ball(P(0,.34,-.02),.024,br)
    # 水杯
    gl=bl.mat('glassw',(1,1,1),rough=.02,trans=1.,ior=1.45); cyl((1.18,.86,.015),(1.18,.86,.40),.135,gl,.155,seg=48,bev=.01); wt=bl.mat('water',(.92,.97,1),rough=.0,trans=1.,ior=1.33); cyl((1.18,.86,.035),(1.18,.86,.25),.124,wt,.135,seg=48)
    # 眼罩
    s=S('#2f3f7a'); 
    for q in(-1,1): s.ell((q*.17,0,0),(.17,.115,.035),k=.05 if q>0 else 0); s.tor((q*.17,0,.022),.075,.030,.006,1,k=.003,col='#ffe08a',ck=.003); s.box((q*.17,.035,.03),(.085,.034,.03),.01,op='sub',k=.004,ck=-1) if 0 else None
    for q in(-1,1): s.tor((q*.17,.0,.0),.166,.112,.010,1,k=.006,col='#ffe08a',ck=.004)
    sdf(s,(-.4,-.18,-.06),(.4,.18,.07),.0065,14000,bl.mat('mask',vcol=True,rough=.45,sheen=.8,bump=(90,.1,2)),(-1.02,-1.86,.05),(0,0,24),1.12); curve([(-1.38,-2.0,.05),(-1.30,-2.32,.03),(-.86,-2.30,.02),(-.62,-1.90,.03),(-.68,-1.72,.05)],.016,bl.mat('band',H('#e8b83a'),rough=.7))
    # 夾子
    m=props.peg(); pm=bl.mat('pegm',vcol=True,rough=.6,bump=(60,.2,3)); 
    for x,y,r in((1.12,-1.74,38),(.86,-2.02,-64),(1.24,-2.06,8)): o=bl.mesh('peg',m['v'],m['f'],m['c']*(.6+.4*m['a'][:,None]),mat=pm); o.location=(x,y,.045); o.scale=(.40,)*3; o.rotation_euler=(math.radians(-90),0,math.radians(r))
    ep=bl.mat('plug',H('#ff8a3a'),rough=.8,sheen=.4); [ (cyl((x,y,.045),(x+dx,y+dy,.045),.045,ep,.036,seg=24,bev=.012)) for x,y,dx,dy in((-.42,-2.02,.13,.05),(-.36,-1.80,.10,-.10))]
def lights(): 
    bl.world((.05,.07,.18),.55); bl.area((-.60,1.42,.60),(-.60,1.0,0),.3,34,(1,.66,.32)); bl.area((-.6,1.42,.95),(.2,-.6,0),.35,46,(1,.68,.36)); bl.area((3.4,-1.0,3.8),(0,-.4,0),1.0,170,(.45,.6,1.)); bl.area((-2.5,-4.,4.5),(0,-.5,0),2.,60,(.6,.66,1.))
if __name__=='__main__':
    H_=int(sys.argv[1]) if len(sys.argv)>1 else 844; sp=int(sys.argv[2]) if len(sys.argv)>2 else 12; bl.reset(sp,(int(H_*.62)//2*2,H_)); build(); lights(); bl.cam((0,-2.6,8.2),(0,-.12,0),30.5); bl.render('/home/claude/snore/art/out/desk.png')
