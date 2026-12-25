# 被子上跳的小羊：五個動作的去背小圖（背面跑 A、背面跑 B、坐著回頭、起飛、暈倒）
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit
from kit import *
FC='#5a4442'
def wool(s,c,r,n=60,seed=1,b=.13):
    rg=np.random.default_rng(seed); r=np.array(r,float); c=np.array(c,float); s.ell(tuple(c),tuple(r*.92),k=0 if not s.o else .02)
    for i in range(n):
        y=1-2*(i+.5)/n; a=i*2.399963; q=math.sqrt(1-y*y); d=np.array((q*math.cos(a),y,q*math.sin(a))); s.ell(tuple(c+d*r*.90),b*rg.uniform(.86,1.12),k=.016)
def head(f,w,c,R,eye='dot',mouth='o'):
    c=np.array(c,float); P=lambda x,y,z: tuple(c+R@np.array((x,y,z)))
    f.ell(P(0,0,0),(.205,.200,.185),R,k=0 if not f.o else .01); f.ell(P(0,-.065,.10),(.150,.115,.115),R,k=.07); f.ell(P(.235,.03,-.02),(.115,.048,.070),R@rot(0,0,-24),k=.03); f.ell(P(-.235,.03,-.02),(.115,.048,.070),R@rot(0,0,24),k=.03)
    for q in(-1,1):
        if eye=='dot': f.ell(P(q*.085,.030,.172),(.030,.036,.020),R,k=.002,col='#ffffff',ck=.002); f.ell(P(q*.082,.028,.188),(.019,.024,.010),R,k=.001,col='#1a1014',ck=.001)
        if eye=='arc': [f.ell(P(q*.085+.030*math.cos(a),.022+.026*math.sin(a),.182),.0095,k=.001,col='#1a1014',ck=.001) for a in np.linspace(0,math.pi,7)]
        if eye=='x': f.cap(P(q*.085-.028,.058,.178),P(q*.085+.028,.002,.186),.0095,k=.001,col='#ffffff',ck=.001); f.cap(P(q*.085+.028,.058,.178),P(q*.085-.028,.002,.186),.0095,k=.001,col='#ffffff',ck=.001)
        f.ell(P(q*.140,-.040,.135),(.040,.026,.030),R,op='paint',k=.75,ck=.02,col='#ff8f96')
    f.ell(P(0,-.050,.212),(.022,.014,.012),R,k=.002,col='#2a1a1a',ck=.002)
    if mouth=='O': f.ell(P(0,-.105,.205),(.034,.036,.024),R,k=.004,col='#7a2030',ck=.003)
    else: f.ell(P(0,-.098,.206),(.020,.010,.012),R,k=.002,col='#2a1a1a',ck=.002)
    for i in range(7): a=i/7*6.283; w.ell(P(.095*math.cos(a),.185+.020*math.sin(a*2),.02+.085*math.sin(a)),.078,k=.02)
rot=sculpt.rot
def leg(f,a,b,r=.048): f.cap(a,b,r,r*.92,k=0 if not f.o else .01); f.ell(b,(r*1.12,r*1.0,r*1.25),k=.01,col='#2c1f20',ck=.01)
def pose(i): # 身體長軸：-z 前進（往畫面深處），y 上
    w=S('#ffffff'); f=S(FC)
    if i in(0,1):
        up=i==0; wool(w,(0,.30,0),(.33,.29,.37),70,3); w.ell((-.02,.44,.42),(.095,.090,.080),k=.004) # 尾巴朝鏡頭
        R=rot(-4,180-74,0); head(f,w,(.150,.56,-.27),R,'arc' if up else 'dot')
        for q in(-1,1):
            if up: leg(f,(q*.17,.14,.22),(q*.19,.02,.42)); leg(f,(q*.15,.16,-.24),(q*.17,.10,-.46))
            else: leg(f,(q*.17,.12,.20),(q*.18,-.10,.17)); leg(f,(q*.15,.12,-.22),(q*.16,-.10,-.24))
    if i==2: # 坐在泡泡上，回頭看
        wool(w,(0,.30,0),(.34,.33,.31),70,5); head(f,w,(0,.62,.20),rot(4,0,6),'arc')
        for q in(-1,1): leg(f,(q*.19,.13,.18),(q*.24,.06,.40)); leg(f,(q*.24,.36,.20),(q*.19,.22,.34),.042)
    if i==3: # 起飛：四腳張開、很開心
        wool(w,(0,.30,-.02),(.33,.30,.30),70,7); head(f,w,(0,.62,.20),rot(-6,0,-10),'arc','O')
        for q in(-1,1): leg(f,(q*.24,.42,.08),(q*.50,.62,.10)); leg(f,(q*.18,.12,.08),(q*.36,-.12,.12))
    if i==4: # 暈倒
        wool(w,(0,.30,-.02),(.35,.28,.30),70,9); head(f,w,(0,.52,.24),rot(16,0,18),'x','O')
        for q in(-1,1): leg(f,(q*.26,.34,.10),(q*.52,.30,.14)); leg(f,(q*.18,.10,.10),(q*.30,-.10,.20))
    return w,f
if __name__=='__main__':
    n=5; s=220; bl.reset(40,(n*s,s)); bpy.context.scene.render.film_transparent=True
    wm=bl.mat('wool',vcol=True,rough=.95,spec=.08,sheen=.5,sss=.2,sssr=(.7,.6,.5),sssc=.03); fm=bl.mat('shf',vcol=True,rough=.45,spec=.4)
    for i in range(n):
        w,f=pose(i); x=(i-(n-1)/2)*1.36; R=(90+(26 if i<2 else 8),0,0); loc=(x,0,-.36 if i<2 else -.40)
        sdf(w,(-.62,-.32,-.62),(.62,1.05,.66),.0135,22000,wm,loc,R); sdf(f,(-.70,-.36,-.68),(.70,1.05,.62),.0105,16000,fm,loc,R)
    bl.world((.50,.55,.80),.42); bl.area((-3,-3,6),(0,0,0),3,330,(1,.93,.82)); bl.area((5,-3,1),(0,0,0),3,70,(.70,.82,1.)); bl.area((0,4,5),(0,0,0),4,160,(1,.88,1.))
    c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); c.type='ORTHO'; c.ortho_scale=n*1.36; o.location=(0,-20,0); o.rotation_euler=(math.radians(90),0,0); bpy.context.collection.objects.link(o); bpy.context.scene.camera=o; bpy.context.scene.view_settings.view_transform='Standard'
    sc=bpy.context.scene; sc.render.image_settings.color_mode='RGBA'; bl.render('/home/claude/snore/art/out/flock.png')
    from PIL import Image; im=Image.open('/home/claude/snore/art/out/flock.png'); im.save('/home/claude/snore/dist/a/flock.webp',quality=90,method=6); b=Image.new('RGB',im.size,(70,90,140)); b.paste(im,(0,0),im); b.save('/tmp/flock.png')
