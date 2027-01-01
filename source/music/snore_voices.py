"""整口鼾聲音庫。執行 python music/snore_voices.py [關卡編號 …]（在 source 底下）。

每一聲都從一口完整的真人打呼取樣，保留喉頭顫動，讓鼻腔共鳴帶著顫動唱出音高。
低音是整口「呼嚕」，樂句結束有吐氣。由小到大的吸氣形狀在遊戲裡依音長套用。
"""
import json
import sys
from functools import lru_cache

import numpy as np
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


def sing(name, midi, d, seed, hum=2.6, air=1.2):
    n = int(d*SR)
    t = np.arange(n)/SR
    f = 440*2**((midi-69)/12)
    x = breath(name, d, .4 if d > 1 else .14)
    x = norm(x/np.maximum(.3, rms(x, .09))**.35)
    # 喉頭的每一下顫動都咬進音高裡
    flutter = np.clip(rms(x, .007)/np.maximum(.3, rms(x, .07)), .03, 2.4)**2.4
    r = np.random.default_rng(seed)
    k = int(d*11)+4
    wobble = np.interp(t*11, np.arange(k), r.normal(size=k))
    cents = -90*np.exp(-t/.016)+8*wobble
    phase = np.cumsum(f*2**(cents/1200))/SR
    core = cycle('hum', np.arange(int((d+.12)*SR))/SR, f, 1.100, 224, 12)
    core = np.interp(np.clip(phase/f*SR, 0, len(core)-2), np.arange(len(core)), core)
    voice = norm(bp(norm(core)*flutter, 70, 1600 if midi < 74 else 2600))
    y = norm(hum*voice+air*norm(bp(x, 110, 7500)))
    return np.tanh(y*.42)/.42*tail(d, min(.09, d*.22))*.143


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
    f = 440*2**((midi-69)/12)
    x = norm(breath(name, d, .45))
    y = norm(comb(bp(x, 60, 1800), f, .13))
    z = norm(norm(bp(x, 70, 6500))+BW*y)
    return np.tanh(z*.42)/.42*tail(d, .10)*.143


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
            meta['res'][m] = put(sing('nose' if m < 66 else 'high', m, .9, 5000+m, 1.5, .55))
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
