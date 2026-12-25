# 音樂廳觀眾席：全場睡著（從舞台看出去）
import sys; sys.path.insert(0,'/home/claude/snore/art'); import s1,mob; from s1 import *
STAND=False; OFF=0.; CAM=dict(at=(0,2.3,1.5),el=7,dist=9.2,fov=26.4); GROUPS=['N','L']; dream=None
def seats():
    red=velvet('seat','#9c1c2c'); g=gold('hgold'); dk=velvet('hfloor','#33090f'); cy=1.2-4.2+OFF
    b=S('#8c1322'); b.box((0,.28,.035),(.21,.30,.05),.08,k=0); st=sdf(b,(-.3,-.1,-.2),(.3,.7,.2),.02,900,red,col='_src'); fr=S('#d9a441'); fr.box((0,.28,.02),(.235,.325,.03),.08,k=0); fo=sdf(fr,(-.3,-.1,-.1),(.3,.7,.12),.02,700,g,col='_src'); coll('_src').hide_render=True
    for j in range(9):
        R=4.2+j*.62; z=.0+j*.30; m=9+j; N=40; v=[];f=[]
        for i in range(N+1):
            a=-.75+1.5*i/N
            for rr,zz in((R-.12,z-.5),(R-.12,z),(R+.50,z),(R+.50,z+.3)): v.append((rr*math.sin(a),cy+rr*math.cos(a),zz))
        for i in range(N): [f.append((i*4+q,i*4+4+q,i*4+5+q,i*4+1+q)) for q in range(3)]
        put(bl.mesh('step',v,f,smooth=False,mat=dk),'hall')
        for i in range(m): a=(i-(m-1)/2)*(.50/R); x,y=(R+.42)*math.sin(a),cy+(R+.42)*math.cos(a); [dup(o,(x,y,z+.18),(90,0,-math.degrees(a)),1.,'hall') for o in(st,fo)]
    wd=wood('balw','#5a2414','#a35a34',(3,3,1),.35)
    # 樂池欄杆（擋住第一排的腿）
    box((0,.86+OFF,.34),(9,.10,.72),wd,.03,'hall'); box((0,.80+OFF,.71),(9,.16,.05),g,.015,'hall'); [box((i*.62,.80+OFF,.36),(.50,.03,.44),wd,.02,'hall') for i in range(-6,7)]
    # 樓座與燈
    for zz,yy in((3.35,5.6),(4.55,6.1)):
        box((0,yy+OFF,zz),(9,.25,.42),wd,.04,'hall'); box((0,yy+OFF-.14,zz+.2),(9,.05,.05),g,.01,'hall'); box((0,yy+OFF-.14,zz-.18),(9,.05,.04),g,.01,'hall'); [ball((x,yy+OFF-.20,zz),.055,D.materials.get('bulb') or bl.mat('bulb',(1,.8,.5),emit=H('#ffc97a'),est=6.),'hall',seg=12) for x in np.arange(-3,3.1,.5)]
    box((0,8.4+OFF,3),(12,.1,9),velvet('bk','#2a0a10'),0,'hall')
def build(): 
    seats(); mob.crowd(1.2+OFF,0,9,9,3.4,.62,.30,STAND)
def camera(): s1.camera(CAM)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    D.materials['bulb'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=7. if g=='L' else 1.2
    if g=='N': bl.world((.04,.05,.12),.5); bl.area((-1.5,-4.5,5.),(0,2.5,1.),1.2,420,(.6,.72,1.)); bl.area((2.6,6.,6.),(0,2.5,1.2),.8,320,(.5,.6,1.))
    if g=='L': bl.world((.05,.02,.02),.5); bl.area((0,-4.5,4.4),(0,2.2,1.2),2.,560,(1,.82,.6)); bl.area((-3.4,3.,6.4),(0,3,1.2),.6,520,(1,.72,.42)); bl.area((3.4,3.,6.4),(0,3,1.2),.6,520,(1,.72,.42))
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c0_{g}.png')
