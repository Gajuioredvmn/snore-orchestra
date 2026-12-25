# 全體角色：每人回傳 {skin:S, hair:[S...], extra...}
import numpy as np,math
import head as hd; from sculpt import S,hexc; from head import mixc
def fan(): # 范統 胖大叔：大圓臉、雙下巴、大蒜鼻、八字鬍
    f=hd.face(skin='#d98f6b',blush='#c9523a',W=1.14,H=.96,cheek=1.32,cheeky=-.3,jaw=1.3,chin=.9,dbl=1.18,jowl=1.12,neck=.58,nose=1.42,nosew=1.12,bulb=1.12,mw=.27,mh=.2,my=-.63,eyer=.185,eyew=.35,eyey=.13,fold=.8,lipl=1.25,fore=1,ear=1.05); P=f.P
    h=hd.cap_hair(P,'#1d1a22',.78,th=.05); hd.brows(P,'#1d1a22',.062,.05,.02,1.05,.02,h)
    m=S('#1d1a22')
    for sx in(-1,1):
        for i,(dx,dy) in enumerate(((.02,0),(.0,-.012),(-.015,.012))): m.tube((sx*.03,-.385+dy,1.04),(sx*(.24+dx),-.355+dy,1.08),(sx*(.44+dx),-.5+dy*3,.86),.04,.062,.014,k=.03)
    return dict(skin=f,hair=h,stache=m,teeth=hd.teeth(P,(1,)*6),P=P)
def zhen(): # 甄會睡 髮捲阿姨：粉紅髮捲、紋眉、痣、尖下巴寬顴骨
    f=hd.face(skin='#e6b394',blush='#e0607a',lip='#c43a55',W=1.0,H=1.0,cheek=1.12,cheeky=-.16,jaw=.86,chin=1.15,chinz=.08,neck=.4,nose=1.0,nosew=1.25,nosel=.97,mw=.2,mh=.15,my=-.62,mz=.05,eyer=.2,eyew=.34,lipu=1.35,lipl=1.5,fold=.45,ear=.92); P=f.P
    f.ell((.36,-.5,.76),.035,k=.02,col='#3a1c18',ck=.008)
    h=hd.cap_hair(P,'#5b2a22',.7,th=.07); hd.brows(P,'#4a3a4e',.026,.1,-.02,1.05,.03,h)
    c=S('#f07fa0'); R=[(0,.98,.62,0),(-.42,.9,.52,-14),(.42,.9,.52,14),(0,1.24,.12,0),(-.52,1.1,.06,-20),(.52,1.1,.06,20),(-.86,.62,.12,-66),(.86,.62,.12,66)]
    for x,y,z,a in R:
        t=math.radians(a); u=np.array((math.cos(t),-math.sin(t),0)); ce=np.array((x,y,z)); c.cap(ce-u*.17,ce+u*.17,.15,k=.0 if not c.o else .01)
    for x,y,z,a in R:
        t=math.radians(a); u=np.array((math.cos(t),-math.sin(t),0)); ce=np.array((x,y,z))
        for q in(-.12,-.04,.04,.12): c.tor(ce+u*q,.155,.155,.012,1,(0,90,0) if not a else np.array(__import__('sculpt').rot(0,0,-a))@__import__('sculpt').rot(0,90,0),op='groove',k=.03,ck=.02,col='#a83a62')
    return dict(skin=f,hair=h,curl=c,P=P)
def xia(): # 夏一跳 瘦阿伯：長臉、招風耳、白鬢、凹頰
    f=hd.face(skin='#cf9470',blush='#c2684a',W=.82,H=1.1,skull=1.02,cheek=.72,cheeky=-.1,jaw=.72,chin=1.35,chinz=.12,neck=.3,nose=1.18,nosew=.86,nosel=1.13,nosey=-.03,bridge=1.2,mw=.15,mh=.15,my=-.66,eyer=.18,eyew=.29,eyey=.1,bag=2,ear=1.5,eard=20,fold=1.15,crow=1.3,fore=4,lipu=.7,lipl=.8); P=f.P
    f.ell((.42,-.46,.62),(.16,.24,.14),op='sub',k=.18,mir=1,ck=-1)
    h=S('#e9e7e2'); r=np.random.default_rng(3)
    for i in range(11): h.ell((.74+r.uniform(-.04,.08),.02+i*.052,-.14-r.uniform(0,.28)),(.09,.11,.12),k=.03 if h.o else 0,mir=1)
    hd.brows(P,'#efeeea',.055,.1,.03,1.1,-.02,h); 
    T=hd.teeth(P,(0,0,1,0),w=.075,hh=.06)
    for i in(-1,0,1): h.tube((i*.05,1.16,.1),(i*.12,1.42,.16),(i*.2+.05,1.38,.3),.014,.012,.005,k=.01)
    return dict(skin=f,hair=h,teeth=T,P=P)
