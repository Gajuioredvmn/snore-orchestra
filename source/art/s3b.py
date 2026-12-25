# 第三樂章 教召寢室：四張鐵床，床尾有班長的帽子像鯊魚鰭
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import headobj,pillow,cloth,garment,upright,hand
HS=.325; BX=.525
CAM=dict(at=(0,-.04,.2),el=49,dist=11.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']; WIN='nsky'
POS=dict(hu=(-BX,2.0),meng=(BX,2.0),fang=(-BX,-.42),yao=(BX,-.42))
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=2.62,z0=.0,rows=5,n=8,w=3.6); curtain(-2.1,-1.18,2.5,0,2.6,gather=.5); curtain(2.1,1.18,2.5,0,2.6,gather=.5)
def quilt(name,x,yf,yn,z0,hw=.47,bw=.27,bh=.26,c1='#5b6540',c2='#434b2e',belly=1.,seed=0,mt=None,knee=.0,nh=.40):
    """軍毯：身體的起伏＋皺褶，兩側垂在床沿；s 腳→脖子"""
    nu,nv=57,96; u=np.linspace(-1,1,nu); t=np.linspace(0,1,nv); r=np.random.default_rng(seed); P=np.zeros((nv,nu,3)); L=yn-yf
    wd=np.interp(t,[0,.06,.14,.35,.55,.75,.9,1],[.0,.55,.70,.62,.86,1.05,1.0,.86])*bw; ht=np.interp(t,[0,.05,.12,.2,.38,.55,.72,.86,.94,1],[.0,.75,1.0,.62,.58,.80*belly,1.02,1.0,.75*nh/bh,nh/bh])*bh; k=np.hanning(9)[1:-1]; k/=k.sum(); sm=lambda a:np.convolve(np.pad(a,3,'edge'),k,'valid'); wd=sm(wd); ht=sm(ht); wd[0]=.02
    X=u[None]*hw; body=np.exp(-(np.abs(X)/(wd[:,None]+.02))**2.6)*ht[:,None]
    if knee: body+=knee*np.exp(-((X+.05)/.13)**2-((t[:,None]-.33)/.10)**2)
    fold=np.zeros((nv,nu))
    for i in range(26): # 從身體往外放射的布皺
        cy=r.uniform(.05,.95); an=r.uniform(-.6,.6); sd=1 if i%2 else -1; w=r.uniform(.012,.028); a=r.uniform(.008,.020); d=(t[:,None]-cy)*L-an*(X*sd-.12); fold+=a*np.exp(-(d/w)**2)*np.clip((X*sd-.10)/.14,0,1)*np.exp(-np.clip(X*sd-.40,0,1)/.05)
    for i in range(16): cy=r.uniform(.1,.9); cx=r.uniform(-.8,.8)*bw; d=(t[:,None]-cy)*L-r.uniform(-.4,.4)*(X-cx); fold+=r.uniform(-.006,.008)*np.exp(-(d/.022)**2-((X-cx)/.11)**2)
    drop=np.clip((np.abs(u)-.90)/.10,0,1)**1.5*.16
    P[:,:,0]=x+X*(1-.0*t[:,None]); P[:,:,1]=yf+L*t[:,None]; P[:,:,2]=z0+.028+body+fold-drop[None]; P[0,:,2]-=.05; P[1,:,2]-=.01
    C=np.zeros((nv,nu,3)); C[:]=hexc(c1); st=(np.abs(t-.90)<.012)|(np.abs(t-.865)<.008); C[st]=hexc('#c9c39a'); C[t>.945]=hexc('#e9e6da'); C*= (1+.10*np.sin(np.linspace(0,60,nv))[:,None,None]*0); C[np.broadcast_to((np.abs(u)>.93)[None],(nv,nu))]=hexc(c2)
    s=np.broadcast_to((t*1.0)[:,None],(nv,nu)); lat=np.broadcast_to(u[None],(nv,nu)); return cloth(name,P,C,s,lat,mt or bl.mat('wool_'+name,vcol=True,rough=.95,spec=.12,sheen=.6,bump=(170,.35,3)))
def bed(x,y0,y1,ir,ms,front=0):
    z=.40; box((x,(y0+y1)/2,z-.07),(.96,y1-y0-.02,.15),ms,.05,'set',seg=4)
    for yy,h in((y0-.035,.62),(y1+.035,.60 if front else .98)):
        for q in(-1,1): cyl((x+q*.47,yy,0),(x+q*.47,yy,h),.021,ir,col='set',seg=14); ball((x+q*.47,yy,h),.026,ir,'set',seg=14)
        cyl((x-.47,yy,h-.03),(x+.47,yy,h-.03),.018,ir,col='set',seg=14); cyl((x-.47,yy,.32),(x+.47,yy,.32),.018,ir,col='set',seg=12); [cyl((x+i*.157,yy,.32),(x+i*.157,yy,h-.03),.010,ir,col='set',seg=10) for i in(-2,-1,0,1,2)]
    for q in(-1,1): box((x+q*.475,(y0+y1)/2,.30),(.02,y1-y0+.05,.05),ir,.004,'set')
