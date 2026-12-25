# 安可場坐姿：電影院四個、診所四個（骨長、角度限制同 sleepers.Sit）
import math,numpy as np; import sleepers as sl, toybody as tb, posing as ps, sl2; from sleepers import *
def fold(s,z=.33): # 兩手抱胸
    s.grab(-1,s.lap(.070,-.185,z),(-1,-.12,-.35),dirv=(1,.02,.10),up=V(0,-1,.2)); s.grab(1,s.lap(-.075,-.225,z+.045),(1,-.12,-.35),dirv=(-1,.04,.08),up=V(0,-1,.2))
def yu(x,seat,sc,**k): # 影評人：黑高領、抱胸、筆記本擱在腿上
    s=Sit('yu',x,seat,sc,'#4a4458','#2f2d3c',tilt=11,roll=-9,yaw=5,**k); s.legs(d=(.10,.12),shoe=('#5a2f24','#2a1712')); f=s.f; fold(s,.315)
    def ex(b,S_):
        S_.tor(tuple(b.neck+V(0,-.012*f,.012*f)),.088*f,.086*f,.040*f,1,(-8,0,0),k=.004,col='#5a536b',ck=.002)
        p=b.lap(.010,-.315,.118); S_.box(tuple(p),(.095*f,.070*f,.012*f),.006*f,(-9,0,8),k=.0,col='#b03a48',ck=.001); S_.box(tuple(p+V(0,-.002,.0115*f)),(.087*f,.062*f,.006*f),.003*f,(-9,0,8),k=.0,col='#fbf4e2',ck=.001); [S_.box(tuple(p+V(-.010*f,(.030-.020*i)*f-.002,(.0165-.0028*i)*f+.002)),(.056*f,.0035*f,.004*f),.001,(-9,0,8),op='paint',k=1.,ck=.002,col='#7a7488') for i in range(4)]; S_.cap(tuple(p+V(.030*f,-.050*f,.022*f)),tuple(p+V(.085*f,.060*f,.036*f)),.0075*f,k=.0,col='#ffcf4a',ck=.001)
    return s.build(ex,collar=False,cuff='#5a536b')
def tub(S_,p,f,r=.128,h=.170,a3=(-7,0,0),n=12,seed=4,top=True): # 爆米花桶：紅白條紋、滿出來
    R=rot(*a3); S_.cap(tuple(p+R@V(0,0,-h*.86*f)),tuple(p+R@V(0,0,h*.72*f)),r*.84*f,r*1.02*f,k=.0,col='#fff6ea',ck=.001); S_.box(tuple(p+R@V(0,0,(h*.98+.20)*f)),(.3*f,.3*f,.2*f),.004,a3,op='sub',k=.006,ck=-1)
    for i in range(n):
        a=2*math.pi*i/n; d=V(math.sin(a),math.cos(a),0); S_.box(tuple(p+R@(d*r*.95*f)),(r*.17*f,.05*f,h*1.4*f),.004,R@zr(-math.degrees(a)),op='paint',k=1.,ck=.003,col='#e2403a')
    S_.tor(tuple(p+R@V(0,0,h*.97*f)),r*1.0*f,r*1.0*f,.0085*f,1,a3,k=.002,col='#fffdf6',ck=.002)
    if top:
        q=np.random.default_rng(seed); S_.ell(tuple(p+R@V(0,0,h*.955*f)),(r*.93*f,r*.93*f,.030*f),a3,k=.004,col='#ffe39a',ck=.002)
        for i in range(40): a=q.uniform(0,6.28); u=r*.86*math.sqrt(q.uniform(0,1)); zz=h*.98+.055*(1-(u/r)**2)+q.uniform(-.006,.010); corn(S_,p+R@V(u*math.cos(a)*f,u*math.sin(a)*f,zz*f),.024*f,q)
def zr(a): a=math.radians(a); c,s=math.cos(a),math.sin(a); return np.array(((c,-s,0),(s,c,0),(0,0,1.)))
def corn(S_,p,r,q): # 一顆爆米花
    for j in range(4): a=q.uniform(0,6.28); b=q.uniform(-.6,.9); S_.ell(tuple(p+V(math.cos(a)*.62,math.sin(a)*.62,b*.6)*r),r*.62,k=r*.16,col=('#fff7dc','#ffefc0','#ffe39a')[j%3],ck=r*.3)
