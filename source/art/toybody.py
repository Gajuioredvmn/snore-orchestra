# 公仔的身體：棉被、肩膀、手、腳、床墊、枕頭
import bpy,numpy as np,math,json; import bl,kit,sculpt,actors
from sculpt import S,hexc,rot
from kit import put,sdf,coll,D,H
from actors import ACT,CL
T='/home/claude/snore/art/out/toy/'
def load(k):
    z=np.load(T+k+'.npz'); d={q:z[q] for q in z.files}; d['P']=json.loads(str(d['P'][0])); return d
def mats():
    M=D.materials
    if 'tskin' not in M: bl.mat('tskin',vcol=True,rough=.42,sss=.35,sssc=.035,spec=.45); bl.mat('thair',vcol=True,rough=.55,spec=.4); bl.mat('tacc',vcol=True,rough=.45,spec=.45); bl.mat('tpj',vcol=True,rough=.85,spec=.2,sheen=.4,bump=(140,.12,2)); bl.mat('tquilt',vcol=True,rough=.88,spec=.15,sheen=.5,bump=(120,.12,2))
    return M['tskin'],M['thair'],M['tacc'],M['tskin']
def headobj(k,loc,sc=.285,pitch=30,yaw=0,roll=0,R=None,stage=True,col='act',id=None):
    d=load(k); o=bl.mesh('head_'+(id or k),d['v'],d['f'],d['c']); [o.data.materials.append(m) for m in mats()]; o.data.polygons.foreach_set('material_index',d['m'][d['f'][:,0]].astype('i4'))
    r=rot(pitch,0,0)@rot(0,0,roll)@rot(0,yaw,0) if R is None else R
    from mathutils import Matrix
    M=np.eye(4); M[:3,:3]=r*sc; M[:3,3]=loc; o.matrix_world=Matrix(M.tolist()); put(o,col)
    if stage: ACT.append(dict(k=k,o=o,M=M,d=d,**({'id':id} if id else {})))
    return o,M
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def reg(name,o,s,lat,**k): CL.append(dict(name=name,o=o,s=np.asarray(s,'f4').reshape(-1),lat=np.asarray(lat,'f4').reshape(-1),**k))
def quilt(name,x,yf,yt,z0,hw,pat,belly=1.,seed=1,nu=61,nv=112,body=.125,th=.052,b=.115,legs=True,foot=.115,wav=.010,z1=.012,sc=1.):
    """pat: dict(p 花色, q 鋪棉, c 四色, cb 被頭色)；yf 腳端 yt 胸口端；z0 床墊面高度；z1 垂到的最低高度"""
    u=np.linspace(-1,1,nu); v=np.linspace(0,1,nv); U,V=np.meshgrid(u,v); r=np.random.default_rng(seed); L=yt-yf
    B=np.interp(V,[0,.05,.12,.30,.48,.60,.74,.88,1.],[.95,1.0,.80,.72,.86,1.02,1.12,1.10,1.02])*body
    tors=np.exp(-np.abs(U/.60)**3.0); leg=np.maximum(np.exp(-np.abs((U-.27)/.27)**2.6),np.exp(-np.abs((U+.27)/.27)**2.6)); w=ss(.36,.56,V); sh=tors*w+leg*(1-w) if legs else tors
    bel=np.exp(-((V-.70)/.17)**2-(U/.52)**2)*(belly-1)*.16; ft=np.exp(-((V-.015)/.055)**2)*leg*foot*.55 if legs else 0
    edge=1-ss(.80,1.0,np.abs(U)); Z=z0+(th+B*sh+bel+ft); Z=z1+(Z-z1)*np.where(np.abs(U)>.78,np.cos(np.clip((np.abs(U)-.78)/.22,0,1)*math.pi/2)**.62,1.)
    fr=sum(r.uniform(.2,1)*np.sin(U*r.uniform(2,6)+V*r.uniform(4,16)*(1 if i%2 else -1)+r.uniform(0,6)) for i in range(7))/7; Z+=fr*wav*edge
    end=ss(0.,.030,V); Z=z1+(Z-z1)*(.30+.70*end); X=x+hw*U*(1+.012*np.sin(V*21+seed)+.010*np.sin(V*9+seed*2)); Y=yf+L*V+.014*np.sin(U*5+seed)*(1-V)*1.2-(.020*np.cos(U*1.9))*(V>.98)
    top=ss(1-b/L*1.25,1-b/L*.95,V); Z+=top*.020*edge; lip=ss(1-.020/L,1.,V); Z-=lip*.050*edge
    P=np.stack([X,Y,Z],2); C=np.zeros((nv,nu,3)); cs=[np.array(hexc(c)) for c in pat['c']]; C[:]=cs[0]*.72+cs[1]*.28; C[(1-V)*L<b]=hexc(pat.get('cb','#fff6e6')); mats()
    o=actors.cloth(name,P,C,V,U,D.materials['tquilt'],stage=False); m=dict(kind='q',p=pat['p'],q=pat['q'],c=pat['c'],cb=pat.get('cb','#fff6e6'),b=b,s=pat.get('s',seed),L=round(L,4),W=round(hw,4)); reg(name,o,V,U,L=L,meta=m)
    return lambda uu,vv: float(P[int(round(vv*(nv-1))),int(round((uu+1)/2*(nu-1))),2]),P
