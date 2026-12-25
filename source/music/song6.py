# 安可一：柴可夫斯基《胡桃鉗》〈糖梅仙子之舞〉（依公有領域總譜，鋼片琴用合成）
import json,sys; from arr import *; import pd as P
def cel(m,v,d=.5): # 鋼片琴：絨槌敲鋼板，圓潤、上方泛音很快就散
    f=440*2**((m-69)/12); n=int(SR*(1.25 if m>84 else 1.7)); t=np.arange(n)/SR; k=(880/f)**.45; e=lambda q: np.exp(-t/q); y=np.sin(2*np.pi*f*t)*e(.42*k)*.8+np.sin(2*np.pi*f*t+.4)*e(1.1*k)*.25+.16*np.sin(2*np.pi*2.*f*t)*e(.20*k)+.13*np.sin(2*np.pi*4.03*f*t)*e(.055)+.05*np.sin(2*np.pi*6.3*f*t)*e(.025)
    r=np.random.default_rng(int(m)); y[:int(.012*SR)]+=r.normal(size=int(.012*SR))*np.linspace(1,0,int(.012*SR))**3*.05; y[:60]*=np.linspace(0,1,60); y2=np.sin(2*np.pi*f*1.0011*t+.9)*e(.5*k)*.35; g=.10*(.25+.85*v); return np.stack([y+y2,y+np.roll(y2,37)*.9],1).astype('f4')*g
