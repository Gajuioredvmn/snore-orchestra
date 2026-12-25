# 正式輸出：背景（線性光）＋ 角色與寢具的頂點光 → out/<stage>/
import sys,os,time,math,importlib,json,numpy as np; sys.path.insert(0,'/home/claude/snore/art')
import bpy,bl,kit,actors
def quiet(fn):
    fd=os.dup(1); nul=os.open(os.devnull,os.O_WRONLY); os.dup2(nul,1)
    try: return fn()
    finally: os.dup2(fd,1); os.close(fd); os.close(nul)
def exr(path):
    s=bpy.context.scene; s.render.filepath=path+'.exr'; s.render.image_settings.file_format='OPEN_EXR'; s.render.image_settings.color_depth='16'; quiet(lambda: bpy.ops.render.render(write_still=True))
    im=bpy.data.images.load(path+'.exr'); w,h=im.size; a=np.empty(w*h*im.channels,'f4'); im.pixels.foreach_get(a); a=a.reshape(h,w,im.channels)[::-1,:,:3]; np.save(path+'.npy',a.astype('f2')); bpy.data.images.remove(im); os.remove(path+'.exr'); return a
def vbake(objs,spp):
    s=bpy.context.scene; s.cycles.samples=spp; s.render.bake.target='VERTEX_COLORS'; s.render.bake.use_pass_direct=True; s.render.bake.use_pass_indirect=True; s.render.bake.use_pass_color=True; R={}
    for o in objs:
        m=o.data; a=m.color_attributes.get('Bake') or m.color_attributes.new('Bake','FLOAT_COLOR','POINT'); m.color_attributes.active_color=a
        for q in bpy.context.selected_objects: q.select_set(False)
        o.select_set(True); bpy.context.view_layer.objects.active=o; quiet(lambda: bpy.ops.object.bake(type='DIFFUSE')); c=np.empty(len(m.vertices)*4,'f4'); m.color_attributes['Bake'].data.foreach_get('color',c); R[o.name]=c.reshape(-1,4)[:,:3].copy()
    return R
def run(name,what='pb',H=1560,asp=.62,spp=20,bspp=44,only=None):
    spp,bspp=(12,26) if name[0]!='c' else (11,22)
    if os.environ.get('Q'): H,spp,bspp=[int(x) for x in os.environ['Q'].split(',')]
    S=importlib.import_module(name); O=f'/home/claude/snore/art/out/{name}/'; os.makedirs(O,exist_ok=True); bl.reset(spp,(int(H*asp)//2*2,H)); t0=time.time(); S.build(); acts=[a['o'] for a in actors.ACT]+[c['o'] for c in actors.CL]
    if getattr(S,'dream',None): S.dream()
    S.camera(); G=S.GROUPS
    if 'b' in what:
        for g in [q for q in G if q not in('F','D1')]:
            if only and g not in only: continue
            S.lights(g[0] if g=='D0' else g); q=dict(D0='D').get(g,g); R=vbake(acts,bspp); np.savez_compressed(O+f'vb_{q}.npz',**R); print(name,'頂點光',q,round(time.time()-t0),flush=True)
        J=dict(cam=S.CAM,heads=[dict(k=a['k'],M=a['M'].tolist(),**({'id':a['id']} if a.get('id') else {})) for a in actors.ACT],cloth=[c['name'] for c in actors.CL],qm={c['name']:c.get('meta') for c in actors.CL},paths=getattr(sys.modules.get('posing'),'PATHS',{}),occ=getattr(S,'OCC',[])); json.dump(J,open(O+'scene.json','w'))
        for c in actors.CL:
            m=c['o'].data; v=np.empty(len(m.vertices)*3,'f4'); m.vertices.foreach_get('co',v); n=np.empty(len(m.vertices)*3,'f4'); m.vertices.foreach_get('normal',n); col=np.empty(len(m.vertices)*4,'f4'); m.color_attributes['Col'].data.foreach_get('color',col); f=np.array([list(p.vertices) for p in m.polygons]); f=np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]) if f.shape[1]==4 else f
            np.savez_compressed(O+f'cl_{c["name"]}.npz',v=v.reshape(-1,3),n=n.reshape(-1,3),c=col.reshape(-1,4)[:,:3],f=f.astype('i4'),s=c['s'],lat=c['lat'],**({'dd':c['dd'],'L':c['L']} if 'dd' in c else {}))
    if 'p' in what:
        for o in acts:
            o.visible_camera=False
            if getattr(S,'NOSH',None) and S.NOSH(o.name): o.visible_shadow=False; o.visible_diffuse=False; o.visible_glossy=False; o.visible_transmission=False # 會走動的人，影子不能留在背景上
        bpy.context.scene.cycles.samples=spp
        for g in G:
            if only and g not in only: continue
            S.lights('D' if g[0]=='D' else g)
            if 'sheep' in bpy.data.collections: bpy.data.collections['sheep'].hide_render=g!='D1'
            exr(O+'pl_'+g); print(name,'背景',g,round(time.time()-t0),flush=True)
    if 'i' in what:
        for o in acts: o.visible_camera=False
        idmap(S,O,asp=asp)
