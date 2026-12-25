# 只重算背景的一小塊，貼回原本的背景： patch.py 場景 "x0,y0,x1,y1[;...]" 人抬高幾公尺 [群組]
import sys,os,importlib,time; sys.path.insert(0,'/home/claude/snore/art')
import bpy,bl,export as ex,actors,numpy as np
name=sys.argv[1]; R=[[int(q) for q in a.split(',')] for a in sys.argv[2].split(';')]; lift=float(sys.argv[3]) if len(sys.argv)>3 else 0; only=sys.argv[4].split(',') if len(sys.argv)>4 else None
S=importlib.import_module(name); O=f'/home/claude/snore/art/out/{name}/'; H=1560; W=int(H*.62)//2*2; t0=time.time(); bl.reset(20,(W,H)); S.build(); acts=[a['o'] for a in actors.ACT]+[c['o'] for c in actors.CL]
if getattr(S,'dream',None): S.dream()
S.camera()
for o in acts:
    o.visible_camera=False; o.location.z+=lift
    if getattr(S,'NOSH',None) and S.NOSH(o.name): o.visible_shadow=False; o.visible_diffuse=False; o.visible_glossy=False; o.visible_transmission=False
hd=[q for q in os.environ.get('HIDE','').split(',') if q]
for o in acts:
    if any(h in o.name for h in hd): o.hide_render=True; print('藏',o.name)
r=bpy.context.scene.render
for g in S.GROUPS:
    if g=='F' or (only and g not in only): continue
    S.lights('D' if g[0]=='D' else g)
    if 'sheep' in bpy.data.collections: bpy.data.collections['sheep'].hide_render=g!='D1'
    P=np.load(O+f'pl_{g}.npy').astype('f4'); bk=O+f'bk_{g}.npy'
    if not os.path.exists(bk): np.save(bk,P.astype('f2'))
    for x0,y0,x1,y1 in R:
        p=14; a0,b0,a1,b1=max(0,x0-p),max(0,y0-p),min(W,x1+p),min(H,y1+p); r.use_border=True; r.use_crop_to_border=False; r.border_min_x=a0/W; r.border_max_x=a1/W; r.border_min_y=1-b1/H; r.border_max_y=1-b0/H; q=ex.exr('/tmp/_pt'); 
        yy,xx=np.mgrid[0:H,0:W]; f=10.; m=np.ones((H,W),'f4')
        if x0>0: m*=np.clip((xx-x0)/f,0,1)
        if x1<W: m*=np.clip((x1-xx)/f,0,1)
        m*=np.clip((yy-y0)/f,0,1)*np.clip((y1-yy)/f,0,1); m=m[...,None]; P=P*(1-m)+q*m
    np.save(O+f'pl_{g}.npy',P.astype('f2')); print(name,'補',g,round(time.time()-t0),flush=True)
