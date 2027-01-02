"""第七十八關〈回到山屋〉：德弗札克〈念故鄉〉（第九號交響曲「新世界」第二樂章，一八九三年）。

旋律照公版樂譜（PDMX，弦樂版）的第一部抄，降半音的原調改成降 E 調；重複、高八度和長音裡的分散和弦是這個遊戲排的。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 144, 158
_f = tk.find('S/x/QmSxYsg'); U = 1
S = tk.top(_f, 55, [0], 4) if _f else []
RAW, HAR, ECHO = [], {}, []
def put(at, src, n, u=0):
    RAW.extend((at+b-src, l, p+u+U) for b, l, p in S if src-.01 <= b < src+n-.01)
    HAR.update(cut.build(_f, [(at, 0, src, n, u+U)], 1., bar=2)[1]) if _f else None
# 木管的和弦：天還沒亮
IN = [(39,[55,58,63],67),(46,[53,58,62],68),(44,[51,56,60],68),(39,[55,58,63],70)]
for i, (r, c, p) in enumerate(IN): HAR[i*2] = [i*2, 2, r, c]; RAW += [(i*2, .5, c[0]), (i*2+.5, .5, c[1]), (i*2+1, .5, c[2]), (i*2+1.5, .5, p)]
put(8, 24, 16); put(24, 40, 16); put(40, 56, 24)
put(64, 40, 16, 5); put(80, 24, 16, 12); put(96, 72, 8, 5)
put(104, 120, 32); put(136, 32, 8, 12)
RAW = [x if x[2] <= 87 else (x[0], x[1], x[2]-12) for x in RAW]
for b, l, p in list(RAW):
    if 24 <= b < 64 and l >= .9: ECHO.append((b, l, p-12, 'hum', .42, .3))
    if 64 <= b < LAST: ECHO.append((b, max(.4, l), p-12, 'low' if b >= 80 else 'hum', .55, -.3))
    if 104 <= b < LAST: ECHO.append((b, max(.4, l), p-5 if p > 74 else p+4, 'nose', .24, .3))
for b in range(8, LAST, 2): # 底下四個人一起吸、一起吐
    h = HAR.get(b) or HAR.get(b//4*4)
    if h: ECHO.append((b, 1.9, h[2]+(12 if h[2] < 40 else 0), 'low', .40+.25*(b > 78), 0)); [ECHO.append((b, 1.9, q, 'hum', .14+.10*(b > 62)+.08*(b > 102), (-.4,0,.4)[i % 3])) for i, q in enumerate(h[3][:3])]
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST); RAW = tk.fill(RAW, HAR, LAST, [(8, 64)], bar=2, mn=.95, step=.5); RAW = tk.fill(RAW, HAR, LAST, [(64, LAST)], bar=2, mn=.7, step=.25 if 0 else .5)
MEL = cut.mel(RAW, LAST, 75); END = [(LAST, 9, 75, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 14, 39, [55,58,63]]]
TEMPO = [(0,58),(8,60),(24,64),(40,60),(60,62),(64,70),(78,68),(80,64),(96,68),(104,68),(122,70),(134,60),(136,60),(144,46),(158,46)]
LOUD = [(0,.36),(8,.44),(24,.52),(40,.56),(62,.66),(64,.70),(80,.80),(104,.88),(122,1),(136,.92),(144,1),(158,1)]
MOOD = [(0,-.3),(8,.4),(24,-.1),(40,.5),(64,.0),(80,.7),(104,.4),(122,1),(158,1)]
RESTS = [(154,158)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[20,28,36,44,52,60,68,76,84,92,100,108,116,124,132,140], sw=[])
# 句子的尾巴：整排一起呼吸，從這頭到那頭
WAVE = [(14,1.9),(22,1.9),(30,1.9),(38,1.9),(46,1.9),(54,1.9),(62,1.9),(70,1.9),(78,1.9),(86,1.9),(94,1.9),(102,1.9)]
SP = [(b, '><'[i % 2], .5, l) for i, (b, l) in enumerate(WAVE)]+[(LAST, '[ad]------', .5, 6)]
E = tk.charts(MEL, TEMPO, LAST, SP, bar=4, we=.4)[0]; H = tk.charts(MEL, TEMPO, LAST, SP, bar=4, dbl=[*range(64, 144, 2)], wh=.22, gh=.18)[1]
CARD = dict(bpm=62, notes=[(b-24, l*.95, 'vn', .92, p+1) for b, l, p in S if 24 <= b < 32]+[(b, 1.9, 'bn', .5, p) for b, p in ((0,51),(2,56),(4,51),(6,58))])
