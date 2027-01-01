"""無定音的節拍提示。從 source 執行 python music/pulse.py [關卡編號 ...]。

只讀速度曲線和拍數。每一下都由新的一小段白噪音做成，不使用樂器或人聲取樣。
"""
from functools import lru_cache
import sys

import numpy as np
from scipy.signal import butter, sosfilt

from breaths import A, SR, encode, song


# 長度、輕敲軟墊／木頭／布料的比例。低頻之外留一些中頻給小喇叭。
SOUNDS = {
    'thump': (.095, (1, .56, .14)),
    'tap':   (.074, (.42, 1, .21)),
    'brush': (.061, (.16, .45, .75)),
    'heel':  (.139, (1, .22, .05)),
    'tick':  (.048, (.19, .65, .55)),
    'swish': (.131, (.11, .45, .72)),
}
# 寬頻帶、起音佔比、衰減速度。每一層都是獨立的噪音，沒有固定音高。
BANDS = ((110, 510, .020, 1.15), (480, 1530, .013, 3.2), (1150, 3050, .060, 1.8))


@lru_cache(None)
def band(lo, hi):
    return butter(2, [lo, hi], btype='bandpass', output='sos', fs=SR)


def burst(sound, rng):
    seconds, weights = SOUNDS[sound]
    t = np.linspace(0, 1, round(seconds * SR))
    x = np.zeros_like(t)
    for w, (lo, hi, attack, decay) in zip(weights, BANDS):
        y = sosfilt(band(lo, hi), rng.standard_normal(len(t)))
        env = np.minimum(1, t / attack) * np.exp(-decay * t)
        x += w * env * y / np.sqrt(np.mean(y * y))
    if sound=='heel':
        x = sosfilt(band(82,245),x)*np.exp(-1.8*t)
    if sound=='swish':
        x = x[::-1].copy()*np.minimum(1,t*6)
    x *= np.minimum(1, 4 * (1 - t))
    x /= np.sqrt(np.mean(x * x))
    return .30 * np.tanh(.315 * x)


# 留出尾音和停頓。區間是左閉右開的拍數，從 0 起算。
RESTS = {
    1: [(189, 190), (191, 192)],
    2: [(153, 154), (155, 156), (157, 160)],
    3: [(b + 2, b + 4) for b in (148, 152, 164, 168, 180, 184, 192)] + [(199, 200)],
    4: [(355, 360)],
    5: [(305, 306), (307, 308), (313, 318)],
    6: [],
    7: [(209, 213)],
    8: [(3, 8), (11, 16), (43, 44), (45, 46), (47, 52), (55, 60),
        (107, 108), (109, 110), (219, 222), (225, 230), (233, 238),
        (247, 248), (249, 250), (251, 252), (253, 254), (257, 258),
        (259, 260), (261, 265)],
}


def pulses(n, beats):
    for b in range(beats):
        if any(start <= b < end for start, end in RESTS[n]):
            continue
        # 正拍是短而厚的輕敲，回拍是較輕的木頭聲，只有少數段落加半拍的擦聲。
        i = b % 4
        gain = (1, .42, .79, .47)[i]
        half = 0
        if n == 1:
            if 44 <= b < 72 or 104 <= b < 136:
                gain *= .78
        elif n == 2:
            if 76 <= b < 104:
                gain *= .68
            elif 4 <= b < 152:
                half = .23 if i % 2 else .15
        elif n == 3:
            gain *= min(1, .67 + b / 360)
        elif n == 4:
            gain = (1, .48, .86, .51)[i]
            if 192 <= b < 256:
                gain *= .75
            if b >= 352:
                gain = .98
        elif n == 5:
            if b < 36:
                gain *= .72
            if 132 <= b < 196 and i % 2:
                half = .20
        elif n == 6:
            gain = (1, .60, .78, .53)[i]
            if 40 <= b < 56:
                gain *= .8
            if b < 104:
                half = .26
        elif n == 7:
            if 72 <= b < 84:
                gain *= .57
            elif 84 <= b < 114:
                i = (b - 84) % 3
                gain = (.81, .35, .36)[i]
                yield b, 'tap' if i else 'thump', gain
                continue
            elif 114 <= b < 206:
                i = (b - 114) % 4
                gain = (1, .48, .84, .45)[i]
                if i % 2:
                    half = .23
        elif n == 8:
            gain = (.96, .37, .88, .39)[i]
            if 118 <= b < 174:
                gain *= .79
        yield b, 'tap' if i % 2 else 'thump', gain
        if half:
            yield b + .5, 'brush', half


