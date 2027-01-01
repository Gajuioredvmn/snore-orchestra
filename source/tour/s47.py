"""第四十七關〈礦坑〉：穆索斯基〈荒山之夜〉（一八六七年，林姆斯基－高沙可夫一八八六年版）。

旋律取自公版樂譜（PDMX，二十二部）：每一拍最上面的那個聲部。管樂喊過來、弦樂跑過去。
頭燈掃到誰，就輪到誰；有人突然沒有聲音，要一直點，把他搖起來。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/d/C/QmdC7ZVV*.json')
LAST, BEATS = 268, 280
CUTS = [(0,116,16), (16,264,40), (56,344,36), (92,388,32), (124,420,56), (180,532,88)]
RAW, HAR = [], {}
if _f:
    d = json.load(open(_f[0])); R = d['resolution']; B = {}
    for k, tr in enumerate(d['tracks']):
        if tr.get('is_drum') or k in (17, 18, 19, 20): continue
        for x in tr['notes']:
            t = round(x['time']/R*4)/4
            if x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    for at, src, n in CUTS:
        L = [(t, *B[t]) for t in sorted(B) if src <= t < src+n]
        for i, (t, p, l) in enumerate(L):
            near = [q for s, q, _ in L if abs(s-t) <= 1.01 and s != t]
            if near and p < max(near)-11 and l < 1: continue      # 中間跳下去的伴奏不要
            if p < 57: continue
            RAW.append((at+t-src, l, p if p <= 86 else p-12))
    _, HAR = cut.build(_f[0], [(a,0,s,n,0) for a,s,n in CUTS], 1., bar=4, skip=(17,18,19,20))
RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
def answer(raw):
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.9:
            h = HAR.get(int(b//4)*4); t = [q for q in range(p-12, p+1) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q >= 55] or [p-12]; c = b+1
            while c < nx-.3: o.append((c, .8, t[int(c-b-1) % len(t)])); c += 1
    return o
MEL = cut.mel(sorted(RAW+answer(RAW)), LAST, 81); END = [(LAST, 6, 81, 1.)]
TEMPO = [(0,150),(16,164),(56,168),(92,172),(124,168),(172,176),(180,180),(228,184),(260,176),(265,140),(268,120),(280,120)]
LOUD = [(0,.56),(16,.62),(56,.74),(92,.84),(124,.70),(172,.84),(180,.94),(228,1),(268,1),(280,1)]
MOOD = [(0,-.7),(56,-.5),(124,-.4),(180,-.1),(228,.3),(280,1)]
RESTS = [(273,280)]
SHIFT = -12
CAST = ('low', 'nose', 'hum', 'high')
HARMONY = cut.harmony(HAR, LAST, 4, (45,[57,61,64]), 12)
DUET = dict(ph=16, co=[8,24,40,60,76,96,112,128,144,160,184,200,216,232,248], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
CART = [(near(b), d) for b, d in ((30,'>'),(70,'<'),(108,'>'),(152,'<'),(196,'>'),(236,'<'))]
SHAKE = [88, 172]                                  # 沒有聲音：一直點
SP = [(b, d, .5, 2.4) for b, d in CART]+[(b, '{m}------', .5, 4.) for b in SHAKE]+[(LAST, '[ad]------', .5, 5)]
DB = tuple(b for b in range(16, 268, 4) if not any(abs(b-c) < 3 for c, _ in CART))
_e = [auto.chart(MEL, TEMPO, 0, LAST, bar=4, special=SP, double=(), gap=(g,.2), hold=.75) for g in (.44, .32)]
E = [x for x in _e[0] if not 180 <= x[0] < LAST-1]+[x for x in _e[1] if 180 <= x[0] < LAST-1]; E.sort(key=lambda x: x[0])
H = auto.chart(MEL, TEMPO, 1, LAST, bar=4, special=SP, double=DB, gap=(.44,.2), hold=.75)
def ok(x, w): return not any(.05 < b-x[0] < w for b, *_ in SP)
E, H = [x for x in E if ok(x, .7)], [x for x in H if ok(x, .45)]
CARD = dict(bpm=164, notes=[(b,.9 if b%2 == 0 else .45,'vn',.95,p) for b,p in ((0,69),(1,64),(2,65),(2.5,64),(3,62),(3.5,64),(4,65),(5,67),(6,69))]+[(q,.45,'bn',.75,p) for q,p in ((0,45),(1,45),(2,45),(3,45),(4,38),(5,43),(6,45),(7,45))])