def mi(x,seat,sc,**k): # 包米華：抱著一大桶，頭往後仰
    s=Sit('mi',x,seat,sc,'#ffc93c','#4f74b0',W=1.13,belly=1.12,tilt=-3,roll=8,yaw=-5,slouch=.35,hd=(-.002,.01),**k); s.legs(d=(.16,.16),out=(.2,.2),fwd=(.03,.03),shoe=('#e2483d','#ffffff'),toe=((-.22,-1,0),(.22,-1,0))); f=s.f; p=s.lap(.0,-.300,.245); s.grab(-1,p+V(-.100,-.108,-.030)*f,(-1,.0,-.30),dirv=(.86,-.32,.10),up=V(0,-1,.1)); s.grab(1,p+V(.112,-.096,.035)*f,(1,.0,-.30),dirv=(-.86,-.32,.05),up=V(0,-1,.1))
    T_=S('#fff6ea'); tub(T_,p,f); tb.sdact('tub_mi',T_,tuple(p-.26*f),tuple(p+V(.26,.26,.34)*f),.0046,40000)
    def ex(b,S_): [S_.tube(tuple(b.neck+V(q*.035*f,-.115*f,-.045*f)),tuple(b.neck+V(q*.045*f,-.155*f,-.11*f)),tuple(b.neck+V(q*.040*f,-.165*f,-.17*f)),.010*f,.010*f,.010*f,k=.002,col='#fff6ea',ck=.001) for q in(-1,1)]
    return s.build(ex,cuff='#e8a922',faces=15000)
def under(s,out=.10): # 手放進毯子底下
    for q in(-1,1): s.grab(q,s.lap(q*out,-.225,.090),(q,.05,-.25),dirv=(-q*.45,-.85,-.05),up=V(0,-.2,1))
def bian(x,seat,sc,**k): # 卞偉：坐直一點給人靠
    s=Sit('bian',x,seat,sc,'#6db4e0','#4a5578',tilt=8,roll=6,yaw=3,lean=.02,hd=(-.001,0),**k); s.legs(d=(.10,.09),shoe=('#ffffff','#5a6a90')); f=s.f; under(s)
    def ex(b,S_): [S_.ell(tuple(b.neck+V(0,(-.118-.004*i)*f,(-.09-.075*i)*f)),(.010*f,.008*f,.010*f),k=.001,col='#ffffff',ck=.001) for i in range(3)]
    return s.build(ex,cuff='#ffffff')
def lei(x,seat,sc,**k): # 雷翩：整個人往男朋友身上倒
    s=Sit('lei',x,seat,sc,'#ff9fb8','#fff0dc',tilt=10,roll=-17,yaw=-4,lean=-.13,hd=(.008,0),**k); s.legs(d=(.07,.09),shoe=('#e2486a','#ffffff')); f=s.f; under(s,.09)
    def ex(b,S_): [S_.ell(tuple(b.neck+V((i-3)*.034*f,-.108*f+abs(i-3)*.006*f,-.052*f+abs(i-3)*.010*f)),(.020*f,.012*f,.020*f),k=.006,col='#fff6ec',ck=.002) for i in range(7)]
    return s.build(ex,collar=False,cuff='#fff6ec')