def build():
    d,T=P.load('plum'); END=104.5; s=Song('s6',END+3,[(0,60),(8,62),(60,64),(64,60),(71,58),(72,62),(96,62),(102,58),(104,50),(110,50)]); M=[]; s.rmax=1.8; s.pre=.74; s.pad=[(8,40,4),(40,64,4),(72,104,4)] and [(24,64,4),(72,104,4)]
    def merged(t,a=0,b=999): # 把連結線接起來
        o=[]; L={}
        for x,l,m,v in sorted(t):
            if a<=x<b and m in L and abs(L[m][0]+L[m][1]-x)<.012: L[m][1]=x+l-L[m][0]; continue
            q=[x,l,m,v]; L[m]=q; o.append(q)
        return o
    dyn=lambda b: np.interp(b,[0,8,38,40,60,64,71.5,72,88,100,104],[.36,.40,.46,.42,.50,.55,.80,.52,.56,.62,.5])
    # 弦樂撥奏
    for ti,k,st,g in((13,'vnP','B',.8),(14,'vnP','B',.7),(15,'vaP','B',.8),(16,'vcP','A',1.),(17,'cbP','A',1.)):
        for x,l,m,v in merged(T[ti][3],40,64):
            if x>END-.4: continue
            y=dyn(x)
            if 40<=x<64 and l>=.9: # 長音改用弓拉
                kk={'vnP':'vn','vaP':'va','vcP':'vc','cbP':'cb'}[k]; s.n('C',kk,x,l*.95,m,y*.6,.7); continue
            if ti==15 and 44<=x<56 and l<.2: # 中提琴三連音呢喃
                if round((x%1)*16)%4==0 or l>.12: s.n('A','vaP',x,.2,m,y*.5,.6)
                continue
            s.n(st,k,x,min(.5,l),m if k!='cbP' or m>=28 else m+12,y*(.95 if x<72 else .62),g)
            if x>=72 and l<.2 and ti<16: s.n('C',k[:2]+'S',x,.12,m,y*.42,.45)
    # 低音單簧管（翻頁的提示，永遠聽得到）
    for ti in(5,6,7,8,9):
        for x,l,m,v in merged(T[ti][3]):
            if x>END-.4: continue
            run=l<.14 and abs((x*8)%1)<.02; low=ti in(7,) or (ti in(5,6) and 79<=x<104) or run; y=dyn(x)
            if low: s.n('A','cl',x,l*(1.1 if run else .97),m,y*(1.25 if run else .85),.9 if run else .62,hum=.002); (s.n('B','bn',x,l,m,y*.7,.5) if m>=34 and not run else None)
            elif ti in(8,9): s.n('C','bn',x,l*.95,m,y*.7,.55)
            else: s.n('C','cl',x,l*.95,m,y*.75,.55)
    for x,l,m,v in merged(T[0][3])+merged(T[1][3]): 
        if x<END-.4: s.n('A' if 71<x<72 else 'C','fl',x,l*.95,m,dyn(x)*.8,.5)
    for x,l,m,v in merged(T[3][3])+merged(T[4][3]):
        if x<END-.4: s.n('C','ob',x,l*.95,m,dyn(x)*.65,.45)
    for x,l,m,v in merged(T[10][3])+merged(T[11][3]):
        if x<END-.4: s.n('C','hn',x,l*.95,m,dyn(x)*.6,.55)
    # 鋼片琴
    c=T[12][3]; g={}
    for x,l,m,v in c:
        if x>END-.4: continue
        t=float(s.T(x)); y=float(dyn(x)); hi=l<.07; k=m-12; w=None if s.gone('cel',x) else cel(k,y*(.8 if hi else 1.)); pan=-.25+.5*((k-72)/30); (s.S['B'].add(t,w,pan,.34,1.15 if hi else 1.),s.S['A'].add(t,w[:int(.8*SR)],pan,.3,.38 if hi else .42)) if w is not None else [s.ev.append((q,'n',round(float(x),3),t,.34,int(k),y*(.8 if hi else 1.),z,'flS')) for q,z in(('B',.95),('A',.40))]; g.setdefault(round(x,4),[]).append((m,l))
        if x>=72 and not hi and m==max(q[2] for q in c if abs(q[0]-x)<.01): s.glock('C',x,m if m<=103 else m-12,.22,.16)
    # 豎琴托底、結尾
    for b,r in((40,47),(48,47),(56,47),(57.5,47),(59.5,47),(62.5,47)): s.n('C','hp',b,2,r,.35,.7); s.n('C','hp',b,2,r+12,.3,.6)
    for b in range(64,72):
        for i in range(8): s.n('C','vnT' if i==0 else 'hp',b+i/8,1. if i==0 else .3,(63 if b<68 else 71)+(0 if i==0 else (0,3,6,9,12,9,6,3)[i]),.30+.05*(b-64),.45)
    s.roll('B',68,3.7,47,.12,.5,.5)
    for st,k,m,gg in(('A','cbP',28,1.),('A','vcP',40,1.),('B','vaP',55,1.),('B','vnP',64,1.),('B','vnP',71,.9),('C','vnP',76,.9),('C','flS',88,.7),('C','clS',67,.8),('C','bnS',40,.9)): s.n(st,k,104,.5,m,.62,gg)
    [s.ev.append((q,'n',104.,float(s.T(104)),.8,m,.7,.9,'fl')) if s.gone('cel',104) else s.S[q].add(float(s.T(104)),cel(m,.7),0,.4,.9) for m in(76,79,83,88) for q in('A','B')]
    # 給打呼的人唱的旋律
    mel=[]
    for b in range(0,8): mel.append((b+.5,.45,(64,66,67,63)[b%4],.45)); mel.append((float(b),.45,52,.4))
    for x in sorted(g):
        m,l=max(g[x])
        if l<.07: continue
        if 40<=x<62 and abs((x*4)%1)<.02: m=m-12 if m>93 else m
        nx=[y for y in g if y>x+.01]; L=min([y-x for y in nx] or [1.]); mel.append((x,min(L*.95,1.),m-24 if m>84 else m-12,float(dyn(x))+.12))
    for x,m in((15.5,64),(23.5,59),(31.5,67),(33.5,66),(35.5,64),(37.5,62),(71.5,71),(79.5,64),(87.5,59),(95.5,67),(97.5,66),(99.5,64),(101.5,62)): mel=[q for q in mel if abs(q[0]-x)>.05]; mel.append((x,.5,m,.75))
    for b0 in(44,52): # 噓的段落：中提琴呢喃
        for i,m in enumerate((57,55,55,55,55,55,59,57,54,54,54,54,54,54,59)): mel.append((b0+i*.25,.24,m,.4)) if i not in(1,3,5) else None
    for i,(b,m) in enumerate(((64,63),(64.5,62),(65,63),(65.5,65),(66,66),(66.5,65),(67,66),(67.5,69),(68,71),(68.5,72),(69,71),(69.5,74),(70,75),(70.5,74),(71,75))): mel.append((float(b),.48,m,.55+.02*i))
    mel.append((104,1.,64,.8)); s.mel=sorted(set(mel)); s.beats=105; s.len=float(s.T(105)); return s
if __name__=='__main__':
    s=build(); s.render(); json.dump(dict(mel=[(round(a,4),round(b,4),int(c),round(float(d),2)) for a,b,c,d in s.mel],beats=s.beats,tempo=s.tp,x=s.X,sec=[]),open(OUT+'s6_mel.json','w')); print(len(s.mel),'秒',s.len)
