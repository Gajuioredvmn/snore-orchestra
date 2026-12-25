# 安可一 圖書館閱覽室：四個人趴在長桌後面，圖書館員蹲在書車後面；午後的太陽從大窗戶照進來
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit,actors
from kit import *; from actors import upright
import toybody as tb, sleepers as sl, sl2
HS=.235; XS=(-.81,-.275,.265,.80); T=.745; FT='Huninn-Regular.ttf'
CAM=dict(at=(0,-.12,1.10),el=15,dist=10.,fov=26.4)
GROUPS=['N','L','D0','D1','M','F']; WIN='sky6'; NOSH=lambda n: 'jing' in n or n.startswith('page_')
OCC=[(-2.4,2.4,-.66,.02,.0,T),(-.56,.56,.70,1.02,.0,1.34)] # 擋住後面的人：桌子、書車
def camera(c=CAM): e=math.radians(c['el']); a=c['at']; return bl.cam((a[0],a[1]-math.cos(e)*c['dist'],a[2]+math.sin(e)*c['dist']),a,c['fov'],up='Y')
def dream(): hall(y0=.95,z0=.90,rows=8,n=9,w=3.8); curtain(-2.0,-1.02,.70,0,4.2,gather=.6); curtain(2.0,1.02,.70,0,4.2,gather=.6)
CB=('#a8412f','#c9803a','#2f6f6a','#3b5a8f','#7a4a7f','#d9b04a','#5f7f45','#8f3550','#e2d3b0','#39505f','#b8604a','#6f8fa8','#4a3a34','#d98f7a')
def shelfbooks(name,x0,x1,y,z,h,r,dep=.17,col='wall',lean=True): # 一整排書，做成一個網格
    V=[];F=[];C=[]; x=x0
    while x<x1-.012:
        w=r.uniform(.020,.050); hh=h*r.uniform(.70,.97); d=dep*r.uniform(.78,1.); w=min(w,x1-x); c=np.array(hexc(CB[int(r.integers(0,len(CB)))]))*r.uniform(.75,1.1); t=0
        if lean and r.random()<.045: x+=.05; 
        n=len(V); X=[(a,b,e) for a in(x+.0012,x+w-.0012) for b in(y-d,y) for e in(z,z+hh)]; V+=X; F+=[tuple(n+i for i in q) for q in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3))]; C+=[c]*8
        if r.random()<.55: # 書背上的燙金橫條
            for zz in(.16,.80): n=len(V); V+=[(x+.0016,y-d-.0008,z+hh*zz),(x+w-.0016,y-d-.0008,z+hh*zz),(x+w-.0016,y-d-.0008,z+hh*zz+.007),(x+.0016,y-d-.0008,z+hh*zz+.007)]; F.append((n,n+1,n+2,n+3)); C+=[np.array(hexc('#f0dfae'))]*4
        x+=w
    o=bl.mesh(name,V,F,np.array(C),smooth=False,mat=D.materials.get('bk') or bl.mat('bk',vcol=True,rough=.6,bump=(60,.05,2))); return put(o,col)
