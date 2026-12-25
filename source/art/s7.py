# 安可二 電影院：從銀幕看回觀眾席；第一排四個人，後面一階一階往上的椅子，放映窗的光從後牆打過來
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import upright; from sculpt import rot as rt
import toybody as tb, sleepers as sl, sl3
HS=.235; XS=(-.81,-.27,.275,.80); SEAT=.435; FT='Huninn-Regular.ttf'
CAM=dict(at=(0,-.1,1.06),el=9,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']
def camera(c=None):
    c=c or CAM; e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=.75,z0=.78,rows=7,n=9,w=3.8); curtain(-2.0,-1.0,.62,0,3.9,gather=.62); curtain(2.0,1.0,.62,0,3.9,gather=.62)
WHO=None
def people():
    sl3.yu(XS[0],SEAT,HS); sl3.mi(XS[1],SEAT,HS); sl3.bian(XS[2],SEAT,HS); sl3.lei(XS[3],SEAT,HS*.97); sl3.blanket(XS[2],XS[3],SEAT,HS); print('\n'.join(sl.LOG),flush=True)
def seat(x,y,z,m,big=True,col='set'): # 一張戲院椅：靠背、頭枕、坐墊、側板
    fab,sh,wd=m; seg=4 if big else 2; b=.055 if big else .04
    box((x,y+.170,z+.800),(.505,.130,.780),fab,b,col,(-8,0,0),seg=seg); box((x,y+.205,z+1.105),(.465,.135,.200),fab,b,col,(-8,0,0),seg=seg); box((x,y-.170,z+.360),(.500,.600,.155),fab,b,col,seg=seg)
    if big: box((x,y-.440,z+.205),(.480,.050,.180),sh,.012,col); box((x,y+.255,z+.78),(.50,.045,.80),sh,.012,col,(-8,0,0))
def arm(x,y,z,m,cup=None): # 扶手＋杯架
    fab,sh,wd=m; box((x,y-.160,z+.305),(.040,.420,.500),sh,.012,'set'); box((x,y-.175,z+.578),(.062,.520,.046),wd,.020,'set',seg=4); tor((x,y-.400,z+.598),.043,.0065,D.materials['chr7'],col='set',seg=28)
    if cup: c,l=cup; cyl((x,y-.400,z+.560),(x,y-.400,z+.735),.036,c,r2=.046,col='set',seg=36); cyl((x,y-.400,z+.733),(x,y-.400,z+.748),.049,l,col='set',seg=36,bev=.004); cyl((x+.008,y-.400,z+.74),(x+.022,y-.424,z+.862),.0055,D.materials['strw7'],col='set',seg=10); box((x,y-.4425,z+.660),(.050,.003,.050),D.materials['lab7'],.001,'set',(-4,0,0))
def stars(n,seed,mt): # 地毯上的小星星
    r=np.random.default_rng(seed); V=[];F=[]; P=[]
    for _ in range(4000):
        x=r.uniform(-1.9,1.9); y=r.uniform(-5.3,-.52)
        if all((x-a)**2+(y-b)**2>.20**2 for a,b in P): P.append((x,y))
        if len(P)>=n: break
    for i,(x,y) in enumerate(P):
        R=(.036,.026,.018)[i%3]; a0=r.uniform(0,6.28); n0=len(V); V.append((x,y,.0022)); V+= [(x+math.cos(a0+j*math.pi/5)*(R if j%2==0 else R*.46),y+math.sin(a0+j*math.pi/5)*(R if j%2==0 else R*.46),.0022) for j in range(10)]; F+=[(n0,n0+1+j,n0+1+(j+1)%10) for j in range(10)]
    put(bl.mesh('star7',V,F,smooth=False,mat=mt),'set')
def popcorn(P,seed): # 撒在地上的爆米花
    q=np.random.default_rng(seed); mt=bl.mat('corn7',vcol=True,rough=.75,sss=.1,sssc=.01); K=[]
    for i in range(4): s=S('#fff3cf'); [s.ell((math.cos(a)*.6*(j<4),math.sin(a)*.6*(j<4),(0,.25,-.1,.2,.55)[j]),.62,k=0 if j==0 else .16,col=('#fff7dc','#ffefc0','#ffdf90','#fff7dc','#ffe9b0')[j],ck=.3) for j,a in enumerate(q.uniform(0,6.28)+np.arange(5)*1.57)]; o=sdf(s,(-1.4,-1.4,-.9),(1.4,1.4,1.3),.075,900,mt,sc=.020,col='_src7'); K.append(o)
    coll('_src7').hide_render=True
    for i,(x,y,z) in enumerate(P): dup(K[i%4],(x,y,z),(q.uniform(-60,60),q.uniform(-60,60),q.uniform(0,360)),.020*q.uniform(.85,1.2),'set')
