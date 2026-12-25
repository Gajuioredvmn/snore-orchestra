# 終樂章 音樂廳舞台：全團睡著；夢裡後牆打開，變成月亮、雲和羊群合唱團
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import headobj,pillow,cloth,CL,garment,upright; import s3
XS=(-.80,-.267,.267,.80); HS=.215; import toybody as tb,sleepers as sl,posing as ps
CAM=dict(at=(0,.40,.3),el=39,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','F']
Z2,Z3=.24,.50
R1=[('fan',-.78),('meng',-.26),('jie',.26),('ke',.78)]
R2=[('ba',-.92),('cai',-.55),('baby',-.185),('dog',.185),('du',.55),('ma',.92)]
R3=[('zhen',-1.02),('xia',-.69),('hu',-.37),('yao',.37),('fang',.69),('lai',1.02)]
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def cloud(x,y,z,s,seed,col='dream',c='#fdeedd'):
    r=np.random.default_rng(seed); k=S(c); k.ell((0,0,0),(.42,.22,.12),k=0)
    for i in range(16): a=r.uniform(0,6.28); d=r.uniform(.1,.42); k.ell((d*math.cos(a),d*.5*math.sin(a),r.uniform(-.02,.10)),r.uniform(.09,.17),k=.05)
    m=D.materials.get('cloud') or bl.mat('cloud',vcol=True,rough=1.,spec=.05,sheen=.5,sss=.3,sssr=(1,.7,.5),sssc=.08,bump=(14,.5,5)); return sdf(k,(-.75,-.5,-.3),(.75,.5,.35),.03,2600,m,(x,y,z),(0,0,r.uniform(-15,15)),s,col)
def dream(): # 夢：後牆打開是深紫夜空，巨大的月亮、薰衣草色雲海、羊群合唱團；地板變成夜色
    n=bl.node; q=D.materials.new('bigmoon'); q.use_nodes=True; nt=q.node_tree; nt.nodes.clear(); o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); tx=n(nt,'ShaderNodeTexNoise',inp={'Scale':1.5,'Detail':5,'Roughness':.55,'Distortion':.5}); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Object'],tx.inputs['Vector']); nt.links.new(tx.outputs[0],rp.inputs[0]); rp.color_ramp.elements[0].position=.38; rp.color_ramp.elements[1].position=.60; rp.color_ramp.elements[0].color=(*H('#eeb04a'),1); rp.color_ramp.elements[1].color=(*H('#ffdf92'),1); nt.links.new(rp.outputs[0],e.inputs[0]); e.inputs[1].default_value=1.05; nt.links.new(e.outputs[0],o.inputs[0]); ball((0,9.,-1.42),1.62,q,'dream',seg=72)
    q=D.materials.new('dsky'); q.use_nodes=True; nt=q.node_tree; nt.nodes.clear(); o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Object'],sp.inputs[0]); mr=n(nt,'ShaderNodeMapRange'); mr.inputs[1].default_value=-3.7; mr.inputs[2].default_value=-1.6; nt.links.new(sp.outputs[2],mr.inputs[0]); nt.links.new(mr.outputs[0],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H('#a3468f'),1); rp.color_ramp.elements[1].color=(*H('#17123f'),1); rp.color_ramp.elements.new(.5).color=(*H('#4a2c86'),1)
    v=n(nt,'ShaderNodeTexVoronoi',inp={'Scale':5.5}); lt=n(nt,'ShaderNodeMath',operation='LESS_THAN'); lt.inputs[1].default_value=.085; mx=n(nt,'ShaderNodeMix',data_type='RGBA'); nt.links.new(tc.outputs['Object'],v.inputs['Vector']); nt.links.new(v.outputs['Distance'],lt.inputs[0]); nt.links.new(lt.outputs[0],mx.inputs[0]); nt.links.new(rp.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(1.5,1.35,1.,1); nt.links.new(mx.outputs[2],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0])
    w=bl.mesh('skyp',[(-9,10.5,-9),(9,10.5,-9),(9,10.5,3),(-9,10.5,3)],[(0,1,2,3)],smooth=False,mat=q); put(w,'dream')
    r=np.random.default_rng(4)
    for j,(y,z,m,wd,c) in enumerate(((3.0,.50,9,3.0,'#a98bd0'),(3.74,.585,10,3.55,'#7d6cc4'),(4.7,.55,9,4.6,'#5a4fae'))):
        for i in range(m+1): cloud((i-m/2)*wd/m+r.uniform(-.05,.05),y+r.uniform(-.05,.05),z-.075,.60,j*20+i,c=c)
        if j<2:
            for i in range(m): sheep(((i-(m-1)/2)*wd/m,y-.03,z+.015),r.uniform(-10,10),int(r.integers(0,4)),.285*r.uniform(.93,1.06),'sheep')
    for x in(-1.36,1.36):
        for i in range(4): cloud(x+r.uniform(-.1,.1),-1.6+i*.95,.05+.1*(i>1),.6,90+i,c=('#8f78cc','#b48ad0')[i%2])
