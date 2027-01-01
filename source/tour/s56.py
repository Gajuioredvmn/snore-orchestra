"""第五十六關〈第二次教召〉：耶瑟爾〈玩具兵進行曲〉（一八九七年，作曲者一九四二年過世）。

旋律取自公版樂譜（PDMX，鋼琴）。中間兩次「報數」是這個遊戲加的：一、二、三、四，從左邊睡到右邊。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/Q/m/QmQmEXn7*.json')
LAST, BEATS = 200, 210
COUNT = [56, 96, 136]                       # 報數
PARTS = [(0,0,0,8,0), (8,0,8,16,0), (24,1,24,16,0), (40,1,40,16,0), (64,9,104,32,0), (104,1,24,16,2), (120,1,40,16,2), (144,9,104,32,2), (176,1,24,16,2), (192,1,16+16,8,2)]
RAW, HAR, ECHO = [], {}, []
def q(t, k): # 這份樂譜第二聲部晚了六分之一拍，拉回格子上
    f = round(t % .25, 3); return round((t-.1 if k and min(f, .25-f) > .05 else t)*4)/4
if _f:
    d = json.load(open(_f[0])); R = d['resolution']
    def line(k, a, n):
        B = {}
        for i in ((0,1) if k == 9 else (k,)):
            for x in d['tracks'][i]['notes']:
                t = q(x['time']/R, i)
                if a <= t < a+n and not x.get('is_grace') and x['pitch'] >= (67 if k == 9 else 60 if k == 0 else 71) and x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
        return sorted((t, l, p) for t, (p, l) in B.items())
    for at, k, a, n, u in PARTS:
        L = line(k, a, n); RAW += [(at+t-a, l, p+u-(12 if p+u > 88 else 0)) for t, l, p in L]
        if at >= 104: ECHO += [(at+t-a, max(.3, l), p+u-12, 'low', .46, -.3) for t, l, p in L if t % .5 < .01]
    HAR = cut.build(_f[0], [(at,0,a,n,u) for at,k,a,n,u in PARTS], 1., bar=2)[1]
for c, u in zip(COUNT, (0, 2, 2)): RAW += [(c+2*i+.5*j, .5, p+u) for i in range(4) for j, p in enumerate(((67,72,76,79),(67,72,76,79),(69,74,77,81),(71,74,79,83))[i])]
RAW = sorted(x for x in RAW if x[0] < LAST)
RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW) if i == 0 or b-RAW[i-1][0] > .01]
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 6, 86, 1.)]
HARMONY = [h for h in cut.harmony(HAR, LAST, 2, (38,[54,57,62]), 10) if not any(c <= h[0] < c+8 for c in COUNT)]
for c, u in zip(COUNT, (0, 2, 2)): HARMONY += [[c+2*i, 2, r+u, [x+u for x in k]] for i, (r, k) in enumerate(((48,[52,55,60]),(48,[52,55,60]),(38,[53,57,62]),(43,[53,55,59])))]
HARMONY.sort(key=lambda h: h[0])
TEMPO = [(0,112),(8,118),(54,122),(56,112),(64,122),(94,124),(96,114),(104,126),(134,128),(136,118),(144,128),(176,132),(196,126),(200,104),(210,104)]
LOUD = [(0,.52),(8,.54),(24,.64),(40,.70),(56,.50),(64,.70),(96,.58),(104,.82),(120,.86),(136,.72),(144,.94),(176,1),(200,1),(210,1)]
MOOD = [(0,.3),(56,-.2),(64,.4),(96,-.2),(104,.6),(144,.9),(210,1)]
RESTS = [(205,210)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=16, co=[12,20,32,48,72,80,88,112,128,152,160,168,184,192], sw=[])
SP = [(c+2*i, '>', .25, 1.4) for c in COUNT for i in (0, 2)]+[(c+2*i, '[03]', .5, 1.4) for c in COUNT for i in (1, 3)]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SP, double=(), gap=(.42,.2), hold=.62) if ok(x, .7)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=tuple(b for b in range(8, 200, 4) if not any(c <= b < c+8 for c in COUNT)), gap=(.42,.2), hold=.62) if ok(x, .24)]
CARD = dict(bpm=118, notes=[(b, l, 'vn', .92, p) for b, l, p in ((.5,.2,79),(.75,.2,79),(1,.45,76),(1.5,.45,79),(2,.45,79),(2.5,.2,79),(2.75,.2,79),(3,.45,77),(3.5,.45,79),(4,.45,79),(4.5,.2,79),(4.75,.2,79),(5,.45,76),(5.5,.45,79),(6,.45,83),(6.5,.45,81),(7,.9,79))]+[(q_,.45,'bn',.65,(48,55)[q_%2]) for q_ in range(8)])
