# 第二樂章：宜蘭民謠〈丟丟銅仔〉（傳統曲調，編曲原創）
import numpy as np,json; from arr import *
G=67; DG={'5':-5,'6':-3,'1':0,'2':2,'3':4,'b':-10} # 以高音 1=G4
UP=[(0,1,'2'),(1,1,'3'),(2,.5,'2'),(2.5,.5,'3'),(3,.5,'2'),(3.5,.5,'1'),(4,.5,'2'),(4.5,.25,'3'),(4.75,.25,'3'),(5,.5,'2'),(5.5,.5,'1'),(6,.5,'2'),(7,.5,'1'),(7.5,.5,'6'),(8,.5,'5'),(8.5,.5,'5'),(9,.5,'6'),(9.5,.5,'1'),(10,2,'5')]
LO=[(12,1,'6'),(13,1,'b'),(14,.5,'6'),(14.5,.5,'1'),(15,.5,'1'),(15.5,.5,'6'),(16,.75,'2'),(16.75,.25,'1'),(17,.75,'2'),(17.75,.25,'1'),(18,.5,'6'),(18.5,.5,'1'),(19,.5,'1'),(19.5,.5,'6'),(20,.5,'5'),(20.5,.25,'5'),(20.75,.25,'5'),(21,.5,'5'),(21.5,.5,'5'),(22,.5,'6'),(22.5,.5,'1'),(23,.5,'6'),(23.5,.5,'5'),(24,1.5,'b'),(25.5,.5,'6'),(26,2,'5')]
# 每小節和弦（根音, 和弦音）14 小節
CH=[('D',(62,66,69)),('G',(59,62,67)),('D',(62,66,69)),('Em',(59,64,67)),('G',(59,62,67)),('D',(57,62,66)),('Am',(57,60,64)),('Em',(59,64,67)),('D',(62,66,69)),('Em',(59,64,67)),('G',(59,62,67)),('Em',(59,64,67)),('Am',(57,60,64)),('D',(57,62,66))]
RT=dict(D=38,G=43,Em=40,Am=45,C=36,A=45,E=40,Bm=47,Fm=42)
SEC=[('intro',0,8),('c1',8,28),('curve1',36,8),('c2',44,28),('gate',72,4),('tunnel',76,28),('out',104,4),('c3',108,28),('coda',136,16),('stop',152,8)]
def build():
    s=Song('s2',160,[(0,84),(8,100),(36,106),(44,110),(72,112),(76,104),(104,112),(108,124),(136,128),(148,118),(152,84),(156,60),(176,60)])
    def mel(b0,tr,part=UP+LO): return [(b0+b,d,G+DG[q]+tr) for b,d,q in part]
    M=[]
    def train(st,b0,n,v,heavy=0): # 車輪過鐵軌：咚咚 恰恰
        for b in range(n):
            for i in range(4):
                a=(.55,.2,.42,.2)[i]*v; s.hit(st,'shk',b0+b+i/4,a,.34,pan=.35,cut=.12)
            s.hit(st,'wood',b0+b,.5*v,.35,pan=-.3); s.hit(st,'wood',b0+b+.25,.3*v,.25,pan=-.3); 
            if heavy: s.hit(st,'bd',b0+b,.55*v,.42); s.hit(st,'sn',b0+b+.5,.32*v,.3)
    def bass(st,b0,tr,v,k='cbP',k2='vcP',chs=CH,sus=0):
        for i,(r,ms) in enumerate(chs):
            m=RT[r]+tr; b=b0+i*2; s.n(st,k,b,.9,m if m<=47 else m-12,.5*v+.15); s.n(st,k2,b,.9,m if m>=36 else m+12,.5*v+.12); f=m+7 if m+7<=50 else m-5; s.n(st,k,b+1,.9,f if f<=47 else f-12,.42*v+.12); s.n(st,k2,b+1,.9,f,.42*v+.1)
    def comp(st,b0,tr,v,k='vaP',chs=CH,off=(.5,1.5)):
        for i,(r,ms) in enumerate(chs):
            for o in off: [s.n(st,k,b0+i*2+o,.4,m+tr,.3*v+.08) for m in ms]
    def spic(st,b0,tr,v,chs=CH): # 弦樂十六分音符跑火車
        for i,(r,ms) in enumerate(chs):
            for q in range(8): a=.5 if q%4==0 else .28; s.n(st,'vaS',b0+i*2+q/4,.2,ms[(0,1,2,1)[q%4]]+tr,a*v); s.n(st,'vnS',b0+i*2+q/4,.2,ms[(2,1,0,1)[q%4]]+12+tr,a*v*.8)
    def pad(st,b0,tr,v,ks=('hn','va'),chs=CH):
        for i,(r,ms) in enumerate(chs): [s.n(st,k,b0+i*2,1.95,m+tr-(12 if k=='vc' else 0),.35*v+.1,.8) for k in ks for m in ms[:2 if k=='hn' else 3]]
    # 前奏：汽笛、起步
    for m in(67,70,74): s.n('A','clS' if 0 else 'cl',0,1.6,m,.42,.7); s.n('A','cl',2,2.6,m,.5,.75)
    s.n('A','fl',2,2.6,82,.35,.6); train('A',0,8,.7); bass('A',4,0,.7,chs=[CH[1],CH[5]])
    for b0,tr,v in((8,0,.8),(44,0,.95),(108,2,1.15)):
        train('A',b0,28,.75+.2*(b0>40),heavy=b0>40); bass('A',b0,tr,v); comp('A',b0,tr,v); spic('B',b0,tr,v); pad('C',b0,tr,v,('hn',)); bass('B',b0,tr,v,'cbS','vcS')
        for b,d,m in mel(b0,tr):
            M.append((b,d,m,.6*v)); s.n('A','clS' if d<=.5 else 'cl',b,d*.92,m,.24*v,.6); s.n('B','vnS' if d<=.25 else 'vn',b,d*.95,m+12,.55*v,.8); s.n('C','flS' if d<=.5 else 'fl',b,d*.9,m+12 if m+12>=69 else m+24,.5*v,.8); s.n('C','obS' if d<=.5 else 'ob',b,d*.9,m,.45*v,.7)
            if b0==108: s.n('C','tpS' if d<=.5 else 'tp',b,d*.9,m,.55,.55); s.n('C','tbS' if d<=.5 else 'tb',b,d*.9,m-12,.5,.5)
        if b0==108:
            for i in range(14): s.timp('C',b0+i*2,45 if i%2==0 else 40,.55,.45); 
            [s.hit('C','cym',b0+q,.5,.22) for q in(0,12)]; [s.hit('C','tri',b0+q+.5,.4,.2) for q in range(28)]
    # 過彎：分解和弦左右甩
    def curve(b0,tr,seq,v=.8):
        for i,(up,ms,r) in enumerate(seq):
            b=b0+i*2; s.n('A','cbP',b,.9,RT[r]+tr if RT[r]+tr<=47 else RT[r]+tr-12,.6); s.n('A','vcP',b,.9,RT[r]+tr,.6); q=ms if up else ms[::-1]
            [s.n('A','vaP',b+.5,.4,m+tr-12,.3) for m in ms[:3]]
            for j,m in enumerate(q): M.append((b+1+j/4,.25,m+tr,.7)); s.n('A','hp',b+1+j/4,.9,m+tr,.5,.8); s.n('B','vnS',b+1+j/4,.22,m+12+tr,.6*v); s.n('C','flS',b+1+j/4,.22,m+12+tr if m+12+tr>=69 else m+24+tr,.5*v)
            [s.n('B',k,b,1.9,m+tr-(12 if k=='vc' else 0),.42*v,.8) for k in('va','vc') for m in ms[:3]]
    train('A',36,8,.95,1); A7=(62,64,67,69); G6=(62,64,67,71); E7=(59,64,67,69); D9=(57,62,66,69)
    curve(36,0,[(1,G6,'G'),(0,A7,'Em'),(1,E7,'Em'),(0,D9,'D')])
    # 隧道口：汽笛＋漸強
    for m in(67,70,74): s.n('A','cl',72,2.,m,.55,.7); s.n('A','cl',74.4,1.5,m,.6,.7)
    train('A',72,4,1.,1); s.hit('B','roll',72.4,.8,.35); s.roll('B',72,3.9,45,.3,.85,.5)
    # 隧道：只剩水滴、低音、回聲
    for i,(r,ms) in enumerate(CH): b=76+i*2; s.n('A','cbP',b,1.4,RT[r] if RT[r]<=47 else RT[r]-12,.55); s.n('A','vcT',b,1.95,RT[r],.24,.9); s.n('B','vaT',b,1.95,ms[0],.25,.9); s.n('B','vaT',b,1.95,ms[1],.22,.9); s.n('C','hn',b,1.9,RT[r]+12,.25,.8)
    for b in range(28): s.hit('A','bd',76+b,.26,.4); s.hit('A','wood',76+b+.5,.22,.2,pan=.5,rv=.9); 
    r=np.random.default_rng(5)
    for b in np.arange(76,104,1.): 
        if r.random()<.62: s.glock('A',b+.5,int(r.choice([91,93,95,98,100])),.32,.42)
    for b,d,m in mel(76,0): M.append((b,d,m,.5)); s.n('A','vnP',b,.5,m+12 if m+12>=55 else m,.24,.55); s.n('B','cl',b,d*.9,m,.4,.7); s.n('C','fl',b,d*.9,m+12,.4,.6)
    # 出隧道：光
    train('A',104,4,1.05,1); s.hit('B','roll',104.6,1.,.5); s.roll('B',104,3.9,40,.3,.95,.6)
    for i in range(8): s.n('B','vnT',104+i*.5,.5,69+i,.3+.07*i,.8); s.n('B','vaT',104+i*.5,.5,57+i,.3+.07*i,.8); s.n('C','hn',104+i*.5,.5,57+i,.3+.07*i,.8)
    s.hit('A','sus',107.98,.8,.4)
    # 尾奏：下半段再一次，漸慢、煞車、放氣
    Q=[(b-12,d,q) for b,d,q in LO][:21]; chs=CH[6:12]
    train('A',136,12,1.,1); bass('A',136,2,1.1,chs=chs); comp('A',136,2,1.,chs=chs); spic('B',136,2,1.1,chs=chs); pad('C',136,2,1.1,('hn','va'),chs=chs)
    for b,d,m in [(136+b,d,G+DG[q]+2) for b,d,q in Q if b<12]:
        M.append((b,d,m,.8)); s.n('A','clS' if d<=.5 else 'cl',b,d*.9,m,.3,.6); s.n('B','vnS' if d<=.25 else 'vn',b,d*.95,m+12,.65,.85); s.n('C','flS' if d<=.5 else 'fl',b,d*.9,m+12,.6,.8); s.n('C','tpS' if d<=.5 else 'tp',b,d*.9,m,.6,.6); s.n('C','obS' if d<=.5 else 'ob',b,d*.9,m,.5,.7)
    curve(148,2,[(0,D9,'D'),(1,G6,'G')],1.)
    for b,m,d in((152,59,2),(154,66,1.6)): M.append((b,d,m,.8)); s.n('A','cl',b,d,m,.4,.7); s.n('B','vn',b,d,m+12,.6); s.n('C','fl',b,d,m+24 if m+24<98 else m+12,.5)
    [s.n('B',k,152,2,m,.5) for k,m in(('vc',47),('va',54),('va',59),('cb',35))]; [s.n('B',k,154,1.8,m,.5) for k,m in(('vc',40),('va',56),('va',62),('cb',40-12))]
    M.append((156,2.4,64,.95)); [s.n(st,k,156,2.6,m,v,.9) for st,k,m,v in(('A','cbP',33,.8),('A','vcP',45,.8),('B','vc',45,.75),('B','va',57,.7),('B','va',61,.7),('B','vn',64,.75),('B','vn',73,.7),('C','hn',57,.8),('C','hn',61,.8),('C','tp',69,.75),('C','tb',52,.8),('C','tu',33,.8),('C','fl',81,.7),('C','ob',76,.7))]; s.timp('C',156,45,.95,.7); s.hit('C','cym',156,.8,.35); s.roll('B',156,2.,45,.3,.7,.4)
    s.mel=sorted(M); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=SEC),open(OUT+'s2_mel.json','w')); print(len(s.mel))