def dreamset(on): # 舞台木板：夢裡是午夜藍紫
    for nm,a,b in(('stage',('#7a4420','#c07f46'),('#231a5c','#5140a6')),('riser',('#4a2712','#8a5029'),('#1d1450','#40308a'))):
        m=D.materials.get(nm)
        if m: k=[q for q in m.node_tree.nodes if q.type=='VALTORGB'][0].color_ramp.elements; c=b if on else a; k[0].color=(*H(c[0]),1); k[1].color=(*H(c[1]),1)
def back(k,x,y,z,sc,L,hw,c1,seed,yaw=0,roll=0,belly=1.):
    o,M,zz,P=tb.sleeper(k,x,y,z+.305*sc/.285,sc,hw,L,dict(p=11,q=3,c=[c1,'#e6b84a','#fff4d6',c1],cb='#fff6e4',s=seed),PJ5.get(k,'#ffe9c4'),tb.SK[k],yaw=yaw,roll=roll,belly=belly,seed=seed,z0=z,body=.115,feet=False,b=.10); tb.pillow(x,y+.05*sc/.285,z+.085*sc/.285,.58*sc/.285,.38*sc/.285,.13*sc/.285,'#fff6ea',None,M,sc)
PJ5=dict(ba='#f7f4ee',cai='#d9b8e6',baby='#bfe3f2',dog='#e8b06c',du='#bcd8f2',ma='#8fc7a4',zhen='#ffe0a8',xia='#c9d7ee',hu='#9fae74',yao='#9fae74',fang='#9fae74',lai='#cdd6e6')
def build(ppl=True):
    fl=wood('stage','#7a4420','#c07f46',(1.2,16,16),.22,.05); fl.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.6; dk=wood('riser','#4a2712','#8a5029',(1.4,14,14),.35,.12); g=gold('sgold'); vr=velvet('svel','#6d0f1e')
    for i in range(-14,15): box((i*.24,-1.5,-.03),(.238,4.0,.06),fl,.003,'set')
    for (y0,y1,z) in((.46,1.52,Z2),(1.52,2.62,Z3)): box((0,(y0+y1)/2,z/2),(5,y1-y0,z),dk,.012,'set'); box((0,y0+.012,z-.012),(5,.03,.03),g,.008,'set'); [box((i*.5,y0-.004,z/2),(.42,.014,z*.52),bl.mat('rp',H('#2f1609'),rough=.5) if i==-5 else D.materials['rp'],.008,'set') for i in range(-5,6)]
    # 床墊
    for x in XS: box((x,-.80,.045),(.515,2.20,.09),vr,.035,'set',seg=4); box((x,-.80,.012),(.528,2.22,.022),g,.006,'set')
    for k,x in R2: box((x,.97,Z2+.035),(.350,.98,.07),vr,.028,'set',seg=3)
    for k,x in R3: box((x,2.03,Z3+.032),(.318,.92,.065),vr,.026,'set',seg=3)
    if ppl:
        sl.Lie.START=-2.05; sl.Lie.FL=lambda x,y: .09 if y>-1.90 else .0
        for i,(k,x) in enumerate(R1): p=getattr(sl,k+'5')(XS[i],0,.09,HS); f=HS/.285; tb.pillow(XS[i],.055*f,.09+.085*f,.60*f,.42*f,.14*f,'#fff6ea','#e6b84a',p.M,HS)
        C=dict(ba='#c23a4c',cai='#8d57a0',baby='#f0c14a',dog='#c98a4a',du='#5a93cf',ma='#d85a86',zhen='#d86aa6',xia='#3fa59c',hu='#7d8c56',yao='#8a9460',fang='#a29c5a',lai='#5a72a8')
        for i,(k,x) in enumerate(R2): back(k,x,1.10,Z2+.07,.168 if k!='baby' else .150,.42,.166,C[k],10+i,yaw=(6,-5,4,-6,5,-6)[i],roll=(4,-3,3,-4,3,-4)[i])
        for i,(k,x) in enumerate(R3): back(k,x,2.13,Z3+.065,.152,.38,.150,C[k],20+i,yaw=(6,-5,4,-6,5,-6)[i],roll=(-4,3,-3,4,-3,4)[i])
        # 班長站著睡：靠在譜架後面，兩手垂著
        o,M=tb.headobj('yan',(0,2.12,1.16),.178,R=upright(13,5,0)); q_=S('#6f7d4c'); y0=2.15; q_.ell((0,y0,.66),(.150,.115,.20),k=0); q_.cap((-.105,y0,.875),(.105,y0,.875),.070,k=.05); q_.ell((0,y0,.56),(.145,.115,.12),k=.04); r=np.random.default_rng(5)
        for q in(-1,1): q_.cap((q*.150,y0,.865),(q*.185,y0-.01,.70),.047,.043,k=.02); q_.cap((q*.185,y0-.01,.70),(q*.180,y0-.035,.565),.043,.036,k=.015); q_.ell((q*.180,y0-.040,.530),(.034,.036,.042),k=.008,col=tb.SK['yan'],ck=.003); q_.box((q*.042,y0-.105,.925),(.036,.010,.022),.006,(24,0,q*-18),k=.005,col='#5f6d40',ck=.003)
        s3.camo(q_,[(.19*math.sin(a),y0-.13*math.cos(a),r.uniform(.45,.95)) for a in r.uniform(-1.8,1.8,60)],r,.42); tb.sdact('bust_yan',q_,(-.27,y0-.22,Z3),(.27,y0+.18,1.0),.0092,4200)
        print('\n'.join(sl.LOG),flush=True)
    # 指揮台：譜架、總譜、竹筷
    ir=bl.mat('blkm',H('#1a1a1e'),rough=.35,metal=.6); box((0,-3.0,.10),(1.0,.8,.26),dk,.02,'set'); box((0,-2.99,.235),(.96,.76,.02),velvet('pod','#7a1222'),.006,'set'); cyl((0,-2.72,.2),(0,-2.66,.82),.016,ir,col='set',seg=14); box((0,-2.66,.86),(.62,.022,.34),ir,.01,'set',(-52,0,0)); pp=bl.mat('score',H('#f3ead2'),rough=.85); 
    for q in(-1,1): box((q*.142,-2.682,.880),(.28,.010,.30),pp,.003,'set',(-52,0,0))
    nk=bl.mat('noteink',H('#2b2320'),rough=.9); R=np.array(sculpt.rot(-52,0,0)); r=np.random.default_rng(3)
    for q in(-1,1):
        for st in range(4):
            for l in range(5): p=R@np.array((q*.142,-.0065,.105-st*.066-l*.0085))+np.array((0,-2.682,.880)); box(tuple(p),(.24,.0008,.0012),nk,0,'set',(-52,0,0))
            for i in range(7): p=R@np.array((q*.142-.10+i*.034,-.0070,.105-st*.066-r.uniform(0,.034)))+np.array((0,-2.682,.880)); box(tuple(p),(.0085,.001,.0065),nk,0,'set',(-52,0,0))
    # 後牆：木音牆、管風琴
    pn=wood('hpan','#5a2f14','#a4662f',(7,7,1.2),.4,.15); [box((i*.42,3.05+.10*math.cos(i*.5),1.6),(.40,.08,3.0),pn,.02,'wall',(0,0,(-1)**i*7)) for i in range(-7,8)]; box((0,2.86,.62),(5,.5,.24),dk,.015,'wall'); box((0,2.62,.745),(5,.03,.03),g,.008,'wall')
    pm=bl.mat('pipe',H('#c9c3ae'),rough=.22,metal=1.,bump=(6,.03,2))
    for i in range(-15,16): h=.75+.55*(1-abs(i)/15)+.12*(i%2); rr=.034; cyl((i*.082,2.86,.74),(i*.082,2.86,.74+h),rr,pm,col='wall',seg=18); cyl((i*.082,2.86,.74),(i*.082,2.86,.78),rr*1.12,g,col='wall',seg=18); box((i*.082,2.826,.90),(.030,.012,.045),bl.mat('mouth',H('#1a120c'),rough=.6) if i==-15 else D.materials['mouth'],.003,'wall')
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('dream',not real); vis('sheep',False); dreamset(not real)
    if g=='N': bl.world((.05,.06,.14),.55); bl.area((-1.8,3.2,5.2),(0,-.3,.2),.6,330,(.5,.62,1.)); [setattr(o,'visible_glossy',False) for o in bpy.data.objects if o.type=='LIGHT']; bl.area((-2.4,-3.0,5.4),(0,0,.2),2.4,130,(.44,.58,1.)); bl.area((2.8,.8,3.0),(0,.1,.3),1.2,40,(.6,.6,1.))
    if g=='L': bl.world((0,0,0),0); [bl.area((x,-1.2,6.4),(x*.5,y,.2),.22,e,(1,.80,.52)) for x,y,e in((-2.2,-.5,170),(2.2,-.1,120),(0,1.5,95))]; bl.area((0,4.0,4.6),(0,.4,.4),1.6,120,(1,.6,.35))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.10,.05,.08),.4); bl.area((-2.0,-3.2,5.2),(0,.2,.2),.6,400,(1,.8,.5)); bl.area((2.0,-2.6,5.6),(0,.2,.2),.8,320,(1,.68,.5)); bl.area((0,5.6,5.0),(0,.4,.3),2.2,560,(1,.72,.42)); bl.area((0,-3.3,.1),(0,.2,.5),(2.6,.2),40,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s5_{g}.png')
