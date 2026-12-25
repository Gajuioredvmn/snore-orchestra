# Blender 輔助：網格、材質、燈、算圖
import bpy,numpy as np,math,mathutils,time,os
V3=mathutils.Vector
def reset(samples=48,res=(480,480),threads=2):
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=samples; c.use_denoising=True
    try: c.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print(e)
    c.max_bounces=5; c.diffuse_bounces=3; c.glossy_bounces=2; c.transmission_bounces=4; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.sample_clamp_indirect=4
    s.render.resolution_x,s.render.resolution_y=res; s.render.threads_mode='FIXED'; s.render.threads=threads; s.view_settings.view_transform='AgX'; s.render.film_transparent=False
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; return s
def world(col,st=1.):
    b=bpy.context.scene.world.node_tree.nodes.get('Background'); b.inputs[0].default_value=(*col,1); b.inputs[1].default_value=st
def mesh(name,v,f,col=None,smooth=True,n=None,mat=None,uv=None,parent=None):
    m=bpy.data.meshes.new(name); m.from_pydata(np.asarray(v,float).tolist(),[],f.tolist() if isinstance(f,np.ndarray) else [list(map(int,q)) for q in f]); m.update()
    if col is not None:
        a=m.color_attributes.new('Col','FLOAT_COLOR','POINT'); c=np.ones((len(v),4),'f4'); c[:,:3]=col; a.data.foreach_set('color',c.ravel())
    if smooth: m.polygons.foreach_set('use_smooth',np.ones(len(m.polygons),bool))
    o=bpy.data.objects.new(name,m); bpy.context.collection.objects.link(o)
    if mat: m.materials.append(mat)
    if parent: o.parent=parent
    return o
def node(nt,t,**k):
    n=nt.nodes.new(t)
    for a,v in k.items():
        if a=='inp':
            for i,x in v.items(): n.inputs[i].default_value=x
        else: setattr(n,a,v)
    return n
def mat(name,col=None,rough=.6,sss=0,sssr=(.9,.35,.2),sssc=.05,spec=.4,bump=None,metal=0,emit=None,est=1,sheen=0,coat=0,vcol=False,alpha=None,trans=0,ior=1.45,img=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; I=b.inputs
    if vcol: a=node(nt,'ShaderNodeVertexColor',layer_name='Col'); nt.links.new(a.outputs[0],I['Base Color'])
    elif col is not None: I['Base Color'].default_value=(*col,1)
    I['Roughness'].default_value=rough; I['Metallic'].default_value=metal; I['Specular IOR Level'].default_value=spec; I['IOR'].default_value=ior
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=sssr; I['Subsurface Scale'].default_value=sssc
    if sheen: I['Sheen Weight'].default_value=sheen; I['Sheen Roughness'].default_value=.5
    if coat: I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.15
    if emit is not None: I['Emission Color'].default_value=(*emit,1); I['Emission Strength'].default_value=est
    if trans: I['Transmission Weight'].default_value=trans
    if alpha is not None: I['Alpha'].default_value=alpha
    if bump: # (scale,strength,detail)
        tx=node(nt,'ShaderNodeTexNoise',inp={'Scale':bump[0],'Detail':bump[2] if len(bump)>2 else 4}); bp=node(nt,'ShaderNodeBump',inp={'Strength':bump[1],'Distance':.02}); tc=node(nt,'ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],tx.inputs['Vector']); nt.links.new(tx.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],I['Normal'])
    return m
def area(loc,at,size,e,col=(1,1,1),shape='DISK',name='L'):
    l=bpy.data.lights.new(name,'AREA'); l.shape=shape; l.size=size if not hasattr(size,'__len__') else size[0]
    if hasattr(size,'__len__'): l.shape='RECTANGLE'; l.size_y=size[1]
    l.energy=e; l.color=col; o=bpy.data.objects.new(name,l); o.location=loc; o.rotation_euler=(V3(at)-V3(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(o); return o
def cam(loc,at,fov,up='Y',sensor_v=True):
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); o.location=loc; o.rotation_euler=(V3(at)-V3(loc)).to_track_quat('-Z',up).to_euler(); c.sensor_fit='VERTICAL' if sensor_v else 'HORIZONTAL'; c.angle=math.radians(fov); c.clip_end=500; bpy.context.collection.objects.link(o); bpy.context.scene.camera=o; return o
def render(path,quiet=True):
    s=bpy.context.scene; s.render.filepath=path; s.render.image_settings.file_format='PNG' if path.endswith('png') else 'JPEG'; t=time.time()
    if quiet:
        fd=os.dup(1); nul=os.open(os.devnull,os.O_WRONLY); os.dup2(nul,1)
    try: bpy.ops.render.render(write_still=True)
    finally:
        if quiet: os.dup2(fd,1); os.close(fd); os.close(nul)
    print('算圖',path,round(time.time()-t,1),'s',flush=True)
