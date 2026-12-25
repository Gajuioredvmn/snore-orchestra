import ctypes,numpy as np,math
L=ctypes.CDLL('/home/claude/snore/art/libsdf.so')
class Op(ctypes.Structure): _fields_=[('t',ctypes.c_int),('op',ctypes.c_int),('mir',ctypes.c_int),('pad',ctypes.c_int),('k',ctypes.c_float),('ck',ctypes.c_float),('m',ctypes.c_float*12),('p',ctypes.c_float*12),('c',ctypes.c_float*3),('w',ctypes.c_float)]
F=ctypes.POINTER(ctypes.c_float)
def fp(a): return a.ctypes.data_as(F)
def hexc(h):
    if not isinstance(h,str): return tuple(h)
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c) # 轉線性
def rot(rx=0,ry=0,rz=0):
    a,b,c=[math.radians(v) for v in(rx,ry,rz)]
    X=np.array([[1,0,0],[0,math.cos(a),-math.sin(a)],[0,math.sin(a),math.cos(a)]]);Y=np.array([[math.cos(b),0,math.sin(b)],[0,1,0],[-math.sin(b),0,math.cos(b)]]);Z=np.array([[math.cos(c),-math.sin(c),0],[math.sin(c),math.cos(c),0],[0,0,1]])
    return Z@Y@X
def align(d): # 把 +y 轉到方向 d
    d=np.asarray(d,float); d=d/np.linalg.norm(d); y=np.array([0,1.,0]); v=np.cross(y,d); c=y@d
    if c<-.9999: return np.diag([1.,-1,-1])
    K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]); return np.eye(3)+K+K@K/(1+c)
OPS=dict(add=0,sub=1,isec=2,paint=3,groove=4,bump=5,disp=6)
class S:
    """一件雕塑：依序加減基本形"""
    def __init__(s,color='#c9967a'): s.o=[]; s.col=hexc(color)
    def _(s,t,c,R,p,op='add',k=.08,col=None,ck=0,mir=0,w=1.):
        o=Op(); o.t=t; o.op=OPS[op]; o.mir=int(mir); o.k=k; o.ck=ck; R=np.eye(3) if R is None else (rot(*R) if not isinstance(R,np.ndarray) else R); c=np.asarray(c,float)
        M=np.zeros((3,4)); M[:,:3]=R.T; M[:,3]=-R.T@c; o.m[:]=[float(x) for x in M.ravel()]; o.p[:]=[float(x) for x in list(p)+[0]*(12-len(p))]
        if col is None: col=(-1,-1,-1) if op=='groove' else s.col
        o.c[:]=[float(x) for x in hexc(col)] if col!=(-1,-1,-1) else [-1.,-1.,-1.]; o.w=w; s.o.append(o); return s
    def ell(s,c,r,R=None,**k): return s._(0,c,R,r if hasattr(r,'__len__') else (r,r,r),**k)
    def cap(s,a,b,r1,r2=None,**k):
        a=np.asarray(a,float); b=np.asarray(b,float); h=np.linalg.norm(b-a); return s._(1,a,align(b-a),(h,r1,r1 if r2 is None else r2),**k)
    def box(s,c,h,r=.02,R=None,**k): return s._(2,c,R,(*h,r),**k)
    def tor(s,c,ra,rb,r,flat=1,R=None,**k): return s._(3,c,R,(ra,rb,r,flat),**k)
    def cyl(s,c,r,h,rd=.02,R=None,**k): return s._(4,c,R,(r,h,rd),**k)
    def tube(s,A,B,C,r0,r1=None,r2=None,**k): r1=r0 if r1 is None else r1; r2=r1 if r2 is None else r2; return s._(5,(0,0,0),None,(*A,*B,*C,r0,r1,r2),**k)
    def half(s,c,R=None,**k): return s._(6,c,R,(),**k)
    def noise(s,a,f): return s._(7,(0,0,0),None,(a,f),op='disp')
    def grow(s,a): return s._(9,(0,0,0),None,(-a,),op='disp')
    def shell(s,c,r,th,R=None,**k): return s._(8,c,R,(*r,th),**k)
    def arr(s): return (Op*len(s.o))(*s.o),len(s.o)
    def sd(s,P):
        P=np.ascontiguousarray(P,'f4').reshape(-1,3); D=np.zeros(len(P),'f4'); C=np.zeros((len(P),3),'f4'); a,n=s.arr(); L.sdf_pts(a,n,fp(P),len(P),fp(D),fp(C)); return D,C
    def mesh(s,lo,hi,h=.02,faces=16000,ao=.3,proj=3):
        from skimage.measure import marching_cubes; import fast_simplification as fs
        lo=np.asarray(lo,'f4'); hi=np.asarray(hi,'f4'); N=np.ceil((hi-lo)/h).astype(int)+1; V=np.zeros(tuple(N),'f4'); a,n=s.arr(); L.sdf_grid(a,n,fp(np.ascontiguousarray(lo)),ctypes.c_float(h),*[int(x) for x in N],fp(V))
        v,f,_,_=marching_cubes(V,0.); v=(v*h+lo).astype('f4'); f=f[:,::-1].astype('i4')
        if faces and len(f)>faces: v,f=fs.simplify(v,f,target_count=int(faces),agg=4); v=v.astype('f4'); f=f.astype('i4')
        v=np.ascontiguousarray(v); nr=np.zeros_like(v); L.sdf_proj(a,n,fp(v),len(v),fp(nr),ctypes.c_float(h*.35),proj); D,C=s.sd(v); A=np.zeros(len(v),'f4')
        if ao: L.sdf_ao(a,n,fp(v),fp(nr),len(v),ctypes.c_float(ao),fp(A))
        else: A[:]=1
        fn=np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]); fl=(fn*(nr[f].mean(1))).sum(1); 
        if (fl<0).mean()>.5: f=f[:,::-1]
        return dict(v=v,f=np.ascontiguousarray(f),n=nr,c=C,a=A)
