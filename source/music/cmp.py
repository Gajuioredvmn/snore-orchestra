# 打呼版和原本管弦版比：每一段的音量、和聲相似度、明亮度
import soundfile as sf,numpy as np,sys,json
from tag import tag
def aw(x,sr):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); f2=f*f; a=(12194**2*f2**2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589; return np.sqrt((np.abs(X*a)**2).sum()*2)/len(x)+1e-9
def chroma(x,sr):
    S=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<17)); f=np.fft.rfftfreq(1<<17,1/sr); m=(f>70)&(f<1800); p=12*np.log2(f[m]/440)+69; d=np.abs(p-np.round(p)); c=np.zeros(12); np.add.at(c,np.round(p).astype(int)%12,S[m]**2*np.exp(-(d/.22)**2)); on=(S[m]**2*np.exp(-(d/.22)**2)).sum()/(S[m]**2).sum(); return c/c.sum(),on
def cen(x,sr): S=np.abs(np.fft.rfft(x))**2; f=np.fft.rfftfreq(len(x),1/sr); return (S*f).sum()/S.sum()
n=sys.argv[1]; w=float(sys.argv[2]) if len(sys.argv)>2 else 6; L=json.load(open(f'out/s{n}_mel.json')); 
O={k:sf.read(f'/tmp/orc/s{n}_{k}.wav',dtype='f4') for k in'ABC'}; N={k:sf.read(f'out/s{n}_{k}.wav',dtype='f4') for k in'ABC'}; sr=44100; l=min(min(len(v[0]) for v in O.values()),min(len(v[0]) for v in N.values()))
print('秒     | 舊 A    B    C   合 | 新 A    B    C   合 | 差dB(合) | 和聲相似 在音上舊/新 | 亮度舊/新')
tO=sum(v[0][:l].mean(1) for v in O.values()); tN=sum(v[0][:l].mean(1) for v in N.values()); R=[]
for i in range(0,l-int(w*sr),int(w*sr)):
    j=i+int(w*sr); a=[aw(O[k][0][i:j].mean(1),sr) for k in'ABC']+[aw(tO[i:j],sr)]; b=[aw(N[k][0][i:j].mean(1),sr) for k in'ABC']+[aw(tN[i:j],sr)]; q=[]; oo=[];nn=[]
    for u in range(i,j-int(.5*sr),int(.5*sr)):
        c,o1=chroma(tO[u:u+int(.5*sr)],sr); d,o2=chroma(tN[u:u+int(.5*sr)],sr); q.append(float((c*d).sum()/np.sqrt((c*c).sum()*(d*d).sum()))); oo.append(o1); nn.append(o2)
    print(f'{i/sr:5.0f}  | '+' '.join(f'{x*1000:4.0f}' for x in a)+' | '+' '.join(f'{x*1000:4.0f}' for x in b)+f' | {20*np.log10(b[3]/a[3]):+5.1f}    | {np.mean(q):.2f}   {np.mean(oo):.2f}/{np.mean(nn):.2f}      | {cen(tO[i:j],sr):5.0f}/{cen(tN[i:j],sr):5.0f}'); R.append(20*np.log10(b[3]/a[3]))
e=int(.8*l); print('打呼段標籤',tag(tN[int(.45*l):int(.45*l)+10*sr])[:7]); [print(' 打呼',k,tag(N[k][0][int(.45*l):int(.45*l)+10*sr].mean(1)*3)[:6]) for k in'ABC']; print('管弦段標籤',tag(tO[int(.45*l):int(.45*l)+10*sr])[:4])

def on(x): return np.mean([chroma(x[u:u+int(.5*sr)],sr)[1] for u in range(int(.45*l),int(.45*l)+20*sr,int(.5*sr))])
print('各層在音上 舊',[round(float(on(O[k][0][:l].mean(1))),2) for k in'ABC'],'新',[round(float(on(N[k][0][:l].mean(1))),2) for k in'ABC'])