def mo(): # 莫眠 指揮：蒼白、黑眼圈、長鼻、亂飛的灰黑髮
    f=hd.face(skin='#dcb79e',blush='#b9656a',W=.86,H=1.06,cheek=.8,jaw=.8,chin=1.2,chinz=.08,neck=.32,nose=1.08,nosew=.82,nosel=1.2,nosey=-.05,bridge=1.05,mw=.17,mh=.05,my=-.64,eyer=.215,eyew=.32,eyey=.1,bag=3,fold=.8,crow=.7,fore=2,lipu=.8,lipl=.8,ear=1.05); P=f.P
    f.ell((P['eyew'],P['eyey']-.06,.8),(.25,.2,.22),op='paint',k=.62,ck=.12,col='#5e3d63',mir=1)
    h=S('#2b2a33'); r=np.random.default_rng(5); h.ell((0,.42,-.2),(.84,.86,.86),k=0); h.half((0,.72,.5),(122,0,0),op='isec',k=.05); h.box((0,-.75,.0),(2,.7,2),.05,op='sub',k=.06,ck=-1); h.ell((.8,-.06,.05),(.2,.34,.26),op='sub',k=.05,mir=1,ck=-1)
    for i in range(34):
        a=r.uniform(-1.9,1.9); e=r.uniform(.1,1.25); d=np.array((math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e)*.75-.25)); d/=np.linalg.norm(d); p=np.array((0,.38,-.2))+d*np.array((.8,.8,.82)); w=np.array((d[0]*.9+r.uniform(-.25,.25),.55+r.uniform(-.1,.3),d[2]*.3-.35)); L=r.uniform(.28,.5)
        g=mixc('#2b2a33','#8d8c96',r.uniform(0,.75)); h.tube(tuple(p),tuple(p+d*.16+w*.1),tuple(p+w*L+d*.1),.1,.075,.012,k=.05,col=g,ck=.03)
    hd.brows(P,'#24232b',.05,.07,.045,1.1,.0,h)
    return dict(skin=f,hair=h,P=P)
def lai(): # 賴床 上班族：亂髮、鬍渣、眼鏡推在額頭
    f=hd.face(skin='#deaa88',blush='#cf6a5c',W=.94,H=1.02,cheek=.95,jaw=1.02,chin=1.1,neck=.38,nose=1.05,nosel=1.04,mw=.23,mh=.19,my=-.62,eyer=.195,bag=2,fold=.55,ear=1.); P=f.P
    f.ell((0,-.78,.55),(.55,.36,.5),op='paint',k=.4,ck=.16,col='#5d5a63')
    h=S('#241c1e'); r=np.random.default_rng(9); h.ell((0,.38,-.16),(.86,.87,.88),k=0); h.half((0,.66,.55),(120,0,0),op='isec',k=.05); h.box((0,-.72,.0),(2,.72,2),.05,op='sub',k=.06,ck=-1); h.ell((.86,-.06,.0),(.2,.33,.25),op='sub',k=.05,mir=1,ck=-1)
    for i in range(26):
        x=r.uniform(-.72,.72); z=r.uniform(-.6,.62); y=.38+.87*math.sqrt(max(.04,1-(x/.86)**2-((z+.16)/.88)**2)); q=r.uniform(-1,1); h.tube((x,y-.08,z),(x+q*.1,y+.16,z+.05),(x+q*.3,y+.12+r.uniform(-.05,.12),z+.18),.12,.09,.02,k=.05)
    hd.brows(P,'#241c1e',.055,.05,-.02,1,.0,h)
    g=S('#20222c'); 
    for sx in(-1,1): g.tor((sx*.3,.62,.8),.2,.165,.024,1,(-24,sx*14,0),k=0 if not g.o else .004)
    g.cap((-.11,.63,.88),(.11,.63,.88),.022,k=.01); g.tube((.49,.63,.74),(.8,.66,.55),(.88,.42,-.1),.02,k=.01,mir=1)
    return dict(skin=f,hair=h,glass=g,teeth=hd.teeth(P,(1,)*6),P=P)
