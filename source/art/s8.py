# 安可三 診所候診室：四個人坐在一排椅子上等叫號；後面是掛號窗口（護理師）、叫號燈、診間的門
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import upright; from sculpt import rot as rt
import toybody as tb, sleepers as sl, sl2, sl3
HS=.235; XS=(-.81,-.27,.27,.81); SEAT=.435; FT='Huninn-Regular.ttf'; BF='DelaGothicOne-Regular.ttf'; W=.95
CAM=dict(at=(0,-.1,1.06),el=9,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']
OCC=[(-1.6,-.06,.60,1.02,.0,1.292),(-1.9,-1.045,.90,1.02,0,3.4),(-.115,1.9,.90,1.02,0,3.4),(-1.9,1.9,.90,1.02,2.115,3.4)]
def camera(c=None):
    c=c or CAM; e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=.75,z0=.78,rows=7,n=9,w=3.8); curtain(-2.0,-1.0,.62,0,3.9,gather=.62); curtain(2.0,1.0,.62,0,3.9,gather=.62)
WHO=None
def people():
    sl3.hou(XS[0],SEAT,HS*.96); sl3.gan(XS[1],SEAT,HS); sl3.guo(XS[2],SEAT,HS*.96); sl3.liu(XS[3],SEAT,HS*.90); sl3.hao(-.60,1.40,1.475,HS*.98); print('\n'.join(sl.LOG),flush=True)
def shell(mt): # 塑膠殼椅
    s=S('#ff8a5c'); s.box((0,-.165,.405),(.222,.232,.018),.018,(3,0,0),k=0); s.box((0,.125,.700),(.215,.016,.235),.016,(-9,0,0),k=.10); s.box((0,.10,.565),(.085,.10,.026),.024,(0,0,0),op='sub',k=.02,ck=-1)
    for q in(-1,1): s.cap((q*.215,-.34,.425),(q*.215,.04,.445),.020,k=.03); s.cap((q*.206,.085,.50),(q*.200,.150,.88),.018,k=.03)
    s.cap((-.20,-.392,.412),(.20,-.392,.412),.017,k=.02); s.cap((-.18,.160,.935),(.18,.160,.935),.017,k=.03); return sdf(s,(-.27,-.45,.33),(.27,.24,1.0),.009,12000,mt,col='set')
def beads(x,y,rz): # 診所一定有的串珠迷宮
    R=math.radians(rz); P=lambda a,b,c: (x+a*math.cos(R)-b*math.sin(R),y+a*math.sin(R)+b*math.cos(R),c); wd=wood('bmw','#c98f52','#e8bd80',(3,9,9),.45,.06); box(P(0,0,.035),(.44,.30,.05),wd,.012,'set',(0,0,rz)); r=np.random.default_rng(6); PC=('#e2483d','#ffc83a','#2f7fd0','#3fae6a','#ff8fb0')
    for k,(pts,c) in enumerate((([(-.18,-.10,.06),(-.17,-.10,.34),(-.02,-.06,.44),(.06,.0,.22),(.15,.05,.34),(.18,.08,.06)],'#e2483d'),([(-.17,.09,.06),(-.12,.09,.30),(.0,.04,.16),(.08,-.05,.36),(.17,-.10,.26),(.18,-.11,.06)],'#2f7fd0'),([(-.06,-.11,.06),(-.08,-.08,.24),(.02,.02,.34),(.02,.10,.20),(.06,.11,.06)],'#3fae6a'))):
        curve([P(*p) for p in pts],.0075,bl.mat('bw%d'%k,H(c),rough=.3,coat=.3),'set')
        n=len(pts); T_=np.linspace(0,1,n); 
        for j,t in enumerate((.18,.30,.44,.60,.74)):
            q=np.array([np.interp(t,T_,[p[i] for p in pts]) for i in range(3)]); a=np.array([np.interp(t+.02,T_,[p[i] for p in pts]) for i in range(3)]); m=bl.mat('bd%d%d'%(k,j),H(PC[(j*2+k)%5]),rough=.35,coat=.3); ball(P(*q),.026,m,'set',seg=20) if (j+k)%2 else box(P(*q),(.044,.044,.044),m,.006,'set',(20*j,10,rz+30*j))
