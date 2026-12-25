# 第三樂章：葛利格〈山大王的宮殿〉（節錄、重編）
import json; from arr import *
B=47 # B2
A1=[(0,.5,0),(.5,.5,2),(1,.5,3),(1.5,.5,5),(2,.5,7),(2.5,.5,3),(3,1,7)]; A2=[(0,.5,6),(.5,.5,2),(1,1,6),(2,.5,5),(2.5,.5,1),(3,1,5)]; A3=[(0,.5,0),(.5,.5,2),(1,.5,3),(1.5,.5,5),(2,.5,7),(2.5,.5,3),(3,.5,7),(3.5,.5,12)]; A4=[(0,.5,10),(.5,.5,7),(1,.5,3),(1.5,.5,7),(2,2,10)]
Q1=[(0,.5,7),(.5,.5,9),(1,.5,11),(1.5,.5,12),(2,.5,14),(2.5,.5,11),(3,1,14)]; Q2=[(0,.5,15),(.5,.5,11),(1,1,15),(2,.5,14),(2.5,.5,11),(3,1,14)]; Q4=[(0,.5,15),(.5,.5,11),(1,1,15),(2,2,14)]
PA=[A1,A2,A3,A4]; PB=[Q1,Q2,Q1,Q4]
CA=[((47,54),(62,66,71)),((47,54),(62,65,68)),((47,54),(62,66,71)),((50,45),(62,66,69))]; CA2=[(62,66,71),(60,64,67),(62,66,71),(62,66,69)]
CB=[((42,49),(58,61,66)),((50,42),(58,62,66)),((42,49),(58,61,66)),((50,42),(58,61,66))]; CB2=[(58,61,66)]*4
SEC=[('intro',0,4),('v1',4,48),('v2',52,32),('v3',84,64),('coda',148,52)]
def build():
    s=Song('s3',200,[(0,92),(4,96),(52,110),(84,130),(116,146),(146,166),(148,172),(196,176),(200,150),(216,150)]); M=[]
    for k,m in(('cl',54),('cl',66),('hn',54)): s.n('A' if k=='cl' else 'C',k,0,3.7,m,.34,.8)
    s.hit('A','sus',0,.3,.3)
    def bar(b,ph,bs,ch,v,lv,oc,B_=None):
        # lv 1~5 編制
        for t,d,p in ph:
            m=B+p+oc; M.append((b+t,d,m,.4+.12*lv)); s.n('A','vcP' if m<62 else 'vaP',b+t,min(d,.6),m,.3+.08*lv,.9); s.n('A','bnS' if m<70 else 'clS',b+t,d*.7,m,.26+.05*lv,.7)
            s.n('B','vcS' if m<60 else 'vaS',b+t,d*.7,m,.35+.1*lv); s.n('B','vnS',b+t,d*.7,m+12 if m+12>=55 else m+24,.25+.11*lv,.85)
            if lv>=3: s.n('C','clS',b+t,d*.7,m+12 if m<66 else m,.4+.1*lv,.7); s.n('C','obS',b+t,d*.7,m+12 if m+12>=58 else m+24,.4+.1*lv,.7)
            if lv>=4: s.n('C','flS',b+t,d*.6,m+24 if m+24>=69 else m+36,.5+.08*lv,.7); s.n('C','vnS',b+t,d*.7,min(m+24,96),.6,.6)
        for i in range(4):
            r=bs[(i//2)%2]; 
            if i%2==0: s.n('A','cbP',b+i,.8,r-12 if r-12>=28 else r,.4+.09*lv); s.n('A','vcP',b+i,.8,r-12 if r>47 else r,.3+.07*lv,.8); s.n('B','cbS',b+i,.5,r-12 if r-12>=28 else r,.4+.1*lv)
            else:
                c=ch if i<2 else B_; [s.n('A','vaP',b+i,.4,m,.2+.06*lv,.8) for m in c]; [s.n('B','vaS' if m<66 else 'vnS',b+i,.35,m,.28+.09*lv,.8) for m in c]
                if lv>=3: [s.n('C','hnS',b+i,.4,m-(12 if m>66 else 0),.3+.1*lv,.75) for m in c[:3]]; s.hit('C','sn',b+i,.2+.1*lv,.32)
                if lv>=4: [s.n('C','tpS',b+i,.35,m,.35+.1*lv,.55) for m in c]; [s.n('C','tbS',b+i,.35,m-12,.4+.1*lv,.55) for m in c[:2]]
            if lv>=3 and i%2==0: s.timp('C',b+i,47 if r%12==11 else (42 if r%12==6 else 50),.25+.12*lv,.5)
            if lv>=4: s.hit('C','bd',b+i,.35+.1*lv,.35)
            if lv>=2: s.hit('A','wood',b+i,.2+.05*lv,.22,pan=.3)
        if lv>=4:
            for i in range(8): [s.n('C','vnT',b+i/2,.5,m,.35,.35) for m in(78,)] if 0 else None
        if lv>=5: s.hit('C','cym',b,.45,.22,cut=1.2); [s.hit('C','tri',b+q/2,.4,.14) for q in range(8)]
    b=4
    plan=[(PA,CA,CA2,1,-12),(PA,CA,CA2,1,0),(PB,CB,CB2,2,-12),(PA,CA,CA2,2,0),(PB,CB,CB2,3,0),(PA,CA,CA2,3,0),(PA,CA,CA2,4,12),(PB,CB,CB2,4,0),(PA,CA,CA2,5,12)]
    for ph,C1,C2,lv,oc in plan:
        for i in range(4): bar(b,ph[i],C1[i][0],C1[i][1],1,lv,oc,C2[i]); b+=4
        if lv>=3: s.roll('C',b-1,.95,47,.3,.4+.1*lv,.35,22)
    assert b==148,b
    # 尾奏：砰！（跑）砰！停——
    dim,bm=(62,65,68,71),(62,66,71,74)
    def boom(b,c,v=1.):
        M.append((b,.8,35 if 0 else 47,1.)); [s.n('A','vcP',b,.8,m,.9) for m in(35+1-1 if 0 else 47,)]; s.n('A','cbP',b,.8,35,.95); s.n('A','bnS',b,.6,35,.9); s.n('B','vcS',b,.6,47,.95); s.n('B','cbS',b,.6,35,1.); s.n('C','tuS',b,.6,35,1.); s.n('C','tbS',b,.6,47,1.); s.timp('C',b,47,1.,.75); s.hit('C','bd',b,.95,.55)
        for i,p in enumerate((80,81,82)): s.n('C','flS',b+.25+i*.25,.2,p,.8,.9); s.n('C','clS',b+.25+i*.25,.2,p,.8,.8); s.n('B','vnS',b+.25+i*.25,.2,p,.8,.9); s.n('A','clS',b+.25+i*.25,.2,p-12,.5,.7)
        stab(b+1,c,v)
    def stab(b,c,v=1.):
        M.append((b,.8,71,1.)); [s.n('A','vaP',b,.5,m,.8) for m in c[:3]]; [s.n('B',k,b,.45,m,1.) for k,m in(('vaS',c[0]),('vaS',c[1]),('vnS',c[2]),('vnS',c[3]),('vnS',c[3]+12))]; [s.n('C',k,b,.45,m,1.,.8) for k,m in(('tpS',c[1]+0),('tpS',c[2]),('tpS',c[3]),('hnS',c[0]-0),('hnS',c[1]-12),('tbS',c[0]-12),('obS',c[3]),('flS',83),('tuS',35))]; s.timp('C',b,47,1.,.7); s.hit('C','cym',b,.9,.4,cut=1.6); s.hit('C','bd',b,.9,.5); s.hit('A','bd',b,.4,.4)
    c0=148
    boom(c0,dim); boom(c0+4,bm)
    fr=[(0,.5,0),(.5,.5,2),(1,.5,3),(1.5,.5,5),(2,.5,7),(2.5,.5,3),(3,.5,7),(3.5,.5,12)]; fr2=[(0,.5,11),(.5,.5,7),(1,.5,11),(1.5,.5,14),(2,1.6,12)]
    def frag(b,lv,oc): bar(b,fr,(43,42),(59,62,67),1,lv,oc,(59,62,66)); bar(b+4,[(t,d,p) for t,d,p in fr2],(42,47),(58,61,66),1,lv,oc,(62,66,71))
    frag(c0+8,4,12); boom(c0+16,dim); boom(c0+20,bm); frag(c0+24,5,12)
    boom(c0+32,dim); boom(c0+36,dim)
    for i in range(6): stab(c0+40+i,dim if i<4 else bm); [s.n('B','vnS',c0+40+i+.25+j*.25,.2,p,.8,.8) for j,p in enumerate((80,81,82))]; [s.n('C','flS',c0+40+i+.25+j*.25,.2,p,.8,.8) for j,p in enumerate((80,81,82))]
    s.roll('A',c0+46,1.9,47,.2,.7,.6,18); s.roll('C',c0+46,1.9,47,.4,1.,.6,18); s.hit('B','roll',c0+46-.3,.7,.25)
    boom(c0+48,bm); M.append((c0+50,1.6,35,1.)); [s.n(st,k,c0+49,2.8,m,1.,.8) for st,k,m in(('B','vc',47),('B','va',62),('B','vn',71),('C','hn',59),('C','tb',47),('C','tu',35),('A','cbP',35))]
    s.mel=sorted(M); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=SEC),open(OUT+'s3_mel.json','w')); print(len(s.mel))
