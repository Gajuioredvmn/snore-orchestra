"""莫眠找了三年的那一聲：很低、很長、尾巴一個小哨音。"""
import sys; from pathlib import Path; import numpy as np
S=Path(__file__).resolve().parents[1]; sys.path.insert(0,str(S/'music'))
import snore_voices as v
from breaths import SR, A, encode, bp, norm
low=v.bass(38,2.5,'deep')+.55*v.sing('deep',50,2.5,777,2.2,1.2); n=len(low); t=np.arange(n)/SR
y=low*np.minimum(1,.25+t/1.1)
m=int(.62*SR); u=np.arange(m)/SR; f=1175*2**((2.5*np.sin(np.pi*u/.62)+5*(u/.62)**2)/12)
w=(np.sin(2*np.pi*np.cumsum(f)/SR)*.85+.35*norm(bp(np.random.default_rng(3).normal(size=m),1200,2600)))*np.sin(np.pi*(u/.62)**.7)**1.2*.085
a=int(2.28*SR); o=np.zeros(a+m+int(.5*SR)); o[:n]+=y; o[a:a+m]+=w
for d,g in((.061,.22),(.113,.16),(.187,.11),(.29,.07)): k=int(d*SR); o[k:]+=g*o[:-k]
o=np.tanh(o*2.2)/2.2*1.5; encode(A/'that.mp3',np.r_[np.zeros(round(.1*SR)),o],112); print(len(o)/SR,np.abs(o).max())