import toybody as tb
import sleepers as sl
def person(k,x,yh,**kw):
    z=.402; sl.Lie.START=yh-2.02; p=getattr(sl,k)(x,yh,z,HS,**kw); tb.pillow(x,yh+.06,z+.095,.70,.46,.16,'#eef1e8','#b9c6a0',p.M,HS); return p
def boots(x,y,mt,rot=0):
    for q in(-1,1):
        s=S('#15120f'); s.box((0,-.02,-.02),(.052,.14,.045),.04,k=0); s.cyl((0,.07,.10),.056,.12,.02,(90,0,0),k=.03); s.ell((0,.07,.24),(.044,.044,.05),op='sub',k=.01,col='#050404',ck=.01); s.box((0,-.015,-.062),(.058,.15,.016),.01,k=.003,col='#080706',ck=.003); [s.cap((-.026,-.045+.014*i,.045+i*.030),(.026,-.045+.014*i,.045+i*.030),.0055,k=.002,col='#3a342c',ck=.002) for i in range(6)]
        sdf(s,(-.1,-.2,-.1),(.1,.17,.28),.010,3400,mt,(x+q*.075,y,.078),(0,0,rot),1.,'set')
def build(ppl=True):
    conc=wood('conc','#4d544c','#7b8375',(7,7,7),.42,.06); conc.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.25; ir=bl.mat('iron',H('#46503f'),rough=.45,metal=.2,bump=(60,.08,2)); ms=weave('matt','#8b8f78','#b4b79c',60,.9,.3,.2)
    box((0,-1,-.03),(7,9,.06),conc,0,'set'); wl=bl.mat('wall1',H('#b9bfa8'),rough=.8,bump=(25,.10,4)); wl2=bl.mat('wall2',H('#58684a'),rough=.7,bump=(25,.10,4))
    for k,(x,yh) in POS.items(): bed(x,yh-2.08,yh+.36,ir,ms,yh<0)
    # 後牆：上白下綠
    box((0,2.86,.27),(6,.08,.56),wl2,0,'wall'); box((0,2.86,.565),(6,.085,.03),bl.mat('wl3',H('#2f3b28'),rough=.6),0,'wall')
    wx,wz,ww,wh=-.60,1.40,.98,.92; wd=wood('wf','#3a4a33','#5d6f4d',(3,3,3),.6,.15)
    for a,b in((-3,wx-ww/2),(wx+ww/2,3)): box(((a+b)/2,2.86,1.7),(b-a,.08,2.3),wl,0,'wall')
    box((wx,2.86,.75),(ww,.08,.38),wl,0,'wall'); box((wx,2.86,2.4),(ww,.08,1.08),wl,0,'wall')
    for x in(wx-ww/2,wx,wx+ww/2): box((x,2.81,wz),(.045,.07,wh+.05),wd,.006,'wall')
    for z in(wz-wh/2,wz,wz+wh/2): box((wx,2.81,z),(ww+.05,.07,.045),wd,.006,'wall')
    def sky(col,top,bot,star):
        m=bpy.data.materials.new('sky'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=bl.node; o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H(bot),1); rp.color_ramp.elements[1].color=(*H(top),1); nt.links.new(rp.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); box((wx,3.6,1.0),(4,.02,3.4),m,0,col,name=col+'_p')
        if star: ball((wx+.10,3.5,.98),.13,bl.mat('moon'+col,(0,0,0),emit=H('#fff2cf'),est=5.),col)
    sky('nsky','#1a2a6a','#5a74c8',1); sky('msky','#7fb0e8','#ffd9a0',0)
    # 內務櫃、豆腐被、鋼盔、水壺
    lk=bl.mat('lock',H('#6a7a5c'),rough=.45,metal=.3,bump=(40,.05,2)); 
    for i,x in enumerate((.30,.72,1.14)):
        box((x,2.62,.42),(.40,.36,.84),lk,.012,'wall'); box((x,2.435,.42),(.36,.012,.78),lk,.008,'wall'); [box((x,2.425,.66+.035*j),(.18,.008,.012),bl.mat('slot',H('#20261b'),rough=.6),.002,'wall') for j in range(3)]; cyl((x+.13,2.425,.40),(x+.13,2.40,.40),.014,ir,col='wall',seg=12)
        s=S('#6d7a4e'); [s.box((0,0,.045+.072*j),(.155,.125,.034),.026,k=0 if j==0 else .006) for j in range(4)]; sdf(s,(-.2,-.17,-.01),(.2,.17,.32),.012,4200,bl.mat('tofu',vcol=True,rough=.95,sheen=.5,bump=(150,.3,2)) if not bpy.data.materials.get('tofu') else bpy.data.materials['tofu'],(x,2.62,.845),(0,0,0),1.,'wall')
        if i!=1:
            h=S('#4b5a37'); h.ell((0,0,0),(.13,.145,.11),k=0); h.half((0,0,-.025),(0,0,0),op='isec',k=.01) if 0 else None; h.cyl((0,0,-.03),.155,.012,.01,(90,0,0),k=.03); h.box((0,0,-.13),(.3,.3,.09),.01,op='sub',k=.01); r=np.random.default_rng(i); [h.ell(tuple(r.normal(size=3)*np.array((.1,.1,.07))+np.array((0,0,.04))),tuple(r.uniform(.025,.055,3)),op='paint',k=.9,ck=.012,col=('#2f3a24','#7a7448','#5d6b43')[j%3]) for j in range(26)]; sdf(h,(-.2,-.2,-.08),(.2,.2,.14),.010,4200,bl.mat('helm',vcol=True,rough=.6,bump=(80,.2,2)) if not bpy.data.materials.get('helm') else bpy.data.materials['helm'],(x,2.60,1.205),(-6,0,i*9),1.,'wall')
    # 靴子排成一直線
    bt=bl.mat('boot',vcol=True,rough=.35,coat=.4)
    for x in(-BX-.22,-BX+.22,BX-.22,BX+.22): boots(x,-2.78,bt)
    if ppl:
        for k,(x,yh) in POS.items(): person(k,x,yh)
        print('\n'.join(sl.LOG),flush=True)
        yanbust(0,-3.70,1.02,.40)
