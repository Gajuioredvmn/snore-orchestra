# 第四十一關 夜間動物園：四隻動物坐在欄杆前面，後面是睡著天鵝的湖，湖心小島有一個籠子
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from sculpt import rot; import toybody as tb, sleepers as sl, sl41, s3b, s25; from s25 import ball,tor
HS=.235; FT='Huninn-Regular.ttf'; BIG='DelaGothicOne-Regular.ttf'
CAM=dict(at=(0,0,1.72),el=15,dist=11.,fov=26.4); GROUPS=['N','L','D0','D1','M','F']
POS=dict(xiang=(-.845,-.52),hema=(-.285,-.48),shi=(.285,-.52),lan=(.845,-.50)); ISLE=(0,4.3)
OCC=[(-2.2,2.2,.27,.33,.16,.24),(-2.2,2.2,.27,.33,.39,.47)]+[(-1.9+.475*i-.045,-1.9+.475*i+.045,.25,.35,0,.64) for i in range(9)]+[(x-.07,x+.07,.25,.35,.60,.84) for x in(-1.19,-.24,.71)]
def NOSH(n): return 'guan' in n
def camera(c=None): return s3b.camera(c or CAM)
def dream(): hall(y0=.95,z0=.10,rows=14,n=8,w=3.6,dy=.45,dz=.40); curtain(-2.1,-1.16,.85,0,7.,gather=.5); curtain(2.1,1.16,.85,0,7.,gather=.5)
M_={}; GL={}
def m(n,c,**k):
    if n not in M_ or n not in bpy.data.materials: M_[n]=bl.mat(n,H(c) if c else (0,0,0),**k)
    return M_[n]
def glow(n,c,v):
    GL[n]=v; return bpy.data.materials[n] if n in bpy.data.materials else bl.mat(n,(0,0,0),emit=H(c),est=1.)
def leafball(c,r,n,mats,seed,col='wall',sq=(1,1,.85)): # 一團一團的樹葉
    q=np.random.default_rng(seed)
    for i in range(n): d=q.normal(size=3); d/=np.linalg.norm(d); p=np.array(c)+d*r*np.array(sq)*q.uniform(.55,1.); ball(tuple(p),r*q.uniform(.30,.46),mats[i%len(mats)],col,(1,1,.82),seg=12)
def tree(x,y,h,r,seed,mats,bk):
    curve([(x,y,-.1),(x+.05,y,h*.4),(x-.04,y,h*.75),(x,y,h)],.09+.02*r,bk,'wall'); [curve([(x,y,h*.62),(x+q*.25*r,y-.05,h*.82),(x+q*.48*r,y-.05,h*.98)],.05,bk,'wall') for q in(-1,1)]; leafball((x,y,h+.25*r),r,34,mats,seed)
def willow(x,y,h,seed): # 柳樹：垂下來的枝條
    bk=m('wbk','#5a4436',rough=.9); curve([(x,y,-.1),(x+.10*np.sign(-x),y,h*.5),(x+.02,y,h)],.12,bk,'wall'); q=np.random.default_rng(seed); g=[m('wl%d'%i,c,rough=.8) for i,c in enumerate(('#4f8f5a','#3f7a52','#6fae62'))]
    for i in range(46):
        a=q.uniform(0,6.28); r=q.uniform(.15,1.05); x1,y1=x+r*math.cos(a),y+r*.7*math.sin(a); L=q.uniform(.9,1.9)*(.5+.5*r); z1=h+.28-.30*r*r
        curve([(x,y,h-.1),(x+(x1-x)*.6,y+(y1-y)*.6,h+.35),(x1,y1,z1),(x1+q.uniform(-.05,.05),y1,z1-L*.5),(x1+q.uniform(-.09,.09),y1,z1-L)],q.uniform(.010,.018),g[i%3],'wall')
        for k in range(7): t=k/6; ball((x1+q.uniform(-.04,.04),y1+q.uniform(-.03,.03),z1-L*t),.040,g[(i+k)%3],'wall',(.6,.6,1.5),seg=6)
