# 安可場的睡姿：趴桌子、看報紙、坐戲院、坐候診椅
import numpy as np,math,bpy; import posing as ps,toybody as tb,actors,kit,bl,sculpt,sleepers as sl
from posing import V,Body,BONE,RAD; from sculpt import S,rot,align,hexc; from sleepers import Sit,Stand,LOG
from actors import upright
tb.SK.update(ao='#fad9c2',jing='#f2d2ba',wen='#f7cda8',bao='#ecbb92',lun='#fbd9c4',tong='#fde0cb',yu='#f0c39d',mi='#f9cfa6',lei='#fcdcc6',bian='#f8d0ac',dan='#efc09a',hou='#eec09c',gan='#f3b98e',guo='#fbd8c4',liu='#fcd6b8',hao='#f8d2b6',mian='#f1c4a0')
T=.745 # 桌面高度
def B3(g,u): g=V(*g)/np.linalg.norm(g); u=V(*u)-g*(V(*u)@g); u/=np.linalg.norm(u); return np.stack([np.cross(g,u),g,u],1)
class Desk(Sit):
    """坐在桌子後面往前趴：脖子、屁股、頭的位置直接給，手肘手腕自己找桌面靠"""
    def __init__(s,k,x,sc,pj,neck,hd,R,hip,pants='#4a4560',W=1.,belly=1.,sleeve='long',name=None,roll=0,arm=None):
        f=s.f=sc/.285; s.k=k; s.n=name or k; s.x=x; s.W=W; s.pj=pj; s.pt=pants; s.sl=sleeve; s.lg='long'; s.skin=tb.SK[k]; s.side=0; s.belly=belly; s.log=[]; s.arm={}; s.leg={}; s.seat=.5; s.sc=sc; s.shoe=None; s.armc=arm or pj
        s.neck=V(*neck); s.hip=V(*hip); a=s.neck-s.hip; s.L=np.linalg.norm(a); s.ax=a/s.L; c,d=math.cos(math.radians(roll)),math.sin(math.radians(roll))
        s.sh={q:s.neck-s.ax*.030*f+V(q*c,0,q*d)*BONE['sw']*f*W for q in(-1,1)}; s.hp={q:s.hip+V(q*.08*f,0,0) for q in(-1,1)}
        s.o,s.M=tb.headobj(k,tuple(hd),sc,R=R,id=name); s.hd=V(*hd); s.R=R; s.chk('脊椎長%',s.L/(BONE['torso']*.93*f)*100,82,112); s.chk('脖子長%',np.linalg.norm(s.hd-s.neck)/(.262*f)*100,70,128)
    def rest(s,q,wx,wy,lift=0.,dirv=None,**k): # 手腕、手肘都擱在桌上
        f=s.f; w=V(wx,wy,T+lift+RAD['wr']*1.30*f); best=None
        for a in np.linspace(-70,85,63):
            t=math.radians(a); h=V(q*math.cos(t),.05,-math.sin(t)); e,_=ps.ik(s.sh[q],w,BONE['ua']*f,BONE['fa']*f,h); c=e[2]-(T+lift+RAD['ua']*1.05*f); d=abs(c)+(3 if c<-.002 else 0)
            if best is None or d<best[0]: best=(d,h,c)
        s.setarm(q,w,best[1],dirv); s.arm[q].update(dict(up=V(0,0,1)),**k); s.log.append(('肘離桌mm',round(best[2]*1000)))
    def body(s,S_,cuff='#ffffff',collar=True):
        f=s.f; n=s.neck; h=s.hip; ax=s.ax; W=s.W; S_.cap(tuple(h),tuple(n-ax*.10*f),.140*f*W,.116*f*W,k=0,col=s.pj); S_.cap(tuple(s.sh[-1]),tuple(s.sh[1]),.074*f,k=.05,col=s.pj); c=s.hd-s.R@V(0,.52,.08)*s.sc; S_.cap(tuple(n-ax*.04*f),tuple(c),.060*f,k=.02,col=s.skin,ck=.004)
        if collar: S_.tor(tuple(n+ax*.004*f),.078*f,.078*f,.024*f,1,align(c-n+ax*.04*f)@rot(90,0,0),k=.006,col=cuff,ck=.003)
    def done(s,extra=None,cuff='#ffffff',collar=True,h=.0088,faces=10500,lo=(-.36,-.62,.60),hi=(.36,.46,1.30),path=None):
        S_=S(s.pj); s.body(S_,cuff,collar); pj=s.pj; s.pj=s.armc; s.limbs(S_,cuff=cuff); s.pj=pj
        if extra: extra(s,S_)
        tb.sdact('body_'+s.n,S_,(s.x+lo[0],lo[1],lo[2]),(s.x+hi[0],hi[1],hi[2]),h,faces); LOG.append(s.report()); x=s.x; f_=s.hd+V(0,-.20*s.f,-.05); P=path or [(x,-3.3,0),(x,-2.2,0),(x,-1.3,0),(x,-.66,.12),(x,-.66,.70),(x,-.52,T+.02),tuple(f_)]; ps.PATHS[s.n]=[[round(float(c),4) for c in p] for p in P]; return s
