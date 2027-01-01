# 畫面往上長出來的那一段：每個場地牆的上半部與天花板、夢裡的二樓包廂與水晶燈
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit
from kit import *
FT='Huninn-Regular.ttf'; BR='YujiBoku-Regular.ttf'; BF='DelaGothicOne-Regular.ttf'
E=dict(s1=560,s2=392,s3=360,s4=468,s5=296,s6=344,s7=376,s8=376,s9=376,s17=360,s25=360,s41=360) # 往上多幾排（每半高 780 排）
def ghost(o): # 天花板：看得到，但不擋別的光（光本來就在它上面）
    o.visible_shadow=False; o.visible_diffuse=False; o.visible_glossy=False; o.visible_transmission=False; return o
def glow(name,c,e): # 會發光的小燈泡，名字後面記哪幾種光要亮
    m=bpy.data.materials.new(name); m.use_nodes=True; p=m.node_tree.nodes['Principled BSDF'].inputs; p['Base Color'].default_value=(*H(c),1); p['Emission Color'].default_value=(*H(c),1); p['Roughness'].default_value=.4; GL[name]=e; p['Emission Strength'].default_value=0.; return m
GL={}; EX=[]
def lamp(loc,at,size,e,col,gs): EX.append((loc,at,size,e,col,gs))
def light(g): # 換光的時候叫一次
    for n,e in GL.items(): bpy.data.materials[n].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=e.get(g,0.)
    for loc,at,size,e,col,gs in EX:
        if g in gs: bl.area(loc,at,size,e*(gs[g] if isinstance(gs,dict) else 1),col,name='up')
