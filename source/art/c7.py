# 超商座位區，凌晨三點：從窗外看進去，莫眠跟敖葉並排坐在窗邊的長桌
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; import toybody as tb, sleepers as sl, sl2; from sculpt import rot as rt
T=.745; CAM=dict(at=(0,-.10,1.12),el=8,dist=5.0,fov=26.4); GROUPS=['N','L','M']; dream=None; WIN='none'; OCC=[(-2.4,2.4,-.52,.02,.0,T)]; FT='Huninn-Regular.ttf'
def camera(c=None):
    c=c or CAM; e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def goods(x0,x1,y,z,h,r,kind,col='wall'): # 一排商品：飯糰、飲料、餅乾
    V=[];F=[];C=[]; x=x0; P=('#e2483d','#ffc83a','#3f8fd0','#4fae5a','#f08ab0','#8a5fc0','#ff8a3c','#f4efe0','#2f6f6a')
    def bx(a,b,c,d,e,f,co):
        n=len(V); V.extend([(p,q,s) for p in(a,b) for q in(c,d) for s in(e,f)]); F.extend([tuple(n+i for i in t) for t in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]); C.extend([co]*8)
    while x<x1-.03:
        c=np.array(hexc(P[int(r.integers(0,len(P)))])); m=int(r.integers(2,5)); w=.052 if kind=='can' else .082 if kind=='bag' else .070; hh=h*(.86 if kind=='can' else r.uniform(.62,.9))
        for i in range(m):
            if x+w>x1: break
            bx(x+.003,x+w-.003,y-.10,y,z,z+hh,c); bx(x+.006,x+w-.006,y-.1012,y-.099,z+hh*.42,z+hh*.70,np.array(hexc('#fff8e8'))*.9); 
            if kind=='can': bx(x+.008,x+w-.008,y-.09,y-.01,z+hh,z+hh*1.05,np.array(hexc('#c8ccd4')))
            x+=w
        x+=.006
    o=bl.mesh('goods',V,F,np.array(C),smooth=False,mat=D.materials.get('gd') or bl.mat('gd',vcol=True,rough=.35,spec=.5)); return put(o,col)
WHO=None
def cup(x,y,mt): # 泡麵杯＋免洗筷
    s=[(.040,0),(.052,.105),(.055,.108),(.055,.112),(.030,.113),(0.0001,.113)]; n=36; V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),T+z) for r,z in s for i in range(n)]; F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(s)-1) for i in range(n)]; C=np.zeros((len(V),3)); 
    for i,v in enumerate(V): z=v[2]-T; C[i]=hexc('#e2483d' if z<.05 else '#ffe9c0' if z<.111 else '#f7f2e4')
    put(bl.mesh('cup',V,F,C,mat=mt),'set'); [cyl((x-.05+.012*q,y-.03,T+.118),(x+.085+.006*q,y+.03,T+.122),.0042,bl.mat('chop%d'%q,H('#d9b27a'),rough=.7),col='set',seg=8) for q in(0,1)]
def people():
    m=sl2.mo_b(-.30,.250,y=.135,seat=.44); a=sl2.ao_b(.30,.245); print('\n'.join(sl.LOG),flush=True)