def openbook(x,y,z,rz,c,name,w=.128,d=.092): # 攤開的書：兩邊鼓起來的內頁＋封面；另外一張會翻的紙給遊戲用
    cv=bl.mat('cv'+c,H(c),rough=.5); pg=bl.mat('pg',vcol=True,rough=.85); box((x,y,z+.004),(w*2+.018,d*2+.014,.008),cv,.003,'set',(0,0,rz))
    r=np.random.default_rng(abs(hash(name))%997); nu,nv=61,33; u=np.linspace(-1,1,nu); v=np.linspace(-1,1,nv); U,V_=np.meshgrid(u,v); a=np.abs(U); Z=.008+.024*np.sin(np.clip(a,0,1)**.55*math.pi)**.8*.62+.004*(a<.985); Z[:, nu//2]=.008; R=math.radians(rz); X=U*w; Y=V_*d; P=np.stack([x+X*math.cos(R)-Y*math.sin(R),y+X*math.sin(R)+Y*math.cos(R),z+Z],2)
    C=np.zeros((nv,nu,3)); C[:]=hexc('#fbf5e6'); row=((V_+1)*6.5)%1; ln=(row<.42)&(np.abs(V_)<.80)&(a>.16)&(a<.88); C[ln]=np.array(hexc('#a9a294')); 
    if r.random()<.6: s_=1 if r.random()<.5 else -1; m=(U*s_>.22)&(U*s_<.84)&(V_>.0)&(V_<.74); C[m]=np.array(hexc(('#e8a05a','#7fb0c8','#a8c98a','#e58a9a')[int(r.integers(0,4))]))
    o=bl.mesh('ob_'+name,P.reshape(-1,3),actors.grid(nu,nv),C.reshape(-1,3),mat=pg); put(o,'set')
    # 會翻的那一頁：以書脊為軸，靜止時躺在右邊
    nu2,nv2=17,13; u=np.linspace(0,1,nu2); v=np.linspace(-1,1,nv2); U,V_=np.meshgrid(u,v); Z=.0125+.024*np.sin(np.clip(U,0,1)**.55*math.pi)**.8*.62+.004; X=U*w*.985; Y=V_*d*.985; P=np.stack([x+X*math.cos(R)-Y*math.sin(R),y+X*math.sin(R)+Y*math.cos(R),z+Z],2); C=np.zeros((nv2,nu2,3)); C[:]=hexc('#fffaf0'); row=((V_+1)*3.2)%1; C[(row<.4)&(np.abs(V_)<.80)&(U>.14)&(U<.88)]=hexc('#b9b2a3')
    q=actors.cloth('page_'+name,P,C,np.full_like(U,1.4),np.zeros_like(U),pg,stage=False); tb.reg('page_'+name,q,np.full(U.size,1.4),np.zeros(U.size),dd=np.zeros((U.size,3),'f4'),L=2.,meta=dict(kind='b',pv=[round(float(x),4),round(float(y),4),round(float(z+.0125),4)],rz=rz))
def cat(x,y,z,rz,sc,mt): # 圖書館的貓：捲成一圈
    s=S('#e8923e'); s.ell((0,0,.13),(.30,.23,.15),k=0); s.ell((-.10,-.03,.16),(.17,.17,.13),k=.06); s.ell((.20,.03,.15),(.16,.18,.13),k=.06); s.ell((-.24,-.13,.12),(.125,.115,.105),k=.02); s.ell((-.255,-.225,.095),(.060,.045,.045),k=.03,col='#fff3e2',ck=.02)
    for q in(-1,1): s.cap((-.24+q*.070,-.11,.20),(-.24+q*.088,-.10,.27),.040,.010,k=.015)
    s.ell((-.255,-.268,.115),(.014,.010,.010),k=.002,col='#e2707a',ck=.002); [s.cap((-.255+q*.045-.020,-.232,.140),(-.255+q*.045+.020,-.232,.140),.0062,k=.001,col='#3a2018',ck=.001) for q in(-1,1)]
    s.tube((.34,-.02,.07),(.24,-.30,.06),(-.12,-.27,.055),.055,.052,.036,k=.02); s.ell((-.14,-.27,.056),(.05,.040,.038),k=.02,col='#fff3e2',ck=.02)
    for i in range(6): a=-.14+i*.085; s.tor((a,.0,.10),.215,.150,.016,1,(0,90,0),op='paint',k=.75,ck=.02,col='#b8611f')
    return sdf(s,(-.45,-.40,-.02),(.45,.30,.36),.010,9000,mt,(x,y,z),(0,0,rz),sc,'set')
def chair(x,y,rz,wd,cu): # 木椅，背對鏡頭
    R=math.radians(rz); P=lambda a,b,c: (x+a*math.cos(R)-b*math.sin(R),y+a*math.sin(R)+b*math.cos(R),c); seat=.44
    box(P(0,0,seat),(.42,.40,.035),wd,.014,'set',(0,0,rz)); box(P(0,.0,seat+.030),(.37,.35,.035),cu,.016,'set',(0,0,rz),seg=4)
    for a in(-1,1):
        cyl(P(a*.18,.17,0),P(a*.17,.16,seat),.018,wd,col='set',seg=12); cyl(P(a*.19,-.19,0),P(a*.185,-.185,.94),.019,wd,col='set',seg=12)
    for z,h in((.89,.085),(.72,.045),(.60,.045)): box(P(0,-.188,z),(.40,.022,h),wd,.010,'set',(0,0,rz))
def lamp(x,y,z,br,gr): # 吊燈：綠玻璃罩
    cyl((x,y,z+.12),(x,y,3.9),.006,br,col='wall',seg=8); s=[(0.03,.130),(.055,.125),(.10,.105),(.150,.060),(.185,.0),(.190,-.012),(.176,-.004),(.140,.050),(.09,.092),(.03,.112)]; n=40; V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z+h) for r,h in s for i in range(n)]; F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(s)-1) for i in range(n)]; put(bl.mesh('shade',V,F,mat=gr),'wall'); cyl((x,y,z+.11),(x,y,z+.17),.032,br,col='wall',seg=16); ball((x,y,z+.035),.042,D.materials['bulb6'],'wall',seg=16)