def front():
    # 前面地上：翻倒的爆米花、告示牌、立體眼鏡、票根
    t=S('#fff6ea'); f=.285/.285; sl3.tub(t,sl3.V(0,0,0),1.,r=.135,h=.185,a3=(0,0,0),top=False); t.cap((0,0,-.115),(0,0,.30),.095,.118,op='sub',k=.004,ck=.004,col='#f0dcc0'); t.o.pop(0) if 0 else None; sdf(t,(-.2,-.2,-.35),(.2,.2,.24),.0075,9000,bl.mat('tub7',vcol=True,rough=.6),(-.60,-2.38,.140),(98,0,38),1.,'set')
    q=np.random.default_rng(8); P=[]
    for i in range(400):
        a=q.normal(-.98,.52); u=abs(q.normal(.0,.26))+.02; x=-.50+math.cos(a)*u*1.5; y=-2.52+math.sin(a)*u*1.1
        if all((x-p[0])**2+(y-p[1])**2>.034**2 for p in P) and abs(x)<1.02 and not((x+.65)**2+(y+2.32)**2<.20**2): P.append((x,y,.016))
        if len(P)>=58: break
    popcorn(P,3)
    sx,sy=.47,-3.02; brd=bl.mat('brd7',H('#1d1a26'),rough=.5); fr=bl.mat('gfr7',H('#d9a441'),rough=.3,metal=1.); box((sx,sy,.350),(.43,.030,.50),fr,.016,'set',(-9,0,-7)); box((sx-.002,sy-.0185,.351),(.385,.012,.455),brd,.008,'set',(-9,0,-7)); wt=bl.mat('wt7',H('#fff6e4'),rough=.6)
    R=rt(-9,0,-7); pt=lambda a,b,c: tuple(np.array((sx,sy,.350))+R@np.array((a,b,c))); eul=(90-9,0,-7); text('觀影中',pt(0,-.027,.165),.060,bl.mat('yl7',H('#ffcf5a'),rough=.6),eul,FT,.0012,'set'); text('請勿\n打呼',pt(0,-.027,-.035),.138,wt,eul,'DelaGothicOne-Regular.ttf',.0012,'set',lh=.92); box((sx+.03,sy+.10,.07),(.30,.24,.018),brd,.006,'set',(0,0,-7)); [cyl((sx+q*.13,sy+.06,.0),(sx+q*.13,sy+.03,.20),.012,fr,col='set',seg=12) for q in(-1,1)]
    g3=S('#f7f4ec'); g3.box((0,0,.012),(.085,.026,.0045),.004,k=0); [g3.box((q*.041,0,.014),(.030,.017,.006),.003,op='paint',k=1.,ck=.001,col='#e2363a' if q<0 else '#2f7fe0') for q in(-1,1)]; [g3.box((q*.083,.050,.010),(.0035,.052,.010),.002,(0,0,q*8),k=.002) for q in(-1,1)]; sdf(g3,(-.12,-.05,-.002),(.12,.12,.04),.0032,4000,bl.mat('g3m',vcol=True,rough=.5),(-.02,-3.02,.003),(0,0,24),1.35,'set')
    tk=bl.mat('tk7',H('#f3d9a4'),rough=.8); box((-.30,-3.36,.004),(.20,.085,.003),tk,.0,'set',(0,0,-19)); text('蘋果末日',(-.305,-3.36,.0062),.036,bl.mat('tki',H('#a03030'),rough=.8),(0,0,-19),'DelaGothicOne-Regular.ttf',.0003,'set')
