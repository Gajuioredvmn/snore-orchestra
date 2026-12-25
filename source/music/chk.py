# 不靠耳朵的檢查：每兩拍的音級能量，看落在和弦與旋律上的比例
import soundfile as sf,numpy as np,json,sys
n=sys.argv[1]; L=json.load(open(f'out/s{n}_mel.json')); g=np.arange(0,L['beats']+16,1/48); q=np.interp(g,[x for x,_ in L['tempo']],[y for _,y in L['tempo']]); tt=np.concatenate([[0],np.cumsum(60/q[:-1]/48)]); T=lambda b: float(np.interp(b,g,tt))
a,sr=sf.read(f'out/s{n}_A.wav'); b,_=sf.read(f'out/s{n}_B.wav'); x=(a+b).mean(1); N='C C# D D# E F F# G G# A A# B'.split(); st=float(sys.argv[2]) if len(sys.argv)>2 else 2
for k in np.arange(0,L['beats']-1,st):
    i,j=int((T(k)+.1)*sr),int((T(k+st)+.1)*sr); y=x[i:j]*np.hanning(j-i); S=np.abs(np.fft.rfft(y,1<<17)); f=np.fft.rfftfreq(1<<17,1/sr); m=(f>60)&(f<2200); pc=np.zeros(12); p=12*np.log2(f[m]/440)+69; np.add.at(pc,np.round(p).astype(int)%12,S[m]**2); pc=pc/pc.sum(); o=np.argsort(-pc)[:5]; ml=[N[c%12] for bb,l,c,v in L['mel'] if k-.01<=bb<k+st-.01]
    print(f'{k:5.1f}',' '.join(f'{N[u]}{pc[u]*100:.0f}' for u in o),'｜',' '.join(ml)[:60])
