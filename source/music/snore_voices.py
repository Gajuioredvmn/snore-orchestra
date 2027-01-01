"""整口鼾聲音庫。執行 python music/snore_voices.py [關卡編號 …]（在 source 底下）。

每一聲都從一口完整的真人打呼取樣，取它的鼻腔共鳴和顫動，泛音重新長出來唱音高，
所以不會把錄音的雜訊和切碎的音量一起放大。
低音是整口「呼嚕」，樂句結束有吐氣。由小到大的吸氣形狀在遊戲裡依音長套用。
"""
import json
import sys
from functools import lru_cache

import numpy as np
from scipy.ndimage import gaussian_filter1d
from scipy.io import wavfile
from scipy.signal import lfilter

from breaths import A, D, SR, TAKE, bp, encode, norm, rms
from live_voices import cycle

CAST = [None,
        ('deep','hum','high'), ('low','hum','rasp','nose'), ('burr','deep','rough','low'),
        ('deep','nose','high','pup'), ('low','rasp','hum','nose'), ('hum','low','high','nose'),
        ('deep','burr','hum','nose'), ('rasp','rough','hum','nose')]


@lru_cache(None)
def recording(name):
    rate, x = wavfile.read(D/(TAKE[name][0]+'-28.wav'))
    assert rate == SR
    return norm(bp(x.astype(float), 60, 8000))


def breath(name, d, lead):
    """從這一口最響的地方往前退一點開始，長音來回走，不重複同一格。"""
    _, a, b, c = TAKE[name]
    x = recording(name)
    span = (b-a)*SR
    p = ((c-lead-a)*SR+np.arange(int(d*SR))) % (2*span)
    p = np.where(p > span, 2*span-p, p)+a*SR
    return np.interp(p, np.arange(len(x)), x)


def tail(d, r):
    n = int(d*SR)
    t = np.arange(n)/SR
    return np.clip(t/.007, 0, 1)*np.sin(.5*np.pi*np.clip((d-t)/r, 0, 1))**2