def build(ppl=True,props=True):
    fab=weave('seat7','#0f4d57','#23909a',70,.85,.4,.6); fab2=weave('seat7b','#0c3a44','#1a6d78',70,.85,.4,.6); sh=bl.mat('shell7',H('#1c1a24'),rough=.45); wd=wood('arm7','#3a2018','#74432a',(10,2,10),.35,.08); st=bl.mat('chr7',H('#c4c8d0'),rough=.22,metal=1.); bl.mat('strw7',H('#ff5f7a'),rough=.4); bl.mat('lab7',H('#fff4e0'),rough=.6)
    red=bl.mat('cupr',H('#d9363c'),rough=.35,coat=.3); lid=bl.mat('lid7',H('#f4f2ee'),rough=.4); blu=bl.mat('cupb',H('#2f6fb8'),rough=.35,coat=.3); cpt=bl.mat('cpt7',H('#3b1c5e'),rough=.95,sheen=.06,spec=.1,bump=(170,.55,3)); wal=bl.mat('wal7',H('#3d2140'),rough=.9,sheen=.4,bump=(120,.3,3)); wal2=bl.mat('wal7b',H('#54305a'),rough=.9,sheen=.4,bump=(120,.3,3)); blk=bl.mat('blk7',H('#121018'),rough=.6)
    # 地毯、星星、階梯地燈
    box((0,-2.3,-.03),(7,7.2,.06),cpt,0,'set'); stars(62,5,bl.mat('gst7',H('#e6b04a'),rough=.8)); led=bl.mat('led7',(1,.75,.4),emit=(1.,.62,.26),est=3.); box((0,-.505,.012),(5.2,.018,.020),led,.004,'set'); box((0,-.485,.02),(5.2,.03,.04),blk,.004,'set')
    m=(fab,sh,wd); m2=(fab2,sh,wd)
    for x in(-1.35,)+XS+(1.34,): seat(x,0,0,m)
    for x,c in((-1.08,(red,lid)),(-.54,None),(.0,(blu,lid)),(1.07,(red,lid))): arm(x,0,0,m,c)
    # 後面幾排
    rows=((1.12,.24),(2.07,.57),(3.02,.95),(3.97,1.34),(4.92,1.75)); 
    for i,(y,z) in enumerate(rows):
        n=5+(i+1)//2; off=.27 if i%2==0 else 0.; box((0,y+.05,z/2-.02),(8,.95,z),sh,0,'wall'); box((0,y-.415,z-.006),(8,.014,.014),led,.003,'wall')
        for k in range(-n,n+1): x=k*.54+off; seat(x,y,z,m2 if (k+i)%5 else m,False,'wall') if abs(x)<3.4 else None
        for k in range(-n,n+1): x=(k+.5)*.54+off; box((x,y-.13,z+.565),(.055,.42,.045),wd,.012,'wall') if abs(x)<3.4 else None
    # 有人留在座位上的東西：外套、帽子、雨傘
    def on(i,k,fn): y,z=rows[i]; x=k*.54+(.27 if i%2==0 else 0.); fn(x,y,z)
    def coat(x,y,z):
        s=S('#c98a3c'); s.box((0,.02,.80),(.205,.075,.30),.07,(-8,0,0),k=0); s.cap((-.16,-.03,1.02),(-.27,-.12,.60),.062,.058,k=.05); s.cap((.16,-.03,1.02),(.27,-.12,.60),.062,.058,k=.05); s.cap((0,-.075,1.05),(0,-.095,.52),.006,op='groove',k=.02,ck=.01,col='#8a5a22'); [s.ell((.022,-.085-.008*j,.95-.13*j),.015,k=.0,col='#4a2c14',ck=.002) for j in range(4)]; sdf(s,(-.42,-.3,.38),(.42,.2,1.2),.014,5000,bl.mat('coat7',vcol=True,rough=.95,sheen=.5,bump=(80,.5,3)),(x,y,z),col='wall')
        h=S('#4a3326'); h.cyl((0,0,0),.235,.014,.010,k=0); h.ell((0,.075,0),(.140,.105,.155),k=.03); h.cyl((0,.036,0),.150,.020,.004,k=0,col='#c93a3a',ck=.002); sdf(h,(-.3,-.05,-.3),(.3,.24,.3),.010,4000,bl.mat('hat7',vcol=True,rough=.9,sheen=.4),(x,y+.13,z+1.225),(84,8,0),col='wall')
    on(2,-2,coat)
    def bear(x,y,z):
        b=S('#b0703c'); b.ell((0,0,.15),(.155,.135,.155),k=0); b.ell((0,-.02,.375),(.135,.120,.120),k=.03); [b.ell((q*.105,.0,.475),(.050,.035,.050),k=.02) for q in(-1,1)]; [b.ell((q*.105,-.130,.045),(.060,.090,.055),k=.03) for q in(-1,1)]; [b.cap((q*.12,-.03,.24),(q*.175,-.11,.14),.045,.045,k=.03) for q in(-1,1)]; b.ell((0,-.115,.345),(.060,.050,.045),k=.02,col='#f0d3a6',ck=.01); b.ell((0,-.165,.365),(.018,.012,.013),k=.003,col='#2a1810',ck=.002); b.ell((.050,-.118,.405),(.012,.010,.014),k=.002,mir=1,col='#1a1010',ck=.002); b.ell((0,-.10,.13),(.085,.055,.095),k=.02,col='#e0b27a',ck=.01); [b.ell((q*.045,-.125,.265),(.040,.022,.026),(0,0,q*14),k=.004,col='#e2486a',ck=.002) for q in(-1,1)]; sdf(b,(-.3,-.3,-.02),(.3,.2,.56),.010,6000,bl.mat('bear7',vcol=True,rough=.95,sheen=.6,bump=(70,.6,4)),(x,y-.13,z+.435),(0,0,-6),col='wall')
    on(1,1,bear)
    # 後牆、放映窗、出口燈、兩側壁燈
    Y=5.75; box((0,Y+.05,3.6),(9,.10,5.4),wal,0,'wall'); [box((i*.46,Y-.025,3.7),(.40,.05,1.9),wal2,.02,'wall') for i in range(-8,9) if abs(i*.46)>.42]; box((0,Y-.03,3.42),(.62,.07,.40),blk,.02,'wall'); pj=bl.mat('proj7',(1,1,1),emit=(.86,.94,1.),est=6.); box((-.10,Y-.068,3.43),(.20,.012,.15),pj,.004,'wall'); box((.18,Y-.068,3.43),(.12,.012,.09),bl.mat('pj2',H('#2a3a4a'),rough=.1),.004,'wall')
    ex=bl.mat('exit7',H('#0e8a4e'),rough=.4,emit=(.05,.8,.38),est=.9); ew=bl.mat('exw7',(1,1,1),emit=(.95,1.,.96),est=1.6); box((-1.22,Y-.07,3.36),(.62,.05,.22),ex,.015,'wall'); text('緊急出口',(-1.22,Y-.10,3.355),.118,ew,font=FT,ext=.002,col='wall')
    sg=bl.mat('scon7',(1,.8,.5),emit=(1.,.66,.32),est=2.4); [(box((x,Y-.09,3.28),(.11,.07,.30),sg,.03,'wall'),box((x,Y-.095,3.11),(.13,.09,.03),st,.01,'wall'),box((x,Y-.095,3.45),(.13,.09,.03),st,.01,'wall')) for x in(1.16,)]
    if props: front()
    if ppl: (WHO or people)()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('dream',not real); vis('sheep',False)
    E=lambda n,v: D.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v)
    E('led7',3. if g in 'N' else 0.); E('proj7',7. if g=='L' else 5. if g=='M' else 0.); E('exit7',.9 if g=='N' else 0.); E('exw7',1.6 if g=='N' else 0.); E('scon7',2.4 if g=='N' else 0.)
    if g=='N': bl.world((.10,.10,.26),.40); bl.area((-1.8,-4.2,4.2),(0,-.2,.9),2.0,120,(.55,.62,1.)); bl.area((1.16,5.3,3.5),(1.0,3.2,1.6),.3,40,(1.,.62,.30)); bl.area((0,-.62,.05),(0,-1.4,.0),(4.4,.03),5,(1.,.62,.26)); bl.area((2.4,-2.2,3.2),(.2,0,.9),1.2,46,(1.,.70,.44))
    if g=='L': bl.world((.6,.75,1.),.04); bl.area((0,-6.2,2.7),(0,.6,1.15),(3.6,1.7),430,(.80,.91,1.)); bl.area((-.10,5.5,3.42),(0,-3,2.4),.16,60,(.86,.94,1.))
    if g=='M': bl.world((1.,.7,.4),.04); bl.area((0,-6.2,2.5),(0,.6,1.10),(3.6,1.5),430,(1.,.66,.34)); bl.area((-.10,5.5,3.42),(0,-3,2.4),.16,60,(1.,.70,.42))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.4,-5.2,3.8),(0,.0,1.0),.7,420,(1,.8,.5)); bl.area((2.3,-4.6,4.1),(0,0,1.),.7,300,(1,.68,.5)); bl.area((0,3.2,4.4),(0,.1,1.2),1.5,260,(1,.55,.4)); bl.area((0,-5.2,.08),(0,-.2,.9),(3.4,.2),70,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s7_{g}.png')