# 各場景的腳步與擦拍。只走節拍時鐘，不讀旋律，也不觸發任何打呼。
def steps(n, beats):
    ends = [0,191,157,199,355,313,104,209,261]
    for b in range(min(beats,ends[n] if n<len(ends) else beats)):
        i=b%4
        space=any(a<=b<z for a,z in RESTS[n])
        if space:
            # 全體噤聲時，用輕腳步把拍子傳到下一句。
            if n==3: # 班長喊停的兩拍，厚鞋跟、鞋底擦地、兩下小碎步
                turn=(b//4)%2
                if i%2==0:
                    yield b,'heel',1.13
                    yield b,'thump',.75
                    yield b+.25,'swish',.47
                    yield b+.5,'tap',.55
                    if turn:yield b+.75,'tick',.38
                else:
                    yield b,'heel',.80
                    yield b+.06,'tap',.62
                    yield b+.5,'brush',.52
                    yield b+.75,'tap' if turn else 'tick',.45
                continue
            yield b,'heel',.66 if i%2==0 else .41
            yield b+.5,'brush',.33
            if i==3:yield b+.75,'tick',.28
            continue
        if n==1: # 山屋裡的輕敲與拍被
            if i%2==0:yield b,'heel',.74
            yield b+.5,'brush' if i%2==0 else 'tick',.32 if i!=3 else .45
        elif n==2: # 兩下錯開的車輪
            if i%2==0:yield b,'heel',.78
            yield b+.5,'tap',.40
            yield b+.68,'tick',.31
        elif n==3: # 腳跟先著地，後排跟上。進到尾聲加密。
            level=.72+min(.38,b/320)
            if i%2==0:yield b,'heel',level
            else:yield b+.035,'tap',level*.62
            yield b+.5,'brush' if i%2==0 else 'tick',level*.50
            if b>=52 and i%2==1 or b%8==3:
                yield b+.73,'tick',level*.38
            if b>=116 and i%2==0:yield b+.25,'brush',.36
        elif n==4:
            if i%2==0:yield b,'heel',.84
            yield b+.5,'tick' if i==3 else 'brush',.36
            if i==3 and (b>=256 or b%8==7):yield b+.75,'tick',.25
        elif n==5:
            if i%2==0:yield b,'heel',.78
            yield b+.5,'tap' if i%2 else 'brush',.35
            if i==3:yield b+.73,'swish',.41
        elif n==6: # 翻頁之前的細碎擦聲
            yield b+.25,'tick',.29
            yield b+.5,'heel',.55
            yield b+.75,'swish' if i%2 else 'brush',.33
        elif n==7: # 追逐與疾馳
            if 84<=b<114:
                yield b+.5,'brush',.34
                if (b-84)%3==0:yield b,'heel',.85
            else:
                yield b,'heel',.96 if i%2==0 else .53
                yield b+.5,'tap',.50
                yield b+.75,'tick',.41
        elif n==8:
            if i%2==0:yield b,'heel',.90
            yield b+.5,'tick' if i%2 else 'brush',.43
            if b%8==7:yield b+.75,'tick',.38


def render(n):
    score, T = song(n)
    beats = int(score['beats'])
    rng = np.random.default_rng(7300 + n)
    x = np.zeros(round((T(beats) + .72) * SR), dtype='f4')
    for b, sound, gain in pulses(n, beats):
        start = round((.1 + T(b)) * SR)
        hit = burst(sound, rng)
        x[start:start + len(hit)] = hit * gain
    for b, sound, gain in steps(n, beats):
        start = round((.1 + T(b)) * SR)
        hit = burst(sound, rng)
        x[start:start + len(hit)] += hit * gain
    x = np.tanh(x*1.24)
    path = A / f'pulse{n}.mp3'
    # encode 在 50 ms 放定位脈衝。遊戲從 100 ms 開始播放。
    encode(path, x, 80)
    print(path.name, round(T(beats), 3), 's', flush=True)


if __name__ == '__main__':
    for number in map(int, sys.argv[1:] or range(1, 9)):
        render(number)
