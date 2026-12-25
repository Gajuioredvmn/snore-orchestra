# 第四樂章：老約翰史特勞斯〈拉德茨基進行曲〉（節錄、重編）
import json; from arr import *; import pd as P
d,T=P.load('rad'); N=T[0][3]
def seg(a,z,tr=0): # 小節 a..z：旋律（最高）、低音與和弦
    mel=[];low=[]
    for b in range(a,z+1):
        o=(b-1)*4; g={}
        for t,l,p,v in N:
            if o-1e-3<=t<o+4-1e-3: g.setdefault(round((t-o)*2)/2,[]).append((p,l))
        for t in sorted(g):
            ps=sorted(g[t],reverse=True)
            if ps[0][0]>=64: mel.append(((b-a)*4+t,ps[0][1],ps[0][0]+tr))
            lo=sorted(p for p,_ in ps if p<64 and p!=(ps[0][0] if ps[0][0]>=64 else -1)); 
            if lo: low.append(((b-a)*4+t,lo))
    return mel,low
E4,Cs,D5,E5,A5,C6,B4,Gs,B5,Fs=64,73,74,76,81,85,71,80,83,78
def trio():
    a=[(-1,1,E4),(0,.5,E4),(.5,.5,Cs),(1,2,Cs),(3,1,E4),(4,.5,E4),(4.5,.5,Cs),(5,2,Cs),(7,1,D5),(8,.5,E5),(8.5,.5,A5),(9,1,C6),(10,1,C6),(11,1,C6),(12,2.8,Cs),(15,.5,B4),(15.5,.5,Cs),(16,.5,D5),(16.5,.5,Gs),(17,2,B5),(19,1,A5),(20,1,Gs),(21,1,Fs),(22,1,Fs),(23,1,Fs)]
    e1=[(24,.5,E5),(24.5,.5,A5),(25,1,C6),(26,1,C6),(27,1,C6),(28,2.8,Cs),(31,1,E4)]; e2=[(24,.5,D5),(24.5,.5,Gs),(25,2,B5),(27,1,Gs),(28,2,A5),(30,1,A5)]
    ch=[(45,(61,64,69)),(45,(61,64,69)),(45,(61,64,69)),(45,(61,64,69)),(40,(62,64,68)),(40,(62,64,68)),(45,(61,64,69)),(45,(61,64,69))]; c2=ch[:6]+[(40,(62,64,68)),(45,(61,64,69))]
    return a+e1+[(b+32,l,m) for b,l,m in a[1:]]+[(b+32,l,m) for b,l,m in e2],ch+c2
