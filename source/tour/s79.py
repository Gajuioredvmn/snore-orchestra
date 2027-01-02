"""第七十九關〈深夜電台〉（第十章大合奏）：韓德爾〈哈利路亞〉（《彌賽亞》，一七四一年）。

合唱四部和前奏的小提琴照公版樂譜（PDMX，管弦樂總譜）抄；中間剪掉兩段賦格，長音底下的點法是這個遊戲排的。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 232, 246
JOIN = [12, 20, 28, 36, 44, 56, 64, 80, 96, 112, 128, 144]   # 一區一區睡著
PED = [100, 112, 124, 136, 148]                              # 女高音撐住的長音，一個比一個高
_f = tk.find('P/8/QmP8VeX'); RAW, HAR, ECHO = [], {}, []
V4, VN = [8, 9, 10, 11], [5, 6]
def put(at, src, n, tr=V4, lo=55, u=0, hi=88):
    for b, l, p in tk.top(_f, lo, tr, 4) if _f else []:
        if src-.01 <= b < src+n-.01: RAW.append((round(at+b-src, 3), l, p+u-(12 if p+u > hi else 0)))
    if _f: HAR.update(cut.build(_f, [(at, 8, src, n, u)], 1., bar=2)[1])
put(0, 0, 12, VN, 69); put(12, 12, 52); put(64, 130, 16, u=12, lo=50); put(80, 146, 16)
put(96, 200, 4)
PP = [69, 74, 76, 78, 79]
for k, b in enumerate(PED): # 長音照唱；底下三部的「永永遠遠、哈利路亞」提高八度
    s = b+104; RAW.append((b, 1, PP[k])); ECHO += [(b, 7.6, PP[k], 'high', .5, 0), (b, 7.6, PP[k]-12, 'hum', .5, .2)]
    RAW += [(round(b+q-s, 3), l, p+12 if p < 70 else p) for q, l, p in (tk.top(_f, 50, [9, 10, 11], 4) if _f else []) if s+1.2 <= q < s+8.9]
    if k < 4: RAW += [(b+9+i, 1, p) for i, p in enumerate(([69,69,69],[74,74,74],[74,76,76],[78,78,78])[k])]
if _f: HAR.update(cut.build(_f, [(96, 8, 200, 64, 0)], 1., bar=2)[1])
RAW += [(157.5,.5,79),(158,.5,81),(158.5,.5,83),(159,.5,85),(159.5,.5,81)]
put(160, 300, 72)
for b, l, p in list(RAW):
    if 44 <= b < 64: ECHO.append((b, l, p-12, 'low', .55, -.3))
    if 160 <= b < LAST: ECHO += [(b, max(.3, l), p-12, 'low', .56, -.3), (b, max(.3, l), p-5, 'hum', .30, .3)]
for a, z in ((12, 64), (80, 100), (160, 225)): # 小號
    for b in range(a, z, 2):
        h = HAR.get(b); h and ECHO.extend([(b, .4, h[2]+(12 if h[2] < 40 else 0), 'low', .5, 0), (b+1, .4, h[3][-1]+12, 'nose', .22, .3)])
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST)
RAW = tk.fill(RAW, HAR, LAST, [(12, 64), (80, 100), (160, 224)], bar=2, mn=1.9, step=.5); RAW = tk.fill(RAW, HAR, LAST, [(64, 80)], bar=2, mn=1.9, step=.5)
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 10, 86, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 14, 38, [54,57,62]]]
TEMPO = [(0,92),(12,98),(44,98),(62,96),(64,84),(78,86),(80,100),(100,102),(136,106),(160,106),(200,108),(224,104),(226,72),(232,62),(246,62)]
LOUD = [(0,.46),(12,.60),(44,.70),(63,.72),(64,.50),(78,.54),(80,.78),(100,.80),(124,.88),(148,.96),(160,.94),(200,1),(232,1),(246,1)]
MOOD = [(0,.3),(12,.9),(64,.1),(80,.9),(160,.8),(246,1)]
RESTS = [(225,226.4),(242,246)]
SHIFT = 0
CAST = ('low', 'hum', 'nose', 'high')
DUET = dict(ph=8, co=[16,24,32,40,48,52,68,76,84,92,164,172,180,188,196,204,212,220], sw=[])
ANS = (2, 2.5, 4, 4.5, 6, 6.5), (1.5, 2, 2.5, 3.5, 4, 4.5, 5.5, 6, 6.5)
def sps(h):
    M = {round(x[0], 3) for x in RAW}; S = []
    for k, b in enumerate(PED):
        o = '012' if k % 2 == 0 else '321'; A = [q for q in ANS[h] if any(abs(b+q-x) < .13 for x in M)]
        S += [(b, 'da'[k % 2]+'-'*13, .5, 7.3)]+[(b+q, o[(i+k) % 3 if h else (i//2+i) % 3], .5, .45) for i, q in enumerate(A)]
    return S+[(LAST, '[ad]---------', .5, 6)]
E = tk.charts(MEL, TEMPO, LAST, sps(0), bar=4, we=.4)[0]; H = tk.charts(MEL, TEMPO, LAST, sps(1), bar=4, dbl=[*range(12, 64, 2), *range(80, 100, 2), *range(160, 225, 2)], wh=.2, gh=.18)[1]
CARD = dict(bpm=100, notes=[(0,1.4,'vn',.95,74),(1.5,.45,'vn',.9,69),(2,.45,'vn',.9,71),(2.5,.9,'vn',.95,69),(4,1.4,'vn',.95,74),(5.5,.45,'vn',.9,69),(6,.45,'vn',.9,71),(6.5,.9,'vn',.95,69)]+[(7.5+i*.25, .2, 'vn', .9, 74) for i in range(2)]+[(8,.45,'vn',.95,74),(8.5,.9,'vn',.95,74)]+[(i*2, .5, 'bn', .6, (50,45)[i % 2]) for i in range(5)])
