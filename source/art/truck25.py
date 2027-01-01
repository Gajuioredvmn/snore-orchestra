# 垃圾車：車尾朝著鏡頭。去背輸出，遊戲裡放在人後面、照距離縮放
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl
from kit import *; import s25; from s25 import ball,tor,m,glow,FT,BIG; import s3b
Y=s25.STOP
def build():
    yl=bl.mat('tyl',H('#f7b718'),rough=.32,coat=.6); yd=bl.mat('tyd',H('#d8930f'),rough=.4,coat=.3); dk=m('tdk','#1d1f27',rough=.7); gr=m('tgr','#8c939b',rough=.35,metal=.7); rd=bl.mat('trd',H('#e8362a'),rough=.25,coat=.5,emit=H('#ff3a22'),est=1.2); og=bl.mat('tog',H('#ff9a2a'),rough=.25,coat=.5,emit=H('#ff8a1a'),est=1.0); wh=m('twh','#f6f4ea',rough=.5); gn=m('tgn','#1f8f5a',rough=.5)
    W_,Zb,Zt=.90,.34,2.42
    # 箱體外框：左右、上、下四塊，中間是開口
    for q in(-1,1): box((q*(W_-.085),Y+.55,(Zb+Zt)/2),(.17,1.3,Zt-Zb),yl,.05,'truck',seg=4)
    box((0,Y+.62,Zt-.20),(2*W_,1.45,.40),yl,.07,'truck',seg=4); box((0,Y+.10,.52),(2*W_,.60,.36),yl,.06,'truck',seg=4)
    box((0,Y+1.15,1.35),(1.5,.06,1.7),dk,0,'truck'); box((0,Y+.60,.62),(1.5,1.1,.10),gr,.0,'truck',(-14,0,0))
    [box((q*.74,Y+.62,1.3),(.03,1.0,1.5),m('tin','#3a3f4a',rough=.5,metal=.5),0,'truck') for q in(-1,1)]; box((0,Y+.75,1.86),(1.46,.10,.42),yd,.03,'truck',(28,0,0)) # 壓縮板
    for k in range(7): box((-.60+.20*k,Y+.655,1.74),(.09,.02,.16),dk,0,'truck',(28,26,0))
    # 開口上緣燈箱、喇叭、警示燈
    box((0,Y-.085,2.235),(1.22,.05,.25),dk,.02,'truck'); led=bl.mat('led',(0,0,0),emit=H('#ffb640'),est=2.6); text('等一下就走',(0,Y-.118,2.24),.185,led,font=FT,ext=.001,col='truck')
    for q in(-1,1):
        cyl((q*.60,Y+.30,2.50),(q*.60,Y+.30,2.62),.085,og,col='truck',seg=24,bev=.02); cyl((q*.60,Y+.30,2.44),(q*.60,Y+.30,2.50),.10,dk,col='truck',seg=24)
        for z,mt_ in((1.96,rd),(1.80,og),(1.64,wh)): cyl((q*.805,Y-.105,z),(q*.805,Y-.135,z),.062,mt_,col='truck',seg=26,bev=.01)
        for z in np.arange(.98,1.52,.115): box((q*.805,Y-.106,z),(.13,.01,.055),rd if int(round((z-.98)/.115))%2 else wh,0,'truck',(0,q*28,0))
        cyl((q*.70,Y+.02,1.50),(q*.72,Y+.42,2.10),.030,gr,col='truck',seg=12); cyl((q*.705,Y-.02,1.1),(q*.70,Y+.05,1.55),.045,dk,col='truck',seg=12)
        cyl((q*.72,Y+.75,.27),(q*.50,Y+.75,.27),.27,m('tire','#17181d',rough=.85),col='truck',seg=36,bev=.04); box((q*.62,Y-.02,.42),(.36,.05,.10),dk,.01,'truck'); box((q*.86,Y-.16,1.15),(.03,.03,.9),gr,.01,'truck')
    cyl((0,Y+.25,2.46),(0,Y+.02,2.60),.05,m('thn','#e6e2d4',rough=.4,metal=.3),.15,col='truck',seg=36); tor((0,Y+.02,2.60),.15,.014,m('thn','#e6e2d4'),(74,0,0),'truck',seg=30); cyl((0,Y+.20,2.50),(0,Y+.03,2.595),.03,dk,.115,col='truck',seg=24)
    # 前緣的斗唇、踏板、車牌
    box((0,Y-.20,.735),(1.66,.16,.10),yl,.045,'truck',seg=4); box((0,Y-.26,.72),(1.50,.03,.05),dk,.012,'truck'); box((0,Y-.20,.37),(1.50,.20,.045),gr,.012,'truck'); [box((-.70+.2*k,Y-.305,.37),(.10,.006,.045),yl if k%2 else dk,0,'truck') for k in range(8)]
    box((0,Y-.215,.545),(1.0,.02,.16),gn,.012,'truck'); text('晨起里清潔隊',(0,Y-.230,.548),.125,wh,font=FT,ext=.001,col='truck'); box((.0,Y-.19,.225),(.36,.02,.12),wh,.008,'truck'); text('ZZ-0025',(0,Y-.203,.226),.085,m('tnv','#1f3f8a',rough=.6),font=FT,ext=.001,col='truck')