SEC=[];
def build():
    q=206; s=Song('s4',360,[(0,150),(16,q),(176,q),(180,188),(240,192),(256,q),(330,q+6),(344,q),(352,150),(380,150)]); M=[]; b=0
    def oom(st,b0,low,v,full=0,quiet=0):
        for t,ps in low:
            k=t%2
            if k==0 and len(ps)<=2 or (k==0): r=ps[0]; s.n(st,'cbP',b0+t,.8,r-12 if r-12>=28 else r,.45*v+.1); s.n(st,'vcP',b0+t,.8,r,.4*v+.1,.9); s.n('B','cbS',b0+t,.6,r-12 if r-12>=28 else r,.5*v+.1); s.n('C','tuS',b0+t,.6,r-12 if r-12>=34 else r,.45*v+.1,.7) if not quiet else None
            if k==1 or len(ps)>2: [s.n(st,'vaP',b0+t,.4,m if m>=48 else m+12,.28*v+.08,.8) for m in ps[-3:]]; [s.n('B','vaS',b0+t,.35,m if m>=48 else m+12,.35*v+.08,.85) for m in ps[-3:]]; ([s.n('C','hnS',b0+t,.35,m,.4*v+.08,.75) for m in ps[-3:]] if not quiet else None)
    def tune(b0,mel,v,quiet=0,ex=0):
        for t,l,m in mel:
            sh=l<=.5; M.append((b0+t,l,m,.5+.4*v)); s.n('A','clS' if sh else 'cl',b0+t,l*.85,m if m<=86 else m-12,.24*v+.06,.6); s.n('B','vnS' if sh else 'vn',b0+t,l*.9,m,.5*v+.1); 
            if not quiet: s.n('C','flS' if sh else 'fl',b0+t,l*.85,m,.5*v+.08,.7); s.n('C','pcS' if sh else 'pc',b0+t,l*.8,m+12,.4*v,.42); s.n('C','obS' if sh else 'ob',b0+t,l*.85,m if m<=89 else m-12,.4*v+.08,.6)
            if ex: s.n('C','tpS' if sh else 'tp',b0+t,l*.85,m if m<=83 else m-12,.45*v+.1,.6)
            if quiet: s.n('C','cl',b0+t,l*.9,m-12 if m>76 else m,.35*v+.05,.7)
    def drum(b0,n,v,fancy=0):
        for i in range(n*2):
            t=b0+i*2; s.hit('C','bd',t,.55*v,.42); s.hit('A','wood',t+1,.35*v,.25,pan=.2); s.hit('C','sn',t+1,.5*v,.34); s.hit('A','sn',t+1,.16*v,.3); s.hit('C','tri',t+1,.3*v,.13)
            if fancy: s.hit('C','sn',t+.5,.3*v,.24); s.hit('C','sn',t+1.5,.36*v,.26); s.hit('C','cym',t,.32*v,.17,cut=.8)
    def go(name,a,z,v,quiet=0,ex=0,fancy=0,pick=True):
        nonlocal b; mel,low=seg(a,z); 
        tune(b,mel,v,quiet,ex); oom('A',b,low,v,0,quiet); drum(b,z-a+1,v*(.4 if quiet else 1),fancy); SEC.append((name,b,(z-a+1)*4)); b+=(z-a+1)*4
    go('intro',1,4,.9,ex=1); s.roll('C',0,3.8,50,.5,.8,.5)
    go('A1',5,12,.6); go('A2',13,20,.8,fancy=1); go('B',21,28,.8,ex=1); go('D',29,36,.7); 
    # 鞭炮前的緊張：F# F# F#…
    x=b; go('E',37,40,.75); s.roll('B',x+8,7.8,42,.3,.95,.55); s.hit('B','roll',x+12.4,1.,.4)
    go('A3',41,48,.95,ex=1,fancy=1)
    # 中段（A 大調，很小聲）
    mel,ch=trio(); SEC.append(('trio',b,64)); tune(b,mel,.42,quiet=1)
    for i,(r,ms) in enumerate(ch):
        for h in(0,2): f=r if h==0 else (r-5 if r>=45 else r+7); s.n('A','cbP',b+i*4+h,.8,f-12 if f-12>=28 else f,.3); s.n('A','vcP',b+i*4+h,.8,f,.28,.9); [s.n('A','vaP',b+i*4+h+1,.4,m,.18,.8) for m in ms]; [s.n('B','vaS',b+i*4+h+1,.4,m,.2,.8) for m in ms]
        [s.n('B','hn',b+i*4,3.8,m-12,.2,.7) for m in ms[:2]]; [s.n('C','va',b+i*4,3.8,m,.25,.7) for m in ms]; [s.hit('C','tri',b+i*4+1+h,.25,.12) for h in(0,2)]
    for i in range(16): s.n('C','hp',b+i*4,1.,69,.3,.6); s.n('C','hp',b+i*4+1,1.,73,.3,.6); s.n('C','hp',b+i*4+2,1.,76,.3,.6)
    b+=64; x=b; go('bridge',1,4,.95,ex=1); s.roll('C',x,3.8,50,.5,.9,.5); s.roll('B',x+8,7.8,45,.3,.95,.5); s.hit('B','roll',x+12.4,1.,.4)
    go('A4',5,12,.95,ex=1,fancy=1); go('A5',13,20,1.05,ex=1,fancy=1)
    mel,low=seg(57,60); go('end',57,60,1.05,ex=1,fancy=1); e=b
    for i,(t,l) in enumerate(((0,1),(1,1),(2,3.))):
        M.append((e+t,l,62,1.)); [s.n(st,k,e+t,l*.8,m,1.,.8) for st,k,m in(('A','cbP',38),('A','vcP',50),('A','vaP',66),('A','vaP',69),('B','cbS',38),('B','vcS',50),('B','vaS',62),('B','vnS',78),('B','vnS',74),('C','tpS' if t<2 else 'tp',74),('C','tpS' if t<2 else 'tp',78),('C','tbS' if t<2 else 'tb',50),('C','tbS' if t<2 else 'tb',57),('C','hnS',62),('C','tuS' if t<2 else 'tu',38),('C','flS',86))]; s.timp('C',e+t,50,1.,.7); s.hit('C','cym',e+t,.8,.32,cut=.6 if t<2 else None); s.hit('C','bd',e+t,.9,.5)
    SEC.append(('fin',e,8)); s.beats=e+8; s.len=float(s.T(e+6)); s.mel=sorted(M); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=SEC),open(OUT+'s4_mel.json','w')); print(len(s.mel),SEC)