def sag(a,b,s,n=26): a,b=np.array(a,float),np.array(b,float); return [tuple(a+(b-a)*t-np.array((0,0,s*4*t*(1-t)))) for t in np.linspace(0,1,n)]
# ---------------- 山屋：屋樑、燈串、曬襪子的繩子、放鋼杯的層板 ----------------
def u1():
    w3=D.materials['frame']; w1=wood('beam1','#3a2115','#7a4c2e',(1.2,8,8),.55,.3); pl=D.materials['plank']; iron=D.materials['iron']; rope=D.materials['rope']; Y=1.185
    box((0,.98,3.40),(6.4,.26,.27),w1,.03,'wall',seg=3); [box((x,1.08,3.05),(.17,.20,.55),w1,.02,'wall',(0,0,0)) for x in(-1.62,1.62)]
    for x in np.arange(-2.4,2.5,.60): box((x,.55,3.875),(.12,1.7,.16),w1,.015,'wall',(-24,0,0))
    # 橫樑上的木牌
    sg=wood('sign1','#c09a63','#e6c890',(3,3,9),.6,.15); box((.075,.838,3.385),(.92,.026,.285),sg,.008,'wall',(0,.6,0)); ink=bl.mat('ink1',H('#4a2415'),rough=.8); text('海拔三四〇〇公尺',(.075,.822,3.445),.106,ink,(90,.6,0),FT,.002,'wall'); text('睡不著是正常的',(.075,.822,3.318),.106,ink,(90,.6,0),FT,.002,'wall'); [ball((.075+q*.425,.822,3.385),.011,iron,'wall',seg=10) for q in(-1,1)]; [bpy.data.objects.remove(o) for o in [o for o in bpy.data.objects if o.active_material and o.active_material.name.startswith('moonnsky')]] # 月亮由遊戲畫
    # 燈串
    gb=glow('bulb1','#ffb45c',dict(L=9.,N=.7,F=0,M=.15)); gc=bl.mat('cap1',H('#2a2320'),rough=.5); hooks=[(-1.55,.83,3.24),(-.42,.83,3.26),(.62,.83,3.26),(1.60,.83,3.24)]
    for a,b,s in zip(hooks[:-1],hooks[1:],(.30,.26,.28)):
        P=sag(a,b,s); curve(P,.006,gc,'wall',poly=True); ball(a,.016,iron,'wall',seg=10)
        for t in np.linspace(.09,.91,6): p=np.array(a)+(np.array(b)-np.array(a))*t-np.array((0,0,s*4*t*(1-t))); cyl(tuple(p),tuple(p-np.array((0,0,.035))),.012,gc,col='wall',seg=10); ball(tuple(p-np.array((0,0,.062))),.031,gb,'wall',(1,1,1.18),seg=16)
    lamp((0,.55,2.95),(0,1.3,2.5),(2.6,.2),7.,(1,.66,.34),dict(L=1.,N=.10))
    # 曬襪子的繩子：曬衣夾就是遊戲裡夾鼻子的那種
    a,b=(-1.62,.98,2.66),(.36,.98,2.62); cl_=lambda t: np.array(a)+(np.array(b)-np.array(a))*t-np.array((0,0,.10*4*t*(1-t))); curve([tuple(cl_(t)) for t in np.linspace(0,1,30)],.007,rope,'wall',poly=True); [cyl((q[0],1.2,q[2]),(q[0],.96,q[2]),.013,iron,col='wall',seg=10) for q in(a,b)]
    pg=wood('peg1','#c99a58','#ecc98a',(9,9,9),.6,.1); r=np.random.default_rng(4)
    def sock(x,c,c2,st,rz):
        s=S(c); s.cap((0,0,-.03),(0,0,-.17),.036,.034,k=0); s.cap((0,0,-.19),(.058,-.006,-.222),.036,.032,k=.03); s.box((0,0,-.018),(.040,.026,.020),.010,k=.004,col=c2,ck=.002); s.ell((.066,-.006,-.224),(.033,.034,.033),k=.012,col=c2,ck=.002)
        if st: [s.cyl((0,0,-.070-.032*i),.0385,.006,.002,(90,0,0),k=.002,op='paint',col=c2,ck=.002) if 0 else s.box((0,0,-.072-.032*i),(.040,.040,.007),.004,op='paint',k=1.,ck=.001,col=c2) for i in range(3)]
        t=(x-a[0])/(b[0]-a[0]); p=cl_(t); sdf(s,(-.07,-.06,-.28),(.13,.06,.02),.0058,3600,D.materials.get('sock1') or bl.mat('sock1',vcol=True,rough=.95,sheen=.5,bump=(150,.5,3)),tuple(p),(0,rz,r.uniform(-8,8)),1.12,'wall'); box((p[0],p[1]-.030,p[2]-.004),(.018,.014,.075),pg,.004,'wall',(0,rz*.5,0))
    for x,c,c2,st,rz in((-1.20,'#d9553f','#f3e3c0',1,3),(-1.05,'#d9553f','#f3e3c0',1,-4),(-.87,'#4d7fae','#f0c04a',0,5),(-.72,'#4d7fae','#f0c04a',0,-2),(-.08,'#e9dcc2','#7a5a3a',1,-5),(.08,'#7da05a','#f3e3c0',1,4),(.24,'#e9dcc2','#7a5a3a',1,2)): sock(x,c,c2,st,rz)
    tw=bl.mat('towel1',vcol=True,rough=.95,sheen=.6,bump=(110,.5,3)); V=[];F=[];K=[]; nx,nz=22,40
    for j in range(nz+1):
        for i in range(nx+1): u=i/nx; x=-.62+.42*u; t=(x-a[0])/(b[0]-a[0]); z=cl_(t)[2]; q=.36*j/nz; V.append((x,.955+.012*math.sin(u*9+q*8)*(j/nz),z-q-.006*math.sin(u*7))); K.append(H('#d0587f') if .255<q<.272 or .285<q<.302 else H('#fbeee2'))
    for j in range(nz):
        for i in range(nx): q=j*(nx+1)+i; F.append((q,q+1,q+nx+2,q+nx+1))
    o=bl.mesh('towel',V,F,np.array(K),mat=tw); o.modifiers.new('s','SOLIDIFY').thickness=.012; put(o,'wall')
    [box((x,.95,cl_((x-a[0])/(b[0]-a[0]))[2]-.004),(.018,.014,.075),pg,.004,'wall') for x in(-.56,-.26)]
    # 右邊的層板：鋼杯、茶壺、泡麵、鬧鐘
    box((.98,1.02,2.665),(1.02,.30,.035),pl,.008,'wall'); [box((x,1.10,2.56),(.035,.16,.20),pl,.006,'wall') for x in(.60,1.36)]; al=bl.mat('alum1',H('#c8ccd2'),rough=.28,metal=1.,bump=(30,.05,2)); z0=2.683
    def mug(x,y,c): m=bl.mat('en'+c,H(c),rough=.3,coat=.6); cyl((x,y,z0),(x,y,z0+.10),.050,m,r2=.054,col='wall',seg=28,bev=.004); tor((x+.062,y,z0+.052),.028,.008,m,(90,0,0),'wall',20); cyl((x,y,z0+.0985),(x,y,z0+.103),.056,bl.mat('enr',H('#23304a'),rough=.3) if not D.materials.get('enr') else D.materials['enr'],col='wall',seg=28)
    mug(.70,1.0,'#f4efe2'); mug(.83,.95,'#5f9fb8'); k=S('#c9563a'); k.ell((0,0,.075),(.105,.105,.085),k=0); k.cyl((0,0,.155),.055,.010,.006,(90,0,0),k=.006,col='#8a3522',ck=.002); k.ell((0,0,.180),(.016,.016,.014),k=.004,col='#22181a',ck=.002); k.cap((.08,0,.09),(.165,0,.150),.022,.015,k=.02); k.tor((0,0,.165),.085,.085,.008,1,(90,0,0),k=.002,col='#22181a',ck=.002); sdf(k,(-.13,-.13,-.01),(.2,.13,.28),.0085,5200,bl.mat('ket1',vcol=True,rough=.3,coat=.5),(1.02,1.0,z0),(0,0,-20),1.08,'wall')
    c=S('#3fa07a'); c.cyl((0,0,.09),.085,.032,.012,(0,0,0),k=0); c.cyl((0,-.040,.09),.068,.006,.002,(0,0,0),k=.002,col='#fff8e6',ck=.001); [c.ell((q*.055,0,.180),(.036,.022,.030),k=.004,col='#e3b04a',ck=.002) for q in(-1,1)]; [c.cap((q*.05,0,.02),(q*.075,0,.0),.010,k=.004,col='#2a2a2a',ck=.002) for q in(-1,1)]; sdf(c,(-.12,-.06,-.012),(.12,.05,.225),.006,4200,bl.mat('clk1',vcol=True,rough=.35,coat=.3),(.535,.96,z0+.006),(0,0,6),1.0,'wall'); hd=bl.mat('hand1',H('#2b1a14'),rough=.5); box((.535,.908,z0+.120),(.007,.004,.046),hd,0,'wall',(0,0,0)); box((.553,.908,z0+.098),(.036,.004,.007),hd,0,'wall',(0,14,0))
    [tor((1.36+.02*i,1.0,2.52-.02*i),.075,.010,rope,(90,0,20),'wall',30) for i in range(3)] # 掛著的繩圈

