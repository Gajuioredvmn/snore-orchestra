# 上場的人：頭、睡袋、被子、枕頭；每個都記下轉換矩陣給遊戲用
import bpy,numpy as np,math; import bl,kit,hload,sculpt
from sculpt import S,hexc
ACT=[]; CL=[]
def mats():
    M=bpy.data.materials
    if 'skin' not in M: bl.mat('skin',vcol=True,rough=.48,sss=.3,sssc=.028,spec=.45); bl.mat('hair',vcol=True,rough=.62,spec=.35,bump=(26,.35,5)); bl.mat('eye',(.86,.85,.82),rough=.08,spec=.6)
    return M['skin'],M['hair'],M['eye']
def headobj(k,loc,sc=.25,pitch=16,yaw=0,roll=0,stage=True,pose=({},0),col='act',R=None):
    """躺著：x 右、頭頂朝 +Y、臉朝 +Z；pitch 讓臉往腳的方向抬"""
    d=hload.load(k); v=hload.pose(d,*pose); sk,hr,ey=mats(); o=bl.mesh('head_'+k,v,d['f'],d['c']); [o.data.materials.append(m) for m in(sk,hr,ey)]; o.data.polygons.foreach_set('material_index',d['m'].astype('i4'))
    r=sculpt.rot(pitch,0,0)@sculpt.rot(0,0,roll)@sculpt.rot(0,yaw,0) if R is None else R
    from mathutils import Matrix
    M=np.eye(4); M[:3,:3]=r*sc; M[:3,3]=loc; o.matrix_world=Matrix(M.tolist()); kit.put(o,col)
    if stage: ACT.append(dict(k=k,o=o,M=M,d=d))
    return o,M
def grid(nu,nv): return [(j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i) for j in range(nv-1) for i in range(nu-1)]
def cloth(name,P,cols,s,lat,mt,col='act',f=None,stage=True,flip=False):
    """P: (nv,nu,3)；s: 腳0→脖子1；lat: 左右 -1..1"""
    nv,nu=P.shape[:2]; v=P.reshape(-1,3); f=grid(nu,nv) if f is None else f
    if flip: f=[q[::-1] for q in f]
    o=bl.mesh(name,v,f,cols.reshape(-1,3),mat=mt); kit.put(o,col)
    if stage: CL.append(dict(name=name,o=o,s=np.asarray(s,'f4').reshape(-1),lat=np.asarray(lat,'f4').reshape(-1)))
    return o
def bag(name,x,yf,yn,w,h,c1,c2,nb=11,z=0.,curl=0.,mt=None,neck=.19,stage=True,flat=False):
    """木乃伊睡袋：yf 腳端 yn 脖子端；一節一節鼓起來"""
    nu,nv=49,132; t=np.linspace(0,1,nv); u=np.linspace(-.12,1.12,nu); P=np.zeros((nv,nu,3)); L=yn-yf
    prof=np.interp(t,[0,.03,.09,.2,.45,.72,.86,.95,1],[.0,.55,.74,.76,.85,1.,1.,.82,.64]); prof=np.convolve(np.pad(prof,3,'edge'),np.ones(7)/7,'valid'); prof[0]=.0; prof[1]=.3; prof[2]=.45
    hh=np.interp(t,[0,.05,.12,.3,.55,.78,.9,1],[.12,.95,1.02,.82,.9,1.12,.95,.66]); hh=np.convolve(np.pad(hh,3,'edge'),np.ones(7)/7,'valid')*(.12 if flat else 1)
    ph=t*nb; sc=np.abs(np.sin(math.pi*ph))**.55; puff=(.86+.14*sc)
    for j in range(nv):
        a=math.pi*(1-u); ca,sa=np.cos(a),np.sin(a); W=w/2*prof[j]; Hh=h*hh[j]*puff[j]; X=np.sign(ca)*np.abs(ca)**.82*W*(.97+.03*sc[j]); Z=np.where(sa>0,np.abs(sa)**.8*Hh,sa*.25*Hh); P[j,:,0]=x+X+curl*math.sin(t[j]*3.1)*.06; P[j,:,1]=yf+L*t[j]; P[j,:,2]=z+Z+.012
    r=np.random.default_rng(abs(hash(name))%999); wr=np.zeros((nv,nu)) # 小皺褶
    for _ in range(60): cu,cv=r.uniform(.1,.9),r.uniform(.05,.95); an=r.uniform(-.5,.5); du=(u-cu)*1.0; wr+=r.uniform(-.006,.009)*np.exp(-((np.subtract.outer(t,np.zeros(nu))-cv)*nb*1.6+du[None]*an*3)**2-(du[None]/.22)**2)
    P[:,:,2]+=wr*(P[:,:,2]-z>.05)
    C=np.zeros((nv,nu,3)); c1,c2=np.array(hexc(c1)),np.array(hexc(c2)); band=(np.abs(ph-np.round(ph))<.045)[:,None]; side=(np.abs(u-.5)>.41)[None]; C[:]=c1; C[np.broadcast_to(side,(nv,nu))]=c2; C*=np.where(np.broadcast_to(band,(nv,nu)),.72,1.)[...,None]
    zip_=(np.abs(u-.5)<.011)[None]; C[np.broadcast_to(zip_&(t>.45)[:,None],(nv,nu))]=np.array(hexc('#26262c'))
    mt=mt or bl.mat('nylon',vcol=True,rough=.42,spec=.45,sheen=.25,bump=(110,.12,2)); s=np.broadcast_to(t[:,None],(nv,nu)); lat=np.broadcast_to((u-.5)*2,(nv,nu)); return cloth(name,P,C,s,lat,mt,stage=stage)
