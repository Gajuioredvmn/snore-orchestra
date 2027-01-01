"""第十六關〈公司尾牙〉：威爾第《茶花女》〈飲酒歌〉。老闆只講三分鐘，講到一桌一桌倒下；他一停，大家睡著也鼓掌。

旋律取自公版樂譜（PDMX，公版，管樂合奏）：前奏、男聲主題、合唱、女聲段、最後的大合唱。
一拍＝原譜一小節（3/8），所以拍子都是三等分。
"""
import glob, json
import numpy as np
FILE = '/home/claude/dl/pdx/PDMX/data/Y/G/QmYGUzPRUhQEKTkeVHwGwtqjpM2j3D3WsSv1XVYFCgQmcx.json'
LAST, BEATS = 162, 170
T3 = 1/3
# (放在第幾拍, 聲部, 原譜位置, 幾小節, 升幾度, 原譜偏移)
PLAN = [(2,1,3,10,0), (12,0,37.5,20,12), (34,0,67.5,16,12), (50,0,91.5,17,12), (69,0,214.5,6,0), (75,1,223,3.6,0), (78.6667,0,229,8.4,0), (87,0,37.5,10,12), (97,0,67.5,16,12), (113,0,91.5,17,12), (132,0,241.5,30,0)]


def build():
    d = json.load(open(FILE)); r = d['resolution']; out, har = [], {}
    tr = []
    for t in d['tracks']:
        o = {}
        for x in t['notes']:
            if x.get('is_grace') or x['duration'] < 30: continue
            b = round(x['time']/r, 3)
            if b not in o or x['pitch'] > o[b][0]: o[b] = (x['pitch'], x['duration']/r)
        tr.append(o)
    bars = lambda q: round((q)/1.5, 4)
    for at, k, src, n, up in PLAN:
        for b in sorted(tr[k]):
            if src-.01 <= b < src+n*1.5-.01:
                p, l = tr[k][b]; out.append([round(at+bars(b-src), 4), round(l/1.5, 3), p+up])
        # 和聲：這一小節各聲部的音加起來，對到最像的和弦
        s0 = {75: 223.5, 78.6667: 229}.get(at, src)
        for g in range(int(np.ceil(at-.01)), int(at+n+.01)):
            a = s0+(g-at)*1.5; w = np.zeros(12); low = None
            for t in d['tracks'][:5]:
                for x in t['notes']:
                    b, e = x['time']/r, (x['time']+x['duration'])/r; o = min(e, a+1.5)-max(b, a)
                    if o > .05:
                        w[x['pitch'] % 12] += o*(1.4 if x['pitch'] < 54 else 1)
            kinds = [((0,4,7),1.), ((0,3,7),.97), ((0,4,7,10),.95)]
            if w.sum() < .5: continue
            _, q, c = max(((w[[(q+i) % 12 for i in c]].sum()*v/len(c)**.35, q, c) for q in range(12) for c, v in kinds), key=lambda x: x[0])
            root = 36+q if 36+q >= 38 else 48+q
            har[g] = [g, 1, root if root <= 47 else root-12, sorted({50+((q+i-50) % 12) for i in c})]
    return sorted(out), har


RAW, HAR = build() if glob.glob(FILE) else ([], {})
_s = {}
for b, l, p in RAW:
    if b < LAST-.01: _s[b] = max(_s.get(b, (0, 0)), (p, l))
RAW = [(b, l, p) for b, (p, l) in sorted(_s.items())]
MEL = [(b, max(.1, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b)), p) for i, (b, l, p) in enumerate(RAW)]
END = [(LAST, 6, 70, 1.)]
MEL += [(LAST, 6, 82)]
TEMPO = [(0,66),(2,69),(12,70),(32,72),(34,70),(50,73),(65,75),(67,62),(69,66),(85,68),(87,70),(97,71),(113,74),(129,76),(130,70),(132,74),(142,78),(152,80),(158,76),(161,62),(162,68),(170,68)]
LOUD = [(0,.44),(2,.56),(12,.5),(32,.62),(34,.56),(50,.72),(59,.84),(67,.6),(69,.56),(86,.68),(87,.62),(97,.68),(113,.82),(122,.92),(130,.8),(132,.86),(142,.94),(152,1),(162,1),(170,1)]
MOOD = [(0,.1),(2,.25),(12,.15),(34,.35),(50,.5),(59,.65),(67,.3),(69,.3),(87,.4),(113,.7),(130,.75),(132,.8),(152,1),(162,1),(170,1)]
RESTS = [(67,68.8),(163,170)]
SHIFT = -12
CAST = ('hum', 'low', 'high', 'nose')        # 白工、賈班、季名、錢仁
Bb = [46, [50,53,58]]
HARMONY = [HAR.get(g, [g, 1, *Bb]) for g in range(0, LAST)]+[[LAST, 8, *Bb]]
DUET = dict(ph=10, co=[11,31,49,57,66,86,96,112,129,141,151], sw=[69,132])