# ---------------- 區間車：車頂、電扇、日光燈、下一站的字幕機 ----------------
def u2():
    cr=D.materials['cream']; al=D.materials['alu']; st=D.materials['steel']; tb_=D.materials['tube']; crd=D.materials['creamd']; blk=D.materials['rub']
    ghost(box((0,-8.2,3.10),(7,3.6,.05),cr,0,'wall')); [ghost(box((0,y,3.071),(7,.035,.022),al,.004,'wall')) for y in(-3.0,-4.55,-6.1)]
    # 第二、三排燈
    for y in(-3.75,-5.4): ghost(box((0,y,3.052),(7,.15,.03),tb_,.006,'wall',name='tube')); [ghost(box((0,y+q*.10,3.058),(7,.028,.045),al,.006,'wall')) for q in(-1,1)]
    ghost(box((0,-6.95,3.052),(7,.15,.03),tb_,.006,'wall',name='tube')); [ghost(box((0,-6.95+q*.10,3.058),(7,.028,.045),al,.006,'wall')) for q in(-1,1)]
    for y,o in((-4.55,0.),(-6.15,.35),(-7.45,0.)): # 冷氣出風口、廣播喇叭
        for i in range(-3,4):
            x=i*.86+o; ghost(box((x,y,3.066),(.60,.17,.018),crd,.006,'wall')); [ghost(box((x,y-.054+q*.036,3.055),(.55,.012,.012),al,.003,'wall')) for q in range(4)]
    for x in(-.50,.50): ghost(cyl((x,-6.55,3.052),(x,-6.55,3.08),.085,al,col='wall',seg=36,bev=.006)); [ghost(ball((x+rr*math.cos(a),-6.55+rr*math.sin(a),3.051),.007,blk,'wall',seg=8)) for rr,m_ in((.0,1),(.028,6),(.056,12)) for a in np.arange(m_)/m_*6.283]
    # 字幕機：掛在車頂
    y=-5.15; z=2.985; ghost(box((0,y,z),(1.12,.09,.185),blk,.016,'wall',seg=3)); ghost(box((0,y-.047,z),(1.05,.006,.128),bl.mat('ledp',H('#0c0a08'),rough=.25),.002,'wall')); am=glow('led2','#ffa63d',dict(N=3.2,L=3.6,M=2.4)); ghost(text('下一站　夢鄉',(-.02,y-.052,z-.002),.104,am,(90,0,0),FT,.001,'wall')); [ghost(cyl((q*.40,y,z+.09),(q*.40,y,3.09),.010,st,col='wall',seg=10)) for q in(-1,1)]
