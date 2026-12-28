"""python make_foot.py /workspace/snore-orchestra/a
Build two short percussive samples using only the project's existing foot0/foot1.
Needs ffmpeg, numpy, scipy. Output files in the working directory.
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io.wavfile import write

S = 44100
def samples(s):
    return round(s*S)

def load(folder):
    fx = json.loads((folder/'sfx.json').read_text(encoding='utf-8'))
    x = np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(folder/'sfx.mp3'),
                                '-ar',str(S),'-ac','1','-f','f32le','-']),'<f4')
    delay = np.argmax(abs(x[:samples(.090)]))-samples(.050)
    out = []
    for name in ['foot0','foot1']:
        t,d = fx[name]
        i = samples(t)+delay
        out.append(x[i:i+samples(d)])
    return out

def band(x,a,b):
    return signal.sosfilt(signal.butter(2,(a,b),btype='bandpass',fs=S,output='sos'),x)

def norm(x):
    return x / np.mean(x[:samples(.03)]**2)**.5

def render(heel,slap,big):
    n=samples(.12 if big else .1)
    t=np.arange(n)/S
    def stretch(x,speed=1,delay=0):
        return np.interp((t-delay)*speed*S,np.arange(len(x)),x,left=0,right=0)
    # Slowing the original padded contact gives weight. Keep some upper bass
    # on small speakers and leave the middle of the voice band to the snore.
    floor=norm(band(stretch(heel,.41 if big else .49),100,315))
    sole=norm(band(stretch(slap,.56 if big else .66,.003),175,490))
    body=norm(.78*floor+.58*sole)
    body*=np.interp(t,[0,.007,.018,.044,t[-1]],[0,1,1,.70,0])
    # A brief dry slap outlines the beat. Accent has a second, softer contact.
    contact=norm(band(stretch(slap,1.08 if big else 1.19),2050,5900))
    edge=norm(band(stretch(heel,1.48,.011 if big else .004),1550,4500))
    tap=norm(contact+edge*(.72 if big else .35))
    tap*=np.interp(t,[0,.00065,.010,.021,.044],[0,1,1,.43,0])
    hit=body+tap*(.50 if big else .42)
    # Compress peaks before scaling. No new oscillator or noise source.
    y=.85*np.tanh(.76*hit)
    y=signal.sosfilt(signal.butter(2,85,btype='highpass',fs=S,output='sos'),y)
    y*=np.clip((t[-1]-t)/.011,0,1)
    return (.86 if big else .60)*y/np.max(abs(y))

def save(file,y):
    write(file,S,np.rint(y*32767).astype('<i2'))

if __name__=='__main__':
    heel,slap=load(Path(sys.argv[1]))
    a,b=[render(heel,slap,i) for i in (0,1)]
    save('family-soft.wav',a)
    save('family-accent.wav',b)
    sprite=np.zeros(samples(.39))
    sprite[samples(.05)]=.99
    sprite[samples(.1):samples(.2)]=a
    sprite[samples(.24):samples(.36)]=b
    save('family.wav',sprite)
