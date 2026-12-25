import soundfile as sf,numpy as np,cv2,sys
from scipy.signal import stft
def sg(x,sr,w=1500,h=300,fmax=6000):
    F,T,Z=stft(x,sr,nperseg=4096,noverlap=4096-512); S=20*np.log10(np.abs(Z)+1e-7); lf=np.geomspace(50,fmax,h); ix=np.searchsorted(F,lf).clip(0,len(F)-1); S=S[ix]; S=np.clip((S+85)/60,0,1); im=cv2.resize((S[::-1]*255).astype('u1'),(w,h),interpolation=cv2.INTER_AREA); return cv2.applyColorMap(im,cv2.COLORMAP_INFERNO)
n,a,b=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]); R=[]
for d in('/tmp/orc','out'):
    x=sum(sf.read(f'{d}/s{n}_{k}.wav',dtype='f4',start=int(a*44100),stop=int(b*44100))[0].mean(1) for k in'ABC'); im=sg(x,44100); cv2.putText(im,'old' if d!='out' else 'new',(8,20),0,.6,(255,255,255),1); R.append(im)
cv2.imwrite('/tmp/sg.png',np.vstack(R))
