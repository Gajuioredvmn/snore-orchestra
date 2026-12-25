# 睡姿：固定骨長＋關節活動範圍的小骨架，棉被用「薄膜蓋在身體上」算垂墜，不會穿模
import bpy,numpy as np,math; import bl,kit,sculpt,actors,toybody as tb
from sculpt import S,hexc,rot,align
from kit import D
V=lambda *a: np.array(a,float)
BONE=dict(ua=.235,fa=.215,hd=.105,th=.47,sh=.45,ft=.15,torso=.60,sw=.165,hw=.090) # 骨長（頭半徑 .285 時的世界單位）
RAD=dict(ua=.054,fa=.047,wr=.040,th=.086,kn=.070,an=.046)
LIM=dict(elbow=(32,176),knee=(34,176),wrist=28,ankle=(66,142),hip_ab=50,neck=50)
class Err(Exception): pass
def ang(a,b,c): u=a-b; v=c-b; return math.degrees(math.acos(np.clip(u@v/np.linalg.norm(u)/np.linalg.norm(v),-1,1)))
def ik(a,t,l1,l2,hint): # 兩節骨頭：回傳關節與末端（夠不到就停在伸直處）
    d=t-a; L=np.linalg.norm(d); m=(l1+l2)*.996; mn=math.sqrt(l1*l1+l2*l2-2*l1*l2*math.cos(math.radians(33)))
    if L>m: t=a+d/L*m; L=m
    if L<mn: t=a+d/L*mn; L=mn
    d=(t-a)/L; q=(l1*l1-l2*l2+L*L)/(2*L); h=math.sqrt(max(0,l1*l1-q*q)); n=hint-d*(hint@d); n/=np.linalg.norm(n); return a+d*q+n*h,t