def du(): # 杜估 高中生：蘋果肌、痘痘、牙套、呆瓜頭
    f=hd.face(skin='#e2b08d',blush='#e0675c',W=.95,H=.98,cheek=1.05,jaw=.9,chin=.85,neck=.34,nose=.86,nosew=.95,nosel=.95,mw=.24,mh=.19,my=-.58,eyer=.205,eyew=.35,fold=.12,ear=1.12,lipu=1.1); P=f.P
    r=np.random.default_rng(4)
    for i in range(9): f.ell((r.choice([-1,1])*r.uniform(.28,.58),r.uniform(-.5,-.1),.72),.03,k=.03,col='#c8433c',ck=.02) if 0 else f.ell((r.choice([-1,1])*r.uniform(.3,.55),r.uniform(-.48,-.12),.8),(.03,.03,.2),op='paint',k=.8,ck=.03,col='#c8433c')
    h=S('#191820'); h.ell((0,.36,-.12),(.92,.9,.96),k=0); h.half((0,.5,.55),(104,0,0),op='isec',k=.05); h.box((0,-.86,.0),(2,.82,2),.05,op='sub',k=.06,ck=-1); h.ell((.9,-.05,.02),(.2,.3,.24),op='sub',k=.05,mir=1,ck=-1)
    for i in range(9): x=-.6+i*.15; h.tube((x*.5,1.12,.3),(x*.95,.95,.92),(x,.42-.03*abs(i-4),.86-abs(x)*.32),.12,.1,.035,k=.03)
    hd.brows(P,'#191820',.045,.05,-.02,.9,-.03,h); return dict(skin=f,hair=h,teeth=hd.teeth(P,(1,)*6,brace='#aab4c0'),P=P)
def cai(): # 蔡籃 阿嬤：灰捲髮、花頭巾、皺紋、凹嘴
    f=hd.face(skin='#c98d69',blush='#c25a48',lip='#a85248',W=.95,H=.94,cheek=1.05,cheeky=-.2,jaw=.86,chin=1.3,chinz=.1,neck=.34,nose=1.12,nosew=1.12,mw=.17,mh=.12,my=-.6,mz=-.06,eyer=.18,eyew=.32,bag=2,crow=1.6,fore=4,fold=1.3,jowl=.8,ear=1.15,lipu=.6,lipl=.7); P=f.P
    for i in range(5): x=-.16+i*.08; f.tube((x,-.4,.95),(x*1.05,-.45,.95),(x*1.1,-.5,.92),.003,op='groove',k=.014,ck=.018)
    h=S('#b9b6b4'); r=np.random.default_rng(8)
    for i in range(80):
        a=r.uniform(-2.2,2.2); e=r.uniform(-.05,1.45); d=np.array((math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e))); p=np.array((0,.34,-.14))+d*np.array((.88,.84,.88))
        if p[2]>.45 and p[1]<.62: continue
        h.ell(p,r.uniform(.1,.155),k=.02 if h.o else 0,col=mixc('#a7a4a4','#d8d6d2',r.uniform(0,1)),ck=.02)
    hd.brows(P,'#9a928e',.03,.08,.02,.95,.0,h)
    k=S('#b8263a'); k.ell((0,.42,-.18),(1.03,1.0,1.03),k=0); k.half((0,.62,.5),(130,0,0),op='isec',k=.04); k.box((0,-.98,.0),(2,1.,2),.05,op='sub',k=.05,ck=-1)
    for i in range(46):
        a=r.uniform(-3.1,3.1); e=r.uniform(-.1,1.5); d=np.array((math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e))); p=np.array((0,.42,-.18))+d*np.array((1.03,1.,1.03))
        for j in range(5): t=j*1.2566; k.ell(p+np.cross(d,(0.01,1,.02))*.05*math.cos(t)+np.array((0,.05*math.sin(t),0)),.042,op='paint',k=1,ck=.012,col='#ffd9df' if i%2 else '#ffc23d')
        k.ell(p,.026,op='paint',k=1,ck=.01,col='#f0a020' if i%2 else '#7a1022')
    return dict(skin=f,hair=h,scarf=k,P=P)