def camo(s,pts,r,sc,k=.92): [s.ell(tuple(p),tuple(r.uniform(.05,.11,3)*sc),op='paint',k=k,ck=.02,col=('#4a5a34','#a89f6c','#38452a','#7f8f58')[i%4]) for i,p in enumerate(pts)]
def yanbust(x,y,z,sc,tilt=40,name='bust_yan'): # 班長：床尾探出來；平常只看得到帽子
    o,M=tb.headobj('yan',(x,y+.02,z+.46),sc,R=upright(tilt,0,0)); s=S('#6f7d4c'); r=np.random.default_rng(5); s.ell((x,y,z-.40),(.40,.28,.50),k=0); s.cap((x-.27,y,z-.06),(x+.27,y,z-.06),.17,k=.12)
    for q in(-1,1): s.cap((x+q*.36,y,z-.10),(x+q*.46,y-.10,z-.46),.115,.10,k=.05)
    camo(s,[(x+.46*math.sin(a),y-.30*math.cos(a),r.uniform(z-.75,z+.10)) for a in r.uniform(-1.8,1.8,80)],r,1.15)
    for q in(-1,1): s.box((x+q*.105,y-.235,z+.055),(.085,.020,.055),.014,(38,0,q*-18),k=.012,col='#5f6d40',ck=.004)
    s.box((x+.17,y-.275,z-.20),(.085,.012,.030),.006,(6,0,14),k=.004,col='#f3ead0',ck=.003)
    tb.sdact(name,s,(x-.66,y-.46,z-.62),(x+.66,y+.36,z+.20),.0155,6000)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('nsky',g in 'NLF'); vis('msky',g=='M'); vis('dream',not real); vis('sheep',False)
    for m in bpy.data.materials:
        if m.name.startswith('moon'): m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=5. if g=='N' else 0.
        if m.name.startswith('sky'): 
            for n in m.node_tree.nodes:
                if n.type=='EMISSION': n.inputs[1].default_value={'N':1.,'M':1.8}.get(g,0)
    if g=='N': bl.world((.03,.05,.12),.6); bl.area((-2.2,7.2,6.6),(-.2,.2,.4),.35,1500,(.55,.7,1.)); bl.area((-2.2,-3.0,5.6),(0,-.2,.4),2.4,110,(.42,.58,1.)); bl.area((3.0,1.2,3.0),(0,.2,.4),1.4,32,(.6,.62,1.))
    if g=='L': bl.world((0,0,0),0); bl.area((3.3,-.6,1.4),(0,-.4,.45),(.22,1.7),60,(1,.78,.46)); bl.area((2.2,-4.6,3.0),(0,-1.,.4),.5,40,(1,.75,.45))
    if g=='M': bl.world((.42,.5,.7),.42); bl.area((-2.4,7.4,4.6),(.2,-.6,.2),.4,2300,(1,.76,.46)); bl.area((0,-3,6.6),(0,-.3,0),3,150,(.85,.92,1))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.3,-3.8,5.4),(0,.2,.4),.8,470,(1,.8,.5)); bl.area((2.3,-3.2,5.7),(0,0,.4),.8,330,(1,.68,.5)); bl.area((0,4.8,4.4),(0,.9,.4),1.6,330,(1,.55,.4)); bl.area((0,-4.4,.1),(0,0,.5),(2.8,.2),45,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'N'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s3_{g}.png')
