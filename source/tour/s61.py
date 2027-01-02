"""第六十一關〈網咖〉：裘普林〈演藝人〉（一九〇二年）。

旋律取自公版樂譜（PDMX，鋼琴原譜），散拍的切分照原樣。
電話一響，四個睡著的人一起亂敲鍵盤，假裝是辦公室：連打。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
F = tk.find('T/j/QmTjqjoJX2yo')
LAST, BEATS = 148, 158
RING = [40, 76, 112]
P = [(0,F,0,8,0,60), (8,F,8,32,0,60), (44,F,76,32,0,60), (80,F,174,32,0,60), (116,F,140,32,2,60)]
RAW, HAR = tk.parts(P, LAST, bar=1)
RAW = [x for x in RAW if not any(r <= x[0] < r+4 for r in RING)]
for r in RING: RAW += [(r+.25*i, .25, (84,79,76,79)[i % 4]+(2 if r == 112 else 0)) for i in range(16)]
RAW = tk.fill(tk.tidy(RAW, LAST), HAR, LAST, [(8, LAST)], bar=1, mn=1.)
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 6, 86, 1.)]
HARMONY = [h for h in cut.harmony(HAR, LAST, 1, (38,[54,57,62]), 10) if not any(r <= h[0] < r+4 for r in RING)]+[[r+2*i, 2, *((43,[53,55,59]) if r < 112 else (45,[55,57,61]))] for r in RING for i in (0, 1)]
HARMONY.sort(key=lambda h: h[0])
ECHO = [(b, max(.3, l), p-12, 'low', .46, -.3) for b, l, p in RAW if b >= 116 and b % .5 < .01]
TEMPO = [(0,76),(8,78),(40,84),(44,80),(76,86),(80,80),(112,88),(116,84),(144,84),(148,70),(158,70)]
LOUD = [(0,.56),(8,.58),(40,.72),(44,.66),(76,.80),(80,.72),(112,.88),(116,.96),(132,1),(148,1),(158,1)]
MOOD = [(0,.5),(40,-.2),(44,.4),(112,-.2),(116,.9),(158,1)]
RESTS = [(154,158)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[14,22,30,50,58,66,86,94,102,122,130,138], sw=[])
SP = [(r, '{m}'+'-'*14, .25, 3.9) for r in RING]+[(LAST, '[ad]------', .5, 5)]
E, H = tk.charts(MEL, TEMPO, LAST, SP, bar=1, dbl=[b for b in range(8, 148, 2)], ge=.36, gh=.17, we=.5, wh=.2)
CARD = dict(bpm=80, notes=[(b, l, 'vn', .92, p) for b, l, p in ((0,.23,74),(.25,.23,75),(.5,.23,76),(.75,.47,84),(1.25,.23,76),(1.5,.47,84),(2,.23,76),(2.25,1.5,84),(4,.23,84),(4.25,.23,86),(4.5,.23,87),(4.75,.23,88),(5,.23,84),(5.25,.23,86),(5.5,.47,88),(6,.23,83),(6.25,.47,86),(6.75,1,84))]+[(q*.5,.4,'bn',.55,(48,55)[q%2]) for q in range(14)])