def blanket(x0,x1,seat,sc): # 兩個人合蓋一條毯子：順著大腿起伏、往前垂到小腿
    f=sc/.285; m=(x0+x1)/2; w=(x1-x0)/2+.140; S_=S('#d3486c'); zt=seat+.205*f; y0=-.10; yf=-.105-BONE['th']*f-.100*f
    S_.box((m,(y0+yf)/2+.01,zt-.040),(w-.02,(y0-yf)/2-.01,.034),.032,(4,0,0),k=0); S_.box((m,yf-.004,(zt+.13)/2),(w,.024,(zt-.17)/2-.010),.022,(-4,0,0),k=.085)
    for x in(x0,x1):
        for q in(-1,1): S_.cap((x+q*.066,-.15,zt-.030),(x+q*.080,yf+.075,zt-.040),.078,.080,k=.045); S_.cap((x+q*.080,yf+.045,zt-.075),(x+q*.084,yf+.000,.24),.066,.030,k=.060)
    S_.ell((m,yf+.02,zt+.030),(.060,.20,.045),op='sub',k=.05,ck=-1)
    r=np.random.default_rng(3); n=8
    for i in range(n+1): u=-w+2*w*i/n; S_.cap((m+u*.96,yf-.012,zt-.16),(m+u*1.02,yf-.030,.165),.004,.022,k=.030)
    for z,c,h in((.262,'#ffe3b0',.0150),(.212,'#fff4e2',.0085),(.318,'#fff4e2',.0085),(zt-.120,'#ffe3b0',.0120)): S_.box((m,yf-.03,z),(w+.06,.13,h),.002,op='paint',k=1.,ck=.005,col=c)
    for i in range(34): u=-w+.012+2*(w-.012)*i/33; S_.cap((m+u*1.02,yf-.030,.160),(m+u*1.02+r.uniform(-.005,.005),yf-.034,.116),.0072,.0056,k=.004,col='#ffe3b0',ck=.003)
    tb.sdact('blk_cp',S_,(m-w-.07,yf-.12,.09),(m+w+.07,.06,zt+.12),.0108,60000)
# ---------------- 診所：四個人等叫號；每個人有一隻小腿分開做（膝跳反射會踢起來）----------------
class Kick(Sit):
    kick=1
    def limbs(s,S_,only=None,cuff='#fff3df'):
        f=s.f; q=s.kick; l=s.leg.pop(q); super().limbs(S_,only,cuff); s.leg[q]=l; R=RAD
        S_.cap(tuple(l['h']+(l['k']-l['h'])*.05),tuple(l['k']),R['th']*f*.98,R['kn']*f*1.02,k=.02,col=s.pt,ck=.002)
    def shin(s,h=.0075,faces=5000):
        f=s.f; q=s.kick; l=s.leg[q]; R=RAD; S_=S(s.pt); long=s.lg=='long'; m=l['k']+(l['a']-l['k'])*(.80 if long else .16); S_.cap(tuple(l['k']),tuple(m),R['kn']*f*1.012,(R['an']*1.45 if long else R['kn']*1.0)*f,k=0,col=s.pt,ck=.002); S_.cap(tuple(m),tuple(l['a']),(R['an']*1.10 if long else R['kn']*.86)*f,R['an']*f*.98,k=.008,col=s.skin,ck=.002); s.foot(S_,l['a'],l['foot'],q,l)
        k,a=l['k'],l['a']; lo=np.minimum(k,a)-V(.16,.24,.12); hi=np.maximum(k,a)+V(.16,.14,.13); lo[2]=max(lo[2],-.02); tb.sdact('shin_'+s.n,S_,tuple(lo),tuple(hi),h,faces); tb.CL[-1]['meta']=dict(kind='b',pv=[round(float(c),4) for c in k])
    def build(s,extra=None,**k): r=Sit.build(s,extra,**k); s.shin(); return r
RAD=ps.RAD
def hou(x,seat,sc,**k): # 侯珍：碎花背心、兩手疊在拐杖上、拖鞋
    s=Kick('hou',x,seat,sc,'#b9a2dc','#6a5a86',tilt=12,roll=-7,yaw=5,**k); s.kick=1; s.legs(d=(.15,.12),out=(.1,.0),shoe=('#e58aa6','#a84a6a')); f=s.f; c=V(x-.012,-.62,.0); top=V(x-.004,-.455,.640)
    s.grab(-1,top+V(-.052,.036,.050),(-1,.0,-.25),dirv=(.70,-.62,-.12),up=V(0,-.2,1)); s.grab(1,top+V(.060,.030,.078),(1,.0,-.25),dirv=(-.74,-.58,-.12),up=V(0,-.2,1))
    def ex(b,S_):
        n=b.neck; [S_.box(tuple(n+V(q*.052*f,-.13*f,-.24*f)),(.0060*f,.05*f,.19*f),.002,(-3,0,0),op='paint',k=1.,ck=.003,col='#fff4e2') for q in(-1,1)]; [S_.ell(tuple(n+V(0,(-.136-.008*i)*f,(-.10-.085*i)*f)),(.0150*f,.010*f,.0150*f),k=.001,col='#ffd45e',ck=.001) for i in range(4)]
    r=s.build(ex,cuff='#fff4e2'); C=S('#7a4a28'); C.cap(tuple(c+V(0,0,.012)),tuple(top),.0135,k=0); C.tube(tuple(top),tuple(top+V(.0,.006,.030)),tuple(top+V(.030,.010,.030)),.0160,k=.006); C.cap(tuple(top+V(-.055,.0,.022)),tuple(top+V(.060,.0,.026)),.0170,k=.010); C.cap(tuple(c),tuple(c+V(0,0,.030)),.019,k=.004,col='#2a2226',ck=.002); tb.sdact('cane_hou',C,(x-.12,-.70,-.01),(x+.12,-.38,.72),.0058,5000); return r
