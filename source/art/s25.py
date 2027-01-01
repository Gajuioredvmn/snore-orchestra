# 第二十五關 巷口公寓：半夜的老公寓巷子，鐵窗、冷氣、晾衣竿、機車；巷子底轉進來一台垃圾車
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from sculpt import rot; import toybody as tb, sleepers as sl, sl25, s3b
HS=.235; WX=1.40; Y0=.55; Y1=13.5; FT='Huninn-Regular.ttf'; BIG='DelaGothicOne-Regular.ttf'; NT='NotoSerifTC[wght].ttf'
CAM=dict(at=(0,0,2.22),el=7,dist=11.,fov=26.4); GROUPS=['N','L','D0','D1','M','F']; STOP=3.3
POS=dict(dai=(-.800,-.10),lin=(-.262,-.06),dab=(.272,-.12),xib=(.800,-.06))
OCC=[(-3.2,-WX,Y0,Y1,0,11),(WX,3.2,Y0,Y1,0,11)]
def NOSH(n): return False
def camera(c=None): return s3b.camera(c or CAM)
def dream(): hall(y0=1.15,z0=.10,rows=15,n=8,w=3.6,dy=.42,dz=.40); curtain(-2.1,-1.16,1.0,0,7.0,gather=.5); curtain(2.1,1.16,1.0,0,7.0,gather=.5)
def person(k): x,y=POS[k]; return getattr(sl25,k)(x,y,HS)
M_={}
_B={}
def ball(c,r,mt,col=None,sc=(1,1,1),seg=10): # 直接建網格，比 bpy.ops 快很多
    n=max(6,seg); a=np.linspace(0,2*math.pi,n,endpoint=False); k=max(3,n//2); V_=[(0,0,1)]+[(math.sin(math.pi*i/k)*math.cos(t),math.sin(math.pi*i/k)*math.sin(t),math.cos(math.pi*i/k)) for i in range(1,k) for t in a]+[(0,0,-1)]; e=len(V_)-1
    F=[(0,1+j,1+(j+1)%n) for j in range(n)]+[(1+(i-1)*n+j,1+i*n+j,1+i*n+(j+1)%n,1+(i-1)*n+(j+1)%n) for i in range(1,k-1) for j in range(n)]+[(1+(k-2)*n+j,e,1+(k-2)*n+(j+1)%n) for j in range(n)]
    return put(bl.mesh('ball',[(c[0]+x*r*sc[0],c[1]+y*r*sc[1],c[2]+z*r*sc[2]) for x,y,z in V_],F,mat=mt),col)
def tor(c,R_,r,mt,rot_=(0,0,0),col=None,seg=18):
    Q=rot(*rot_); return curve([tuple(np.array(c)+Q@np.array((R_*math.cos(t),R_*math.sin(t),0))) for t in np.linspace(0,2*math.pi,seg,endpoint=False)],r,mt,col,cyc=True,poly=True)
def m(n,c,**k):
    if n not in M_ or n not in bpy.data.materials: M_[n]=bl.mat(n,H(c) if c else (0,0,0),**k)
    return M_[n]
def glow(n,c,v): GL[n]=v; return bl.mat(n,(0,0,0),emit=H(c),est=1.)
GL={}
def W(q,d,y,z): return (q*(WX-d),y,z) # 牆面座標：q 左右、d 往巷子裡突出多少
def window(q,y,z,lit,i,cage=True,w=.95,h=.80): # 鋁窗＋鐵窗
    fr=m('alu','#b9c2c8',rough=.35,metal=.6); gl=glow('wl%d'%(i%3),('#ffcf86','#ffe6b0','#9fd8ff')[i%3],dict(N=.55,L=1.5,M=.0)) if lit and 'wl%d'%(i%3) not in bpy.data.materials else (bpy.data.materials['wl%d'%(i%3)] if lit else m('wdk','#26364a',rough=.12,coat=.5))
    box(W(q,.012,y,z),(.03,w,h),gl,0,'wall'); [box(W(q,.03,y+a*w/2,z),(.05,.035,h+.05),fr,.005,'wall') for a in(-1,0,1)]; [box(W(q,.03,y,z+a*h/2),(.05,w,.035),fr,.005,'wall') for a in(-1,1)]
    if lit and i%2: cu=m('cur%d'%(i%4),('#e88f9f','#8fb8d8','#f0d490','#a9cf9a')[i%4],rough=.9); box(W(q,.022,y-w*.27,z),(.02,w*.36,h*.95),cu,.004,'wall')
    if cage:
        ir=m('iron%d'%(i%3),('#e9ece8','#7fa89a','#c8b48a')[i%3],rough=.45,metal=.3); D_=.24
        for a in np.linspace(-.5,.5,8): cyl(W(q,D_,y+a*(w+.14),z-h*.56),W(q,D_,y+a*(w+.14),z+h*.52),.0085,ir,col='wall',seg=6)
        for zz in(-h*.56,-.05,h*.30,h*.52):
            cyl(W(q,D_,y-(w+.14)/2,z+zz),W(q,D_,y+(w+.14)/2,z+zz),.0095,ir,col='wall',seg=6); [cyl(W(q,.0,y+a*(w+.14)/2,z+zz),W(q,D_,y+a*(w+.14)/2,z+zz),.0095,ir,col='wall',seg=6) for a in(-1,1)]
        for a in(-.33,0,.33): tor(W(q,D_,y+a*w,z+h*.12),.085,.008,ir,(0,90,0),'wall',seg=18)
        box(W(q,D_/2,y,z-h*.57),(D_,w+.14,.02),ir,.004,'wall'); box(W(q,D_/2+.05,y,z+h*.60),(D_+.16,w+.26,.018),m('awn%d'%(i%2),('#4f9f8a','#5f8fc0')[i%2],rough=.5),.004,'wall',(0,q*12,0))
def plant(q,d,y,z,k): # 鐵窗裡的盆栽
    p=m('pot%d'%(k%3),('#c8643c','#e8e4d8','#3f7f9a')[k%3],rough=.6); cyl(W(q,d,y,z),W(q,d,y,z+.10),.045,p,.060,col='wall',seg=14); r=np.random.default_rng(k); g=m('leaf%d'%(k%3),('#3f8f4a','#5fae4f','#2f7a5a')[k%3],rough=.7)
    for i in range(9): a=r.uniform(0,6.28); u=r.uniform(.02,.075); x,yy,zz=W(q,d,y,z+.12+r.uniform(0,.13)); ball((x+u*math.cos(a),yy+u*math.sin(a),zz),.038,g,'wall',(1,.8,.7),seg=8)
def acbox(q,y,z): # 窗型冷氣、滴水管
    w=m('acw','#e6e2d6',rough=.5); g=m('acg','#8f9698',rough=.6); box(W(q,.15,y,z),(.30,.50,.33),w,.02,'wall'); [box(W(q,.302,y,z-.11+.045*i),(.006,.44,.014),g,0,'wall') for i in range(6)]; [cyl(W(q,.0,y+a*.2,z-.34),W(q,.28,y+a*.2,z-.18),.012,g,col='wall',seg=6) for a in(-1,1)]
def laundry(q,y,z,seed): # 曬衣竿：睡衣、內褲、毛巾
    r=np.random.default_rng(seed); cyl(W(q,.36,y-.75,z),W(q,.36,y+.75,z),.013,m('pole','#c9ced2',rough=.3,metal=.7),col='wall',seg=8); [cyl(W(q,0,y+a*.7,z-.05),W(q,.38,y+a*.7,z),.011,m('pole','#c9ced2',rough=.3,metal=.7),col='wall',seg=6) for a in(-1,1)]
    C=('#ff8fa8','#7fc4f0','#ffe08a','#f8f6ee','#9fd8a8'); yy=y-.58
    while yy<y+.5:
        c=C[int(r.integers(5))]; t=int(r.integers(3)); mt=m('cl'+c[1:],c,rough=.9,sheen=.3); w=(.26,.18,.22)[t]; h=(.34,.17,.44)[t]; s=S(c)
        s.box((0,0,-h/2),(w/2,.014,h/2),.012,k=0)
        if t==0: [s.box((a*w*.62,0,-.085),(.060,.013,.060),.012,(0,a*-28,0),k=.01) for a in(-1,1)]; s.ell((0,0,.0),(.055,.05,.045),op='sub',k=.01,ck=-1)
        if t==1: s.ell((0,0,-h-.02),(.045,.05,.085),op='sub',k=.01,ck=-1)
        o=sdf(s,(-.24,-.04,-h-.04),(.24,.04,.05),.012,900,mt,W(q,.36,yy+w/2,z),(r.uniform(-5,5),0,90),1.,'wall'); yy+=w+.10
def scooter(x,y,rz,c,i): # 機車：後照鏡、坐墊、牌照
    s=S(c); s.ell((0,.30,.30),(.115,.20,.13),k=0); s.box((0,0,.20),(.095,.22,.035),.03,k=.05); s.box((0,-.27,.38),(.10,.05,.18),.04,(-14,0,0),k=.05); s.ell((0,-.31,.56),(.10,.075,.065),k=.03); s.box((0,.24,.455),(.090,.235,.035),.03,(-3,0,0),k=.01,col='#26242c',ck=.006)
    s.ell((0,-.385,.555),(.055,.03,.045),k=.003,col='#fff6d8',ck=.004); [s.cap((q*.06,-.27,.60),(q*.19,-.23,.64),.014,k=.01,col='#26242c',ck=.004) for q in(-1,1)]; [s.ell((q*.175,-.29,.755),(.050,.014,.038),k=.003,col='#3a3f4c',ck=.004) for q in(-1,1)]; [s.cap((q*.15,-.25,.64),(q*.175,-.285,.73),.008,k=.004,col='#26242c',ck=.004) for q in(-1,1)]
    s.ell((0,.49,.36),(.06,.02,.03),k=.004,col='#ff3b2f',ck=.004); s.box((0,.50,.25),(.065,.008,.045),.006,(14,0,0),k=.0,col='#fbfbf6',ck=.002)
    for yy in(-.36,.36): s.tor((0,yy,.115),.085,.085,.036,1,(0,90,0),k=.002,col='#1c1b22',ck=.003); s.ell((0,yy,.115),(.028,.06,.06),k=.0,col='#b9bec6',ck=.003)
    s.cap((0,-.36,.115),(0,-.29,.40),.030,k=.01,col='#3a3a44',ck=.004)
    return sdf(s,(-.24,-.52,0),(.24,.56,.84),.0125,9000,bl.mat('sco%d'%i,vcol=True,rough=.28,coat=.5),(x,y,0),(0,0,rz),.82,'wall')
def build(ppl=True):
    asp=bl.mat('asph',H('#565b66'),rough=.42,coat=.25,bump=(160,.35,3)); ln=m('line','#f4f2e6',rough=.7); rl=m('redl','#c83a34',rough=.7); cc=m('conc','#a9a69c',rough=.85,bump=(40,.2,3)); dk=m('dk25','#2a2d36',rough=.6)
    box((0,6,-.05),(9,26,.10),asp,0,'set'); 
    for q in(-1,1): box((q*(WX-.07),7,.0),(.10,13.1,.012),cc,.004,'wall'); box((q*(WX-.19),7,.002),(.045,13.1,.010),rl,0,'wall')
    # 人孔蓋、地上的字
    cyl((.52,1.75,-.01),(.52,1.75,.008),.24,m('mh','#4a4d55',rough=.5,metal=.6),col='set',seg=40); [tor((.52,1.75,.008),r,.008,dk,(0,0,0),'set') for r in(.21,.14,.07)]
    box((0,-.56,.001),(1.9,.05,.004),ln,0,'wall'); 
    tl=[bl.mat('tile%d'%i,H(c),rough=.45,coat=.2,bump=(24,.5,2)) for i,c in enumerate(('#c8b49a','#9fb0a8','#b98f7a','#c9c4b2'))]; i=0
    for q in(-1,1):
        L=((Y0,5.0),(5.0,9.2),(9.2,Y1)); 
        for j,(a,b) in enumerate(L):
            t=tl[(j*2+(q>0))%4]; box((q*(WX+.9),(a+b)/2,5.5),(1.8,b-a-.02,11),t,0,'wall'); box((q*(WX-.01),a+.03,5.5),(.06,.09,11),cc,.01,'wall')
            for f in range(7):
                z0=1.75+1.45*f; box((q*(WX-.02),(a+b)/2,z0-.20),(.09,b-a-.04,.07),cc,.012,'wall')
                if z0>9: continue
                n=2 if b-a>4.3 else 2
                for w_ in range(n):
                    y=a+(b-a)*(w_+.5)/n; i+=1; lit=(i*7+f*3+j)%5 in(0,3); window(q,y,z0+.45,lit,i,cage=(i*5+f)%4!=0)
                    if (i*5+f)%4==0: 
                        if f%2==0: laundry(q,y,z0+.98,i)
                        else: acbox(q,y-.05,z0-.0+.02) if False else plant(q,.10,y,z0+.06,i)
                    else: [plant(q,.13,y-.28+.28*k,z0+.01,i+k) for k in range(3) if (i+k)%3]
                    if (i+f)%3==1: acbox(q,y+(b-a)/n*.44,z0+.34)
            # 一樓：紅鐵門、鐵捲門
            gy=a+(b-a)*.28; sy=a+(b-a)*.70; rd=m('gate%d'%(j%2),('#b8323a','#2f7f6a')[j%2],rough=.4,coat=.3); box(W(q,.0,gy,.62),(.07,.72,1.24),rd,.01,'wall'); box(W(q,.0,gy,1.29),(.12,.86,.09),cc,.01,'wall')
            [box(W(q,.045,gy+k*.17,.80),(.02,.11,.60),m('gateb%d'%(j%2),('#8f2029','#1f5f50')[j%2],rough=.4),.01,'wall') for k in(-1,1)]; [box(W(q,.045,gy+k*.17,.27),(.02,.24,.26),m('gateb%d'%(j%2),('#8f2029','#1f5f50')[j%2],rough=.4),.01,'wall') for k in(-1,1)]; ball(W(q,.07,gy+.06,.62),.028,m('brs','#d9b04a',rough=.25,metal=1.),'wall')
            sh=m('shut%d'%(j%2),('#aab4bc','#c9c2a8')[j%2],rough=.4,metal=.5); [box(W(q,.0,sy,.05+.085*k),(.05+.012*(k%2),1.45,.080),sh,.01,'wall') for k in range(16)]; box(W(q,.03,sy,1.46),(.16,1.6,.16),sh,.02,'wall')
            bx=m('mbox','#3f8f5a',rough=.4); [box(W(q,.05,gy+.52,.72+.15*k),(.08,.20,.13),bx if k%2 else rd,.008,'wall') for k in range(3)]
            nm=m('plate','#2f6fc0',rough=.4); box(W(q,.04,gy+.52,1.24),(.02,.22,.12),nm,.004,'wall')
            cyl(W(q,.04,b-.12,0),W(q,.04,b-.12,11),.035,m('pvc','#cfcabb',rough=.5),col='wall',seg=10)
    # 對街：巷子底的房子、招牌、水塔
    bk=bl.mat('back25',H('#8f8a9a'),rough=.7,bump=(20,.3,2)); box((0,17.5,1.8),(8,1.4,3.6),bk,0,'wall'); box((0,16.78,2.55),(2.5,.10,.52),m('sgb','#f6f0dc',rough=.5),.02,'wall'); text('晨起里一巷',(0,16.70,2.56),.40,m('sgt','#c8323a',rough=.5),font=FT,ext=.002,col='wall')
    for x in(-.75,.75): bw=glow('bwin','#ffdc9a',dict(N=.5,L=1.2,M=0)) if 'bwin' not in bpy.data.materials else bpy.data.materials['bwin']; box((x,16.78,1.55),(.75,.04,.75),bw,.01,'wall'); [box((x+a*.375,16.74,1.55),(.04,.05,.82),m('alu','#b9c2c8'),.004,'wall') for a in(-1,0,1)]
    box((0,16.80,.65),(.8,.05,1.3),m('gate0','#b8323a'),.01,'wall'); tw=m('tank','#b9c6cc',rough=.25,metal=.8); [(cyl((x,17.3,3.75),(x,17.3,4.45),.34,tw,col='wall',seg=26,bev=.03),[cyl((x+a*.22,17.3,3.55),(x+a*.22,17.3,3.78),.03,dk,col='wall',seg=6) for a in(-1,1)]) for x in(-.85,.95)]
    # 天空
    for g,c0 in(('nsky','#1b2a5c'),('msky','#ffd9a8')):
        box((0,30,10),(30,.1,34),bl.mat('sky_'+g,(0,0,0),emit=H(c0),est=1.1 if g=='nsky' else 1.5),0,g)
    mo=bl.mat('moon25',(0,0,0),emit=H('#fff0c4'),est=3.4); cyl((-.05,29.5,7.0),(-.05,29.4,7.0),.62,mo,col='nsky',seg=50); r=np.random.default_rng(3); [ball((r.uniform(-3,3),29.45,r.uniform(5.2,20)),r.uniform(.02,.05),mo,'nsky',seg=6) for _ in range(50)]
    cd=bl.mat('cloud25',(0,0,0),emit=H('#3a4a86'),est=1.0); [ball((x+dx,29,z+dz),rr,cd,'nsky',(1.5,.2,.55),seg=16) for x,z in((-1.35,6.2),(1.5,10.3)) for dx,dz,rr in((-.7,0,.42),(0,.12,.58),(.7,0,.42))]
    cm=bl.mat('cloudm',(0,0,0),emit=H('#fff6ea'),est=1.5); [ball((x+dx,29,z+dz),rr,cm,'msky',(1.5,.2,.55),seg=16) for x,z in((-.9,6.4),(1.2,10.3)) for dx,dz,rr in((-.7,0,.42),(0,.12,.58),(.7,0,.42))]
    # 牆的正面：門牌、布告、尋貓
    for x,z,w,h,c,t,tc,sz in((-1.66,1.55,.42,.56,'#fff6d8','垃圾\n不落地','#c8323a',.13),(-1.66,2.35,.30,.16,'#2f6fc0','25','#ffffff',.12),(1.66,1.60,.40,.54,'#ffffff','尋枕頭\n白色　軟','#2a2d36',.085),(1.66,2.35,.30,.16,'#2f6fc0','27','#ffffff',.12)):
        box((x,Y0-.01,z),(w,.02,h),m('pb'+c[1:],c,rough=.6),.004,'wall'); text(t,(x,Y0-.024,z+(h*.13 if '\n' in t else -.0)),sz,m('pt'+tc[1:],tc,rough=.6),font=FT,ext=.001,col='wall',lh=1.15)
    # 電線桿、變壓器、路燈、電線
    pg=m('ppole','#9a968c',rough=.85); cyl((-1.22,4.55,0),(-1.22,4.55,10.5),.095,pg,.070,col='wall',seg=18); [box((-1.22,4.55,.35+.18*k),(.20,.20,.09),m('yl','#f2c230',rough=.5) if k%2 else dk,.03,'wall') for k in range(5)]
    for z in(5.6,6.9): box((-.90,4.50,z),(1.15,.07,.07),pg,.01,'wall'); [cyl((-1.3+.28*k,4.50,z+.03),(-1.3+.28*k,4.50,z+.14),.030,m('ins','#e8ece8',rough=.2),col='wall',seg=10) for k in range(5)]
    cyl((-.94,4.50,4.75),(-.94,4.50,5.35),.17,m('tran','#8fa0a4',rough=.4,metal=.4),col='wall',seg=22,bev=.03)
    curve([(-1.22,4.50,3.55),(-1.10,4.40,3.85),(-.80,4.30,3.92),(-.60,4.25,3.86)],.028,m('ppole2','#7f8a90',rough=.4,metal=.5),'wall'); box((-.52,4.22,3.83),(.34,.15,.07),m('ppole2','#7f8a90'),.03,'wall'); lb=glow('lamp25','#ffe0a0',dict(N=2.2,L=7.,M=0)); box((-.52,4.22,3.785),(.27,.11,.02),lb,.008,'wall')
    wr=m('wire','#16171d',rough=.7)
    for k,(x0,z0,x1,z1,sg) in enumerate(((-1.3,5.72,1.38,6.6,.35),(-1.02,5.72,1.38,5.9,.30),(-.74,7.02,1.38,7.6,.4),(-.46,7.02,1.38,8.6,.3),(-1.25,5.2,1.38,4.5,.25))): curve([(x0+(x1-x0)*t,4.5-1.2*t,z0+(z1-z0)*t-sg*4*t*(1-t)) for t in np.linspace(0,1,12)],.011,wr,'wall')
    for k in range(5): x=-1.3+.28*k; curve([(x,4.5+10*t,5.72+1.3*(k%2)-.5*4*t*(1-t)) for t in np.linspace(0,1,12)],.010,wr,'wall'); curve([(x,4.5-9*t,5.72+1.3*(k%2)-.45*4*t*(1-t)+.8*t) for t in np.linspace(0,1,12)],.010,wr,'wall')
    # 反光鏡、公告、機車、盆栽、拖鞋
    og=m('org','#f08a2a',rough=.4,coat=.3); cyl((1.22,3.1,0),(1.22,3.1,2.35),.030,og,col='wall',seg=12); cyl((1.20,3.02,2.42),(1.19,2.98,2.42),.235,og,col='wall',seg=36,bev=.01); cyl((1.19,2.985,2.42),(1.188,2.975,2.42),.200,m('mir','#cfe0ea',rough=.06,metal=1.),col='wall',seg=36)
    sg=m('sgw','#fffaf0',rough=.6); box(W(-1,.02,1.10,1.10),(.02,.62,.78),sg,.004,'wall')
    scooter(-1.13,2.35,7,'#4fb8a0',0); scooter(1.14,2.15,-6,'#f2f0e6',1); scooter(1.13,4.5,5,'#e8584a',2); scooter(-1.12,6.6,-5,'#5f8fe0',3); scooter(1.12,7.1,8,'#ffc83a',4)
    for k,(x,y) in enumerate(((-1.20,1.15),(-1.04,.96),(1.22,1.02),(1.06,.84),(1.24,.72))):
        p=m('pot%d'%(k%3),('#c8643c','#e8e4d8','#3f7f9a')[k%3],rough=.6); cyl((x,y,0),(x,y,.20),.085,p,.110,col='wall',seg=20); g=m('leaf%d'%(k%3),('#3f8f4a','#5fae4f','#2f7a5a')[k%3],rough=.7); r=np.random.default_rng(k+40)
        for i in range(16): a=r.uniform(0,6.28); u=r.uniform(.02,.13); ball((x+u*math.cos(a),y+u*math.sin(a),.24+r.uniform(0,.26)),.055,g,'wall',(1,.8,.7),seg=10)
    if ppl: [person(k) for k in POS]; print('\n'.join(sl.LOG),flush=True)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('nsky',real and g!='M'); vis('msky',g=='M'); vis('dream',not real); vis('sheep',False)
    for n,v in GL.items():
        if n in bpy.data.materials: bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v.get(g,0)
    for n,v in(('sky_nsky',dict(N=1.1,L=.16)),('moon25',dict(N=3.4,L=.5)),('cloud25',dict(N=1.,L=.14))): bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=v.get(g,0)
    if g=='N': bl.world((.10,.17,.38),.42); bl.area((.9,12,13),(0,1.5,.6),1.2,1500,(.55,.70,1.)); bl.area((-1.6,-5,6.5),(0,0,.6),2.2,190,(.48,.62,1.))
    if g=='L': bl.world((.5,.4,.6),.02); bl.area((-.52,4.2,3.74),(-.2,2.2,0),.28,150,(1.,.76,.42)); bl.area((-.9,-2.6,4.6),(0,0,.5),.7,125,(1.,.77,.45)); bl.area((1.0,10,4.2),(.2,9,0),.3,120,(1.,.74,.42))
    if g=='M': bl.world((.62,.76,1.),.75); bl.area((-2.5,18,15),(0,2,0),2.,5200,(1.,.80,.55)); bl.area((1.5,-6,7),(0,0,.6),3.,420,(1.,.95,.88))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': lights_d()
def lights_d():
    bl.world((.05,.02,.03),.5); bl.area((-2.3,-3.8,5.4),(0,.2,.6),.8,430,(1,.8,.5)); bl.area((2.3,-3.2,5.7),(0,0,.6),.8,300,(1,.68,.5)); bl.area((0,5.5,8.4),(0,2.4,2.4),1.8,620,(1,.55,.4)); bl.area((0,-3.5,5.5),(0,2.6,2.4),1.6,300,(1,.72,.45))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(484*res),int(780*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); camera(); bl.render(f'/tmp/s25_{g}.png')
