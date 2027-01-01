"""第三十九關〈守歲麻將桌〉：莫札特〈土耳其進行曲〉。

旋律取自公版樂譜（PDMX，長笛加鋼琴）：主題、進行曲、十六分音符的快板、尾奏。
東南西北輪流出牌，順序不能亂；有人喊「碰」，兩個人一起，然後從碰的那個人再輪下去。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/b/N/QmbNiSieLunq2WkNVvQu7LzPBBqN7dVheBAMWmVcB35AVR.json'
LAST, BEATS = 188, 196
CUTS = [(3,0,27,0), (31,30,15.9,0), (47,46,19,0), (66,71,16.9,0), (83,104,17,0), (101,128,15.9,0), (117,30,16,0), (134,215,38.9,0), (173,264,15,0)]
if glob.glob(FILE):
    A_, HAR = cut.build(FILE, [(a,0,s,n,u) for a,s,n,u in CUTS], 1., bar=2)
    B_, HAR = cut.build(FILE, [(a,1,s,n,u) for a,s,n,u in CUTS], 1., bar=2)
    o = {}
    for b, l, p in B_+A_:
        if p < 64 or b >= LAST-.01: continue
        if b not in o or p > o[b][1]: o[b] = (l, p)
    RAW = [(b, l, p-12 if p > 86 else p) for b, (l, p) in sorted(o.items())]
    RAW = [x for i, x in enumerate(RAW) if not (i and x[2] < RAW[i-1][2]-8 and x[0]+.01 < RAW[i-1][0]+RAW[i-1][1])]
else: RAW, HAR = [], {}
def answer(raw):                                  # 長音底下接兩個短音
    o = []
    for i, (b, l, p) in enumerate(raw):
        nx = raw[i+1][0] if i+1 < len(raw) else LAST
        if nx-b > 1.4: h = HAR.get(int(b//2)*2); t = [q for q in range(p-10, p-2) if h and q % 12 in {x % 12 for x in h[3]}] or [p-4]; o += [(b+1, .25, t[0]), (b+1.25, .25, t[-1]), (b+1.5, .25, t[0])] if nx-b > 1.7 else [(b+1, .25, t[0])]
    return sorted(raw+o)
RAW = answer(RAW)
MEL = cut.mel(RAW, LAST, 81)
END = [(LAST, 6, 81, 1.)]
TEMPO = [(0,104),(3,112),(31,116),(47,120),(65,116),(66,106),(83,108),(99,108),(101,120),(117,116),(134,124),(160,128),(184,122),(188,108),(196,108)]
LOUD = [(0,.44),(3,.52),(31,.60),(47,.78),(65,.72),(66,.60),(83,.70),(101,.86),(117,.68),(130,.74),(134,.92),(152,.98),(173,1),(188,1),(196,1)]
MOOD = [(0,.0),(47,.7),(66,.2),(101,.8),(117,.2),(134,1),(196,1)]
SOFT = (.3, .90)
RESTS = [(191,196)]
SHIFT = -12
CAST = ('deep', 'nose', 'high', 'low')        # 莫吵、莫念、莫煩、莫急
Am = (45,[52,57,60])
HARMONY = cut.harmony(HAR, LAST, 2, (45,[52,57,61]), 8)
DUET = dict(ph=16, co=[12,28,44,60,76,92,108,124,140,156,172], sw=[])
ON = sorted({round(b, 2) for b, *_ in MEL})
PONG = [min([q for q in ON if (q*2) % 1 < .01], key=lambda q: abs(q-b)) for b in (20, 40, 56, 72, 92, 108, 124, 142, 152, 164, 178)] if ON else []   # 碰！
def turn(raw, pong): # 照順序輪：東南西北東南西北……；碰完從碰的人的下家繼續
    out = []; n = 0; P = sorted(pong)
    for b, s, st in sorted(raw+[(b, 'P', .5) for b in P]):
        if s == 'P': x, y = n % 4, (n+2) % 4; out.append((b, f'[{x}{y}]', .5)); n = y+1; continue
        k = n % 4; n += 1
        out.append((b, 'abcd'[k]+s.replace('[', '').split(']')[-1].lstrip('abcd0123') if s.strip('[').startswith(tuple('abcd')) else str(k), st))
    return out
def make(h): return turn(auto.chart(MEL, TEMPO, h, LAST, bar=2, special=[(b, 'X', .5, .9) for b in PONG], gap=(.40,.2), hold=.62), []) if 0 else turn([x for x in auto.chart(MEL, TEMPO, h, LAST, bar=2, special=[(b, 'X', .5, .9) for b in PONG], gap=(.40,.2), hold=.62) if x[1] != 'X'], PONG)+[(LAST, "[ad]------", .5)]
E, H = make(0), make(1)
CARD = dict(bpm=116, notes=[(0,.22,'vn',.8,71),(.25,.22,'vn',.8,69),(.5,.22,'vn',.8,68),(.75,.22,'vn',.8,69),(1,.9,'vn',.9,72),(2,.22,'vn',.8,74),(2.25,.22,'vn',.8,72),(2.5,.22,'vn',.8,71),(2.75,.22,'vn',.8,72),(3,.9,'vn',.9,76),(4,.22,'vn',.8,77),(4.25,.22,'vn',.8,76),(4.5,.22,'vn',.8,75),(4.75,.22,'vn',.8,76),(5,.22,'vn',.8,83-12),(5.25,.22,'vn',.8,81-12),(5.5,.22,'vn',.8,68),(5.75,.22,'vn',.8,69),(6,.9,'vn',.95,72),(1,.4,'bn',.7,45),(1.5,.4,'bn',.6,52),(3,.4,'bn',.7,45),(3.5,.4,'bn',.6,52),(5,.4,'bn',.7,45),(6,.8,'bn',.7,45)])