def gan(x,seat,sc,**k): # 甘茂：圍巾、大外套、抱著一盒面紙
    s=Kick('gan',x,seat,sc,'#56739e','#5a5148',W=1.05,tilt=7,roll=8,yaw=-5,slouch=.3,**k); s.kick=-1; s.legs(d=(.15,.15),out=(.15,.15),shoe=('#8a5a34','#4a2c1a')); f=s.f; p=s.lap(.005,-.265,.175); s.grab(-1,p+V(-.138,-.040,.020)*f,(-1,.0,-.30),dirv=(.52,-.84,.05),up=V(-.6,-.3,.6)); s.grab(1,p+V(.142,-.040,.020)*f,(1,.0,-.30),dirv=(-.52,-.84,.05),up=V(.6,-.3,.6))
    def ex(b,S_):
        n=b.neck; S_.tor(tuple(n+V(0,-.016*f,.004*f)),.112*f,.106*f,.050*f,1,(-10,0,0),k=.004,col='#e8604a',ck=.002); S_.box(tuple(n+V(.055*f,-.140*f,-.115*f)),(.044*f,.020*f,.110*f),.018*f,(6,-4,0),k=.006,col='#e8604a',ck=.002); [S_.box(tuple(n+V(.055*f,-.162*f,(-.150+.045*i)*f)),(.046*f,.010*f,.008*f),.002,(6,-4,0),op='paint',k=1.,ck=.003,col='#ffe3b0') for i in range(3)]
    r=s.build(ex,cuff='#3f5878'); R=rot(-6,0,3); B=[(tuple(p),(.100*f,.062*f,.050*f),R,{'*':'#8fd3ee','z+':'#eaf8ff','y-':'#6fc0e4'})]; B+=[(tuple(p+R@V(0,0,.0505*f)),(.052*f,.020*f,.0008),R,'#3a6a8a')]; sl2.crisp('tis_gan',B)
    t=S('#ffffff'); t.ell(tuple(p+R@V(0,.0,.058*f)),(.036*f,.016*f,.022*f),R,k=0); t.tube(tuple(p+R@V(-.012*f,0,.05*f)),tuple(p+R@V(-.030*f,.010*f,.110*f)),tuple(p+R@V(-.052*f,-.012*f,.128*f)),.020*f,.016*f,.005*f,k=.014); t.tube(tuple(p+R@V(.012*f,0,.05*f)),tuple(p+R@V(.022*f,-.010*f,.105*f)),tuple(p+R@V(.046*f,.006*f,.140*f)),.020*f,.016*f,.005*f,k=.014); tb.sdact('tisp_gan',t,tuple(p-V(.10,.08,.0)),tuple(p+V(.10,.08,.16)),.0045,4000); return r
def guo(x,seat,sc,**k): # 郭敏：兩手抱著自己、毛衣
    s=Kick('guo',x,seat,sc,'#f4d6a0','#7a5f8f',W=.96,tilt=11,roll=-8,yaw=5,**k); s.kick=1; s.legs(d=(.08,.10),shoe=('#f4f2ee','#8a7aa0')); f=s.f; fold(s,.320)
    def ex(b,S_):
        n=b.neck; S_.tor(tuple(n+V(0,-.012*f,.006*f)),.086*f,.084*f,.034*f,1,(-8,0,0),k=.004,col='#fff0d0',ck=.002)
        S_.ell(tuple(n+V(0,-.128*f,-.20*f)),(.034*f,.014*f,.032*f),k=.004,col='#e88a6a',ck=.002)
    return s.build(ex,collar=False,cuff='#fff0d0')