def sdact(name,s,lo,hi,h,faces,col='act',mt='tpj',ao=.10):
    mats(); m=s.mesh(lo,hi,h,faces,ao=ao); o=bl.mesh(name,m['v'],m['f'],m['c']*(.70+.30*np.clip(m['a'],0,1))[:,None],mat=D.materials[mt]); put(o,col); n=len(m['v']); reg(name,o,np.full(n,1.4),np.zeros(n),dd=np.zeros((n,3),'f4'),L=2.,meta=dict(kind='b')); return o
def paw(s,x,y,z,sx,skin,sc=1.,cuff=None,tilt=0,k=.0): # 從被子裡伸出來抓住被頭：手指朝腳的方向彎下去
    s.ell((x,y+.004*sc,z),(.066*sc,.054*sc,.040*sc),k=k,col=skin,ck=.002)
    for i,b in enumerate((-.042,-.014,.014,.042)): s.cap((x+b*sc,y-.030*sc,z+.004*sc),(x+b*1.10*sc,y-(.066-.006*abs(i-1.5))*sc,z-.018*sc),.0185*sc,.0165*sc,k=.005,col=skin,ck=.002)
    s.cap((x-sx*.052*sc,y+.010*sc,z-.004*sc),(x-sx*.078*sc,y-.022*sc,z-.012*sc),.0175*sc,.015*sc,k=.008,col=skin,ck=.002)
    if cuff: s.cap((x,y+.046*sc,z-.012*sc),(x+sx*.012*sc,y+.088*sc,z-.040*sc),.050*sc,.056*sc,k=.004,col=cuff,ck=.002)
def foot(s,x,y,z,sx,skin,sc=1.,sock=None,splay=14): # 腳底朝外，看得到腳趾
    c=sock or skin; a=math.radians(splay)*sx; R=rot(0,math.degrees(a),0); P=lambda u,v,w: tuple(np.array((x,y,z))+R@(np.array((u,v,w))*sc))
    s.ell(P(0,.012,.048),(.056*sc,.040*sc,.086*sc),R,k=0 if not s.o else .004,col=c,ck=.002); s.ell(P(0,.0,-.012),(.044*sc,.040*sc,.042*sc),R,k=.03,col=c,ck=.004); s.ell(P(0,.006,.104),(.060*sc,.034*sc,.038*sc),R,k=.03,col=c,ck=.004)
    if not sock:
        pk=np.array(hexc(skin))*np.array((1.02,.80,.76)); s.ell(P(0,-.030,.092),(.040*sc,.02*sc,.024*sc),R,op='paint',k=.8,ck=.012,col=tuple(pk)); s.ell(P(0,-.032,-.012),(.028*sc,.02*sc,.024*sc),R,op='paint',k=.8,ck=.012,col=tuple(pk))
        for i,(u,r,h) in enumerate(((-.040,.0235,.146),(-.013,.0185,.156),(.010,.0170,.152),(.031,.0155,.143),(.049,.0145,.130))): s.ell(P(u*sx,-.004,h),(r*sc,r*1.05*sc,r*1.12*sc),R,k=.006,col=c,ck=.002)
