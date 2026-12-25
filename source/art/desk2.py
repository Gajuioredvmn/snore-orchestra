# 安可場的桌面：超商靠窗的長桌（選關第二頁背景）
import sys,math,numpy as np; sys.path.insert(0,'/home/claude/snore/art'); import bpy,bl,kit
from kit import *; from sculpt import rot as rt
import c7
def build():
    tp=wood('tpd','#c39a66','#e6c79a',(1.1,11,11),.36,.05); tp.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.12; box((0,0,-.05),(4.2,4.45,.1),tp,.05); box((0,0,-2.2),(9,9,.1),bl.mat('fld',H('#dfe3e6'),rough=.35),0)
    gn=bl.mat('gnd',H('#19a58c'),rough=.4); og=bl.mat('ogd',H('#ff8a3c'),rough=.4); wh=bl.mat('whd',H('#fbf8f0'),rough=.45,coat=.3); st=bl.mat('std',H('#c4c8d0'),rough=.22,metal=1.)
    box((0,-2.30,-.10),(4.3,.14,.26),gn,.02); box((0,-2.385,-.10),(4.3,.03,.06),og,.01)
    # 托盤
    box((-.62,1.36,.018),(1.02,.92,.028),gn,.05,seg=4); box((-.62,1.36,.036),(.92,.82,.012),bl.mat('mat_d',H('#2fbca2'),rough=.5),.04,seg=4)
    # 泡麵：杯口往上看，麵、蔥花、魚板
    x,y=-.78,1.42; n=56; s=[(.205,.04),(.265,.40),(.278,.41),(.278,.43),(.250,.43),(.240,.37),(.0001,.36)]; V=[(x+r*math.cos(2*math.pi*i/n),y+r*math.sin(2*math.pi*i/n),z) for r,z in s for i in range(n)]; F=[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(s)-1) for i in range(n)]; C=np.zeros((len(V),3)); 
    for i,v in enumerate(V): j=i//n; C[i]=hexc('#e2483d' if j<2 else '#fbf8f0' if j<5 else '#e8b45a')
    bl.mesh('cupd',V,F,C,mat=bl.mat('cpd',vcol=True,rough=.35)); q=np.random.default_rng(4); nd=bl.mat('ndl',H('#f6dc94'),rough=.4)
    for i in range(26): a=q.uniform(0,6.28); r=q.uniform(.04,.15); b=q.uniform(0,6.28); curve([(x+r*math.cos(a+t)*.9+.03*math.cos(b+t*2),y+r*math.sin(a+t)*.9+.03*math.sin(b+t*2),.372+.012*math.sin(t*3+i)) for t in np.linspace(0,2.6,9)],.0105,nd)
    for i in range(16): a=q.uniform(0,6.28); r=.17*math.sqrt(q.uniform(0,1)); tor((x+r*math.cos(a),y+r*math.sin(a),.392),.013,.005,bl.mat('gnn',H('#4fae4a'),rough=.5),(q.uniform(-20,20),q.uniform(-20,20),0),seg=14)
    for a,b in((.07,-.06),(-.08,.05)): cyl((x+a,y+b,.385),(x+a,y+b,.397),.045,wh,seg=24,bev=.004); curve([(x+a+.022*math.cos(t)*(1-t/9),y+b+.022*math.sin(t)*(1-t/9),.400) for t in np.linspace(0,7,20)],.0045,bl.mat('pkd',H('#ff7fa0'),rough=.5))
    ck=bl.mat('ckd',H('#d9b27a'),rough=.7); [cyl((x-.36,y+.16+.045*k,.445),(x+.50,y-.16+.03*k,.450),.013,ck,seg=10) for k in(0,1)]
    # 茶葉蛋
    eg=S('#8a5a34'); eg.ell((0,0,0),(.100,.080,.078),k=0); r=np.random.default_rng(3)
    for i in range(16): d=r.normal(size=3); d/=np.linalg.norm(d); e=r.normal(size=3); e-=d*(e@d); e/=np.linalg.norm(e); p=d*np.array((.100,.080,.078)); w=(d*.95+e*.45); w/=np.linalg.norm(w); eg.cap(tuple(p),tuple(w*np.array((.100,.080,.078))),.0042,op='paint',k=.9,ck=.003,col='#4a2c18')
    cyl((-.32,1.12,.045),(-.32,1.12,.060),.17,wh,r2=.20,seg=56,bev=.006); [sdf(eg,(-.13,-.11,-.11),(.13,.11,.11),.006,6000,bl.mat('egd%d'%i,vcol=True,rough=.3,coat=.2),(-.32+dx,1.12+dy,.130),(0,20*i,rz)) for i,(dx,dy,rz) in enumerate(((-.075,.03,20),(.075,-.02,-50)))]
    # 咖啡罐
    cb=bl.mat('cbd',H('#7a3a22'),rough=.28,metal=.35); cyl((.92,1.52,.0),(.92,1.52,.46),.145,cb,seg=56,bev=.012); cyl((.92,1.52,.455),(.92,1.52,.475),.125,st,seg=56,bev=.004); tor((.92,1.52,.474),.122,.008,st,seg=48); box((.92,1.50,.480),(.05,.09,.006),st,.012,seg=3); box((.92,1.375,.25),(.15,.012,.24),bl.mat('lbd',H('#f6e7c4'),rough=.5),.004)
    # 遮陽帽：敖葉的
    v=S('#19a58c'); v.tor((0,0,0),.36,.33,.045,.55,k=0); v.ell((0,-.33,-.012),(.31,.24,.026),k=.05); v.ell((0,.20,0),(.42,.20,.12),op='sub',k=.02,ck=-1) if 0 else None; v.ell((0,-.36,.012),(.26,.17,.016),k=.0,op='paint',ck=.008,col='#ff8a3c'); v.ell((0,-.345,.050),(.050,.030,.032),k=.004,col='#ffffff',ck=.002); sdf(v,(-.46,-.62,-.09),(.46,.42,.12),.0085,16000,bl.mat('vsd',vcol=True,rough=.6,sheen=.3),(-1.00,-1.58,.075),(0,0,28),1.05)
    # 名牌、條碼機
    box((.02,-1.98,.012),(.36,.17,.018),wh,.02,(0,0,-9) if 0 else None); text('敖葉',(.02,-1.985,.0225),.105,bl.mat('nmd',H('#1f6f62'),rough=.5),(0,0,0),'DelaGothicOne-Regular.ttf',.0006)
    g=S('#2a2e3a'); g.cap((0,0,.09),(.30,.36,.10),.075,.060,k=0); g.box((-.06,-.08,.11),(.13,.10,.075),.05,(0,0,40),k=.05); g.box((-.125,-.155,.11),(.105,.012,.050),.008,(0,0,40),k=.0,col='#c93a3a',ck=.002); g.ell((.03,.05,.165),(.030,.036,.016),k=.004,col='#ff8a3c',ck=.002); sdf(g,(-.32,-.32,0),(.46,.50,.24),.0085,9000,bl.mat('scd',vcol=True,rough=.4,coat=.2),(1.06,-1.72,.0),(0,0,8),1.05)
    curve([(1.42,-1.30,.08),(1.62,-1.02,.05),(1.44,-.72,.03),(1.70,-.42,.03),(2.1,-.36,.03)],.024,bl.mat('wrd',H('#20232c'),rough=.6))
def lights(): bl.world((.85,.95,1.),.22); bl.area((0,1.2,4.6),(0,.1,0),(3.4,.5),120,(.95,1.,.97)); bl.area((0,-2.6,4.8),(0,-.4,0),(3.4,.5),90,(.95,1.,.97)); bl.area((-3.2,.6,2.6),(-.2,.2,0),1.2,46,(1.,.86,.66))
if __name__=='__main__':
    H_=int(sys.argv[1]) if len(sys.argv)>1 else 844; sp=int(sys.argv[2]) if len(sys.argv)>2 else 12; bl.reset(sp,(int(H_*.62)//2*2,H_)); build(); lights(); bl.cam((0,-2.6,8.2),(0,-.12,0),30.5); bl.render('/home/claude/snore/art/out/desk2.png')
