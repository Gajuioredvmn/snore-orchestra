# 第十七關 離島的船：四個人躺成一排
import toybody as tb, sleepers as sl; from sleepers import *
tb.SK.update(hail='#d99468',yuon='#eebb90',yung='#fcd6bd',zhou='#e0a074',ao='#fad9c2')
PAT.update(hail=dict(p=3,q=1,c=['#dff0f4','#2f7fa8','#ffffff','#2f7fa8'],cb='#f4fbff'),yuon=dict(p=1,q=2,c=['#2f6fd0','#ffffff','#ffd24a','#1f4f9c']),yung=dict(p=2,q=1,c=['#ff7f8f','#fff0e0','#ffd86a','#ffffff']),ao=dict(p=8,q=1,c=['#1f8f7c','#ff8a3c','#dff7f0','#8fe0cc'],cb='#f4fffb'))
def hail(x,yH,z0,sc,seed=11,**k): # 大肚子頂著毯子，手放肚皮上，腳開開
    s=Lie('hail',x,yH,z0,sc,PAT['hail'],'#f2ead2',seed,W=1.06,belly=1.9,yaw=-5,roll=4,pants='#7d8a94',sleeve='short',**k); s.legs(L=(-.26,-1.42),R=(.26,-1.40),toe=((-.55,-.12,.9),(.55,-.12,.9)),hint=((-.5,0,.8),(.5,0,.8)))
    s.quilt(yt=-.17,yf=-1.375,hw=1.24); s.arm(-1,-.090,-.375,.052,hint=(-1,-.4,-.1)); s.arm(1,.085,-.40,.056,hint=(1,-.4,-.1)); return s.build(pad=(.70,1.62,.20,.80))
def yuon(x,yH,z0,sc,seed=12,**k): # 蛙式：兩手枕在腦後，一腳弓起來
    s=Lie('yuon',x,yH,z0,sc,PAT['yuon'],'#dfe9ff',seed,yaw=6,roll=-4,pants='#2b3c66',sleeve='short',hz=.345,**k); s.legs(L=(-.12,-1.06),R=(.10,-1.46),toe=((-.15,-1,.05),(.25,-.1,1)),hint=((-.12,-.1,1),(.15,0,1)),u=(0,0)); s.quilt(yt=-.115,yf=-.98,hw=1.18)
    for q in(-1,1): s.armat(q,s.p(q*.150,.190,.085),(q,.10,.25),dirv=(-q*.95,.30,-.05),up=(0,.3,1),curl=.1)
    return s.build(pad=(.66,1.60,.46,1.0))
def yung(x,yH,z0,sc,seed=13,**k): # 側睡朝著新郎，手墊在臉頰下
    s=Lie('yung',x,yH,z0,sc,PAT['yung'],'#fff2c8',seed,side=-1,yaw=-15,roll=8,dx=.02,**k); s.legs(L=(-.06,-1.24),R=(-.02,-1.16),toe=((-.80,-.55,.05),(-.75,-.55,.10)),hint=((-1,.12,0),(-1,.12,0)),z=(.045,.14),u=('h','h'))
    s.quilt(yt=-.105,yf=-1.36,hw=1.10,ox=-.03); s.armat(-1,s.p(-.185,.055,.075),(-1,-.75,-.3),dirv=(.55,.80,.12),up=(-.2,.1,1)); s.armat(1,s.p(-.150,.020,.165),(-1,-.80,.15),dirv=(.45,.88,.05),up=(-.4,.1,1)); return s.build()
def ao(x,yH,z0,sc,seed=14,**k): # 敖葉：制服沒換，兩手抓著被頭
    s=Lie('ao',x,yH,z0,sc,PAT['ao'],'#19a58c',seed,W=.96,yaw=-4,roll=-3,pants='#33364a',**k); s.legs(L=(-.075,-1.50),R=(.085,-1.48),toe=((-.15,-.12,1),(.35,-.12,1))); s.quilt(yt=-.110,yf=-1.43,hw=1.16); s.grip(-1,.140); s.grip(1,.150); return s.build()
