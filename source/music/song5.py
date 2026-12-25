# 終樂章：貝多芬〈快樂頌〉變奏（重編）
import json; from arr import *
Fs,G,A,E,D_,A_=66,67,69,64,62,57
T1=[(0,1,Fs),(1,1,Fs),(2,1,G),(3,1,A),(4,1,A),(5,1,G),(6,1,Fs),(7,1,E),(8,1,D_),(9,1,D_),(10,1,E),(11,1,Fs),(12,1.5,Fs),(13.5,.5,E),(14,2,E)]
T2=T1[:12]+[(12,1.5,E),(13.5,.5,D_),(14,2,D_)]
T3=[(0,1,E),(1,1,E),(2,1,Fs),(3,1,D_),(4,1,E),(5,.5,Fs),(5.5,.5,G),(6,1,Fs),(7,1,D_),(8,1,E),(9,.5,Fs),(9.5,.5,G),(10,1,Fs),(11,1,E),(12,1,D_),(13,1,E),(14,1,A_),(15,2,Fs)]
T4=T2[1:]
H1=[(50,(62,66,69)),(50,(62,66,69)),(45,(61,64,69)),(50,(62,66,69)),(47,(62,66,71)),(50,(62,66,69)),(45,(62,66,69)),(45,(61,64,69))]
H2=H1[:6]+[(45,(61,64,67)),(50,(62,66,69))]
H3=[(45,(61,64,69)),(50,(62,66,69)),(45,(61,64,69)),(50,(62,66,69)),(45,(61,64,69)),(49,(61,64,67)),(47,(62,66,71)),(45,(61,64,69))]
SEC=[('v1',0,36),('v2',36,32),('v3',68,64),('v4',132,64),('up',196,16),('v5',212,64),('coda',276,44)]
def build():
    s=Song('s5',320,[(0,108),(36,112),(68,120),(132,124),(196,120),(210,112),(212,126),(270,130),(276,168),(304,176),(312,120),(316,84),(340,84)]); M=[]
    def har(st,b,H,v,mode):
        for i,(r,ms) in enumerate(H):
            t=b+i*2
            if mode=='pizz': s.n(st,'cbP',t,1.2,r-12,.4*v+.1); s.n(st,'vcP',t,1.2,r,.35*v+.1,.9); [s.n(st,'vaP',t+1,.5,m,.22*v+.06,.8) for m in ms]
            if mode=='pad': [s.n(st,k,t,1.95,m,.35*v+.08,.8) for k,m in(('va',ms[0]),('va',ms[1]),('vc',r),('cb',r-12))]
            if mode=='horn': [s.n(st,'hn',t,1.95,m,.3*v+.08,.8) for m in ms[:3]]
            if mode=='march': s.n(st,'cbP',t,.6,r-12,.5*v); s.n(st,'bnS',t,.5,r-12 if r-12>=34 else r,.5*v,.9); s.n(st,'tuS' if st=='C' else 'vcP',t,.5,r-12 if r-12>=34 else r,.5*v,.8); [s.n(st,'vaP' if st=='A' else 'hnS',t+o,.35,m,.28*v+.06,.8) for o in(.5,1,1.5) for m in ms[:2]]
            if mode=='brass': [s.n(st,k,t,1.7,m,.5*v+.1,.7) for k,m in(('tb',ms[0]-12),('tb',ms[1]-12),('tu',r-12 if r-12>=30 else r),('hn',ms[0]),('hn',ms[2]-12))]; [s.n(st,'tpS',t+o,.4,ms[2],.45*v,.55) for o in(0,1,1.5)]
            if mode=='run': 
                sc=[ms[0],ms[1],ms[2],ms[0]+12,ms[1]+12,ms[0]+12,ms[2],ms[1]]; [s.n(st,'vnS',t+j/4,.22,m+12,(.42 if j%4==0 else .26)*v,.8) for j,m in enumerate(sc)]
    def tune(b,TT,v,parts): 
        for t,l,m in TT:
            for st,k,o,g in parts: s.n(st,(k+'S' if l<=.5 and k in('vn','va','vc','cb','fl','ob','cl','bn','tp','tb','hn') else k),b+t,l*(.96 if k in('vn','va','vc','cb') else .9),m+o,.55*v+.1,g)
            M.append((b+t,l,m,.5+.45*v))
    # 第一變奏：低音獨奏（前面一小節只有呼吸）
    s.n('A','cb',0,3.8,38,.18,.8); s.n('A','vcT',0,3.8,50,.12,.7); b=4
    for TT in(T1,T2): tune(b,TT,.35,[('A','vcP',-12,.75),('B','vc',-12,.9),('B','cb',-24,.7),('C','bn',-12,.7)]); b+=16
    s.n('A','cb',4,3.8,38,.14,.7)
    # 第二變奏：木管加入，低音管對位
    for TT,H in((T3,H3),(T4,H2)): tune(b,TT,.5,[('A','cl',0,.5),('B','va',0,.9),('B','vc',-12,.7),('C','ob',0,.7),('C','fl',12,.6)]); har('A',b,H,.6,'pizz'); har('B',b,H,.4,'pad'); har('C',b,H,.4,'horn'); b+=16
    # 第三變奏：弦樂四部、跑動
    for TT,H in((T1,H1),(T2,H2),(T3,H3),(T4,H2)): tune(b,TT,.65,[('A','cl',0,.5),('B','vn',12,1.),('B','va',0,.6),('C','fl',12,.7),('C','ob',12,.6),('C','cl',0,.6)]); har('A',b,H,.8,'pizz'); har('B',b,H,.7,'pad'); har('B',b,H,.6,'run'); har('C',b,H,.7,'horn'); [s.timp('C',b+q,50 if q%8<4 else 45,.4,.4) for q in range(0,16,4)]; b+=16
    # 第四變奏：土耳其進行曲風：大鼓、鈸、三角鐵、放屁低音管
    for TT,H in((T1,H1),(T2,H2),(T3,H3),(T4,H2)):
        tune(b,TT,.6,[('A','clS' if 0 else 'cl',0,.45),('B','vnP',12,1.),('B','cl',0,.7),('C','pc',24,.4),('C','ob',12,.7),('C','tp',0,.5)]); har('A',b,H,.9,'march'); har('C',b,H,.8,'march'); har('B',b,H,.6,'pad')
        for q in range(16): s.hit('A','wood',b+q+.5,.3,.22,pan=.3); s.hit('C','bd',b+q,.5 if q%2==0 else .25,.4); s.hit('C','cym',b+q,.34 if q%2==0 else .2,.18,cut=.5); [s.hit('C','tri',b+q+o,.3,.14) for o in(0,.5)]; s.hit('B','sn',b+q+.5,.22,.25)
        b+=16
    # 漸強
    for i in range(16):
        v=.3+.045*i; r=45; s.n('A','cbP',b+i,.8,33,.3+.03*i); s.n('A','vcP',b+i,.8,45,.3+.03*i); [s.n('B','vnT',b+i,1.,m,v,.8) for m in(69+i%4+(i//4)*3,)]; [s.n('B','vaT',b+i,1.,m,v,.8) for m in(57,64)]; [s.n('C','hn',b+i,1.,m,v,.7) for m in(57,61)]
        if i%2==0: s.timp('C',b+i,45,v,.4)
    for i,(t,m) in enumerate(((0,69),(2,71),(4,73),(6,74),(8,76),(10,78),(12,79),(14,76))): M.append((b+t,1.,m-(0 if m<74 else 12),.6+.04*i)); s.n('B','vn',b+t,1.9,m,.4+.05*i); s.n('C','ob',b+t,1.9,m,.4+.05*i,.7)
    s.roll('B',b+8,7.8,45,.3,1.,.6); s.hit('B','roll',b+12.3,1.,.5); b+=16
    # 第五變奏：全員
    for k,(TT,H) in enumerate(((T1,H1),(T2,H2),(T3,H3),(T4,H2))):
        tune(b,TT,1.,[('A','cl',0,.55),('B','vn',12,1.),('B','vn',0,.8),('B','va',0,.8),('C','tp',0,.75),('C','fl',24,.6),('C','ob',12,.7),('C','tb',-12,.6),('C','hn',0,.6)]); har('A',b,H,1.,'pizz'); har('B',b,H,1.,'pad'); har('B',b,H,.9,'run'); har('C',b,H,.9,'brass')
        for q in range(0,16,2): s.timp('C',b+q,50 if q%8<4 else 45,.75,.6); s.timp('C',b+q+1.5,45,.5,.5)
        s.hit('C','cym',b,.8,.3); s.hit('C','cym',b+8,.6,.25); b+=16
    # 尾奏：極快
    CO=[(0,1,Fs),(1,1,Fs),(2,1,G),(3,1,A),(4,1,A),(5,1,G),(6,1,Fs),(7,1,E),(8,1,D_),(9,1,E),(10,1,Fs),(11,1,G),(12,1,A),(13,1,A),(14,1,A),(15,1,A)]
    tune(b,CO,1.,[('A','clS' if 0 else 'cl',0,.5),('B','vn',12,1.),('C','tp',0,.8),('C','fl',24,.6),('C','tb',-12,.6)]); HH=[(50,(62,66,69)),(50,(62,67,69)),(45,(61,64,69)),(50,(62,66,69)),(47,(62,66,71)),(43,(62,67,71)),(45,(61,64,69)),(45,(61,64,69))]
    har('A',b,HH,1.,'pizz'); har('B',b,HH,1.,'pad'); har('B',b,HH,1.,'run'); har('C',b,HH,1.,'brass'); [s.timp('C',b+q,50 if q%4<2 else 45,.8,.55) for q in range(16)]; b+=16
    for i in range(12): m=(74,69,66,69)[i%4] if i<8 else 74; M.append((b+i,1.,m-12 if m>71 else m,1.)); s.n('B','vnS',b+i,.6,m+12 if m<74 else m,.95); s.n('B','vnS',b+i+.5,.4,m if m>=55 else m+12,.7); s.n('C','tpS',b+i,.5,m,.9,.8); s.n('C','flS',b+i,.5,m+12,.9,.7); s.n('A','cbP',b+i,.8,38 if i%2==0 else 45-12,.8); s.n('A','vcP',b+i,.8,50 if i%2==0 else 45,.8); s.n('C','tbS',b+i,.5,50 if i%2==0 else 45,.9,.8); s.timp('C',b+i,50 if i%2==0 else 45,.85,.6); s.hit('C','cym',b+i,.4,.2,cut=.4) if i%4==0 else None
    b+=12
    s.roll('B',b,7.8,50,.5,1.,.7); s.roll('C',b,7.8,45,.4,1.,.5)
    def full(b,d,v=1.): [s.n(st,k,b,d,m,v,g) for st,k,m,g in(('A','cbP',38,1.),('A','vcP',50,1.),('B','cb',38,1.),('B','vc',50,1.),('B','vc',57,.8),('B','va',62,1.),('B','va',66,1.),('B','vn',74,1.),('B','vn',78,1.),('B','vn',86,.9),('C','tp',74,.9),('C','tp',78,.9),('C','tp',69,.8),('C','tb',50,.9),('C','tb',57,.9),('C','tb',62,.8),('C','hn',62,.9),('C','hn',66,.9),('C','tu',38,1.),('C','fl',86,.8),('C','fl',90,.7),('C','ob',81,.8),('C','pc',98,.4))]; s.hit('C','cym',b,1.,.45); s.hit('C','bd',b,1.,.6); s.timp('C',b,50,1.,.8)
    for t,d in((0,1.6),(2,1.6),(4,.8),(5,.8),(6,.8),(7,.8)): full(b+t,d*.9,.95); M.append((b+t,d,62,1.))
    full(b+8,5.5); M.append((b+8,5.,62,1.)); s.roll('C',b+8,5.,50,.9,.6,.6); SEC[-1]=('coda',276,b+14-276); s.len=float(s.T(b+14)); s.beats=b+14; s.mel=sorted(M); print('end',b); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=SEC),open(OUT+'s5_mel.json','w')); print(len(s.mel))