def whole(led='倒車請注意'): # 整台車：車斗、側面、車頭
    build(); yl=bpy.data.materials['tyl']; yd=bpy.data.materials['tyd']; dk=m('tdk','#1d1f27'); gn=m('tgn','#1f8f5a'); wh=m('twh','#f6f4ea'); gl=bl.mat('tgls',H('#22384c'),rough=.08,coat=.8); gr=m('tgr','#8c939b')
    for o in [o for o in bpy.data.objects if o.type=='FONT' and o.data.body=='等一下就走']: o.data.body=led
    box((0,Y+2.24,1.38),(1.8,1.92,2.08),yl,.07,'truck',seg=4); box((0,Y+1.9,.32),(1.5,4.3,.16),dk,.02,'truck')
    for q in(-1,1):
        for y in (Y+1.22,Y+3.1): box((q*.905,y,1.45),(.03,.06,1.7),yd,.01,'truck')
        box((q*.915,Y+2.05,.66),(.02,2.2,.16),gn,.006,'truck'); box((q*.925,Y+2.15,1.56),(.03,1.70,.84),yl,.01,'truck'); text('晨起里清潔隊',(q*.9425,Y+2.15,1.75),.27,wh,(90,0,q*90),FT,.002,'truck'); text('垃圾不落地',(q*.9425,Y+2.15,1.35),.20,gn,(90,0,q*90),FT,.002,'truck')
        for y in(Y+.75,Y+1.35,Y+4.0): cyl((q*.90,y,.30),(q*.62,y,.30),.30,m('tire','#17181d'),col='truck',seg=36,bev=.04); cyl((q*.915,y,.30),(q*.90,y,.30),.15,gr,col='truck',seg=24)
        box((q*.80,Y+3.95,1.45),(.02,.75,.52),gl,.03,'truck'); box((q*1.02,Y+4.42,1.45),(.10,.05,.34),dk,.02,'truck'); cyl((q*.56,Y+4.47,.66),(q*.56,Y+4.51,.66),.10,bl.mat('thl',(0,0,0),emit=H('#fff0c0'),est=6.),col='truck',seg=24)
    box((0,Y+3.92,1.18),(1.58,1.10,1.55),wh,.14,'truck',seg=5); box((0,Y+4.46,1.45),(1.34,.04,.56),gl,.04,'truck'); box((0,Y+3.95,.52),(1.66,1.16,.30),yl,.06,'truck',seg=4)
def frames(n=25):
    PV=(0,Y+2.0); whole(); e=bpy.data.objects.new('piv',None); bpy.context.scene.collection.objects.link(e); e.location=(PV[0],PV[1],0); bpy.context.view_layer.update()
    for o in bpy.data.collections['truck'].objects: o.parent=e; o.matrix_parent_inverse=e.matrix_world.inverted()
    e.location=(0,15,0); sc=bpy.context.scene; sc.render.film_transparent=True; sc.render.image_settings.color_mode='RGBA'
    bl.world((.24,.26,.46),.5); bl.area((-.4,9.5,4.6),(0,15,.9),.6,420,(1.,.80,.50)); bl.area((1.5,6,7),(0,15,1.),2.5,700,(.72,.80,1.)); bl.area((-4,15,5),(0,15,1.),1.5,260,(1.,.84,.6))
    s25.camera(); r=sc.render; r.resolution_x,r.resolution_y=int(484*2.4),int(780*2.4); from bpy_extras.object_utils import world_to_camera_view as wcv; import mathutils as mu
    P=[wcv(sc,sc.camera,mu.Vector((x,y,z))) for x in(-2.9,2.9) for y in(12.6,17.4) for z in(-.05,3.0)]; x0,x1=min(p[0] for p in P),max(p[0] for p in P); y0,y1=min(p[1] for p in P),max(p[1] for p in P); r.use_border=True; r.use_crop_to_border=True; r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=max(0,x0),min(1,x1),y0,y1
    print('BOX',max(0,x0),min(1,x1),y0,y1,flush=True)
    for i in range(int(sys.argv[2]) if len(sys.argv)>2 else 0,n): e.rotation_euler=(0,0,math.radians(90*i/(n-1))); bl.render(f'/tmp/tk_{i:02d}.png')
if __name__=='__main__' and sys.argv[1:2]==['turn']:
    bl.reset(14,(100,100)); frames()
elif __name__=='__main__':
    for g in sys.argv[1:] or 'LM':
        W=(-1.02,1.02,.0,2.84); H_=980; bl.reset(24,(int(484*2.2),int(780*2.2))); build(); sc=bpy.context.scene; sc.render.film_transparent=True
        if g=='L': bl.world((.24,.24,.42),.35); bl.area((-.5,Y+.6,4.6),(0,Y,1.),.5,90,(1.,.78,.46)); bl.area((-1.1,-2.4,4.4),(0,Y,1.1),1.2,300,(1.,.84,.62)); bl.area((0,Y+.2,2.05),(0,Y+.9,.7),.4,9,(1.,.72,.42)); bl.area((1.8,-.5,2.4),(.2,Y,1.2),1.2,70,(.55,.68,1.))
        else: bl.world((.62,.76,1.),.85); bl.area((1.5,-5,7),(0,Y,.8),3.,650,(1.,.94,.86)); bl.area((-2.5,18,15),(0,Y,0),2.,3600,(1.,.8,.55)); bl.area((0,Y+.2,2.05),(0,Y+.9,.7),.4,9,(1.,.9,.8))
        s25.camera(); sc.render.image_settings.color_mode='RGBA'; bl.render(f'/tmp/truck_{g}.png')
