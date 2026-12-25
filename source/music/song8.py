# 安可三：貝多芬第五號交響曲〈命運〉第一樂章（公有領域；依總譜動機與第二主題重排成一分半）
import json,sys; from arr import *; import pd as P
def build():
    d,T=P.load('fate'); END=264; s=Song('s8',END+4,[(0,176),(16,180),(52,184),(106,184),(112,172),(118,174),(158,178),(174,186),(206,186),(222,176),(246,180),(258,176),(264,170),(272,170)])
    tr=lambda st,k,b,l,ms,v,g=.7: [s.n(st,k,b,l,m,v,g) for m in ms]
    mel=[]; ml=lambda b,l,m,v: mel.append((round(b,3),l,m,v))
    dyn=lambda b: float(np.interp(b,[0,16,16.1,40,41.9,42,50,52,59.9,60,74,82,106,108,110,117.9,118,142,158,172,174,206,222,238,238.1,246,246.1,264],[.95,.95,.34,.42,.46,.86,.86,.95,.95,.36,.52,.84,.90,.92,.86,.80,.46,.48,.55,.80,.86,.90,1.,1.,.40,.44,.98,1.]))
    def mot(b,a,z,l,parts,v,last=None): # 叮叮叮咚：a 三個短音，z 長音
        a=a if hasattr(a,'__len__') else (a,)*3
        for st,ks,kl,o,g in parts:
            for i in range(3): s.n(st,ks,b+.5+i*.5,.42,a[i]+o,v*(1.,.92,.96)[i],g)
            s.n(st,kl if l>.9 else ks,b+2,l,z+o,v,g)
    TUT=[('A','vnS','vn',0,1.),('A','vaS','va',0,.8),('A','vcS','vc',-12,.95),('A','cbS','cb',-24,.95),('B','vnS','vn',12,.7),('B','clS','cl',0,.7),('B','bnS','bn',-12,.7),('B','hnS','hn',-12,.6)]
    BIG=TUT+[('B','tpS','tp',0,.55),('C','flS','fl',12,.6),('C','obS','ob',0,.5),('C','tbS','tb',-12,.5)]
    def chd(b,l,bass,ms,v,big=True): # 全奏和弦
        q=l<.9; S_=lambda k: k+'S' if q else k
        for m in ms: s.n('A',S_('vn') if m>=55 else S_('va'),b,l,m,v,.6); s.n('B',S_('vn'),b,l,m+12 if m+12<=91 else m,v,.45); s.n('B',S_('hn'),b,l,m-12,v*.9,.42); (s.n('C',S_('tp'),b,l,m,v*.85,.42) if big and 54<=m<=79 else None)
        s.n('A',S_('vc'),b,l,bass+12 if bass<40 else bass,v,.9); s.n('A',S_('cb'),b,l,bass if bass>=28 else bass+12,v,1.); s.n('B',S_('bn'),b,l,bass+12 if bass<34 else bass,v,.6)
        s.timp('A' if big else 'B',b,43 if bass%12 in(7,2,11) else 48-12+12,v,.9)
        if big: s.hit('B','cym' if v>.9 else 'sus',b,.5*v,.28)
    # A 開場
    mot(0,67,63,5.4,BIG,.97); mot(8,65,62,5.4,BIG,.97); s.timp('A',2,43,.9,.8); s.timp('A',10,43,.9,.8); s.roll('B',10,4.6,43,.5,.25,.5)
    for b,a,z,l in((0,67,63,5.4),(8,65,62,5.4)): [ml(b+.5+i*.5,.42,a-12,.85) for i in range(3)]; ml(b+2,l,z-12 if z>60 else z,1.)
    # B 你一句我一句
    pz=lambda k: [('A',k+'S',k,0,1.05)]
    for b,k,a,z,l in((16,'vn',67,63,3.8),(18,'va',68,67,3.6),(20,'vn',75,72,3.4),(24,'vn',67,62,3.8),(26,'va',68,67,3.6),(28,'vn',77,74,3.2),(32,'vn',(79,79,77),75,1.8),(34,'va',(63,63,65),67,1.8),(36,'vn',(79,79,77),75,1.8),(38,'va',(63,63,65),67,1.8),(40,'vn',(79,79,77),None,0)):
        v=dyn(b)
        if z is None: [s.n('A','vnS',b+.5+i*.5,.42,a[i],v,1.05) for i in range(3)]; [s.n('B','vnS',b+.5+i*.5,.42,a[i]-12,v,.6) for i in range(3)]
        else: mot(b,a,z,l,pz(k)+([('B','clS','cl',0,.5)] if k=='va' else [('B','obS','ob',0,.45)] if b in(20,28,32,36) else []),v)
        for i in range(3): ml(b+.5+i*.5,.42,(a[i] if hasattr(a,'__len__') else a),v)
        if z: ml(b+2,min(l,1.9),z,v+.1)
    for b,l,ms,bs in((22,3.8,(60,63),48),(30,3.6,(59,62),43),(34,1.9,(60,63),48),(36,1.9,(59,62),43),(38,1.9,(60,63),48),(40,1.9,(59,62),43)): tr('B','va',b,l,ms,.34,.5); s.n('A','vc',b,l,bs,.40,.7); s.n('A','cbP',b,.5,bs-12,.45,.9)
    chd(42,.8,36,(63,67,72),.86); chd(44,.8,33,(60,63,66),.88); chd(46,4.2,31,(62,67,71,79),.94); [ml(b,l,m,.95) for b,l,m in((42,.8,60),(44,.8,66),(46,4.,67))]; s.roll('A',46,4,43,.5,.75,.55)
    # C 第二次敲門
    mot(52,68,65,5.2,BIG,.97); s.timp('A',54,43,.9,.8); [ml(52.5+i*.5,.42,56,.9) for i in range(3)]; ml(54,5.,53,1.)
    OFF=60-70; V1=[x for x in T[7][3] if 70<=x[0]<116]; HAR={60:(48,(60,63,67)),64:(43,(59,62,65,67)),68:(48,(60,63,67)),72:(48,(58,60,64,67)),74:(41,(60,65,68)),76:(48,(58,60,64,67)),78:(41,(60,65,68)),80:(43,(59,62,67)),82:(48,(60,63,67)),90:(43,(59,62,65,67)),98:(45,(60,63,66,69))}
    har=lambda b: HAR[max(k for k in HAR if k<=b+1e-6)]
    for x,l,m,v in V1:
        b=x+OFF; y=dyn(b); s.n('A','vnS' if l<.9 else 'vn',b,min(l,1.8)*.9,m,y*(1. if (b*2)%4<.01 else .86),1.); s.n('B','vnS' if l<.9 else 'vn',b,min(l,1.8)*.9,m-12 if m-12>=55 else m,y*.85,.62)
        if b>=74: s.n('B','obS' if l<.9 else 'ob',b,min(l,1.8)*.9,m if m<=86 else m-12,y*.7,.40); s.n('C','flS' if l<.9 else 'fl',b,min(l,1.8)*.9,m if m>=72 else m+12,y*.7,.45)
        ml(b,min(l,1.8)*.9,m-12 if m>79 else m,.5+.4*(y-.36))
    for i in range(23*4):
        b=60+i*.5; bs,ch=har(b); y=dyn(b); q=i%4
        if b<74 and q==0 and i%8: pass
        s.n('A','vcS',b,.4,bs,y*(.95 if q else .8),.8); s.n('A','cbS',b,.4,bs-12,y*(.85 if q else .75),.8); m=ch[(i//1)%len(ch)]; s.n('A','vaS',b,.4,m,y*.7,.6); (s.n('B','hnS',b,.4,ch[1]-0,y*.6,.40) if b>=74 and q else None)
        if b>=78 and q in(1,2,3,0): s.timp('B',b,43 if bs in(43,41) else 48,y*(.55 if q else .85),.6)
    for b in(82,90,98): chd(b,.7,har(b)[0]-12,har(b)[1][:3],dyn(b)); 
    for b in(84,86,88,92,94,96,100,102,104): bs,ch=har(b); tr('B','hnS',b,.5,(ch[0]-0,ch[1]),dyn(b)*.85,.45); tr('C','tpS',b,.4,(ch[1],ch[2]),dyn(b)*.8,.4); tr('B','bnS',b,.5,(bs,),dyn(b),.6)
    # D 法國號
    chd(106,.8,33,(60,63,66,69),.92); chd(108,.8,34,(58,62,65,70),.95); ml(106,.8,57,.95); ml(108,.8,58,1.)
    for i in range(3): tr('A','hnS',110.5+i*.5,.42,(58,46),.95,1.05); tr('B','bnS',110.5+i*.5,.42,(46,),.8,.6); ml(110.5+i*.5,.42,58,.9)
    for b,l,m in((112,1.95,63),(114,1.95,65),(116,2.2,58)): tr('A','hn',b,l,(m,m-12),.95,1.05); s.n('B','bn',b,l,m-12,.8,.6); ml(b,l,m,.95)
    # E 第二主題
    TH=(70,75,74,75,77,72,72,70); H2=((51,(58,63,67)),(46,(58,62,68)),(44,(60,65,68)),(46,(58,62,68)))
    P4=(70,72,73,72,70,72,70,68); H4=((51,(61,67,70)),(51,(61,67,70)),(51,(61,67,70)),(44,(60,63,68))); P5=(73,75,77,75,73,75,73,72); H5=((46,(61,65,70)),(41,(60,63,69)),(46,(61,65,70)),(41,(60,63,69))); P6=(75,77,78,77,75,77,78,77); H6=((39,(63,66,70)),(46,(62,68,70)),(39,(63,66,70)),(46,(62,68,70))); P7=(75,77,78,77,78,81,82,None); H7=((39,(63,66,70)),(46,(62,68,70)),(48,(63,66,69)),(46,(62,65,70)))
    for k,(b0,mm,hh) in enumerate(((118,TH,H2),(126,TH,H2),(134,TH,H2),(142,P4,H4),(150,P5,H5),(158,P6,H6),(166,P7,H7))):
        for i,m in enumerate(mm):
            if m is None: continue
            b=b0+i; y=dyn(b); l=1.9 if mm[(i+1)%8] is None else .98
            for st,kk,o,g in ((('A','vn',0,1.),('B','cl',0,.35)),(('A','cl',0,1.1),('B','vn',0,.45)),(('A','fl',0,.9),('A','vn',0,.8),('B','fl',12,.5)),(('A','vn',0,1.),('B','cl',0,.4)),(('A','vn',0,1.),('B','ob',0,.4)),(('A','vn',0,1.),('B','vn',12,.6),('B','ob',0,.4)),(('A','vn',0,1.),('B','vn',12,.7),('B','ob',0,.45),('C','fl',12,.6)))[k]: s.n(st,kk,b,l*1.03,m+o,y*(1.05 if i%2==0 else .9),g)
            ml(b,l,m,.55+.3*(y-.46))
        for j,(bs,ch) in enumerate(hh):
            b=b0+j*2; y=dyn(b); [s.n('A','va' if m<65 else 'vn',b,1.96,m-0,y*.55,.40) for m in ch]; s.n('A','cbP',b,.5,bs-12 if bs-12>=28 else bs,y*.8,.9); s.n('B','vc',b,1.95,bs,y*.6,.6)
            if k>=3: [s.n('B','vaS',b+q*.5,.36,ch[q%3],y*.6,.5) for q in range(4)]
            if k>=5: [s.n('C','hn',b,1.9,m-12,y*.7,.4) for m in ch[:2]]
        mb=b0+6; bz=(46,51) if k<3 else ((44,49),(41,46),(46,51),(46,51))[k-3] # 低音一直在敲門
        if k<6: [s.n('A','vcS',mb+.5+i*.5,.42,bz[0],.72,1.1) for i in range(3)]; [s.n('A','cbS',mb+.5+i*.5,.42,bz[0]-12,.72,1.) for i in range(3)]; s.n('A','vcS',mb+2,.6,bz[1],.8,1.1); s.n('A','cbS',mb+2,.6,bz[1]-12,.8,1.); [s.timp('B',mb+.5+i*.5,46 if k<3 else 43,.42,.6) for i in range(3)]; s.timp('A',mb+2,51 if k<3 else 46,.55,.7); [ml(mb+.5+i*.5+.001,.4,bz[0]+0,.7) for i in range(0)]
    # F 結束主題：往下跑
    RN=((82,84,82,80),(80,79,77,75),(75,74,72,74),(77,75,70,67),(74,72,68,65),(72,70,67,63),(70,81,82,81),(82,81,82,81)); HR=((39,(63,67,70)),(39,(63,67,70)),(46,(62,65,68)),(39,(63,67,70)),(46,(62,65,68)),(39,(63,67,70)),(41,(63,65,69)),(46,(62,65,70)))
    for r in(0,1):
        for j,(nn,(bs,ch)) in enumerate(zip(RN,HR)):
            b=174+r*16+j*2; y=dyn(b)*(1. if r else .92)
            for i,m in enumerate(nn): s.n('A','vnS',b+i*.5,.42,m,y*(1. if i==0 else .84),1.); s.n('B','vnS',b+i*.5,.42,m-12,y*.85,.65); s.n('B','obS',b+i*.5,.4,m if m<=86 else m-12,y*.6,.38); (s.n('C','flS',b+i*.5,.4,m+12 if m+12<=93 else m,y*.7,.5) if r else None); ml(b+i*.5,.42,m-12,.75+.1*r)
            s.n('A','vcS',b,.5,bs if bs>=36 else bs+12,y,.9); s.n('A','cbS',b,.5,bs-12 if bs-12>=28 else bs,y,1.); [s.n('A','vaS',b+q*.5,.36,ch[q%3],y*.7,.6) for q in range(4)]; tr('B','hnS',b,.5,(ch[0]-12,ch[1]-12),y*.8,.5); tr('C','tpS',b,.4,ch[1:],y*.75,.4)
            for q in(1,2,3): s.n('B','hnS',b+q*.5,.36,ch[0],y*.7,.45); s.timp('B',b+q*.5,51 if bs in(39,51) else 46,y*.5,.55)
            s.timp('A',b,51 if bs in(39,51) else 46,y*.8,.75); (s.hit('B','cym',b,.6,.28) if j%4==0 else None)
    # G 收尾
    for b,a,z in((206,70,75),(210,70,75),(214,75,75)):
        for st,ks,_,o,g in BIG: [s.n(st,ks,b+.5+i*.5,.42,a+o-(12 if a+o>93 else 0),.92,g) for i in range(3)]
        chd(b+2,.8,39,(63,67,70),.95); [ml(b+.5+i*.5,.42,a-12,.85) for i in range(3)]; ml(b+2,.8,z-12,.95); [s.timp('B',b+.5+i*.5,46,.7,.7) for i in range(3)]
    chd(218,.8,39,(63,67,70),.98); ml(218,.8,63,1.)
    # 尾奏：敲門敲到底
    mot(222,67,63,5.6,BIG,1.); mot(230,65,62,6.2,BIG,1.); [s.timp('A',b,43,1.,.9) for b in(224,232)]; s.roll('A',232,5.4,43,.5,.8,.6); s.hit('B','cym',224,.8,.4); s.hit('B','cym',232,.8,.4)
    for b,a,z,l in((222,67,63,5.4),(230,65,62,5.8)): [ml(b+.5+i*.5,.42,a-12,.9) for i in range(3)]; ml(b+2,l,z-12,1.)
    mot(238,67,63,1.9,[('A','obS','ob',0,1.),('A','vaP','vaP',0,.8)],.5); mot(241,67,63,2.2,[('A','clS','cl',0,1.),('A','vaP','vaP',0,.7),('B','flS','fl',12,.5)],.46); 
    for b in(238,241): [ml(b+.5+i*.5,.42,67,.5) for i in range(3)]; ml(b+2,1.8,63,.55)
    for i in range(6): s.n('A','cbS',243.5+i*.4,.3,(31,31,31,31,31,31)[i],.30+.10*i,.9); s.timp('B',243.5+i*.4,43,.2+.1*i,.6)
    for b,bs,ch in((246,36,(63,67,72)),(248,31,(62,67,71)),(250,36,(63,67,72)),(252,31,(62,67,71))): chd(b,.8,bs,ch,.98); ml(b,.8,ch[1]-(0 if ch[1]<70 else 12),.95)
    for st,ks,_,o,g in BIG: [s.n(st,ks,254.5+i*.5,.42,72+o-(12 if 72+o>93 else 0),1.,g) for i in range(3)]
    [s.timp('A',254.5+i*.5,48,.9,.8) for i in range(3)]; [ml(254.5+i*.5,.42,60,.95) for i in range(3)]
    for b,l in((256,.8),(258,.8),(260,3.6)): chd(b,l,36,(63,67,72,75),1.); ml(b,l,(60,63,67)[int(b-256)//2],1.)
    s.roll('A',260,3.2,48,.7,.35,.7)
    D={}
    for b,l,m,v in mel: D[round(b,3)]=(round(b,4),l,m,v)
    s.mel=[D[k] for k in sorted(D)]; s.beats=END+1; s.len=float(s.T(END+1)); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=[]),open(OUT+'s8_mel.json','w')); print(len(s.mel),'秒',s.len,[round(float(s.T(b)),1) for b in(16,52,60,106,118,174,206,222,246,260)])
