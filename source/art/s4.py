# 第四樂章 過年老家客廳：全家打地鋪，一條紅花大棉被
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import headobj,pillow,cloth,CL
HS=.232; XS=(-.84,-.28,.28,.84); WHO=('ba','ma','jie','dog'); YH=.40; import toybody as tb
PJ=dict(ba='#f4f1ea',ma='#8fc7a4',jie='#ffb3c6',dog='#e8b06c',mo='#9fb4e0'); PEONY=dict(p=10,q=4,c=['#d4283a','#ffd3df','#ffd24a','#2f9a5a'],cb='#fff3e2')
CAM=dict(at=(0,.10,.1),el=47,dist=10.7,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']; WIN='nsky'; TV='tvscreen'
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=1.9,z0=.0,rows=6,n=8,w=3.5); curtain(-2.0,-1.12,1.8,0,2.8,gather=.55); curtain(2.0,1.12,1.8,0,2.8,gather=.55)
def flowers(X,Y): # 客家花布：大牡丹、葉子、小花
    r=np.random.default_rng(9); C=np.zeros(X.shape+(3,)); C[:]=hexc('#c2182b'); 
    def put(cx,cy,R,rot,c1,c2,c3):
        dx,dy=X-cx,Y-cy; d=np.hypot(dx,dy); a=np.arctan2(dy,dx)+rot
        for (k,rr,col,sh) in ((7,1.,c1,.16),(6,.72,c2,.18),(5,.42,c3,.2)):
            e=R*rr*(1-sh+sh*np.abs(np.cos(a*k/2+rr*3))**.7); m=d<e; C[m]=np.array(hexc(col)); rim=(d<e)&(d>e*.90); C[rim]=np.array(hexc(col))*.72
        m=d<R*.13; C[m]=hexc('#f7c93a')
    def leaf(cx,cy,l,w,rot,c):
        dx,dy=X-cx,Y-cy; u=dx*math.cos(rot)+dy*math.sin(rot); v=-dx*math.sin(rot)+dy*math.cos(rot); t=np.clip(u/l,0,1); m=(u>0)&(u<l)&(np.abs(v)<w*np.sin(np.pi*t)**.8); C[m]=hexc(c); m=m&(np.abs(v)<.004); C[m]=hexc('#bfe08a')
    cs=[(i*.47+(j%2)*.235-1.4+r.uniform(-.03,.03),j*.40-2.3+r.uniform(-.03,.03)) for i in range(7) for j in range(8)]
    for q,(cx,cy) in enumerate(cs):
        for k in range(4): leaf(cx,cy,.205,.040,r.uniform(0,6.28),('#1f7a4a','#2f9a5a','#17603c')[k%3])
    for q,(cx,cy) in enumerate(cs):
        p=[('#f28fb0','#f7b6cc','#fde4ec'),('#fdf0f2','#f9c9d6','#f28fb0'),('#f7b93a','#fbd774','#fff0c0'),('#7fc4e0','#b8e2f0','#f2fbff')][q%4 if q%7 else 3]; put(cx,cy,.125*r.uniform(.88,1.12),r.uniform(0,6),*p)
    for q in range(90): put(r.uniform(-1.4,1.4),r.uniform(-2.4,.6),.026,0,'#fdf0f2','#f7b93a','#f7b93a')
    return C
