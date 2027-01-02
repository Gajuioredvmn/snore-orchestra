"""第七十六關〈失眠互助會〉：貝多芬〈月光奏鳴曲〉（作品 27 之 2，一八〇一年）第一樂章、第三樂章。

照公版樂譜（Humdrum，craigsapp/beethoven-piano-sonatas）抄。前半是哄大家睡，後半大家真的睡著了。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk, krn
def rd(i): p = pathlib.Path(f'/home/claude/dl/mine/b14-{i}.krn'); return krn.read(p)[0] if p.exists() else []
N1, N3 = rd(1), rd(3)
LAST, BEATS = 176, 188
SLEEP = [16, 28, 40, 54]                    # 一個一個睡著的拍
RAW, HAR, ECHO = [], {}, []
def seg(N, at, a, n, u=0, step=4, lo=50):
    RAW.extend((round(at+b-a, 3), l, p+u) for b, l, p in krn.top(N, a, a+n, 1, lo)); HAR.update(krn.chords(N, a, n, at, step, u))
seg(N1, 0, 0, 4); seg(N1, 4, 16, 50, step=2); HAR[54] = [54, 6, 44, [51,56,60]]; RAW += [(54,2,68),(56,1,68),(57,1,66),(58,1,63),(59,.5,60),(59.5,.5,56)]
seg(N3, 60, 0, 56, step=4); seg(N3, 116, 80, 24, step=4); seg(N3, 140, 56, 24, step=4); 
RAW += [(164+i*.25, .25, p) for i, p in enumerate((85,80,76,73,80,76,73,68,76,73,68,64,73,68,64,61,64,68,73,76,80,85,88,85))]+[(170,1,84),(171,1,80),(172,1,85),(173,1,80),(174,1,76),(175,1,80)]; HAR[164] = [164, 6, 37, [56,61,64]]; HAR[170] = [170, 2, 44, [56,60,63]]; HAR[172] = [172, 4, 37, [56,61,64]]
for b, l, p in list(RAW):
    if b < 54 and l >= .7: ECHO.append((b, l, p-12, 'hum', .4, .3))
    if 60 <= b < LAST and b % 1 < .01: ECHO.append((b, .9, p-12 if p > 62 else p, 'low', .5, -.3))
    if 140 <= b < LAST and b % .5 < .01: ECHO.append((b, .45, p-12 if p > 72 else p, 'hum', .4, .3))
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST); RAW = tk.fill(RAW, HAR, LAST, [(60, LAST)], bar=4, mn=1., step=.5)
MEL = cut.mel(RAW, LAST, 85); END = [(LAST, 9, 85, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 12, 37, [56,61,64]]]
TEMPO = [(0,62),(40,64),(54,58),(59,60),(60,132),(64,146),(116,144),(140,150),(164,152),(170,120),(176,96),(188,96)]
LOUD = [(0,.40),(20,.48),(40,.52),(54,.36),(60,.66),(68,.80),(116,.84),(140,.96),(176,1),(188,1)]
MOOD = [(0,-.5),(54,-.3),(60,-.6),(116,-.3),(140,-.6),(176,.2),(188,.5)]
RESTS = [(184,188)]
SHIFT = 0
CAST = ('hum', 'nose', 'high', 'low')
DUET = dict(ph=8, co=[14,22,30,38,46,67,83,91,107,115,123,131,147,155,163,171], sw=[])
HIT = [67, 75, 83, 91, 147, 155]            # 爬到頂，兩下
SP = [(b, t, .5, l) for h in HIT for b, t, l in ((h, '[03]', .45), (h+.5, '[12]', .5))]+[(LAST, '[ad]-------', .5, 6)]
_e = lambda g: tk.charts(MEL, TEMPO, LAST, SP, bar=4, we=.4, ge=g)[0]; E = [x for x in _e(.42) if x[0] < 60]+[x for x in _e(.33) if x[0] >= 60]; H = tk.charts(MEL, TEMPO, LAST, SP, bar=4, dbl=[*range(116, 176, 2)], wh=.2, gh=.18)[1]
CARD = dict(bpm=62, notes=[(i/3, .32, 'bn', .55, p) for i, p in enumerate((56,61,64)*4)]+[(3,.7,'vn',.9,68),(3.75,.22,'vn',.9,68),(4,1.9,'vn',.95,68)]+[(4+i/3, .32, 'bn', .5, p) for i, p in enumerate((56,63,66)*2)])