def swan(x,y,s,f,col='wall',z=0,mt=None): # 天鵝：脖子彎回去，頭埋在翅膀裡
    b=S('#fbfaf6'); b.ell((0,0,.13),(.30,.18,.14),k=0); b.ell((-.24,0,.19),(.14,.10,.08),(0,24,0),k=.06); [b.ell((-.03,q*.115,.19),(.24,.07,.12),(0,10,q*4),k=.03,col='#f1eee6',ck=.02) for q in(-1,1)]; [b.ell((-.12-.06*i,q*.12,.20+.008*i),(.13,.05,.05),(0,16,q*6),k=.02,col='#ffffff',ck=.02) for q in(-1,1) for i in range(3)]
    b.tube((.23,0,.15),(.43,0,.30),(.25,0,.385),.070,.060,.050,k=.05); b.tube((.25,0,.385),(.12,0,.44),(.0,-.03,.335),.050,.046,.050,k=.03); b.ell((-.02,-.035,.335),(.085,.062,.056),(0,-12,0),k=.03); b.ell((-.11,-.045,.315),(.055,.028,.022),(0,-10,0),k=.006,col='#ff9a3a',ck=.004); b.ell((-.065,-.06,.335),(.018,.022,.022),k=.004,col='#2a2430',ck=.003); [b.tube((-.055,-.092,.352),(-.035,-.098,.344),(-.015,-.094,.352),.006,k=.0,col='#2a2430',ck=.002)]
    o=sdf(b,(-.46,-.26,-.02),(.52,.26,.60),.014,6000,mt or bl.mat('swan',vcol=True,rough=.55,sheen=.3),(x,y,z),(0,0,0),s,col); o.scale=(s*f,s,s); return o
