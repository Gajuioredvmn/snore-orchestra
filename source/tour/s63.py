"""第六十三關〈高山氣象站〉：理查・史特勞斯《查拉圖斯特拉如是說》開頭的日出（一八九六年；作曲者一九四九年過世）。

三次號角和最後爬上去的一段，照公版樂譜（PDMX）自己抄；中間一段一段的風聲，是這個遊戲編的。
號角是三個長音接著爬：一個按住，再換一個，再換一個。定音鼓：左右左右。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 180, 192
RAW, HAR, ECHO, SPE, SPH = [(0,1,55),(1,1,60),(2,1,55),(3,1,60)], {0: [0,4,36,[48,55,60]]}, [], [], []
def call(at, u, first, last):  # 號角：C–G–C，然後大調小調對調，定音鼓
    for b, l, p in ((0,2,60),(2,2,67),(4,3,72),(7,.5,first),(7.5,2.5,last)): RAW.append((at+b, l, p+u)); ECHO.append((at+b, l, p+u-12, 'low', .5, -.2)); ECHO.append((at+b, l, p+u+(12 if p < 70 else 0), 'nose', .34, .3))
    for i in range(12): RAW.append((at+10+i*.5, .5, (67, 60)[i % 2]+u))
    k = lambda p: [p+u, p+u+(4 if last == 76 else 3), p+u+7]
    HAR[at] = [at, 4, 36+u if 36+u >= 38 else 48+u-12+0, [48+u,55+u,60+u]]; HAR[at+4] = [at+4, 3, 48+u-12, [55+u,60+u,64+u if first == 76 else 63+u]]; HAR[at+7.5] = [at+7.5, 8.5, 48+u-12, [55+u,60+u,64+u if last == 76 else 63+u]]
    for S in (SPE, SPH): S.extend([(at, 'a---', .5, 1.95), (at+2, 'b---', .5, 1.95), (at+4, '[cd]-----', .5, 2.95), (at+7, '[03]', .5, .45), (at+7.5, '[bc]----', .5, 2.45)])
    SPE.extend((at+10+i, str((1, 2)[i % 2]), .5, .9) for i in range(6)); SPH.extend((at+10+i, '12' if i < 5 else '[12]', .5, .9) for i in range(6))
def wind(at, u, ch, four=0): # 風：分散和弦一波一波
    for i, (r, c) in enumerate(ch):
        HAR[at+4*i] = [at+4*i, 4, r+u, [q+u for q in c]]; T = sorted(q+u+12 for q in c)+[c[0]+u+24]; W = [T[0], T[1], T[2], T[3], T[2], T[3], T[1], T[2]]
        for j in range(8):
            RAW.append((at+4*i+j*.5, .5 if not four else .25, W[j])); four and RAW.append((at+4*i+j*.5+.25, .25, W[(j+1) % 8]-(0 if W[(j+1) % 8] != W[j] else 12)))
def climb(at, u): # 爬到山頂
    L = [(0,2,77),(2,.5,69),(2.5,.5,71),(3,1.5,72),(4.5,.5,74),(5,1,76),(6,.5,77),(6.5,.5,79),(7,1,76),(8,1,79),(9,.5,77),(9.5,.5,76),(10,1,74),(11,1,76),(12,1,77),(13,1,79),(14,1,81),(15,1,83)]
    for b, l, p in L: RAW.append((at+b, l, p+u)); ECHO.append((at+b, l, p+u-12, 'low', .5, -.3))
    for i, (r, c) in enumerate(((41,[53,57,60]),(48,[52,55,60]),(43,[53,55,59]),(43,[55,59,62]))): HAR[at+4*i] = [at+4*i, 4, r+u if r+u <= 47 else r+u-12, [q+u for q in c]]
Cm, Ab, F_, G_ = (36+12-12,[51,55,60]), (44,[51,56,60]), (41,[53,56,60]), (43,[50,55,59])
Cm = (48-12,[51,55,60])
call(4, 0, 76, 75); wind(20, 0, [Cm, Ab, F_, G_]); call(36, 0, 75, 76); wind(52, 0, [Cm, Ab, F_, G_])
call(68, 0, 75, 76); climb(84, 0); call(100, 3, 76, 75); call(116, 3, 75, 76); wind(132, 2, [(36,[52,55,60]),(41,[53,57,60]),(45,[52,57,60]),(43,[50,55,59])], 1)
call(148, 2, 75, 76); climb(164, 2)
HAR = {k: [v[0], v[1], v[2] if v[2] >= 36 else v[2]+12, v[3]] for k, v in HAR.items()}
RAW = tk.tidy(RAW, LAST); RAW = tk.fill(RAW, {k: v for k, v in HAR.items()}, LAST, [(84, 100), (164, LAST)], bar=4, mn=1.)
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 9, 86, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR)]+[[LAST, 12, 38, [54,57,62]]]
TEMPO = [(0,84),(4,88),(20,104),(36,94),(52,108),(68,98),(84,104),(100,106),(132,118),(148,104),(164,110),(176,98),(180,80),(192,80)]
LOUD = [(0,.40),(4,.52),(20,.50),(36,.66),(52,.60),(68,.78),(84,.90),(100,.84),(116,.92),(132,.86),(148,.96),(164,1),(180,1),(192,1)]
MOOD = [(0,-.2),(20,-.4),(36,.3),(52,-.4),(68,.6),(100,-.2),(116,.6),(132,.2),(148,.9),(180,1)]
RESTS = [(188,192)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=16, co=[12,28,44,60,76,92,108,124,140,156,172], sw=[])
END_ = [(LAST, '[ad]---------', .5, 6)]
E = tk.charts(MEL, TEMPO, LAST, SPE+END_, bar=4, we=.4)[0]; H = tk.charts(MEL, TEMPO, LAST, SPH+END_, bar=4, dbl=[b for b in range(20, 180, 4)], wh=.2)[1]
CARD = dict(bpm=88, notes=[(0,1.95,'vn',.9,60),(2,1.95,'vn',.9,67),(4,2.9,'vn',.95,72),(7,.45,'vn',.95,76),(7.5,1.4,'vn',.95,75)]+[(0,8,'bn',.5,48)])
