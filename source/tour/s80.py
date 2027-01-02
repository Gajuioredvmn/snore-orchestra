"""第八十關〈當年的音樂廳〉：布拉姆斯〈搖籃曲〉（作品 49 之 4，一八六八年）。

旋律照公版樂譜（PDMX）抄；一個人、兩個人、四個人、全場，四遍是這個遊戲排的。最後一個音是莫眠自己的：很低，很長，尾巴有一個小哨音。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 180, 198
JOIN = [60, 0, 24, 84]                      # 爸爸、莫眠、敖葉、滿姨
_f = tk.find('W/d/QmWdv6K')
S = [(b-6.5, l, p) for b, l, p in tk.top(_f, 50, [0], 4) if 5.4 <= b < 53.4] if _f else []   # 一遍四十八拍，前面有一拍弱起
S[-1:] = [(45., 2., 63)] if S else []
RAW, HAR, ECHO = [], {}, []
Eb, Bb, Ab, Fm = (39,[51,55,58]), (46,[53,56,62]), (44,[51,56,60]), (41,[53,56,60])
CH = [Eb,Eb,Eb,Eb,Bb,Bb,Bb,Eb, Ab,Eb,Bb,Eb,Ab,Eb,Bb,Eb]
def put(at, u=0, a=-1, z=48, up=0):
    RAW.extend((round(at+b, 3), l, p+u) for b, l, p in S if a-.01 <= b < z-.01)
    for i, (r, c) in enumerate(CH):
        if a-.01 <= i*3 < z: HAR[at+i*3] = [at+i*3, 3, r, c]
# 一開始只有一個人在呼吸
BR = [0, 3, 6]; HAR.update({b: [b, 3, *Eb] for b in (0, 3, 6, 9)}); RAW += [(0,1.5,58),(1.5,1,55),(3,1.5,58),(4.5,1,55),(6,1.5,60),(7.5,1,58),(9,1,55),(10,1,58)]
put(12); put(60); put(108, 12); put(156, 0, 24, 48)
RAW = [(b-24, l, p) if b >= 180-.01 else (b, l, p) for b, l, p in RAW]   # 第四遍只唱後半
RAW += [(155,.5,70),(155.5,.5,72)]
HAR = {(k-24 if k >= 180 else k): ([v[0]-24]+v[1:] if k >= 180 else v) for k, v in HAR.items()}
for b, l, p in list(RAW):
    if 24 <= b < 60: ECHO.append((b, l, p-12, 'high', .30, .3))
    if 60 <= b < 108: ECHO += [(b, max(.5, l), p-12, 'low', .46, -.3), (b, max(.5, l), p+12 if p < 72 else p, 'nose', .22, .3)]
    if 108 <= b < 156: ECHO += [(b, max(.5, l), p-12, 'low', .60, -.3), (b, max(.5, l), p-24, 'hum', .46, 0), (b, max(.5, l), p-5 if p % 12 in (3, 10) else p-4, 'nose', .26, .3)]
    if b >= 156: ECHO.append((b, l, p-12, 'hum', .36, 0))
for b in range(12, LAST, 3): # 搖籃：一、二、三
    h = HAR.get(b)
    if not h: continue
    k = .22 if b < 60 else .34 if b < 108 else .52 if b < 156 else .24
    ECHO.append((b, 2.6, h[2]+(12 if h[2] < 40 else 0), 'low', k, 0)); [ECHO.append((b+1+i, .9, q, 'nose', k*.42, (-.3,0,.3)[j])) for i in (0, 1) for j, q in enumerate(h[3])]
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST)
RAW = tk.fill(RAW, HAR, LAST, [(12, 60)], bar=3, mn=1.9, step=1.); RAW = tk.fill(RAW, HAR, LAST, [(60, 156)], bar=3, mn=.95, step=.5); RAW = tk.fill(RAW, HAR, LAST, [(156, 177)], bar=3, mn=1.9, step=1.)
MEL = cut.mel(RAW, LAST, 51); END = [(LAST, 10, 51, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 18, 39, [51,55,58]]]
TEMPO = [(0,62),(12,74),(24,78),(60,80),(84,84),(106,80),(108,80),(132,86),(154,72),(156,72),(170,64),(176,52),(180,42),(198,42)]
LOUD = [(0,.26),(12,.36),(24,.42),(60,.56),(84,.66),(106,.74),(108,.94),(132,1),(152,1),(156,.56),(176,.40),(180,.8),(198,.8)]
MOOD = [(0,-.2),(24,.2),(60,.5),(108,1),(156,.5),(180,.8),(198,1)]
RESTS = [(194,198)]
SHIFT = 0
CAST = ('low', 'hum', 'high', 'nose')
DUET = dict(ph=12, co=[64,70,76,82,88,94,100,112,118,124,130,136,142,148], sw=[])
def here(b): return [k for k in range(4) if b >= JOIN[k]]
TOP = [(141,'>'),(147,'<'),(135,'>'),(129,'<')]
SP = [(0,'b--',.5,2.9),(3,'b--',.5,2.9),(6,'b--',.5,2.9),(9,'b-',.5,.9),(10,'b-',.5,.9),(177,'b----',.5,2.9),(LAST,'b-------------',.5,8)]
RAW_=None
def fx(C, w): return tk.thin([tk.only(x, here(x[0])) for x in C], TEMPO, BEATS, w, 0, 60)
E = fx(tk.charts(MEL, TEMPO, LAST, SP, bar=3, we=.4)[0], .5); H = fx(tk.charts(MEL, TEMPO, LAST, SP, bar=3, dbl=[*range(108, 156, 1)], wh=.24, gh=.18)[1], .30)
CARD = dict(bpm=76, notes=[(b+1, l*.95, 'vn', .92, p) for b, l, p in S if b < 9.5]+[(1+b, .9, 'bn', .42, p) for b, p in ((0,51),(1,55),(2,58),(3,51),(4,55),(5,58),(6,51),(7,55),(8,58))])