WHO=None
def people():
    sl2.wen(XS[0],HS); sl2.bao(XS[1],HS); sl2.lun(XS[2],HS*.97); sl2.tong(XS[3],HS*.93); sl2.jing(.0,.98,1.56,HS); print('\n'.join(sl.LOG),flush=True)
def build(ppl=True):
    dk=wood('dwood','#4a2816','#8a5530',(1.4,12,12),.42,.12); dk.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.3; tw=wood('twood','#8a5a34','#c58d55',(1.2,10,10),.38,.10); tw.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.45; br=bl.mat('brass',H('#c79a4a'),rough=.28,metal=1.); wl=bl.mat('plaster',H('#e9dfc8'),rough=.9,bump=(24,.12,4)); gr=bl.mat('greeng',H('#1f8a5e'),rough=.12,spec=.6,coat=.6); gr.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value=(*H('#3fd08a'),1); bl.mat('bulb6',(1,.9,.7),emit=H('#ffd79a'),est=6.); cu=velvet('cush','#2f6a5c')
    # 地板：人字拼
    fl=[wood('fl%d'%i,a,b,(2.,16,16),.34,.10) for i,(a,b) in enumerate((('#7a4a28','#a8703f'),('#8a5732','#b98149'),('#6d4124','#9a6236')))]; [m.node_tree.nodes['Principled BSDF'].inputs.__getitem__('Coat Weight').__setattr__('default_value',.35) for m in fl]
    c_=.40
    for i in range(-7,8):
        for j in range(-13,4):
            for q in(-1,0,1): cx,cy=i*c_,j*c_+.1; h=(i+j)%2; box((cx+(q*c_/3 if h else 0),cy+(0 if h else q*c_/3),-.012),((c_/3 if h else c_)-.004,(c_ if h else c_/3)-.004,.024),fl[(i*5+j*3+q)%3],.0015,'set',seg=1)
    box((0,-2.2,-.03),(5.8,6.8,.02),bl.mat('flu',H('#2a170c'),rough=.8),0,'set')
    # 長桌：桌面、牙板、桌腳
    box((0,-.32,T-.022),(3.5,.68,.044),tw,.012,'set',seg=3); box((0,-.622,T-.095),(3.3,.022,.105),tw,.004,'set'); box((0,-.02,T-.095),(3.3,.022,.105),tw,.004,'set')
    for x in(-1.42,1.42): box((x,-.32,.33),(.085,.52,.64),tw,.010,'set'); box((x,-.32,.035),(.13,.62,.07),tw,.012,'set')
    box((0,-.32,.20),(2.8,.06,.05),tw,.008,'set'); box((0,.20,.36),(3.2,.03,.70),bl.mat('modesty',H('#5a3a22'),rough=.7),0,'set')
    box((0,-.32,T+.0012),(3.05,.50,.0016),velvet('mat6','#2c5a49'),0,'set')
    [openbook(x,-.500,T+.002,a,c,n) for x,a,c,n in((XS[0]+.0,3,'#c9503a','wen'),(XS[1]+.0,-4,'#3a6a9a','bao'),(XS[2]+.02,5,'#7a5a9a','lun'),(XS[3]-.0,-3,'#e2a03a','tong'))]
    # 名牌：安靜（她就叫這個名字）
    np_=S('#d9b877'); np_.box((0,0,.030),(.105,.028,.030),.004,k=0); 
    # 書架牆與窗
    y=1.95; W=(-.62,.62); box((0,y+.06,3.55),(7,.12,1.2),wl,0,'wall'); box((0,y+.06,.50),(1.3,.12,1.0),dk,0,'wall')
    for q in(-1,1):
        x0,x1=(.70,2.65) if q>0 else (-2.65,-.70); mx=(x0+x1)/2; box((mx,y+.14,1.7),(x1-x0,.06,3.4),dk,0,'wall')
        for x in(x0,(x0+x1)/2,x1): box((x,y-.03,1.62),(.050,.30,3.24),dk,.008,'wall')
        r=np.random.default_rng(11+q)
        for j in range(9):
            z=.10+j*.345; box((mx,y-.02,z),(x1-x0,.28,.028),dk,.005,'wall')
            for a,b in((x0+.028,mx-.028),(mx+.028,x1-.028)):
                e=b-r.uniform(.0,.16) if r.random()<.5 else b; shelfbooks(f'sb{q}{j}{a:.1f}',a,e,y+.09,z+.014,.300,r)
        box((mx,y-.03,3.28),(x1-x0+.10,.34,.10),dk,.02,'wall'); box((mx,y-.05,3.36),(x1-x0+.18,.40,.05),dk,.02,'wall')
    # 大窗：外框、窗櫺、窗台、天空與樹
    z0,z1=1.02,3.02; [box((x,y-.02,(z0+z1)/2),(.075,.16,z1-z0+.1),dk,.010,'wall') for x in(-.64,.64)]; [box((x,y+.02,(z0+z1)/2),(.032,.06,z1-z0),dk,.005,'wall') for x in(-.21,.21)]; [box((0,y+.02,z),(1.28,.06,.032),dk,.005,'wall') for z in(1.52,2.02,2.52)]; box((0,y-.04,z1+.02),(1.42,.20,.09),dk,.014,'wall'); box((0,y-.08,z0-.02),(1.44,.28,.055),dk,.012,'wall')
    def sky(col,top,bot,g1,g2):
        m=D.materials.new('sky'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); n=bl.node; o=n(nt,'ShaderNodeOutputMaterial'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); sp=n(nt,'ShaderNodeSeparateXYZ'); rp=n(nt,'ShaderNodeValToRGB'); nt.links.new(tc.outputs['Generated'],sp.inputs[0]); nt.links.new(sp.outputs[2],rp.inputs[0]); rp.color_ramp.elements[0].color=(*H(bot),1); rp.color_ramp.elements[1].color=(*H(top),1); nt.links.new(rp.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); box((0,y+1.6,2.1),(4.4,.02,3.2),m,0,col).visible_shadow=False
        m=D.materials.new('tree'+col); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); o=n(nt,'ShaderNodeOutputMaterial'); mx=n(nt,'ShaderNodeMixShader'); tr=n(nt,'ShaderNodeBsdfTransparent'); e=n(nt,'ShaderNodeEmission'); tc=n(nt,'ShaderNodeTexCoord'); n1=n(nt,'ShaderNodeTexNoise',inp={'Scale':2.1,'Detail':3,'Roughness':.55}); n2=n(nt,'ShaderNodeTexNoise',inp={'Scale':7.,'Detail':5,'Roughness':.6}); sp=n(nt,'ShaderNodeSeparateXYZ'); ma=n(nt,'ShaderNodeMath',operation='MULTIPLY'); ma.inputs[1].default_value=-.62; ad=n(nt,'ShaderNodeMath',operation='ADD'); r1=n(nt,'ShaderNodeMapRange'); r1.interpolation_type='SMOOTHSTEP'; r1.inputs[1].default_value=.36; r1.inputs[2].default_value=.50; rp=n(nt,'ShaderNodeValToRGB'); rp.color_ramp.elements[0].position=.34; rp.color_ramp.elements[1].position=.68; rp.color_ramp.elements[0].color=(*H(g1),1); rp.color_ramp.elements[1].color=(*H(g2),1)
        [nt.links.new(tc.outputs['Object'],q.inputs['Vector']) for q in(n1,n2)]; nt.links.new(tc.outputs['Object'],sp.inputs[0]); nt.links.new(sp.outputs[2],ma.inputs[0]); nt.links.new(n1.outputs[0],ad.inputs[0]); nt.links.new(ma.outputs[0],ad.inputs[1]); nt.links.new(ad.outputs[0],r1.inputs[0]); nt.links.new(n2.outputs[0],rp.inputs[0]); nt.links.new(rp.outputs[0],e.inputs[0]); nt.links.new(r1.outputs[0],mx.inputs[0]); nt.links.new(tr.outputs[0],mx.inputs[1]); nt.links.new(e.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); box((0,y+1.3,2.05),(4.4,.01,3.2),m,0,col).visible_shadow=False
    sky('sky6','#6fb4f0','#e6f5fb','#2f6f34','#a6d66e'); sky('msk6','#f08a5a','#ffd58a','#5a4a2a','#d99a4a')
    # 書車：她蹲在後面整理
    for x in(-.53,.53): box((x,.86,.72),(.040,.32,1.24),tw,.010,'set')
    for z in(.22,.60,.98): box((0,.86,z),(1.04,.30,.030),tw,.006,'set')
    box((0,.995,1.18),(1.04,.02,.42),tw,.004,'set'); r=np.random.default_rng(21); [shelfbooks('cart%d'%i,-.505,.505-(.10*i),.985,z+.016,h,r,.20,'set') for i,(z,h) in enumerate(((.22,.31),(.60,.30),(.98,.29)))]; [ball((x,.80,.045),.045,bl.mat('whl',H('#23242a'),rough=.5),'set',(.5,1,1),seg=16) for x in(-.50,.50)]
    for i,(x,h,c) in enumerate(((-.30,.05,'#3b5a8f'),(-.29,.045,'#d9b04a'),(-.31,.04,'#a8412f'))): box((x,.86,1.345+sum((.05,.045,.04)[:i])),(.26,.19,h*.96),bl.mat('ct%d'%i,H(c),rough=.55),.006,'set',(0,0,(4,-7,2)[i])) if 0 else None
    # 吊燈
    for x in(-1.08,-.54,.0,.54,1.08): lamp(x,.62,2.62 if abs(x)>.3 else 2.78,br,gr)
    # 掛牌：請保持（她的名字）
    bd=bl.mat('bd6',H('#24463a'),rough=.6,bump=(40,.05,2)); wh=bl.mat('wh6',H('#fff6df'),rough=.6)
    # 桌上小物
    nm=wood('nmw','#b98a4a','#e0b878',(6,6,6),.4,.1); V=[(-.118,-.044,0),(.118,-.044,0),(.118,.044,0),(-.118,.044,0),(-.118,.004,.092),(.118,.004,.092)]; o=bl.mesh('plate',[(a,b-.590,c+T+.001) for a,b,c in V],[(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4),(0,3,2,1)],smooth=False,mat=nm); put(o,'set'); text('安靜',(0,-.590-.0215,T+.0455),.084,bl.mat('nmk',H('#3a1f12'),rough=.6),(62.4,0,0),FT,.0016,'set')
    # 前景：拉開的椅子、書包、貓、還書的一疊書
    chair(-.72,-1.62,14,dk,cu); bp=bl.mat('bpk',vcol=True,rough=.85,bump=(90,.2,2)); s=S('#f0b43c'); s.box((0,0,.19),(.150,.090,.185),.075,k=0); s.box((0,-.085,.115),(.110,.050,.090),.040,k=.015,col='#e59a28',ck=.004); s.tor((0,.02,.385),.040,.030,.012,1,(90,0,0),k=.01,col='#8a4a22',ck=.002); s.box((0,-.134,.150),(.080,.006,.007),.002,k=.002,col='#8a4a22',ck=.002); sdf(s,(-.2,-.2,-.02),(.2,.15,.46),.009,6500,bp,(-.72,-1.62,.492),(0,0,8),1.,'set')
    z=0
    for i,(w,h,c,a) in enumerate(((.40,.085,'#3b5a8f',4),(.38,.065,'#a8412f',-6),(.36,.075,'#d9b04a',9),(.34,.055,'#2f6f6a',-3))): m=bl.mat('fb%d'%i,H(c),rough=.5); p=bl.mat('pgs',H('#f3ead4'),rough=.85,bump=(200,.3,1)) if i==0 else D.materials['pgs']; box((.62,-1.72,z+h/2),(w,.29,h),m,.006,'set',(0,0,a)); box((.62+.004,-1.72-.006,z+h/2),(w*.985,.285,h*.72),p,.002,'set',(0,0,a)); z+=h
    cat(.62,-1.72,z-.004,18,.62,bl.mat('cat6',vcol=True,rough=.95,sheen=.6,bump=(120,.5,4)))
    if ppl: (WHO or people)()