WHO3=None; HS3=.262
def build(ppl=True):
    ter=bl.mat('ter',None,rough=.28,coat=.4); nt=ter.node_tree; p=nt.nodes['Principled BSDF']; tc=bl.node(nt,'ShaderNodeTexCoord'); vo=bl.node(nt,'ShaderNodeTexVoronoi',inp={'Scale':42.}); rp=bl.node(nt,'ShaderNodeValToRGB'); rp.color_ramp.interpolation='CONSTANT'; e=rp.color_ramp.elements; e[0].color=(*H('#8f8a78'),1); e[1].position=.55; e[1].color=(*H('#5f5a4e'),1); [setattr(rp.color_ramp.elements.new(a),'color',(*H(c),1)) for a,c in((.68,'#c9c2ac'),(.80,'#7a3f33'),(.88,'#8f8a78'),(.94,'#2f3b35'))]
    nt.links.new(tc.outputs['Object'],vo.inputs['Vector']); sp=bl.node(nt,'ShaderNodeSeparateColor'); nt.links.new(vo.outputs['Color'],sp.inputs[0]); nt.links.new(sp.outputs[0],rp.inputs[0]); nt.links.new(rp.outputs[0],p.inputs['Base Color'])
    br=bl.mat('brass',H('#a98a3f'),rough=.4,metal=.9); box((0,-1,-.03),(7,9,.06),ter,0,'set'); [box((x,-1,.001),(.012,9,.003),br,0,'set') for x in(-1.6,-.8,0,.8,1.6)]; [box((0,y,.001),(7,.012,.003),br,0,'set') for y in(-3.4,-2.6,-1.8,1.0,1.8)]
    mat_=weave('mato','#d9c9a0','#efe4c4',70,.9,.3,.2); box((0,-.62,.012),(2.52,2.42,.028),mat_,.01,'set')
    import sleepers as sl,posing as ps
    W_=WHO3 or tuple(zip(XS,WHO)); ks=[q[1] for q in W_]; sc=HS3 if WHO3 else HS; f=sc/.285; z0=.055; hw=1.24; yf=-1.22 if not WHO3 else -1.75
    box((0,(yf-.32+YH+.36)/2,.030),(2.50,YH+.36-yf+.32,.055),bl.mat('fut4',H('#f1e6cc'),rough=.9,sheen=.4,bump=(80,.2,3)),.025,'set',seg=3); fl=lambda X,Y: np.where(np.abs(X)<1.25,z0,.0)
    L,zz=sl.fam(W_,YH,z0,sc,PEONY,hw,yf,fl); sl.family(L,zz)
    for i,(x,k) in enumerate(W_):
        M=L[i].M if L[i] else sl.doggy(x,YH,z0,sc,zz,hw); tb.pillow(x,YH+.055*f,.135*f+.02,.60*f,.42*f,.145*f,('#ffe9c9','#ffd9e2','#d9ecf7','#e9dcc0')[i%4],('#f0a868','#f58fa8','#8fbfe0','#b98a50')[i%4],M,sc)
        if k in('ma','jie'): q=1 if k=='jie' else -1; box((x+.18*q,YH+.235,.075),(.10,.16,.006),bl.mat('hb'+k,H('#d2202c'),rough=.5),.002,'set',(4,0,14*q)); box((x+.18*q,YH+.25,.0795),(.05,.05,.002),bl.mat('hg'+k,H('#e8b83a'),rough=.3,metal=.7),.001,'set',(4,0,45))
        ps.lane(k,x,-2.35,YH-.335*f,ps.surf(L[i].C if L[i] else [],zz,lambda x_,y_: z0 if y_>yf-.30 else .0))
    print('\n'.join(sl.LOG),flush=True)
    if not WHO3:
        for x,k in W_:
            for q in(-1,1): tb.footpair(f'foot_{k}_{"L" if q<0 else "R"}',x+q*.098,yf-.030,.050,q,tb.SK[k],1.10,sock=dict(jie='#ffd45e',ba=None).get(k),dog=k=='dog')
    # 寶寶籃
    rt=wood('rat','#a8763c','#dcae6a',(9,9,9),.6,.3); by=1.20
    for j in range(5): z=.045+j*.05; pts=[((.30+.012*j)*math.cos(a)*(1+.012*math.sin(a*24+j*math.pi)),by+(.40+.012*j)*math.sin(a)*(1+.012*math.sin(a*24+j*math.pi)),z) for a in np.linspace(0,2*math.pi,97)[:-1]]; curve(pts,.027,rt,'set',True)
    for i in range(24): a=i/24*2*math.pi; cyl((.302*math.cos(a),by+.402*math.sin(a),.02),(.352*math.cos(a),by+.452*math.sin(a),.29),.011,rt,col='set',seg=8)
    o,M=tb.headobj('baby',(0,by+.10,.345),.185,30); tb.pillow(0,by+.13,.20,.36,.27,.085,'#fff8e8','#ffd98a',M,.185); zb,_=tb.quilt('quilt_baby',0,by-.36,by-.075,.20,.268,dict(p=8,q=1,c=['#ffe38f','#fff6da','#ffffff','#ffb3a0'],cb='#ffffff'),nu=45,nv=40,body=.075,th=.03,b=.055,legs=False,wav=.004,z1=.19)
    s=S('#fff3d6'); tb.shoulders(s,0,by-.055,.27,.085,'#bfe3f2','#ffffff',collar=False)
    for q in(-1,1): s.ell((q*.105,by-.095,.345),(.045,.042,.036),k=.004,col=tb.SK['baby'],ck=.003)
    tb.sdact('body_baby',s,(-.24,by-.20,.14),(.24,by+.08,.48),.0072,2600)
    if not WHO3: tb.slippers(-1.03,-1.90,'#2f6fd0','#f4f6fa',12); tb.slippers(-.10,-2.02,'#e0607f','#fff0f3',-8); tb.slippers(.62,-1.88,'#2f6fd0','#f4f6fa',-14)
    # 電視櫃＋電視
    wd2=wood('cab','#3c1f12','#7d4a2a',(2.5,9,9),.4,.2); box((-.10,2.12,.21),(2.6,.52,.42),wd2,.02,'wall'); [box((-1.1+i*.52,1.855,.20),(.46,.02,.30),wd2,.012,'wall') for i in range(5)]; [ball((-1.1+i*.52+.17,1.835,.21),.016,br,'wall',seg=12) for i in range(5)]
    tvc=wood('tvc','#4a2b18','#8a5733',(3,9,9),.35,.15); box((-.60,2.10,.78),(.86,.46,.70),tvc,.035,'wall',(0,0,0),seg=4); blk=bl.mat('tvb',H('#15151a'),rough=.35); box((-.68,1.862,.79),(.60,.03,.54),blk,.05,'wall',seg=5)
    scm=bl.mat('tvsm',(.02,.03,.03),rough=.12,coat=1.,emit=(.55,.85,1.),est=0.); b=box((-.68,1.845,.79),(.52,.02,.43),scm,.06,'wall',seg=6,name='tvscreen'); 
    for z in(.98,.87): cyl((-.27,1.865,z),(-.27,1.835,z),.032,br,col='wall',seg=20,bev=.004)
    [box((-.27,1.864,.60+.028*i),(.10,.006,.010),blk,.002,'wall') for i in range(5)]; [cyl((-.60+q*.03,2.1,1.13),(-.60+q*.30,2.05,1.55),.007,bl.mat('ant'+str(q),H('#c9ced4'),rough=.2,metal=1.),col='wall',seg=8) for q in(-1,1)]
    # 橘子塔、糖果盒、茶壺
    og=bl.mat('orange',H('#ee7d1a'),rough=.42,sss=.15,sssc=.02,bump=(170,.25,2)); pl=bl.mat('plate',H('#e9f0ec'),rough=.2,coat=.6); cyl((.38,2.06,.42),(.38,2.06,.445),.21,pl,r2=.24,col='wall',seg=36,bev=.004); lf=bl.mat('leaf',H('#2f7a34'),rough=.5)
    for z,rr,n in((.515,.135,6),(.515,0,1),(.625,.075,3),(.735,0,1)):
        for i in range(n): a=i/n*6.283+z*3; ball((.38+rr*math.cos(a),2.06+rr*math.sin(a),z),.073,og,'wall',(1,1,.9),seg=20); 
    box((.38,2.02,.80),(.09,.004,.06),bl.mat('fu',H('#d2202c'),rough=.6),.001,'wall',(-70,0,45)); sd=S('#c2182b'); sd.cyl((0,0,.05),.19,.05,.02,(90,0,0),k=0); sd.cyl((0,0,.112),.196,.014,.01,(90,0,0),k=.003,col='#8f101c',ck=.003); sd.ell((0,0,.145),(.03,.03,.022),k=.004,col='#e8b83a',ck=.003); [sd.ell((.13*math.cos(a),.13*math.sin(a),.127),(.022,.022,.006),k=.002,col='#e8b83a',ck=.002) for a in np.linspace(0,6.28,9)[:-1]]; sdf(sd,(-.24,-.24,-.02),(.24,.24,.2),.011,4500,bl.mat('lacq',vcol=True,rough=.2,coat=.8),(.86,2.02,.42),(0,0,0),1.,'wall')
    # 牆：下半木板、春聯、日曆、福字；右邊是窗
    pn=wood('pan','#5a3a22','#9a6c40',(9,9,1.4),.5,.2); wl=bl.mat('wallh',H('#d9d0b4'),rough=.85,bump=(22,.12,4)); box((0,2.46,.45),(6,.06,.95),pn,0,'wall'); [box((i*.24,2.425,.45),(.012,.01,.95),bl.mat('gr',H('#3a2414'),rough=.8) if i==-12 else bpy.data.materials['gr'],0,'wall') for i in range(-12,13)]; box((0,2.42,.94),(6,.05,.05),wd2,.008,'wall')
    wx,wz,ww,wh=.78,1.62,.90,.86
    for a,b_ in((-3,wx-ww/2),(wx+ww/2,3)): box(((a+b_)/2,2.46,1.9),(b_-a,.06,1.9),wl,0,'wall')
    box((wx,2.46,1.05),(ww,.06,.28),wl,0,'wall'); box((wx,2.46,2.5),(ww,.06,.9),wl,0,'wall'); gf=wood('gwf','#2f4a3a','#4a6f58',(3,3,3),.5,.15)
    for x in(wx-ww/2,wx,wx+ww/2): box((x,2.42,wz),(.04,.06,wh+.04),gf,.005,'wall')
    for z in(wz-wh/2,wz+wh/2): box((wx,2.42,z),(ww+.04,.06,.04),gf,.005,'wall')
    for i in range(1,6): box((wx-ww/2+ww*i/6,2.50,wz),(.012,.012,wh),bl.mat('bar'+str(i),H('#2a2f2c'),rough=.5,metal=.6),0,'wall') # 鐵窗
    def sky(col,top,bot):
        m=bpy.data.materials.new('sky'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=bl.node; o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H(bot),1); rp.color_ramp.elements[1].color=(*H(top),1); nt.links.new(rp.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); box((wx,3.1,1.2),(3,.02,3),m,0,col,name=col+'_p')
    sky('nsky','#101a4a','#3a3f86'); sky('msky','#8fc0ee','#ffdca0')
    # 紅燈籠
    lg=S('#d2202c'); lg.ell((0,0,0),(.15,.15,.125),k=0); [lg.tor((0,0,z),math.sqrt(max(.001,1-(z/.125)**2))*.151,math.sqrt(max(.001,1-(z/.125)**2))*.151,.004,1,(0,0,0),k=.003,col='#8f101c',ck=.003) for z in np.linspace(-.10,.10,7)]; [lg.cyl((0,0,q*.125),.055,.016,.004,(90,0,0),k=.003,col='#e8b83a',ck=.003) for q in(-1,1)]; [lg.cap((.03*math.cos(a),.03*math.sin(a),-.14),(.034*math.cos(a),.034*math.sin(a),-.27),.007,k=.002,col='#e8b83a',ck=.002) for a in np.linspace(0,6.28,8)[:-1]]
    lm=bl.mat('lantm',vcol=True,rough=.6); q=lm.node_tree.nodes['Principled BSDF']; vc=lm.node_tree.nodes.get('Color Attribute') or [n for n in lm.node_tree.nodes if n.type=='VERTEX_COLOR'][0]; lm.node_tree.links.new(vc.outputs[0],q.inputs['Emission Color']); q.inputs['Emission Strength'].default_value=0.
    for x in(-1.12,.18): sdf(lg,(-.2,-.2,-.3),(.2,.2,.18),.010,5200,lm,(x,2.02,1.40),(0,0,0),1.,'wall'); cyl((x,2.02,1.52),(x,2.02,3.2),.005,blk,col='wall',seg=6)
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('nsky',g in 'NLF'); vis('msky',g=='M'); vis('dream',not real); vis('sheep',False)
    M=bpy.data.materials; M['tvsm'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=0.; M['lantm'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=3.4 if g=='L' else 0.
    for m in M:
        if m.name.startswith('sky'): 
            for n in m.node_tree.nodes:
                if n.type=='EMISSION': n.inputs[1].default_value={'N':1.,'M':1.8}.get(g,0)
    if g=='N': bl.world((.03,.05,.12),.55); bl.area((2.2,6.6,5.4),(.1,-.4,.1),.35,900,(.55,.7,1.)); bl.area((-.68,1.80,.79),(-.45,-.6,.1),(.5,.4),26,(.5,.85,1.),name='tv'); bl.area((-1.8,-2.8,5.4),(0,-.4,0),2.4,165,(.46,.6,1.))
    if g=='L': bl.world((0,0,0),0); bl.area((-1.12,1.9,1.36),(-.5,-.4,0),.24,16,(1,.42,.20)); bl.area((.18,1.9,1.36),(.2,-.6,0),.24,18,(1,.42,.20)); bl.area((1.6,-2.4,4.2),(0,-.5,0),1.6,60,(1,.62,.36))
    if g=='M': bl.world((.42,.5,.7),.42); bl.area((2.4,7.0,4.4),(.0,-.6,.1),.4,2100,(1,.76,.46)); bl.area((0,-3,6.4),(0,-.4,0),3,140,(.88,.92,1))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.1,-3.4,4.9),(0,-.1,.1),.7,390,(1,.8,.5)); bl.area((2.1,-2.9,5.2),(0,-.2,.1),.7,280,(1,.68,.5)); bl.area((0,4.0,3.9),(0,.2,.1),1.5,290,(1,.55,.4)); bl.area((0,-3.6,0.),(0,0,.4),(2.6,.2),40,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'N'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s4_{g}.png')
