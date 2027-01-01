"""第五十二關〈消防隊寢室〉：比才〈鬥牛士之歌〉（《卡門》，一八七五年），前面接同一齣的序曲。

旋律取自公版樂譜（PDMX）：序曲是鋼琴版，副歌是長笛版。
警鈴一響，順序固定：兩指按鈴、四個人一個一個把衣服撥上去、最後滑下桿子。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_o = glob.glob('/home/claude/dl/pdx/PDMX/data/c/e/QmceUd7T*.json'); _t = glob.glob('/home/claude/dl/pdx/PDMX/data/e/x/QmexDKqv*.json')
LAST, BEATS = 204, 214
BELL = [36, 92, 132]
RAW, HAR, ECHO = [(0,.5,67),(.5,.5,67),(1,.5,67),(1.5,.5,71),(2,.5,74),(2.5,.5,71),(3,1,79)], {}, []
def top(f, tr=0):
    d = json.load(open(f)); R = d['resolution']; B = {}
    for x in d['tracks'][tr]['notes']:
        t = round(x['time']/R*4)/4
        if not x.get('is_grace') and x['pitch'] >= 60 and x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    return sorted((t, l, p) for t, (p, l) in B.items())
def put(L, at, src, n, up): return [(at+t-src, l, p+up) for t, l, p in L if src <= t < src+n]
MARCH = [(4,0,32,-9), (100,0,32,-4), (188,0,16,-4)]
TOR = [(44,0,48,0), (140,0,48,5)]
if _o and _t:
    A, T_ = top(_o[0]), top(_t[0])
    for at, s, n, u in MARCH: RAW += put(A, at, s, n, u)
    for at, s, n, u in TOR:
        q = put(T_, at, s, n, u); RAW += q
        if at > 100: ECHO += [(b, max(.3, min(2, l)), p-12, 'low', .5, -.35) for b, l, p in q]
    HAR.update(cut.build(_o[0], [(a,0,s,n,u) for a,s,n,u in MARCH], 1., bar=2)[1]); HAR.update(cut.build(_t[0], [(a,0,s,n,u) for a,s,n,u in TOR], 1., bar=2)[1])
for b in BELL: RAW += [(b+i*.5, .5, (79, 76)[i % 2]) for i in range(4)]+[(b+2+i*.5, .5, p) for i, p in enumerate((67,71,74,77,71,74,77,79,74,77,79,83))]
RAW = sorted(x for x in RAW if x[0] < LAST)
# 長音的尾巴補上和弦音，副歌才不會空掉
def chord(b): h = HAR.get(int(b//2)*2) or HAR.get(int(b//4)*4); return sorted({q+12*o for q in h[3] for o in (0, 1)}) if h else []
add = []
for i, (b, l, p) in enumerate(RAW[:-1]):
    g = RAW[i+1][0]-b
    if g >= 1 and (44 <= b < 92 or 140 <= b < 188):
        C = [q for q in chord(b) if q < p-1]
        if C:
            k = int(g/.5)-1
            for j in range(k): add.append((b+.5*(j+1), .5, C[-1-(j % min(3, len(C)))]))
RAW = sorted(RAW+add); RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
MEL = cut.mel(RAW, LAST, 77); END = [(LAST, 6, 77, 1.)]
G7 = (43,[53,59,62])
HARMONY = [h for h in cut.harmony(HAR, LAST, 2, (41,[53,57,60]), 10) if not any(b <= h[0] < b+8 for b in BELL) and h[0] >= 4]
HARMONY = sorted(HARMONY+[[0,2,48,[55,60,64]],[2,2,*G7]]+[[b+i*2, 2, *(G7 if b < 132 else (48,[52,58,60,64][:4]))] for b in BELL for i in range(4)], key=lambda h: h[0])
TEMPO = [(0,124),(36,130),(44,112),(90,108),(92,132),(100,130),(132,138),(140,116),(184,112),(188,136),(200,134),(204,104),(214,104)]
LOUD = [(0,.60),(4,.64),(36,.74),(44,.58),(76,.70),(92,.80),(100,.78),(132,.90),(140,.92),(160,1),(204,1),(214,1)]
MOOD = [(0,.4),(36,-.2),(44,.3),(92,-.2),(100,.5),(132,-.2),(140,.9),(214,1)]
RESTS = [(209,214)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=16, co=[12,20,28,52,60,68,76,84,108,116,124,148,156,164,172,180,196], sw=[])
SP = []
for b in BELL: SP += [(b, '[12]', .5, 1.9)]+[(b+2+i, '{f%dU}' % i, .5, .95) for i in range(4)]+[(b+6, '>', .25, 1.9)]
SP += [(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SP, double=(), gap=(.42,.2), hold=.62) if ok(x, .7)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=tuple(range(4,36,4))+tuple(range(44,92,4))+tuple(range(100,132,4))+tuple(range(140,204,4)), gap=(.42,.2), hold=.62) if ok(x, .4)]
CARD = dict(bpm=116, notes=[(b, l, 'vn', .92, p) for b, l, p in ((0,.95,79),(1,.7,81),(1.75,.2,79),(2,.95,76),(3,.95,76),(4,.7,76),(4.75,.2,74),(5,.7,76),(5.75,.2,77),(6,1.9,76))]+[(q,.45,'bn',.65,(48,55)[q%2]) for q in range(8)])