def build(ppl=True):
    wh=bl.mat('wh7',H('#f1efe8'),rough=.35,coat=.3); gy=bl.mat('gy7',H('#c9cdd2'),rough=.4); dk=bl.mat('dk7',H('#2a2e38'),rough=.5); gn=bl.mat('gn7',H('#19a58c'),rough=.4); og=bl.mat('og7',H('#ff8a3c'),rough=.4); st=bl.mat('st7',H('#b8bec6'),rough=.25,metal=1.); tp=wood('tp7','#caa474','#e8caa0',(1.4,10,10),.35,.06)
    # 地磚、桌子
    [box((i*.6+(.0),j*.6-.2,-.012),(.594,.594,.024),wh if (i+j)%2 else gy,.002,'set',seg=1) for i in range(-6,7) for j in range(-6,9)]
    box((0,-.25,T-.020),(4.4,.54,.040),tp,.010,'set',seg=3); box((0,-.505,T-.075),(4.4,.020,.075),gn,.004,'set'); box((0,-.505,T-.128),(4.4,.022,.020),og,.004,'set'); [cyl((x,-.24,0),(x,-.24,T-.04),.032,st,col='set',seg=20) for x in(-1.5,0,1.5)]
    for x in(-.90,.0,.90,): cyl((x,-.95,0),(x,-.95,.50),.026,st,col='set',seg=16) if 0 else None
    # 後面：冷藏櫃（發光）、兩排貨架、櫃檯
    y=3.4; box((0,y+.35,1.6),(9,.10,3.4),wh,0,'wall'); fr=bl.mat('fr7',(.9,.97,1.),emit=(.80,.93,1.),est=1.); 
    for i in range(-3,4):
        x=i*.92; box((x,y+.22,1.16),(.84,.02,1.96),fr,0,'wall'); [box((x+q*.45,y-.02,1.16),(.055,.10,2.05),dk,.010,'wall') for q in(-1,1)]; r=np.random.default_rng(40+i)
        for j in range(5): z=.26+j*.38; box((x,y+.08,z-.012),(.84,.26,.016),st,.002,'wall'); goods(x-.40,x+.40,y+.06,z,.27,r,'can')
        box((x+.36,y-.075,1.10),(.018,.03,.40),st,.006,'wall')
    box((0,y-.04,2.32),(7,.20,.24),gn,.01,'wall'); box((0,y-.15,2.22),(7,.02,.04),og,.004,'wall'); text('24 小時　不用睡',(0,y-.155,2.335),.150,bl.mat('tx7',H('#ffffff'),rough=.5,emit=(1,1,1),est=.6),font='DelaGothicOne-Regular.ttf',col='wall')
    for q in(-1,1):
        for row,yy in enumerate((1.25,2.25)):
            x0,x1=(q*.50,q*2.4) if q>0 else (q*2.4,q*.50); mx=(x0+x1)/2; box((mx,yy+.02,.70),(x1-x0,.05,1.36),wh,.004,'wall'); r=np.random.default_rng(9+row+q)
            for j in range(4): z=.14+j*.34; box((mx,yy-.12,z-.012),(x1-x0,.26,.022),gy,.003,'wall'); box((mx,yy-.252,z-.006),(x1-x0,.006,.036),og if j%2 else gn,.002,'wall'); goods(x0+.03,x1-.03,yy-.03,z,.25,r,'bag' if (j+row)%2 else 'box')
            box((mx,yy-.02,1.40),(x1-x0,.10,.09),gn,.01,'wall')
    # 天花板燈
    lm=bl.mat('tube7',(1,1,1),emit=(.96,1.,.97),est=6.); box((0,1.6,2.98),(9,6,.05),wh,0,'wall'); [box((x,yy,2.945),(1.1,.16,.02),lm,.004,'wall') for x in(-1.6,0,1.6) for yy in(.7,1.9,3.0)]
    # 吊牌
    for x,t,c in((-.86,'茶葉蛋',og),(.88,'關東煮',gn)): box((x,1.0,2.36),(.62,.02,.24),c,.012,'wall'); text(t,(x,.985,2.355),.145,bl.mat('tg'+t,H('#fffaf0'),rough=.5),font=FT,col='wall'); [cyl((x+q*.24,1.0,2.48),(x+q*.24,1.0,2.95),.004,st,col='wall',seg=6) for q in(-1,1)]
    # 桌上：泡麵、茶葉蛋、發票
    cm=bl.mat('cupm',vcol=True,rough=.45); cup(-.44,-.40,cm); eg=S('#8a5a34'); eg.ell((0,0,.030),(.026,.026,.031),k=0); [eg.tube(tuple(np.array((math.cos(a),math.sin(a),0))*.026+np.array((0,0,.012))),tuple(np.array((math.cos(a+.7),math.sin(a+.7),0))*.030+np.array((0,0,.034))),tuple(np.array((math.cos(a+1.),math.sin(a+1.),0))*.018+np.array((0,0,.054))),.0016,op='paint',k=.9,ck=.002,col='#4a2c18') for a in np.arange(0,6.2,.9)]
    dish=bl.mat('dish',H('#f7f4ec'),rough=.3,coat=.4); cyl((.0,-.36,T),(.0,-.36,T+.010),.070,dish,col='set',seg=40,r2=.082); [sdf(eg,(-.04,-.04,-.01),(.04,.04,.07),.0035,2600,bl.mat('eggm%d'%i,vcol=True,rough=.35),(x,-.36+dy,T+.008),(90 if i else 0,0,40*i),1.,'set') for i,(x,dy) in enumerate(((-.026,.006),(.030,.02)))]
    box((.60,-.36,T+.001),(.062,.15,.0012),bl.mat('rc',H('#fbfaf4'),rough=.7),0,'set',(0,0,-12)); [box((.60+.0,-.36+(.045-.020*i),T+.0021),(.040,.004,.0006),bl.mat('rk%d'%i,H('#8a8f9a'),rough=.8),0,'set',(0,0,-12)) for i in range(5)]
    cn=bl.mat('can7',H('#7a3a22'),rough=.3,metal=.4); cyl((.50,-.24,T),(.50,-.24,T+.105),.031,cn,col='set',seg=28,bev=.003); cyl((.50,-.24,T+.103),(.50,-.24,T+.108),.026,st,col='set',seg=28); box((.50,-.2725,T+.055),(.030,.004,.044),bl.mat('cl7',H('#f6e7c4'),rough=.5),.001,'set')
    if ppl: (WHO or people)()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    E=lambda n,v: D.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v); E('tube7',8. if g=='L' else 0.); E('fr7',1.5 if g=='L' else .05); E('tx7',.6 if g=='L' else 0.)
    if g=='N': bl.world((.05,.08,.20),.5); bl.area((-1.8,-4.6,3.2),(0,-.1,1.),1.6,170,(.45,.62,1.)); bl.area((2.6,-3.0,2.4),(.2,0,1.1),.6,60,(1.,.72,.40))
    if g=='L': bl.world((.8,1.,.95),.06); bl.area((0,.3,2.9),(0,-.1,.9),(2.8,.5),70,(.95,1.,.96)); bl.area((0,1.8,2.9),(0,1.8,0),(3.6,2.2),110,(.95,1.,.97)); bl.area((0,-4.8,2.2),(0,0,1.05),2.6,70,(.96,1.,.97))
    if g=='M': bl.world((1.,.8,.6),.25); bl.area((-1.8,-4.6,3.2),(0,-.1,1.),2.,190,(1.,.80,.56)); bl.area((0,.3,2.9),(0,-.1,.9),(2.8,.5),30,(.95,1.,.96))
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c7_{g}.png')