class Body:
    """躺著的人。x 右、y 頭頂方向、z 上。骨頭先擺好，再分成『被子底下』和『被子外面』"""
    def __init__(s,k,x,yN,z0,f=1.,W=1.,belly=1.,pj='#8fb7dc',pants=None,skin=None,sleeve='long',leg='long',side=0,name=None):
        s.k=k;s.f=f;s.W=W;s.z0=z0;s.pj=pj;s.pt=pants or pj;s.skin=skin or tb.SK[k];s.sl=sleeve;s.lg=leg;s.belly=belly;s.n=name or k;s.side=side;s.under=[];s.over=[];s.log=[];s.x=x;s.yN=yN; b=BONE
        s.neck=V(x,yN,z0+.120*f); s.hip=V(x,yN-b['torso']*f,z0+.105*f)
        if side: s.sh={-1:V(x-.03*side*f,yN-.02*f,z0+(.10 if side<0 else .27)*f),1:V(x+.03*side*f,yN-.02*f,z0+(.27 if side<0 else .10)*f)}; s.hp={-1:s.hip+V(0,0,(-.01 if side<0 else .15)*f),1:s.hip+V(0,0,(.15 if side<0 else -.01)*f)} # 側躺：兩肩上下疊
        else: s.sh={q:V(x+q*b['sw']*f*W,yN-.005*f,z0+.115*f) for q in(-1,1)}; s.hp={q:s.hip+V(q*b['hw']*f*(.5+.5*W),0,0) for q in(-1,1)}
        s.arm={};s.leg={}
    def chk(s,nm,v,lo,hi):
        s.log.append((nm,round(v)));
        if not lo-.5<=v<=hi+.5: raise Err(f'{s.n} {nm} {v:.0f}° 超出 {lo}~{hi}')
    def setarm(s,q,hand,hint=(0,0,-1),dirv=None,under=False): # hand＝手腕位置（世界座標）
        f=s.f; b=BONE; e,w=ik(s.sh[q],np.array(hand,float),b['ua']*f,b['fa']*f,np.array(hint,float)); d=(w-e)/np.linalg.norm(w-e); g=d if dirv is None else np.array(dirv,float)/np.linalg.norm(dirv); wb=math.degrees(math.acos(np.clip(g@d,-1,1)))
        if wb>24: g=d*math.cos(math.radians(24))+(g-d*(g@d))/np.linalg.norm(g-d*(g@d))*math.sin(math.radians(24)); wb=24 # 手腕最多順著彎一點
        s.chk('肘',ang(s.sh[q],e,w),*LIM['elbow']); s.chk('腕',wb,0,LIM['wrist']); s.arm[q]=dict(s=s.sh[q],e=e,w=w,g=g,u=under)
    def setleg(s,q,ank,hint=(0,0,1),foot=None,under=True,bare=False):
        f=s.f; b=BONE; k_,a=ik(s.hp[q],np.array(ank,float),b['th']*f,b['sh']*f,np.array(hint,float)); t=(k_-s.hp[q]); ab=abs(math.degrees(math.atan2(t[0]*q,-t[1]))) if t[1]<0 else 90
        s.chk('膝',ang(s.hp[q],k_,a),*LIM['knee']); s.chk('髖外展',ab,0,88 if t[2]>.5*np.linalg.norm(t) or s.side else LIM['hip_ab']+22); s.leg[q]=dict(h=s.hp[q],k=k_,a=a,foot=None if foot is None or under=='h' else np.array(foot,float),u=bool(under),bare=bare,hide=np.array(foot,float)/np.linalg.norm(foot) if under=='h' else None)
    def caps(s): # 給棉被當障礙物的膠囊：(a,b,ra,rb)
        f=s.f; R=RAD; C=[]; be=s.belly
        if s.side: C+=[(s.neck+V(0,.0,.03*f),s.hip+V(0,0,.07*f),.135*f,.150*f),(s.hip+V(0,.03*f,.085*f),s.hip+V(0,-.03*f,.085*f),.165*f,.165*f)]
        else:
            for u in(-1,0,1): C.append((s.neck+V(u*.10*f*s.W,-.03*f,0),s.hip+V(u*.075*f*s.W,0,0),.108*f,.108*f))
            C.append((s.hip+V(-.03*f*be,.26*f,.02*f+.055*f*(be-1)),s.hip+V(.03*f*be,.26*f,.02*f+.055*f*(be-1)),.115*f*(1+.38*(be-1)),.115*f*(1+.38*(be-1))))
        for q,l in s.leg.items():
            if l['u']: C+=[(l['h'],l['k'],R['th']*f,R['kn']*f),(l['k'],l['a'],R['kn']*f*.95,R['an']*f)]+([(l['a'],l['a']+l['hide']*.12*f,.048*f,.046*f)] if l.get('hide') is not None else [])
        L_=[l for l in s.leg.values() if l['u']]
        if len(L_)==2 and not s.side: # 兩腿中間墊起來，棉被才是蓬的
            k_=(L_[0]['k']+L_[1]['k'])/2; a_=(L_[0]['a']+L_[1]['a'])/2; w=abs(L_[0]['k'][0]-L_[1]['k'][0]); r=max(.060*f,min(.110*f,w*.5)); C+=[(s.hip+V(0,.02*f,.012*f),k_+V(0,0,-.002*f),.098*f,r),(k_+V(0,0,-.002*f),a_+V(0,.05*f,0),r,.050*f)]
        for q,a in s.arm.items():
            if a['u']: C+=[(a['s'],a['e'],R['ua']*f,R['ua']*f*.95),(a['e'],a['w'],R['fa']*f,R['wr']*f)]
        return C
    # ---- 做成模型 ----
    def hand(s,S_,w,g,up,q,curl=.35,fist=False):
        f=s.f; g=g/np.linalg.norm(g); u=up-g*(up@g); u/=np.linalg.norm(u); r=np.cross(g,u); P=lambda a,b,c: tuple(w+(g*a+r*b+u*c)*f); B=np.stack([r,g,u],1); sk=s.skin
        S_.ell(P(.040,0,0),(.052*f,.056*f,.031*f),B,k=.010,col=sk,ck=.002)
        if fist: S_.ell(P(.070,0,-.006),(.050*f,.040*f,.040*f),B,k=.012,col=sk,ck=.002); [S_.ell(P(.098,b,.008),(.0145*f,.018*f,.020*f),B,k=.004,col=sk,ck=.002) for b in(-.033,-.011,.011,.033)]
        else:
            for i,b in enumerate((-.034,-.0115,.0115,.034)): l=(.046,.054,.052,.042)[i]; S_.cap(P(.075,b,0),P(.075+l,b*1.12,-curl*.030),.0158*f,.0140*f,k=.005,col=sk,ck=.002)
        S_.cap(P(.022,-q*.040,.0),P(.066,-q*.074,-.006),.0165*f,.0145*f,k=.008,col=sk,ck=.002)
    def limbs(s,S_,only=None,cuff='#fff3df'):
        f=s.f; R=RAD
        for q,a in s.arm.items():
            if a['u'] and not a.get('show'): continue
            long=s.sl=='long'; S_.cap(tuple(a['s']),tuple(a['e']),R['ua']*f*(1.06 if s.sl!='none' else .96),R['ua']*f*(1. if s.sl!='none' else .92),k=.004 if S_.o else 0,col=s.pj if s.sl!='none' else s.skin,ck=.002)
            if not long: S_.cap(tuple(a['s']+(a['e']-a['s'])*.42),tuple(a['e']),R['ua']*f*.86,R['fa']*f*.96,k=.012,col=s.skin,ck=.002)
            S_.cap(tuple(a['e']),tuple(a['w']),R['fa']*f*(1.04 if long else .94),R['wr']*f*(1.12 if long else 1.),k=.022,col=s.pj if long else s.skin,ck=.002)
            if long: d=(a['w']-a['e'])/np.linalg.norm(a['w']-a['e']); S_.cyl(tuple(a['w']-d*.004*f),R['wr']*f*1.32,.013*f,.006,align(d),k=.003,col=cuff,ck=.002)
            up=a.get('up',V(0,0,1.)); s.hand(S_,a['w']+(a['g'])*.004*f,a['g'],np.array(up,float),q,a.get('curl',.35),a.get('fist',False))
        for q,l in s.leg.items():
            if l['u'] and l['foot'] is None: continue
            if not l['u']:
                S_.cap(tuple(l['h']+(l['k']-l['h'])*(.30 if not hasattr(s,'seat') else .05)),tuple(l['k']),R['th']*f*.98,R['kn']*f*1.02,k=.004 if S_.o else 0,col=s.pt,ck=.002); long=s.lg=='long' and not l['bare']; m=l['k']+(l['a']-l['k'])*(.80 if long else .16); S_.cap(tuple(l['k']),tuple(m),R['kn']*f*1.02,(R['an']*1.45 if long else R['kn']*1.0)*f,k=.02,col=s.pt,ck=.002); S_.cap(tuple(m),tuple(l['a']),(R['an']*1.10 if long else R['kn']*.86)*f,R['an']*f*.98,k=.008,col=s.skin,ck=.002)
            else: d=(l['a']-l['k'])/np.linalg.norm(l['a']-l['k']); S_.cap(tuple(l['a']-d*.10*f),tuple(l['a']),R['an']*f*1.02,R['an']*f*.98,k=.004 if S_.o else 0,col=s.skin,ck=.002)
            if l['foot'] is not None: s.foot(S_,l['a'],l['foot'],q,l)
    def foot(s,S_,a,t,q,l): # a 腳踝；t 腳趾方向；腳底法線＝遠離小腿
        f=s.f; t=t/np.linalg.norm(t); d=(a-l['k'])/np.linalg.norm(a-l['k']); n=d-t*(d@t); n/=np.linalg.norm(n); s.chk('踝',ang(l['k'],a,a+t),*LIM['ankle']); r=np.cross(t,n); c=s.sock or s.skin if hasattr(s,'sock') else s.skin; P=lambda u,v,w: tuple(a+(r*u+t*v+n*w)*f); B=np.stack([r,t,n],1); big=1 if (r[0]*q<0) else -1
        S_.ell(P(0,.052,.018),(.052*f,.094*f,.036*f),B,k=.012,col=c,ck=.002); S_.ell(P(0,-.020,.018),(.042*f,.044*f,.038*f),B,k=.02,col=c,ck=.002); S_.ell(P(0,.108,.020),(.058*f,.040*f,.032*f),B,k=.02,col=c,ck=.002)
        if c==s.skin:
            pk=tuple(np.array(hexc(c))*V(1.02,.80,.76)); S_.ell(P(0,.096,.050),(.040*f,.026*f,.016*f),B,op='paint',k=.8,ck=.012,col=pk); S_.ell(P(0,-.018,.052),(.028*f,.026*f,.016*f),B,op='paint',k=.8,ck=.012,col=pk)
            for u,rr,h in((-.038,.0225,.150),(-.012,.0180,.160),(.011,.0165,.155),(.031,.0150,.146),(.048,.0138,.133)): S_.ell(P(-u*big,h,.014),(rr*f,rr*1.1*f,rr*1.05*f),B,k=.006,col=c,ck=.002)
    def report(s): return s.n+' '+' '.join(f'{a}{b}' for a,b in s.log)