def ke(): # 柯艾 刺青壯漢：方下巴、斷眉、粗脖、小嘴
    f=hd.face(skin='#c48a63',blush='#b05238',W=1.02,H=.98,skull=.98,cheek=1.0,cheeky=-.18,jaw=1.42,chin=1.5,chinz=.06,neck=.66,nose=1.2,nosew=1.2,nosel=.95,bridge=1.45,mw=.1,mh=.085,my=-.6,mz=.07,eyer=.17,eyew=.32,brow=1.75,fold=.9,fore=2,ear=.95,lipu=1.5,lipl=1.5); P=f.P
    f.tube((.2,.66,.86),(.3,.42,.94),(.42,.16,.78),.01,op='bump',k=.022,ck=.022); f.tube((.2,.66,.86),(.3,.42,.94),(.42,.16,.78),.012,op='paint',k=.8,ck=.02,col='#e6b79c')
    for i in range(7): t=i/6; f.tube((-.62+.1*t,-1.0-.07*i,.34),(-.4+.1*math.sin(i*2),-1.05-.07*i,.5),(-.1,-1.0-.08*i,.55),.012,op='paint',k=.8,ck=.02,col='#24466b')
    h=hd.cap_hair(P,'#26201f',.74,th=.022,rough=.008); hd.brows(P,'#1c1716',.055,.01,.045,1.15,-.04,h); h.ell((0,-.86,.72),(.13,.1,.12),k=.03); return dict(skin=f,hair=h,P=P)
def crew(P,col='#17161b',line=.6): return hd.cap_hair(P,col,line,th=.03,rough=.012) # 平頭
def hu(): # 胡嚕：蒜頭鼻、厚嘴唇、下巴有肉
    f=hd.face(skin='#c98a66',blush='#b8503c',W=1.06,H=.95,cheek=1.15,jaw=1.22,chin=1.0,dbl=.9,neck=.52,nose=1.5,nosew=1.3,nosel=.95,bulb=1.0,mw=.29,mh=.22,my=-.62,eyer=.17,eyew=.33,brow=1.2,lipu=1.6,lipl=1.7,fold=.7,ear=1.1); P=f.P
    f.ell((0,-.72,.55),(.55,.34,.5),op='paint',k=.42,ck=.14,col='#6a5a58'); h=crew(P); hd.brows(P,'#17161b',.06,.03,.0,1.,0,h); return dict(skin=f,hair=h,teeth=hd.teeth(P,(1,)*7,col='#e2d3ae'),P=P)
def meng(): # 孟華：瘦長、大嘴、招牌八字眉
    f=hd.face(skin='#dba27c',blush='#cc6a50',W=.86,H=1.05,cheek=.85,jaw=.9,chin=1.05,neck=.34,nose=.95,nosew=.85,nosel=1.08,mw=.3,mh=.16,my=-.6,eyer=.19,eyew=.31,fold=.6,ear=1.3,eard=16); P=f.P
    h=crew(P); hd.brows(P,'#17161b',.042,.05,-.07,1.,.02,h); return dict(skin=f,hair=h,teeth=hd.teeth(P,(1,1,1.1,1.1,1,1),w=.075,hh=.062),P=P)
