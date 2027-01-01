# 第十七關 開往離島的船：夜航的通鋪，圓窗外面是海；風浪一來整排往同一邊倒
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; import toybody as tb, sleepers as sl, sl17, s3b
HS=.235; K=HS/.325; YH=-.42; WY=.80; Z=.30; FT='Huninn-Regular.ttf'; BIG='DelaGothicOne-Regular.ttf'
CAM=dict(at=(0,-.04,.2),el=49,dist=11.,fov=26.4); GROUPS=['N','L','D0','D1','M','F']
POS=dict(hail=(-.868,YH),yuon=(-.300,YH),yung=(.265,YH),ao=(.865,YH))
def camera(c=None): return s3b.camera(c or CAM)
def dream(): hall(y0=1.02,z0=.0,rows=9,n=8,w=3.6); curtain(-2.1,-1.16,.90,0,3.6,gather=.5); curtain(2.1,1.16,.90,0,3.6,gather=.5)
def person(k,x,yh):
    sl.Lie.START=yh-1.70; sl.Lie.HWK=.86; p=getattr(sl17,k)(x,yh,Z+.062,HS); sl.Lie.HWK=1.; tb.pillow(x,yh+.05,Z+.132,.50,.34,.125,'#f4f7fb','#9fc0d8',p.M,HS); return p
def ring(x,z,r=.215): # 救生圈：紅白相間、繞一圈繩子
    wh=bl.mat('ringw',H('#fbf8f0'),rough=.45,coat=.3); rd=bl.mat('ringr',H('#e2482f'),rough=.45,coat=.3); rp=bl.mat('rope',H('#e0cfa0'),rough=.9)
    for i in range(8):
        a=[i*45+j*9 for j in range(6)]; curve([(x+r*math.cos(math.radians(q)),WY-.13,z+r*math.sin(math.radians(q))) for q in a],.062,rd if i%2 else wh,'wall',poly=True)
    curve([(x+(r+.075+.018*math.cos(math.radians(q*4)))*math.cos(math.radians(q)),WY-.15,z+(r+.075+.018*math.cos(math.radians(q*4)))*math.sin(math.radians(q))) for q in range(0,360,6)],.010,rp,'wall',cyc=True)
def vest(x,z,i): # 救生衣掛在鉤子上
    s=S('#ff7a1f'); s.box((0,0,0),(.150,.055,.185),.045,k=0); s.box((0,0,.20),(.060,.09,.10),.03,op='sub',k=.03,ck=-1); [s.box((q*.082,-.030,.0),(.060,.045,.165),.030,k=.01,col='#ff8f3a',ck=.01) for q in(-1,1)]; [s.box((0,-.062,zz),(.155,.014,.014),.006,k=.0,col='#2a2d38',ck=.003) for zz in(.05,-.07)]; [s.box((q*.082,-.072,.105),(.045,.008,.018),.004,k=.0,col='#f4f6f8',ck=.002) for q in(-1,1)]
    sdf(s,(-.24,-.14,-.26),(.24,.10,.28),.010,5200,bl.mat('vest',vcol=True,rough=.7,bump=(120,.12,2)),(x,WY-.15,z),(0,(i%3-1)*4,0),1.,'wall')
