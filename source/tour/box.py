"""垃圾車喇叭放的〈給愛麗絲〉：電子音樂盒，過場用。python tour/box.py → a/box25.mp3"""
import subprocess, numpy as np, soundfile as sf, s25
SR = 44100; T = 20.; y = np.zeros(int(SR*T)); sec = .235
for b, d, p in [x for x in s25.MEL if x[0] < 27]:
    t = np.arange(int(SR*1.1))/SR; f = 440*2**((p+12-69)/12); w = sum(a*np.sin(2*np.pi*f*h*t)*np.exp(-t*k) for h, a, k in ((1,1,3.6),(2,.35,5),(3,.28,7),(5.4,.10,16)))
    i = int((b-2)*2*sec*SR)
    if 0 <= i < len(y): y[i:i+len(w)] += w[:len(y)-i]
n = int((27-2)*2*sec*SR); y = y[:n]; Y = np.fft.rfft(y); fr = np.fft.rfftfreq(len(y), 1/SR); Y *= 1/(1+(330/np.maximum(fr,1))**4)/(1+(fr/3600)**4); y = np.fft.irfft(Y, len(y)); y = np.tanh(y/np.abs(y).max()*1.8)*.5
for d, g in ((.11, .32), (.23, .20), (.37, .12)): y[int(d*SR):] += g*y[:-int(d*SR)]
y[-SR:] *= np.linspace(1, 0, SR); sf.write('/tmp/box.wav', y/np.abs(y).max()*.6, SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/box.wav','-ac','1','-b:a','64k','../a/box25.mp3'], check=True); print(len(y)/SR)
