# 第九關 公司會議室：從投影幕看回去。四個人坐在椅子上，後面是長桌、老闆的大椅子、白板和夜景
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; import toybody as tb, sleepers as sl, sl9
NOSH=lambda n: n.endswith('_kai')
HS=.235; XS=(-.81,-.27,.275,.80); SEAT=.435; FT='Huninn-Regular.ttf'; BIG='DelaGothicOne-Regular.ttf'
CAM=dict(at=(0,-.1,1.06),el=9,dist=10.,fov=26.4); GROUPS=['N','L','D0','D1','M','F']; BX,BY,BZ=.0,2.55,.56
OCC=[(-1.85,1.85,.93,1.91,.0,.768)]+[(x-.15,x+.15,1.075,1.125,.76,.970) for x in(-1.08,-.54,.56,1.10)]+[(x-.2275,x+.2275,.13,.20,.40,1.10) for x in XS]+[(-1.595,-1.365,1.19,1.49,.76,.90)]
def camera(c=None):
    c=c or CAM; e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=3.35,z0=.62,rows=7,n=11,w=4.8); curtain(-2.6,-1.12,3.15,0,4.6,gather=.62); curtain(2.6,1.12,3.15,0,4.6,gather=.62)
def people():
    sl9.cheng(XS[0],SEAT,HS); sl9.jia(XS[1],SEAT,HS); sl9.gong(XS[2],SEAT,HS*.97); sl9.qian(XS[3],SEAT,HS); sl9.boss(BX,BY,BZ,HS*1.05); print('\n'.join(sl.LOG),flush=True)
def chair(x,fab,blk,chr_): # 會議椅：網背、五爪腳
    box((x,.165,.815),(.455,.075,.60),fab,.05,'set',(-9,0,0),seg=4); box((x,-.135,.375),(.47,.50,.085),fab,.04,'set',seg=4); cyl((x,-.10,.10),(x,-.10,.34),.026,chr_,col='set'); box((x,.215,.52),(.07,.04,.36),blk,.012,'set',(-9,0,0))
    for q in(-1,1): box((x+q*.262,-.10,.625),(.045,.30,.028),blk,.012,'set',seg=3); cyl((x+q*.262,-.02,.38),(x+q*.262,-.02,.615),.012,chr_,col='set',seg=12)
    for i in range(5): a=i*1.2566+.31; e=(x+.25*math.cos(a),-.10+.25*math.sin(a),.062); cyl((x,-.10,.105),e,.021,chr_,r2=.015,col='set',seg=12); ball((e[0],e[1],.030),.028,blk,'set')
