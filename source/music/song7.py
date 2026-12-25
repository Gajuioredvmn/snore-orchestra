# 安可二：羅西尼《威廉・泰爾》序曲：暴風雨 → 牧歌 → 騎兵隊（前兩段依公有領域總譜；終曲資料的時值壞了，照總譜旋律重寫）
import json,sys; from arr import *; import pd as P
from scipy.signal import butter,sosfilt
B3,E4,F4,G4,B4=59,64,66,68,71 # F4、G4 指升 F、升 G
def boom(sec=2.6,seed=1,lo=170): # 電影院喇叭裡的爆炸
    r=np.random.default_rng(seed); n=int(sec*SR); t=np.arange(n)/SR; x=r.normal(size=(n,2)); a=sosfilt(butter(2,lo/(SR/2),output='sos'),x,axis=0)*np.exp(-t/.62)[:,None]*9; b=sosfilt(butter(2,[260/(SR/2),1700/(SR/2)],'band',output='sos'),x,axis=0)*np.exp(-t/.16)[:,None]*1.3; f=np.cumsum(34+58*np.exp(-t/.09))/SR; k=np.sin(2*np.pi*f)*np.exp(-t/.42); c=np.zeros((n,2)); g=r.random(n)<26/SR; c[g]=r.normal(size=(int(g.sum()),2))*6; c=sosfilt(butter(2,900/(SR/2),output='sos'),c,axis=0)*np.exp(-t/.9)[:,None]*np.clip(t/.2,0,1)[:,None]
    y=a+b+k[:,None]*1.1+c*.6; y[:40]*=np.linspace(0,1,40)[:,None]; return np.tanh(y*.9).astype('f4')
def wind(sec,seed=2):
    r=np.random.default_rng(seed); n=int(sec*SR); x=r.normal(size=(n,2)); o=np.zeros((n,2)); t=np.arange(n)/SR
    for i,(a,b) in enumerate(((180,420),(420,900),(900,1700))): y=sosfilt(butter(2,[a/(SR/2),b/(SR/2)],'band',output='sos'),x,axis=0); m=.5+.5*np.sin(2*np.pi*(.11+.07*i)*t+i*1.7)*np.sin(2*np.pi*(.31+.05*i)*t+i); o+=y*(m**2)[:,None]*(1.,.8,.5)[i]
    return (o*.5).astype('f4')