# ---------------- 夢裡的二樓包廂、水晶燈（低角度的四個場地共用） ----------------
def dtop(y=4.75,z=3.52,w=2.6,ch=(0,2.9,4.55),k=1.,n=11,up_=1.95,cu=(1.0,.62,3.9,4.9)):
    red=velvet('dred','#8c1322') if not D.materials.get('dred') else D.materials['dred']; g=D.materials.get('hgold') or gold('hgold'); wn=bl.mat('dwall',H('#5a0f20'),rough=.85,sheen=.5,bump=(60,.2,3)); dk=bl.mat('ddk',H('#24060d'),rough=.9)
    arc=lambda x,o=0.: (x,y+o+.42*k*(x/(w*k))**2*-1.,0)
    X=np.linspace(-w*k,w*k,60)
    def band(z0,z1,o,m,name='band'): V=[(x,arc(x,o)[1],zz) for x in X for zz in(z0,z1)]; put(bl.mesh(name,V,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(len(X)-1)],mat=m),'dream')
    rail=lambda zz,o,r,m: curve([(x,arc(x,o)[1],zz) for x in X[::2]],r,m,'dream')
    # 樓座的正面：紅絨、金線、垂花
    band(z,z+.36*k,0.,red); rail(z,-.02,.034*k,g); rail(z+.36*k,-.02,.040*k,g); rail(z+.09*k,-.012,.010*k,g)
    m=int(n); dx=2*w*k/m
    for i in range(m):
        x0=-w*k+dx*i; q=[(x0+dx*t,arc(x0+dx*t,-.045)[1],z+.30*k-.13*k*math.sin(math.pi*t)) for t in np.linspace(0,1,9)]; curve(q,.018*k,g,'dream'); ball((x0,arc(x0,-.06)[1],z+.30*k),.030*k,g,'dream',seg=14); ball((x0+dx/2,arc(x0+dx/2,-.06)[1],z+.145*k),.022*k,g,'dream',seg=12)
    # 後牆與拱門
    band(z-.3,z+up_*k+1.2,.95*k,wn); rng=np.random.default_rng(8)
    for i in range(m):
        x=-w*k+dx*(i+.5); yy=arc(x,.93*k)[1]; h=.92*k; z1=z+.36*k; r_=dx*.34
        P=[(x-r_,yy-.02,z1-.1),(x-r_,yy-.02,z1+h-r_)]+[(x-r_*math.cos(a),yy-.02,z1+h-r_+r_*math.sin(a)) for a in np.linspace(0,math.pi,15)]+[(x+r_,yy-.02,z1+h-r_),(x+r_,yy-.02,z1-.1)]
        put(bl.mesh('arch',[(a,b-.004,c) for a,b,c in P],[tuple(range(len(P)))],smooth=False,mat=dk),'dream'); curve(P,.020*k,g,'dream',poly=True); [cyl((x+q*dx*.5,yy-.05,z1-.1),(x+q*dx*.5,yy-.05,z1+h),.030*k,g,col='dream',seg=14) for q in((-1,1) if i==0 else (1,))]
        # 坐在包廂裡的羊
        sheep((x,arc(x,.34*k)[1],z+.30*k),rng.uniform(-10,10),int(rng.integers(0,4)),.36*k*rng.uniform(.95,1.05),'sheep')
    rail(z+.36*k+.98*k,.88*k,.045*k,g); band(z+.36*k+1.0*k,z+.36*k+1.16*k,.87*k,red); rail(z+.36*k+1.18*k,.86*k,.034*k,g)
    if cu: # 布幕原本只到 zt，往上接一段
        xs,yc,zt,zb=cu
        for q in(-1,1):
            xa,xb=q*2.0,q*xs; N=9*14; V=[(xa+(xb-xa)*i/N,yc+.030*math.sin(i/N*9*2*math.pi+.056),zz) for zz in(zt-.02,zb) for i in range(N+1)]; put(bl.mesh('curtain2',V,[(i,i+1,N+2+i,N+1+i) for i in range(N)],mat=D.materials['cur']),'dream')
    # 水晶燈
    if ch:
        cx,cy,cz=ch; bl_=glow('dbulb','#ffe2a6',dict(D=9.)); cry=bl.mat('cry',(1,.93,.82),rough=.05,spec=.8,emit=(1,.86,.62),est=.55)
        cyl((cx,cy,cz+.30*k),(cx,cy,cz+2.2),.014*k,g,col='dream',seg=10); s=S('#d9a441'); s.ell((0,0,.18*k),(.055*k,.055*k,.13*k),k=0); s.ell((0,0,-.02*k),(.085*k,.085*k,.075*k),k=.03); s.ell((0,0,-.13*k),(.035*k,.035*k,.06*k),k=.02); sdf(s,(-.12*k,-.12*k,-.22*k),(.12*k,.12*k,.34*k),.012,2200,g,(cx,cy,cz),col='dream')
        for R_,dz,m_ in((.62*k,-.02*k,12),(.40*k,.17*k,8)):
            tor((cx,cy,cz+dz),R_,.013*k,g,col='dream',seg=56)
            for i in range(m_):
                a=i/m_*6.283+dz*3; x_,y_=cx+R_*math.cos(a),cy+R_*math.sin(a); curve([(cx+.05*k*math.cos(a),cy+.05*k*math.sin(a),cz+dz+.02*k),(cx+R_*.5*math.cos(a),cy+R_*.5*math.sin(a),cz+dz-.10*k),(x_,y_,cz+dz)],.0085*k,g,'dream'); cyl((x_,y_,cz+dz),(x_,y_,cz+dz+.075*k),.013*k,D.materials.get('candle') or bl.mat('candle',H('#fff3dc'),rough=.5),col='dream',seg=10); ball((x_,y_,cz+dz+.112*k),.026*k,bl_,'dream',(1,1,1.5),seg=12); [ball((x_,y_,cz+dz-.045*k-.042*k*j),(.017-.003*j)*k,cry,'dream',(1,1,1.3),seg=8) for j in range(2)]
        for i in range(20): a=i/20*6.283; curve(sag((cx+.03*k*math.cos(a),cy+.03*k*math.sin(a),cz+.30*k),(cx+.40*k*math.cos(a),cy+.40*k*math.sin(a),cz+.17*k),.05*k,7),.0055*k,cry,'dream')
        lamp((cx,cy,cz+.05*k),(cx,cy-1.,cz-3.),.5,34*k,(1,.82,.55),dict(D=1.)); lamp((cx,cy-1.4,cz-.7),(cx,y,z+.7*k),1.2,58*k,(1,.74,.50),dict(D=1.))
def d2(): dtop()
def d7(): dtop()
def d8(): dtop()
def d9(): dtop(y=5.6,z=4.3,w=3.0,ch=(0,3.0,4.55),k=.7,n=11,cu=(1.3,.80,4.6,5.6))
def d6(): dtop(y=5.05,z=4.02,w=2.5,ch=(0,2.6,4.35),k=.62,n=11,cu=(1.02,.70,4.2,4.9))

