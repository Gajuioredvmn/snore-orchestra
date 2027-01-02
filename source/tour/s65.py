"""第六十五關〈夜班工廠〉：拉威爾〈波麗露〉（一九二八年；作曲者一九三七年過世）。

旋律照公版樂譜（PDMX）抄。底下同一段節奏從頭到尾不變；一開始只有第一個人，唱完一段多一個人進來。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 165, 176
JOIN = [0, 6, 54, 93]                       # 第一、二、三、四個人開始的拍
_f = tk.find('Q/m/QmQm8F3')
RAW, HAR, ECHO = [], {}, []
def snd(tr, a, n, at, u):
    L = tk.top(_f, 30, [tr], 12) if _f else []; B = []
    for b, l, p in L:
        if a <= b < a+n and not (p == 67 and tr == 0 and b >= a+48.4 and n < 50): B.append((round((b-a+at)*12)/12, l, p+u))
    return B
RAW += [(b, .5, p) for b, p in ((0,60),(1,67),(2,67),(3,60),(4,67),(5,67))]
RAW += snd(0, 16, 48, 6, 0)+snd(4, 160, 39, 54, 24)+snd(0, 16, 48, 93, 12)+snd(0, 648, 18, 141, 0)
RAW += [(159+i, 1., p) for i, p in enumerate((84,79,76,84,79,83))]
for b, l, p in list(RAW):
    if 93 <= b < LAST: ECHO.append((b, max(.25, l), p-12, 'hum', .42, .3))
    if 117 <= b < LAST: ECHO.append((b, max(.25, l), p-5 if b < 141 else p-4, 'nose', .30, -.3))
C_, G9, C7, Db, E_ = (36,[55,60,64]), (36,[53,59,62]), (36,[55,58,64]), (36,[53,56,61]), (40,[56,59,64])
for i in range(LAST//3):
    b = i*3; r, c = C_
    for at in (6, 93):
        if at+24 <= b < at+45: r, c = G9
    if 54 <= b < 93: r, c = C7 if (b-54)//3 % 4 < 3 and b < 63 else Db if b < 72 else C7 if b < 84 else Db
    if 141 <= b < 156: r, c = E_
    if b >= 156: r, c = (C_, Db)[(b//3) % 2] if b < 162 else C_
    HAR[b] = [b, 3, r, c]
# 小鼓的節奏：全部的人一直在打，越後面越大聲
DR = [0,.5,4/6,5/6,1,1.5,10/6,11/6,2,2.5,3,3.5,22/6,23/6,4,4.5,28/6,29/6,5,31/6,32/6,5.5,34/6,35/6]
for i in range(LAST//6+1):
    for j, q in enumerate(DR):
        b = round(i*6+q, 3)
        if b < LAST: ECHO.append((b, .14 if q % .5 else .3, 48 if j in (0,10) else 55, 'low', (.34 if q % .5 else .52)*(.7+.6*b/LAST), 0))
STOP = [6+7, 6+19, 6+21, 6+45, 93+7, 93+19, 93+21, 93+45]  # 旋律停下來的兩拍：換節奏出來
RAW += [(a+q, .3, 55 if q > 1.4 else 60) for a in STOP for q in (.5, 5/6, 1, 1.5, 11/6)]
RAW += [(159+i+.5, .4, p-5) for i, p in enumerate((84,79,76,84,79,83))]+[(b+.5, .4, 60) for b in range(6)]
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST)
MEL = cut.mel(RAW, LAST, 84); END = [(LAST, 7, 84, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR)]+[[LAST, 11, 36, [55,60,64]]]
TEMPO = [(0,76),(54,78),(93,80),(141,82),(159,80),(165,72),(176,72)]
LOUD = [(0,.44),(6,.48),(54,.62),(93,.80),(117,.90),(141,1),(165,1),(176,1)]
MOOD = [(0,0),(54,-.1),(93,.3),(141,1),(176,1)]
RESTS = [(172,176)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=12, co=[60,72,84,99,111,123,135,144,153,162], sw=[])
SPE = [(b, '0', .5, .9) for b in range(6)]; SPH = [(b+q, '0', .5, .4) for b in range(6) for q in ((0,.5) if b % 3 < 2 else (0,))]
for a in STOP:
    SPE += [(a+.5, '0', .5, .45), (a+1, '0', .5, .9)]; SPH += [(a+.5, '0', .5, .2), (round(a+5/6, 3), '1', .5, .15), (a+1, '0', .5, .4), (a+1.5, '0', .5, .2), (round(a+11/6, 3), '1', .5, .1)]
TUT = [159, 160, 161, 162, 163, 164]
SPE += [(b, '[03]' if i % 3 == 0 else '[12]' if i % 3 == 1 else '[03]', .5, .9) for i, b in enumerate(TUT)]+[(LAST, '[ad]-------', .5, 5)]
SPH += [(b, '[03]' if i % 2 == 0 else '[12]', .5, .4) for i, b in enumerate(TUT)]+[(b+.5, '12' if i % 2 == 0 else '03', .25, .45) for i, b in enumerate(TUT)]+[(LAST, '[ad]-------', .5, 5)]
def who(x): # 還沒上工的人，沒有音符
    b, t, s = x; n = 1 if b < 6 else 2 if b < 30 else 2 if b < 54 else 3 if b < 93 else 4
    if n == 4 or t[0] in '<>{r': return x
    o = []
    for c in t:
        k = int(c) if c.isdigit() else 'abcd'.find(c); q = k if k < n else (k-n if n > 1 else 0)
        o.append(c if k < 0 or c in '-[].' else str(q) if c.isdigit() else 'abcd'[q])
    t = ''.join(o)
    if t[0] == '[' and len({int(c) if c.isdigit() else 'abcd'.find(c) for c in t[1:t.index(']')]}) < 2: t = t[1]+t[t.index(']')+1:]
    return (b, t, s)
E = [who(x) for x in tk.charts(MEL, TEMPO, LAST, SPE, bar=3, we=.35)[0]]; H = [who(x) for x in tk.charts(MEL, TEMPO, LAST, SPH, bar=3, dbl=[*range(96, 159, 3)], wh=.2)[1]]
CARD = dict(bpm=78, notes=[(0,.95,'vn',.9,72),(1,.45,'vn',.9,72),(1.5,.2,'vn',.9,71),(1.75,.2,'vn',.9,72),(2,.2,'vn',.9,74),(2.25,.2,'vn',.9,72),(2.5,.2,'vn',.9,71),(2.75,.2,'vn',.9,69),(3,.45,'vn',.9,72),(3.5,.2,'vn',.9,72),(3.75,.2,'vn',.9,69),(4,.95,'vn',.9,72),(5,.45,'vn',.9,72),(5.5,.2,'vn',.9,71),(5.75,.2,'vn',.9,72),(6,.2,'vn',.9,69),(6.25,.2,'vn',.9,67),(6.5,.2,'vn',.9,64),(6.75,.2,'vn',.9,65),(7,1.5,'vn',.9,67)]+[(b+q, .14, 'bn', .5, 48) for b in range(8) for q in (0,.5,.667,.833)])
