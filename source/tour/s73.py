"""第七十三關〈颱風夜停電〉：貝多芬〈暴風雨〉奏鳴曲（作品 31 之 2，一八〇二年）第三樂章。

照公版樂譜（PDMX）抄，從頭到尾都是十六分音符，像雨一樣；段落接法和打雷的地方是這個遊戲排的。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 240, 252
_f = tk.find('e/D/QmeDAS')
FLASH = [0, 24, 36, 48, 60, 84, 99, 114, 120, 132, 144, 156, 168, 180, 192, 204, 216, 228]  # 打雷、閃電
SEG = [(1.5, 0, 34.5, 0), (36, 17.25, 24, 0), (60, 69.42, 24, 0), (84, 560.17, 36, 0), (120, 594.17, 24, 0), (144, 660.67, 36, 0), (181.5, 0, 34.5, 0), (216, 560.17, 24, 0)]
RAW, HAR, ECHO = [], {}, []
def top(s, n): # 一拍是八分音符：原譜的拍子乘二，拉到半拍的格子上
    B = {}
    for b, l, p in (tk.top(_f, 64, None, 12) if _f else []):
        if s-.05 <= b < s+n/2-.05: q = round((b-s)*4)/2; B[q] = max(B.get(q, (0, 0)), (p, l*2))
    return [(b, l, p) for b, (p, l) in sorted(B.items()) if b < n-.01]
for at, s, n, u in SEG:
    RAW += [(at+b, l, p+u) for b, l, p in top(s, n)]
    a = int(-(-at//3)*3); d = (a-at)/2
    if _f: HAR.update(cut.build(_f, [(a, 0, s+d, n-(a-at), u)], .5, bar=3)[1])
HAR[0] = [0, 3, 38, [53,57,62]]
if 180 not in HAR: HAR[180] = [180, 3, 38, [53,57,62]]
RAW += [(0,.5,62),(.5,.5,65),(1,.5,69),(180,.5,86),(180.5,.5,81),(181,.5,77)]
for b, l, p in list(RAW):
    if b >= 144 and b % 1 < .01: ECHO.append((b, .9, p-12, 'hum', .46, .3))
    if b >= 180 and b % 3 < .01: ECHO.append((b, 2.6, p-24 if p > 78 else p-12, 'low', .6, -.3))
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST); RAW = tk.fill(RAW, HAR, LAST, [(0, LAST)], bar=3, mn=1., step=.5)
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 9, 86, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 12, 38, [53,57,62]]]
TEMPO = [(0,140),(36,148),(60,142),(84,152),(120,154),(144,156),(180,158),(216,162),(236,140),(240,104),(252,104)]
LOUD = [(0,.44),(36,.56),(60,.54),(84,.74),(120,.72),(144,.84),(180,.94),(216,1),(240,1),(252,1)]
MOOD = [(0,-.6),(60,-.3),(84,-.7),(144,-.5),(216,-.8),(240,-.4),(252,0)]
RESTS = [(248,252)]
SHIFT = 0
CAST = ('hum', 'low', 'nose', 'high')
DUET = dict(ph=12, co=[30,42,54,66,78,90,105,126,138,150,162,174,186,198,210,222,234], sw=[])
SP = [(b, '[03]' if i % 2 == 0 else '[12]', .5, .9) for i, b in enumerate(FLASH)]+[(LAST, '[bc]-------', .5, 6)]
E = tk.charts(MEL, TEMPO, LAST, SP, bar=3, we=.9)[0]; _h = lambda g: tk.charts(MEL, TEMPO, LAST, SP, bar=3, dbl=[*range(84, 240, 3)], wh=.4, gh=g)[1]; H = [x for x in _h(.25) if x[0] < 84]+[x for x in _h(.18) if x[0] >= 84]
CARD = dict(bpm=150, notes=[(i*.5, .45, 'vn', .9, p) for i, p in enumerate((69,77,76,74, 62,65, 69,77,76,74, 62,65, 69,77,76,74, 62,65, 69,77,74,76, 61,64, 69,79,77,76, 61,64, 69,79,77,76, 61,64))])