# ---------------- 教召寢室：牆上的大標語、日光燈、廣播喇叭、水管 ----------------
def u3():
    import s3; Y=s3.WY-.04; wh_=D.materials['board']; rd=D.materials['redp']; ik=D.materials['inkp']; trim=D.materials['wl3']; ir=bl.mat('pipe3',H('#7f8a74'),rough=.45,metal=.3); gr=bl.mat('horn3',H('#8d9484'),rough=.4,metal=.2)
    # 紅底白字的長布條
    cl=bl.mat('ban3',H('#b8271f'),rough=.85,sheen=.3,bump=(90,.25,2)); V=[];F=[]; nx,nz=60,6; x0,x1,z0,z1=-1.02,1.02,2.855,3.175
    for j in range(nz+1):
        for i in range(nx+1): u,v=i/nx,j/nz; V.append((x0+(x1-x0)*u,Y-.045-.012*math.sin(u*23)*(.4+.6*(1-v)),z0+(z1-z0)*v-.022*math.sin(math.pi*u)*(.5+.5*v)))
    for j in range(nz):
        for i in range(nx): a=j*(nx+1)+i; F.append((a,a+1,a+nx+2,a+nx+1))
    o=bl.mesh('banner',V,F,mat=cl); o.modifiers.new('s','SOLIDIFY').thickness=.006; put(o,'wall'); [cyl((x,Y-.05,2.81),(x,Y-.05,3.21),.012,bl.mat('bpole',H('#c9b48a'),rough=.6) if not D.materials.get('bpole') else D.materials['bpole'],col='wall',seg=12) for x in(x0,x1)]; [curve([(q*1.02,Y-.05,3.21),(q*1.05,Y-.02,3.40)],.005,ik,'wall') for q in(-1,1)]
    yl=bl.mat('bant',H('#fff3d2'),rough=.7); text('合理的鼾聲是訓練',(0,Y-.066,3.080),.150,yl,(90,0,0),BF,.0015,'wall'); text('不合理的鼾聲是磨練',(0,Y-.066,2.925),.150,yl,(90,0,0),BF,.0015,'wall')
    # 掛在牆前的日光燈
    lt=glow('tube3','#eaf6e8',dict(L=1.6,N=.10,M=.05)); y=Y-.17
    for x in(-.62,.62): box((x,y,3.665),(.98,.15,.05),wh_,.012,'wall'); [cyl((x-.46,y+q*.040,3.625),(x+.46,y+q*.040,3.625),.018,lt,col='wall',seg=16) for q in(-1,1)]; [box((x+q*.475,y,3.630),(.022,.13,.045),trim,.004,'wall') for q in(-1,1)]; [cyl((x+q*.34,y,3.68),(x+q*.34,y,4.7),.006,ik,col='wall',seg=8) for q in(-1,1)]
    # 起床號的喇叭與線管
    s=S('#8d9484'); s.cyl((0,0,0),.036,.07,.01,(0,0,0),k=0); s.cap((0,-.03,0),(0,-.10,0),.040,.060,k=.01); s.cap((0,-.10,0),(0,-.21,0),.060,.135,k=.01); s.cap((0,-.13,0),(0,-.33,0),.030,.128,op='sub',k=.008,col='#3d4238',ck=.006); s.ell((0,-.16,0),(.030,.030,.030),k=.004,col='#d9ddd0',ck=.003)
    for x,rz in((-.005,0),): sdf(s,(-.17,-.32,-.17),(.17,.09,.17),.0085,4200,bl.mat('horn3v',vcol=True,rough=.4,metal=.1) if not D.materials.get('horn3v') else D.materials['horn3v'],(x,Y-.10,2.60),(-14,0,rz),.80,'wall'); cyl((x,Y-.02,2.60),(x,Y-.02,3.44),.012,ir,col='wall',seg=12)
    cyl((-3,Y-.02,3.44),(3,Y-.02,3.44),.014,ir,col='wall',seg=12); box((0,Y-.03,3.44),(.12,.05,.10),ir,.008,'wall')
# ---------------- 老家：橫批、春字、掛鐘、天花板的燈座 ----------------
def u4():
    Y=2.425; box((0,2.4584,3.28),(6,.06,.88),D.materials['wallh'],0,'wall'); rp=bl.mat('redpaper',H('#c81f24'),rough=.75,bump=(70,.12,2)); gd=bl.mat('goldink',H('#f0c14a'),rough=.35,metal=.55); bk=bl.mat('blackink',H('#1a1210'),rough=.7); wd=wood('clk4','#4a2616','#8a4f2c',(6,6,6),.35,.1); wt=bl.mat('dial4',H('#fbf3dc'),rough=.5); br=D.materials['brass']
    box((-.47,Y,2.445),(1.42,.006,.285),rp,.001,'wall',(0,0,0)); [box((-.47,Y-.004,2.445+q*.128),(1.38,.003,.008),gd,0,'wall') for q in(-1,1)]; [box((-.47+q*.690,Y-.004,2.445),(.008,.003,.262),gd,0,'wall') for q in(-1,1)]; text('一覺到天亮',(-.47,Y-.006,2.442),.225,bk,(90,0,0),BR,.0012,'wall')
    box((-.47,Y,1.845),(.62,.006,.62),rp,.001,'wall',(0,45,0)); [box((-.47+a*.205,Y-.004,1.845+b*.205),(.585,.003,.010),gd,0,'wall',(0,45*(1 if a*b>0 else -1),0)) for a in(-1,1) for b in(-1,1)]; text('春',(-.47,Y-.006,1.840),.42,gd,(90,0,0),BR,.0016,'wall')
    # 老掛鐘：八角木框、鐘擺
    x,z=.78,2.60; s=S('#6a3b20'); s.cyl((0,0,0),.200,.045,.012,(0,0,0),k=0); s.box((0,0,-.245),(.110,.040,.130),.016,k=.012); s.cyl((0,-.040,0),.160,.012,.003,(0,0,0),k=.002,col='#d9a94a',ck=.001); s.cyl((0,-.046,0),.146,.012,.002,(0,0,0),k=.001,col='#fbf3dc',ck=.001); s.box((0,-.036,-.262),(.078,.012,.090),.008,op='sub',k=.003,col='#2a140c',ck=.002); s.box((0,0,.215),(.10,.036,.022),.012,k=.012); sdf(s,(-.24,-.07,-.42),(.24,.06,.26),.0085,6500,bl.mat('clk4v',vcol=True,rough=.38,coat=.25),(x,Y-.045,z),col='wall')
    for i in range(12): a=i/12*6.283; box((x+math.sin(a)*.118,Y-.106,z+math.cos(a)*.118),(.008 if i%3 else .013,.003,.026),bk,0,'wall',(0,math.degrees(a),0))
    for a,l,w in((352,.105,.009),(326,.070,.013)): t=math.radians(a); box((x+math.sin(t)*l/2,Y-.109,z+math.cos(t)*l/2),(w,.003,l),bk,.001,'wall',(0,a,0))
    cyl((x-.012,Y-.052,z-.18),(x-.030,Y-.052,z-.30),.005,br,col='wall',seg=8); cyl((x-.031,Y-.060,z-.312),(x-.031,Y-.046,z-.312),.034,br,col='wall',seg=28,bev=.003)
    # 牆頂的木線板與燈籠的掛桿
    [cyl((x,2.02,3.19),(x,2.02,3.34),.005,bk,col='wall',seg=6) for x in(-1.12,.18)]
    cb=D.materials['cab']; box((0,2.40,3.12),(6,.07,.07),cb,.015,'wall'); box((0,2.02,3.33),(3.2,.035,.035),cb,.008,'wall'); [box((q*1.5,2.20,3.33),(.035,.40,.035),cb,.006,'wall') for q in(-1,1)]