def build():
    d,T=P.load('tell'); ST,PA,FA=0,84,114; TH=FA+16; END=212; s=Song('s7',END+3,[(0,112),(72,113),(76,104),(83.9,84),(84,76),(97,76),(99,77),(112,74),(113.98,72),(114,148),(130,150),(194,153),(206,150),(212,146),(222,146)]); M=[]
    G=lambda i,a,b: [(x,l,m) for x,l,m,v in T[i][3] if a<=x<b]
    SEC=[(188,212,0),(348,364,24),(364,396,40)]
    dyn=lambda b: float(np.interp(b,[0,8,16,18,24,32,39.9,40,56,71.9,72,84,99,113.9,114,130,130.1,146,146.1,162,178,194,206,212],[.30,.36,.42,.46,.42,.58,.86,.92,.94,.90,.5,.34,.42,.44,.74,.80,.50,.56,.76,.80,.86,.90,.98,1.]))
    pos=lambda x: next((o+x-a for a,b,o in SEC if a<=x<b),None)
    # ---- 暴風雨 ----
    for a,b,o in SEC:
        for ti,k,st,g,lo in((16,'vnS','B',.75,0),(17,'vaS','A',.8,0)): # 第二小提琴、中提琴的翻滾音型
            for x,l,m in G(ti,a,b):
                p=o+x-a
                if p>=60 and ti==16: continue
                if l<=.3: s.n(st,k,p,.24,m,dyn(p)*(.95 if round((x*4)%4)==0 else .72),g); (s.n('A','vcS',p,.24,m-12,dyn(p)*.7,.5) if ti==17 and m-12>=36 and round((x*4)%2)==0 else None)
                else: s.n(st,'vaT' if ti==17 else 'vnT',p,l*.97,m,dyn(p)*.7,.6)
        for ti,k in((4,'cl'),(5,'bn')):
            for x,l,m in G(ti,a,b): p=o+x-a; s.n('A' if a==188 else 'B',k,p,l*.95,m,dyn(p)*.8,.62)
        for ti,k,st in((6,'hn','B'),(8,'tp','C'),(9,'tb','B')):
            for x,l,m in G(ti,a,b): p=o+x-a; s.n(st,k if l>.6 else k+'S',p,l*.95,m if ti!=8 else m,dyn(p)*(.75 if ti==8 else .85),.62)
        for ti,k,st in((0,'pc','C'),(1,'fl','B'),(2,'ob','C')):
            for x,l,m in G(ti,a,b):
                p=o+x-a; k2=k if l>.6 else k+'S'
                if a==188: s.n('A',k2,p,l*.7,m,.62,.9); s.tri=0; continue
                s.n(st,k2,p,l*.9,m,dyn(p)*.85,.55)
        for x,l,m in G(15,a,b): p=o+x-a; s.n('B' if l>.13 else 'A','vn' if l>.4 else 'vnS',p,l*.95,m,dyn(p)*.9,.95)
        for x,l,m in G(11,a,b):
            p=o+x-a
            if l>1: s.roll('A',p,min(l,3.6),40 if m<50 else 45,.18+.3*dyn(p),.24+.38*dyn(p+3),.55)
            else: s.timp('A',p,40 if m==52 else 45,dyn(p),.8)
    for x in range(0,24): # 低音踩著拍子往前走
        if x%4==0: s.n('A','cbT' if 0 else 'cb',x,3.8,(38,38,37,37,33,33)[x//4],dyn(x)*.7,.8); s.n('A','vcT',x,3.9,(50,50,49,49,45,45)[x//4],dyn(x)*.55,.6)
        if x in(0,4,8,12,16,20): s.n('B','cbP',x,.5,(38,38,37,37,33,40)[x//4],.5,.9); s.timp('B',x,45,.34,.6)
    for i,x in enumerate((17.5,19.5,21.5)): s.n('C','flS',x+.25,.2,(77,80,73)[i],.35,.6)
    for x,m in((18,89),(20,92),(22,85)): s.glock('A',x,m if m<104 else m-12,.30,.22)
    for x in range(24,40): s.n('A','cbS' if x%2 else 'cb',x,.5 if x%2 else .9,(40,40,40,40,40,40,40,40,40,40,40,40,35,35,35,35)[x-24],dyn(x)*.8,.8); s.n('A','vcS',x+.5,.3,(52,52,52,52,52,52,52,52,47,48,49,50,51,52,54,55)[x-24],dyn(x)*.7,.7)
    s.S['B'].hit('roll',float(s.T(36.6)),.75,.5,cut=2.3)
    for x in range(40,72):
        q=(x-40)%16; m=40 if q<8 else (40,40,41,42,43,44,45,47)[q-8]; s.n('A','cbS',x,.4,m,.85,.95); s.n('A','cbS',x+.5,.4,m,.7,.8); s.n('A','vcS',x,.3,m+12,.8,.8); s.n('A','vcS',x+.5,.3,m+12,.65,.7)
        if q in(0,2,4,6,8): s.hit('A','bd',x,.8 if q else 1.,.9)
    for x in(40,56): s.hit('B','cym',x,.95,.55); s.S['A'].add(float(s.T(x)),boom(2.6,int(x)),0,.25,.62); s.hit('C','sus',x+8,.8,.5); [s.n('B','vn',x,1.95,m,.9,.6) for m in((76,79) if x==40 else (79,83))]
    for x in(49,51,53,55,65,67,69,71): s.hit('A','sn',x,.55,.35); s.timp('A',x+.25,40,.7,.7); s.hit('B','cym' if x in(55,71) else 'sus',x+.25,.6,.35)
    for i in range(12): s.n('B','tuS',48.5+i*.5,.45,(35,36,37,38,39,40,42,43,45,46,47,48)[i],.8,.8); s.n('B','tuS',64.5+i*.5,.45,(35,36,37,38,39,40,42,43,45,46,47,48)[i],.8,.8)
    s.S['C'].add(0.,wind(float(s.T(80)))*np.clip(np.minimum(np.arange(int(float(s.T(80))*SR))/SR/4,(float(s.T(80))-np.arange(int(float(s.T(80))*SR))/SR)/6),0,1)[:,None].astype('f4'),0,.2,.13)
    # ---- 雨停 ----
    s.n('A','cb',72,3.8,40,.7,.8); s.n('A','vcT',72,5.8,52,.5,.7); s.n('A','vcT',78,5.7,47,.36,.7); s.n('A','cb',76,7.5,35,.4,.7); s.roll('A',72,5,40,.42,.12,.6); s.roll('A',77,5,40,.14,.05,.5)
    for i in range(24):
        x=72+i*.25; s.n('B','vaS',x,.22,(52,54,52,54,52,54,52,49)[i%8],.55-.016*i,.6) if x<78 else None
    for x,a,b in((75.5,78,83),(77.5,83,90),(79.5,78,83),(81.5,78,83)): s.n('A','fl',x,.24,a,.40,.8); s.n('A','fl',x+.25,.24,b,.42,.8); s.n('A','fl',x+.5,1.1 if x>79 else .6,b,.44,.85); s.glock('A',x+.5,b if b<104 else b-12,.22,.16)
    # ---- 牧歌（八分音符為一拍）----
    ME=[(0,1.,67),(1,.33,67),(1.333,.33,69),(1.667,.33,62),(2,.33,67),(2.333,.33,71),(2.667,.33,62),(3,.67,67),(3.667,.33,67),(4,.33,69),(4.333,.33,62),(4.667,.33,67),(5,.33,71),(5.333,.33,62),(5.667,.67,67),(6.333,.33,67),(6.667,.33,71),(7,.33,76),(7.333,.33,74),(7.667,.33,62),(8,.33,71),(8.333,2.,69),(10.333,1.33,69),(11.667,.33,68),(12,.33,69),(12.333,1.6,74)]
    for ph,b0 in enumerate((PA,PA+15)):
        for x,l,m in ME:
            if ph==0: s.n('A','ob',b0+x,l*1.02,m,.55,.95); s.n('B','cl',b0+x,l*1.02,m,.42,.5)
            else: s.n('A','fl',b0+x,l*1.02,m+12,.58,1.05); s.n('B','ob',b0+x,l*1.02,m,.40,.5)
        for x,c in((0,(43,59,62,67)),(3,(43,59,62,67)),(6,(43,59,62,67)),(9,(38,57,60,66)),(12,(38,57,60,66))):
            s.n('A','cbP',b0+x,.8,c[0],.45,.8); s.n('A','vcP',b0+x,.8,c[0]+12 if c[0]>40 else 50,.42,.7)
            for j,m in enumerate(c[1:]): s.n('B','va' if m<62 else 'vn',b0+x,2.92,m,.34,.50); s.n('A','hp',b0+x+1+j*.333,1.4,m,.32,.7); s.n('B','hp',b0+x+2+j*.333,1.4,m+12,.28,.6)
        if ph: # 英國管在底下繞圈
            for i,m in enumerate((62,67,71,67,71,74,71,67,62)*3): s.n('C','cl',b0+i*.333,.33,m if i<27 else 66,.30,.5)
        for x in(8.333,10.333): s.n('C','vn',b0+x,2.,78 if x<9 else 81,.30,.45); s.n('C','vc',b0+x,1.9,57,.34,.5)
        for x in(0,3,5.667,8.333,12.333): s.glock('B',b0+x,86 if x>8 else 91,.20,.13)
    s.roll('A',112.2,1.75,47,.15,.6,.6)
    # ---- 騎兵隊 ----
    tr=lambda st,k,b,l,ms,v,g=.7: [s.n(st,k,b,l,m,v,g) for m in ms]
    for x in(0,2): tr('A','tp',FA+x,1.2,(71,),.85,.9); tr('B','tp',FA+x,1.2,(68,),.75,.6); [tr('A','tpS',FA+x+q,.22,(71,),.8,.95) for q in(1.5,1.75)]
    for b0 in(4,8):
        for i,m in enumerate((71,68,64,68,71,68,71,76)): tr('A','tpS',FA+b0+i*.5,.4,(m,),.88 if i%2==0 else .75,1.); tr('B','hnS',FA+b0+i*.5,.4,(m-12,),.75,.8); (tr('B','tbS',FA+b0+i*.5,.4,(m-12,m-19 if m-19>=40 else m-12),.6,.5) if b0==8 else None)
    for x in(12,14): tr('A','tp',FA+x,1.2,(71,76),.85,.8); tr('B','hn',FA+x,1.2,(64,59),.8,.7); [tr('A','tpS',FA+x+q,.22,(71,76),.8,.8) for q in(1.5,1.75) if x==12]
    for x in range(0,16):
        s.timp('A' if x>=8 else 'B',FA+x,47 if x%4 in(2,3) else 40,.62,.8); 
        if x>=8: [s.hit('B','sn',FA+x+q,.40+.03*(x-8) if q in(0,) else .28+.02*(x-8),.42) for q in(0,.5,.75)]
    s.hit('A','cym',FA,.8,.5)
    TM=[(0,.45,B3),(.5,.22,B3),(.75,.22,B3),(1,.45,B3),(1.5,.22,B3),(1.75,.22,B3),(2,.45,E4),(2.5,.45,F4),(3,.45,G4),(3.5,.22,B3),(3.75,.22,B3),(4,.45,B3),(4.5,.22,B3),(4.75,.22,B3),(5,.45,E4),(5.5,.22,G4),(5.75,.22,G4),(6,.45,F4),(6.5,.45,63),(7,.45,B3),(7.5,.22,B3),(7.75,.22,B3),(8,.45,B3),(8.5,.22,B3),(8.75,.22,B3),(9,.45,B3),(9.5,.22,B3),(9.75,.22,B3),(10,.45,E4),(10.5,.45,F4),(11,.45,G4),(11.5,.22,E4),(11.75,.22,G4),(12,.96,B4),(13,.22,B4),(13.25,.22,69),(13.5,.22,G4),(13.75,.22,F4),(14,.45,E4),(14.5,.45,G4),(15,.45,E4),(15.5,.22,B3),(15.75,.22,B3)]
    CH=dict(E=(40,(64,68,71),52),B=(35,(63,66,69),47),A=(45,(64,69,73),45)); HA=['E']*6+['B','B']+['E']*5+['B','E','E']; HB=['E']*4+['A','A','E','E','A','A','E','E','B','B','E','E']
    def oom(b0,H,lv): # 蹦恰伴奏
        for i,h in enumerate(H):
            b=b0+i; r,c,r2=CH[h]; v=(.55,.72,.80)[lv]; s.n('A','cbP' if lv==0 else 'cbS',b,.45,r,v,.95); s.n('A','vcP' if lv==0 else 'vcS',b,.45,r+12 if r+12<=57 else r,v,.8)
            for m in c: s.n('A','vaP' if lv==0 else 'vaS',b+.5,.35,m if m<72 else m-12,v*.8,.5); (s.n('B','hnS',b+.5,.3,m-12,v*.75,.42) if lv else None)
            if lv: s.n('B','bnS',b,.4,r+12,v,.6); s.timp('B',b,40 if h=='E' else 47 if h=='B' else 45,.5+.12*lv,.6); s.hit('B','bd',b,.45+.15*lv,.5); [s.hit('C' if lv==1 else 'B','sn',b+q,.36+.08*lv if q==.5 else .28+.06*lv,.32) for q in(.5,.75)]
            if lv>1 and i%4==0: s.hit('C','cym',b,.75,.32)
            s.hit('C','tri',b+.5,.4,.12) if lv else None
    for k,(b0,lv) in enumerate(((TH,0),(TH+16,1),(TH+48,2))):
        oom(b0,HA,lv)
        for x,l,m in [(-.5,.22,B3),(-.25,.22,B3)]*(1 if k!=1 else 0)+TM[:len(TM) if k==0 else -2]:
            b=b0+x; v=(.62,.80,.90)[lv]*(1. if x%1==0 else .80); s.n('A','vnS',b,l,m+12,v,1.); s.n('B','vnS' if l<.9 else 'vn',b,l,m+12,v,.8); s.n('B','vaS',b,l,m,v*.85,.6)
            if lv: s.n('B','obS' if l<.9 else 'ob',b,l,m+12,v*.7,.5); s.n('C','flS' if l<.9 else 'fl',b,l,m+24,v*.7,.55); s.n('B','clS' if l<.9 else 'cl',b,l,m,v*.7,.5)
            if lv>1: s.n('B','tpS' if l<.9 else 'tp',b,l,m+12 if m+12<=83 else m,v*.8,.62); s.n('C','pcS' if l<.9 else 'pc',b,l,m+24,v*.6,.5); s.n('C','tbS' if l<.9 else 'tb',b,l,m-12 if m-12>=40 else m,v*.7,.45)
    # 第二段：拉高、奔跑的十六分音符
    b0=TH+32; oom(b0,HB,2); R=[(-.5,.22,85),(-.25,.22,87),(0,.45,88),(.5,.22,88),(.75,.22,88),(1,.45,88),(1.5,.45,88),(2,1.4,92),(3.5,.22,90),(3.75,.22,90)]
    R+= [(4+i*.25,.22,m) for i,m in enumerate((88,88,87,87,88,88,85,85, 83,85,83,85,83,85,87,88, 81,83,81,83,81,83,85,87, 80,81,80,81,80,81,83,85, 78,80,78,80,78,81,80,78))]+[(14,.45,76),(14.5,.45,80),(15,.45,76)]
    for x,l,m in R:
        b=b0+x; v=.88*(1. if x%1==0 else .78); k='vn' if l>.9 else 'vnS'; s.n('A',k,b,l,m,v,1.); s.n('B',k,b,l,m-12,v,.75); s.n('B','fl' if l>.9 else 'flS',b,l,m,v*.8,.6); s.n('C','pc' if l>.9 else 'pcS',b,l,m,v*.6,.45); s.n('B','ob' if l>.9 else 'obS',b,l,m-12,v*.7,.45)
    # 尾奏
    C0=TH+64
    for i,(x,h) in enumerate(((0,'E'),(1,'E'),(2,'B'),(3,'B'),(4,'E'),(5,'B'))):
        r,c,_=CH[h]; b=C0+x
        for q,v in((0,.95),(.5,.72),(.75,.75)): tr('A','vnS',b+q,.24,(c[0]+12,c[2]+5 if h=='E' else c[1]+12),v,.75); tr('B','tpS',b+q,.22,c[:2] if q else (c[1],c[2]),v*.9,.55); tr('B','hnS',b+q,.22,(c[0]-12,c[2]-12),v*.9,.5); tr('A','cbS',b+q,.3,(r,),v,.9); tr('A','vcS',b+q,.3,(r+12,),v,.8); tr('C','flS',b+q,.2,(c[2]+12,),v*.8,.5); s.hit('B','sn',b+q,.5 if q==0 else .4,.4)
        s.timp('A',b,40 if h=='E' else 47,.85,.9); s.hit('B','bd',b,.8,.7); s.hit('C','cym',b,.7,.3)
    z=C0+6; tr('A','vnT',z,5.9,(71,75,78),.85,.7); tr('A','vaT',z,5.9,(59,63),.8,.6); tr('A','vcT',z,5.9,(47,),.85,.8); tr('A','cb',z,5.9,(35,),.8,.9); tr('B','tp',z,5.9,(66,69),.8,.5); tr('B','hn',z,5.9,(59,63),.8,.6); tr('B','tb',z,5.9,(47,54),.8,.6); s.roll('A',z,5.8,47,.45,1.,.8); s.hit('B','sn',z,.6,.4); [s.hit('B','sn',z+i*.25,.30+.02*i,.38) for i in range(24)]; s.S['B'].hit('roll',float(s.T(z+1.2)),.95,.6,cut=2.0)
    for i in range(24): s.n('B','vnS',z+i*.25,.22,(71,73,75,76,78,80,81,83)[i%8]+(0 if i<8 else 0 if i<16 else 12),.62+.012*i,.6); s.n('C','pcS',z+i*.25,.2,(83,85,87,88,90,92,93,95)[i%8],.5,.4)
    for x in(z,z+2.,z+4.): s.S['A'].add(float(s.T(x)),boom(2.4,int(x)),(-.4,.4,0)[int(x-z)//2],.25,.50)
    for x,l in((6,.5),(7,.5),(8,3.6)):
        b=z+x; tr('A','vnS' if l<1 else 'vn',b,l,(76,80,83,88),1.,.65); tr('A','vaS' if l<1 else 'va',b,l,(64,68),1.,.6); tr('A','vcS' if l<1 else 'vc',b,l,(52,47),1.,.8); tr('A','cbS' if l<1 else 'cb',b,l,(40,),1.,1.); tr('B','tpS' if l<1 else 'tp',b,l,(71,76,80),.95,.5); tr('B','hnS' if l<1 else 'hn',b,l,(59,64,68),.95,.5); tr('B','tbS' if l<1 else 'tb',b,l,(52,56,59),.95,.5); tr('B','tuS' if l<1 else 'tu',b,l,(40,),.95,.8); tr('C','flS' if l<1 else 'fl',b,l,(88,92),.9,.5); tr('C','pcS' if l<1 else 'pc',b,l,(88,),.7,.45); s.timp('A',b,40,1.,1.); s.hit('A','bd',b,1.,.9); s.hit('B','cym',b,1.,.6)
    s.roll('A',z+8,3.2,40,.7,.35,.7)
    # ---- 給打呼的人唱的旋律 ----
    mel=[]
    for a,b,o in SEC[:2]:
        for x,l,m in G(16,a,b):
            p=o+x-a
            if p<24 and abs((p*2)%1)<.01: mel.append((p,.45,m-12,.42 if p%1==0 else .32))
    mel+=[(18.,.9,77,.6),(20.,.9,80,.62),(22.,.9,73,.58),(8.,3.6,53,.5),(12.,3.6,53,.55)]; mel=[q for q in mel if not(24<=q[0]<40)]
    for i in range(8): mel.append((24.+i*2,.8,(52,52,52,52,52,53,54,55)[i],.5+.03*i)); mel.append((25.+i*2,.8,(69,72,76,69,76,69,78,71)[i],.55+.04*i)); mel.append((24.5+i*2,.4,(57,57,59,59,60,60,59,59)[i],.42)); mel.append((25.5+i*2,.4,(64,64,67,64,69,64,66,66)[i],.45))
    for o,t in((40,76),(56,79)):
        mel.append((float(o),1.8,t,.95)); mel+= [(o+2+i*.5,.45,t-i,.8) for i in range(12)]; mel.append((o+8.,.4,64,.9)); mel+= [(o+8.5+i*.5,.42,(47,48,49,50,51,52,54,55,57,58,59,60,59,55,54)[i],.6) for i in range(15)]
        for x,m in((9,64),(11,67),(13,76),(15,79 if o==40 else 76)): mel=[q for q in mel if abs(q[0]-(o+x))>.05]; mel.append((o+x+0.,.8,m,.95))
    for x,m,a in((76,71,66),(78,78,71),(80,71,66),(82,71,66)): mel+=[(x-.5,.45,a,.4),(float(x),1.,m,.5)]
    for ph,b0 in enumerate((PA,PA+15)): mel+= [(b0+x,l,m if ph==0 else m+(0 if m>70 else 12) if 0 else m,.55) for x,l,m in ME]
    F0=FA; mel+= [(F0+x,l,m,.85) for x,l,m in((0.,1.2,71),(1.5,.22,71),(1.75,.22,71),(2.,1.2,71),(3.5,.22,71),(3.75,.22,71),(12.,1.2,71),(13.5,.22,71),(13.75,.22,71),(14.,1.2,76))]
    for q in(4,8): mel+= [(F0+q+i*.5,.42,m,.82) for i,m in enumerate((71,68,64,68,71,68,71,76))]
    for b in(TH,TH+16,TH+48): mel+= [(b+x,l,m,.7+.1*(b>TH)) for x,l,m in TM]
    mel+= [(TH+32+x,l,m-24,.85) for x,l,m in R]; mel=[q for q in mel if not(TH+31.4<q[0]<TH+32 and q[2]==B3)]
    mel+= [(C0+i+q,.24 if q else .4,(68,71,66,69,71,69)[i],.9) for i in range(6) for q in(0.,.5,.75)]; mel+= [(z+i*.5,.45,(59,63,66,69,71,75,66,69,71,75,78,81)[i],.8) for i in range(12)]; mel+= [(z+6.,.5,64,1.),(z+7.,.5,71,1.),(z+8.,3.,76,1.)]
    D={}
    for b,l,m,v in mel: D[round(b,3)]=(round(b,4),l,m,v)
    s.mel=[D[k] for k in sorted(D)]; s.beats=END+1; s.len=float(s.T(END+1)); s.sec=dict(PA=PA,FA=FA,TH=TH,C0=C0,z=z); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=[]),open(OUT+'s7_mel.json','w')); print(len(s.mel),'秒',s.len,s.sec,{k:round(float(s.T(v)),1) for k,v in s.sec.items()})
