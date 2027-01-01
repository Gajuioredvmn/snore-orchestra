# 雙人譜：從淺眠譜分給左右兩邊、補平衡、加「一起點」的大羊、換邊。輸出進 ch.json 的 D（熟睡）X（淺眠）與 o（誰管哪張床）
import numpy as np
def clock(L):
    g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); t=np.concatenate([[0],np.cumsum(60/q[:-1]/48)]); return lambda b: float(np.interp(b,g,t))
def obj(a): return dict(b=a[0],ty=a[1],l=a[2],d=a[3],m=a[4],v=a[5],k=a[6],g=a[7],h=a[8])
def arr(x): 
    r=[round(x['b'],3),x['ty'],x['l'],round(x['d'],3),x['m'],x['v'],x['k'],x['g'],x['h']]
    if x['ty']=='co': r.append(x['s'])
    return r
# 每首歌：一句幾拍、大羊想放在哪些拍附近、換邊的拍、哪些段落不能動
CF={'1':dict(ph=8,co=[15.5,31,47,63,79,95,111,127,143,159,175,190],sw=[96,160]),
    '2':dict(ph=8,co=[15,35,52,71,83,107,115,135,151],sw=[74,134]),
    '3':dict(ph=8,co=[12,28,44,60,76,92,108,124,140,152,168,184,196],sw=[84,148]),
    '4':dict(ph=16,co=[4,18,44,80,108,144,204,220,254,300,336,348],sw=[]),  # 客廳兩人固定左右，換邊原先會刪掉兩段主題
    '5':dict(ph=16,co=[34,50,66,98,130,146,162,178,194,242,258,274,302],sw=[132,196]),
    '6':dict(ph=8,co=[7,14,22,30,39.5,48,60,80,88,96,103.5],sw=[40,72]),
    '7':dict(ph=8,co=[6,16,23,31,38,53,69,78,87,102,113,123,137,145,153,160,177,186,193],sw=[72,130]),
    '8':dict(ph=8,co=[32,54,70,80,88,96,108,124,132,140,172,180,188,196,204,218,248,252,258],sw=[56,142])}