# ---------------- 音樂廳：高音管、金色羊頭徽、橫樑與壁燈 ----------------
def u5():
    g=D.materials['sgold']; pm=D.materials['pipe']; dk=D.materials['riser']; pn=D.materials['hpan']; mo=D.materials['mouth']; vr=D.materials['svel']
    for q in(-1,1): # 兩側的大管
        for i in range(5): x=q*(.98+.115*i); h=1.55+.16*(2-abs(i-2)); cyl((x,2.80,.74),(x,2.80,.74+h),.050,pm,col='wall',seg=22); cyl((x,2.80,.74+h),(x,2.80,.78+h),.056,g,col='wall',seg=22)
        box((q*1.21,2.80,2.02),(.62,.16,.06),dk,.012,'wall'); box((q*1.21,2.715,2.02),(.62,.02,.022),g,.004,'wall')
    box((0,2.86,2.62),(5,.30,.16),dk,.02,'wall',seg=3); box((0,2.70,2.565),(5,.03,.025),g,.006,'wall'); box((0,2.70,2.675),(5,.03,.025),g,.006,'wall')
    box((0,3.34,2.0),(6.4,.04,3.0),bl.mat('bk5',H('#120a06'),rough=.9),0,'wall')
    for i in range(-5,5): x0,x1=i*.42+.0,(i+1)*.42; curve(sag((x0,2.68,2.545),(x1,2.68,2.545),.10,12),.016,g,'wall'); ball((x0,2.67,2.545),.028,g,'wall',seg=14)
    # 中間的徽章：睡著的羊
    s=S('#d9a441'); s.cyl((0,0,0),.235,.030,.010,(0,0,0),k=0); s.cyl((0,-.024,0),.200,.012,.004,(0,0,0),k=.003,col='#7a1222',ck=.002)
    for i in range(13): a=i/13*6.283; s.ell((.088*math.cos(a),-.045,.012+.088*math.sin(a)),(.048,.036,.048),k=.010)
    s.ell((0,-.060,-.012),(.074,.040,.092),k=.012); [s.ell((q*.105,-.050,.005),(.048,.020,.022),(0,q*-22,0),k=.010) for q in(-1,1)]; [s.tor((q*.030,-.100,.012),.016,.016,.0048,1,(90,0,0),k=.002,col='#5a2a10',ck=.002) if 0 else s.cap((q*.044,-.094,.006),(q*.018,-.100,.002),.0055,k=.002,col='#5a2a10',ck=.002) for q in(-1,1)]; s.ell((0,-.102,-.052),(.020,.010,.012),k=.003,col='#5a2a10',ck=.002)
    sdf(s,(-.27,-.14,-.27),(.27,.05,.27),.0075,9000,bl.mat('crest',vcol=True,rough=.30,metal=.35),(0,2.70,2.30),(10,0,0),1.,'wall')
    lb=glow('sconce5','#ffd08a',dict(L=7.,N=.25))
    for x in(-.62,.62): cyl((x,2.70,2.62),(x,2.56,2.60),.010,g,col='wall',seg=10); tor((x,2.54,2.60),.075,.009,g,(0,0,0),'wall',30); [(cyl((x+.075*math.cos(a),2.54+.075*math.sin(a),2.60),(x+.075*math.cos(a),2.54+.075*math.sin(a),2.655),.010,bl.mat('cnd5',H('#fff3dc'),rough=.5) if not D.materials.get('cnd5') else D.materials['cnd5'],col='wall',seg=10),ball((x+.075*math.cos(a),2.54+.075*math.sin(a),2.683),.017,lb,'wall',(1,1,1.6),seg=12)) for a in np.arange(5)/5*6.283+.4]
    lamp((0,2.1,2.85),(0,2.9,2.2),(2.4,.2),13.,(1,.74,.42),dict(L=1.,N=.08))