def P(h, a=0):          # 主題十小節（三十個八分音符）；> 是轉盤
    if not h: return "a--.123>...2d--.1.2.10.13.20.1" if not a else "d--.210<...1a--.2.1.23.20.13.2"
    return "a--.123>...2d--.1021.0.1.0.3.2" if not a else "d--.210<...1a--.2312.3.2.1.0.1"
def P6(h, at):          # 主題裡的十六分音符
    return [(at+19/3, "1213", T3/2), (at+22/3, "1213", T3/2)] if h else []
def Q8(h, a=0):         # 中段八小節
    if not h: return "0.12.13.21.02.31.2c--1.0" if not a else "3.21.20.12.31.02.1b--2.3"
    return "0.13..3.21.02.3..b--1.02" if not a else "3.20..0.12.31.0..c--2.31"
def Q6(h, at): return [(at+4/3, "1213", T3/2), (at+16/3, "2120", T3/2)] if h else []
def TU(h): return "3.21.20.12.13..1.02.13.2.[03]" if not h else "3.2130012321[03].3023120312.[03]"
def EB(h):              # 女聲段：長音停在最上面
    return (".b---12.31.23.21.02.12.3b--1.21.20.1c--2.30.12.1b---23" if not h else
            ".b---12.31.23.21.02.13.2b--1.31.21.3c--2.30.12.1b---23")
def part(h):
    S = T3; W = (S, S)
    o = [(2, P(h), *W), *P6(h, 2), (12, P(h, 1), *W), *P6(h, 12), (22, P(h)[:-1]+".", *W), *P6(h, 22), (32, "{m}-----", S), (34, Q8(h), S), *Q6(h, 34), (42, Q8(h, 1), S), *Q6(h, 42),
         (50, P(h)[:24]+TU(h), *W), *P6(h, 50), (67, "..{m}---", S), (69, EB(h), S), (87, P(h), *W), *P6(h, 87), (97, Q8(h), S), *Q6(h, 97), (105, Q8(h, 1), S), *Q6(h, 105),
         (113, P(h, 1)[:24]+TU(h), *W), *P6(h, 113), (130, "{m}-----", S), (132, P(h), *W), *P6(h, 132), (142, P(h, 1)[:24], *W), *P6(h, 142)]
    o += [(150, "3[ad]-.[bc]-", S), (152, ".123210[ad]-.[bc]-.123210", S), (158.3333, ("0.1.2.3." if not h else "01230123"), T3 if h else T3), (161, ".", S), (162, "[ad]-----", .5)]
    return o
E, H = part(0), part(1)
CARD = dict(bpm=70, notes=[(0,.3,'bn',.7,46),(.33,.3,'fl',.5,70),(.67,.3,'fl',.5,70),(1,.3,'bn',.7,46),(.67,.3,'fl',.8,77),(1,1.3,'fl',.9,86),(2.33,.3,'fl',.8,77),(2.67,.3,'fl',.85,86),(3,.3,'fl',.85,86),(3.33,.3,'fl',.8,77),(3.67,.3,'fl',.85,86),(4,.33,'fl',.85,86),(4.33,.3,'fl',.8,85),(4.67,.3,'fl',.8,86),(5,1.2,'fl',.95,89),(2,.3,'bn',.7,46),(3,.3,'bn',.7,46),(4,.3,'bn',.7,46),(5,.8,'bn',.75,46)])
