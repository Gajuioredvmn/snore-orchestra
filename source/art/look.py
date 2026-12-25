# 快看特寫： python look.py <場景> <光> x y z 距離 仰角 輸出 [w h spp]
import sys,math; sys.path.insert(0,'/home/claude/snore/art'); import importlib,bpy,bl
n,g=sys.argv[1:3]; x,y,z,d,el=[float(q) for q in sys.argv[3:8]]; out=sys.argv[8]; w,h,sp=[int(q) for q in (sys.argv[9:12] if len(sys.argv)>9 else (600,600,8))]
S=importlib.import_module(n); bl.reset(sp,(w,h)); S.build()
if g[0]=='D' and S.dream: S.dream()
S.lights(g); S.camera(dict(at=(x,y,z),el=el,dist=d,fov=26.4)); bl.render(out)