def lights(g):
    for o in [o for o in bpy.data.objects if o.type=='LIGHT']: bpy.data.objects.remove(o)
    def vis(c,v):
        if c in bpy.data.collections: bpy.data.collections[c].hide_render=not v
    real=g!='D'; vis('wall',real); vis('sky6',g in 'NLF'); vis('msk6',g=='M'); vis('dream',not real); vis('sheep',False); D.materials['bulb6'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=9. if g=='L' else .15; D.materials['greeng'].node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=.5 if g=='L' else 0.
    if g=='N': bl.world((.55,.72,1.),.30); bl.area((0,3.0,2.5),(0,-.6,.7),(1.3,1.9),190,(.72,.86,1.)); bl.area((-1.6,-5.2,4.6),(0,-.3,.9),2.6,230,(.80,.90,1.))
    if g=='L': bl.world((1.,.85,.6),.05); bl.area((1.10,6.2,4.75),(-.02,-.62,.76),.14,11000,(1.,.80,.50)); [bl.area((x,.62,2.60),(x,.2,0),.16,9,(1.,.80,.5)) for x in(-1.08,-.54,0,.54,1.08)]; bl.area((-2.4,-3.8,3.6),(0,-.2,.95),1.2,80,(1.,.84,.62))
    if g=='M': bl.world((1.,.7,.5),.12); bl.area((-1.6,5.2,3.4),(.3,-1.0,.2),.30,1500,(1.,.55,.28)); bl.area((0,-5,3.4),(0,0,1),2.4,130,(1.,.84,.72))
    if g=='F': bl.world((1,1,1),1.)
    if g=='D': bl.world((.05,.02,.03),.5); bl.area((-2.4,-5.2,3.8),(0,-.2,.9),.7,430,(1,.8,.5)); bl.area((2.3,-4.6,4.1),(0,-.2,.9),.7,310,(1,.68,.5)); bl.area((0,3.4,4.6),(0,.1,1.2),1.5,280,(1,.55,.4)); bl.area((0,-3.4,.05),(0,-.2,.9),(2.8,.2),40,(1,.7,.35))
if __name__=='__main__':
    g=sys.argv[1] if len(sys.argv)>1 else 'L'; res=float(sys.argv[2]) if len(sys.argv)>2 else 1.; sp=int(sys.argv[3]) if len(sys.argv)>3 else 12
    bl.reset(sp,(int(390*res),int(844*res))); build()
    if g[0]=='D': dream()
    lights(g[0]); 
    if g=='D1': bpy.data.collections['sheep'].hide_render=False
    camera(); bl.render(f'/tmp/s6_{g}.png')