def shoulders(s,x,y,z,w,c,cc,k=0,collar=True): # 睡衣肩膀與領子
    s.cap((x-w,y,z),(x+w,y,z),.092,k=k,col=c); s.ell((x,y-.05,z-.01),(w+.08,.13,.085),k=.05,col=c)
    if collar:
        for q in(-1,1): s.box((x+q*.062,y-.004,z+.086),(.052,.060,.012),.010,(24,q*10,q*24),k=.008,col=cc,ck=.003)
def sleeper(k,x,y,z,sc,hw,L,pat,pj,skin,pitch=30,yaw=0,roll=0,belly=1.,seed=1,feet=True,sock=None,body=.125,z0=.075,hands='grip',yt=None,W=1.,hz=None,b=.115,splay=14,id=None,footz=0,foots=1.,cuff=None,hug=None):
    """整個人：頭、睡衣肩膀、雙手抓被、棉被、腳"""
    f=sc/.285; o,M=headobj(k,(x,y,z),sc,pitch,yaw,roll,id=id); yt=y-.315*f if yt is None else yt; n=id or k
    zz,P=quilt('quilt_'+n,x,yt-L,yt,z0,hw,pat,belly=belly,seed=seed,body=body*f,b=b*f)
    s=S(pj); shoulders(s,x,yt+.060*f,z0+.115*f,.150*f*W,pj,cuff or '#fff3df')
    if hands=='grip':
        for q in(-1,1): xx=q*.150*f*W; paw(s,x+xx,yt-.012*f,zz(xx/hw,.985)+.050*f+.012,q,skin,1.06*f,cuff=pj,k=.002)
    if hands=='belly': # 一手抓被，一手放肚子上
        paw(s,x-.150*f*W,yt-.012*f,zz(-.150*f*W/hw,.985)+.050*f+.012,-1,skin,1.06*f,cuff=pj,k=.002)
        e=(x+hw*.70,yt-.20*f,zz(.70,.88)+.045*f); h=(x+.055*f,yt-.42*f,zz(.055*f/hw,1-.42*f/L)+.045*f); s.cap((x+.17*f*W,yt+.02*f,z0+.13*f),e,.056*f,.052*f,k=.004,col=pj,ck=.002); s.cap(e,h,.052*f,.046*f,k=.02,col=pj,ck=.002); d=np.array(h)-np.array(e); d/=np.linalg.norm(d); g=np.array(h)+d*.045*f; s.ell(tuple(g),(.060*f,.050*f,.036*f),rot(0,0,math.degrees(math.atan2(d[1],d[0]))),k=.006,col=skin,ck=.002)
        for i,b_ in enumerate((-.032,-.011,.011,.032)): nrm=np.array((-d[1],d[0],0)); p=g+d*.035*f+nrm*b_*f; s.cap(tuple(p),tuple(p+d*.042*f+np.array((0,0,-.014*f))),.0165*f,.0145*f,k=.004,col=skin,ck=.002)
    if hands in('salute','hug','tuck'):
        for q in((1,) if hands=='salute' else ()): xx=q*.150*f*W; paw(s,x+xx,yt-.012*f,zz(xx/hw,.985)+.050*f+.012,q,skin,1.06*f,cuff=pj,k=.002)
        if hands=='salute': # 睡著還在敬禮：上臂往外、前臂直直伸到眉角
            a_=np.array((x-.155*f*W,yt+.045*f,z0+.135*f)); e=np.array((x-.405*f,yt+.135*f,z0+.120*f)); R3=np.array(M)[:3,:3]; h=np.array(M)[:3,3]+R3@np.array((-.80,.34,.62)); s.cap(tuple(a_),tuple(e),.055*f,.050*f,k=.004,col=pj,ck=.002); d=h-e; d/=np.linalg.norm(d); w_=h-d*.075*f; s.cap(tuple(e),tuple(w_),.047*f,.040*f,k=.012,col=skin,ck=.010); s.ell(tuple(w_+d*.045*f),(.050*f,.060*f,.024*f),sculpt.align(d),k=.008,col=skin,ck=.002)
            nr=np.cross(d,np.array((0,0,1.))); nr/=np.linalg.norm(nr); [s.cap(tuple(w_+d*.080*f+nr*b_*f),tuple(w_+d*.130*f+nr*b_*f*.9),.0150*f,.0130*f,k=.004,col=skin,ck=.002) for b_ in(-.030,-.010,.010,.030)]
        if hands=='hug': # 兩手環抱（抱枕、玩偶放在胸前）
            for q in(-1,1):
                a_=np.array((x+q*.165*f*W,yt+.02*f,z0+.13*f)); e=np.array((x+q*hw*.72,yt-.17*f,zz(q*.72,.90)+.050*f)); h=np.array((x+q*.075*f,yt-(.235+.03*q)*f,zz(0,.86)+.150*f)); s.cap(tuple(a_),tuple(e),.055*f,.051*f,k=.004,col=pj,ck=.002); s.cap(tuple(e),tuple(h),.051*f,.045*f,k=.02,col=pj,ck=.002); d=h-e; d/=np.linalg.norm(d); g=h+d*.040*f; s.ell(tuple(g),(.050*f,.056*f,.036*f),sculpt.align(d),k=.006,col=skin,ck=.002); nr=np.cross(d,(0,0,1.)); nr/=np.linalg.norm(nr); [s.cap(tuple(g+d*.030*f+nr*b_*f),tuple(g+d*.068*f+nr*b_*f*.9+np.array((0,0,-.010*f))),.0155*f,.0135*f,k=.004,col=skin,ck=.002) for b_ in(-.030,-.010,.010,.030)]
            if hug: hug(s,x,yt-.20*f,zz(0,.88)+.085*f,f)
    if feet:
        for q in(-1,1): foot(s,x+q*.27*hw*1.02,yt-L-.018,z0+.012+footz,q,skin,1.02*f*foots,sock=sock,splay=splay)
    zb=z0 if z0>.3 else 0.; sdact('body_'+n,s,(x-.50*max(1,W),yt-(L if feet else .20)-.14,zb-.03),(x+.50*max(1,W),yt+.26,zb+.62),.0092 if f>.8 else .0075,7400)
    return o,M,zz,P
