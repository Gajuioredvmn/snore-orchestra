# 第三關的嚴肅班長：身體（左手自然垂下）、右手拿手電筒（另一塊，可以抬放）、會轉身
# 朝鏡頭（-y）站著做；遊戲裡整個人可以轉到面向床。打光用「只看面的朝向」的係數，轉到哪一面都對
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); from sculpt import S,hexc,rot
X,Y,Z=0.,-3.70,1.02; OL='#6f7d4c'; SK='#e8ae82'; O='/home/claude/snore/art/out/yan/'
SH=np.array((-.350,Y,.915)); EL=np.array((-.645,Y+.020,1.030)); T0=np.array((-.640,Y-.170,1.480)) # 肩、肘、手電筒中心
TILT=11; AX=rot(TILT,0,0)@np.array((0,-1.,0)); LENS=T0+AX*.325 # 光的方向、燈面中心
def camo(s,pts,r,sc): [s.ell(tuple(p),tuple(r.uniform(.05,.11,3)*sc),op='paint',k=.92,ck=.02,col=('#4a5a34','#a89f6c','#38452a','#7f8f58')[i%4]) for i,p in enumerate(pts)]
def recol(c): # 迷彩壓淡，只留一點深淺
    ol=np.array([.159,.205,.073]); g=(c[:,1]>c[:,0]*1.02)&(c[:,1]>c[:,2]*1.45); g|=(c[:,0]>.12)&(c[:,2]<c[:,0]*.62)&(c[:,0]<c[:,1]*1.28); g&=c.mean(1)<.36; return np.where(g[:,None],ol[None]*np.clip(c.mean(1,keepdims=True)/ol.mean(),.80,1.02),c).astype('f4')
def save(n,s,lo,hi,h,f,ao=.10):
    m=s.mesh(lo,hi,h,f,ao=ao); c=recol(m['c'])*(.70+.30*np.clip(m['a'],0,1))[:,None]; np.savez_compressed(O+n+'.npz',v=m['v'],n=m['n'],c=c.astype('f4'),f=m['f'],a=m['a']); print(n,len(m['v']),len(m['f']))
def body():
    s=S(OL); r=np.random.default_rng(5); s.ell((X,Y,Z-.40),(.40,.28,.50),k=0); s.cap((X-.27,Y,Z-.06),(X+.27,Y,Z-.06),.17,k=.12); s.cap((X+.36,Y,Z-.10),(X+.46,Y-.06,Z-.46),.115,.10,k=.05)
    camo(s,[(X+.46*math.sin(a),Y-.30*math.cos(a),r.uniform(Z-.75,Z+.10)) for a in r.uniform(-3.1,3.1,130)],r,1.15)
    for q in(-1,1): s.box((X+q*.105,Y-.235,Z+.055),(.085,.020,.055),.014,(38,0,q*-18),k=.012,col='#5f6d40',ck=.004)
    s.box((X+.17,Y-.275,Z-.20),(.085,.012,.030),.006,(6,0,14),k=.004,col='#f3ead0',ck=.003)
    # 背面：立起來的衣領、肩線、背中縫
    s.tor((X,Y+.010,Z+.100),.225,.190,.040,1,(80,0,0),k=.018,col='#5f6d40',ck=.006); s.box((X,Y+.268,Z-.40),(.007,.012,.36),.004,k=.010,col='#59663a',ck=.004)
    for q in(-1,1): s.cap((X+q*.07,Y+.245,Z-.075),(X+q*.33,Y+.150,Z-.085),.010,k=.012,col='#59663a',ck=.004)
    save('bust_yan',s,(X-.52,Y-.42,Z-.62),(X+.64,Y+.36,Z+.24),.0150,6400)
def arm(): # 上臂（肩到肘）
    s=S(OL); r=np.random.default_rng(8); s.ell(tuple(SH),(.128,.128,.122),k=0); s.cap(tuple(SH),tuple(EL),.112,.097,k=.03); camo(s,[tuple(SH+(EL-SH)*t+r.normal(size=3)*.07) for t in r.uniform(-.2,1.1,18)],r,.80)
    save('arm_yan',s,(-.80,Y-.20,.74),(-.18,Y+.20,1.20),.0110,2600,.07)
def fore(): # 前臂＋手＋手電筒，以手肘為軸
    s=S(OL); r=np.random.default_rng(9); tx,ty,tz=T0; W=EL+(T0-EL)*.70; hd=T0+np.array((-.026,.010,-.052)); s.cap(tuple(EL),tuple(W),.091,.074,k=0)
    camo(s,[tuple(EL+(W-EL)*t+r.normal(size=3)*.06) for t in r.uniform(0,1,16)],r,.80)
    d=(T0-EL)/np.linalg.norm(T0-EL); s.cap(tuple(W-d*.020),tuple(W+d*.012),.083,.083,k=.006,col='#5f6d40',ck=.004) # 袖口
    s.cap(tuple(W),tuple(hd),.050,.052,k=.004,col=SK,ck=.003); s.ell(tuple(hd),(.050,.066,.060),k=.022,col=SK,ck=.003)
    # 老式銀色手電筒，燈頭朝前（-y）
    a=(TILT,0,0); R=rot(*a); P=lambda u,v,w: tuple(T0+R@np.array((u,v,w))); SV='#dde2e8'
    s.cyl(P(0,-.010,0),.043,.180,.010,a,k=.001,col=SV,ck=.001); s.cap(P(0,-.180,0),P(0,-.235,0),.046,.074,k=.006,col=SV,ck=.003); s.cyl(P(0,-.290,0),.092,.044,.012,a,k=.010,col='#eef1f4',ck=.002)
    for v in(-.150,-.130,-.110,.085,.105,.125): s.cyl(P(0,v,0),.0468,.0045,.002,a,k=.003,col='#9aa3b0',ck=.001)
    s.cyl(P(0,.168,0),.049,.018,.008,a,k=.003,col='#c9402f',ck=.001); s.ell(P(0,.186,0),(.034,.008,.034),a,k=.004,col='#e9edf1',ck=.002); s.cyl(P(0,-.334,0),.078,.014,.002,a,op='sub',k=.001,col='#fff1c4',ck=.001); s.box(P(0,-.150,.047),(.014,.028,.010),.006,a,k=.003,col='#c9402f',ck=.001)
    # 手指從外側繞過上面往內扣，拇指在內側
    for i,v in enumerate((-.052,-.018,.016,.050)): e=.0225-(.0025 if i==0 else 0); s.tube(P(-.058,v,-.026),P(-.046,v,.102),P(.046,v,.030),e,e,e*.92,k=.006,col=SK,ck=.002)
    s.tube(P(-.012,.052,-.066),P(.050,.060,-.050),P(.058,.012,.004),.024,.023,.020,k=.010,col=SK,ck=.002)
    save('fore_yan',s,(-.80,Y-.58,.88),(-.48,Y+.16,1.64),.0090,6800,.07)
def cap(): # 帽子背面：調整帶、帽釦、後面露出來的髮根線。跟著頭走，用頭的座標
    s=S('#5a673c'); s.tor((0,.455,-.04),1.095,1.095,.050,1,(84,0,0),k=0); s.half((0,0,-.42),(90,0,0),op='isec',k=.02)
    save('capb_yan',s,(-1.3,.2,-1.3),(1.3,.8,-.3),.030,1500,.2)
if __name__=='__main__': body(); arm(); fore()
