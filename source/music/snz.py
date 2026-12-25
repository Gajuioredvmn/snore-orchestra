# 打呼段：像不像打呼、像不像車子（伴奏單獨、完整混音）  snz.py 首…  OLD=1 用 dist 裡的舊檔
import os,sys,subprocess; os.environ['TK']='60'; import numpy as np,soundfile as sf
P=sys.argv[1:]; W=['Snoring','Snort','Breathing','Singing','Music','Vehicle','Car','Engine','Animal']
for n in P:
    sys.argv=['full.py',n,'E']; g={'__name__':'q'}; s=open('full.py').read()
    if os.environ.get('OLD'):
        for k in 'ABC': subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'../dist/a/s{n}_{k}.mp3',f'/tmp/old_{k}.wav'])
        s=s.replace("R+f'music/out/s{n}_{k}.wav'","f'/tmp/old_{k}.wav'")
    exec(s,g); from lg import sc
    SR=44100; w=6*SR; i0=int((g['x1']+1)*SR); mus,mix=g['mus'],g['mix']; N=len(mus)
    for nm,x in(('伴奏',mus),('全部',mix)):
        R=np.array([list(sc(x[i:i+w].mean(1)).values()) for i in range(i0,N-w,w)]); print('舊' if os.environ.get('OLD') else '新',n,nm,' '.join(f'{q}{a:+.2f}({b:+.1f})' for q,a,b in zip('呼人唱弦合車樂',R.mean(0),R.max(0))),flush=True)
