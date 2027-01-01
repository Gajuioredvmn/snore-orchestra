"""第四十四關〈貓咪旅館〉：〈貓的二重唱〉（傳羅西尼，一八二五年出版，實際是取他的歌劇旋律拼成的）。

旋律取自公版樂譜（PDMX，兩部人聲）：低聲部在左邊兩隻，高聲部在右邊兩隻，一搭一唱；同時唱就兩邊一起。
尾巴會掉到隔壁的臉上，往旁邊撥開。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/R/E/QmREFTQcA6*.json')
LAST, BEATS = 210, 220
CUTS = [(2,4,28), (30,80,32), (62,112,4), (66,116,29.5), (96,145.5,113.9)]
V = [[], []]; HAR = {}
if _f:
    for k in (0, 1):
        L, _ = cut.build(_f[0], [(a,1-k,s,n,0) for a,s,n in CUTS], 1., bar=2); V[k] = [(round(b,2), l, p) for b, l, p in L if b < LAST-.01 and l > .1]
    _, HAR = cut.build(_f[0], [(a,0,s,n,0) for a,s,n in CUTS], 1., bar=2)
def fill(L): # 接到下一個音
    return [(b, min(l, (L[i+1][0] if i+1 < len(L) else LAST)-b), p) for i, (b, l, p) in enumerate(L)]
V = [fill(v) for v in V]
def sung(v, b): return any(x-.02 <= b < x+l-.06 for x, l, _ in v)
top = {b: (l, p, 0) for b, l, p in V[0]}        # 主旋律：兩部同時就取高的；另一部進合唱
ECHO = []
for b, l, p in V[1]:
    if b in top:
        q = top[b]
        if p >= q[1]: ECHO.append((b, q[0], q[1], 'nose', .44, -.5)); top[b] = (l, p, 1)
        else: ECHO.append((b, l, p, 'high', .44, .5))
    else: top[b] = (l, p, 1)
RAW = sorted((b, l, p) for b, (l, p, _) in top.items())
def answer(raw): # 長音：另一邊的貓回一聲
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.9:
            h = HAR.get(int(b//2)*2); t = [q for q in range(p-5, p+13) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q <= 84] or [p+12]
            o += [(b+1+.5*k, .5, t[k % len(t)]) for k in range(int((nx-b-1)/.5)) if b+1+.5*k < nx-.3]
    return o
ANS = answer(RAW); RAW = sorted(RAW+ANS); MEL = cut.mel(RAW, LAST, 77); END = [(LAST, 6, 77, 1.)]
TEMPO = [(0,104),(2,112),(30,118),(58,110),(66,100),(94,92),(96,118),(112,124),(160,128),(200,124),(206,104),(210,92),(220,92)]
LOUD = [(0,.42),(2,.50),(30,.62),(58,.72),(66,.62),(92,.72),(96,.76),(128,.84),(150,.92),(152,.96),(180,1),(210,1),(220,1)]
MOOD = [(0,-.4),(30,-.2),(66,.3),(96,.7),(152,1),(220,1)]
RESTS = [(214,220)]
SHIFT = 0
CAST = ('nose', 'hum', 'high', 'high')
HARMONY = cut.harmony(HAR, LAST, 2, (41,[53,57,60]), 10)
DUET = dict(ph=16, co=[14,30,46,62,78,94,112,128,144,160,176,192], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
TAILS = [(near(b), l, d) for b, l, d in ((13,1,'L'),(27,2,'R'),(41,0,'L'),(53,3,'R'),(64,1,'L'),(77,2,'R'),(90,0,'L'),(109,3,'R'),(125,1,'L'),(139,2,'R'),(149,0,'L'),(163,3,'R'),(177,1,'L'),(191,2,'R'))]
SP = [(b, '{f%d%s}' % (l, d), .5, .95) for b, l, d in TAILS]+[(LAST, '[bc]------', .5, 5)]
SIDE = {}                                       # 每個音是哪一邊唱的
for k in (0, 1):
    for b, l, p in V[k]: SIDE.setdefault(b, set()).add(k)
for b, l, p in ANS: s_ = [k for k in (0, 1) if sung(V[k], b)]; SIDE.setdefault(b, set()).add(1-s_[0] if len(s_) == 1 else int(b*2) % 2)
def make(h):
    t = auto.clock(TEMPO); out = []
    for k in (0, 1):                            # 左兩道、右兩道各自排
        m = sorted([x for x in V[k]]+[x for x in ANS if k in SIDE[x[0]]]); L = auto.chart(m, TEMPO, h, LAST, bar=2, special=SP, double=(), gap=(.40,.2), hold=.62); pl = 0
        for b, s, st in L:
            if s[0] in '{[': continue
            c = s[0]; v = '0123'.index(c) if c in '0123' else 'abcd'.index(c); ln = v//2; near_ = [x for x in out if x[3] == k and t(b)-t(x[0]) < .42]
            if near_ and near_[-1][4] == ln and c in '0123' and h: ln = 1-ln
            z = b+(len(s)-1)*st if len(s) > 1 else b; n = k*2+ln; out.append([b, ('0123' if c in '0123' else 'abcd')[n]+s[1:], st, k, ln, z])
    out.sort(key=lambda x: (x[0], x[3])); keep = []; g = .2 if h else .40
    for i, x in enumerate(out):                 # 兩邊撞在一起：同時的變成一起按；差一點點的讓先唱的
        if not keep: keep.append(x); continue
        y = keep[-1]; d = t(x[0])-t(y[0])
        if d < .01:
            if len(x[1]) == 1 and len(y[1]) == 1: y[1] = f'[{y[1]}{x[1]}]'; y[4] = 9
            elif len(y[1]) == 1 and y[3] != x[3]: keep[-1] = x
            continue
        if d < g-.004: continue
        hl = [q for q in keep[-4:] if q[5] > x[0]-.02 and q[5] > q[0]]
        if hl and (not h or len(x[1]) > 1 or any(q[3] == x[3] for q in hl)): continue
        if any(-.01 < t(q[0])-t(x[0]) < g-.004 or -.01 < t(x[0])-t(q[0]) < g-.004 for q in SP): continue
        keep.append(x)
    return sorted([(b, s, st) for b, s, st, *_ in keep]+[(b, s, st) for b, s, st, _ in SP], key=lambda x: x[0])
E, H = make(0), make(1)
CARD = dict(bpm=122, notes=[(.0,.45,'vn',.9,69),(.5,.45,'vn',.9,64),(1,.45,'vn',.9,65),(1.5,.45,'vn',.9,62),(2,.22,'vn',.9,64),(2.25,.22,'vn',.9,65),(2.5,.9,'vn',.9,67),(4.25,.22,'vn',.9,72),(4.5,.22,'vn',.9,71),(4.75,.22,'vn',.9,72),(5,.22,'vn',.9,69),(5.25,.22,'vn',.9,70),(5.5,.22,'vn',.9,67),(5.75,.22,'vn',.9,69),(6,1.2,'vn',.95,65)]+[(q,.45,'bn',.7,p) for q,p in ((0,41),(1,48),(2,40),(3,48),(4,40),(5,48),(6,41))])
