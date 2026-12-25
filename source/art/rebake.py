# 只重烘幾個零件的頂點光，合併回原本的檔案： python rebake.py s5 body_zhen,body_xia
import sys,os,json,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import importlib,bpy,bl,actors,export as X
name,only=sys.argv[1],sys.argv[2].split(','); S=importlib.import_module(name); O=f'/home/claude/snore/art/out/{name}/'; bl.reset(12,(966,1560)); S.build(); 
if getattr(S,'dream',None): S.dream()
for o in bpy.data.objects:
    if os.environ.get('HIDE') and o.name.startswith(tuple(os.environ['HIDE'].split(','))): o.hide_render=True
S.camera(); acts=[c['o'] for c in actors.CL if c['name'] in only]+[a['o'] for a in actors.ACT if a['o'].name in only]; print([o.name for o in acts])
for g in [q for q in S.GROUPS if q not in('F','D1')]:
    S.lights(g[0] if g=='D0' else g); q=dict(D0='D').get(g,g); R=X.vbake(acts,40 if name[0]=='s' else 32); z=dict(np.load(O+f'vb_{q}.npz')); z.update(R); np.savez_compressed(O+f'vb_{q}.npz',**z); print(q,flush=True)
for c in actors.CL:
    if c['name'] not in only: continue
    m=c['o'].data; v=np.empty(len(m.vertices)*3,'f4'); m.vertices.foreach_get('co',v); n=np.empty(len(m.vertices)*3,'f4'); m.vertices.foreach_get('normal',n); col=np.empty(len(m.vertices)*4,'f4'); m.color_attributes['Col'].data.foreach_get('color',col); f=np.array([list(p.vertices) for p in m.polygons]); f=np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]) if f.shape[1]==4 else f
    np.savez_compressed(O+f'cl_{c["name"]}.npz',v=v.reshape(-1,3),n=n.reshape(-1,3),c=col.reshape(-1,4)[:,:3],f=f.astype('i4'),s=c['s'],lat=c['lat'],**({'dd':c['dd'],'L':c['L']} if 'dd' in c else {}))
J=json.load(open(O+'scene.json')); 
for c in actors.CL:
    if c['name'] in only: J['qm'][c['name']]=c.get('meta')
json.dump(J,open(O+'scene.json','w')); print('好')