def build(ppl=True,props=True):
    fab=weave('ch9','#22304f','#44618f',90,.85,.35,.4); blk=bl.mat('blk9',H('#1d1f28'),rough=.5); chr_=bl.mat('chr9',H('#c4c8d0'),rough=.22,metal=1.); wt=bl.mat('wt9',H('#f6f3ec'),rough=.6); red=bl.mat('red9',H('#d9363c'),rough=.55); ink=bl.mat('ink9',H('#26324f'),rough=.6)
    tileA=bl.mat('ca9',H('#3d5270'),rough=.95,sheen=.05,spec=.1,bump=(150,.6,3)); tileB=bl.mat('cb9',H('#35486a'),rough=.95,sheen=.05,spec=.1,bump=(150,.6,3))
    for i in range(-5,6):
        for j in range(-8,8): box((i*.62,j*.62-.3,-.01),(.616,.616,.02),tileA if (i+j)%2 else tileB,.003,'set')
    for x in XS: chair(x,fab,blk,chr_)
    # 長桌：木面、筆電、水瓶、資料
    tw=wood('tb9','#5b3420','#a8693c',(2,9,2),.30,.08); box((0,1.42,.745),(3.7,.98,.050),tw,.018,'set'); [box((q*1.35,1.42,.36),(.10,.70,.72),blk,.012,'set') for q in(-1,1)]; box((0,.98,.55),(3.3,.025,.30),tw,.008,'set')
    lap=bl.mat('lap9',H('#aeb6c2'),rough=.3,metal=.8); scr=bl.mat('scr9',H('#8fc8ff'),rough=.3,emit=(.45,.72,1.),est=.7); btl=bl.mat('btl9',H('#bfe6ff'),rough=.1,trans=.7); cap=bl.mat('cap9',H('#2f8fe0'),rough=.4)
    for x in(-1.08,-.54,.56,1.10): box((x,1.22,.782),(.30,.21,.016),lap,.006,'set'); box((x,1.105,.875),(.30,.012,.20),lap,.006,'set',(18,0,0)); ball((x,1.094,.885),.018,scr,'set',(1,.25,1))
    for x,y in((-.82,1.55),(-.26,1.62),(.30,1.60),(.86,1.56),(1.42,1.40)): cyl((x,y,.770),(x,y,.915),.030,btl,col='set',seg=20,bev=.006); cyl((x,y,.915),(x,y,.945),.016,cap,col='set',seg=16)
    for i in range(6): box((-1.48,1.34,.782+.022*i),(.23,.31,.020),wt if i%2 else D.materials.get('pc%d'%(i//2)) or bl.mat('pc%d'%(i//2),H(('#ff8a5a','#4fb3e8','#ffd24a')[i//2]),rough=.7),.003,'set',(0,0,(i*7)%11-5))
    # 老闆椅的椅腳（椅子本身會轉，另外做）與墊高的小平台
    box((BX,BY+.05,.10),(1.70,1.05,.20),tw,.02,'set'); cyl((BX,BY,.22),(BX,BY,BZ-.08),.034,chr_,col='set'); [cyl((BX,BY,.29),(BX+.27*math.cos(i*1.2566+.3),BY+.27*math.sin(i*1.2566+.3),.235),.026,chr_,r2=.017,col='set',seg=12) for i in range(5)]
    # 後牆：木格柵、落地窗夜景、百葉、白板、標語、時鐘
    Y=4.35; wl=bl.mat('wl9',H('#b9c4d6'),rough=.9,bump=(90,.15,3)); pn=wood('pn9','#8a5a38','#c08a58',(2,2,10),.45,.08)
    box((-1.70,Y+.05,2.6),(1.90,.10,5.4),wl,0,'wall'); box((1.70,Y+.05,2.6),(1.90,.10,5.4),wl,0,'wall'); box((0,Y+.05,4.60),(1.50,.10,1.62),wl,0,'wall'); box((0,Y+.05,.55),(1.5,.10,1.1),pn,0,'wall')
    sky=bl.mat('sky9',H('#14204a'),rough=1.,emit=(.035,.07,.24),est=1.); box((0,Y+1.6,2.6),(5,.05,5),sky,0,'wall'); rg=np.random.default_rng(4); win=[bl.mat('wn9%d'%i,(1,1,1),emit=c,est=e) for i,(c,e) in enumerate((((1.,.76,.40),1.7),((.65,.85,1.),1.1),((1.,.90,.62),1.3)))]; tow=bl.mat('tow9',H('#0f1836'),rough=1.,emit=(.012,.020,.065),est=1.)
    for i,(x,w,h) in enumerate(((-1.05,.42,2.5),(-.62,.34,3.05),(-.20,.40,2.35),(.24,.30,2.85),(.62,.42,2.55),(1.08,.40,3.1))):
        box((x,Y+1.2,h/2),(w,.10,h),tow,0,'wall')
        for a in range(int(w/.085)):
            for b in range(int(h/.13)):
                if rg.random()<.42 and b*.13>.9: box((x-w/2+.055+a*.085,Y+1.145,b*.13+.05),(.044,.01,.062),win[int(rg.integers(0,3))],0,'wall')
    fr=bl.mat('fr9',H('#e8ecf2'),rough=.4); [box((q*.70,Y-.02,2.45),(.060,.08,2.75),fr,.008,'wall') for q in(-1,1)]; box((0,Y-.02,2.45),(.040,.06,2.70),fr,.006,'wall'); box((0,Y-.02,3.78),(1.46,.08,.060),fr,.008,'wall'); box((0,Y-.02,1.11),(1.46,.12,.050),fr,.008,'wall')
    [box((0,Y-.075,3.70-.050*i),(1.34,.040,.006),fr,0,'wall',(24,0,0)) for i in range(11)]
    wb=bl.mat('wb9',H('#ffffff'),rough=.25); bx=-1.16; box((bx,Y-.03,2.62),(.80,.04,1.06),chr_,.014,'wall'); box((bx,Y-.055,2.62),(.745,.02,1.005),wb,.006,'wall'); P=lambda a,b: (bx+a,Y-.070,2.62+b); text('本季業績',P(0,.40),.105,ink,font=FT,ext=.001,col='wall')
    curve([P(-.29,.25),P(-.29,-.20),P(.31,-.20)],.007,ink,'wall',poly=True); curve([P(-.27,.18),P(-.12,.06),P(.02,.10),P(.14,-.07),P(.29,-.16)],.011,red,'wall',poly=True); text('zzz',P(.18,.11),.100,bl.mat('bl9',H('#4f7fe0'),rough=.6),(90,-12,0),FT,.001,'wall'); text('請擦掉',P(.0,-.36),.070,red,font=FT,ext=.001,col='wall'); box((bx,Y-.10,2.085),(.60,.07,.018),chr_,.004,'wall'); [cyl((bx-.16+.09*i,Y-.115,2.105),(bx-.09+.09*i,Y-.115,2.105),.010,m,col='wall',seg=10) for i,m in enumerate((red,ink,blk))]
    # 標語
    gx=1.15; gd=bl.mat('gd9',H('#d9a441'),rough=.3,metal=1.); nv=bl.mat('nv9',H('#1f2d5a'),rough=.6); box((gx,Y-.03,2.70),(.76,.045,.92),gd,.014,'wall'); box((gx,Y-.055,2.70),(.70,.02,.86),nv,.006,'wall'); yl=bl.mat('yl9',H('#ffd76a'),rough=.5,emit=H('#ffd76a'),est=.10); text('今日事\n今日開會',(gx,Y-.072,2.80),.158,yl,font=FT,ext=.0015,col='wall',lh=1.1,bev=.0015); text('明日再開',(gx,Y-.070,2.42),.105,bl.mat('w29',H('#fff8e8'),rough=.6),font=FT,ext=.001,col='wall')
    cyl((gx,Y-.01,3.50),(gx,Y-.060,3.50),.170,blk,col='wall',seg=48,bev=.01); cyl((gx,Y-.058,3.50),(gx,Y-.066,3.50),.150,wt,col='wall',seg=48); [cyl((gx+.125*math.sin(i*math.pi/6),Y-.070,3.50+.125*math.cos(i*math.pi/6)),(gx+.140*math.sin(i*math.pi/6),Y-.070,3.50+.140*math.cos(i*math.pi/6)),.004,blk,col='wall',seg=6) for i in range(12)]; h9=(9+50/60)*math.pi/6; mm=50*math.pi/30; cyl((gx,Y-.072,3.50),(gx+.075*math.sin(h9),Y-.072,3.50+.075*math.cos(h9)),.007,blk,col='wall',seg=8); cyl((gx,Y-.076,3.50),(gx+.115*math.sin(mm),Y-.076,3.50+.115*math.cos(mm)),.005,blk,col='wall',seg=8)
    # 日光燈、飲水機、盆栽
    tl=bl.mat('tl9',(1,1,1),emit=(.90,.96,1.),est=5.); ce=bl.mat('ce9',H('#d5dae2'),rough=.95,bump=(70,.4,3)); CZ=4.36
    box((0,1.6,CZ+.05),(7,7.,.02),bl.mat('cj9',H('#8d95a3'),rough=.9),0,'wall')
    for i in range(-4,5):
        for j_ in range(0,9):
            lampy=(i in(-1,1) and j_ in(1,3,5)); box((i*.70,4.0-j_*.70,CZ+.02),(.672,.672,.04),tl if lampy else ce,.006,'wall')
            if lampy: [box((i*.70,4.0-j_*.70+q*.17,CZ-.012),(.62,.012,.03),fr,.002,'wall') for q in(-1.5,-.5,.5,1.5)]
    box((0,3.55,CZ-.03),(.34,.34,.05),fr,.02,'wall'); [box((0,3.55+q*.06,CZ-.062),(.26,.012,.012),blk,.002,'wall') for q in(-1,0,1)]; box((0,Y-.03,CZ-.04),(5,.05,.08),fr,.01,'wall')
    wd=bl.mat('wd9',H('#eef2f6'),rough=.35); box((1.72,3.95,.62),(.34,.34,1.24),wd,.03,'wall'); cyl((1.72,3.95,1.25),(1.72,3.95,1.68),.150,btl,col='wall',seg=32,bev=.03)
    pot=bl.mat('pot9',H('#d9734a'),rough=.7); cyl((-1.78,3.7,0),(-1.78,3.7,.42),.16,pot,.21,col='wall',seg=32,bev=.01); lf=bl.mat('lf9',H('#3f9a52'),rough=.5,sss=.1)
    st9=bl.mat('st9',H('#5b8a3a'),rough=.7); cyl((-1.78,3.7,.41),(-1.78,3.7,.425),.195,bl.mat('so9',H('#4a3020'),rough=1.),col='wall',seg=32)
    for i in range(17):
        a=i*2.4; h=.62+.062*i; r=.30-.007*i; e=(-1.78+r*math.cos(a),3.7+r*math.sin(a)*.8,h+.16); curve([(-1.78,3.7,.42),(-1.78+.03*math.cos(a),3.7,h*.7+.1),(-1.78+.55*r*math.cos(a),3.7+.4*r*math.sin(a),h+.12),e],.010,st9,'wall'); ball((e[0]+.09*math.cos(a),e[1],e[2]),.125,lf,'wall',(1.25,.7,.42),seg=16,rot=(0,math.degrees(.5*math.cos(a)),0)) if 0 else ball((e[0]+.08*math.cos(a),e[1],e[2]),.120,lf,'wall',(1.15,.7,.50),seg=16)
    if props:
        # 前面地上：會議中立牌、紙杯、掉下來的筆和簡報
        s=S('#fffaf0'); box((.52,-2.92,.265),(.50,.035,.42),nv,.016,'set',(-10,0,-8)); box((.520,-2.945,.268),(.455,.012,.375),wt,.008,'set',(-10,0,-8)); e=(80,0,-8); text('會議中',(.523,-2.972,.335),.135,ink,e,FT,.001,'set',bev=.0012); text('第 13 小時',(.525,-3.000,.190),.078,red,e,FT,.001,'set'); [cyl((.52+q*.15,-2.86,.0),(.52+q*.15,-2.90,.10),.012,blk,col='set',seg=10) for q in(-1,1)]
        cup=bl.mat('cp9',H('#fff6e4'),rough=.6); slv=bl.mat('sl9',H('#b5723a'),rough=.8); lid=bl.mat('ld9',H('#3a2a24'),rough=.4)
        for x,y in((-.62,-2.30),(-.50,-2.52),(-.76,-2.55)): cyl((x,y,.0),(x,y,.150),.046,cup,.058,col='set',seg=32,bev=.003); cyl((x,y,.048),(x,y,.105),.0515,slv,.0565,col='set',seg=32); cyl((x,y,.148),(x,y,.166),.060,lid,.054,col='set',seg=32,bev=.004)
        for x,y,a in((-.16,-3.05,17),(-.02,-2.72,-24),(.12,-3.28,8)): box((x,y,.0045),(.21,.29,.002),wt,0,'set',(0,0,a)); [box((x,y,.0062),(.13,.010,.001),ink,0,'set',(0,0,a)) for _ in(0,) if x!=-.16]
        text('第 214 頁',(-.165,-3.06,.0085),.046,ink,(0,0,17),FT,.0003,'set'); cyl((-.42,-2.95,.010),(-.30,-2.86,.010),.0095,red,col='set',seg=12)
    if ppl: people()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('dream',not real); vis('sheep',False)
    E=lambda n,v: D.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v)
    E('tl9',{'M':5.,'N':.16}.get(g,0)); E('sky9',1. if g=='N' else 0); [E('wn9%d'%i,(1.7,1.1,1.3)[i] if g=='N' else 0) for i in range(3)]; E('tow9',1. if g=='N' else 0); E('scr9',.7 if g=='N' else 0); E('yl9',.1 if g=='N' else 0)
    if g=='N': bl.world((.12,.15,.32),.42); bl.area((-1.8,-4.2,4.0),(0,-.2,.9),2.0,120,(.55,.66,1.)); bl.area((0,5.0,2.9),(0,1.,1.),(1.3,2.2),46,(.45,.60,1.)); bl.area((2.4,-2.2,3.2),(.2,0,.9),1.2,50,(1.,.74,.48)); bl.area((0,2.4,3.9),(0,3.4,2.2),1.2,36,(1.,.80,.56))
    if g=='L': bl.world((.6,.75,1.),.04); bl.area((0,-6.2,2.7),(0,.6,1.15),(3.6,1.7),470,(.86,.94,1.)) # 投影片的光
    if g=='M': bl.world((.9,.95,1.),.20); [bl.area((q*.7,.2,4.25),(q*.6,.1,.6),(.5,2.2),190,(.94,.97,1.)) for q in(-1,1)]; bl.area((0,-4.5,3.6),(0,0,1.),2.,120,(1.,.96,.90))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.4,-5.2,3.8),(0,.0,1.0),.7,420,(1,.8,.5)); bl.area((2.3,-4.6,4.1),(0,0,1.),.7,300,(1,.68,.5)); bl.area((0,3.2,4.4),(0,.1,1.2),1.5,260,(1,.55,.4)); bl.area((0,-5.2,.08),(0,-.2,.9),(3.4,.2),70,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); camera(); bl.render(f'/tmp/s9_{g}.png')
