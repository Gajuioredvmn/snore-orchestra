"""第四十六關〈清晨的冰宮〉：華德托菲爾〈溜冰圓舞曲〉（一八八二年）。

旋律取自公版樂譜（PDMX，銅管樂隊十八部）：高音短號那一組的最高音，去掉伴奏的第二、第三拍。
長音的時候，旁邊的人用第二、第三拍回她：蹦、恰、恰。她滑過去就跟著滑，跳起來就往上撥，落地一起拍手。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/e/9/Qme9tPW9kN*.json')
LAST, BEATS = 309, 322
CUTS = [(0,0,120,0), (120,120,96,0), (216,24,93,12)]
RAW, HAR = [], {}
if _f:
    d = json.load(open(_f[0])); R = d['resolution']; B = {}
    for k in range(6):
        for x in d['tracks'][k]['notes']:
            t = round(x['time']/R*4)/4
            if t < 264 and x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    for at, src, n, up in CUTS:
        for t in sorted(B):
            if not src <= t < src+n: continue
            p, l = B[t]; q = t % 3
            if t < 120 and q == 1: continue
            if t < 120 and q == 2 and (p == B.get(t-1, (0, 0))[0]): continue
            RAW.append((at+t-src, l, p+(12 if p < 65 and at == 0 and src == 0 and t < 0 else 0)+up))
    _, HAR = cut.build(_f[0], [(a,0,s,n,u) for a,s,n,u in CUTS], 1., bar=3)
RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
MAIN = {round(b, 2) for b, *_ in RAW}
def answer(raw):
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST; h = HAR.get(int(b//3)*3)
        t = [q for q in range(p-9, p+1) if h and q % 12 in {x % 12 for x in h[3]} and q != p and q >= 55] or [p-5]; c = b+1
        while c < nx-.3: o.append((c, .8, t[(int(c-b)-1) % len(t)])); c += 1
    return o
ANS = answer(RAW); MEL = cut.mel(sorted(RAW+ANS), LAST, 82); END = [(LAST, 6, 82, 1.)]
TEMPO = [(0,150),(21,160),(24,166),(72,174),(120,180),(168,186),(213,176),(216,172),(264,180),(300,168),(306,140),(309,126),(322,126)]
LOUD = [(0,.48),(24,.56),(72,.68),(118,.74),(120,.66),(168,.84),(213,.94),(216,.96),(264,1),(309,1),(322,1)]
MOOD = [(0,0),(24,.3),(120,.5),(216,1),(322,1)]
RESTS = [(315,322)]
SHIFT = 0
CAST = ('nose', 'hum', 'high', 'low')
HARMONY = cut.harmony(HAR, LAST, 3, (46,[53,58,62]), 13)
DUET = dict(ph=24, co=[12,36,60,84,108,132,156,180,204,228,252,276], sw=[])
SLIDE = [(30,'>'),(54,'<'),(78,'>'),(102,'<'),(150,'>'),(174,'<'),(222,'>'),(246,'<'),(270,'>'),(294,'<')]   # 滑過去：跟著滑
JUMP = [(42,1),(66,2),(90,1),(114,2),(144,1),(192,2),(210,1),(234,2),(258,1),(282,2)]                          # 跳：往上撥；下一小節落地，一起拍手
SP = [(b, s, .5, 2.6) for b, s in SLIDE]+[(b, '{f%dU}' % l, .5, 2.6) for b, l in JUMP]+[(b+3, '[03]', .5, .9) for b, l in JUMP]+[(LAST, '[ad]------', .5, 5)]
DB = tuple(range(24, 309, 12))
E = auto.chart(MEL, TEMPO, 0, LAST, bar=3, special=SP, double=(), gap=(.60,.2), hold=.95)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=3, special=SP, double=DB, gap=(.60,.2), hold=.95)
CARD = dict(bpm=170, notes=[(0,2.8,'vn',.9,62),(3,1.9,'vn',.9,65),(5,.9,'vn',.9,67),(6,2.8,'vn',.95,67)]+[(b,.8,'bn',.7,p) for b,p in ((0,46),(3,41),(6,39))]+[(b+k,.5,'vn',.45,p) for b,c in ((0,(53,58)),(3,(53,58)),(6,(55,58))) for k in (1,2) for p in c])