def build(ppl=True):
    gr=bl.mat('grass',H('#4f7a48'),rough=.95,bump=(90,.9,4)); sa=bl.mat('path',H('#c9b08a'),rough=.95,bump=(70,.5,4)); wd=wood('rail','#5f4230','#8f6a48',(2,10,10),.6,.2); wdx=wood('railx','#5f4230','#8f6a48',(10,2,10),.6,.2); st=bl.mat('stone41',H('#8f9298'),rough=.9,bump=(26,.5,4))
    box((0,-1.6,-.05),(9,3.9,.10),gr,0,'set')
    # 每一格：沙地、乾草、名牌
    for k,(x,y) in POS.items(): cyl((x,y+.02,-.02),(x,y+.02,.008),.30,sa,col='wall',seg=40); 
    q=np.random.default_rng(2); hy=[m('hay%d'%i,c,rough=.9) for i,c in enumerate(('#e0c070','#c9a452'))]
    for i in range(130): x=q.uniform(-1.3,1.3); y=q.uniform(-.95,-.15); a=q.uniform(0,3.14); l=q.uniform(.04,.09); cyl((x-l*math.cos(a),y-l*math.sin(a),.012),(x+l*math.cos(a),y+l*math.sin(a),.02),.005,hy[i%2],col='wall',seg=5)
    wb=m('wb41','#fff6e0',rough=.6); dk=m('dk41','#3a2a20',rough=.7)
    for (k,(x,y)),(a,b) in zip(POS.items(),(('象樣','草食　不准餵宵夜'),('大口','草食　請勿投硬幣'),('獅長','肉食　請排隊'),('等等','素食　請等等'))):
        yb=-1.52; box((x,yb+.02,.10),(.030,.03,.20),wd,.006,'wall'); box((x,yb,.235),(.47,.03,.215),dk,.016,'wall',(-16,0,0)); box((x,yb-.017,.239),(.445,.02,.19),wb,.010,'wall',(-16,0,0)); text(a,(x,yb-.0215,.277),.105,dk,(74,0,0),FT,.001,'wall'); text(b,(x,yb-.0415,.196),.047,m('rd41','#c8323a',rough=.6),(74,0,0),FT,.001,'wall')
    # 後面的木欄杆
    for x in np.arange(-1.9,2.0,.475): box((x,.30,.27),(.085,.085,.62),wd,.02,'wall'); ball((x,.30,.60),.055,wd,'wall',seg=12)
    for z in(.20,.43): box((0,.30,z),(4.4,.05,.075),wdx,.02,'wall')
    # 湖
    wa=bl.mat('lake',H('#1b4a66'),rough=.045,spec=.6,bump=(7,.10,3)); box((0,8.1,-.16),(16,15.0,.10),wa,0,'wall')
    for i in range(44): x=-2.9+5.8*i/43; ball((x,.66+.10*math.sin(i*1.9),-.06),.12+.05*math.sin(i*2.7),st,'wall',(1.2,.9,.7),seg=10)
    ree=[m('reed%d'%i,c,rough=.8) for i,c in enumerate(('#5f9a58','#477f4a'))]; ct=m('cat','#7a4a2a',rough=.9)
    for cx in(-1.35,1.30,-1.7,1.72):
        for i in range(10): x=cx+q.uniform(-.22,.22); y=.95+q.uniform(-.12,.2); h=q.uniform(.5,1.0); curve([(x,y,-.1),(x+.02,y,h*.5),(x+q.uniform(-.14,.14),y,h)],.010,ree[i%2],'wall'); i%3==0 and cyl((x,y,h*.80),(x,y,h*.98),.026,ct,.022,col='wall',seg=10)
    pad=m('pad','#3f8f5a',rough=.5); fl=m('lotus','#ffb3cc',rough=.6)
    for x,y,r in((-.95,1.9,.17),(-.62,1.55,.13),(.72,1.65,.15),(1.02,2.1,.19),(.40,1.45,.10),(-1.35,2.6,.18),(1.5,3.1,.2)): cyl((x,y,-.105),(x,y,-.095),r,pad,col='wall',seg=24); ((x>0) ^ (y>2)) and [ball((x+.045*math.cos(a),y+.045*math.sin(a),-.05),.045,fl,'wall',(.6,.6,1.3),seg=8) for a in np.arange(6)*1.047]
    for x,y,s,f in((-1.02,3.1,1.02,1),(1.10,3.5,1.0,-1),(-.72,5.9,.95,-1),(.95,6.4,.95,1),(-1.45,7.6,.9,1)): swan(x,y,s,f,z=-.12)
    # 湖心小島
    ix,iy=ISLE; cyl((ix,iy,-.2),(ix,iy,-.02),.95,st,.86,col='wall',seg=36); cyl((ix,iy,-.03),(ix,iy,.02),.86,gr,col='wall',seg=36); cyl((ix,iy-.12,.0),(ix,iy-.12,.05),.56,wd,col='wall',seg=36); box((ix,iy+.02,.16),(.30,.24,.28),wd,.02,'wall')
    cb=m('cbar','#9aa2ae',rough=.35,metal=.6); rr=.50; top=1.36; cy=iy-.12
    for i in range(12): a=math.radians(95+170*i/11); px,py=ix+rr*math.sin(a),cy-rr*math.cos(a); cyl((px,py,.03),(px,py,top),.0125,cb,col='wall',seg=6); curve([(px,py,top),(ix+rr*.72*math.sin(a),cy-rr*.72*math.cos(a),top+.26),(ix,cy,top+.40)],.0125,cb,'wall')
    box((ix-.72,iy-.50,.28),(.035,.03,.60),wd,.006,'wall'); box((ix-.72,iy-.525,.56),(.66,.03,.40),dk,.014,'wall'); box((ix-.72,iy-.543,.56),(.63,.02,.37),wb,.008,'wall'); text('管哲',(ix-.72,iy-.555,.635),.165,dk,font=FT,ext=.001,col='wall'); text('雜食　夜行性',(ix-.72,iy-.555,.46),.092,m('rd41','#c8323a',rough=.6),font=FT,ext=.001,col='wall')
    # 對岸：樹、摩天輪、山
    gs=[m('lf%d'%i,c,rough=.85) for i,c in enumerate(('#2f6a4a','#3f7f52','#28584a'))]; bk=m('bark41','#4a3a30',rough=.9); box((0,15.8,.0),(18,3.,.5),gr,.1,'wall')
    for i,(x,y,h,r) in enumerate(((-4.0,15.2,1.5,1.15),(-2.5,15.5,1.3,1.0),(2.5,15.2,1.4,1.05),(4.0,15.6,1.7,1.2),(-1.25,16.1,1.0,.8),(1.15,16.0,1.05,.85))): tree(x,y,h,r,i+20,gs,bk)
    willow(-1.72,3.9,3.3,3); willow(1.85,4.8,3.5,5)
    fx,fy,fz,R=1.05,17.,3.9,1.75; wf=m('wheel','#c9d4e6',rough=.4,metal=.4); tor((fx,fy,fz),R,.045,wf,(90,0,0),'wall',seg=48); tor((fx,fy,fz),R*.55,.03,wf,(90,0,0),'wall',seg=36); [cyl((fx+q*1.1,fy,.3),(fx,fy,fz),.06,wf,col='wall',seg=8) for q in(-1,1)]
    for i in range(12): a=i*math.pi/6+.2; px,pz=fx+R*math.cos(a),fz+R*math.sin(a); cyl((fx,fy,fz),(px,fy,pz),.018,wf,col='wall',seg=6); gm=glow('gond%d'%(i%4),('#ff8f6a','#ffd86a','#7fd6ff','#ff9fd0')[i%4],dict(N=.9,L=1.6,M=.1)); box((px,fy-.05,pz-.18),(.26,.2,.24),gm,.06,'wall')
    for g,c0 in(('nsky','#16265a'),('msky','#ffdcb4')): box((0,34,8),(44,.1,60),bl.mat('sky_'+g,(0,0,0),emit=H(c0),est=1.05 if g=='nsky' else 1.5),0,g)
    mo=bl.mat('moon41',(0,0,0),emit=H('#fff2cc'),est=3.6); cyl((-.50,33.5,-.7),(-.50,33.4,-.7),.98,mo,col='nsky',seg=56); [ball((q.uniform(-6,6),33.4,q.uniform(-3.5,24)),q.uniform(.025,.065),mo,'nsky',seg=6) for _ in range(110)]
    for nm,c,g in(('cl41','#33457f','nsky'),('cl41m','#fff8ee','msky')): cm=bl.mat(nm,(0,0,0),emit=H(c),est=1.); [ball((x+dx,33,z+dz),r_,cm,g,(1.6,.2,.5),seg=16) for x,z in((.6,-1.5),(-3.0,3.3),(2.6,6.6),(-1.5,10.5)) for dx,dz,r_ in((-.9,0,.5),(0,.14,.7),(.9,0,.5))]
    # 欄杆上的燈籠
    for x in(-1.19,-.24,.71): lg=glow('lan41','#ffcf7a',dict(N=1.1,L=5.,M=0)); ball((x,.30,.755),.080,lg,'wall',seg=16); cyl((x,.30,.62),(x,.30,.68),.05,dk,col='wall',seg=12); cyl((x,.30,.83),(x,.30,.85),.045,dk,col='wall',seg=12)
    if ppl:
        for k,(x,y) in POS.items(): getattr(sl41,k)(x,y,HS)
        sl41.guan(ix,iy,HS); print('\n'.join(sl.LOG),flush=True)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('nsky',real and g!='M'); vis('msky',g=='M'); vis('dream',not real); vis('sheep',False)
    E=lambda n,v: n in bpy.data.materials and bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v)
    for n,v in GL.items(): E(n,v.get(g,0))
    for n,v in(('sky_nsky',dict(N=1.05,L=.15)),('moon41',dict(N=3.6,L=.5)),('cl41',dict(N=1.,L=.14))): E(n,v.get(g,0))
    if g=='N': bl.world((.10,.17,.40),.45); bl.area((-3.,20,14),(0,3,.4),2.,4200,(.58,.72,1.)); bl.area((-1.8,-5,6.5),(0,-.4,.4),2.2,240,(.50,.64,1.))
    if g=='L': bl.world((.5,.4,.6),.02); [bl.area((x,.12,.80),(x,-.9,.25),.12,11,(1.,.74,.40)) for x in(-1.19,-.24,.71)]; bl.area((-.9,-3.0,4.4),(0,-.4,.4),.7,120,(1.,.78,.46)); bl.area((ISLE[0]+.3,ISLE[1]-1.4,2.6),(ISLE[0],ISLE[1],.5),.3,30,(1.,.76,.44))
    if g=='M': bl.world((.66,.78,1.),.75); bl.area((-4,20,13),(0,2,0),2.,6500,(1.,.80,.55)); bl.area((1.5,-6,7),(0,-.3,.4),3.,460,(1.,.95,.88))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': s25.lights_d()
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(484*res),int(780*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); camera(); bl.render(f'/tmp/s41_{g}.png')