def ground(z0): return lambda X,Y: np.full(X.shape,z0)
def obstacle(X,Y,caps,z0): # 每個格點上身體的最高處
    H=np.full(X.shape,z0,float)
    for a,b,ra,rb in caps:
        d=b-a; L2=d[0]**2+d[1]**2+1e-9; t0=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1])/L2,0,1); best=np.full(X.shape,-9.)
        for dt in(-.12,-.06,0,.06,.12): t=np.clip(t0+dt,0,1); cx,cy,cz=a[0]+d[0]*t,a[1]+d[1]*t,a[2]+d[2]*t; r=ra+(rb-ra)*t; q=r*r-(X-cx)**2-(Y-cy)**2; best=np.maximum(best,np.where(q>0,cz+np.sqrt(np.maximum(q,0)),-9.))
        H=np.maximum(H,best)
    return H
def drape(name,XY,caps,z0,pat,th=.050,b=.115,seed=1,it=260,sag=.0016,wav=.006,floor=None,zmin=.012,nu=61,nv=112,pre=None):
    """XY(u,v)→世界 x,y（u -1..1、v 0 腳端..1 胸口端）；棉被＝壓在身體上的薄膜"""
    u=np.linspace(-1,1,nu); v=np.linspace(0,1,nv); U,V_=np.meshgrid(u,v); X,Y=XY(U,V_); G=(floor or ground(z0))(X,Y); H=np.maximum(obstacle(X,Y,caps,-9.),G); Hm=H+.006; Z=Hm.copy(); Z=np.maximum(Z,pre) if pre is not None else Z
    for i in range(it):
        A=np.empty_like(Z); A[1:-1,1:-1]=(Z[:-2,1:-1]+Z[2:,1:-1]+Z[1:-1,:-2]+Z[1:-1,2:])*.25; A[0]=A[1]=Z[1] if i==0 else A[1]; A[0]=A[1]-.0006; A[-1]=A[-2]-.0006; A[1:-1,0]=A[1:-1,1]-.0010; A[1:-1,-1]=A[1:-1,-2]-.0010; A[0,0]=A[0,1];A[0,-1]=A[0,-2];A[-1,0]=A[-1,1];A[-1,-1]=A[-1,-2]; Z=np.maximum(Hm,A-sag)
    for _ in range(5): # 棉花有厚度：再抹圓一點，但不低於身體
        A=Z.copy(); A[1:-1,1:-1]=(Z[1:-1,1:-1]*2+Z[:-2,1:-1]+Z[2:,1:-1]+Z[1:-1,:-2]+Z[1:-1,2:])/6; Z=np.maximum(Hm,A)
    r=np.random.default_rng(seed); s_=np.hypot(X-X[0,nu//2],Y-Y[0,nu//2]); fr=sum(r.uniform(.2,1)*np.sin(U*r.uniform(2,7)+V_*r.uniform(5,20)*(1 if i%2 else -1)+r.uniform(0,6)) for i in range(8))/8; ed=np.minimum(1,np.minimum(1-np.abs(U),np.minimum(V_*2.,(1-V_)*2.5))/.10); Z=Z+th*(.35+.65*np.clip(ed*1.6,0,1)**.5)+(fr+.6)*wav*np.clip(ed,0,1)
    cen=nu//2; L=float(np.hypot(np.diff(X[:,cen]),np.diff(Y[:,cen])).sum()); W=float(np.hypot(X[nv//2,-1]-X[nv//2,0],Y[nv//2,-1]-Y[nv//2,0]))/2; top=tb.ss(1-b/L*1.25,1-b/L*.95,V_); Z+=top*.018*np.clip(ed*2,0,1); P=np.stack([X,Y,Z],2); C=np.zeros((nv,nu,3)); cs=[np.array(hexc(c)) for c in pat['c']]; C[:]=cs[0]*.72+cs[1]*.28; C[(1-V_)*L<b]=hexc(pat.get('cb','#fff6e6')); tb.mats()
    # 折一圈厚度：最外圈往下捲
    o=actors.cloth(name,P,C,V_,U,D.materials['tquilt'],stage=False); tb.reg(name,o,V_,U,L=L,meta=dict(kind='q',p=pat['p'],q=pat['q'],c=pat['c'],cb=pat.get('cb','#fff6e6'),b=b,s=pat.get('s',seed),L=round(L,4),W=round(W,4),nu=nu))
    from scipy.interpolate import LinearNDInterpolator; I=LinearNDInterpolator(np.stack([X.ravel(),Y.ravel()],1),Z.ravel(),fill_value=-9.); return lambda x,y: float(I(x,y)),P
def rect(x,yf,yt,hw,skew=None,seed=1): # 長方形棉被，可把四個角拉歪：skew={'fl':(dx,dy),'fr':..,'tl':..,'tr':..}
    k=dict(fl=(0,0),fr=(0,0),tl=(0,0),tr=(0,0)); k.update(skew or {})
    def f(U,V_):
        a=(U+1)/2; X=x+hw*U*(1+.012*np.sin(V_*19+seed)); Y=yf+(yt-yf)*V_+.012*np.sin(U*5+seed)*(1-V_)
        for q,wu,wv in(('fl',1-a,1-V_),('fr',a,1-V_),('tl',1-a,V_),('tr',a,V_)): w=wu**1.6*wv**1.6; X=X+k[q][0]*w; Y=Y+k[q][1]*w
        return X,Y
    return f

PATHS={}
def lane(n,x,y0,y1,zf,N=30,x0=None): # zf(x,y)→表面高度
    ys=np.linspace(y0,y1,N); xs=np.interp(np.linspace(0,1,N),[0,.35,1],[x if x0 is None else x0,x,x]); z=np.array([zf(a,b) for a,b in zip(xs,ys)]); k=np.array([.25,.5,.25]); z=np.maximum(z,np.convolve(np.pad(z,1,'edge'),k,'valid')); PATHS[n]=[[round(float(a),4),round(float(b),4),round(float(c)+.012,4)] for a,b,c in zip(xs,ys,z)]
def surf(caps,zz,fl): return lambda x,y: max(fl(x,y),zz(x,y),float(obstacle(np.array([[x]]),np.array([[y]]),caps,-9.)[0,0]))
