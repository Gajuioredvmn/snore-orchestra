# 第一樂章：莫札特〈小夜曲〉K.525 第一樂章（節錄）
import numpy as np,json; import lily; from arr import *
D='/home/claude/dl/mutopia/ftp/MozartWA/KV525/MozartWA-KV525/MozartWA-KV525-lys/01_allegro/'
P={k:lily.parse(D+f+'.ily') for k,f in(('v1','violin1'),('v2','violin2'),('va','viola'),('vc','cello'))}; st=[0]+P['v1'][1]
SEG=[(1,4,.9,.95),(5,10,.72,.8),(11,17,.4,.45),(93,96,.5,.8),(97,100,.92,.95),(101,104,.42,.5),(116,119,.45,.5),(120,123,.85,.7),(127,131,.55,.75),(132,136,.95,1.)] # 小節起訖、力度
B0=4 # 前奏一小節
bars=[]; b=B0
for a,z,v0,v1 in SEG:
    for k in range(a,z+1): bars.append((k,b,v0+(v1-v0)*(k-a)/max(1,z-a))); b+=4
BE=b
def build():
    s=Song('s1',BE,[(0,122),(BE-8,124),(BE-3,122),(BE,104),(BE+16,104)]); part={}
    for p,(o,_,_) in P.items():
        L=[]
        for k,nb,v in bars:
            a=st[k-1]
            for t,d,m,_ in [x for x in o if isinstance(x[2],int) and a-1e-6<=x[0]<a+4-1e-6]: L.append((nb+t-a,d,m,v))
        part[p]=L
    s.part=part
    # 前奏：燈還沒亮，撥弦數四拍
    for i,(vc,c) in enumerate(((43,(59,62)),(50,(59,67)),(43,(62,67)),(50,(60,66)))): s.n('A','cbP',i,.9,vc-12 if vc>43 else vc,.5); s.n('A','vcP',i,.9,vc,.5); [s.n('A','vaP',i+.5,.4,m,.32) for m in c]
    for b,d,m,v in part['vc']:
        s.n('A','vcP',b,min(d,1.5),m,.34+.42*v); 
        if d>=1 or (b*2)%4<.01: s.n('A','cbP',b,min(d,1.5),m-12 if m-12>=28 else m,.3+.4*v,.8)
        k='vcS' if d<=.5 else 'vc'; s.n('B',k,b,d*.96,m,.3+.55*v); s.n('B','cbS' if d<=.5 else 'cb',b,d*.96,m-12 if m>=40 else m,.3+.5*v,.8)
        if v>.6: s.n('C','bnS' if d<=.5 else 'bn',b,d*.95,m,.3+.5*v,.8)
    for p,A,S,L_ in(('va','vaP','vaS','va'),('v2','vnP','vnS','vn')):
        last={}
        for b,d,m,v in part[p]:
            if m not in last or b-last[m]>=.49: s.n('A',A,b,.5,m,.18+.3*v,.7); last[m]=b
            s.n('B',S if d<=.5 else L_,b,d*.96,m,.24+.5*v,.85)
    mel=merge_mono(part['v1']); V={round(b,3):v for b,_,_,v in part['v1']}
    for b,d,m in mel:
        v=V[round(b,3)]; s.n('A','clS' if d<=.5 else 'cl',b,d*.9,m-12 if m>79 else m,.16+.22*v,.62); s.n('B','vnS' if d<=.5 else 'vn',b,d*.97,m,.34+.5*v,.95)
        if v>.45: s.n('C','flS' if d<=.5 and m>=69 else 'fl',b,d*.95,min(m+12,98) if m<80 else m,.3+.5*v,.8); s.n('C','obS' if d<=.5 else 'ob',b,d*.95,m if m<=88 else m-12,.28+.45*v,.8)
    for b,d,m,v in part['v1']:
        if m!=max(x[2] for x in part['v1'] if abs(x[0]-b)<1e-3): s.n('B','vnS' if d<=.5 else 'vn',b,d*.96,m,.3+.4*v,.7)
    # 圓號、小號、定音鼓：由和聲推出來
    allp=[x for p in part.values() for x in p]
    for k,nb,v in bars:
        for h in(0,2):
            pcs={}
            for b,d,m,_ in allp:
                o=min(b+d,nb+h+2)-max(b,nb+h)
                if o>0: pcs[m%12]=pcs.get(m%12,0)+o
            top=sorted(pcs,key=lambda q:-pcs[q])[:3]; bs=[m for b,d,m,_ in part['vc'] if nb+h-1e-3<=b<nb+h+2]; 
            for q in top[:2]:
                m=55+((q-55)%12); 
                if pcs[q]>1.2 and v>.5: s.n('C','hn',nb+h,1.9,m,.22+.4*v,.8)
            if v>.7 and bs and bs[0]%12 in(7,2): s.timp('C',nb+h,43 if bs[0]%12==7 else 50,.3+.55*v,.55)
            if v>.8 and h==0 and k in(1,2,3,4,132,133,134,135,136,97,98,99,100): [s.n('C','tpS',b,d*.8,m if m<=81 else m-12,.45*v+.1,.6) for b,d,m in mel if nb-1e-3<=b<nb+4 and m%12 in(7,2,11)]
    e=BE-4+2; [s.n('C',k,e,1.6,m,.95,.8) for k,m in(('hn',55),('hn',59),('hn',62),('tp',67),('tp',71),('tb',43),('tb',50),('tu',31))]; s.roll('C',e,1.4,43,.4,.9,.5); s.hit('C','cym',e,.8,.35); s.timp('C',e,43,1.,.7)
    s.mel=[(b,d,m,V[round(b,3)]) for b,d,m in mel]; return s
if __name__=='__main__':
    s=build(); s.render(); import collections; print('旋律',len(s.mel),'拍',BE); json.dump(dict(mel=[(round(a,4),round(b,4),c,round(d,2)) for a,b,c,d in s.mel],beats=BE,tempo=s.tp,x=s.X,bars=[(k,b) for k,b,_ in bars]),open(OUT+'s1_mel.json','w'))
    for i in range(0,14):
        q=[x for x in s.mel if 4+i*4-1e-3<=x[0]<8+i*4-1e-3]; print(bars[i][0],' '.join(f"{'C C# D D# E F F# G G# A A# B'.split()[m%12]}{m//12-1}@{b-4-i*4:g}" for b,d,m,v in q))
