"""第四十關〈搶頭香〉大合奏：奧芬巴哈〈天堂與地獄〉序曲的快步舞（康康舞）。

旋律取自公版樂譜（PDMX，鋼琴獨奏）：跑步的主題、越來越急、康康、再跑一次、最後衝刺。
這一章學過的全部用上：鑼（兩指）、上菜（一直點）、輪流（從左到右）、翻筋斗（甩）、寫字（滑）。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/W/7/QmW7D4FJMN74Yigu1WjuvePuqWLNr1zeajGirhz7W2qoVd.json'
LAST, BEATS = 249, 257
PLAN = [(4,0,30.5,66,0), (70,0,96.5,14,0), (84,0,110.5,61,0), (145,0,171.5,45,0), (190,0,380.5,59,0)]
if glob.glob(FILE):
    RAW, HAR = cut.build(FILE, PLAN, 1., bar=2)
    RAW = [(b, l, p-12 if p > 88 else p) for b, l, p in RAW if b < LAST-.01 and p >= 67 and (b*2) % 1 < .01]
    RAW = [x for i, x in enumerate(RAW) if not (i and x[2] < RAW[i-1][2]-7 and x[0]+.01 < RAW[i-1][0]+RAW[i-1][1]) and not (x[0] >= 190 and (x[0]*2) % 1 > .01 and i+1 < len(RAW) and RAW[i+1][0]-x[0] < .3 and x[2] < 76)]
else: RAW, HAR = [], {}
def answer(raw):                                  # 長音底下接著跑
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > .9: h = HAR.get(int(b//2)*2); t = [q for q in range(p-10, p-2) if h and q % 12 in {x % 12 for x in h[3]}] or [p-5]; o += [(b+.5, .5, t[-1])]+[(b+c, .5, t[int(c*2) % len(t)]) for c in (1, 1.5) if nx-b > c+.4]
    return sorted(raw+o)
RAW = answer(RAW)
MEL = cut.mel(RAW, LAST, 79)
END = [(LAST, 6, 79, 1.)]
TEMPO = [(0,128),(4,138),(36,142),(70,138),(82,150),(84,148),(116,150),(144,148),(146,144),(178,150),(190,154),(222,160),(244,152),(249,126),(257,126)]
LOUD = [(0,.44),(4,.52),(36,.62),(70,.58),(83,.84),(84,.86),(116,.90),(144,.84),(146,.62),(170,.74),(189,.92),(190,1),(249,1),(257,1)]
MOOD = [(0,.3),(70,.4),(84,.9),(146,.5),(190,1),(257,1)]
RESTS = [(252,257)]
SHIFT = -12
CAST = ('nose', 'deep', 'low', 'hum')        # 何平安、羅大聲、金有準、鍾元
HARMONY = cut.harmony(HAR, LAST, 2, (43,[50,55,59]), 8)
DUET = dict(ph=16, co=[12,28,44,60,76,92,108,124,140,156,172,188,204,220,236], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL})
near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
GONG = [near(b) for b in (12,20,28,36,44,52,60,68,148,156,164,172,180,198,206,214,222,230,238)]
DRUM = [72, 186]                                  # 擂鼓：一直點
TURN = (84, 124)                                  # 輪流
FLIP = [(near(b), l, d) for b, l, d in ((126,1,'L'),(132,2,'R'),(138,0,'L'),(143,3,'R'),(152,2,'R'),(168,1,'L'),(210,2,'R'),(226,1,'L'),(242,2,'R'))]
SLIDE = [(near(b), d) for b, d in ((32,'>'),(64,'<'),(176,'>'),(194,'>'),(218,'<'),(234,'>'))]
C2 = ('03', '12', '02', '13')
SP = [(b, '{m}------', .5, 4.2) for b in DRUM]+[(b, f'[{C2[i % 4]}]', .5, .9) for i, b in enumerate(GONG)]+[(b, '{f%d%s}' % (l, d), .5, .9) for b, l, d in FLIP]+[(b, d, .5, 2.2) for b, d in SLIDE]+[(LAST, "[ad]------", .5, 5)]
def clean(sp):
    o = []; z = -9
    for x in sorted(sp, key=lambda x: x[0]):
        if x[0] < z-.02: continue
        o.append(x); z = x[0]+x[3]
    return o
SP = clean(SP)
def make(h):
    L = auto.chart(MEL, TEMPO, h, LAST, bar=2, special=SP, double=(8,40,48,86,94,102,110,118,196,204,212,220,228,236) if h else (86,102,118), gap=(.40,.2), hold=.62); o = []; n = 0
    for b, s, st in L:
        if TURN[0] <= b < TURN[1] and len(s) == 1 and s in '0123': s = str(n % 4); n += 1
        o.append((b, s, st))
    return o
E, H = make(0), make(1)
CARD = dict(bpm=150, notes=[(0,.95,'vn',.95,74),(1,.95,'vn',.9,74),(2,.45,'vn',.85,74),(2.5,.45,'vn',.85,76),(3,.45,'vn',.85,71),(3.5,.45,'vn',.85,72),(4,.95,'vn',.95,69),(5,.95,'vn',.9,69),(6,.45,'vn',.85,69),(6.5,.45,'vn',.85,72),(7,.45,'vn',.85,71),(7.5,.45,'vn',.85,69),(8,1.6,'vn',.95,67)]+[(q,.45,'bn',.7,(43,50)[q%2]) for q in range(9)])