def bowl(x,y,z,col='wall'): # 金魚缸：金魚也在睡（魚整隻都在缸裡面）
    n=64; s=[(.0001,.004),(.066,.004),(.100,.030),(.114,.074),(.106,.118),(.084,.146),(.090,.156)]; V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z+h) for r,h in s for i in range(n)]; F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(s)-1) for i in range(n)]
    def film(nm,c,a0,a1,pw): # 越側面越看得到，才有玻璃的輪廓
        g=bl.mat(nm,c,rough=.04,spec=.7); nt=g.node_tree; p=nt.nodes['Principled BSDF']; lw=bl.node(nt,'ShaderNodeLayerWeight'); lw.inputs[0].default_value=.5; q=bl.node(nt,'ShaderNodeMath'); q.operation='POWER'; q.inputs[1].default_value=pw; r=bl.node(nt,'ShaderNodeMapRange'); r.inputs[3].default_value=a0; r.inputs[4].default_value=a1; nt.links.new(lw.outputs['Facing'],q.inputs[0]); nt.links.new(q.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],p.inputs['Alpha']); return g
    put(bl.mesh('bowl',V,F,mat=film('gls8',(.92,.98,1.),.05,.80,2.6)),col)
    w=[(.0001,.012),(.068,.012),(.096,.034),(.109,.074),(.102,.112)]; V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z+h) for r,h in w for i in range(n)]; F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(w)-1) for i in range(n)]; put(bl.mesh('wtr',V,F,mat=film('wat8',(.36,.76,.95),.13,.42,1.6)),col)
    m=bl.mat('wtp8',(.62,.90,1.),rough=.05); m.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.38; cyl((x,y,z+.111),(x,y,z+.112),.101,m,col=col,seg=64)
    rm=bl.mat('rim8',(.95,.99,1.),rough=.08,coat=.6); rm.node_tree.nodes['Principled BSDF'].inputs['Alpha'].default_value=.75; bpy.ops.mesh.primitive_torus_add(location=(x,y,z+.157),major_radius=.0905,minor_radius=.0040,major_segments=64,minor_segments=10); o=bpy.context.object; o.data.materials.append(rm); bpy.ops.object.shade_smooth(); put(o,col)
    f=S('#ff7a2a'); f.ell((0,0,0),(.040,.024,.026),k=0); f.ell((-.030,0,0),(.018,.018,.018),k=.01); f.tube((.030,0,0),(.052,.0,.010),(.068,.0,.026),.012,.012,.006,k=.01); f.tube((.030,0,0),(.052,.0,-.008),(.068,.0,-.018),.012,.012,.006,k=.01); f.cap((-.034,-.0195,.004),(-.024,-.0215,.004),.0028,k=.0,col='#3a1a10',ck=.001); sdf(f,(-.07,-.04,-.05),(.10,.04,.06),.003,4000,bl.mat('fish8',vcol=True,rough=.4),(x-.012,y-.012,z+.066),(0,8,0),1.02,col)
    r=np.random.default_rng(2); [ball((x+r.uniform(-.056,.056),y+r.uniform(-.056,.036),z+.018),.011,bl.mat('gv%d'%(i%4),H(('#e8c9a0','#8fb0c8','#f0a0b0','#cfe0c0')[i%4]),rough=.6),col,seg=10) for i in range(24)]
