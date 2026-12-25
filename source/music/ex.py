# 樂團退場那幾秒：和原曲比、每半秒響度  ex.py 首…
import json,sys,numpy as np,soundfile as sf
from band import aw
SR=44100; w=int(.5*SR)
for n in sys.argv[1:]:
    O=sum(sf.read(f'orc/s{n}_{k}.wav',dtype='f4')[0].mean(1) for k in'ABC'); N=[sf.read(f'out/s{n}_{k}.wav',dtype='f4')[0].mean(1) for k in'ABC']; T=sum(x[:min(map(len,N))] for x in N)
    L=json.load(open(f'out/s{n}_mel.json')); g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); tt=np.concatenate([[0],np.cumsum(60/q[:-1]/48)]); X=sorted(float(np.interp(b,g,tt)) for b in set(L['x'].values()))
    a=max(0,X[0]-3); b=X[-1]+6; r=[]; f=lambda x,i: 20*np.log10(aw(x[i*w+4410:(i+1)*w+4410])); I=range(int(a*2),int(b*2)); o=[f(O,i) for i in I]; v=[f(T,i) for i in I]; c=np.mean([y-x for x,y in list(zip(o,v))[:5]])
    print(n,'退場',[round(x,1) for x in X],'比原曲dB',' '.join(f'{y-x-c:+.0f}' for x,y in zip(o,v))); print('   響度',' '.join(f'{x:.0f}' for x in v))