def futon(x,y0,y1,w,c='#f3ead6',c2='#d8c8a8',h=.070,z=.0,col='set'):
    s=S(c); s.box((0,0,0),(w/2,(y1-y0)/2,h/2),.034,k=0); L=y1-y0
    for i in range(-2,3): s.tube((-w,i*L/5.5,h*.62),(0,i*L/5.5,h*.62),(w,i*L/5.5,h*.62),.010,op='groove',k=.02,ck=.01,col=c2)
    m=D.materials.get('futon') or bl.mat('futon',vcol=True,rough=.9,spec=.15,sheen=.5,bump=(90,.2,3)); return sdf(s,(-w/2-.03,-L/2-.03,-h),(w/2+.03,L/2+.03,h),.018,5000,m,(x,(y0+y1)/2,z+h/2),(0,0,0),1.,col)
def pillow(x,y,z,w,d,h,c,c2=None,M=None,sc=.285,pitch=10,col='set'):
    s=S(c); s.box((0,0,0),(w/2,d/2,h*.36),h*.33,k=0); s.ell((0,0,0),(w*.47,d*.47,h*.72),k=.06)
    for a in(-1,1):
        for b in(-1,1): s.ell((a*w*.485,b*d*.47,-h*.05),(.030,.030,.026),k=.045)
    if c2: [s.box((i*w/7,0,0),(w/44,d,h*2),.004,op='paint',k=.9,ck=.003,col=c2) for i in range(-3,4)]
    if M is not None:
        R=np.array(M)[:3,:3]; w_=np.array(M)[:3,3]-np.array((x,y,z)); q=rot(-pitch,0,0); s.ell(q@(w_+R@np.array((0,.02,-.30))),(sc*1.02,sc*.98,sc*.92),q@(R/np.linalg.norm(R[:,0])),op='sub',k=.07,ck=-1)
    m=D.materials.get('pilw') or bl.mat('pilw',vcol=True,rough=.88,spec=.15,sheen=.5,bump=(150,.12,2)); return sdf(s,(-w/2-.09,-d/2-.09,-h*1.5),(w/2+.09,d/2+.09,h*1.5),.013,6500,m,(x,y,z),(pitch,0,0),1.,col)
