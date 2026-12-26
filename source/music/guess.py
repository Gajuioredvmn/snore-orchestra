# 盲猜測驗：只聽打呼段的一小段，抽出最突出的旋律，從 48 首裡面猜是哪一首（8 首真的＋40 首把音符打亂的假歌；不管調子高低、快慢差 15% 以內）
#   guess.py 資料夾 [秒數=8]
import sys,glob,re,os,numpy as np,soundfile as sf; sys.path.insert(0,'/home/claude/snore/music'); from mel_eval import clock,track,HOP,SR; from band import tr_
H=.03
def ref(n,shuf=None):
    L,T=clock(n); M=[list(q) for q in L['mel']]
    if shuf is not None: r=np.random.default_rng(shuf); p=[q[2] for q in M]; r.shuffle(p); M=[[q[0],q[1],x,q[3]] for q,x in zip(M,p)]
    N=int(T(L['beats'])/H)+1; c=np.full(N,np.nan)
    for i,(b,d,m,v) in enumerate(M): a=int(T(b)/H); e=int((T(M[i+1][0]) if i+1<len(M) else T(b+d))/H); e=min(e,int((T(b+d)+.25)/H)); c[a:max(e,a+1)]=m+(tr_(n,b)-tr_(n,0))
    return c
C=[(n,ref(n)) for n in range(1,9)]+[(-n*100-k,ref(n,k*7+n)) for n in range(1,9) for k in range(5)]
def match(f): # f：抽出來的音高（每 30 毫秒）
    W=len(f); ok=~np.isnan(f); best=[]
    if ok.sum()<W*.25: return None
    for n,c in C:
        b=0
        for sp in(.86,.93,1.,1.07,1.15):
            L=int(W*sp); idx=(np.arange(W)*sp).astype(int); S=np.arange(0,len(c)-L,5)
            if len(S)<1: continue
            R=c[S[:,None]+idx[None]]; D=f[None]-R; g=~np.isnan(D); D0=np.where(g,D,0); med=np.nanmedian(np.where(g,D,np.nan),axis=1); q=(np.abs(D0-med[:,None])<.7)&g; s=q.sum(1)/np.maximum(ok.sum(),W*.6); b=max(b,float(np.nanmax(s)))
        best.append((b,n))
    return sorted(best,reverse=True)
if __name__=='__main__':
    D=sys.argv[1]; w=float(sys.argv[2]) if len(sys.argv)>2 else 8.; import warnings; warnings.filterwarnings('ignore'); tot=[0,0]
    for fn in sorted(glob.glob(D+'/s*_*.wav')):
        n=int(os.path.basename(fn)[1]); x=sf.read(fn,dtype='f4',always_2d=True)[0].mean(1); L,T=clock(n); t=track(x); g=lambda a: np.array([np.nanmedian(t[int((a+i*H)*SR/HOP):int((a+(i+1)*H)*SR/HOP)]) if np.isfinite(t[int((a+i*H)*SR/HOP):int((a+(i+1)*H)*SR/HOP)]).any() else np.nan for i in range(int(w/H))]); a=2.8+T(max(L['x'].values())); e=2.8+T(L['beats'])-1; o=[]
        while a+w<=e: r=match(g(a)); o.append((r[0][1] if r else 0, [q[1] for q in r].index(n)+1 if r else 99, r[0][0]-max(q[0] for q in r if q[1]!=n) if r else 0)); a+=w*.75
        hit=sum(q[0]==n for q in o); tot[0]+=hit; tot[1]+=len(o); print(os.path.basename(fn)[:-4],f'猜對 {hit}/{len(o)}',' '.join('○' if q[0]==n else f'×(第{q[1]})' for q in o),flush=True)
    print(D,f'{w:g}秒 全部 {tot[0]}/{tot[1]} = {tot[0]/tot[1]:.0%}')
