# 觀眾：公仔臉複製出滿場的人；睡著／起立鼓掌兩種（五官直接做成小浮雕）
import bpy,numpy as np,math,bl,kit,sculpt,toy
from kit import *; from actors import upright
KS=('fan','a1','xia','a2','du','cai','a3','meng','ba','ma','a1','a2','fang','a3')
_c={}
def headmesh(k,awake):
    q=(k,awake)
    if q in _c: return _c[q]
    c=(toy.ALL.get(k) or toy.AUD[k])(); s=c['skin']; F=c['F']; z=lambda x,y: toy.zf(s,x,y); dk=F['ec']
    for sx in(-1,1):
        up=1 if awake else -1; P=[]
        for a in np.linspace(-1,1,6): x=F['ex']+a*F['es']; y=F['ey']+.02-up*F['es']*.52*(a*a-.45)*1.; P.append((x,y))
        for (x0,y0),(x1,y1) in zip(P[:-1],P[1:]): s.cap((sx*x0,y0,z(sx*x0,y0)+.004),(sx*x1,y1,z(sx*x1,y1)+.004),.026,k=.004,col=dk,ck=.002)
        bx=[F['ex']+a*F['bl']*1.05 for a in(-1,1)]; by=[F['by']+.02-F['ba']*(x-F['ex']) for x in bx]; s.cap((sx*bx[0],by[0],z(sx*bx[0],by[0])),(sx*bx[1],by[1],z(sx*bx[1],by[1])),F['bt']*.95,k=.004,col=F['bc'],ck=.002)
        s.ell((sx*F['bx'],F['byy'],z(sx*F['bx'],F['byy'])),(F['br']*.95,F['br']*.8,.12),op='paint',k=.55,ck=.10,col=F['bco'])
    my=F['my']; mz=z(0,my)
    if awake: s.ell((0,my-.035,mz),(.15,.105,.07),k=.006,col='#8c2a34',ck=.003); s.ell((0,my-.085,mz+.045),(.09,.045,.035),k=.004,col='#ff9a94',ck=.004)
    else: s.ell((0,my-.03,mz),(.085,.10,.06),k=.006,col='#8c2a34',ck=.003)
    import fast_simplification as fs; V=[];Fc=[];C=[];MI=[];off=0
    for n,mt,nf,h in(('skin',0,3000,.022),('nose',0,140,.03),('hair',1,1700,.03),('acc',1,1700,.026)):
        if n not in c: continue
        m=c[n].mesh((-1.7,-1.35,-1.35),(1.7,1.75,1.55),h,nf,ao=.3); V.append(m['v']);Fc.append(m['f']+off);C.append(m['c']*(.75+.25*m['a'][:,None]));MI.append(np.full(len(m['f']),mt));off+=len(m['v'])
    import toybody as tb; o=bl.mesh('aud_'+k,np.vstack(V),np.vstack(Fc),np.vstack(C)); [o.data.materials.append(x) for x in tb.mats()[:2]]; o.data.polygons.foreach_set('material_index',np.concatenate(MI).astype('i4')); put(o,'_src'); coll('_src').hide_render=True; _c[q]=o; return o
_b={}
SK=('#f6c9a2','#e9b388','#fcd3b6')
def body(c,stand,sk): # 以肩膀為原點、頭半徑 1 為單位
    q=(c,stand,sk)
    if q in _b: return _b[q]
    s=S(c); s.cap((0,0,-1.55),(0,0,-.28),.47,.40,k=0); s.cap((-.42,0,-.20),(.42,0,-.20),.25,k=.18); [s.box((x*.17,-.33,-.05),(.15,.05,.12),.035,(-18,0,x*-26),k=.02,col='#ffffff',ck=.01) for x in(-1,1)]
    for x in(-1,1):
        if stand: s.cap((x*.56,-.02,-.22),(x*.66,-.24,-.92),.185,.170,k=.05); s.cap((x*.66,-.24,-.92),(x*.17,-.74,-.52),.165,.140,k=.05); s.ell((x*.085,-.86,-.36),(.075,.16,.21),(-24,0,0),k=.03,col=sk,ck=.01)
        else: s.cap((x*.56,-.02,-.22),(x*.62,-.16,-.96),.185,.170,k=.05); s.cap((x*.62,-.16,-.96),(x*.24,-.62,-1.18),.165,.140,k=.05); s.ell((x*.13,-.70,-1.20),(.14,.15,.10),k=.03,col=sk,ck=.01)
    if stand: s.cap((0,0,-2.3),(0,0,-1.5),.42,k=.1,col='#3a3a4a',ck=.02)
    o=sdf(s,(-1.05,-1.2,-2.7),(1.05,.6,.3),.045,2200,D.materials.get('audm') or bl.mat('audm',vcol=True,rough=.85,spec=.15,sheen=.3),col='_src'); _b[q]=o; return o
def person(x,y,z,k,stand,r,sc=.235):
    from mathutils import Matrix
    h=headmesh(k,stand); t,ro,ya=(5+r.uniform(-4,4),r.uniform(-7,7),r.uniform(-12,12)) if stand else (float(r.choice((10,18,-6,14))),r.uniform(-20,20),r.uniform(-14,14))
    q=D.objects.new('p',h.data); M=np.eye(4); M[:3,:3]=upright(t,ro,ya)*sc; M[:3,3]=(x+math.sin(math.radians(ro))*.06,y,z); q.matrix_world=Matrix(M.tolist()); coll('crowd').objects.link(q)
    b=body(('#33405e','#7a3346','#3d5f86','#5f5648','#6a5a8a','#8a6a48','#4a7a6a','#a85a5a')[int(r.integers(0,8))],stand,SK[int(r.integers(0,3))]); g=D.objects.new('b',b.data); g.location=(x,y+.02,z-.215); g.scale=(sc*.95,)*3; coll('crowd').objects.link(g)
def crowd(y0,z0,rows,n,w,dy,dz,stand,cx=0,seed=2,skip=None):
    r=np.random.default_rng(seed); cy=y0-4.2
    for j in range(rows):
        R=4.2+j*dy; m=n+j
        for i in range(m):
            a=(i-(m-1)/2)*(.52/R); x,y=cx+(R+.2)*math.sin(a),cy+(R+.2)*math.cos(a); z=z0+j*dz+(1.22 if stand else .86)+r.uniform(-.05,.05)
            person(x,y+r.uniform(-.03,.03),z,KS[int(r.integers(0,len(KS)))],stand,r)
