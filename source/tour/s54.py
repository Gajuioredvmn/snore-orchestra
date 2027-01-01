"""第五十四關〈博物館夜班〉：穆索斯基〈展覽會之畫〉（一八七四年）：漫步、杜樂麗花園、古堡、基輔城門。

旋律取自兩份公版樂譜（PDMX，管弦樂版）：每四分之一拍最上面的聲部。
保全的手電筒照到下一幅畫：手指跟著滑過去。最後一幅是城門，兩指敲鐘。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_x = glob.glob('/home/claude/dl/pdx/PDMX/data/X/j/*.json'); _u = glob.glob('/home/claude/dl/pdx/PDMX/data/U/s/QmUs2cop*.json')
LAST, BEATS = 218, 230
WALK, PARK, WALK2, SEA, GATE = 0, 44, 76, 87, 105
BEAM = [(43,'>'), (75,'<'), (86,'>'), (104,'<')]
def top(f, lo):
    d = json.load(open(f)); R = d['resolution']; B = {}
    for t in d['tracks']:
        if t.get('is_drum'): continue
        for x in t['notes']:
            b = round(x['time']/R*4)/4
            if not x.get('is_grace') and x['pitch'] >= lo and x['duration'] >= 30 and x['pitch'] > B.get(b, (0, 0))[0]: B[b] = (x['pitch'], x['duration']/R)
    return sorted((b, l, p) for b, (p, l) in B.items())
A_ = [(WALK,0,44,0), (PARK,1050,32,-1), (WALK2,11,11,0), (SEA,610,18,11)]
B_ = [(GATE,0,32,0), (GATE+32,80,32,0), (GATE+64,208,16,0), (GATE+80,184,8,0), (GATE+88,48,25,0)]
RAW, HAR = [], []
def cl(p): return p-12 if p > 88 else p
if _x and _u:
    X, U = top(_x[0], 55), top(_u[0], 60)
    for at, s, n, u in A_: RAW += [(at+b-s, l, cl(p+u)) for b, l, p in X if s <= b < s+n]
    for at, s, n, u in B_: RAW += [(at+b-s, l, cl(p+u)) for b, l, p in U if s <= b < s+n]
    h1 = cut.build(_x[0], [(a,0,s,n,u if u < 5 else -1) for a,s,n,u in A_], 1., bar=1)[1]; h2 = cut.build(_u[0], [(a,0,s,n,u) for a,s,n,u in B_], 1., bar=1)[1]
    h2 = {g: h for g, h in h2.items() if (g-GATE) % 2 == 0}
    HAR = [[g, 1, *h[2:]] for g, h in sorted(h1.items()) if g < GATE]+[[g, 2, *h[2:]] for g, h in sorted(h2.items()) if g < LAST]
RAW = sorted(x for x in RAW if x[0] < LAST)
# 城門的長音之間，補上鐘聲
def chord(b): h = [x for x in HAR if x[0] <= b < x[0]+x[1]]; return sorted({q+12*o for q in h[0][3] for o in (0, 1)}) if h else []
add = []
for i, (b, l, p) in enumerate(RAW[:-1]):
    g = RAW[i+1][0]-b; C = [q for q in chord(b) if 58 <= q < p-1]
    if b >= GATE and g >= 1 and C: add += [(b+.5*(j+1), .5, C[-1-(j % min(3, len(C)))]) for j in range(int(g/.5)-1)]
RAW = sorted(RAW+add); RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
MEL = cut.mel(RAW, LAST, 79); END = [(LAST, 7, 79, 1.)]
HARMONY = HAR+[[LAST, 12, 39, [55,58,63]]]
ECHO = [(b, max(.5, l), p-12, 'low', .46, -.3) for b, l, p in RAW if b >= GATE+32 and l >= .9]
TEMPO = [(0,96),(40,92),(44,114),(72,112),(76,100),(86,92),(87,78),(102,74),(105,136),(137,142),(169,152),(193,148),(212,132),(218,104),(230,104)]
LOUD = [(0,.56),(22,.66),(44,.62),(76,.70),(87,.54),(105,.84),(137,.90),(169,1),(218,1),(230,1)]
MOOD = [(0,.3),(44,.5),(87,-.3),(105,.7),(218,1)]
RESTS = [(225,230)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=11, co=[11,22,33,52,60,68,95,113,121,129,145,153,161,177,185,201,209], sw=[])
BELLS = [GATE+k for k in (0,16,32,48,64,80,88,104)]
SP = [(b, d_, .25, .95) for b, d_ in BEAM]+[(b, '[03]', .5, .9) for b in BELLS]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=1, special=SP, double=(), gap=(.42,.2), hold=.62) if ok(x, .6)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=1, special=SP, double=(0,11,22,33,44,48,52,56,60,64,68,72,76,113,129,145,161,177,201,209), gap=(.42,.2), hold=.62) if ok(x, .24)]
CARD = dict(bpm=92, notes=[(b, l*.95, 'vn', .92, p) for b, l, p in ((0,1,67),(1,1,65),(2,1,70),(3,.5,72),(3.5,.5,77),(4,1,74),(5,.5,72),(5.5,.5,77),(6,1,74),(7,1,70),(8,1,72),(9,1,67),(10,1,65))])
