# 第一樂章 山屋通鋪
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *
W0=.66; HS=.285
CAM=dict(at=(0,.155,0),el=45,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']
def dream(): hall(); curtain(-1.75,-1.02,1.3,0,2.6,gather=.55); curtain(1.75,1.02,1.3,0,2.6,gather=.55)
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
WHO=('fan','zhen','xia')
def build(people=WHO):
    w1=wood('log','#2a1710','#6b4027',(.8,9,9),.6,.35); w2=wood('plank','#3a2216','#8a5a38',(9,.7,9),.5,.25); w3=wood('frame','#1f120d','#4a2c1c',(3,3,3),.5,.2); tat=weave('tatami','#6f6a3a','#a39a5c',85,.85,.5,.15); edge=weave('tedge','#15231f','#2c4a40',140,.7,.4,.3)
    iron=bl.mat('iron',(.03,.03,.035),rough=.35,metal=.8); rope=bl.mat('rope',H('#b08b52'),rough=.9,bump=(90,.6,3))
    # 榻榻米通鋪
    for i in range(-3,4): x=i*W0; box((x,-.62,-.03),(W0-.012,3.62,.06),tat,.008,'set'); 
    for i in range(-3,5): x=(i-.5)*W0; box((x,-.62,.003),(.055,3.6,.012),edge,.004,'set')
    box((0,-2.47,-.03),(5,.1,.09),w2,.02,'set'); box((0,-2.5,-.26),(5,.07,.4),w2,.01,'set')
    for i in range(-6,7): box((i*.42,-3.6,-.47),(.41,2.2,.04),w2,.008,'set')
    # 圓木牆（只在現實）
    r=.135
    for j in range(17):
        z=.02+j*r*1.86
        for (a,b) in (((-3,-.93),(.27,3)) if .92<z<2.02 else ((-3,3),)): cyl((a,1.32,z),(b,1.32,z),r,w1,col='wall',seg=24)
    # 窗
    wx,wz,ww,wh=-.33,1.47,1.2,1.08
    for x in(wx-ww/2,wx+ww/2): box((x,1.2,wz),(.09,.14,wh+.12),w3,.012,'wall')
    for z in(wz-wh/2,wz+wh/2): box((wx,1.19,z),(ww+.14,.16,.09),w3,.012,'wall')
    box((wx,1.2,wz),(.045,.06,wh),w3,.006,'wall'); box((wx,1.2,wz+.12),(ww,.06,.04),w3,.006,'wall'); box((wx,1.14,wz-wh/2-.055),(ww+.26,.24,.05),w3,.012,'wall')
    # 窗外：夜空、月、山（早晨另一套）
    def sky(col,top,bot,star,moon,mts):
        m=bpy.data.materials.new('sky'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=bl.node; o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H(bot),1); rp.color_ramp.elements[1].color=(*H(top),1); rp.color_ramp.elements[0].position=.1; rp.color_ramp.elements[1].position=.75
        if star: v=n(nt,'ShaderNodeTexVoronoi',inp={'Scale':46.}); mt2=n(nt,'ShaderNodeMath',operation='LESS_THAN'); mt2.inputs[1].default_value=.045; ad=n(nt,'ShaderNodeMix',data_type='RGBA'); nt.links.new(tc.outputs['Generated'],v.inputs['Vector']); nt.links.new(v.outputs['Distance'],mt2.inputs[0]); nt.links.new(mt2.outputs[0],ad.inputs[0]); nt.links.new(rp.outputs[0],ad.inputs[6]); ad.inputs[7].default_value=(1.4,1.5,1.9,1); nt.links.new(ad.outputs[2],e.inputs[0])
        else: nt.links.new(rp.outputs[0],e.inputs[0])
        e.inputs[1].default_value=1.; nt.links.new(e.outputs[0],o.inputs[0]); box((wx,5.2,-1.6),(9,.02,7.5),m,0,col)
        if moon: ball((wx+.36,5.0,-1.02),.21,bl.mat('moon'+col,(0,0,0),emit=H(moon[0]),est=moon[1]),col)
        for k,(yy,zz,amp,c) in enumerate(mts):
            q=np.random.default_rng(4+k); xs=np.linspace(-4,4,60); h=zz+amp*(np.abs(np.sin(xs*1.1+k*2.1))*.8+.25*np.abs(np.sin(xs*3.1+k))+.06*q.normal(size=60)); v=[(x+wx,yy,-5) for x in xs]+[(x+wx,yy,z) for x,z in zip(xs,h)]; put(bl.mesh('mt',v,[(i,i+1,61+i,60+i) for i in range(59)],smooth=False,mat=bl.mat(f'mt{col}{k}',(0,0,0),emit=H(c),est=1.)),col)
    sky('nsky','#0a1238','#4a63b8',1,('#fff2cf',5.),((4.9,-1.62,.55,'#5b6fc0'),(4.6,-1.72,.42,'#33479a'),(4.3,-1.68,.3,'#141f4d')))
    sky('msky','#4f7fc4','#ffb877',0,('#fff0c0',14.),((4.9,-1.62,.55,'#c98a94'),(4.6,-1.72,.42,'#8f6690'),(4.3,-1.68,.3,'#4a365c')))
    # 掛鉤與背包
    for x,c,c2 in((.52,'#c9472f','#7a2618'),(.98,'#2f7f78','#17423f'),(-1.28,'#d9962b','#7d5313')):
        cyl((x,1.2,1.98),(x,1.06,2.0),.014,iron,col='wall'); s=S(c); s.box((0,0,0),(.17,.1,.25),.085,k=0); s.box((0,-.1,-.08),(.125,.055,.12),.05,k=.03); s.ell((0,.0,.24),(.17,.12,.09),k=.04,col=c2,ck=.01); s.box((0,-.115,.06),(.13,.012,.012),.006,k=.004,col='#1c1c20',ck=.003)
        for sx in(-1,1): s.tube((sx*.1,-.09,.27),(sx*.12,-.17,.1),(sx*.1,-.15,-.17),.014,k=.004,col=c2,ck=.003); s.ell((sx*.185,0,-.1),(.045,.07,.13),k=.03,col=c2,ck=.01)
        s.tor((0,-.02,.33),.05,.05,.012,1,(90,0,0),k=.004,col='#1c1c20',ck=.003); sdf(s,(-.3,-.25,-.32),(.3,.2,.42),.014,7000,bl.mat('bagm',vcol=True,rough=.7,sheen=.2,bump=(120,.25,2)),(x,1.03,1.62),(0,(x*11)%5-2,0),1.,'wall')
        curve([(x-.02,1.06,2.0),(x,1.05,1.97),(x+.02,1.06,1.95)],.008,iron,'wall')
    # 掛燈
    cyl((.52+.24,1.18,2.3),(.76,.92,2.32),.012,iron,col='wall'); curve([(.76,.92,2.31),(.77,.92,2.2),(.76,.92,2.1)],.005,iron,'wall'); g=bl.mat('lampglass',(1,.72,.35),emit=H('#ffb65a'),est=7.); cyl((.76,.92,1.82),(.76,.92,2.0),.062,g,col='wall',seg=24); cyl((.76,.92,2.0),(.76,.92,2.05),.075,iron,.05,col='wall',seg=24,bev=.006); cyl((.76,.92,1.79),(.76,.92,1.83),.082,iron,col='wall',seg=24,bev=.008); tor((.76,.92,2.1),.055,.006,iron,(90,0,0),'wall')
    for a in range(4): q=a*math.pi/2+.4; cyl((.76+.07*math.cos(q),.92+.07*math.sin(q),1.82),(.76+.07*math.cos(q),.92+.07*math.sin(q),2.01),.005,iron,col='wall',seg=8)
    # 告示牌：釘在牆上，比窗戶小
    box((.62,1.165,1.13),(.6,.025,.24),wood('sign','#b98d58','#e0b980',(3,3,9),.6,.15),.01,'wall',(0,-1.5,0)); text('夜間請輕聲',(.62,1.148,1.13),.105,bl.mat('ink',H('#3a1d14'),rough=.8),(90,-1.5,0),'Huninn-Regular.ttf',.003,'wall')
    for x in(.36,.88): ball((x,1.148,1.2),.009,iron,'wall',seg=10)
    # 地板上：登山鞋、水壺、頭燈
    for x,c in((-.66,'#8a5a30'),(0,'#d0587f'),(.62,'#3f7f8c')):
        for sx in(-1,1):
            s=S(c); s.box((0,-.02,0),(.062,.15,.045),.045,k=0); s.ell((0,.075,.075),(.06,.075,.09),k=.04); s.ell((0,.08,.15),(.038,.05,.05),op='sub',k=.015,col='#1c1411',ck=.01); s.box((0,-.02,-.045),(.068,.16,.018),.012,k=.004,col='#1a1715',ck=.004); [s.cap((-.035,-.06+i*.035,.05+i*.017),(.035,-.06+i*.035,.05+i*.017),.006,k=.003,col='#e9d9a8',ck=.003) for i in range(4)]
            sdf(s,(-.12,-.24,-.1),(.12,.2,.24),.01,3600,bl.mat('shoe',vcol=True,rough=.6,bump=(80,.2,3)),(x+sx*.085,-2.78+(.02 if sx>0 else 0),-.385),(0,0,sx*-4+x*6),1.,'set')
    b=S('#3f7fae'); b.cyl((0,0,0),.055,.13,.02,(90,0,0),k=0); b.cyl((0,0,.15),.035,.03,.01,(90,0,0),k=.01,col='#1c1c22',ck=.004); sdf(b,(-.1,-.1,-.2),(.1,.1,.24),.01,2500,bl.mat('bottle',vcol=True,rough=.25,coat=.5),(.335,-2.36,.135),(0,0,0),1.,'set')
    # 人：墊被、枕頭、棉被
    if people:
        import toybody as tb,sleepers as sl; sl.Lie.START=-2.30; sl.Lie.FL=lambda x,y: .075 if y>-1.42 else .0
        for i,k in enumerate(people):
            x=(i-(len(people)-1)/2)*W0; tb.futon(x,-1.42,.98,.635); p=getattr(sl,k)(x,.60,.075,HS); tb.pillow(x,.66,.165,.60,.42,.15,('#fff8ea','#ffeef2','#eef4fb')[i%3],('#f2b8a0','#f4a9c0','#a9c4e6')[i%3],p.M,HS)
        if len(people)==3 and people[0]=='fan' and people[1]=='zhen': tb.bowlnoodle(-.62,-1.80)
        print('\n'.join(sl.LOG),flush=True)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('nsky',g in 'NLF'); vis('msky',g=='M'); vis('dream',not real); vis('sheep',False)
    lm=bpy.data.materials['lampglass'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength']; lm.default_value=9. if g=='L' else 0.
    for m in bpy.data.materials:
        if m.name.startswith('moon'): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value={'N':5.,'M':14.}.get(g,0)
        if m.name.startswith('sky') or m.name.startswith('mt'): 
            for n in m.node_tree.nodes:
                if n.type=='EMISSION': n.inputs[1].default_value={'N':1.,'M':1.6}.get(g,0)
                if n.type=='BSDF_PRINCIPLED': n.inputs['Emission Strength'].default_value={'N':1.,'M':1.2}.get(g,0)
    if g=='N': bl.world((.03,.05,.13),.55); bl.area((-1.6,4.2,4.4),(0,-.3,0),.5,520,(.55,.7,1.)); bl.area((-2.6,-2.2,5.2),(0,-.2,0),2.2,95,(.42,.58,1.)); bl.area((2.8,.8,2.6),(0,.1,.2),1.2,26,(.6,.6,1.))
    if g=='L': bl.world((0,0,0),0); bl.area((.76,.86,1.86),(.3,-.6,0),.14,15,(1,.62,.28),name='lamp'); bl.area((.9,.2,2.7),(-.2,-.5,0),.5,9,(1,.66,.36))
    if g=='M': bl.world((.42,.5,.7),.42); bl.area((-1.9,5.4,3.1),(.2,-.6,.1),.4,1500,(1,.72,.42)); bl.area((0,-3,6),(0,-.3,0),3,120,(.8,.88,1))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-1.9,-3.2,4.6),(0,.1,.1),.7,330,(1,.8,.5)); bl.area((1.9,-2.6,4.9),(0,0,.1),.7,230,(1,.68,.5)); bl.area((0,3.6,3.6),(0,.2,.1),1.4,260,(1,.55,.4)); bl.area((0,-3.,-.1),(0,.2,.4),(2.6,.2),40,(1,.7,.35))
if __name__=='__main__':
    import bpy
    g=sys.argv[1] if len(sys.argv)>1 else 'N'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 16
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0])
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    if g[0]!='D': 
        pass
    camera(); bl.render(f'/tmp/s1_{g}.png')