def crisp(name,B,mt='tpj'): # 銳利的盒子（書、筆電、手機）：每面自己的頂點，顏色不會暈開。B=[(中心,半長寬高,旋轉,{面:色}|色)]，面：x- x+ y- y+ z- z+
    V_=[];F=[];C=[]; tb.mats()
    for c,h,R,col in B:
        c=V(*c); R=rot(*R) if not isinstance(R,np.ndarray) else R; h=V(*h)
        for ax in range(3):
            for sg in(-1,1):
                u,w=[(1,2),(2,0),(0,1)][ax]; n=len(V_); key='xyz'[ax]+('-' if sg<0 else '+'); q=[(-1,-1),(1,-1),(1,1),(-1,1)]; q=q if sg>0 else q[::-1]
                for a_,b_ in q: p=np.zeros(3); p[ax]=sg*h[ax]; p[u]=a_*h[u]; p[w]=b_*h[w]; V_.append(tuple(c+R@p)); C.append(hexc(col.get(key,col.get('*','#fbf4e2')) if isinstance(col,dict) else col))
                F.append((n,n+1,n+2,n+3))
    o=bl.mesh(name,V_,F,np.array(C),smooth=False,mat=kit.D.materials[mt]); kit.put(o,'act'); k=len(V_); tb.reg(name,o,np.full(k,1.4),np.zeros(k),dd=np.zeros((k,3),'f4'),L=2.,meta=dict(kind='b')); return o
def book(c,h,R,col,pg='#fbf4e2'): # 闔著的書＝上下封面＋書背＋內頁
    R=rot(0,0,R) if not isinstance(R,np.ndarray) else R; c=V(*c); x,y,z=h; t=.0028; return [(tuple(c+R@V(0,0,z-t)),(x,y,t),R,col),(tuple(c-R@V(0,0,z-t)),(x,y,t),R,col),(tuple(c+R@V(0,y-t,0)),(x,t,z),R,col),(tuple(c+R@V(0,-.004,0)),(x-.005,y-.006,z-2*t),R,pg)]
def wen(x,sc,**k): # 重考生：臉頰貼在手臂上，手臂壓在厚厚的參考書上
    f=sc/.285; up=.040; hz=T+up+.082*f+.905*sc*.96; s=Desk('wen',x,sc,'#7c93d6',(x+.055,-.075,.958),(x-.045,-.245,hz),upright(6,70,-4),(x+.03,.255,.640),roll=-6,**k)
    s.rest(-1,x-.035,-.345,up,dirv=(1,-.10,0)); s.rest(1,x+.085,-.250,up,dirv=(-1,-.16,0))
    def ex(b,S_):
        c=V(x+.0,-.285,T+.020); R=rot(0,0,3); B=[(tuple(c+V(0,0,-.0165)),(.225,.150,.0030),R,'#e25a4a'),(tuple(c),(.213,.143,.0135),R,'#fff8e6')]
        for q in(-1,1):
            for i in range(6): B.append((tuple(c+R@V(q*.108,-.120+.013*i,.0138)),(.086,.0022,.0004),R,'#8d8a9a'))
        for i,q in enumerate(('#ffd23a','#5fc3e8','#8fdc6a')): B.append((tuple(c+R@V(.222,-.09+.05*i,.004)),(.020,.013,.0012),R,q))
        crisp('ref_wen',B)
        n=b.neck; a=b.ax; S_.tor(tuple(n-a*.035*f+V(.012,.030,.0)),.112*f,.100*f,.040*f,1,align(a)@rot(90,0,0),k=.02,col='#6a80c4',ck=.004) # 帽T 的帽子
    return s.done(ex,cuff='#5f76bd',collar=False)
