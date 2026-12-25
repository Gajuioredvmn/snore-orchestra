import soundfile as sf,numpy as np,cv2,glob,sys
from scipy.signal import stft
fs=sorted(glob.glob('/home/claude/dl/esc/snoring/*.wav')); rows=[]
for f in fs:
    w,sr=sf.read(f); F,T,Z=stft(w,sr,nperseg=1024,noverlap=1024-220); S=20*np.log10(np.abs(Z)[:180]+1e-6); S=np.clip((S+95)/70,0,1)
    im=(S[::-1]*255).astype('u1'); im=cv2.resize(im,(1000,150),interpolation=cv2.INTER_AREA); im=cv2.applyColorMap(im,cv2.COLORMAP_INFERNO)
    e=np.array([np.abs(w[i*len(w)//1000:(i+1)*len(w)//1000]).max() for i in range(1000)]); wv=np.zeros((50,1000,3),'u1')
    for i,v in enumerate(e): cv2.line(wv,(i,49),(i,49-int(v*48)),(120,220,120),1)
    cv2.putText(im,f.split('/')[-1]+f' pk{abs(w).max():.2f}',(6,16),0,.45,(255,255,255),1,cv2.LINE_AA); rows+=[im,wv]
o=np.vstack(rows); cv2.imwrite('/tmp/sn.png',o); print(o.shape)
