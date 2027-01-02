"""第六十關〈漁港〉：英國舞曲〈水手號角舞〉（十八世紀）。

旋律取自公版樂譜（PDMX，小提琴）。學舌的地方：一個人打一段節奏，阿迪馬上照樣打一遍，全部在最右邊那一道。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
F = tk.find('S/Z/QmSZXtQQg9ND')
LAST, BEATS = 212, 222
ECH = [(36,0,0), (44,4,1), (52,12,2), (92,68,0), (100,76,1), (108,20,2)]     # (放在第幾拍, 抄原譜哪一小節, 誰先打)
P = [(4,F,0,32,0), (60,F,64,32,0), (116,F,96,32,0), (148,F,0,32,3), (180,F,32,32,3)]
for at, s, _ in ECH: P += [(at,F,s,4,0), (at+4,F,s,4,0)]
RAW, HAR = tk.parts(sorted(P), LAST, hi=89)
RAW = tk.tidy([(0,.5,69),(.5,.5,73),(1,.5,76),(1.5,.5,81),(2,1,81),(3,1,81)]+[x for x in RAW if x[0] >= 4], LAST)
ECHO = [(b, max(.3, l), p-12, 'low', .46, -.3) for b, l, p in RAW if b >= 148 and b % 1 < .01]+[(at+4+b-at, .4, p-12, 'hum', .4, .5) for at, s, _ in ECH for b, l, p in RAW if at <= b < at+4 and b % 1 < .01]
RAW = tk.fill(RAW, HAR, LAST, [(4, 36), (60, 92), (116, LAST)], mn=1.)
MEL = cut.mel(RAW, LAST, 84); END = [(LAST, 6, 84, 1.)]
HARMONY = [[0,4,45,[49+12,52,57]]]+[h for h in cut.harmony(HAR, LAST, 2, (48,[52,55,60]), 10) if h[0] >= 4]
TEMPO = [(0,118),(4,124),(36,118),(60,126),(92,120),(116,130),(148,132),(206,130),(212,106),(222,106)]
LOUD = [(0,.54),(4,.58),(36,.62),(60,.72),(92,.70),(116,.84),(148,.94),(180,1),(212,1),(222,1)]
MOOD = [(0,.5),(92,.3),(148,.9),(222,1)]
RESTS = [(218,222)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[12,20,28,68,76,84,124,132,140,156,164,172,188,196,204], sw=[])
def pat(s, k, easy):
    on = {round((b-s)*2) for b, *_ in tk.top(F, 55) if s <= b < s+4} if F else {0,2,4,6}
    if easy: on = {i for i in on if i % 2 == 0} | ({1} if 1 in on else set())
    return ''.join(str(k) if i in on else '.' for i in range(8))
def sp(easy): return [x for at, s, k in ECH for x in ((at, pat(s, k, easy), .5, 3.9), (at+4, pat(s, 3, easy), .5, 3.9))]+[(LAST, '[ad]------', .5, 5)]
E = tk.charts(MEL, TEMPO, LAST, sp(1), we=.3)[0]; H = tk.charts(MEL, TEMPO, LAST, sp(0), dbl=[b for b in range(4, 212, 4)])[1]
CARD = dict(bpm=124, notes=[(b, l, 'vn', .92, p) for b, l, p in ((0,.45,81),(.5,.45,80),(1,.9,81),(2,.9,69),(3,.9,69),(4,.45,76),(4.5,.45,74),(5,.45,73),(5.5,.45,76),(6,.9,81),(7,.45,81),(7.5,.45,85))]+[(q,.45,'bn',.6,(45,52)[q%2]) for q in range(8)])
