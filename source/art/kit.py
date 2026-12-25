# 場景零件：木板、布、燈、羊、觀眾席
import bpy,numpy as np,math,mathutils,sys,json,os
sys.path.insert(0,'/home/claude/snore/art'); import bl,sculpt,hload,morph
from sculpt import S,hexc
V3=mathutils.Vector; D=bpy.data; FONT='/home/claude/dl/fonts/'
H=hexc
def coll(n):
    c=D.collections.get(n) or D.collections.new(n)
    if c.name not in bpy.context.scene.collection.children: bpy.context.scene.collection.children.link(c)
    return c
def put(o,c=None):
    if c:
        for q in list(o.users_collection): q.objects.unlink(o)
        coll(c).objects.link(o)
    return o
def box(c,s,mt,bev=.012,col=None,rot=(0,0,0),seg=2,name='box'):
    x,y,z=[q/2 for q in s]; v=[(a,b,d) for a in(-x,x) for b in(-y,y) for d in(-z,z)]; f=[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]
    o=bl.mesh(name,v,f,smooth=False,mat=mt); o.location=c; o.rotation_euler=[math.radians(r) for r in rot]
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=seg; m.limit_method='ANGLE'
    return put(o,col)
def cyl(a,b,r,mt,r2=None,seg=20,col=None,bev=0,name='cyl'):
    a,b=V3(a),V3(b); h=(b-a).length; r2=r if r2 is None else r2; v=[];f=[]
    for k,(z,q) in enumerate(((0,r),(h,r2))): v+=[(q*math.cos(2*math.pi*i/seg),q*math.sin(2*math.pi*i/seg),z) for i in range(seg)]
    f=[(i,(i+1)%seg,seg+(i+1)%seg,seg+i) for i in range(seg)]+[tuple(range(seg))[::-1],tuple(range(seg,2*seg))]
    o=bl.mesh(name,v,f,smooth=True,mat=mt); 
    for p in o.data.polygons:
        if len(p.vertices)>4: p.use_smooth=False
    o.location=a; o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    if bev: m=o.modifiers.new('b','BEVEL'); m.width=bev; m.segments=2; m.limit_method='ANGLE'
    return put(o,col)