def yao(): # 姚亞：方臉、咬緊的牙
    f=hd.face(skin='#d79e7c',blush='#c8614c',W=.96,H=.98,cheek=.9,jaw=1.4,chin=1.2,neck=.42,nose=1.0,nosel=1.0,mw=.31,mh=.115,my=-.62,eyer=.185,eyew=.33,brow=1.35,fold=1.1,crow=.9,ear=.95,lipu=.7,lipl=.8); P=f.P
    f.ell((.62,-.5,.28),(.2,.24,.24),k=.12,mir=1); h=crew(P); hd.brows(P,'#17161b',.048,.0,.03,1.05,-.04,h)
    t=S('#efe6d2')
    for j,y in enumerate((-.565,-.675)):
        for i in range(8): x=-.245+i*.07; t.box((x,y,.79-abs(x)*.42),(.034,.054,.05),.014,(0,x*70,0),k=0 if not t.o else .002)
    return dict(skin=f,hair=h,teeth=t,P=P)
def fang(): # 方琵：圓臉、無辜小嘴、紅臉頰
    f=hd.face(skin='#e6b08e',blush='#ea6a5c',W=1.08,H=.9,cheek=1.38,cheeky=-.3,jaw=1.02,chin=.7,neck=.42,nose=.8,nosew=1.0,nosel=.9,mw=.125,mh=.11,my=-.52,mz=.04,eyer=.2,eyew=.38,fold=0,ear=1.1,lipu=1.3,lipl=1.3); P=f.P
    h=crew(P,'#1d1716'); hd.brows(P,'#1d1716',.045,.08,-.03,.8,.02,h); return dict(skin=f,hair=h,P=P)
def yan(): # 嚴肅 班長：國字臉、一字眉、小平頭（帽子另做）
    f=hd.face(skin='#b87c58',blush='#9c4a34',W=.98,H=1.02,cheek=.92,jaw=1.38,chin=1.55,chinz=.1,neck=.5,nose=1.12,nosew=.95,nosel=1.1,bridge=1.4,mw=.22,mh=.06,my=-.62,eyer=.185,eyew=.33,brow=1.9,fold=1.35,crow=.6,fore=2,ear=.95,lipu=.7,lipl=.8); P=f.P
    f.ell((0,-.82,.6),(.05,.09,.4),op='groove',k=.03,ck=.03); h=crew(P); hd.brows(P,'#121116',.07,-.01,.055,1.2,-.03,h)
    c=S('#5b6540') # 迷彩小帽
    c.cyl((0,.90,-.12),.90,.20,.10,(-7,0,0),k=0); c.ell((0,1.12,-.14),(.86,.16,.90),(-7,0,0),k=.06); c.ell((0,.34,-.12),(.83,.82,.88),op='sub',k=.01,ck=-1); c.box((0,.45,0),(2,.30,2),.02,op='sub',k=.01,ck=-1)
    c.ell((0,.70,.86),(.60,.055,.42),(16,0,0),k=.03); [c.tor((0,.80+.03*i,-.10),.895,.905,.012,1,(83,0,0),k=.01,col='#4a5434',ck=.01) for i in(0,)]
    r=np.random.default_rng(4)
    for i in range(80):
        a=r.uniform(-3.1,3.1); y=r.uniform(.68,1.3); q=.9 if y<1.12 else r.uniform(0,.9); c.ell((q*math.sin(a),y,-.12+q*math.cos(a)),tuple(r.uniform(.07,.17,3)),(0,0,r.uniform(-40,40)),op='paint',k=.94,ck=.03,col=('#39452a','#8a8356','#2a3122','#6d7a4e')[i%4])
    for i in range(14): c.ell((r.uniform(-.5,.5),.70,r.uniform(.75,1.2)),(.12,.1,.09),op='paint',k=.94,ck=.03,col=('#39452a','#8a8356','#2a3122','#6d7a4e')[i%4])
    c.ell((0,.93,.80),(.085,.075,.03),k=.004,col='#c9b04a',ck=.004)
    return dict(skin=f,hair=h,cap=c,P=P)