SK=dict(fan='#f3bd92',zhen='#fcd3b6',xia='#e9b388',mo='#f7dcc8',lai='#f5c7a0',du='#f9cfa8',cai='#eebb92',ke='#e2a777',hu='#edb487',meng='#f7c79e',fang='#f9cda6',yao='#f3c29b',yan='#e8ae82',ba='#eab389',ma='#fbd0b0',jie='#fbd5bb',baby='#fddbc6',dog='#e8b06c')

def bigquilt(name,xs,hw,yf,yt,z0,pat,bodies,seed=2,nu=171,nv=96,th=.050,b=.13,wav=.013,z1=.012,foot=.10):
    """一條大棉被蓋好幾個人：bodies=[(身體高, 肚子)]"""
    u=np.linspace(-1,1,nu); v=np.linspace(0,1,nv); U,V=np.meshgrid(u,v); X0=U*hw; L=yt-yf; r=np.random.default_rng(seed); Z=np.zeros_like(U); g=min(np.diff(sorted(xs)))*.5 if len(xs)>1 else .3
    for x0,(bh,be) in zip(xs,bodies):
        d=(X0-x0)/g; B=np.interp(V,[0,.05,.12,.30,.48,.60,.74,.88,1.],[.95,1.0,.80,.72,.86,1.02,1.12,1.10,1.02])*bh; t=np.exp(-np.abs(d/.74)**3.0); lg=np.maximum(np.exp(-np.abs((d-.34)/.30)**2.6),np.exp(-np.abs((d+.34)/.30)**2.6)); w=ss(.36,.56,V); q=B*(t*w+lg*(1-w))+np.exp(-((V-.70)/.17)**2-(d/.66)**2)*(be-1)*.13+np.exp(-((V-.015)/.055)**2)*lg*foot*.55; Z=np.maximum(Z,q)
    k=np.hanning(7)[1:-1]; k/=k.sum()
    for ax in(0,1): Z=np.apply_along_axis(lambda a:np.convolve(np.pad(a,2,'edge'),k,'valid'),ax,Z)
    fr=sum(r.uniform(.2,1)*np.sin(X0*r.uniform(5,18)+V*r.uniform(4,18)*(1 if i%2 else -1)+r.uniform(0,6)) for i in range(9))/9; edge=1-ss(.93,1.,np.abs(U)); Z=z0+th+Z+fr*wav; Z=z1+(Z-z1)*np.where(np.abs(U)>.93,np.cos(np.clip((np.abs(U)-.93)/.07,0,1)*math.pi/2)**.62,1.); end=ss(0.,.030,V); Z=z1+(Z-z1)*(.30+.70*end); top=ss(1-b/L*1.25,1-b/L*.95,V); Z+=top*.020*edge; lip=ss(1-.020/L,1.,V); Z-=lip*.050*edge
    P=np.stack([X0+.01*np.sin(V*17),yf+L*V+.016*np.sin(X0*6+seed)*(1-V),Z],2); C=np.zeros((nv,nu,3)); cs=[np.array(hexc(c)) for c in pat['c']]; C[:]=cs[0]*.72+cs[1]*.28; C[(1-V)*L<b]=hexc(pat.get('cb','#fff6e6')); mats(); o=actors.cloth(name,P,C,V,U,D.materials['tquilt'],stage=False)
    reg(name,o,V,U,L=L,meta=dict(kind='q',p=pat['p'],q=pat['q'],c=pat['c'],cb=pat.get('cb','#fff6e6'),b=b,s=pat.get('s',seed),L=round(L,4),W=round(hw,4),nu=nu))
    return lambda x,vv: float(P[int(round(vv*(nv-1))),int(np.clip(round((x/hw+1)/2*(nu-1)),0,nu-1)),2])