def ball(c,r,mt,col=None,sc=(1,1,1),name='ball',seg=28):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=c,segments=seg,ring_count=seg*2//3); o=bpy.context.object; o.scale=sc; o.data.materials.append(mt); o.data.polygons.foreach_set('use_smooth',np.ones(len(o.data.polygons),bool)); o.name=name; return put(o,col)
def tor(c,R,r,mt,rot=(0,0,0),col=None,seg=40):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=c,rotation=[math.radians(q) for q in rot],major_segments=seg,minor_segments=12); o=bpy.context.object; o.data.materials.append(mt); o.data.polygons.foreach_set('use_smooth',np.ones(len(o.data.polygons),bool)); return put(o,col)
def curve(pts,r,mt,col=None,cyc=False,name='curve',poly=False):
    c=D.curves.new(name,'CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=3; s=c.splines.new('POLY' if poly else 'NURBS'); s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts): p.co=(*q,1)
    if not poly: s.use_endpoint_u=True; s.order_u=min(4,len(pts))
    s.use_cyclic_u=cyc; o=D.objects.new(name,c); bpy.context.collection.objects.link(o); c.materials.append(mt); return put(o,col)
def text(t,c,size,mt,rot=(90,0,0),font='Huninn-Regular.ttf',ext=.004,col=None,align='CENTER',bev=0,lh=1.):
    k=D.curves.new('t','FONT'); k.body=t; k.font=D.fonts.load(FONT+font,check_existing=True); k.size=size; k.extrude=ext; k.align_x=align; k.align_y='CENTER'; k.bevel_depth=bev; k.space_line=lh; o=D.objects.new('t',k); bpy.context.collection.objects.link(o); o.location=c; o.rotation_euler=[math.radians(q) for q in rot]; k.materials.append(mt); return put(o,col)
def sdf(s,lo,hi,h,faces,mt,loc=(0,0,0),rot=(0,0,0),sc=1.,col=None,name='sdf',ao=0):
    m=s.mesh(lo,hi,h,faces,ao=ao); o=bl.mesh(name,m['v'],m['f'],m['c'],mat=mt); o.location=loc; o.rotation_euler=[math.radians(q) for q in rot]; o.scale=(sc,)*3 if not hasattr(sc,'__len__') else sc; return put(o,col)
def dup(o,loc,rot=None,sc=None,col=None):
    q=D.objects.new(o.name,o.data); q.location=loc; q.rotation_euler=o.rotation_euler if rot is None else [math.radians(a) for a in rot]; q.scale=o.scale if sc is None else ((sc,)*3 if not hasattr(sc,'__len__') else sc)
    for m in o.modifiers: n=q.modifiers.new(m.name,m.type); [setattr(n,p.identifier,getattr(m,p.identifier)) for p in m.bl_rna.properties if not p.is_readonly and p.identifier!='name']
    coll(col or o.users_collection[0].name).objects.link(q) if (col or o.users_collection[0].name!='Collection' and o.users_collection[0]!=bpy.context.scene.collection) else bpy.context.scene.collection.objects.link(q); return q
# ---- 材質 ----
def wood(name,a,b,sc=(1.2,14,14),rough=.55,bump=.25,seed=0.):
    m=D.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']; n=bl.node
    tc=n(nt,'ShaderNodeTexCoord'); mp=n(nt,'ShaderNodeMapping'); mp.inputs['Scale'].default_value=sc; mp.inputs['Location'].default_value=(seed,seed*2.3,0); oi=n(nt,'ShaderNodeObjectInfo'); add=n(nt,'ShaderNodeVectorMath',operation='ADD'); rs=n(nt,'ShaderNodeVectorMath',operation='SCALE'); rs.inputs[3].default_value=37.
    nt.links.new(oi.outputs['Random'],rs.inputs[0]); nt.links.new(tc.outputs['Object'],add.inputs[0]); nt.links.new(rs.outputs[0],add.inputs[1]); nt.links.new(add.outputs[0],mp.inputs[0])
    t=n(nt,'ShaderNodeTexNoise',inp={'Scale':1.6,'Detail':7,'Roughness':.62,'Distortion':.8}); nt.links.new(mp.outputs[0],t.inputs['Vector']); r=n(nt,'ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.72; r.color_ramp.elements[0].color=(*H(a),1); r.color_ramp.elements[1].color=(*H(b),1); nt.links.new(t.outputs[0],r.inputs[0])
    hs=n(nt,'ShaderNodeHueSaturation'); mr=n(nt,'ShaderNodeMapRange'); mr.inputs[3].default_value=.72; mr.inputs[4].default_value=1.18; nt.links.new(oi.outputs['Random'],mr.inputs[0]); nt.links.new(mr.outputs[0],hs.inputs['Value']); nt.links.new(r.outputs[0],hs.inputs['Color']); nt.links.new(hs.outputs[0],p.inputs['Base Color'])
    bp=n(nt,'ShaderNodeBump',inp={'Strength':bump,'Distance':.02}); nt.links.new(t.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],p.inputs['Normal']); p.inputs['Roughness'].default_value=rough; return m
def weave(name,a,b,sc=60,rough=.8,bump=.4,sheen=.3,axis=None):
    m=D.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']; n=bl.node; tc=n(nt,'ShaderNodeTexCoord'); w1=n(nt,'ShaderNodeTexWave',inp={'Scale':sc,'Distortion':.6,'Detail':1}); w2=n(nt,'ShaderNodeTexWave',inp={'Scale':sc,'Distortion':.6,'Detail':1}); w2.bands_direction='Y'; mx=n(nt,'ShaderNodeMath',operation='MULTIPLY'); [nt.links.new(tc.outputs['Object'],w.inputs[0]) for w in(w1,w2)]; nt.links.new(w1.outputs[1],mx.inputs[0]); nt.links.new(w2.outputs[1],mx.inputs[1])
    ns=n(nt,'ShaderNodeTexNoise',inp={'Scale':3.,'Detail':4}); nt.links.new(tc.outputs['Object'],ns.inputs['Vector']); mm=n(nt,'ShaderNodeMath',operation='ADD'); nt.links.new(mx.outputs[0],mm.inputs[0]); nt.links.new(ns.outputs[0],mm.inputs[1]); r=n(nt,'ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=1.1; r.color_ramp.elements[0].color=(*H(a),1); r.color_ramp.elements[1].color=(*H(b),1); nt.links.new(mm.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],p.inputs['Base Color'])
    bp=n(nt,'ShaderNodeBump',inp={'Strength':bump,'Distance':.006}); nt.links.new(mx.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],p.inputs['Normal']); p.inputs['Roughness'].default_value=rough; p.inputs['Sheen Weight'].default_value=sheen; p.inputs['Specular IOR Level'].default_value=.2; return m
def velvet(name,c): return bl.mat(name,H(c),rough=.75,spec=.15,sheen=1.,bump=(60,.15,3))
def gold(name='gold'): return bl.mat(name,H('#d9a441'),rough=.28,metal=1.,bump=(40,.05,3))
# ---- 羊 ----
def sheep_meshes():
    out=[]; rng=np.random.default_rng(1)
    for hat in range(4):
        w=S('#f3ead9'); w.ell((0,.32,0),(.34,.36,.3),k=0)
        for i in range(46):
            d=rng.normal(size=3); d/=np.linalg.norm(d); d[1]=abs(d[1])*.9-.25 if i%3 else d[1]; w.ell(np.array((0,.34,0))+d*np.array((.33,.34,.28)),rng.uniform(.1,.145),k=.03)
        for i in range(9): a=i/9*6.283; w.ell((.14*math.cos(a),.86+.03*math.sin(a*2),.08+.12*math.sin(a)),.085,k=.03)
        f=S('#4a3b3a' if hat%2 else '#e9c9a8'); f.ell((0,.68,.12),(.2,.21,.2),k=0); f.ell((0,.6,.27),(.135,.12,.14),k=.08,col='#6b5553' if hat%2 else '#f2dcc4',ck=.06); f.ell((.27,.71,.04),(.13,.05,.075),(0,0,-18),k=.04,mir=1)
        f.ell((.035,.62,.405),(.012,.016,.02),op='sub',k=.01,mir=1,col='#2a1a1a',ck=.01); f.ell((.08,.735,.29),(.045,.052,.03),k=.004,mir=1,col='#fbfaf4',ck=.004); f.ell((.078,.73,.32),(.02,.026,.014),k=.002,mir=1,col='#120d10',ck=.003)
        bow='#b01f33' if hat!=2 else '#1b1c24'; f.ell((.075,.42,.31),(.085,.055,.035),(0,0,14),k=.01,mir=1,col=bow,ck=.004); f.ell((0,.42,.33),(.03,.034,.03),k=.006,col=bow,ck=.004)
        if hat==1: f.cyl((0,.98,.04),.2,.012,.01,k=0,col='#17161d',ck=.002); f.cyl((0,1.1,.04),.13,.12,.02,k=0,col='#17161d',ck=.002); f.cyl((0,1.01,.04),.135,.02,.005,k=0,col='#b01f33',ck=.002)
        if hat==2: f.tor((.08,.735,.33),.07,.07,.01,1,k=0,col='#d9a441',ck=.002); f.tor((-.08,.735,.33),.07,.07,.01,1,k=0,col='#d9a441',ck=.002)
        if hat==3: f.ell((.14,.98,.06),(.09,.07,.06),(0,0,30),k=0,col='#e8508a',ck=.002); f.ell((.27,.92,.06),(.08,.06,.05),(0,0,-20),k=.0,col='#e8508a',ck=.002)
        out.append((w,f))
    return out
_sh=None
def sheep(loc,rot=0,k=0,sc=.3,col=None,tilt=0):
    global _sh
    if _sh is None:
        wm=bl.mat('wool',vcol=True,rough=.95,spec=.1,sheen=.6,sss=.15,sssr=(.6,.5,.4),sssc=.03,bump=(38,.9,5)); fm=bl.mat('shf',vcol=True,rough=.5,spec=.4,sss=.1,sssc=.03); _sh=[]
        for w,f in sheep_meshes(): _sh.append((sdf(w,(-.75,-.2,-.6),(.75,1.2,.6),.022,7000,wm,col='_src'),sdf(f,(-.75,.1,-.5),(.75,1.4,.6),.013,6000,fm,col='_src')))
        coll('_src').hide_render=True
    for o in _sh[k%4]: dup(o,loc,(90+tilt,0,rot),sc,col)
# ---- 觀眾席（夢裡）----
def hall(col='dream',shc='sheep',y0=1.42,z0=0.,rows=6,n=9,w=3.4,dy=.5,dz=.34,seed=3):
    red=velvet('seat','#c4283a'); g=gold('hgold'); wd=wood('hwood','#3a1510','#7a3320',(3,3,1),.35); dk=velvet('hfloor','#4a0d16'); rng=np.random.default_rng(seed); seats=[]
    cx,cy=0.,y0-4.2
    for r in range(rows):
        R=4.2+r*dy; z=z0+r*dz; a0=math.asin(min(.98,w*.62/R)); N=48; v=[];f=[]
        for i in range(N+1):
            a=-a0*1.35+2.7*a0*i/N; 
            for q,(rr,zz) in enumerate(((R-.02,z-.6),(R-.02,z),(R+dy,z),(R+dy,z+dz))): v.append((cx+rr*math.sin(a),cy+rr*math.cos(a),zz))
        for i in range(N):
            for q in range(3): f.append((i*4+q,i*4+4+q,i*4+5+q,i*4+1+q))
        put(bl.mesh('step',v,f,smooth=False,mat=dk),col)
        if r==0: curve([(cx+(R-.03)*math.sin(a),cy+(R-.03)*math.cos(a),z+.02) for a in np.linspace(-a0*1.3,a0*1.3,40)],.03,g,col)
        else: curve([(cx+(R-.02)*math.sin(a),cy+(R-.02)*math.cos(a),z+.01) for a in np.linspace(-a0*1.3,a0*1.3,40)],.012,g,col)
        m=n+r
        for i in range(m):
            a=(i-(m-1)/2)*(.44/R); x,y=cx+(R+.24)*math.sin(a),cy+(R+.24)*math.cos(a); rz=-math.degrees(a)
            b=S('#8c1322'); 
            if i==0 and r==0:
                b.box((0,.22,.035),(.17,.22,.05),.07,k=0); b.box((0,.02,-.16),(.18,.05,.17),.05,k=.02); hall.seat=sdf(b,(-.3,-.1,-.4),(.3,.55,.12),.02,2200,red,col='_src'); fr=S('#d9a441'); fr.box((0,.22,.02),(.205,.255,.03),.07,k=0); hall.fr=sdf(fr,(-.3,-.1,-.1),(.3,.55,.12),.02,1500,g,col='_src'); coll('_src').hide_render=True
            for o in(hall.seat,hall.fr): dup(o,(x,y,z),(90,0,rz),1.,col)
            seats.append((x-.0*math.sin(a),y-.16*math.cos(a),z+.05,rz)); 
    for i,(x,y,z,rz) in enumerate(seats): sheep((x,y,z),rz+rng.uniform(-10,10),int(rng.integers(0,4)),.33*rng.uniform(.93,1.06),shc)
    return seats
def curtain(x0,x1,y,z0,z1,c='#8c1322',col='dream',folds=9,amp=.05,gather=0):
    nx,nz=folds*14,24; v=[];f=[]
    for j in range(nz+1):
        t=j/nz
        for i in range(nx+1): u=i/nx; X=x0+(x1-x0)*u; v.append((X+gather*(1-t)**2*(x0-X),y+amp*(.6+.4*(1-t))*math.sin(u*folds*2*math.pi+.4*math.sin(t*3)),z0+(z1-z0)*t))
    for j in range(nz):
        for i in range(nx): a=j*(nx+1)+i; f.append((a,a+1,a+nx+2,a+nx+1))
    return put(bl.mesh('curtain',v,f,mat=velvet('cur','%s'%c) if not D.materials.get('cur') else D.materials['cur']),col)
