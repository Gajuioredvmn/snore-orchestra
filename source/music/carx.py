# 找出哪一段、哪一層最像車子  carx.py 首
import os,sys; import numpy as np,soundfile as sf; from lg import sc,allp
n=sys.argv[1]; SR=44100; X={k:sf.read(f'out/s{n}_{k}.wav',dtype='f4')[0].mean(1) for k in'ABC'}; N=min(map(len,X.values())); w=6*SR
for i in range(int(float(sys.argv[2]) if len(sys.argv)>2 else 12)*SR,N-w,w):
    T=sum(v[:N] for v in X.values()); r=sc(T[i:i+w]); o=[f"呼{r['呼']:+.1f} 車{r['車']:+.1f} 樂{r['樂']:+.1f}"]
    for k in'ABC': z=X[k][i:i+w]; o.append(k+(f"車{sc(z)['車']:+.1f}" if np.abs(z).max()>.02 else ' 靜 '))
    print(f'{i/SR:4.0f}s',' '.join(o),flush=True)