LOCK={}  # 巡迴關：大羊不能放的時段（秒）
SPEC=('sw','rub','ges','mash')
def make(s,hard,C,M):
    cf=CF[s]; T=clock(M[s]); N=[obj(a) for a in C[s]['H']]; n3=s=='1'
    for x in N: x['t']=T(x['b']); x['e']=T(x['b']+x['d'])
    # 山大王：旋律一句一句輪給孟華（左）方琵（右）；鼓也分一點
    if s=='3':
        for x in N:
            if x['ty']=='tap' and x['l'] in(1,2): x['l']=1 if int((x['b']-4)//8)%2==0 else 2
        for r in [y for y in N if y['ty']=='rub']: N=[y for y in N if y is r or not(y['l']==3 and y['ty']=='tap')]
    if s=='7': # 情侶那一對：兩個人各按一個
        for x in N:
            if x['ty']=='hold' and 84<=x['b']<114: x['l']-=1
            if x['l']<4 and (4<=x['b']<8 or 12<=x['b']<16 or (99<=x['b']<114 and x['ty']=='tap')): x['l']=3-x['l'] # 長笛那一句給右邊
    # 中間那床歸誰：讓兩邊累計差不多
    own=[[0,2,0]]
    if n3:
        c=[0,0]; own=[]; bl=24 if hard else 32; B=M[s]['beats']; last=None
        for b0 in range(0,int(B),bl):
            w=[sum((1.6 if x['ty']=='hold' else 1) for x in N if x['l']==l and b0<=x['b']<b0+bl) for l in(0,1,2)]
            a=(abs(c[0]+w[0]+w[1]-c[1]-w[2])); z=abs(c[0]+w[0]-c[1]-w[1]-w[2]); d=2 if a<=z else 1
            if last is not None and d==last and sum(1 for q in own[-1:] if b0-q[0]>=64): d=3-d
            if d==2: c[0]+=w[0]+w[1]; c[1]+=w[2]
            else: c[0]+=w[0]; c[1]+=w[1]+w[2]
            if d!=last: own.append([b0,d,0]); last=d
    if hard:
        o=[]; cur=0; ev=sorted([(q[0],'d',q[1]) for q in own]+[(b,'s',0) for b in cf['sw']]); d=own[0][1]
        for b,k,v in ev:
            if k=='d': d=v
            else: cur^=1
            o=[q for q in o if q[0]!=b]+[[b,d,cur]]
        own=o
    def st(b):
        r=own[0]
        for q in own:
            if q[0]<=b+1e-6: r=q
        return r
    side=lambda x: None if x['l']==9 else ((0 if x['l']<st(x['b'])[1] else 1)^st(x['b'])[2])
    # 換邊、換床前後留空檔
    brk=[(T(b)-1.5,T(b)+1.7) for b in (cf['sw'] if hard else [])]+[(T(q[0])-.45,T(q[0])+.45) for q in own[1:] if n3]
    lock=[(x['t']-.35,x['e']+.35) for x in N if x['ty'] in SPEC]
    if s=='3': lock+=[(T(q+.30)-.25,T(q+1.72)+.25) for q in(150,154,166,170,182,186)]
    lock+=LOCK.get(s,[])
    for i,(a,z) in enumerate(brk):
        full=(z-a)>2
        N=[x for x in N if not((full or x['l']==1) and x['ty'] in('tap','hold') and a<x['t']<z)]
    # 熟睡：每一邊的間隔拉開
    G=.23 if hard else .44; keep=[]; la=[-9,-9]
    pr=lambda x:(x['ty'] in SPEC)*9+(x['ty']=='fl')*6+(x['ty']=='hold')*4+x['v']+(abs(x['b']%1)<.01)*.8+(abs(x['b']%2)<.01)*.4+x['h']*.5
    for sd in(0,1):
        A=sorted([x for x in N if side(x)==sd],key=lambda x:x['t']); R=[]
        for x in A:
            while R and x['ty'] not in('sw',) and R[-1]['ty'] not in('sw',) and x['t']-R[-1]['e']<G-(1e-3) and not(hard and abs(x['t']-R[-1]['t'])<.02):
                if pr(x)>pr(R[-1]): R.pop()
                else: x=None; break
            if x: R.append(x)
        keep+=R
    N=sorted(keep+[x for x in N if x['l']==9],key=lambda x:(x['b'],x['l']))
    # 一起點的大羊
    co=[]; mel=M[s]['mel']; gp=.30 if hard else .42
    for b in cf['co']:
        best=None
        for q in mel:
            if s=='4' and q[0]!=b: continue  # 保留合奏位置
            if abs(q[0]-b)>3.2*(2 if s in'45' else 1): continue
            t=T(q[0])
            if any(a<t<z for a,z in lock) or any(a-.1<t<z+.1 for a,z in brk): continue
            if any(abs(t-c['t'])<3.5 for c in co): continue
            if any(x['ty']=='hold' and x['t']-.1<t+gp and x['e']+.1>t-gp for x in N): continue
            sc=q[3]+(abs(q[0]%(4 if s in'45' else 2))<.01)*.8+(abs(q[0]%1)<.01)*.5+min(1.5,q[1])*.4-abs(q[0]-b)*.14
            if best is None or sc>best[0]: best=(sc,q,t)
        if not best: continue
        _,q,t=best; N=[x for x in N if not(x['ty'] in('tap','fl') and abs(x['t']-t)<gp)]
        co.append(dict(b=q[0],ty='co',l=9,d=0,m=q[2],v=max(.75,q[3]),k=0,g=0,h=1,t=t,e=t,s=q[2]))
    N=sorted(N+co,key=lambda x:(x['b'],x['l'])); L=T(M[s]['beats']); w=dict(tap=1,hold=2,sw=.6,rub=2,co=1,ges=.5,fl=1.2,mash=2); W=[0,0]; R=[[],[]]
    for x in N:
        sd=side(x)
        for q in((0,1) if sd is None else (sd,)): W[q]+=w[x['ty']]; R[q].append(x['t'])
    pk=[max(sum(1 for y in r if a<=y<a+4) for a in r)/4 for r in R]; mg=[min([b-a for a,b in zip(r,r[1:]) if b-a>.02 ]) for r in R]
    print(s,'淺眠' if hard else '熟睡','音符',len(N),'大羊',len(co),[round(c['b'],1) for c in co],'左右權重',[round(q) for q in W],'每秒',[round(len(r)/L,2) for r in R],'最密',pk,'最短',[round(q,2) for q in mg],'分界',own)
    return [arr(x) for x in N],own
def add_duets(C,M):
    for s in C:
        if s in CF:
            C[s]['D'],a=make(s,False,C,M)
            C[s]['X'],b=make(s,True,C,M)
            C[s]['o']={'D':a,'X':b}

if __name__=='__main__':
    # 雙人譜須從未加伴奏的旋律生成，避免把單人的低音羊當作主旋律。
    if __package__:
        from .charts import generate
    else:
        from charts import generate
    generate()
