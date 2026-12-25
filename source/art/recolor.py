# 只換零件的底色（形狀沒變、不用重烘）： python recolor.py c2 body_cai
import sys,os,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import importlib,bpy,bl,actors
name,only=sys.argv[1],sys.argv[2].split(','); S=importlib.import_module(name); O=f'/home/claude/snore/art/out/{name}/'; bl.reset(4,(96,156)); S.build()
for c in actors.CL:
    if c['name'] not in only: continue
    m=c['o'].data; v=np.empty(len(m.vertices)*3,'f4'); m.vertices.foreach_get('co',v); col=np.empty(len(m.vertices)*4,'f4'); m.color_attributes['Col'].data.foreach_get('color',col); p=O+f'cl_{c["name"]}.npz'; z=dict(np.load(p)); v=v.reshape(-1,3); print(c['name'],z['v'].shape,v.shape,float(np.abs(z['v']-v).max()) if z['v'].shape==v.shape else 'DIFF')
    if z['v'].shape==v.shape: z.setdefault('c0',z['c']); z['c']=col.reshape(-1,4)[:,:3]; np.savez_compressed(p,**z)
