# 診間：安眠醫師坐在桌子後面睡著了；莫眠跟敖葉一左一右
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; import toybody as tb, sleepers as sl, sl2, sl3; from sculpt import rot as rt
T=.745; CAM=dict(at=(0,-.10,1.20),el=8,dist=6.7,fov=26.4); GROUPS=['N','L','M']; dream=None; OCC=[(-2.4,2.4,-.60,.02,.0,T)]; FT='Huninn-Regular.ttf'; BF='DelaGothicOne-Regular.ttf'
def camera(c=None):
    c=c or CAM; e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def people(): sl2.mo_b(-.498,.222,y=.135); sl3.mian_b(0.,.234,y=.140); sl2.ao_b(.492,.218,y=.135,seat=.52); print('\n'.join(sl.LOG),flush=True)
def build(ppl=True):
    wd=wood('wdb','#a8713f','#d9a870',(1.4,10,10),.36,.06); wd.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.3; mint=bl.mat('mintb',H('#8fd0bd'),rough=.6); crm=bl.mat('crmb',H('#f5ecd8'),rough=.85,bump=(30,.08,3)); wht=bl.mat('whtb',H('#fbf8f0'),rough=.5); st=bl.mat('stb',H('#c4c8d0'),rough=.22,metal=1.); drk=bl.mat('drkb',H('#2a2e3a'),rough=.45); ink=bl.mat('inkb',H('#2a3a4a'),rough=.6)
    # 桌子
    box((0,-.29,T-.020),(3.2,.62,.040),wd,.010,'set',seg=3); box((0,-.575,T-.32),(3.0,.024,.56),bl.mat('dkf',H('#e9f3ee'),rough=.5),.006,'set'); [box((x,-.59,T-.32),(.018,.02,.56),mint,.004,'set') for x in(-.9,-.3,.3,.9)]; [box(((i%7-3)*.5,.6-(i//7)*.5,-.012),(.492,.492,.024),wht if (i%7+i//7)%2 else bl.mat('ftb',H('#d6e6de'),rough=.4),.002,'set',seg=1) for i in range(70)]
    # 牆
    Y=1.6; box((0,Y+.05,.55),(6,.10,1.10),mint,0,'wall'); box((0,Y+.05,2.6),(6,.10,3.0),crm,0,'wall'); box((0,Y-.012,1.10),(6,.03,.045),wd,.008,'wall')
    # 視力表：全部都是 Z
    box((-.72,Y-.012,1.98),(.52,.018,.98),wht,.006,'wall'); 
    for i,(z,s,t) in enumerate(((2.30,.23,'Z'),(2.10,.150,'Z z'),(1.945,.110,'z Z z'),(1.825,.080,'Z z z Z'),(1.735,.058,'z z Z z z'),(1.665,.040,'z z z z z z'),(1.605,.028,'z z z z z z z'))): text(t,(-.72,Y-.024,z),s,ink,font=BF,ext=.001,col='wall')
    text('看到哪一行就睡',(-.72,Y-.024,1.535),.040,bl.mat('inr',H('#d2483a'),rough=.6),font=FT,ext=.001,col='wall')
    # 窗簾與診療床
    cy=1.05; bx=.80; box((bx,cy,.62),(1.0,.62,.12),bl.mat('bedm',H('#5fa8a0'),rough=.45),.05,'wall',seg=4); box((bx,cy,.50),(1.0,.56,.10),st,.01,'wall'); [cyl((bx+a*.44,cy+b*.24,0),(bx+a*.44,cy+b*.24,.48),.020,st,col='wall',seg=12) for a in(-1,1) for b in(-1,1)]; pl=S('#ffffff'); pl.box((0,0,0),(.17,.24,.045),.045,k=0); pl.ell((0,0,.03),(.16,.22,.05),k=.03); sdf(pl,(-.24,-.3,-.1),(.24,.3,.12),.012,4000,bl.mat('pilb',H('#f4f8ff'),rough=.9),(bx+.30,cy,.735),(0,-6,0),1.,'wall')
    cyl((.25,1.42,2.52),(1.7,1.42,2.52),.012,st,col='wall',seg=12); n=160; V=[];F=[]
    for i in range(n+1): u=i/n; x=.72+u*.62; y=1.42+.030*math.sin(u*62)+.010*math.sin(u*27); V+=[(x,y,.75),(x+.004*math.sin(u*40),y,2.50)]
    F=[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)]; put(bl.mesh('cur',V,F,mat=bl.mat('curb',H('#a9dccf'),rough=.9,sheen=.3)),'wall')
    # 牆上證書：多睡
    box((.22,Y-.02,2.06),(.44,.03,.34),bl.mat('gfb',H('#c79a4a'),rough=.3,metal=1.),.008,'wall'); box((.22,Y-.037,2.06),(.39,.008,.29),wht,0,'wall'); text('睡眠專科醫師',(.22,Y-.043,2.13),.046,ink,font=FT,ext=.0008,col='wall'); text('安眠',(.22,Y-.043,2.035),.088,bl.mat('inr2',H('#b03030'),rough=.6),font=BF,ext=.0008,col='wall')
    # 證書下面貼的告示：醫生自己先睡了
    zs=1.775; box((.22,Y-.016,zs),(.56,.004,.200),wht,.001,'wall',(0,1.6,0)); rd=bl.mat('sgr',H('#d2483a'),rough=.6); text('看診中',(.22,Y-.021,zs+.050),.056,bl.mat('sgi',H('#2f6f62'),rough=.6),(90,1.6,0),FT,.0006,'wall'); text('請保持清醒',(.22,Y-.021,zs-.030),.098,rd,(90,1.6,0),BF,.0006,'wall'); tp=bl.mat('tape',H('#f0d070'),rough=.8); [box((.22+q*.268,Y-.020,zs+.093-q*.006),(.070,.002,.026),tp,0,'wall',(0,q*-32,0)) for q in(-1,1)]
    # 桌上：名牌、藥罐、印章、檯燈、聽診本
    box((0,-.52,T+.032),(.26,.055,.062),wd,.008,'set',(-16,0,0)); text('安眠　醫師',(0,-.553,T+.036),.050,bl.mat('nmb',H('#2a1a10'),rough=.6),(74,0,0),FT,.0008,'set')
    bt=bl.mat('btb',(.85,.42,.10),rough=.15,spec=.6); bt.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.75; 
    for x,y,h in((-.215,-.42,.085),(-.270,-.47,.070)): cyl((x,y,T),(x,y,T+h),.028,bt,col='set',seg=28,bev=.004); cyl((x,y,T+h),(x,y,T+h+.022),.024,wht,col='set',seg=28,bev=.003); box((x,y-.0285,T+h*.48),(.034,.002,h*.5),wht,0,'set')
    box((.235,-.44,T+.004),(.20,.15,.006),wht,.001,'set',(0,0,-10)); [box((.235+.0,-.40-.018*i,T+.0078),(.14-.03*(i%3),.0035,.0006),bl.mat('lnb',H('#8a94a0'),rough=.8),0,'set',(0,0,-10)) for i in range(6)]; cyl((.30,-.47,T+.012),(.205,-.405,T+.016),.0055,drk,col='set',seg=12)
    if ppl: (WHO or people)()
WHO=None
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    if g=='N': bl.world((.78,.90,1.),.32); bl.area((-2.4,-4.2,4.0),(0,-.1,1.),2.0,170,(.86,.94,1.))
    if g=='L': bl.world((1.,.95,.86),.05); bl.area((0,-1.2,3.4),(0,-.2,.2),(2.4,1.0),95,(1.,.94,.82)); bl.area((0,-5,2.8),(0,0,1.1),2.2,60,(1.,.92,.82)); bl.area((.9,.6,3.2),(.8,1.2,.6),.6,30,(1.,.94,.84))
    if g=='M': bl.world((1.,.7,.5),.10); bl.area((-2.6,-3.6,1.8),(0,0,1.),.6,240,(1.,.60,.30)); bl.area((2.2,-3.6,3.0),(0,0,1.),1.2,60,(.50,.58,1.))
if __name__=='__main__': g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/cb_{g}.png')
