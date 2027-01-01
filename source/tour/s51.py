"""第五十一關〈牙醫〉：帕格尼尼〈鐘〉（第二號小提琴協奏曲第三樂章，一八二六年），照李斯特一八五一年的鋼琴改編。

主題自己照樂譜抄；最後一段八度取自公版樂譜（PDMX，鋼琴）。
高音一直抖的地方是鑽子：按住，左右搓。鑽子停了，才輪到打呼。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/P/8/QmP8Ko6i*.json')
TH = [[75,76,75,73,71,71, 70,68,67,68,70,63], [75,75,75,73,71,71, 70,68,67,68,70,63]]
INTRO, TR = 4, ((52, 12), (88, 12)); CD = 100; LAST, BEATS = 174, 184
RAW, ECHO, HAR = [(0,.5,75),(.5,.5,87-12),(1,.5,75),(1.5,.5,75),(2,1,75),(3,.5,75),(3.5,.5,75)], [], {}
def theme(at, up=0, bell=0, trip=0, n=4):
    for k in range(n):
        for i, p in enumerate(TH[k % 2]):
            b = at+6*k+i*.5
            if trip: RAW.extend([(b, .25, p+up), (b+.25, .25, p+up-(12 if i % 2 else 0) if p+up-12 >= 60 else p+up)])
            else:
                RAW.append((b, .5 if not bell else .25, p+up)); bell and RAW.append((b+.25, .25, 75 if p+up != 75 else 87-12+(0)))
theme(4, 0, 0, 0, 2); theme(16, 0, 1, 0, 2); theme(28, 12, 0, 0, 2); theme(40, 12, 0, 1, 2)
def trill(at, n):
    for i in range(int(n*4)): RAW.append((at+i*.25, .25, (75, 76)[i % 2] if i % 16 < 12 else (80, 79)[i % 2]))
    for k in range(n//6):
        for i, p in enumerate(TH[k % 2]): ECHO.append((at+6*k+i*.5, .5, p-12, 'low', .42, -.3))
for a, n in TR: trill(a, n)
theme(64, 0, 1, 0, 2); theme(76, 12, 0, 1, 2)
C_ = []
if _f:
    d = json.load(open(_f[0])); R = d['resolution']; B = {}
    for x in d['tracks'][0]['notes']:
        t = round(x['time']/R*4)/4
        if x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    C_ = [(CD+t-311, l, p if p <= 87 else p-12) for t, (p, l) in sorted(B.items()) if 311 <= t < 385 and CD+t-311 < LAST and p >= 63]
    _, HAR = cut.build(_f[0], [(CD-1, 0, 310, 75, 0)], 1., bar=3)
RAW = sorted(RAW+[(b, l, p if p <= 86 else p-12) for b, l, p in C_]); RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
MEL = cut.mel(RAW, LAST, 80); END = [(LAST, 6, 80, 1.)]
V, V7, I = (39,[55,58,63]), (39,[55,58,61]), (44,[56,59,63])
HARMONY = [[0, 2, *I], [2, 2, *V]]+[[b+1.5*i, 1.5, *(V, V7, I, V)[i]] for b in range(4, CD, 6) for i in range(4)]
HARMONY += [[g, 3, *HAR[g][2:]] if g in HAR else [g, 3, *I] for g in range(CD-1+(0), LAST, 3) if g >= CD]+[[LAST, 10, *I]]
HARMONY = sorted([h for h in HARMONY if h[0] < CD]+[[CD, 2, *V]]+[h for h in HARMONY if h[0] >= CD+2], key=lambda h: h[0])
TEMPO = [(0,92),(4,100),(28,106),(52,104),(64,108),(88,106),(100,98),(112,112),(124,116),(150,124),(168,120),(172,104),(174,100),(184,100)]
LOUD = [(0,.44),(4,.50),(28,.62),(52,.66),(64,.70),(76,.76),(88,.80),(100,.64),(113,.84),(124,.96),(146,1),(174,1),(184,1)]
MOOD = [(0,-.5),(28,-.4),(52,-.8),(64,-.4),(88,-.8),(100,-.4),(124,0),(150,.4),(184,.6)]
RESTS = [(179,184)]
SHIFT = 0
CAST = ('high', 'nose', 'low', 'hum')
DUET = dict(ph=12, co=[10,22,34,46,70,82,106,118,130,142,154,166], sw=[])
DRILL = [(a+b, 3) for a, n in TR for b in (0, 4, 8)]     # 鑽子：按住搓
SPIT = [51, 87, 99]                                       # 漱口：兩指
SP = [(b, 'r'+'-'*int(n*4-1), .25, n+.9) for b, n in DRILL]+[(b, '[03]', .5, .9) for b in SPIT]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
_e = [auto.chart(MEL, TEMPO, 0, LAST, bar=3, special=SP, double=(), gap=(g,.2), hold=.75) for g in (.44, .26)]
fast = lambda b: 22 <= b < 28 or 46 <= b < 51 or 82 <= b < 87 or 130 <= b < 142 or 154 <= b < 168
E = [x for x in _e[0] if not fast(x[0]) and ok(x, .7)]+[x for x in _e[1] if fast(x[0]) and ok(x, .7)]; E.sort(key=lambda x: x[0])
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=3, special=SP, double=tuple(range(4, 174, 3)), gap=(.44,.2), hold=.75) if ok(x, .45)]
CARD = dict(bpm=104, notes=[(i*.5, .45, 'vn', .95, p) for i, p in enumerate(TH[0])]+[(i*.5+.25, .2, 'vn', .5, 87) for i in range(11)]+[(b,.9,'bn',.6,p) for b,p in ((0,51),(1.5,51),(3,44),(4.5,51))])
