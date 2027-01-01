# 垃圾車：車尾朝著鏡頭。去背輸出，遊戲裡放在人後面、照距離縮放
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl
from kit import *; import s25; from s25 import ball,tor,m,glow,FT,BIG; import s3b
Y=s25.STOP
def build():
    yl=bl.mat('tyl',H('#f7b718'),rough=.32,coat=.6); yd=bl.mat('tyd',H('#d8930f'),rough=.4,coat=.3); dk=m('tdk','#1d1f27',rough=.7); gr=m('tgr','#8c939b',rough=.35,metal=.7); rd=bl.mat('trd',H('#e8362a'),rough=.25,coat=.5,emit=H('#ff3a22'),est=1.2); og=bl.mat('tog',H('#ff9a2a'),rough=.25,coat=.5,emit=H('#ff8a1a'),est=1.0); wh=m('twh','#f6f4ea',rough=.5); gn=m('tgn','#1f8f5a',rough=.5)
    W_,Zb,Zt=.90,.34,2.42
    # 箱體外框：左右、上、下四塊，中間是開口
    for q in(-1,1): box((q*(W_-.085),Y+.55,(Zb+Zt)/2),(.17,1.3,Zt-Zb),yl,.05,'truck',seg=4)
    box((0,Y+.62,Zt-.20),(2*W_,1.45,.40),yl,.07,'truck',seg=4); box((0,Y+.10,.52),(2*W_,.60,.36),yl,.06,'truck',seg=4)
    box((0,Y+1.15,1.35),(1.5,.06,1.7),dk,0,'truck'); box((0,Y+.60,.62),(1.5,1.1,.10),gr,.0,'truck',(-14,0,0))
    [box((q*.74,Y+.62,1.3),(.03,1.0,1.5),m('tin','#3a3f4a',rough=.5,metal=.5),0,'truck') for q in(-1,1)]; box((0,Y+.75,1.86),(1.46,.10,.42),yd,.03,'truck',(28,0,0)) # 壓縮板
    for k in range(7): box((-.60+.20*k,Y+.655,1.74),(.09,.02,.16),dk,0,'truck',(28,26,0))
    # 開口上緣燈箱、喇叭、警示燈
    box((0,Y-.085,2.235),(1.22,.05,.25),dk,.02,'truck'); led=bl.mat('led',(0,0,0),emit=H('#ffb640'),est=2.6); text('等一下就走',(0,Y-.118,2.24),.185,led,font=FT,ext=.001,col='truck')
    for q in(-1,1):
        cyl((q*.60,Y+.30,2.50),(q*.60,Y+.30,2.62),.085,og,col='truck',seg=24,bev=.02); cyl((q*.60,Y+.30,2.44),(q*.60,Y+.30,2.50),.10,dk,col='truck',seg=24)
        for z,mt_ in((1.96,rd),(1.80,og),(1.64,wh)): cyl((q*.805,Y-.105,z),(q*.805,Y-.135,z),.062,mt_,col='truck',seg=26,bev=.01)
        for z in np.arange(.98,1.52,.115): box((q*.805,Y-.106,z),(.13,.01,.055),rd if int(round((z-.98)/.115))%2 else wh,0,'truck',(0,q*28,0))
        cyl((q*.70,Y+.02,1.50),(q*.72,Y+.42,2.10),.030,gr,col='truck',seg=12); cyl((q*.705,Y-.02,1.1),(q*.70,Y+.05,1.55),.045,dk,col='truck',seg=12)
        cyl((q*.72,Y+.75,.27),(q*.50,Y+.75,.27),.27,m('tire','#17181d',rough=.85),col='truck',seg=36,bev=.04); box((q*.62,Y-.02,.42),(.36,.05,.10),dk,.01,'truck'); box((q*.86,Y-.16,1.15),(.03,.03,.9),gr,.01,'truck')
    cyl((0,Y+.25,2.46),(0,Y+.02,2.60),.05,m('thn','#e6e2d4',rough=.4,metal=.3),.15,col='truck',seg=36); tor((0,Y+.02,2.60),.15,.014,m('thn','#e6e2d4'),(74,0,0),'truck',seg=30); cyl((0,Y+.20,2.50),(0,Y+.03,2.595),.03,dk,.115,col='truck',seg=24)
    # 前緣的斗唇、踏板、車牌
    box((0,Y-.20,.735),(1.66,.16,.10),yl,.045,'truck',seg=4); box((0,Y-.26,.72),(1.50,.03,.05),dk,.012,'truck'); box((0,Y-.20,.37),(1.50,.20,.045),gr,.012,'truck'); [box((-.70+.2*k,Y-.305,.37),(.10,.006,.045),yl if k%2 else dk,0,'truck') for k in range(8)]
    box((0,Y-.215,.545),(1.0,.02,.16),gn,.012,'truck'); text('晨起里清潔隊',(0,Y-.230,.548),.125,wh,font=FT,ext=.001,col='truck'); box((.0,Y-.19,.225),(.36,.02,.12),wh,.008,'truck'); text('ZZ-0025',(0,Y-.203,.226),.085,m('tnv','#1f3f8a',rough=.6),font=FT,ext=.001,col='truck')
if __name__=='__main__':
    for g in sys.argv[1:] or 'LM':
        W=(-1.02,1.02,.0,2.84); H_=980; bl.reset(24,(int(484*2.2),int(780*2.2))); build(); sc=bpy.context.scene; sc.render.film_transparent=True
        if g=='L': bl.world((.24,.24,.42),.35); bl.area((-.5,Y+.6,4.6),(0,Y,1.),.5,90,(1.,.78,.46)); bl.area((-1.1,-2.4,4.4),(0,Y,1.1),1.2,300,(1.,.84,.62)); bl.area((0,Y+.2,2.05),(0,Y+.9,.7),.4,9,(1.,.72,.42)); bl.area((1.8,-.5,2.4),(.2,Y,1.2),1.2,70,(.55,.68,1.))
        else: bl.world((.62,.76,1.),.85); bl.area((1.5,-5,7),(0,Y,.8),3.,650,(1.,.94,.86)); bl.area((-2.5,18,15),(0,Y,0),2.,3600,(1.,.8,.55)); bl.area((0,Y+.2,2.05),(0,Y+.9,.7),.4,9,(1.,.9,.8))
        s25.camera(); sc.render.image_settings.color_mode='RGBA'; bl.render(f'/tmp/truck_{g}.png')