def collar(x,y,z,rx,rz,th,c,mt,name,stage=True):
    """領口的充氣圈（蓋住脖子）"""
    nu,nv=61,17; a=np.linspace(-.14*math.pi,1.14*math.pi,nu); b=np.linspace(0,2*math.pi,nv); P=np.zeros((nv,nu,3))
    for j,q in enumerate(b):
        k=th*(1+.10*np.abs(np.sin(a*4.5)))*(.55+.45*np.sin(np.clip(a,0,math.pi))**.4); P[j,:,0]=x+(rx+k*math.cos(q))*np.cos(a); P[j,:,2]=z+np.maximum(-.02,(rz+k*math.cos(q))*np.sin(a)); P[j,:,1]=y+k*1.15*math.sin(q)
    C=np.zeros((nv,nu,3)); C[:]=hexc(c); return cloth(name,P,C,np.full((nv,nu),1.2),np.zeros((nv,nu)),mt,stage=stage)
def pillow(x,y,z,hw,hd,hh,c,head=None,name='pillow',pitch=8,mt=None,stage=False,pat=None):
    s=S(c); s.box((0,0,0),(hw,hd,hh),min(hh*.98,.08),k=0); s.ell((0,0,0),(hw*.9,hd*.88,hh*1.75),k=.05)
    for a in(-1,1):
        for b in(-1,1): s.ell((a*hw*.97,b*hd*.95,-hh*.1),(.035,.035,.03),k=.05)
    if head is not None: # 依頭形壓出凹洞，頭不會插進枕頭
        k,M=head; P=hload.load(k)['P']; Mi=np.linalg.inv(np.array(M)); R=np.array(M)[:3,:3]; sc=np.linalg.norm(R[:,0]); R=R/sc
        for c0,r in(((0,.34*P['H'],-.12),(.93*P['W']*P['skull'],.93*P['H'],1.0)),((0,-.2*P['H'],.06),(.82*P['W'],.9*P['H'],.9)),((0,-.9,-.28),(P['neck']+.1,.7,P['neck']+.12))):
            w=np.array(M)[:3,:3]@np.array(c0)+np.array(M)[:3,3]-np.array((x,y,z)); q=sculpt.rot(-pitch,0,0); s.ell(q@w,tuple(np.array(r)*sc),q@R,op='sub',k=.05,ck=-1)
    mt=mt or bl.mat('cotton_'+c.strip('#'),vcol=True,rough=.85,spec=.2,sheen=.3,bump=(140,.12,2)); o=kit.sdf(s,(-hw-.12,-hd-.12,-hh*2.2),(hw+.12,hd+.12,hh*2.4),.014,5200,mt,(x,y,z),(pitch,0,0),1.,'act' if stage else 'set',name); return o
