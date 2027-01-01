"""第四十九關〈升旗典禮〉：老約翰・史特勞斯〈拉德茨基進行曲〉（一八四八年）。

旋律取自公版樂譜（PDMX，長笛、豎笛三部）：每一拍最上面的那個聲部。
校長每次說「最後一點」，曲子就停一下，大家以為結束了——又開始。重拍一起拍手。最後一段升一個全音。
"""
import glob, sys, json, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
_f = glob.glob('/home/claude/dl/pdx/PDMX/data/W/C/QmWCvH2nnDn4*.json')
LAST, BEATS = 252, 264
CUTS = [(0,0,68,0), (72,68,64,0), (140,132,32,0), (176,168,28,0), (204,68,16,2), (220,100,32,2)]
STOP = [(68, 4), (136, 4), (172, 4)]              # 最後一點：停住
RAW, HAR = [], {}
if _f:
    d = json.load(open(_f[0])); R = d['resolution']; B = {}
    for tr in d['tracks']:
        for x in tr['notes']:
            if x.get('is_grace'): continue
            t = round(x['time']/R*4)/4
            if x['pitch'] > B.get(t, (0, 0))[0]: B[t] = (x['pitch'], x['duration']/R)
    for at, src, n, up in CUTS: RAW += [(at+t-src, l, p+up-(12 if p+up > 88 else 0)) for t, (p, l) in sorted(B.items()) if src <= t < src+n and at+t-src < LAST]
    _, HAR = cut.build(_f[0], [(a,0,s,n,u) for a,s,n,u in CUTS], 1., bar=2)
    RAW += [(252-.01-4+i*.5, .5, p) for i, p in enumerate(())]
def lim(b): return min([s for s, _ in STOP if s > b]+[LAST])
RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b, lim(b)-b+1.0), p) for i, (b, l, p) in enumerate(RAW)]
MEL = cut.mel(RAW, LAST, 84); END = [(LAST, 6, 84, 1.)]
TEMPO = [(0,118),(4,126),(64,128),(68,110),(72,128),(132,130),(136,108),(140,130),(168,128),(172,104),(176,130),(204,134),(244,132),(249,112),(252,104),(264,104)]
LOUD = [(0,.60),(4,.58),(36,.70),(68,.74),(72,.72),(104,.82),(136,.84),(140,.70),(168,.84),(176,.90),(204,1),(252,1),(264,1)]
MOOD = [(0,.5),(68,.3),(72,.5),(136,.3),(140,.5),(204,1),(264,1)]
RESTS = [(69,72),(137,140),(173,176),(257,264)]
SHIFT = -12
CAST = ('low', 'nose', 'hum', 'high')
HARMONY = [h for h in cut.harmony(HAR, LAST, 2, (48,[52,55,60]), 12) if not any(s+1 <= h[0] < s+n for s, n in STOP)]
DUET = dict(ph=16, co=[12,28,44,60,80,96,112,128,148,164,184,212,228,244], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL}); near = lambda b: min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) if ON else b
CLAP = [b for a, z in ((36,66),(104,134),(148,168),(204,250)) for b in range(a, z, 4)]     # 一起拍手
FLIP = [(near(b), l) for b, l in ((20,1),(28,2),(88,1),(96,2),(184,1),(192,2),(200,1))]      # 敬禮：往上
SP = [(b, '[03]' if (b//4) % 2 else '[12]', .5, .9) for b in CLAP]+[(b, '{f%dU}' % l, .5, .95) for b, l in FLIP]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SP, double=(), gap=(.42,.2), hold=.70) if ok(x, .7)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=(4,8,12,16,24,32,72,76,80,84,92,100,140,144,176,180,188,196), gap=(.42,.2), hold=.70) if ok(x, .4)]
CARD = dict(bpm=128, notes=[(b, l, 'vn', .92, p) for b, l, p in ((0,.45,74),(.5,.22,74),(.75,.22,73),(1,.45,74),(1.5,.22,74),(1.75,.22,73),(2,.45,74),(2.5,.45,72),(3,.45,70),(3.5,.22,74),(3.75,.22,73),(4,.45,74),(4.5,.22,74),(4.75,.22,73),(5,.45,74),(5.5,.22,74),(5.75,.22,73),(6,.45,74),(6.5,.45,79),(7,.9,77))]+[(q,.45,'bn',.7,(46,53)[q%2]) for q in range(8)])
