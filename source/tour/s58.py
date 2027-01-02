"""第五十八關〈清晨花市〉：柴可夫斯基《胡桃鉗》花之圓舞曲（一八九二年）。

旋律取自公版樂譜（PDMX，長笛、小提琴、豎笛三重奏）。往上撥：從花堆裡抽一朵。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
F = tk.find('S/y/QmSyFiDYR6fA')
LAST, BEATS = 282, 296
P = [(0,F,6,48,0), (48,F,54,42,0), (90,F,96,96,0), (186,F,384,96,0)]
RAW, HAR = tk.parts(P, LAST, bar=3)
RAW = tk.fill(RAW, HAR, LAST, [(0, LAST)], bar=3, step=1., mn=2.)
RAW = tk.fill(RAW, HAR, LAST, [(90, LAST)], bar=3, step=.5, mn=1.)
MEL = cut.mel(RAW, LAST, 87); END = [(LAST, 8, 87, 1.)]
HARMONY = cut.harmony(HAR, LAST, 3, (39,[55,58,63]), 14)
ECHO = [(b, max(.5, l), p-12, 'low', .46, -.3) for b, l, p in RAW if b >= 186 and l >= .9]
TEMPO = [(0,150),(6,164),(84,164),(90,160),(180,166),(186,172),(270,172),(279,150),(282,126),(296,126)]
LOUD = [(0,.46),(24,.56),(48,.62),(90,.70),(138,.78),(178,.84),(186,.94),(234,1),(282,1),(296,1)]
MOOD = [(0,.4),(90,.5),(186,1),(296,1)]
RESTS = [(290,296)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=12, co=[18,30,42,60,72,84,108,120,144,156,168,192,204,216,228,240,252,264,276], sw=[])
ON = sorted({b for b, *_ in RAW}); near = lambda b: min(ON, key=lambda q: abs(q-b)) if ON else b
PICK = [(12,1),(24,2),(36,0),(60,3),(72,1),(102,2),(114,0),(126,3),(138,1),(150,2),(162,0),(174,3),(198,1),(210,2),(222,0),(246,3),(258,1),(270,2)]
SP = [(near(b), '{f%dU}' % l, .5, 1.4) for b, l in PICK]+[(b, '[03]', .5, 1.4) for b in (186, 234)]+[(LAST, '[ad]---------', .5, 6)]
E, H = tk.charts(MEL, TEMPO, LAST, SP, bar=3, dbl=[b for b in range(0, 282, 6)], ge=.40, we=.9, wh=.45)
CARD = dict(bpm=160, notes=[(0,.95,'vn',.9,70),(1,.95,'vn',.9,75),(2,.95,'vn',.9,79),(3,1.9,'vn',.95,80),(5,.9,'vn',.7,71),(5.9,.3,'vn',.8,80),(6,2.9,'vn',.95,79),(9,.95,'vn',.7,70)]+[(q,.45,'bn',.6,(39,46,51)[q%3]) for q in range(10)])
