# 第二樂章 末班區間車
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import garment,upright,hand,headobj,fabric
HS=.235; XS=(-.81,-.27,.27,.81); SEAT=.435
CAM=dict(at=(0,-.1,1.06),el=9,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']; WIN='glass'
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=.75,z0=.78,rows=7,n=9,w=3.8); curtain(-2.0,-1.0,.62,0,3.9,gather=.62); curtain(2.0,1.0,.62,0,3.9,gather=.62)
WHO=None
def people():
    import sleepers as sl
    sl.lai(-.81,SEAT,HS); sl.cai(-.27,SEAT,HS*.95); sl.du(.27,SEAT,HS*.97); sl.ke(.81,SEAT,HS*1.04); print('\n'.join(sl.LOG),flush=True)
def build(ppl=True):
    vin=wood('vinyl','#46544f','#7f8f86',(34,34,34),.32,.04); vin.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.35
    yl=bl.mat('yl',H('#d9a526'),rough=.5,bump=(30,.2,2)); st=bl.mat('steel',H('#aeb6bd'),rough=.24,metal=1.,bump=(8,.03,2)); al=bl.mat('alu',H('#9aa3a9'),rough=.4,metal=.9); cr=bl.mat('cream',H('#e3dcc8'),rough=.45,bump=(60,.05,2)); crd=bl.mat('creamd',H('#b9b29c'),rough=.5); blk=bl.mat('rub',H('#17181c'),rough=.6)
    sb=weave('seatb','#123f55','#2f8296',70,.85,.4,.5); sb2=weave('seatb2','#0f3547','#276c80',70,.85,.4,.5)
    box((0,-3.3,-.03),(7,7.4,.06),vin,0,'set'); box((0,-2.15,.003),(7,.09,.008),yl,.003,'set')
    for i in range(-2,6): x=(i-1.5)*.54; box((x,-.17,.36),(.533,.60,.15),sb if i%2 else sb2,.055,'set',seg=4); box((x,.17,.78),(.533,.13,.64),sb if i%2 else sb2,.055,'set',(-7,0,0),seg=4)
    box((0,-.33,.145),(5,.05,.27),st,.012,'set'); [box((i*.09,-.358,.155),(.05,.012,.13),blk,.004,'set') for i in range(-22,23) if i%6]; box((0,-.36,.283),(5,.05,.025),al,.008,'set')
    # 牆、窗
    box((0,.32,.62),(6,.08,1.25),cr,.01,'wall'); box((0,.32,2.62),(6,.08,.95),cr,.01,'wall'); 
    for x in(-2.6,2.6): box((x,.32,1.7),(2.6,.08,.95),cr,.01,'wall')
    g=bl.mat('glassm',(.004,.005,.008),rough=.06,spec=.6,emit=(1,.95,.86),est=0.); box((0,.40,1.70),(2.62,.01,.95),g,0,'wall',name='glass')
    for z in(1.24,2.15): box((0,.285,z),(2.7,.09,.05),al,.016,'wall')
    for x in(-1.32,0,1.32): box((x,.285,1.695),(.055,.09,.93),al,.016,'wall')
    for x,h in((-.66,.07),(.66,.05)): box((x,.30,2.12-h/2),(1.22,.02,h),bl.mat('blind',H('#c9b98d'),rough=.8,bump=(90,.3,2)),.004,'wall'); cyl((x-.61,.292,2.12-h),(x+.61,.292,2.12-h),.014,al,col='wall',seg=12)
    # 行李架
    for y in(.18,.02,-.14): cyl((-3,y,2.42),(3,y,2.42),.013,st,col='wall',seg=12)
    cyl((-3,-.2,2.45),(3,-.2,2.45),.022,st,col='wall',seg=16)
    for x in(-1.35,-.45,.45,1.35): box((x,.04,2.40),(.03,.5,.022),st,.006,'wall'); box((x,.25,2.32),(.03,.06,.2),st,.008,'wall')
    # 架上：茄芷袋、紙箱、皮箱、粉紅兔包
    m=bpy.data.materials.new('bagst'); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']; tc=bl.node(nt,'ShaderNodeTexCoord'); sx=bl.node(nt,'ShaderNodeSeparateXYZ'); mt=bl.node(nt,'ShaderNodeMath',operation='MULTIPLY'); mt.inputs[1].default_value=9.; fr=bl.node(nt,'ShaderNodeMath',operation='FRACT'); rp=bl.node(nt,'ShaderNodeValToRGB'); rp.color_ramp.interpolation='CONSTANT'; e=rp.color_ramp.elements; e[0].color=(*H('#c4283a'),1); e[1].position=.3; e[1].color=(*H('#2f8a52'),1); [setattr(rp.color_ramp.elements.new(a),'color',(*H(c),1)) for a,c in((.36,'#2b55a8'),(.7,'#e8e2cf'),(.76,'#c4283a'))]
    nt.links.new(tc.outputs['Object'],sx.inputs[0]); nt.links.new(sx.outputs[0],mt.inputs[0]); nt.links.new(mt.outputs[0],fr.inputs[0]); nt.links.new(fr.outputs[0],rp.inputs[0]); nt.links.new(rp.outputs[0],p.inputs['Base Color']); p.inputs['Roughness'].default_value=.45
    box((-.86,.02,2.57),(.42,.26,.27),m,.03,'wall',(0,0,3)); [curve([(-.86+q*.1,-.09,2.69),(-.86+q*.08,-.10,2.80),(-.86-q*.08,-.10,2.80),(-.86-q*.1,-.09,2.69)],.011,bl.mat('hd',H('#c4283a'),rough=.4),'wall') for q in(1,)]
    cb=wood('card','#a67c4b','#caa06a',(4,4,20),.8,.1); box((-.28,.04,2.545),(.36,.28,.22),cb,.006,'wall',(0,0,-4)); box((-.28,.04,2.547),(.05,.29,.225),bl.mat('tape',H('#d8c08c'),rough=.3),.002,'wall',(0,0,-4))
    lt=wood('leather','#4a2416','#7d4327',(5,5,5),.4,.2); box((.26,.03,2.555),(.46,.26,.24),lt,.03,'wall',(0,0,2),seg=4); [box((.26+q*.14,-.105,2.555),(.03,.012,.245),bl.mat('strap',H('#2c140c'),rough=.5),.004,'wall') for q in(-1,1)]; curve([(.2,-.105,2.60),(.21,-.145,2.63),(.31,-.145,2.63),(.32,-.105,2.60)],.012,lt,'wall')
    b=S('#f29ab4'); b.ell((0,0,.12),(.12,.10,.13),k=0); b.ell((0,-.01,.30),(.10,.09,.09),k=.02); [b.cap((q*.045,0,.36),(q*.075,.02,.52),.028,.032,k=.02) for q in(-1,1)]; b.ell((.034,-.092,.315),(.011,.008,.015),k=.002,mir=1,col='#1b1216',ck=.002); b.ell((0,-.10,.285),(.013,.01,.009),k=.004,col='#d2466a',ck=.002); b.ell((0,-.085,.12),(.075,.03,.08),k=.01,col='#fbdbe4',ck=.01); [b.ell((q*.1,-.05,.03),(.045,.06,.04),k=.02) for q in(-1,1)]; sdf(b,(-.2,-.2,-.03),(.2,.16,.58),.012,5000,bl.mat('plush',vcol=True,rough=.95,sheen=.7,bump=(60,.6,4)),(.82,.0,2.435),(0,0,-8),.92,'wall')
    # 廣告
    def ad(x,w,c,t1,t2,ink,z=2.288): box((x,.27,z),(w,.012,.205),bl.mat('ad'+c,H(c),rough=.35),.003,'wall'); im=bl.mat('ink'+ink+c,H(ink),rough=.5); text(t1,(x,.262,z+.033),.078,im,(90,0,0),'Huninn-Regular.ttf',.001,'wall'); text(t2,(x,.262,z-.058),.043,im,(90,0,0),'Huninn-Regular.ttf',.001,'wall')
    ad(-.90,.74,'#f0c94a','好眠枕頭','買一送一　躺了再說','#5a2314'); ad(0,.76,'#2f6f8f','您上次睡飽','是什麼時候？','#f6f0dc'); ad(.90,.74,'#e7e0d0','遺失物招領','髮捲一個、假牙半副','#2a3350')
    # 天花板與燈
    box((0,-3,3.10),(7,6.8,.05),cr,.0,'wall'); lm=bl.mat('tube',(1,1,1),emit=(.93,1.,.95),est=6.); box((0,-1.25,3.055),(7,.17,.03),lm,.006,'wall',name='tube'); [box((0,y,3.06),(7,.03,.05),al,.006,'wall') for y in(-1.36,-1.14)]; [box((i*.8+.4,-.55,3.065),(.6,.16,.02),crd,.006,'wall') for i in range(-4,4)]
    cyl((-3,-.78,2.97),(3,-.78,2.97),.018,st,col='wall',seg=14); [cyl((x,-.78,2.97),(x,-.78,3.08),.012,st,col='wall',seg=10) for x in(-1.62,-.54,.54,1.62)]
    # 直桿
    for x in(-1.24,1.24): cyl((x,-.52,0),(x,-.52,3.08),.024,st,col='set',seg=18)
    # 地上：公事包、蔥袋、書包、報紙
    
    np_=bl.mat('paper',H('#d8d2c0'),rough=.9); box((-.02,-2.72,.008),(.52,.36,.010),np_,.003,'set',(0,0,14)); text('全場睡著\n指揮站著',(-.06,-2.70,.015),.085,bl.mat('nink',H('#24201f'),rough=.9),(0,0,14),'NotoSerifTC-VF.ttf' if 0 else 'YujiBoku-Regular.ttf',.0005,'set'); [box((.12+.012*i*0,-2.66-.035*i,.0145),(.16,.006,.001),bl.mat('nl',H('#7d776a'),rough=.9),0,'set',(0,0,14)) for i in range(5)]
    if ppl: (WHO or people)()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('dream',not real); vis('sheep',False)
    bpy.data.materials['tube'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=7. if g=='L' else 0.; bpy.data.materials['glassm'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=2.2 if g=='M' else 0.
    gl=bpy.data.objects.get('glass')
    if g=='N': bl.world((.04,.06,.14),.35); bl.area((-.5,3.4,2.9),(0,-.6,.6),(2.4,.8),260,(.5,.66,1.)); bl.area((-1.5,-4.,4.4),(0,-.3,.9),1.8,150,(.5,.63,1.)); 
    if gl: gl.hide_render=(g=='N') # 夜光從窗外進來
    if g=='L': bl.world((.8,1.,.92),.05); bl.area((0,-1.25,3.0),(0,-1.0,0),(3.4,.16),62,(.92,1.,.94)); bl.area((0,-3.6,3.0),(0,-.4,.8),(3.4,.16),46,(.95,1.,.94))
    if g=='M': bl.world((.8,.85,.95),.18); bl.area((.4,3.2,2.3),(0,-.6,.7),(3.,1.),330,(1.,.93,.8)); bl.area((0,-5,3.6),(0,0,1),2.4,150,(1.,.95,.86))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.4,-5.2,3.8),(0,.0,1.0),.7,420,(1,.8,.5)); bl.area((2.3,-4.6,4.1),(0,0,1.),.7,300,(1,.68,.5)); bl.area((0,3.2,4.4),(0,.1,1.2),1.5,260,(1,.55,.4)); bl.area((0,-3.2,.05),(0,-.2,.9),(2.8,.2),40,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s2_{g}.png')
