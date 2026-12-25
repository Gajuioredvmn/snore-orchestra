import sys; sys.path.insert(0,'/home/claude/snore/art'); import bl,cast_art,head,numpy as np,math
who=sys.argv[1].split(','); out=sys.argv[2]; cols=int(sys.argv[3]) if len(sys.argv)>3 else 4; opn=float(sys.argv[4]) if len(sys.argv)>4 else 0
rows=math.ceil(len(who)/cols); bl.reset(int(sys.argv[5]) if len(sys.argv)>5 else 24,(290*cols,310*rows)); skin=bl.mat('skin',vcol=True,rough=.48,sss=.3,sssc=.1,spec=.45,bump=(9,.1,6)); hair=bl.mat('hair',vcol=True,rough=.62,spec=.35,bump=(26,.35,5)); eye=bl.mat('eye',(.86,.85,.82),rough=.08,spec=.6); iris=bl.mat('iris',(.02,.012,.01),rough=.05)
for i,k in enumerate(who):
    c=cast_art.ALL[k](); x=(i%cols-(cols-1)/2)*2.75; y=((rows-1)/2-i//cols)*2.95; P=c['P']
    for q,s in c.items():
        if q in('P','_off'): continue
        m=s.mesh((-1.7,-1.75,-1.5),(1.7,1.75,1.6),.02,20000 if q=='skin' else 14000); o=bl.mesh(k+q,m['v'],m['f'],m['c'],mat=skin if q=='skin' else hair); o.location=(x,y,0)
    U,Lw=head.lids(P)
    for sx in(-1,1):
        e=(x+sx*P['eyew'],y+P['eyey'],.66)
        for q,r in((U,-opn*62),(Lw,opn*16)): o=bl.mesh('lid',q['v'],q['f'],q['c'],mat=skin); o.location=e; o.rotation_euler=(math.radians(r),0,0)
        import bpy; bpy.ops.mesh.primitive_uv_sphere_add(radius=P['eyer'],location=e,segments=32,ring_count=20); b=bpy.context.object; b.data.materials.append(eye); [setattr(p,'use_smooth',True) for p in b.data.polygons]
        bpy.ops.mesh.primitive_uv_sphere_add(radius=P['eyer']*.46,location=(e[0],e[1],e[2]+P['eyer']*.58),segments=24,ring_count=16); b=bpy.context.object; b.scale=(1,1,1.0); b.data.materials.append(iris)
bl.world((.05,.07,.13),1); w=cols*2.75
bl.area((-w*.55,rows*2.2,7),(0,0,0),3,420*cols*rows/2.2,(1,.82,.62)); bl.area((w*.8,1,4),(0,0,0),3,170*cols*rows/2.2,(.45,.6,1))
bl.cam((0,-.9*rows,30),(0,-.1,.2),math.degrees(2*math.atan(1.52*rows/30))); bl.render(out)