def liu(x,seat,sc,**k): # 劉畢水：小學生，腳踩不到地，抱著恐龍
    s=Kick('liu',x,seat+.012,sc,'#ffffff','#3a5a9a',W=.98,sleeve='short',leg='short',tilt=13,roll=9,yaw=-6,hd=(.0,-.01),**k); s.kick=-1; s.kl=.84; f=s.f; s.shoe=('#f4f6fa','#e2483d')
    for i,q in enumerate((-1,1)): h=s.hp[q]; s.setleg_(q,V(x+q*.115*f,h[1]-BONE['th']*f*.84-.055*f,.165),V(0,-.35,1.),((-.12,-1,-.02),(.12,-1,-.02))[i])
    p=s.lap(.0,-.215,.200); s.grab(-1,p+V(-.055,-.120,.020)*f,(-1,.0,-.30),dirv=(.88,-.34,.10),up=V(0,-1,.1)); s.grab(1,p+V(.070,-.115,.075)*f,(1,.0,-.30),dirv=(-.88,-.34,.05),up=V(0,-1,.1))
    def ex(b,S_): n=b.neck; [S_.cap(tuple(n+V(q*.085*f,-.075*f,-.03*f)),tuple(n+V(q*.090*f,-.130*f,-.34*f)),.0165*f,k=.006,col='#ffb43a',ck=.002) for q in(-1,1)]
    def foot(S2,a,t,q,l,s=s): # 鞋子掛在半空中
        c,c2=s.shoe; t=t/np.linalg.norm(t); r=np.array((-t[1],t[0],0)); r/=np.linalg.norm(r); u=np.cross(r,t); B=np.stack([r,t,u],1); P=lambda i,j,w: tuple(V(*a)+(r*i+t*j+u*w)*f); S2.ell(P(0,.046,-.020),(.054*f,.100*f,.044*f),B,k=.012,col=c,ck=.002); S2.ell(P(0,-.012,-.010),(.046*f,.050*f,.050*f),B,k=.02,col=c,ck=.002); S2.box(P(0,.044,-.058),(.056*f,.106*f,.012*f),.012*f,B,k=.003,col=c2,ck=.002); S2.box(P(0,.03,.012),(.05*f,.012*f,.016*f),.004,B,op='paint',k=1.,ck=.002,col=c2)
    s.foot=foot; r=s.build(ex,cuff='#3a5a9a')
    D_=S('#7cc76a'); D_.ell(tuple(p+V(0,.0,-.02)*f),(.085*f,.070*f,.095*f),k=0); D_.ell(tuple(p+V(-.010,-.035,.105)*f),(.062*f,.066*f,.055*f),k=.03); D_.ell(tuple(p+V(-.014,-.092,.092)*f),(.044*f,.040*f,.032*f),k=.02); [D_.ell(tuple(p+V(-.010+q*.030,-.062,.142)*f),(.017*f,.015*f,.019*f),k=.008,col='#ffffff',ck=.002) for q in(-1,1)]; [D_.ell(tuple(p+V(-.010+q*.030,-.076,.145)*f),(.0085*f,.006*f,.011*f),k=.001,col='#22301e',ck=.001) for q in(-1,1)]; [D_.ell(tuple(p+V(q*.052,-.040,-.095)*f),(.034*f,.044*f,.030*f),k=.02) for q in(-1,1)]; [D_.ell(tuple(p+V(-.010,.010+.025*i,.155-.045*i)*f),(.010*f,.018*f,.024*f),k=.008,col='#ff9a5a',ck=.003) for i in range(4)]; D_.ell(tuple(p+V(0,-.055,-.030)*f),(.055*f,.030*f,.065*f),k=.01,col='#d6f0b8',ck=.006); tb.sdact('dino_liu',D_,tuple(p-V(.14,.16,.16)*f),tuple(p+V(.14,.16,.24)*f),.0048,9000); return r