@lru_cache(None)
def timbre(name): # 這個人鼻腔的共鳴：整口打呼的平均頻譜包絡
    _,a,b,c=TAKE[name]; x=recording(name)[int(a*SR):int(b*SR)]; n=4096; F=np.zeros(n//2+1); k=0
    for i in range(0,len(x)-n,n//4): F+=np.abs(np.fft.rfft(x[i:i+n]*np.hanning(n)))**2; k+=1
    F=10*np.log10(F/k+1e-9); fr=np.fft.rfftfreq(n,1/SR); lf=np.log2(np.maximum(fr,20)); g=np.linspace(np.log2(40),np.log2(12000),400); E=gaussian_filter1d(np.interp(g,lf,F),11); return g,E-E.max()
@lru_cache(None)
def growl(name): # 喉頭顫動的形狀（去掉音高，只留強弱）
    _,a,b,c=TAKE[name]; x=recording(name)[int(a*SR):int(b*SR)]; e=rms(x,.008)/np.maximum(.25,rms(x,.11)); e=e/e.mean(); return gaussian_filter1d(e,60),int((c-a)*SR)
def sing(name,midi,d,seed,depth=.34,air=.20,bright=0.,**_):
    n=int(d*SR); t=np.arange(n)/SR; f=440*2**((midi-69)/12); r=np.random.default_rng(seed)
    # 音高：短短往上滑進來，長音一點點自然的抖
    vib=np.clip((t-.35)/.4,0,1)*7*np.sin(2*np.pi*(4.9+.3*r.random())*t+r.random()*6); cents=-70*np.exp(-t/.022)+vib+3*np.interp(t*6,np.arange(int(d*6)+4),r.normal(size=int(d*6)+4))
    ph=2*np.pi*np.cumsum(f*2**(cents/1200))/SR
    g,E=timbre(name); y=np.zeros(n); H=int(min(7500,9500)/f)
    for h in range(1,H+1):
        q=h*f; a=10**((.62*np.interp(np.log2(q),g,E)-(5.2-bright)*np.log2(max(1,q/260)))/20); a*=1+.0*h
        open_=1-np.exp(-t/(.010+.0016*h)) # 高的泛音晚一點點才打開，像鼻子「ㄏㄨ」一聲
        y+=a*open_*np.sin(h*ph+h*h*.19+.3*np.sin(h))
    y=norm(y)
    # 顫動：起音最明顯，唱開以後收小，音就不會碎
    e,c=growl(name); p=(c-int(.12*SR)+np.arange(n))%(2*(len(e)-1)); p=np.where(p>len(e)-1,2*(len(e)-1)-p,p); m=e[np.clip(p,0,len(e)-1)]
    dep=depth*(.45+.9*np.exp(-t/.13)); y*=1+dep*np.clip(m-1,-.95,1.5)
    b=norm(bp(breath(name,d,.14),900,9000)); b*=(.55+1.3*np.exp(-t/.07)); y=y+air*b
    u=norm(bp(breath(name,d,.10),60,420))*np.exp(-t/.060)*.55 # 起頭那一下「呼」
    y=norm(y+u); k=min(.11,d*.28)
    return y*np.clip(t/.006,0,1)*np.sin(.5*np.pi*np.clip((d-t)/k,0,1))**2*.143


def comb(x, f, t60):
    period = SR/f-.25
    n = int(period)
    frac = period-n
    a = np.zeros(n+3)
    a[0] = 1
    a[n:n+3] -= 10**(-3/(f*t60))*np.convolve([1-frac, frac], [.75, .25])
    return lfilter([1], a, x)


BW = .15
SHIFT = dict(enumerate([0, -12, -12, 12, 12, 12, -12, 12, 12]))


def bass(midi, d=1.5, name='deep'):
    """低音：乾淨的喉音在下面，真的那口呼嚕輕輕蓋在上面。"""
    y = sing(name, midi, d, midi, depth=.5, air=.10)
    z = norm(bp(breath(name, d, .45), 90, 2600))*tail(d, .1)
    return norm(norm(y)+.30*z)*np.minimum(1, np.arange(len(y))/220)*.143


def exhale(d, seed):
    rate, x = wavfile.read(D/'1-20545-A-28.wav')
    x = norm(bp(x.astype(float), 120, 6500))[int(2.75*rate):int(3.75*rate)]
    n = int(d*SR)
    q = np.interp(np.linspace(0, len(x)-1, n), np.arange(len(x)), x)
    u = np.arange(n)/n
    q = norm(q)*np.sin(np.pi*u**.55)**1.4
    if seed % 2:                       # 有的人吐氣帶一點「噗」
        q *= .8+.35*np.sin(2*np.pi*24*np.arange(n)/SR)*np.exp(-u*3)
    return norm(q)*.143


def build(n):
    meta = json.loads((A/f'breath{n}.json').read_text())
    out, offset = [np.zeros(round(.1*SR))], round(.1*SR)

    def put(y):
        nonlocal offset
        info = [offset/SR, len(y)/SR]
        out.extend([y, np.zeros(1323)])
        offset += len(y)+1323
        return info
    voices = {}
    for i, name in enumerate(CAST[n]):
        if str(i) not in meta['s']:
            continue
        voices[str(i)] = [[m, *put(sing(name, m, max(.7, d), n*1000+m*7+i))]
                          for m, _, d in meta['s'][str(i)]]
        meta['air'][str(i)] = put(exhale(.62, i))
    meta['s'] = voices
    harmony = json.loads((D/f'h{n}.json').read_text())
    if n == 4:
        harmony = [[b, 2, root, chord] for b, root, chord in harmony]
    meta['harmony'] = harmony
    shift = SHIFT[n]
    need = {p+k for _, _, root, chord in harmony for p in [root, *chord] if p is not None for k in (0, 12)}
    need.update(m+shift for m, _, _ in meta['s']['0'])
    meta['res'] = {}
    for m in sorted(need):
        if 30 <= m <= 91:
            meta['res'][m] = put(sing('nose' if m < 66 else 'high', m, .9, 5000+m, air=.12))
    meta['low'] = {m: put(bass(m, name='deep' if m % 2 else 'low')) for m in range(35, 53)}
    if n == 4:
        import living_room
        living_room.singer = lambda lane, midi, duration, seed, _: sing(CAST[4][lane], midi, duration, seed)
        parts = []
        living_room.extend(meta, parts, offset, cycle)
        out.extend(parts)
    x = np.concatenate(out)
    encode(A/f'live{n}.mp3', x, 112)
    (A/f'live{n}.json').write_text(json.dumps(meta, separators=(',', ':')))
    print(n, '完成', round(len(x)/SR, 1), '秒', (A/f'live{n}.mp3').stat().st_size//1024, 'KB', flush=True)


if __name__ == '__main__':
    for number in map(int, sys.argv[1:] or range(1, 9)):
        build(number)
