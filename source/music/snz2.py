# 錄音檔裡的打呼段：像不像打呼（每 6 秒一個分數取平均）、旋律聽不聽得出來   snz2.py 資料夾…
import sys,glob,re,os,numpy as np,soundfile as sf; os.chdir('/home/claude/snore/music'); from lg import sc; from mel_eval import clock,notes,score; SR=44100
for D in sys.argv[1:]:
    A=[]
    for f in sorted(glob.glob(D+'/s*_*.wav')):
        n,d,w=re.match(r's(\d)_(\w)_(.+)\.wav',os.path.basename(f)).groups(); L,T=clock(int(n)); x=sf.read(f,dtype='f4')[0].mean(1); i0=int((2.8+T(max(L['x'].values()))+1)*SR); W=6*SR; R=np.array([list(sc(x[i:i+W]).values()) for i in range(i0,len(x)-W,2*W)]); s=score(notes(int(n),x,2.8)); A.append(list(R.mean(0))+[s['同八度'],s['音名'],s['音程']]); print(os.path.basename(D),n,d,w,' '.join(f'{q}{a:+.1f}' for q,a in zip('呼人唱弦合車樂',R.mean(0))),'｜同八度',s['同八度'],'音名',s['音名'],'音程',s['音程'],flush=True)
    print(os.path.basename(D),'平均',np.round(np.mean(A,0),2))