def lun(x,sc,**k): # 研究生：下巴靠在一疊書＋筆電上，兩手環抱
    f=sc/.285; top=.152; hz=T+top+.880*sc; s=Desk('lun',x,sc,'#8fb98a',(x+.006,.015,.985),(x-.004,-.150,hz),upright(11,-7,5),(x+.0,.250,.600),**k)
    s.rest(-1,x-.105,-.325,0.,dirv=(.95,-.30,0)); s.rest(1,x+.110,-.340,0.,dirv=(-.95,-.10,0))
    def ex(b,S_):
        B=[]
        for z,h,w,d,c,a in((.0125,.0125,.150,.105,'#9aa3b2',0),(.054,.028,.138,.098,'#d2566a',5),(.106,.023,.130,.092,'#3f7fae',-6),(.1405,.0105,.118,.086,'#f0b64a',3)):
            q=V(x,-.170,T+z); R=rot(0,0,a+(180 if z>.02 and z!=.106 else 0))
            if z<.02: B+=[(tuple(q+V(0,0,.0065)),(w,d,.0052),R,'#b4bccb'),(tuple(q-V(0,0,.0065)),(w,d,.0052),R,'#8d96a8'),(tuple(q),(w*.985,d*.985,.0014),R,'#3c4250')]
            else: B+=book(q,(w,d,h),R,c)
        for i,(a,c) in enumerate(((-.05,'#ffef6a'),(.0,'#ff9fb8'),(.055,'#8fe0c0'))): B.append(((x+a,-.272,T+.108-.014*i),(.013,.016,.0008),(0,0,0),c))
        crisp('stack_lun',B)
        n=b.neck; [S_.ell(tuple(n+V(0,(-.105-.018*i)*f,(-.075-.075*i)*f)),(.012*f,.010*f,.012*f),k=.001,col='#fff3df',ck=.001) for i in range(2)]
    return s.done(ex,cuff='#6f9a6c')
def tong(x,sc,**k): # 小女孩：下巴直接擱在桌上，兩手攤平
    f=sc/.285; hz=T+.900*sc; s=Desk('tong',x,sc,'#ffffff',(x-.004,-.020,.862),(x+.0,-.190,hz),upright(9,8,-6),(x+.0,.215,.560),**k)
    s.rest(-1,x-.185,-.325,0.,dirv=(.30,-.95,0),curl=.1); s.rest(1,x+.180,-.300,0.,dirv=(-.10,-1.,0),curl=.1)
    def ex(b,S_):
        n=b.neck; a=b.ax
        for q in(-1,1): S_.cap(tuple(b.sh[q]-V(q*.045*f,0,-.030*f)),tuple(b.sh[q]-V(q*.030*f,0,.0)-a*.22*f),.050*f,k=.004,col='#ff6f61',ck=.002)
        S_.cap(tuple(n-a*.20*f),tuple(b.hip),.146*f,k=.006,col='#ff6f61',ck=.003)
    return s.done(ex,cuff='#ffd9d2',hi=(.34,.44,1.15))
