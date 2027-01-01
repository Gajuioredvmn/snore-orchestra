# 聽得出旋律嗎：從錄下來的混音抽出「最突出的那條旋律」，跟樂譜比
#   mel_eval.py 錄音資料夾 [首…]     orc＝拿原本管弦樂當對照
import sys,json,os,glob,re,numpy as np,soundfile as sf
os.environ.setdefault('TF_CPP_MIN_LOG_LEVEL','3'); import essentia; essentia.log.infoActive=False; essentia.log.warningActive=False; import essentia.standard as es
from pathlib import Path
R=Path(__file__).resolve().parents[1]
A=R/'dist/a' if (R/'dist/a/tune.json').exists() else R.parent/'a'
SR=44100; HOP=128; TRON=not os.environ.get('NOTR')
# 用遊戲實際載入的譜及移調表，不必安裝整套音源產生器。
tunes={str(i):json.loads((A/f'live{i}.json').read_text()) for i in range(1,81) if (A/f"live{i}.json").exists()}
def tr_(n,b):
    return next((t for x,t in reversed(tunes[str(n)]['tr']) if x<=b+1e-6),0)
def clock(n):
    L=json.loads((A/f'm{n}.json').read_text()); g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); tt=np.concatenate([[0],np.cumsum(60/q[:-1]/48)]); return L,lambda b: float(np.interp(b,g,tt[:len(g)]))
def track(x): # 每 2.9 毫秒一個音高（半音，NaN＝沒有旋律）
    x=es.EqualLoudness()(x.astype('f4')); f,c=es.PredominantPitchMelodia(frameSize=2048,hopSize=HOP,minFrequency=90,maxFrequency=2200,voicingTolerance=.6,guessUnvoiced=False)(x); f=np.asarray(f); m=np.full(len(f),np.nan); v=f>0; m[v]=69+12*np.log2(f[v]/440); return m
def notes(n,x,T0,skip_after=None):
    L,T=clock(n); x1=max(L['x'].values(),default=0); M=[q for q in L['mel'] if q[0]>=x1]; tr=track(x); O=[]
    for i,(b,d,m,v) in enumerate(M):
        a=T0+T(b); nx=T0+T(M[i+1][0]) if i+1<len(M) else a+1; e=min(a+(T(b+d)-T(b)),nx,a+.7); s=tr[int((a+.02)*SR/HOP):int(max(e,a+.09)*SR/HOP)]; s=s[~np.isnan(s)]
        O.append((b,m+(tr_(n,b)-tr_(n,0) if TRON else 0),float(np.median(s)) if len(s)>=6 else np.nan,a,e))
    return O
def score(O,win=None):
    m=np.array([o[1] for o in O],float); p=np.array([o[2] for o in O]); ok=~np.isnan(p); d=p-m; best=max((np.mean(ok&(np.abs(d-k)<.7)),k) for k in(-24,-12,0,12,24)); ch=np.mean(ok&(np.abs((d+6)%12-6)<.7)); iv=np.diff(m); ip=np.diff(p); I=np.mean(np.abs(ip-iv)<.8); G=np.mean((np.sign(np.where(np.abs(ip)<.6,0,ip))==np.sign(iv))&~np.isnan(ip)); return dict(同八度=round(float(best[0]),2),移=int(best[1]),音名=round(float(ch),2),音程=round(float(I),2),走向=round(float(G),2),抽不到=round(float(np.mean(~ok)),2))
if __name__=='__main__':
    D=sys.argv[1]; S=[int(a) for a in sys.argv[2:]] or [int(k) for k in tunes]
    if D=='orc':
        for n in S: x=sum(sf.read(R/f'music/orc/s{n}_{k}.wav',dtype='f4')[0].mean(1) for k in'ABC'); print(n,'管弦樂',score(notes(n,x,.1)),flush=True)
    else:
        for f in sorted(glob.glob(D+'/s*_*.wav')):
            n,d,w=re.match(r's(\d+)_(\w)_(.+)\.wav',os.path.basename(f)).groups()
            if int(n) not in S: continue
            x,_=sf.read(f,dtype='f4'); r=score(notes(int(n),x.mean(1),2.8)); print(n,d,w,r,flush=True)