def build(ppl=True,props=True):
    st=bl.mat('chr8',H('#c4c8d0'),rough=.22,metal=1.); sh=bl.mat('orange8',vcol=True,rough=.32,coat=.35); mint=bl.mat('mint8',H('#7fc9b4'),rough=.55,coat=.1); crm=bl.mat('crm8',H('#f3e9d2'),rough=.8,bump=(30,.08,3)); wht=bl.mat('wht8',H('#faf7ef'),rough=.5); wd=wood('wd8','#b98250','#dcae78',(1.5,10,10),.4,.07); drk=bl.mat('drk8',H('#22242c'),rough=.4)
    # 地磚、踢腳板
    ta=bl.mat('ta8',H('#ebe5d6'),rough=.28,coat=.25,bump=(6,.01,2)); tc=bl.mat('tc8',H('#cfe3da'),rough=.28,coat=.25); box((0,-2.2,-.03),(7,7.2,.02),bl.mat('jt8',H('#a8a498'),rough=.9),0,'set')
    [box((i*.45+.0,.70-j*.45,-.010),(.443,.443,.020),tc if (i+j)%4==0 else ta,.0025,'set',seg=1) for i in range(-4,5) for j in range(0,14)]
    # 牆：下半薄荷綠、上半米白；掛號窗口挖空
    def wall(x0,x1,z0,z1,m): box(((x0+x1)/2,W+.05,(z0+z1)/2),(x1-x0,.10,z1-z0),m,0,'wall')
    ZM=1.10; wall(-3,3,0,ZM,mint); wall(-3,-1.045,ZM,3.6,crm); wall(-.115,3,ZM,3.6,crm); wall(-1.045,-.115,ZM,1.25,crm); wall(-1.045,-.115,2.115,3.6,crm); box((0,W-.012,ZM),(6,.03,.045),wd,.008,'wall'); box((0,W-.010,.05),(6,.03,.10),wht,.006,'wall')
    for z,h in((2.135,.05),): box((-.58,W-.015,z),(1.03,.05,h),wd,.010,'wall')
    for x in(-1.065,-.095): box((x,W-.014,1.685),(.05,.048,.85),wd,.006,'wall')
    box((-.58,W-.12,1.268),(1.08,.40,.046),wd,.014,'wall',seg=3)
    # 窗口後面：藥櫃
    box((-.58,2.35,1.9),(2.6,.08,2.2),bl.mat('bk8',H('#cfe6e4'),rough=.8),0,'wall'); [box((-.58,2.20,z),(2.4,.26,.022),wht,.004,'wall') for z in(1.42,1.72,2.02,2.32)]; r=np.random.default_rng(3); PC=('#ff8a5c','#5ab0d8','#ffd45e','#8fcf9a','#e58ab0','#ffffff','#a58ad0'); 
    for z in(1.431,1.731,2.031):
        x=-1.55
        while x<.35:
            w=r.uniform(.05,.11); h=r.uniform(.12,.22); m=D.materials.get('md%d'%int(r.integers(0,7))) or [bl.mat('md%d'%i,H(PC[i]),rough=.5) for i in range(7)][int(r.integers(0,7))]
            if r.random()<.4: cyl((x+w/2,2.16,z),(x+w/2,2.16,z+h*.75),w*.42,m,col='wall',seg=18,bev=.004); cyl((x+w/2,2.16,z+h*.75),(x+w/2,2.16,z+h*.93),w*.34,wht,col='wall',seg=18,bev=.003)
            else: box((x+w/2,2.16,z+h/2),(w*.92,.13,h),m,.004,'wall'); box((x+w/2,2.094,z+h*.55),(w*.60,.003,h*.35),wht,0,'wall')
            x+=w+.012
    # 櫃檯上：按鈴、多肉、金魚
    cyl((-.93,W-.22,1.291),(-.93,W-.22,1.300),.040,drk,col='wall',seg=28); ball((-.93,W-.22,1.300),.036,bl.mat('bell8',H('#e0b04a'),rough=.2,metal=1.),'wall',(1,1,.62))
    # 招牌、叫號燈
    sg=bl.mat('sg8',H('#2f9a86'),rough=.4); box((-.80,W-.03,2.36),(.50,.035,.20),sg,.02,'wall'); text('掛號領藥',(-.80,W-.052,2.357),.112,wht,font=FT,ext=.002,col='wall')
    lx,lz=.0,2.665; box((lx,W-.05,lz),(.86,.10,.46),wht,.03,'wall',seg=3); box((lx,W-.104,lz-.030),(.78,.012,.32),bl.mat('led8',H('#140a0c'),rough=.25),.006,'wall'); text('現在看診',(lx,W-.106,lz+.172),.066,sg,font=FT,ext=.002,col='wall')
    # 診間的門
    dx=.72; box((dx,W-.02,1.06),(.86,.06,2.12),wht,.012,'wall'); box((dx,W-.045,1.045),(.76,.05,2.05),wd,.010,'wall'); fg=bl.mat('frg8',(.86,.95,.96),rough=.6,emit=(1.,.90,.72),est=.6); box((dx,W-.074,1.62),(.46,.012,.62),wht,.01,'wall'); box((dx,W-.080,1.62),(.40,.010,.56),fg,.004,'wall'); text('診間',(dx,W-.088,1.70),.150,bl.mat('dk8',H('#1f6f62'),rough=.5),font=BF,ext=.001,col='wall'); text('安眠　醫師',(dx,W-.088,1.51),.070,D.materials['dk8'],font=FT,ext=.001,col='wall'); cyl((dx-.31,W-.10,1.02),(dx-.31,W-.10,1.20),.014,st,col='wall',seg=14)
    # 時鐘、海報
    cyl((.98,W-.035,2.62),(.98,W-.005,2.62),.155,wd,col='wall',seg=48,bev=.006); cyl((.98,W-.042,2.62),(.98,W-.03,2.62),.135,wht,col='wall',seg=48); [box((.98+math.sin(a)*.108,W-.045,2.62+math.cos(a)*.108),(.008,.004,.022),drk,0,'wall',(0,math.degrees(a),0)) for a in np.arange(12)*math.pi/6]; box((.98+.022,W-.048,2.62+.034),(.010,.004,.086),drk,.002,'wall',(0,33,0)); box((.98-.040,W-.050,2.62-.020),(.007,.004,.110),bl.mat('red8',H('#e2483d'),rough=.4),.002,'wall',(0,63,0))
    pb=bl.mat('pb8',H('#ffd45e'),rough=.6); box((.115,W-.008,1.70),(.32,.010,.62),pb,.003,'wall'); text('多睡\n少滑',(.115,W-.015,1.80),.128,bl.mat('pi8',H('#3a2a5a'),rough=.6),font=BF,ext=.001,col='wall',lh=.95); ph=bl.mat('ph8',H('#3a2a5a'),rough=.5); box((.115,W-.016,1.515),(.095,.006,.150),ph,.010,'wall',(0,14,0)); text('Z',(.175,W-.018,1.60),.075,bl.mat('zz8',H('#ff8a5c'),rough=.6),font=BF,ext=.001,col='wall')
    # 椅子
    c=shell(sh); [dup(c,(x,0,0),(0,0,0),1.,'set') for x in XS[1:]+(-1.35,1.35)]; c.location=(XS[0],0,0); cyl((-1.7,-.10,.335),(1.7,-.10,.335),.026,st,col='set',seg=18)
    for x in(-1.08,0,1.08): cyl((x,-.10,.335),(x,-.10,.03),.024,st,col='set',seg=16); cyl((x,-.38,.022),(x,.20,.022),.020,st,col='set',seg=14)
    for x in XS+(-1.35,1.35): [cyl((x+q*.12,-.10,.335),(x+q*.12,-.16,.392),.012,st,col='set',seg=10) for q in(-1,1)]
    if props:
        beads(.50,-2.28,-14)
        # 矮桌與雜誌
        tx,ty=-.56,-2.58; cyl((tx,ty,.285),(tx,ty,.315),.33,wd,col='set',seg=64,bev=.006); cyl((tx,ty,0),(tx,ty,.29),.030,st,col='set',seg=20); cyl((tx,ty,0),(tx,ty,.016),.19,st,col='set',seg=48,bev=.004)
        for (a,b,rz,cc,t1,t2,i) in((-.13,-.02,16,'#e8604a','睡眠週刊','本期封面\n一隻羊',0),(.075,-.135,-24,'#3f8fb8','枕頭誌','高一點\n低一點',1)): box((tx+a,ty+b,.321+.010*i),(.190,.255,.009),bl.mat('mg%d'%i,H(cc),rough=.35),.002,'set',(0,0,rz)); z=.3262+.010*i; R=rt(0,0,rz); p=lambda u,v: tuple(np.array((tx+a,ty+b,z))+R@np.array((u,v,0))); text(t1,p(0,.086),.040,wht,(0,0,rz),BF,.0004,'set'); text(t2,p(0,-.03),.032,bl.mat('mt%d'%i,H('#fff0b0'),rough=.5),(0,0,rz),FT,.0004,'set',lh=1.1)
        bowl(tx+.11,ty+.13,.315,'set')
        tk=bl.mat('tk8',H('#fffaf0'),rough=.7); ti=bl.mat('ti8',H('#c93a3a'),rough=.7); box((.02,-2.98,.004),(.17,.25,.003),tk,0,'set',(0,0,16)); R=rt(0,0,16); p=lambda u,v: tuple(np.array((.02,-2.98,.0062))+R@np.array((u,v,0))); text('88',p(0,-.012),.115,ti,(0,0,16),BF,.0003,'set'); text('安眠診所',p(0,.088),.032,bl.mat('tj8',H('#3a4a5a'),rough=.7),(0,0,16),FT,.0003,'set'); box(p(0,-.088),(.12,.004,.0008),bl.mat('tl8',H('#8a94a0'),rough=.8),0,'set',(0,0,16))
    if ppl: (WHO or people)()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('dream',not real); vis('sheep',False); E=lambda n,v: D.materials[n].node_tree.nodes['Principled BSDF'].inputs.__getitem__('Emission Strength').__setattr__('default_value',v); E('frg8',.9 if g=='L' else .25 if g=='N' else .0)
    if g=='N': bl.world((.78,.90,1.),.30); bl.area((-2.4,-4.4,4.2),(0,-.1,.9),2.2,190,(.86,.94,1.)); bl.area((-.58,1.7,2.9),(-.58,1.5,1.4),(1.4,.5),16,(1.,.96,.88))
    if g=='L': bl.world((1.,.95,.86),.06); bl.area((0,-1.6,3.5),(0,-.6,0),(2.6,1.2),120,(1.,.95,.84)); bl.area((0,-5,3.0),(0,0,1.1),2.4,70,(1.,.93,.84)); bl.area((-.58,1.6,2.9),(-.58,1.45,1.4),(1.4,.4),26,(1.,.93,.80))
    if g=='M': bl.world((.30,.28,.85),.10); bl.area((.9,-5.4,.42),(-.05,.4,1.45),.22,560,(1.,.46,.24)); bl.area((-2.8,-3.6,3.4),(0,0,1.),1.0,70,(.40,.48,1.)); bl.area((-.58,1.7,2.9),(-.58,1.5,1.4),(1.4,.5),10,(1.,.80,.60))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.4,-5.2,3.8),(0,.0,1.0),.7,420,(1,.8,.5)); bl.area((2.3,-4.6,4.1),(0,0,1.),.7,300,(1,.68,.5)); bl.area((0,3.2,4.4),(0,.1,1.2),1.5,260,(1,.55,.4)); bl.area((0,-5.2,.08),(0,-.2,.9),(3.4,.2),70,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 10
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s8_{g}.png')