def ba(): # 莫吵 爸：灰白旁分、濃眉、大鼻、鬆皮
    f=hd.face(skin='#c08260',blush='#a84e3a',W=1.0,H=1.02,cheek=.98,jaw=1.12,chin=1.1,jowl=1.05,neck=.46,nose=1.3,nosew=1.05,nosel=1.12,bridge=1.2,mw=.25,mh=.22,my=-.64,eyer=.18,eyew=.32,bag=2,crow=1.3,fore=3,fold=1.3,ear=1.3); P=f.P
    h=hd.cap_hair(P,'#8f8c8c',.8,th=.055,rough=.03); r=np.random.default_rng(2)
    for i in range(12): h.tube((-.5+i*.06,.95+.02*math.sin(i),.42),(-.2+i*.05,1.22,.2),(.1+i*.05,1.18-.02*i,-.3),.05,.05,.03,k=.03,col=mixc('#6c6a6c','#c8c6c4',r.uniform(0,1)),ck=.02)
    hd.brows(P,'#4c4a4c',.075,.04,-.03,1.15,0,h); return dict(skin=f,hair=h,teeth=hd.teeth(P,(1,1,0,1,1,0),col='#e0cfa0'),P=P)
def ma(): # 莫念 媽：短捲髮、尖嘴愛念、法令紋
    f=hd.face(skin='#d29a78',blush='#cf5c54',lip='#a8403e',W=.98,H=.96,cheek=1.12,cheeky=-.2,jaw=.92,chin=1.1,neck=.38,nose=1.05,nosew=1.1,mw=.2,mh=.12,my=-.6,mz=.07,eyer=.19,eyew=.33,bag=2,crow=.9,fore=2,fold=1.5,jowl=.85,ear=1.0,lipu=1.3,lipl=1.3); P=f.P
    h=S('#3a2622'); r=np.random.default_rng(12); h.ell((0,.36,-.18),(.92,.88,.92),k=0); h.half((0,.6,.55),(118,0,0),op='isec',k=.05); h.box((0,-.72,.0),(2,.8,2),.05,op='sub',k=.06,ck=-1)
    for i in range(95):
        a=r.uniform(-2.4,2.4); e=r.uniform(-.25,1.5); d=np.array((math.sin(a)*math.cos(e),math.sin(e),math.cos(a)*math.cos(e))); p=np.array((0,.34,-.16))+d*np.array((.98,.93,.95))
        if p[2]>.34 and p[1]<.7: continue
        q=np.array((r.uniform(-.1,.1),r.uniform(-.12,.02),r.uniform(-.02,.1))); h.tube(tuple(p-q),tuple(p+d*.14),tuple(p+q),.05,.075,.05,k=.03,col=mixc('#3a2622','#6b3f30',r.uniform(0,1)),ck=.02)
    hd.brows(P,'#33201e',.036,.08,-.01,1.05,0,h); return dict(skin=f,hair=h,P=P)
def jie(): # 莫煩 姊：敷面膜、丸子頭
    f=hd.face(skin='#e2ae8c',blush='#d8605c',lip='#c04a50',W=.93,H=1.0,cheek=1.0,jaw=.84,chin=1.05,neck=.34,nose=.95,nosew=.95,mw=.19,mh=.15,my=-.6,mz=.03,eyer=.2,eyew=.33,fold=.2,ear=.95,lipu=1.3,lipl=1.4); P=f.P
    m=hd.face(skin='#eef2ef',blush='#e2eceb',lip='#eef2ef',W=.93,H=1.0,cheek=1.0,jaw=.84,chin=1.05,neck=.2,nose=.95,nosew=.95,mw=.19,mh=.15,my=-.6,mz=.03,eyer=.2,eyew=.33,fold=.35,ear=.01,lipu=1.3,lipl=1.4)
    from sculpt import Op
    k=S('#eef2ef')
    for o in m.o:
        q=Op.from_buffer_copy(o); q.c[:]=hexc('#eef2ef'); k.o.append(q)
    k.grow(.026)
    k.ell((0,-.12,.62),(.76,.86,.9),op='isec',k=.02); k.half((0,0,.12),(-90,0,0),op='isec',k=.02)
    for sx in(-1,1): k.ell((sx*.34,.1,.9),(.25,.155,.5),op='sub',k=.02,ck=-1)
    k.ell((0,-.6,.95),(.29,.22,.45),op='sub',k=.02,ck=-1); k.ell((0,-.32,1.02),(.13,.07,.16),op='sub',k=.02,ck=-1)
    h=S('#2a1a1c'); h.ell((0,.36,-.16),(.9,.89,.92),k=0); h.half((0,.66,.5),(120,0,0),op='isec',k=.05); h.box((0,-.72,.0),(2,.76,2),.05,op='sub',k=.06,ck=-1); h.ell((.86,-.08,.02),(.18,.3,.24),op='sub',k=.05,mir=1,ck=-1); h.ell((0,1.36,.0),(.34,.3,.32),k=.06); h.tor((0,1.12,.02),.2,.2,.05,1,(78,0,0),k=.02,col='#e8508a',ck=.01)
    for i in range(6): h.tube((-.3+.12*i,1.3,.1),(-.1+.05*i,1.62,.12),(.25-.1*i,1.4,.2),.012,op='groove',k=.02,ck=.03)
    hd.brows(P,'#2a1a1c',.03,.08,-.01,1,0,h); return dict(skin=f,mask=k,hair=h,P=P,_off=.028)