def build(ppl=True):
    fl=wood('deck','#5a6f7a','#8fa4ab',(2,10,2),.45,.14); pl=wood('plat','#7a5230','#b98a58',(9,1.6,2),.50,.16); wt=bl.mat('hull',H('#dfe8ea'),rough=.5,coat=.15,bump=(30,.05,2)); bu=bl.mat('hull2',H('#2f6f8f'),rough=.5,coat=.15,bump=(30,.05,2)); br=bl.mat('brass',H('#d2a24a'),rough=.28,metal=1.); dk=bl.mat('dk17',H('#22384a'),rough=.6); rp=bl.mat('rope2',H('#e0cfa0'),rough=.9,bump=(160,.4,2))
    for i in range(-16,17): box((i*.20,-2.,-.03),(.194,9.,.06),fl,.006,'set')
    # 一整張木頭通鋪，前緣包銅條
    box((0,-.52,Z/2-.02),(3.9,2.16,Z-.04),pl,.02,'set'); box((0,-1.605,Z-.015),(3.9,.030,.030),br,.008,'set'); box((0,-1.60,Z/2-.02),(3.86,.02,Z-.12),dk,.006,'set')
    mats=('#3f86a8','#4a93b4','#3f86a8','#4a93b4')
    for i,(k,(x,yh)) in enumerate(POS.items()): box((x,yh-.54,Z+.030),(.545,1.90,.062),weave('mat%d'%i,mats[i],'#8fc4d8',70,.85,.35,.3),.028,'set',seg=4)
    # 艙壁：下半藍、上半白，鉚釘
    box((0,WY,.42),(7,.08,.84),bu,0,'wall'); box((0,WY-.01,.86),(7,.10,.050),br,.010,'wall'); box((0,WY+.02,2.5),(7,.06,3.3),wt,0,'wall')
    for x in np.arange(-2.4,2.5,.16): ball((x,WY-.045,.76),.013,br,'wall',(1,.6,1),seg=10)
    for x in(-1.9,-.62,.62,1.9): box((x,WY-.03,2.4),(.055,.05,3.1),wt,.012,'wall')
    # 三扇圓窗：海平面、月亮、浪花
    def sea(x,z,r,g,i):
        c='win'+g; sk=bl.mat('sk%s'%g,(0,0,0),emit=H('#1f3674' if g=='N' else '#ffc98a'),est=1.1); wa=bl.mat('wa%s'%g,(0,0,0),emit=H('#0e2350' if g=='N' else '#3f8fb0'),est=1.); fo=bl.mat('fo%s'%g,(0,0,0),emit=H('#9fc4f0' if g=='N' else '#fff4dc'),est=1.)
        cyl((x,WY-.035,z),(x,WY-.040,z),r,sk,col=c,seg=56); s=.10*r; pts=[(x-r*.985+2*r*.985*j/30,) for j in range(31)]
        # 海面：圓的下半，用一片一片疊出浪
        for q,(dz,cc) in enumerate(((.02,wa),)):
            V=[];F=[]
            for j in range(41):
                u=-1+2*j/40; xx=u*r*.985; zb=-math.sqrt(max(0,1-u*u))*r*.985; zt=min(math.sqrt(max(0,1-u*u))*r*.985,-.06*r+.085*r*math.sin(u*5.2+i*1.9)+.03*r*math.sin(u*13+i)); V+=[(x+xx,WY-.046,z+zb),(x+xx,WY-.046,z+max(zb,zt))]
                if j: F.append((2*j-2,2*j,2*j+1,2*j-1))
            put(bl.mesh('sea',V,F,mat=cc),c)
            curve([(V[2*j+1][0],WY-.050,V[2*j+1][2]) for j in range(3,38)],.008,fo,c,poly=True)
        for a,b,l in((-.35,-.42,.30),(.20,-.62,.36),(.38,-.30,.18)): curve([(x+a*r,WY-.050,z+b*r),(x+a*r+l*r*.5,WY-.050,z+b*r+.03*r),(x+a*r+l*r,WY-.050,z+b*r)],.0055,fo,c)
        if g=='N' and i==1: cyl((x+.25*r,WY-.042,z+.46*r),(x+.25*r,WY-.044,z+.46*r),.19*r,bl.mat('mn17',(0,0,0),emit=H('#fff2cf'),est=3.),col=c,seg=30)
        if g=='N': [ball((x+a*r,WY-.043,z+b*r),.007,bl.mat('mn17',(0,0,0),emit=H('#fff2cf'),est=3.),c,(1,.3,1),seg=8) for a,b in((-.5,.5),(-.15,.72),(.55,.30),(-.62,.18))]
    for i,x in enumerate((-1.25,0,1.25)):
        z=1.92; r=.335; tor((x,WY-.055,z),r+.030,.045,br,(90,0,0),'wall'); [cyl((x+(r+.030)*math.cos(a),WY-.095,z+(r+.030)*math.sin(a)),(x+(r+.030)*math.cos(a),WY-.110,z+(r+.030)*math.sin(a)),.016,br,col='wall',seg=10) for a in np.arange(8)*math.pi/4+.39]
        for g in 'NM': sea(x,z,r,g,i)
    ring(-.62,2.02); ring(.62,2.02)
    hk=bl.mat('hook',H('#c8ccd0'),rough=.3,metal=1.); cyl((-2.4,WY-.09,1.42),(2.4,WY-.09,1.42),.014,hk,col='wall'); [vest(x,1.19,i) for i,x in enumerate((-1.62,-1.24,-.20,.20,1.24,1.62))]
    wb=bl.mat('bd17',H('#fffaf0'),rough=.6); nv=bl.mat('nv17',H('#1f3f6a'),rough=.6); rd=bl.mat('rd17',H('#d8402f'),rough=.6)
    for sx,t1,t2 in((-.72,'離島線','夜間航班'),(.72,'暈船請用','下面有袋子')): box((sx,WY-.075,1.215),(.46,.030,.30),nv,.014,'wall'); box((sx,WY-.094,1.215),(.43,.010,.27),wb,.006,'wall'); text(t1,(sx,WY-.102,1.265),.092,nv,font=FT,ext=.001,col='wall'); text(t2,(sx,WY-.102,1.155),.058,rd,font=FT,ext=.001,col='wall')
    # 床頭櫃板：嘔吐袋一疊、塑膠杯、釣魚冰桶
    sh=wood('sh17','#8a5a34','#c69560',(10,2,2),.5,.15); box((0,WY-.19,.60),(3.9,.30,.045),sh,.012,'wall'); bag=bl.mat('bag17',H('#f6efe0'),rough=.9); lb=bl.mat('lb17',H('#3f9fc0'),rough=.7)
    for x,a in((.50,6),(.62,-5),(.74,9)): box((x,WY-.22,.700),(.095,.050,.155),bag,.012,'wall',(0,0,a)); box((x,WY-.248,.705),(.060,.004,.050),lb,.002,'wall',(0,0,a))
    cb=bl.mat('cb17',H('#e8483a'),rough=.4,coat=.3); cw=bl.mat('cw17',H('#f8f8f4'),rough=.4,coat=.3); box((-1.05,WY-.20,.730),(.34,.24,.20),cb,.03,'wall',seg=4); box((-1.05,WY-.20,.845),(.355,.25,.045),cw,.02,'wall',seg=4); cyl((-.16,WY-.20,.625),(-.16,WY-.20,.735),.036,cw,.045,col='wall',seg=24); cyl((.02,WY-.22,.625),(.02,WY-.22,.735),.036,lb,.045,col='wall',seg=24)
    # 前面：拖鞋、行李、繩子
    tb.slippers(-.86,-2.05,'#2f6fd0','#f4f6fa',rz=5); tb.slippers(-.28,-2.02,'#e8b83a','#fff6e0',rz=-6); tb.slippers(.28,-2.04,'#ff6f86','#fff0f2',rz=7); tb.slippers(.86,-2.03,'#3a3f4c','#d8dde4',rz=-4)
    for i in range(4): tor((.60,-2.72,.03+.045*i),.215-.012*(i%2),.026,rp,(0,0,0),'set')
    sc=bl.mat('sc17',H('#f0a63a'),rough=.4,coat=.3); box((-.62,-2.74,.17),(.42,.30,.30),sc,.045,'set',(0,0,12),seg=4); [box((-.62+dx,-2.74,.17),(.022,.315,.315),dk,.006,'set',(0,0,12)) for dx in(-.12,.12)]
    # 天花板的管線與小夜燈
    nl=bl.mat('nl17',(1,1,1),emit=H('#ffcf8a'),est=3.); cyl((-3,WY-.20,2.78),(3,WY-.20,2.78),.045,bu,col='wall'); [ (cyl((x,WY-.10,2.50),(x,WY-.18,2.50),.060,br,col='wall',seg=20),ball((x,WY-.215,2.50),.070,nl,'wall')) for x in(-.62,.62)]
    # 更上面：廣播喇叭、三角旗、時鐘、浮球網
    hn=bl.mat('hn17',H('#d8d2c0'),rough=.4,metal=.2); cyl((0,WY-.05,3.10),(0,WY-.16,3.06),.050,dk,col='wall'); cyl((0,WY-.16,3.06),(0,WY-.40,2.99),.060,hn,.165,col='wall',seg=40); tor((0,WY-.40,2.99),.165,.014,hn,(74,0,0),'wall'); cyl((0,WY-.20,3.05),(0,WY-.385,2.995),.045,dk,.120,col='wall',seg=30)
    cols=('#e8483a','#ffd24a','#2f8fc0','#fbf8f0','#3fae7a'); P=[(-2.2+.11*i,WY-.20,3.66-.20*math.sin(math.pi*((i%20)/20.))) for i in range(41)]; curve(P,.008,rp,'wall')
    for i in range(1,40,2):
        x,y,z=P[i]; m=bl.mat('fg%d'%(i//2%5),H(cols[i//2%5]),rough=.8); put(bl.mesh('flag',[(x-.085,y,z),(x+.085,y,z),(x,y-.02,z-.21)],[(0,1,2)],mat=m),'wall')
    for cx in(-.95,.95):
        cyl((cx,WY-.03,3.06),(cx,WY-.085,3.06),.165,br,col='wall',seg=44,bev=.01); cyl((cx,WY-.085,3.06),(cx,WY-.092,3.06),.140,wb,col='wall',seg=44)
        for a,l,w in(((-50,.07,.012),(20,.105,.008)) if cx<0 else ((200,.07,.012),(20,.105,.008))): t=math.radians(a); cyl((cx,WY-.097,3.06),(cx+math.sin(t)*l,WY-.097,3.06+math.cos(t)*l),w*.5,nv,col='wall',seg=8)
    for i,(x,z,c) in enumerate(((-1.55,3.05,'#3f9fc0'),(-1.75,3.20,'#e8b83a'),(1.55,3.06,'#e8583a'),(1.74,3.22,'#3fae7a'))): ball((x,WY-.16,z),.115,bl.mat('fb%d'%i,H(c),rough=.15,coat=.6),'wall')
    for x in np.arange(-2.4,2.5,.8): box((x,WY-.42,4.02),(.10,.90,.12),wt,.015,'wall')
    box((0,WY-.40,4.11),(7,.95,.06),wt,0,'wall')
    if ppl:
        for k,(x,yh) in POS.items(): person(k,x,yh)
        print('\n'.join(sl.LOG),flush=True)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('winN',real and g!='M'); vis('winM',g=='M'); vis('dream',not real); vis('sheep',False)
    E=lambda n,v: n in D.materials and D.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v)
    E('nl17',3. if g=='L' else 0); [E(n,v if g=='N' else .0) for n,v in(('skN',1.1),('waN',1.),('foN',1.),('mn17',3.))]
    if g=='N': bl.world((.12,.19,.38),.45); bl.area((-1.4,1.6,4.4),(0,-.6,.3),1.3,150,(.55,.72,1.)); bl.area((1.9,-3.2,4.6),(0,-.4,.3),1.8,90,(.50,.66,1.)); [bl.area((x,.62,1.92),(x,-1.2,.2),(.5,.5),7,(.6,.78,1.)) for x in(-1.25,0,1.25)]
    if g=='L': bl.world((.9,.6,.3),.03); [bl.area((x,.52,2.50),(x*.6,-1.1,.2),.22,62,(1.,.72,.38)) for x in(-.62,.62)]; bl.area((0,-2.6,4.8),(0,-.4,.3),1.2,70,(1.,.74,.42))
    if g=='M': bl.world((.75,.85,1.),.35); [bl.area((x,.66,1.92),(x*.8,-1.6,.2),(.6,.6),70,(1.,.82,.58)) for x in(-1.25,0,1.25)]; bl.area((-1.6,-2.8,5.),(0,-.3,.3),2.2,330,(1.,.93,.84))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': s3b.lights('D')
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); camera(); bl.render(f'/tmp/s17_{g}.png')
