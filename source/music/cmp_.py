# 打呼版和原本管弦版比：每一段的音量、和聲相似度、明亮度
import soundfile as sf,numpy as np,sys,json
from tag import tag
def aw(x,sr):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); f2=f*f; a=(12194**2*f2**2)/((f2+20.6**2)*np.sqrt((f2+107.7**2)*(f2+737.9**2))*(f2+12194**2)+1e-9)*1.2589; return np.sqrt((np.abs(X*a)**2).sum()*2)/len(x)+1e-9
def chroma(x,sr):
    S=np.abs(np.fft.rfft(x*np.hanning(len(x)),1<<17)); f=np.fft.rfftfreq(1<<17,1/sr); m=(f>70)&(f<1800); p=12*np.log2(f[m]/440)+69; d=np.abs(p-np.round(p)); c=np.zeros(12); np.add.at(c,np.round(p).astype(int)%12,S[m]**2*np.exp(-(d/.22)**2)); on=(S[m]**2*np.exp(-(d/.22)**2)).sum()/(S[m]**2).sum(); return c/c.sum(),on
def cen(x,sr): S=np.abs(np.fft.rfft(x))**2; f=np.fft.rfftfreq(len(x),1/sr); return (S*f).sum()/S.sum()