def sheetz(y,Y,Z): return float(np.interp(-y,[-q for q in Y][::-1] if Y[0]<Y[-1] else [-q for q in Y],Z[::-1] if Y[0]<Y[-1] else Z))
def bao(x,sc,**k): # 退休老師：報紙當被子蓋到胸口，兩手擱在上面
    f=sc/.285; s=Desk('bao',x,sc,'#8d6a55',(x,.215,1.055),(x+.004,.165,1.055+.255*f),upright(12,-6,4),(x,.245,.600),arm='#f3efe4',**k)
    PY=[-.455,-.40,-.30,-.22,-.15,-.09,-.03,.02,.052]; PZ=[T+.010,T+.010,T+.011,T+.018,T+.045,T+.098,T+.172,T+.248,T+.292]
    Y=np.array(PY); Z=np.array(PZ); d=np.r_[0,np.cumsum(np.hypot(np.diff(Y),np.diff(Z)))]; nv,nu=120,69; v=np.linspace(0,1,nv); u=np.linspace(-1,1,nu); from scipy.interpolate import PchipInterpolator as PI; y=PI(d,Y)(v*d[-1]); z=PI(d,Z)(v*d[-1]); ty=np.gradient(y); tz=np.gradient(z); L=np.hypot(ty,tz); ny,nz=-tz/L,ty/L; U,V_=np.meshgrid(u,v); hw=.215
    w=.0050*np.sin(U*5.+V_*3.)*(V_>.0)*np.clip((V_-.30)*3,0,1)+.010*np.clip(np.abs(U)-.80,0,1)/.2*np.clip((V_-.45)*2.5,0,1); w=np.maximum(w,-.002)
    P=np.stack([x+hw*U,y[:,None]+ny[:,None]*w,z[:,None]+nz[:,None]*w],2); C=np.zeros((nv,nu,3)); c=lambda h: np.array(hexc(h)); C[:]=c('#f0e9d8')
    def pt(m,h,a=1.): C[m]=C[m]*(1-a)+c(h)*a
    A=(np.abs(U)<.93)&(V_>.03)&(V_<.985); row=(V_*37)%1; col=((U+1)*3.0)%1; txt=A&(row<.5)&(np.abs(col-.5)<.40); pt(txt&(V_<.68),'#8d8779',.85); pt(A&(V_>.915)&(V_<.965)&(np.abs(U)<.62),'#1f1c1c'); pt(A&(V_>.885)&(V_<.897),'#3a3632'); pt(A&(V_>.755)&(V_<.850)&(U<-.05)&(np.abs(((U+1)*9)%1-.5)<.36),'#26221f'); pt(A&(V_>.70)&(V_<.86)&(U>.08)&(U<.86),'#7f93a8'); pt(A&(V_>.70)&(V_<.77)&(U>.08)&(U<.86),'#5d6d7f'); pt(((U-.47)**2/.03+(V_-.80)**2/.0014)<1,'#e9d9b8'); pt(A&(V_>.40)&(V_<.52)&(U<-.38),'#c9705f',.9); pt(np.abs(U)<.018,'#cfc6b2')
    tb.mats(); o=actors.cloth('news_bao',P,C,V_,U,kit.D.materials['tpj'],stage=False); tb.reg('news_bao',o,V_,U,dd=np.zeros((nv*nu,3),'f4'),L=2.,meta=dict(kind='b')); s.sheet=(y,z,ny,nz)
    for q,(wx,wy) in((-1,(x-.105,.000)),(1,(x+.105,-.022))): j=int(np.argmin(np.abs(y-wy))); r=.052*f+.014; s.setarm(q,V(wx,y[j]+ny[j]*r,z[j]+nz[j]*r),(q*1.,.25,-.55),dirv=(-q*.55,-.62,-.55)); s.arm[q].update(up=V(0,ny[j],nz[j]),curl=.25)
    def ex(b,S_):
        n=b.neck
        for q in(-1,1): S_.box(tuple(n+V(q*.050*f,-.088*f,-.030*f)),(.046*f,.016*f,.040*f),.010*f,(-20,0,q*-28),k=.005,col='#ffffff',ck=.002)
        S_.box(tuple(n+V(0,-.112*f,-.085*f)),(.030*f,.014*f,.040*f),.010*f,(-14,0,0),k=.003,col='#4f7a68',ck=.002)
    return s.done(ex,cuff='#e6dfcf',collar=False,hi=(.36,.46,1.22),lo=(-.36,-.40,.62))
def jing(x,y,z,sc,name='bust_jing'): # 圖書館員：食指放在嘴唇前面。z＝脖子高度；平常蹲在書車後面
    f=sc/.285; s=Stand('jing',x,y,z,sc,'#7a5f8f','#4a4560',W=.94,tilt=8,kt=.8); hd=s.hd=V(*[s.M[i][3] for i in range(3)]) if hasattr(s,'M') else None; R=np.array(s.M)[:3,:3]/sc; hd=np.array(s.M)[:3,3]
    tip=hd+R@V(.02,-.52,1.02)*sc+V(0,-.012,0); g=V(-.10,-.06,1.); g/=np.linalg.norm(g); w=tip-g*(.150*f); s.setarm(1,w,(1,-.1,-.8),dirv=tuple(g)); s.arm[1].update(up=V(0,-1,0),fist=True); s.setarm(-1,s.neck+V(-.05*f,-.21*f,-.30*f),(-1,-.1,-.5),dirv=(1,-.15,.05)); s.arm[-1].update(up=V(0,-1,.2))
    S_=S(s.pj); s.torso(S_,'#fff4e0',collar=True); s.limbs(S_,cuff='#fff4e0'); a=s.arm[1]; G=a['g']; S_.cap(tuple(a['w']+G*.075*f),tuple(a['w']+G*.158*f),.0165*f,.0140*f,k=.004,col=s.skin,ck=.002)
    b=s.lap(.0,-.0,.0); S_.box(tuple(s.neck+V(-.005*f,-.150*f,-.33*f)),(.115*f,.030*f,.150*f),.008*f,(-6,0,3),k=.001,col='#2f6f8f',ck=.002); S_.box(tuple(s.neck+V(-.005*f,-.153*f,-.33*f)),(.104*f,.022*f,.154*f),.004*f,(-6,0,3),op='paint',k=.0,ck=.001,col='#fff8e6')
    S_.box(tuple(s.neck+V(-.085*f,-.128*f,-.135*f)),(.046*f,.012*f,.022*f),.005*f,(-10,0,4),k=.001,col='#fff8e6',ck=.001)
    tb.sdact(name,S_,(x-.46*f,y-.62*f,z-.52*f),(x+.52*f,y+.26*f,z+.34*f),.0085,9000); LOG.append(s.report()); return s