def baby(): # 莫哭：大額頭、奶嘴、三根毛
    f=hd.face(skin='#f2bfa2',blush='#f0706a',W=1.06,H=.94,skull=1.08,cheek=1.5,cheeky=-.34,jaw=.8,chin=.62,neck=.24,nose=.55,nosel=.86,nosey=-.04,bridge=.6,mw=.1,mh=.09,my=-.5,mz=.02,eyer=.21,eyew=.37,eyey=.0,fold=0,ear=.85,lipu=1.1,lipl=1.1,brow=.6); P=f.P
    h=S('#7a4a34')
    for i in(-1,0,1): h.tube((i*.03,1.12,.28),(i*.1,1.5,.3),(i*.28+.06,1.42,.56),.035,.028,.01,k=0 if not h.o else .01)
    hd.brows(P,'#b88468',.02,.07,-.02,.7,-.02,h)
    p=S('#6ec3e6'); p.cyl((0,-.5,1.02),.27,.045,.04,(90,0,0),k=0); p.ell((0,-.5,1.1),(.13,.13,.08),k=.03,col='#ffd34d',ck=.01); p.tor((0,-.56,1.17),.15,.15,.028,1,k=.01,col='#ffffff',ck=.004)
    return dict(skin=f,hair=h,paci=p,P=P)
def dog(): # 莫吠 黃狗：側趴的頭（正面朝鏡頭），舌頭吐出
    s=S('#c98a44'); lt='#f0dcb8'; dk='#7a4a22'
    s.ell((0,.25,-.1),(.8,.72,.8),k=0); s.ell((0,-.02,.35),(.6,.5,.6),k=.2); s.ell((.36,-.1,.35),(.34,.34,.4),k=.15,mir=1)
    s.ell((0,-.3,.85),(.36,.27,.52),k=.14,col=lt,ck=.12); s.ell((.17,-.4,1.06),(.2,.19,.28),k=.08,col=lt,ck=.05,mir=1); s.ell((0,-.55,.75),(.26,.16,.42),k=.1,col=lt,ck=.05)
    s.ell((0,-.13,1.3),(.16,.12,.1),k=.03,col='#1a1416',ck=.012); s.ell((.07,-.14,1.4),(.035,.03,.04),op='sub',k=.02,mir=1,col='#050304',ck=.01)
    s.ell((0,-.5,1.05),(.24,.085,.4),op='sub',k=.03,col='#4a1518',ck=.02); s.ell((0,-.52,1.12),(.13,.04,.32),(18,0,0),k=.02,col='#e8707a',ck=.01)
    for sx in(-1,1): s.tube((sx*.6,.72,-.05),(sx*1.05,.75,.1),(sx*1.0,.08,.28),.2,.24,.09,k=.08,col=mixc('#c98a44',dk,.55),ck=.08)
    s.ell((.33,.48,.62),(.13,.07,.1),k=.06,mir=1,col=lt,ck=.04); s.noise(.012,8.)
    P=dict(hd.BASE); P.update(skin='#c98a44',blush='#8a5426',eyew=.33,eyey=.22,eyer=.15,mw=.2,mh=.1,my=-.5); s.P=P; return dict(skin=s,P=P)
ALL=dict(fan=fan,zhen=zhen,xia=xia,mo=mo,lai=lai,du=du,cai=cai,ke=ke,hu=hu,meng=meng,yao=yao,fang=fang,yan=yan,ba=ba,ma=ma,jie=jie,baby=baby,dog=dog)
