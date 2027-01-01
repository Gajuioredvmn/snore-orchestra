"""第四十八關〈牧場〉：巴赫〈羊兒可以安詳地吃草〉（BWV 208，一七一三年）。第六章大合奏。

旋律取自公版樂譜（PDMX，女高音＋鋼琴）：人聲是主旋律，兩支木笛的伴奏填在人聲休息和拉長音的地方。
數羊：點一下，一隻羊跳過柵欄。最後一遍升一個全音。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/c/d/QmcdmAcyQK*.json')
LAST, BEATS = 144, 154
CUTS = [(0,0,16,0,1), (16,16,48,0,0), (64,80,24,0,0), (88,104,8,0,1), (96,16,48,2,0)]   # 最後一格：只有木笛
OBOE = [(0,0,16,0), (16,16,16,0), (64,80,16,0), (88,104,8,0), (96,16,16,2), (112,16,16,2)]
V, OB, HAR = [], [], {}
if _f:
    d = json.load(open(_f[0])); R = d['resolution']
    def tr(k):
        B = {}
        for x in d['tracks'][k]['notes']:
            t = round(x['time']/R*8)/8
            if x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
        return B
    T0, T1 = tr(0), tr(1)
    for at, s, n, up, only in CUTS:
        if not only: V += [(at+t-s, l, p+up) for t, (p, l) in sorted(T0.items()) if s <= t < s+n]
    for at, s, n, up in OBOE: OB += [(at+t-s, l, p+up) for t, (p, l) in sorted(T1.items()) if s <= t < s+n and p >= 69 and (t*4) % 1 < .01]
    _, HAR = cut.build(_f[0], [(a,1,s,n,u) for a,s,n,u,_ in CUTS], 1., bar=2)
V = [(b, min(l, (V[i+1][0] if i+1 < len(V) else LAST)-b), p) for i, (b, l, p) in enumerate(V)]
sing = lambda b: any(x-.13 < b < x+l-.13 for x, l, _ in V)
FREE = [(b, l, p if p <= 86 else p-12) for b, l, p in OB if not sing(b)]; BUSY = [(b, l, p if p <= 86 else p-12) for b, l, p in OB if sing(b) and not any(abs(b-x) < .2 for x, *_ in V)]
RAW = sorted(V+FREE)
def answer(raw):
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.6:
            h = HAR.get(int(b//2)*2); t = [q for q in range(p-5, p+13) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q <= 84] or [p+12]; o += [(b+.75+.5*k, .5, t[k % len(t)]) for k in range(int((nx-b-.8)/.5)+1) if b+.75+.5*k < nx-.3]
    return o
MEL = cut.mel(sorted(RAW+answer(RAW)), LAST, 84); END = [(LAST, 6, 84, 1.)]
ECHO = [(b, l, p, 'high', .36, .4) for b, l, p in BUSY]+[(b, l, p-12, 'low', .34, -.5) for b, l, p in V if b >= 96]+[(b, l, p-5 if (p-5) % 12 in (0,2,4,5,7,9,11) else p-3, 'nose', .26, -.2) for b, l, p in V if b >= 112]
TEMPO = [(0,66),(16,70),(64,72),(88,70),(96,74),(128,72),(140,64),(144,60),(154,60)]
LOUD = [(0,.46),(16,.56),(48,.66),(64,.64),(86,.72),(88,.66),(96,.90),(112,1),(144,1),(154,1)]
MOOD = [(0,.3),(64,0),(88,.3),(96,.9),(154,1)]
RESTS = [(150,154)]
SHIFT = -12
CAST = ('nose', 'hum', 'high', 'low')
HARMONY = cut.harmony(HAR, LAST, 2, (48,[52,55,60]), 10)
DUET = dict(ph=8, co=[12,20,28,36,44,52,68,76,92,100,108,116,124,132], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
RUN = [(near(b), d) for b, d in ((14,'>'),(46,'<'),(62,'>'),(94,'<'),(110,'>'),(126,'<'))]   # 羊群跑過去
SP = [(b, d, .5, 1.95) for b, d in RUN]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=4, special=SP, double=(), gap=(.40,.2), hold=.80) if ok(x, .45)]
HM = sorted(MEL+[x for x in BUSY])
H = [x for x in auto.chart(HM, TEMPO, 1, LAST, bar=4, special=SP, double=tuple(range(16,144,4)), gap=(.40,.195), hold=.95) if ok(x, .22)]
CARD = dict(bpm=72, notes=[(0,.9,'vn',.95,70),(1,.45,'vn',.9,74),(1.5,.45,'vn',.9,72),(2,1.4,'vn',.95,72),(3.5,.45,'vn',.85,74),(4,.9,'vn',.95,75)]+[(q,.45,'bn',.6,p) for q,p in ((0,46),(.5,46),(1,45),(1.5,45),(2,43),(2.5,43),(3,41),(3.5,41),(4,39))])
