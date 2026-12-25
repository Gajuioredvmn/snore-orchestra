# 小道具：曬衣夾、竹筷指揮棒 → props.json（即時 3D 用）
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); sys.path.insert(0,'/home/claude/snore/tools'); from sculpt import S,hexc; import pack
def peg():
    s=S('#d9a662')
    # 夾口在原點附近 (z 0)，柄往 +z；左右兩片
    for sx in(-1,1):
        s.box((sx*.115,0,.10),(.045,.085,.16),.025,(0,sx*2,0),k=0 if sx<0 else .0,col='#d9a662' if sx<0 else '#e6b878',ck=.002); s.box((sx*.105,0,.42),(.042,.085,.2),.025,(0,sx*-5,0),k=.03,col='#d9a662' if sx<0 else '#e6b878',ck=.002); s.box((sx*.165,0,.76),(.04,.085,.2),.025,(0,sx*14,0),k=.03,col='#d9a662' if sx<0 else '#e6b878',ck=.002)
        s.cyl((sx*.155,0,.02),.035,.12,.01,(90,0,0),op='sub',k=.01,ck=-1)
        s.box((sx*.108,0,-.045),(.03,.085,.03),.012,(0,sx*-10,0),k=.02,col='#c9924e',ck=.01)
    for y in(-.105,.105): s.tor((0,y,.40),.075,.075,.018,1,(90,0,0),k=.002,col='#b9c2cc',ck=.002)
    for y in(-.06,0,.06): s.tor((0,y,.40),.06,.06,.016,1,(90,0,0),k=.002,col='#9aa3ae',ck=.002)
    for sx in(-1,1): s.cap((sx*.06,.105*sx,.42),(sx*.215,.105*sx,.62),.014,k=.004,col='#b9c2cc',ck=.002); s.cap((sx*.215,.105*sx,.62),(sx*.215,-.02*sx,.62),.014,k=.004,col='#b9c2cc',ck=.002)
    m=s.mesh((-.35,-.2,-.12),(.35,.2,1.0),.0085,5200,ao=.25)
    v=m['v']; r=np.hypot(v[:,0],v[:,2]-.40); met=((r<.099)&(np.abs(v[:,0])<.1))|((np.abs(v[:,1])>.088)&(v[:,2]>.37)&(v[:,2]<.66))|((np.abs(v[:,0])>.2)&(v[:,2]>.55)&(v[:,2]<.645)&(np.abs(v[:,0])>.2+.0*v[:,2]))
    w=np.where(v[:,0:1]<0,np.array([hexc('#d9a05a')]),np.array([hexc('#ecbc7c')])); gr=.9+.1*np.sin(v[:,1]*90+np.sin(v[:,2]*14)*2.)[:,None]; m['c']=np.where(met[:,None],np.array([hexc('#b9c2cc')]),w*gr).astype('f4'); return m
def stick():
    s=S('#c98f55'); s.cap((0,0,0),(0,0,2.2),.022,.05,k=0); s.cyl((0,0,2.05),.054,.16,.01,k=.002,col='#8c1f2a',ck=.002); return s.mesh((-.1,-.1,-.05),(.1,.1,2.35),.011,900,ao=0)
def strap():
    s=S('#e9e3d2'); s.box((0,0,-.13),(.026,.007,.15),.006,k=0,col='#2b5a6b',ck=.003); s.box((0,0,.01),(.032,.022,.022),.008,k=.004,col='#8a949c',ck=.003)
    s.tor((0,0,-.375),.092,.092,.017,1,(90,0,0),k=.004,col='#efe9d8',ck=.003); s.box((0,0,-.282),(.030,.015,.018),.006,k=.006,col='#c9c2ae',ck=.004); return s.mesh((-.14,-.05,-.50),(.14,.05,.06),.0055,3000,ao=.05)
def mitt(): # 紅手套：掌心朝 +x，指尖朝 +y
    s=S('#d2303a'); s.ell((0,.20,0),(.075,.17,.125),k=0); s.cap((0,.0,0),(0,.16,0),.085,.10,k=.05); s.cap((.01,.07,.09),(.03,.19,.165),.042,.040,k=.04); s.cyl((0,-.075,0),.092,.052,.02,k=.01,col='#f6efe0',ck=.006)
    for i in range(9): a=i/9*6.283; s.cap((.093*math.cos(a),-.12,.093*math.sin(a)),(.093*math.cos(a),-.03,.093*math.sin(a)),.010,k=.008,col='#f6efe0',ck=.005)
    for y in(.08,.16,.24): s.tor((0,y,0),.083 if y<.2 else .078,.108,.006,1,(90,0,0),op='paint',k=.8,ck=.008,col='#f6d6c0')
    return s.mesh((-.16,-.16,-.18),(.14,.42,.24),.0085,3800,ao=.06)
if __name__=='__main__':
    A={};Q={}
    for k,m in dict(peg=peg(),stick=stick(),strap=strap(),mitt=mitt()).items():
        v,n,c,f=m['v'],m['n'],m['c'],m['f']; q=float(np.abs(v).max())*1.01; Q[k]=q; a=m.get('a'); c=c*(.45+.55*a[:,None]) if a is not None and k!='stick' else c
        z=np.zeros((len(v),1)); A[k+'_p']=np.round(v/q*32767).astype('i2'); A[k+'_n']=np.concatenate([np.clip(np.round(n*127),-127,127),z],1).astype('i1'); A[k+'_c']=np.concatenate([pack.sq(c,1.),z.astype('u1')],1); A[k+'_i']=f.astype('u2'); print(k,len(v),len(f))
    print(pack.blob('/home/claude/snore/dist/a/props.json',dict(q=Q),A))
