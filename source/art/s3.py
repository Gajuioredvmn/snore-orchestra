# 第三樂章 教召寢室：四張行軍床並排，床尾有班長的帽子像鯊魚鰭；上半部是牆（小羊從上面飄下來的路線）
import s3b; from s3b import *
import toybody as tb, sleepers as sl
HS=.235; K=HS/.325; YH=-.42; WY=.80
CAM=dict(at=(0,-.04,.2),el=49,dist=11.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']; WIN='nsky'
POS=dict(hu=(-.868,YH),meng=(-.285,YH),fang=(.270,YH),yao=(.875,YH)); FN=dict(hu='hu4',yao='yao4')
def camera(c=CAM): return s3b.camera(c)
def dream(): hall(y0=1.02,z0=.0,rows=9,n=8,w=3.6); curtain(-2.1,-1.16,.90,0,3.6,gather=.5); curtain(2.1,1.16,.90,0,3.6,gather=.5)
def cot(x,y0,y1,ir,ms): # 窄鐵床
    z=.40; w=.26; box((x,(y0+y1)/2,z-.07),(w*2,y1-y0-.02,.15),ms,.045,'set',seg=4)
    for yy,h in((y0-.030,.56),(y1+.030,.84)):
        for q in(-1,1): cyl((x+q*(w-.012),yy,0),(x+q*(w-.012),yy,h),.017,ir,col='set',seg=14); ball((x+q*(w-.012),yy,h),.021,ir,'set',seg=14)
        cyl((x-w+.012,yy,h-.025),(x+w-.012,yy,h-.025),.014,ir,col='set',seg=14); cyl((x-w+.012,yy,.32),(x+w-.012,yy,.32),.014,ir,col='set',seg=12); [cyl((x+i*.098,yy,.32),(x+i*.098,yy,h-.025),.0075,ir,col='set',seg=10) for i in(-2,-1,0,1,2)]
    for q in(-1,1): box((x+q*(w+.004),(y0+y1)/2,.30),(.016,y1-y0+.04,.045),ir,.003,'set')
def person(k,x,yh):
    z=.402; sl.Lie.START=yh-1.70; sl.Lie.HWK=.86; p=getattr(sl,FN.get(k,k))(x,yh,z,HS); sl.Lie.HWK=1.; tb.pillow(x,yh+.05,z+.072,.50,.34,.125,'#eef1e8','#b9c6a0',p.M,HS); return p
def helmet(i,x,y,z,mt):
    h=S('#4b5a37'); h.ell((0,0,0),(.13,.145,.11),k=0); h.cyl((0,0,-.03),.155,.012,.01,(90,0,0),k=.03); h.box((0,0,-.13),(.3,.3,.09),.01,op='sub',k=.01); sdf(h,(-.2,-.2,-.08),(.2,.2,.14),.010,4200,mt,(x,y,z),(-6,0,i*9),1.,'wall')
def build(ppl=True):
    conc=wood('conc','#4d544c','#7b8375',(7,7,7),.42,.06); conc.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.25; ir=bl.mat('iron',H('#46503f'),rough=.45,metal=.2,bump=(60,.08,2)); ms=weave('matt','#8b8f78','#b4b79c',60,.9,.3,.2)
    box((0,-2,-.03),(7,9,.06),conc,0,'set'); wl=bl.mat('wall1',H('#b9bfa8'),rough=.8,bump=(25,.10,4)); wl2=bl.mat('wall2',H('#58684a'),rough=.7,bump=(25,.10,4)); trim=bl.mat('wl3',H('#2f3b28'),rough=.6)
    for k,(x,yh) in POS.items(): cot(x,yh-2.08*K,yh+.34*K,ir,ms)
    # 後牆：下半綠、上半米白，兩扇窗
    box((0,WY,.36),(7,.08,.74),wl2,0,'wall'); box((0,WY-.002,.745),(7,.088,.035),trim,0,'wall')
    wd=wood('wf','#3a4a33','#5d6f4d',(3,3,3),.6,.15); wz,wh=1.98,.86; W=[(-.62,.96)]; xs=[-3.5]
    for wx,ww in W: xs+=[wx-ww/2,wx+ww/2]
    xs.append(3.5)
    for a,b in zip(xs[::2],xs[1::2]): box(((a+b)/2,WY,2.36),(b-a,.08,3.24),wl,0,'wall')
    for wx,ww in W:
        box((wx,WY,(wz-wh/2+.74)/2),(ww,.08,wz-wh/2-.74),wl,0,'wall'); box((wx,WY,(wz+wh/2+3.98)/2),(ww,.08,3.98-wz-wh/2),wl,0,'wall')
        for x in(wx-ww/2,wx,wx+ww/2): box((x,WY-.05,wz),(.042,.07,wh+.05),wd,.006,'wall')
        for z in(wz-wh/2,wz,wz+wh/2): box((wx,WY-.053,z),(ww+.05,.082,.046),wd,.006,'wall')
        box((wx,WY-.085,wz-wh/2-.035),(ww+.14,.13,.035),wd,.008,'wall')
    def sky(col,top,bot,star):
        m=D.materials.new('sky'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=bl.node; o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H(bot),1); rp.color_ramp.elements[1].color=(*H(top),1); nt.links.new(rp.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); box((-.62,WY+.75,1.3),(3.,.02,3.0),m,0,col,name=col+'_p')
        if star: ball((-.40,WY+.62,1.62),.115,bl.mat('moon'+col,(0,0,0),emit=H('#fff2cf'),est=5.),col)
    sky('nsky','#1a2a6a','#5a74c8',1); sky('msky','#7fb0e8','#ffd9a0',0)
    # 一整排內務櫃：豆腐被、鋼盔、水壺
    lk=bl.mat('lock',H('#6a7a5c'),rough=.45,metal=.3,bump=(40,.05,2)); slot=bl.mat('slot',H('#20261b'),rough=.6); tf=bl.mat('tofu',vcol=True,rough=.95,sheen=.5,bump=(150,.3,2)); hm=bl.mat('helm',vcol=True,rough=.6,bump=(80,.2,2)); dy=WY-.24
    for i,x in enumerate(np.arange(-1.62,1.70,.405)):
        box((x,dy,.42),(.385,.34,.84),lk,.012,'wall'); box((x,dy-.175,.42),(.345,.012,.78),lk,.008,'wall'); [box((x,dy-.183,.66+.035*j),(.17,.008,.012),slot,.002,'wall') for j in range(3)]; cyl((x+.125,dy-.183,.40),(x+.125,dy-.208,.40),.013,ir,col='wall',seg=12)
        s=S('#6d7a4e'); [s.box((0,0,.045+.072*j),(.148,.122,.034),.026,k=0 if j==0 else .006) for j in range(4)]; sdf(s,(-.2,-.17,-.01),(.2,.17,.32),.012,4200,tf,(x,dy,.845),(0,0,0),1.,'wall')
        if i%3!=1: helmet(i,x,dy-.01,1.195,hm)
    # 牆上標語、時鐘、掛衣桿
    wh_=bl.mat('board',H('#efe9d6'),rough=.7); rd=bl.mat('redp',H('#c3352b'),rough=.7); ik=bl.mat('inkp',H('#2c3325'),rough=.8); bx=.63
    box((bx,WY-.055,2.02),(1.00,.035,.46),wh_,.010,'wall'); [box((bx,WY-.076,2.02+q*.205),(.94,.006,.012),rd,.001,'wall') for q in(-1,1)]; text('夜間肅靜',(bx,WY-.078,2.075),.185,rd,font=FT,col='wall'); text('打呼者　出列',(bx,WY-.078,1.895),.085,ik,font=FT,col='wall')
    cx,cz=.63,1.585; cyl((cx,WY-.045,cz),(cx,WY-.095,cz),.150,trim,col='wall',seg=40); cyl((cx,WY-.095,cz),(cx,WY-.101,cz),.131,wh_,col='wall',seg=40)
    for a in range(0,360,30): t=math.radians(a); l=.018 if a%90 else .030; box((cx+math.sin(t)*.108,WY-.104,cz+math.cos(t)*.108),(.007,.004,l),ik,.001,'wall',(0,a,0))
    for a,l,w in((305,.075,.012),(12,.108,.008)): t=math.radians(a); box((cx+math.sin(t)*l/2,WY-.107,cz+math.cos(t)*l/2),(w,.004,l),ik,.001,'wall',(0,a,0))
    # 床尾：靴子、藍白拖、臉盆
    bt=bl.mat('boot',vcol=True,rough=.35,coat=.4); yb=YH-2.08*K-.32
    for i,(k,(x,yh)) in enumerate(POS.items()): boots(x-.115,yb,bt); tb.slippers(x+.13,yb-.02,'#2f6fd0','#f4f6fa',rz=(4,-6,8,-3)[i])
    if ppl:
        for k,(x,yh) in POS.items(): person(k,x,yh)
        print('\n'.join(sl.LOG),flush=True)
        yanbust(0,-3.70,1.02,.40)
FT='DelaGothicOne-Regular.ttf'
def lights(g):
    s3b.lights(g)
    if g in 'NM': # 月光與晨光改從新的窗戶打進來
        for o in [o for o in D.objects if o.type=='LIGHT' and o.location.y>5.5]: D.objects.remove(o)
        if g=='N': bl.area((-1.80,5.35,3.95),(.10,-1.35,.40),.30,980,(.55,.7,1.)); bl.area((.9,-.2,3.4),(.3,.8,1.7),1.6,26,(.45,.58,1.))
        if g=='M': bl.area((-1.95,4.85,3.55),(.25,-1.60,.35),.35,1500,(1,.76,.46)); bl.area((.9,-.6,3.4),(.3,.8,1.7),1.8,70,(1,.93,.82))
    if g=='L': bl.area((2.6,-.9,2.5),(.2,.8,1.6),.5,20,(1,.76,.46))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'N'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': D.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s3_{g}.png')
