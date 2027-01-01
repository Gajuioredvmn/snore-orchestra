"""第四十二關〈水族館〉：聖桑《動物狂歡節》的〈水族館〉。

旋律取自公版樂譜（PDMX，八部）：長笛唱主旋律，鐘琴在後半拍回一聲；往下滑的泡泡。
海獺睡覺會牽手，怕漂走：兩隻一起按住，才漂不開。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/U/i/QmUiw1eTW8SnTXTWNXV6tFX4voUR8GvWYjSNJ797U3hytS.json'
LAST, BEATS = 130, 138
CUTS = [(2,0,48), (50,96,32), (82,48,48)]
if glob.glob(FILE):
    FL, HAR = cut.build(FILE, [(a,0,s,n,0) for a,s,n in CUTS], 1., bar=2, skip=(1,))
    o = {}
    for b, l, p in FL:
        b = round(b*2)/2; o[b] = (l, p)
    for b, (l, p) in sorted(o.items()):           # 鐘琴：後半拍，高一個八度（太高就同音）
        if l <= 1.05 and b+.5 not in o: o[b+.5] = (.5, p+12 if p+12 <= 86 else p)
    d = json.load(open(FILE)); R = d['resolution']
    for at, src, n in ((34,32,8), (42,40,8), (114,80,8), (122,88,8)):   # 泡泡一路往下：每半拍取一個音，快的取四分之一拍
        T = [(x['time']/R, x['pitch']) for k in (2, 3) for x in d['tracks'][k]['notes'] if src <= x['time']/R < src+n]
        for i in range(int(n*4)):
            c = src+i*.25; q = [p for t, p in T if c-.02 <= t < c+.2]
            if not q or (i % 4 == 3): continue
            p = max(q)
            while p > 86: p -= 12
            o[at+i*.25] = (.25, p)
    for b in (b for b in list(o) if 74 <= b < 82): pass
    RAW = [(b, l, p) for b, (l, p) in sorted(o.items()) if b < LAST-.01]
else: RAW, HAR = [], {}
def answer(raw):
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.2: h = HAR.get(int(b//2)*2); t = [q for q in range(p-3, p+13) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q <= 84] or [p+12]; o += [(b+.5+.5*k, .5, t[k % len(t)]) for k in range(int((nx-b-.6)/.5)+1) if b+.5+.5*k < nx-.3]
    return sorted(raw+o)
RAW = answer(RAW)
MEL = cut.mel(RAW, LAST, 81)
END = [(LAST, 6, 81, 1.)]
TEMPO = [(0,68),(2,74),(34,80),(50,76),(66,82),(82,84),(114,90),(126,84),(130,68),(138,68)]
LOUD = [(0,.40),(2,.48),(34,.62),(50,.54),(66,.70),(80,.60),(82,.86),(98,.92),(114,1),(130,1),(138,1)]
MOOD = [(0,-.1),(34,.2),(50,-.2),(82,.5),(114,.8),(138,1)]
RESTS = [(133,138)]
SHIFT = -12
CAST = ('hum', 'nose', 'high', 'low')        # 阿浪、貝貝、小石、海爺
Am = (45,[52,57,60])
HARMONY = cut.harmony(HAR, LAST, 2, (45,[52,57,61]), 8)
DUET = dict(ph=16, co=[10,26,42,58,74,90,106,122], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
# 要漂走了（拍子, 幾拍, 哪一對）：兩隻一起按住
DRIFT = [(near(b), n, k) for b, n, k in ((10,2.5,0),(18,2.5,1),(30,3,0),(50,2.5,1),(58,2.5,0),(70,3,1),(90,2.5,0),(98,2.5,1),(110,3,0),(126,3,1))]
SP = [(b, ('[ab]', '[cd]')[k]+'-'*int(n*2-1), .5, n+.4) for b, n, k in DRIFT]+[(LAST, "[ad]------", .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SP, double=(), gap=(.40,.2), hold=.70)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=(2,14,22,26,34,42,54,62,66,74,82,86,94,102,106,114,118,122), gap=(.40,.2), hold=.70)
CARD = dict(bpm=76, notes=[(b, .9, 'vn', .85, p) for b, p in ((0,76),(1,75),(2,76),(3,75),(4,76))]+[(b+.5, .4, 'ob' if 0 else 'vn', .6, p+12-12) for b, p in ((0,76),(1,75),(2,76),(3,75))]+[(5,1.6,'vn',.9,69),(0,2,'bn',.6,45),(2,2,'bn',.6,41),(4,2,'bn',.6,45)])