def hao(x,y,z,sc,name='bust_hao'): # 護理師：站在櫃檯後面，手拿麥克風
    f=sc/.285; s=Stand('hao',x,y,z,sc,'#ffffff','#ffffff',W=.93,tilt=4,kt=.8); hd=np.array(s.M)[:3,3]; R=np.array(s.M)[:3,:3]/sc
    tip=hd+R@V(.30,-.62,1.06)*sc; g=V(-.42,-.16,.90); g/=np.linalg.norm(g); w=tip-g*(.150*f)+V(.0,.0,-.045); s.setarm(1,w,(1,-.1,-.8),dirv=tuple(g)); s.arm[1].update(up=V(0,-1,0),fist=True); s.setarm(-1,s.neck+V(-.075*f,-.245*f,-.30*f),(-1,-.1,-.5),dirv=(1,-.25,.0)); s.arm[-1].update(up=V(0,-1,.2))
    S_=S(s.pj); s.torso(S_,'#ffb9cc',collar=True); s.limbs(S_,cuff='#ffb9cc'); a=s.arm[1]; c=a['w']+a['g']*.078*f; m=hd+R@V(.115,-.48,1.18)*sc-c; m/=np.linalg.norm(m); S_.cap(tuple(c-m*.060*f),tuple(c+m*.075*f),.0150*f,.0165*f,k=.001,col='#3a3a48',ck=.001); S_.ell(tuple(c+m*.098*f),(.034*f,.034*f,.036*f),k=.002,col='#8a8f9f',ck=.001)
    S_.box(tuple(s.neck+V(-.012*f,-.170*f,-.315*f)),(.105*f,.010*f,.140*f),.006*f,(-14,0,3),k=.001,col='#c98a4a',ck=.002); S_.box(tuple(s.neck+V(-.012*f,-.184*f,-.318*f)),(.092*f,.004*f,.124*f),.003*f,(-14,0,3),k=.0,col='#fffaf0',ck=.001)
    S_.box(tuple(s.neck+V(.085*f,-.128*f,-.150*f)),(.042*f,.010*f,.020*f),.004*f,(-10,0,-4),k=.001,col='#ff8fae',ck=.001)
    tb.sdact(name,S_,(x-.46*f,y-.66*f,z-.52*f),(x+.52*f,y+.26*f,z+.40*f),.0085,9000); LOG.append(s.report()); return s
# ---------------- 兩位主角坐著：電影院、診所 ----------------
def ao_s(x,seat,sc,hold='can',**k): # 敖葉：超商制服，兩手擱腿上，一手拿咖啡罐
    s=Sit('ao',x,seat,sc,'#19a58c','#3a3f55',tilt=5,roll=-3,**k); s.legs(d=(.10,.11),shoe=('#ffffff','#ff8a3c')); f=s.f; c=s.lap(.070,-.330,.205); s.grab(-1,s.lap(-.085,-.300,.115),(-1,.0,-.25),dirv=(.55,-.82,-.05),up=V(0,-.4,1)); s.grab(1,s.lap(.135,-.262,.190),(1,.0,-.25),dirv=(-.62,-.76,.08),up=V(.5,-.8,.3))
    def ex(b,S_):
        sl2.polo(b,S_)
        if hold=='can': S_.cap(tuple(c+V(0,0,-.052)*f),tuple(c+V(0,0,.052)*f),.036*f,k=.0,col='#7a3a22',ck=.001); S_.box(tuple(c+V(0,-.034,.0)*f),(.022*f,.010*f,.030*f),.003,k=.0,col='#f6e7c4',ck=.001)
        if hold=='slip': S_.box(tuple(s.lap(-.02,-.375,.175)),(.050*f,.004*f,.070*f),.002,(-34,0,-6),k=.0,col='#fffaf0',ck=.001)
    pj=s.pj; r=None; o=s.limbs
    def limbs(S_,only=None,cuff='#ff8a3c'): s.pj='#f7f4ea'; o(S_,only,cuff); s.pj=pj
    s.limbs=limbs; return s.build(ex,collar=False,cuff='#ff8a3c')