def idmap(S,O,H=1040,asp=.62):
    sc=bpy.context.scene; bpy.context.view_layer.update(); mt=bpy.data.materials.new('idm'); mt.use_nodes=True; nt=mt.node_tree; nt.nodes.clear(); o=bl.node(nt,'ShaderNodeOutputMaterial'); e=bl.node(nt,'ShaderNodeEmission'); oi=bl.node(nt,'ShaderNodeObjectInfo'); nt.links.new(oi.outputs['Color'],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); vl=bpy.context.view_layer; res=(sc.render.resolution_x,sc.render.resolution_y)
    for q in bpy.data.objects: q.color=(0,0,0,1)
    sh=[q for q in bpy.data.collections['sheep'].objects] if 'sheep' in bpy.data.collections else []; cam=sc.camera; from bpy_extras.object_utils import world_to_camera_view as wcv; g={}
    for q in sh: g.setdefault(tuple(round(x,4) for x in q.location),[]).append(q)
    ks=[k for k in g if (lambda p:-.05<p[0]<1.05 and -.1<p[1]<1.05)(wcv(sc,cam,bl.V3(k)+bl.V3((0,0,.2))))]; r=np.random.default_rng(7); r.shuffle(ks); 
    for i,k in enumerate(ks):
        for q in g[k]: q.color=((i+1)/max(1,len(ks)),0,0,1)
    vl.material_override=mt; sc.cycles.samples=1; sc.cycles.use_denoising=False; sc.cycles.use_adaptive_sampling=False; sc.cycles.pixel_filter_type='BOX'; sc.cycles.filter_width=.01; sc.render.resolution_x,sc.render.resolution_y=int(H*asp)//2*2,H; mb=(sc.cycles.max_bounces,); sc.cycles.max_bounces=0; bg=sc.world.node_tree.nodes.get('Background'); st=bg.inputs[1].default_value; bg.inputs[1].default_value=0
    S.lights('D'); 
    for q in list(bpy.data.objects):
        if q.type=='LIGHT': q.hide_render=True
    bg=sc.world.node_tree.nodes.get('Background'); bg.inputs[1].default_value=0; 
    if sh: bpy.data.collections['sheep'].hide_render=False
    a=exr(O+'_id'); I=a[...,0]; W=np.zeros_like(I)
    if getattr(S,'WIN',None):
        S.lights('N'); 
        for q in list(bpy.data.objects):
            if q.type=='LIGHT': q.hide_render=True
        sc.world.node_tree.nodes.get('Background').inputs[1].default_value=0
        for q in bpy.data.objects: q.color=(0,1,0,1) if q.name.startswith(S.WIN) else (0,0,0,1)
        for q in bpy.data.objects:
            if q.name.startswith(S.WIN): q.hide_render=False
        W=exr(O+'_id')[...,1]
    T_=np.zeros_like(I)
    if getattr(S,'TV',None):
        S.lights('N')
        for q in list(bpy.data.objects):
            if q.type=='LIGHT': q.hide_render=True
        sc.world.node_tree.nodes.get('Background').inputs[1].default_value=0
        for q in bpy.data.objects: q.color=(0,1,0,1) if q.name.startswith(S.TV) else (0,0,0,1)
        T_=exr(O+'_id')[...,1]
    from PIL import Image; im=np.stack([np.round(I*255),np.round(W*255),np.round(T_*255)],2).clip(0,255).astype('u1'); Image.fromarray(im).save(O+'I.png'); os.path.exists(O+'_id.npy') and os.remove(O+'_id.npy'); print('羊',len(ks),'隻',flush=True)
if __name__=='__main__': run(sys.argv[1],sys.argv[2] if len(sys.argv)>2 else 'bpi',only=sys.argv[3].split(',') if len(sys.argv)>3 else None)
