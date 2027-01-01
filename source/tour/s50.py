"""第五十關〈調解室〉：莫札特《安魂曲》〈震怒之日〉（K.626，一七九一年）。

旋律取自公版樂譜（PDMX，合唱加管弦樂十六部）：每一拍最上面的那個聲部。
槌子：兩指一起敲，敲完的下一拍誰都不能出聲。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/d/M/QmdMJZk6*.json')
LAST, BEATS = 240, 252
CUTS = [(0,0,84), (84,92,28), (112,132,24), (136,164,104)]
RAW, HAR = [], {}
if _f:
    d = json.load(open(_f[0])); R = d['resolution']; B = {}
    for k, tr in enumerate(d['tracks']):
        if tr.get('is_drum') or k == 3: continue
        for x in tr['notes']:
            if x.get('is_grace'): continue
            t = round(x['time']/R*4)/4
            if x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    for at, src, n in CUTS:
        L = [(t, *B[t]) for t in sorted(B) if src <= t < src+n]
        for t, p, l in L:
            near = [q for s, q, _ in L if abs(s-t) <= 1.01 and s != t]
            if near and p < max(near)-11: continue
            if p < 60: continue
            RAW.append((at+t-src, l, p if p <= 86 else p-12))
    _, HAR = cut.build(_f[0], [(a,0,s,n,0) for a,s,n in CUTS], 1., bar=4, skip=(3,))
RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
def answer(raw):
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.9:
            h = HAR.get(int(b//4)*4); t = [q for q in range(p-12, p+1) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q >= 57] or [p-12]; c = b+1
            while c < nx-.3: o.append((c, .8, t[int(c-b-1) % len(t)])); c += 1
    return o
MEL = cut.mel(sorted(RAW+answer(RAW)), LAST, 86); END = [(LAST, 6, 86, 1.)]
TEMPO = [(0,128),(8,138),(36,144),(84,146),(112,138),(136,144),(176,148),(192,152),(228,148),(236,126),(240,112),(252,112)]
LOUD = [(0,.72),(16,.66),(36,.78),(64,.72),(84,.86),(112,.64),(136,.78),(176,.88),(192,.96),(212,1),(240,1),(252,1)]
MOOD = [(0,-.9),(84,-.7),(112,-.8),(136,-.6),(192,-.3),(240,-.2),(252,.1)]
RESTS = [(245,252)]
SHIFT = -12
CAST = ('high', 'low', 'nose', 'hum')
HARMONY = cut.harmony(HAR, LAST, 4, (38,[57,62,65]), 12)
DUET = dict(ph=16, co=[10,26,42,58,74,90,106,122,146,162,178,194,210,226], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
GAVEL = [near(b) for b in (12,32,52,80,100,112,132,172,188,204,220)]     # 槌子
ARGUE = [(near(b), s) for b, s in ((40,'0'),(42,'2'),(44,'0'),(46,'2'),(84,'0'),(86,'2'),(88,'0'),(90,'2'))]  # 一句來一句去
SP = [(b, '[13]' if i % 2 else '[12]', .5, 1.95) for i, b in enumerate(GAVEL)]+[(b, s, .5, 1.) for b, s in ARGUE]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=4, special=SP, double=(), gap=(.41,.2), hold=.75) if ok(x, .7)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=4, special=SP, double=tuple(b for b in range(0, 240, 4)), gap=(.41,.2), hold=.75) if ok(x, .45)]
CARD = dict(bpm=144, notes=[(0,1.8,'vn',.95,74),(0,1.8,'vn',.6,65),(4,.9,'vn',.95,76),(5,.9,'vn',.9,73),(6,.9,'vn',.95,74),(2,.4,'vn',.6,69),(2.5,.4,'vn',.6,69),(3,.8,'vn',.7,69)]+[(q*.5,.22,'bn',.7,(38,38,41,45,38,38,41,45,45,45,49,52,38,38)[q]) for q in range(14)])