# ---------------- 圖書館：匾額、圓鐘、線板、天花板的格子樑、二樓欄杆 ----------------
def u6():
    y=1.95; wd=D.materials['dwood']; wl=D.materials['plaster']; g=gold('gold6'); gr=bl.mat('pl6',H('#23453a'),rough=.4,coat=.3); [cyl((x,.62,3.88),(x,.62,4.3),.006,D.materials['brass'],col='wall',seg=8) for x in(-1.08,-.54,.0,.54,1.08)]
    box((0,y+.055,4.6),(7,.12,1.0),wl,0,'wall')
    # 匾額
    z=3.40; box((0,y-.035,z),(1.34,.05,.330),wd,.018,'wall',seg=3); box((0,y-.064,z),(1.25,.012,.250),gr,.006,'wall'); text('書中自有黃粱夢',(0,y-.072,z-.004),.172,g,(90,0,0),BR,.002,'wall'); [box((q*.655,y-.066,z),(.018,.016,.300),g,.004,'wall') for q in(-1,1)]; [box((0,y-.066,z+q*.150),(1.30,.016,.016),g,.004,'wall') for q in(-1,1)]
    # 圓鐘與「靜」
    z=3.86; X_=-.40; wt=bl.mat('dial6',H('#fbf5e2'),rough=.5); ik=bl.mat('ink6',H('#241a14'),rough=.6)
    for q,m_ in((-.40,wt),(.40,gr)): cyl((q,y+.0,z),(q,y-.060,z),.205,wd,col='wall',seg=56,bev=.012); cyl((q,y-.058,z),(q,y-.068,z),.170,m_,col='wall',seg=56); tor((q,y-.064,z),.175,.010,g,(90,0,0),'wall',56)
    text('靜',(.40,y-.072,z-.004),.235,g,(90,0,0),BR,.002,'wall')
    for i in range(12): a=i/12*6.283; box((X_+math.sin(a)*.140,y-.070,z+math.cos(a)*.140),(.009 if i%3 else .015,.004,.030),ik,0,'wall',(0,math.degrees(a),0))
    for a,l,w in((62,.082,.015),(0,.128,.010)): t=math.radians(a); box((X_+math.sin(t)*l/2,y-.074,z+math.cos(t)*l/2),(w,.004,l),ik,.002,'wall',(0,a,0))
    # 線板與柱子
    box((0,y-.03,4.16),(7,.14,.09),wd,.02,'wall',seg=3); box((0,y-.05,4.22),(7,.20,.05),wd,.015,'wall'); [box((x,y-.02,3.78),(.10,.08,.74),wd,.012,'wall') for x in(-.80,.80,-1.90,1.90)]
    # 書架頂上：二樓的欄杆與第二層書
    import s6
    for q in(-1,1):
        x0,x1=(.92,2.65) if q>0 else (-2.65,-.92); box(((x0+x1)/2,y-.16,3.44),(x1-x0,.04,.10),wd,.010,'wall'); box(((x0+x1)/2,y-.16,3.76),(x1-x0,.055,.040),wd,.012,'wall'); n=int((x1-x0)/.095)
        for i in range(n+1): x=x0+(x1-x0)*i/n; cyl((x,y-.16,3.48),(x,y-.16,3.75),.013,wd,r2=.013,col='wall',seg=12); ball((x,y-.16,3.60),.021,wd,'wall',(1,1,1.7),seg=12)
        r=np.random.default_rng(40+q); [s6.shelfbooks(f'gal{q}{j}',x0+.02,x1-.02,y+.02,3.50+j*.330,.285,r) for j in(0,1)]; box(((x0+x1)/2,y-.01,3.815),(x1-x0,.16,.024),wd,.004,'wall')
    # 天花板與格子樑
    ghost(box((0,-1.5,4.27),(7,7.2,.05),wl,0,'wall')); [ghost(box((x,-1.5,4.215),(.13,7.,.10),wd,.012,'wall')) for x in(-1.62,-.54,.54,1.62)]; [ghost(box((0,yy,4.215),(7,.13,.10),wd,.012,'wall')) for yy in(1.30,.10,-1.10)]
