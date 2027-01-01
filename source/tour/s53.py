"""第五十三關〈圍棋對局〉：巴赫〈G 弦之歌〉（第三號管弦樂組曲的歌，約一七三一年）。

四個聲部都取自公版樂譜（PDMX，弦樂四重奏）。簡單：只按第一小提琴；困難：四部輪流進來的音都按。
一句結束，按一次計時鐘：手指滑過去，換對面下。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/b/y/QmbyR9Gx*.json')
LAST, BEATS = 124, 134
CUTS = [(4,0,24,0), (28,24,20,0), (48,48,4,0), (52,52,48,0), (100,124,24,0)]
CLOCK = [(27,'>'), (51,'<'), (75,'>'), (99,'<')]
V, HAR, ECHO = [{}, {}, {}, {}], {}, []
if _f:
    d = json.load(open(_f[0])); R = d['resolution']
    for i, t in enumerate(d['tracks'][:4]):
        for x in t['notes']:
            if x.get('is_grace'): continue
            b = round(x['time']/R*4)/4; l = x['duration']/R
            for at, src, n, up in CUTS:
                if src <= b < src+n and x['pitch'] > V[i].get(at+b-src, (0, 0))[1]: V[i][at+b-src] = (l, x['pitch'])
    HAR = cut.build(_f[0], [(a,0,s,n,u) for a,s,n,u in CUTS], 1., bar=1)[1]
for i, (who, g, pan) in enumerate((('hum',.34,.30), ('nose',.34,-.30), ('low',.46,0)), 1):
    ECHO += [(b, max(.25, l), p, who, g*(1 if b >= 100 else .72), pan) for b, (l, p) in sorted(V[i].items()) if b >= (28 if i == 3 else 52)]
IN = [(0,1,62),(1,1,66),(2,1,69),(3,1,74)]
def line(vs, lift=0):
    o = {b: (l, p) for b, l, p in IN}
    for i in reversed(vs):
        for b, (l, p) in V[i].items(): o[b] = (l, p+12 if i == 3 else p)
    L = sorted((b, l, p) for b, (l, p) in o.items() if b < LAST)
    return [(b, min(l, (L[i+1][0] if i+1 < len(L) else LAST)-b), p) for i, (b, l, p) in enumerate(L)]
SOLO = cut.mel(line([0]), LAST, 74); MEL = cut.mel(line([0,1,2,3]), LAST, 74); END = [(LAST, 6, 74, 1.)]
HARMONY = [[0,1,38,[54,57,62]],[1,1,49,[57,61,64]],[2,1,47,[54,59,62]],[3,1,45,[55,57,61]]]+[h for h in cut.harmony(HAR, LAST, 1, (38,[54,57,62]), 10) if h[0] >= 4]
TEMPO = [(0,62),(4,64),(28,66),(52,70),(76,72),(100,74),(118,70),(122,58),(124,54),(134,54)]
LOUD = [(0,.44),(4,.50),(28,.58),(52,.66),(76,.80),(100,.94),(116,1),(124,1),(134,1)]
MOOD = [(0,.2),(52,0),(76,.2),(100,.7),(134,.9)]
RESTS = [(130,134)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[12,20,36,44,60,68,84,92,108,116], sw=[])
SP = [(b, d_, .25, .95) for b, d_ in CLOCK]+[(LAST, '[ad]----', .5, 4)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(SOLO, TEMPO, 0, LAST, bar=2, special=SP, double=(4,28,52,76,100), gap=(.40,.2), hold=.85) if ok(x, .45)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=tuple(range(4,124,4)), gap=(.40,.19), hold=.85) if ok(x, .24)]
CARD = dict(bpm=66, notes=[(0,3.9,'vn',.9,78),(4,.5,'vn',.8,83),(4.5,.25,'vn',.8,79),(4.75,.25,'vn',.8,76),(5,.25,'vn',.8,74),(5.25,.25,'vn',.8,73),(5.5,.25,'vn',.8,74)]+[(q*.5,.45,'bn',.6,p) for q,p in enumerate((50,62,61,49,47,59,57,45,43,55,56))])