def mo_s(x,seat,sc,hold=None,**k): # 莫眠：雙手交握
    s=Sit('mo',x,seat,sc,'#5d6486','#3d4058',tilt=4,W=.98,**k); s.legs(d=(.10,.10),shoe=('#2c2224','#17120f')); f=s.f
    if hold=='slip': s.grab(-1,s.lap(-.095,-.315,.215),(-1,.0,-.25),dirv=(.70,-.68,.12),up=V(-.3,-.9,.2)); s.grab(1,s.lap(.100,-.315,.215),(1,.0,-.25),dirv=(-.70,-.68,.12),up=V(.3,-.9,.2))
    else: s.grab(-1,s.lap(-.060,-.300,.115),(-1,.0,-.25),dirv=(.85,-.45,-.05),up=V(0,-.4,1)); s.grab(1,s.lap(.070,-.315,.135),(1,.0,-.25),dirv=(-.85,-.45,-.05),up=V(0,-.4,1))
    def ex(b,S_): sl2.scarf(b,S_)
    r=s.build(ex,collar=False,cuff='#8f96b8')
    if hold=='slip': p=s.lap(.0,-.418,.262); sl2.crisp('slip_mo',[(tuple(p),(.058*f,.0012,.080*f),rot(-22,0,0),'#fffaf0'),(tuple(p+V(0,-.0020,.006)),(.046*f,.0006,.012*f),rot(-22,0,0),'#c93a3a')])
    return r
def mian_b(x,sc,y=.24,seat=.52,sleep=True,**k): # 安眠醫師：白袍、聽診器、一手撐著臉睡
    s=sl2.Bench('mian',x,sc,'#ffffff',y=y,seat=seat,**{**dict(tilt=16 if sleep else 4,roll=-9 if sleep else 3,yaw=4),**k}); f=s.f; s.rest(-1,x-.050,-.150,0.,dirv=(.93,-.36,0)); s.rest(1,x+.085,-.185,0.,dirv=(-.93,-.30,0),curl=.2)
    def ex(b,S_):
        n=b.neck; S_.box(tuple(n+V(0,-.115*f,-.115*f)),(.046*f,.018*f,.105*f),.012*f,(-6,0,0),k=.004,col='#8fb8dc',ck=.002); S_.box(tuple(n+V(0,-.134*f,-.120*f)),(.018*f,.010*f,.090*f),.006*f,(-6,0,0),k=.002,col='#2f4a7a',ck=.002)
        for q in(-1,1): S_.box(tuple(n+V(q*.066*f,-.112*f,-.075*f)),(.028*f,.016*f,.080*f),.010*f,(-10,q*-16,q*-20),k=.004,col='#f2f4f8',ck=.002); S_.tube(tuple(n+V(q*.070*f,-.060*f,.035*f)),tuple(n+V(q*.112*f,-.128*f,-.10*f)),tuple(n+V(q*.040*f,-.158*f,-.215*f)),.0105*f,k=.002,col='#3a4a5a',ck=.002)
        S_.tube(tuple(n+V(-.040*f,-.158*f,-.215*f)),tuple(n+V(0,-.170*f,-.245*f)),tuple(n+V(.040*f,-.158*f,-.215*f)),.0105*f,k=.002,col='#3a4a5a',ck=.002); S_.ell(tuple(n+V(0,-.176*f,-.262*f)),(.026*f,.010*f,.026*f),k=.003,col='#cfd6e0',ck=.002)
    return s.done(ex,collar=False,hi=(.36,.46,1.32),cuff='#ffffff')
def mo_v(x,sc,y=.135,seat=.44,**k): # 莫眠：超商背心
    s=sl2.Bench('mo',x,sc,'#19a58c',y=y,seat=seat,tilt=5,roll=0,arm='#5d6486',**k); s.rest(-1,x-.085,-.205,0.,dirv=(.86,-.50,0)); s.rest(1,x+.095,-.220,0.,dirv=(-.86,-.45,0))
    def ex(b,S_): sl2.polo(b,S_); S_.tor(tuple(b.neck+V(0,-.014*b.f,.012*b.f)),.094*b.f,.090*b.f,.030*b.f,1,(-10,0,0),k=.004,col='#e2586a',ck=.002)
    return s.done(ex,collar=False,hi=(.36,.46,1.32),cuff='#8f96b8')