# ---------------- 電影院：天花板的星星燈、環繞喇叭、壁紙線條 ----------------
def u7():
    Y=5.75; w1=D.materials['wal7']; w2=D.materials['wal7b']; blk=D.materials['blk7']; g=gold('gold7')
    box((0,Y-.045,4.70),(9,.06,.05),g,.010,'wall'); [box((i*.92+.46,Y-.03,5.02),(.80,.05,.52),w2,.03,'wall') for i in range(-5,5)]
    ghost(box((0,1.2,5.36),(9,9.4,.05),bl.mat('ceil7',H('#1c1230'),rough=.95),0,'wall')); st=glow('star7','#fff0cf',dict(N=5.,L=1.6,M=1.6)); r=np.random.default_rng(12); P=[]
    for _ in range(900):
        x,y=r.uniform(-2.6,2.6),r.uniform(.2,5.4)
        if all((x-a)**2+((y-b)*.35)**2>.115**2 for a,b in P): P.append((x,y))
    [ghost(ball((x,y,5.333),float(r.choice((.010,.014,.022),p=(.5,.35,.15))),st,'wall',(1,1.8,.4),seg=10)) for x,y in P]
    # 牆上星星：越往上越多
    for _ in range(46):
        x=r.uniform(-2.7,2.7); z=5.30-abs(r.normal(0,.30)); 
        if z>4.76: ball((x,Y-.062,z),float(r.choice((.008,.012,.018),p=(.5,.35,.15))),st,'wall',(1,.4,1),seg=10)
    # 環繞喇叭：斜斜掛在牆上，看得到後面的吊架
    bd=bl.mat('spk7',H('#3a3548'),rough=.55,bump=(60,.1,2)); gm=weave('cone7','#5d566f','#a39bb8',150,.8,.5,.1); ir=bl.mat('spi7',H('#8d88a0'),rough=.35,metal=.7)
    for x in(-1.98,-1.02,1.02,1.98):
        cyl((x,Y-.02,4.33),(x,Y-.16,4.30),.022,ir,col='wall',seg=14); [box((x+q*.150,Y-.13,4.20),(.014,.20,.045),ir,.004,'wall',(-14,0,0)) for q in(-1,1)]; box((x,Y-.19,4.15),(.28,.20,.42),bd,.030,'wall',(-14,0,0),seg=3); box((x,Y-.300,4.150),(.225,.014,.300),gm,.020,'wall',(-14,0,0),seg=3); box((x,Y-.343,3.972),(.070,.008,.018),g,.002,'wall',(-14,0,0))
    # 放映窗上面的霓虹：三廳
    z=4.17; ne=glow('neon7','#ff86b4',dict(N=5.5,L=3.2,M=3.4,F=0)); nb=glow('neon7b','#7fe0ff',dict(N=3.4,L=2.0,M=2.2,F=0)); box((0,Y-.075,z),(.44,.05,.80),bd,.05,'wall',seg=3); [text(c_,(0,Y-.112,z+q*.175),.29,ne,(90,0,0),FT,.006,'wall') for c_,q in(('三',1),('廳',-1))]
    R_=.045; w_,h_=.190,.370; pts=[]
    for cx,cz,a0 in((w_-R_,h_-R_,0),(-w_+R_,h_-R_,90),(-w_+R_,-h_+R_,180),(w_-R_,-h_+R_,270)): pts+=[(cx+R_*math.cos(math.radians(a0+a)),Y-.112,z+cz+R_*math.sin(math.radians(a0+a))) for a in range(0,91,15)]
    curve(pts+[pts[0]],.0075,nb,'wall',poly=True); lamp((0,Y-.45,z),(0,Y,z-.35),(.5,.5),2.2,(1,.45,.68),dict(N=1.,L=.55,M=.6))
# ---------------- 診所：輕鋼架天花板、燈盤、冷氣、衛教標語 ----------------
def u8():
    W=.95; wh=D.materials['wht8']; sg=D.materials['sg8']; drk=D.materials['drk8']; wd=D.materials['wd8']
    # 衛教標語
    pb=bl.mat('pbn8',H('#ffd45e'),rough=.6); pu=bl.mat('pun8',H('#3a2a5a'),rough=.6); z=3.225; box((-.02,W-.010,z),(1.72,.012,.285),pb,.004,'wall'); text('打呼　不等於　睡得好',(.06,W-.019,z+.012),.146,pu,font=BF,ext=.001,col='wall'); s=S('#fbf6ea') # 旁邊一隻不以為然的羊
    for i in range(12): a=i/12*6.283; s.ell((.062*math.cos(a),0,.062*math.sin(a)),(.036,.022,.036),k=.008) if i else None
    s.ell((0,-.012,-.008),(.044,.024,.056),k=.006,col='#5a4a46',ck=.003); [s.ell((q*.062,-.008,.004),(.030,.012,.014),(0,q*-20,0),k=.004,col='#5a4a46',ck=.002) for q in(-1,1)]; [s.cap((q*.026,-.034,.006),(q*.010,-.036,.004),.0035,k=.001,col='#fbf6ea',ck=.001) for q in(-1,1)]; sdf(s,(-.13,-.06,-.12),(.13,.05,.12),.005,4000,bl.mat('shp8',vcol=True,rough=.7),(-.775,W-.030,z),col='wall')
    # 冷氣
    s=S('#fbf8f0'); s.box((0,0,0),(.46,.10,.135),.045,k=0); s.box((0,-.080,-.098),(.40,.045,.022),.012,op='sub',k=.006,col='#8f979c',ck=.003); s.box((0,-.088,-.108),(.39,.030,.006),.003,(24,0,0),k=.001,col='#e9e6dc',ck=.001); s.box((.33,-.100,.045),(.040,.004,.010),.003,op='paint',k=1.,ck=.001,col='#4fae8f'); sdf(s,(-.50,-.15,-.17),(.50,.12,.16),.010,5200,bl.mat('ac8',vcol=True,rough=.35,coat=.2),(1.28,W-.12,3.20),(0,0,0),1.,'wall')
    # 天花板：格子、燈盤、灑水頭
    tl=bl.mat('tile8',H('#efeadc'),rough=.9,bump=(70,.25,3)); al=bl.mat('tb8',H('#c9ccc8'),rough=.4,metal=.4); ghost(box((0,-3.1,3.625),(7,8.1,.03),tl,0,'wall')); [ghost(box((x,-3.1,3.606),(.030,8.1,.012),al,0,'wall')) for x in np.arange(-3.0,3.1,.60)]; [ghost(box((0,W-.62-.60*j,3.6055),(7,.030,.012),al,0,'wall')) for j in range(12)]; box((0,W-.012,3.585),(6,.030,.045),wh,.006,'wall')
    pn=glow('panel8','#fff6e2',dict(L=3.4,N=.55,M=.35))
    for x,j in((-.60,3),(.60,3),(-.60,6),(.60,6),(-1.80,3),(1.80,3),(-1.8,6),(1.8,6)): ghost(box((x,W-.92-.60*j+.60,3.602),(.55,.55,.014),pn,.004,'wall'))
    [ghost(cyl((x,W-.92-.60*j+.60,3.57),(x,W-.92-.60*j+.60,3.61),.030,al,col='wall',seg=20)) for x,j in((0,2),(0,5))]
