# 圖鑑大頭照：每人一張，睡著打呼的表情
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors,hload
from kit import *
W=['fan','zhen','xia','mo','lai','du','cai','ke','hu','meng','yao','fang','yan','ba','ma','jie','baby','dog']; PO=dict(fan=dict(open=.7),zhen=dict(open=.5,puck=.5),xia=dict(puck=.6),mo=dict(smile=.5),lai=dict(open=.6),du=dict(open=.8),cai=dict(open=.4,smile=.3),ke=dict(puck=.9),hu=dict(open=1.),meng=dict(open=.8,smile=.3),yao=dict(wide=.6),fang=dict(puck=.6,puff=.6),yan=dict(open=.3),ba=dict(open=.9),ma=dict(open=.4,puck=.3),jie=dict(open=.5),baby=dict(smile=.4),dog=dict(open=.3))
C=['#e8a24a','#e88ab0','#5fb5a6','#5a6aa8','#7f93bf','#6fb0e0','#b07fc8','#4f9ab8','#8f9f4a','#6f8f5a','#b0a05a','#c8b04a','#6d7a4e','#c0503a','#d0608a','#8a72c8','#f0c050','#c88a4a']
if __name__=='__main__':
    bl.reset(int(sys.argv[1]) if len(sys.argv)>1 else 28,(6*256,3*256))
    for i,k in enumerate(W):
        d=hload.load(k); x=(i%6-2.5)*2.9; y=(1-i//6)*2.9; v=hload.pose(d,PO.get(k,{}),0); o=bl.mesh('p_'+k,v,d['f'],d['c']); [o.data.materials.append(m) for m in actors.mats()]; o.data.polygons.foreach_set('material_index',d['m'].astype('i4')); o.location=(x,y-.02,0); o.rotation_euler=(math.radians(-4),math.radians((i%3-1)*9),math.radians((i%2*2-1)*4)); s={'zhen':.86,'mo':.90,'ma':.90,'yan':.92,'jie':.86,'cai':.93,'dog':.92}.get(k,.97); o.scale=(s,)*3
        box((x,y,-1.75),(2.9,2.9,.02),bl.mat('bg'+k,H(C[i]),rough=.9,bump=(26,.3,3)),0)
    bl.world((.3,.33,.45),.55); [bl.area(((c-2.5)*2.9-1.3,(1-r)*2.9+1.7,3.6),((c-2.5)*2.9,(1-r)*2.9,0),1.,60,(1,.90,.76)) for r in range(3) for c in range(6) if (r+c)%1==0]
    bl.cam((0,0,60),(0,0,0),math.degrees(2*math.atan(1.45*3/60))); bl.render('/home/claude/snore/art/out/port.png')