def under(k,x,y,z,sc,yt,z0,zz,hwb,pj,skin,pitch=30,yaw=0,roll=0,W=1.,hands='grip',cuff=None,id=None): # 大棉被底下的人：頭、肩膀、手
    f=sc/.285; o,M=headobj(k,(x,y,z),sc,pitch,yaw,roll,id=id); n=id or k; s=S(pj); shoulders(s,x,yt+.060*f,z0+.115*f,.150*f*W,pj,cuff or '#fff3df')
    for q in(-1,1):
        if hands=='paws': s.ell((x+q*.15*f,yt-.030*f,zz(x+q*.15*f,.985)+.045*f),(.062*f,.075*f,.042*f),k=.002,col=skin,ck=.002); [s.ell((x+q*.15*f+b*f,yt-.090*f,zz(x+q*.15*f,.97)+.040*f),(.021*f,.024*f,.021*f),k=.006,col=skin,ck=.002) for b in(-.036,0,.036)]
        else: xx=q*.150*f*W; paw(s,x+xx,yt-.012*f,zz(x+xx,.985)+.050*f+.012,q,skin,1.06*f,cuff=pj,k=.002)
    sdact('body_'+n,s,(x-.34,yt-.20,-.03),(x+.34,yt+.26,.55),.0080,4200); return o,M
def footpair(name,x,y,z,q,skin,sc=1.,sock=None,dog=False): # 會擺動打拍子的腳（原點在腳跟）
    s=S(sock or skin)
    if dog:
        s.ell((0,.012,.055),(.066*sc,.045*sc,.075*sc),k=0); [s.ell((u*sc,-.018,(.112-.010*abs(i-1.5))*sc),(.022*sc,.026*sc,.024*sc),k=.008) for i,u in enumerate((-.045,-.015,.015,.045))]; s.ell((0,-.032,.050),(.034*sc,.012,.028*sc),k=.004,col='#5a3a34',ck=.003); [s.ell((u*sc,-.043,(.108-.010*abs(i-1.5))*sc),(.012*sc,.008,.013*sc),k=.003,col='#5a3a34',ck=.003) for i,u in enumerate((-.045,-.015,.015,.045))]
    else: foot(s,0,0,.028*sc,q,skin,sc,sock=sock,splay=0)
    m=s.mesh((-.14*sc,-.14*sc,-.05*sc),(.14*sc,.14*sc,.24*sc),.0062*sc,3000,ao=.06); v=m['v']+np.array((x,y,z)); mats(); o=bl.mesh(name,v,m['f'],m['c']*(.75+.25*m['a'][:,None]),mat=D.materials['tskin']); put(o,'act'); n=len(v); reg(name,o,np.full(n,1.4),np.zeros(n),dd=np.zeros((n,3),'f4'),L=2.,meta=dict(kind='b'))

def slippers(x,y,c1,c2,rz=0,col='set',z=0.): # 藍白拖
    m=D.materials.get('slip') or bl.mat('slip',vcol=True,rough=.45,spec=.4)
    for q in(-1,1):
        s=S(c1); s.box((0,0,.016),(.052,.118,.016),.050,k=0); s.box((0,-.002,.034),(.046,.110,.004),.044,k=.002,col=c2,ck=.002)
        for u in(-1,1): s.tube((u*.050,.012,.028),(u*.034,.052,.082),(0,.078,.040),.013,.014,.011,k=.004,col=c1,ck=.002)
        a=math.radians(rz+q*-5); sdf(s,(-.07,-.14,-.01),(.07,.14,.11),.0068,2600,m,(x+q*.068*math.cos(a),y+q*.068*math.sin(a),z),(0,0,rz+q*-5),1.,col)
def bowlnoodle(x,y,col='set',z=0.): # 泡麵碗＋筷子
    m=D.materials.get('bowl') or bl.mat('bowl',vcol=True,rough=.4,spec=.4); s=S('#e8432e'); s.cyl((0,0,.045),.082,.045,.012,(90,0,0),k=0); s.cyl((0,0,.088),.088,.006,.004,(90,0,0),k=.002,col='#fff4dc',ck=.002); s.ell((0,0,.112),(.076,.076,.040),op='sub',k=.004,col='#fff4dc',ck=.004); s.cyl((0,0,.045),.0835,.016,.002,(90,0,0),op='paint',k=1.,ck=.003,col='#ffd24a')
    for q in(-1,1): s.cap((-.06+q*.010,-.09,.098),(.075+q*.012,.085,.106),.0055,k=.001,col='#d9a86a',ck=.001)
    sdf(s,(-.11,-.12,-.01),(.11,.12,.14),.0062,4200,m,(x,y,z),(0,0,20),1.05,col)
