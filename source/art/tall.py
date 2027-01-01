# 高版背景：原本的背景往上接一段  tall.py 場景 pre 群組 [比例] [取樣]  ｜ tall.py 場景 go 群組 下緣
import sys,importlib,math,os,time; sys.path.insert(0,'/home/claude/snore/art')
import bpy,bl,actors,numpy as np,export as ex,upper as up
def cam(S,rows): # 視窗變高：半高 1+e/2、中心往上 e/2
    e=rows/780.; S.camera(); c=bpy.context.scene.camera.data; T=math.tan(c.angle/2)*(1+e/2); c.angle=2*math.atan(T); c.shift_y=(e/2)/(2+e); return e
def build(name,dream=True):
    S=importlib.import_module(name); S.build(); n=int(name[1:]); getattr(up,f'u{n}',lambda:0)()
    if getattr(S,'dream',None): S.dream(); getattr(up,f'd{n}',lambda:0)()
    return S
def lit(S,g): S.lights('D' if g[0]=='D' else g); up.light('D' if g[0]=='D' else g); 'sheep' in bpy.data.collections and setattr(bpy.data.collections['sheep'],'hide_render',g!='D1')
if __name__=='__main__':
    name,md,gs=sys.argv[1:4]; rows=up.E[name]
    if md=='pre':
        k=float(sys.argv[4]) if len(sys.argv)>4 else .4; sp=int(sys.argv[5]) if len(sys.argv)>5 else 10; W=int(966*k)//2*2; bl.reset(sp,(W,int((1560+rows)*k))); S=build(name); cam(S,rows)
        for g in gs.split(','): lit(S,g); r=bpy.context.scene.render; r.use_border=True; r.use_crop_to_border=True; r.border_min_x=0; r.border_max_x=1; r.border_min_y=float(os.environ.get('YB',.45)); r.border_max_y=1; bl.render(f'/tmp/up_{name}_{g}.png')

    if md=='go':
        CF={('s1','L'):(-1.,60),('s1','N'):(.55,24),('s7','N'):(.62,140),('s7','L'):(.62,140),('s7','M'):(.62,140),('s3','L'):(.25,150),('s5','L'):(.0,200),('s5','N'):(.5,120),('s2','D'):(.30,220),('s6','D'):(.30,220),('s7','D'):(.30,220),('s8','D'):(.30,220)}
        O=f'/home/claude/snore/art/out/{name}/'; H0=1560; W=int(H0*.62)//2*2; HT=H0+rows; t0=time.time(); bl.reset(12,(W,HT)); S=build(name); cam(S,rows); acts=[a['o'] for a in actors.ACT]+[c['o'] for c in actors.CL]
        for o in acts:
            o.visible_camera=False
            if getattr(S,'NOSH',None) and S.NOSH(o.name): o.visible_shadow=False; o.visible_diffuse=False; o.visible_glossy=False; o.visible_transmission=False
        G=S.GROUPS if gs=='all' else [q for q in gs.split(',') if q!='i']
        for g in G:
            lit(S,g); yb,f=CF.get((name,g[0] if g[0]=='D' else g),(.80,24)); hd=name=='s8' and g[0]=='D'
            for o in acts:
                if 'hao' in o.name: o.hide_render=hd
            n=min(HT,rows+int(round((1-yb)*780))); r=bpy.context.scene.render; r.use_border=True; r.use_crop_to_border=False; r.border_min_x=0; r.border_max_x=1; r.border_min_y=max(0.,1-n/HT); r.border_max_y=1
            q=ex.exr(O+'_up'); os.remove(O+'_up.npy'); P=np.load(O+f'pl_{g}.npy').astype('f4'); A=np.empty((HT,W,3),'f4'); A[:rows]=q[:rows]
            w=np.ones(H0,'f4') if yb<=-1 else np.clip(((n-rows)-6-np.arange(H0))/f,0,1).astype('f4'); w=(w*w*(3-2*w))[:,None,None]; A[rows:]=q[rows:]*w+P*(1-w); np.save(O+f'tp_{g}.npy',A.astype('f2')); a,b=q[rows+20:rows+90].mean(),P[20:90].mean(); print(name,g,'列',n,'接縫亮度 新/舊',round(float(a/max(b,1e-6)),3),round(time.time()-t0),flush=True)
        if gs=='all' or 'i' in gs.split(','):
            for o in acts: o.hide_render=False
            r=bpy.context.scene.render; r.use_border=False; I0=O+'I.png'; keep=open(I0,'rb').read() if os.path.exists(I0) else None; h_=1040+int(round(rows/1.5)); r.resolution_y=h_; r.resolution_x=int(1040*.62)//2*2
            ex.idmap(S,O,H=h_,asp=(int(1040*.62)//2*2+.01)/h_); os.replace(I0,O+'TI.png'); keep and open(I0,'wb').write(keep); print(name,'I',round(time.time()-t0),flush=True)