# ---- 不規則衣服（坐著的人、棉被）：s＝離路線起點多遠；dd＝隆起方向（手跟著腿一起被頂起來）----
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def route(v,path,x0):
    """path: (y,z) 折線；回傳 s、最近點"""
    p=np.array(path,float); L=np.linalg.norm(np.diff(p,axis=0),axis=1); cum=np.concatenate([[0],np.cumsum(L)]); q=v[:,1:3]; best=np.full(len(v),1e9); s=np.zeros(len(v)); np_=np.zeros((len(v),2)); tn=np.zeros((len(v),2))
    for i in range(len(L)):
        d=p[i+1]-p[i]; t=np.clip(((q-p[i])@d)/(d@d),0,1); c=p[i]+t[:,None]*d; e=((q-c)**2).sum(1); w=e<best; best[w]=e[w]; s[w]=(cum[i]+t[w]*L[i])/cum[-1]; np_[w]=c[w]; tn[w]=d/L[i]
    return s,np_,tn,float(cum[-1])
def garment(name,sd,lo,hi,x0,path,hip=.55,legx=.125,legr=.17,torr=.27,h=.014,faces=9000,mt=None,armv=None,col='act',stage=True,ao=.12,front=None):
    m=sd.mesh(lo,hi,h,faces,ao=ao); v,n,c=m['v'],m['n'],m['c']*(.62+.38*np.clip(m['a'],0,1))[:,None]; mt=mt or fabric()
    o=bl.mesh(name,v,m['f'],c,mat=mt); kit.put(o,col); s,cp,tn,L=route(v,path,x0); x=v[:,0]-x0; w=ss(hip-.08,hip+.08,s); lat=(1-w)*(np.abs(x)-legx)/legr+w*x/torr; lat=np.clip(lat,-1,1)
    # 方向：從路線往外（往鏡頭那側）；背面不動
    nrm=np.stack([np.zeros(len(v)),tn[:,1]*0,tn[:,0]*0],1); fw=np.stack([-tn[:,1],tn[:,0]],1); up=np.where((fw[:,1]-fw[:,0]*.6)[:,None]>0,fw,-fw) # 朝上/朝前的法線
    dx=((1-w)*np.sign(x)*(np.abs(x)-legx)/legr+w*x/torr)*.55; d=np.stack([dx,up[:,0],up[:,1]],1); d/=np.linalg.norm(d,axis=1,keepdims=True); side=((v[:,1:3]-cp)*up).sum(1); d*=ss(-.05,.03,side)[:,None]
    if stage: CL.append(dict(name=name,o=o,s=s.astype('f4'),lat=lat.astype('f4'),dd=d.astype('f4'),L=L))
    return o
def fabric(): return bpy.data.materials.get('fabric') or bl.mat('fabric',vcol=True,rough=.82,spec=.2,sheen=.35,bump=(150,.14,2))
def upright(tilt=10,roll=0,yaw=0): R0=np.array([[1.,0,0],[0,0,-1],[0,1,0]]); return sculpt.rot(0,roll,0)@sculpt.rot(-tilt,0,0)@sculpt.rot(0,0,yaw)@R0
def hand(s,w,d,sx,skin,sc=1.,curl=.35,up=(0,0,1)):
    """手掌順著前臂方向；w＝手腕位置，d＝手指方向"""
    w=np.array(w,float); d=np.array(d,float); d/=np.linalg.norm(d); u=np.array(up,float); u-=d*(u@d); u/=np.linalg.norm(u); r=np.cross(d,u); P=lambda a,b,c: tuple(w+(d*a+r*b+u*c)*sc)
    s.cap(P(0,0,0),P(.055,0,0),.036*sc,.042*sc,k=.02,col=skin,ck=.004); s.cap(P(.06,-.02,0),P(.06,.02,0),.036*sc,k=.02,col=skin,ck=.004)
    for i,b in enumerate((-.036,-.012,.012,.036)): l=(.055,.066,.062,.048)[i]; s.cap(P(.085,b*1.1,-.004),P(.085+l,b*1.25,-.004-curl*.05),.0145*sc,.013*sc,k=.008,col=skin,ck=.004)
    s.cap(P(.03,-.045*sx,0),P(.085,-.078*sx,-.012),.016*sc,.014*sc,k=.012,col=skin,ck=.004)
