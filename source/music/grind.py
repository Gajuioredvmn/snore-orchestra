"""用 Sound 產生的乾磨牙素材分切左右換向、短擦和重咬。執行 python music/grind.py 錄音.wav。"""
from pathlib import Path
import sys
from math import gcd
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly
from scipy.io import wavfile
from breaths import A, SR, encode


def build(source):
    rate, raw = wavfile.read(Path(source))
    x = raw.astype(float).reshape(len(raw), -1).mean(1)
    x /= np.max(np.abs(x))
    # 保留齒音，壓低刺耳的窄高頻。每塊留 50 ms 隔離，避免相鄰聲音互串。
    out = np.zeros(round(SR*1.8))
    for i,(start, speed) in enumerate([
        (.275,.76), (1.873,.69), (3.236,.83), (4.516,.65),
        (.425,.86), (2.046,.77), (3.419,.71), (4.635,.83)
    ]):
        k = round(start*rate)
        clip = x[k:k+round(.15*speed*rate)]
        dest = round(.15*SR)
        g = gcd(len(clip),dest)
        y = resample_poly(clip,dest//g,len(clip)//g)[:dest]
        y = sosfilt(butter(2, [140,3400], btype='bandpass',fs=SR,output='sos'),y)
        y = .31*np.tanh(.51*y/max(1e-7,np.std(y)))
        t = np.arange(dest)/SR
        y *= np.minimum(1,t/.003)*np.minimum(1,(.15-t)/.026)
        pos = round(SR*(.1+i*.2))
        out[pos:pos+len(y)] = y
    encode(A/'grit.mp3',out,160)


if __name__ == '__main__':
    build(sys.argv[1])