# ---- 安可場的兩位主角：坐著（超商窗邊、圖書館）----
class Bench(Desk):
    """坐在桌子後面坐直：hz＝頭中心離桌面"""
    def __init__(s,k,x,sc,pj,y=.24,seat=.52,tilt=6,roll=0,yaw=0,hd=(0,0,0),arm=None,W=1.,belly=1.,name=None,lean=0,fwd=0):
        f=sc/.285; hip=(x,y,seat+.098*f); L=.60*.93*f; a=math.radians(fwd); nk=(x+lean*L,y-L*math.sin(a),seat+.098*f+L*math.cos(a)); Desk.__init__(s,k,x,sc,pj,nk,(nk[0]+hd[0]*f,nk[1]-.045*f+hd[1]*f,nk[2]+.258*f+hd[2]*f),upright(tilt,roll,yaw),hip,W=W,belly=belly,arm=arm,name=name)
    def put(s,q,w,hint=(0,0,-1),dirv=None,**k): s.setarm(q,V(*w),(hint[0],hint[1],hint[2]),dirv); s.arm[q].update(dict(up=V(0,-1,.25)),**k)
def polo(b,S_,c1='#ff8a3c',c2='#19a58c',tag=True): # 超商制服：綠背心、橘滾邊、白袖白領、名牌
    f=b.f; n=b.neck; h=b.hip
    for q in(-1,1): S_.box(tuple(n+V(q*.050*f,-.100*f,-.024*f)),(.046*f,.014*f,.036*f),.010*f,(-18,0,q*-26),k=.005,col='#ffffff',ck=.002)
    S_.cap(tuple(n+V(0,-.128*f,-.075*f)),tuple(n+V(0,-.150*f,-.42*f)),.0125*f,k=.002,col=c1,ck=.002)
    if tag: S_.box(tuple(n+V(.080*f,-.136*f,-.155*f)),(.040*f,.010*f,.020*f),.004*f,(-6,0,8),k=.001,col='#ffffff',ck=.001); S_.box(tuple(n+V(.080*f,-.145*f,-.150*f)),(.026*f,.004*f,.005*f),.001,(-6,0,8),k=.0,col=c1,ck=.001)
def scarf(b,S_,c='#e2586a',c2='#fff3df'):
    f=b.f; n=b.neck; S_.tor(tuple(n+V(0,-.020*f,.010*f)),.105*f,.100*f,.042*f,1,(-10,0,0),k=.004,col=c,ck=.002); S_.box(tuple(n+V(-.050*f,-.125*f,-.110*f)),(.040*f,.018*f,.105*f),.016*f,(6,4,0),k=.006,col=c,ck=.002); [S_.box(tuple(n+V(-.050*f,-.143*f,(-.185+.03*i)*f)),(.042*f,.006*f,.006*f),.002,(6,4,0),op='paint',k=1.,ck=.003,col=c2) for i in range(2)]
def mo_b(x,sc,book=False,y=.24,**k): # 莫眠坐桌邊；book＝拿著倒過來的書假裝在看
    s=Bench('mo',x,sc,'#5d6486',y=y,tilt=5,roll=0,**k); f=s.f
    if book:
        c=V(x,-.115,T+.150)
        for q in(-1,1): s.put(q,(x+q*.128,-.060,T+.085),(q*.9,.15,-.6),dirv=(-q*.10,-.28,.95),up=V(-q*1.,-.2,0),curl=.5)
    else: s.rest(-1,x-.095,-.205,0.,dirv=(.86,-.50,0)); s.rest(1,x+.105,-.225,0.,dirv=(-.86,-.45,0))
    return s.done(lambda b,S_: scarf(b,S_),collar=False,hi=(.36,.46,1.32),cuff='#8f96b8')
def ao_b(x,sc,y=.135,seat=.44,**k): # 敖葉：兩手交疊放桌上
    s=Bench('ao',x,sc,'#19a58c',y=y,seat=seat,tilt=4,roll=-3,arm='#f7f4ea',**k); f=s.f; s.rest(-1,x-.050,-.150,0.,dirv=(.93,-.36,0)); s.rest(1,x+.075,-.185,0.,dirv=(-.93,-.30,0),curl=.2)
    def ex(b,S_): polo(b,S_)
    r=s.done(ex,collar=False,hi=(.36,.46,1.32),cuff='#ff8a3c')
    return r
