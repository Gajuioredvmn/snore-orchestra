"""第六十二關〈兒童病房的聖誕夜〉：葛魯伯〈平安夜〉（一八一八年）。

旋律自己照譜抄，三段：降 B 調、C 調、D 調，一段比一段滿。
有人裝睡：那幾小節他的那一道沒有音符，不要去點他。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
TUNE = [(65,1.5),(67,.5),(65,1),(62,3),(65,1.5),(67,.5),(65,1),(62,3),(72,2),(72,1),(69,3),(70,2),(70,1),(65,3),(67,2),(67,1),(70,1.5),(69,.5),(67,1),(65,1.5),(67,.5),(65,1),(62,3),(67,2),(67,1),(70,1.5),(69,.5),(67,1),(65,1.5),(67,.5),(65,1),(62,3),(72,2),(72,1),(75,1.5),(72,.5),(69,1),(70,3),(74,3),(70,1),(65,1),(62,1),(65,1.5),(63,.5),(60,1),(58,6)]
Bb, F7, Eb = (46,[53,58,62]), (41,[53,57,60,63]), (39,[55,58,63])
CH = [Bb]*4+[F7]*2+[Bb]*2+[Eb]*2+[Bb]*2+[Eb]*2+[Bb]*2+[F7]*2+[Bb]*3+[F7]+[Bb]*2
LAST, BEATS = 219, 231
KEY = [(3,0), (75,2), (147,4)]
RAW, HAR = [(0,1,58),(1,1,62),(2,1,65)], {0: [0,3,46,[53,58,62]]}
for at, u in KEY:
    b = at
    for p, l in TUNE: RAW.append((b, l, p+u+(12 if at == 147 and p < 66 else 0))); b += l
    if at < 147 or 1: RAW += [(b-6+j, 1, q+u) for j, q in ((1,62),(2,65),(3,70),(4,65),(5,62))]
    for i, (r, c) in enumerate(CH): HAR[at+3*i] = [at+3*i, 3, r+u, [q+u for q in c]]
RAW = tk.tidy(RAW, LAST)
ECHO = [(b, max(.5, l), p-12 if p > 66 else p, 'low', .46, -.3) for b, l, p in RAW if b >= 75]+[(b, max(.5, l), p+(3 if (p-4) % 12 in (2, 7, 9) else 4), 'high', .30, .35) for b, l, p in RAW if b >= 147 and l >= .9 and p < 80]
RAW = tk.fill(RAW, HAR, LAST, [(3, 75)], bar=3, step=1., mn=2.); RAW = tk.fill(RAW, HAR, LAST, [(75, LAST)], bar=3, step=.5, mn=1.)
MEL = cut.mel(RAW, LAST, 74); END = [(LAST, 8, 74, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR)]+[[LAST, 12, 38, [54,57,62]]]
TEMPO = [(0,96),(3,104),(72,100),(75,112),(144,108),(147,118),(210,112),(216,96),(219,84),(231,84)]
LOUD = [(0,.40),(3,.46),(39,.54),(75,.64),(111,.76),(147,.90),(183,1),(219,1),(231,1)]
MOOD = [(0,.3),(75,.4),(147,.8),(231,1)]
RESTS = [(226,231)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=12, co=[9,21,33,45,57,69,81,93,105,117,129,141,153,165,177,189,201,213], sw=[])
FAKE = [(27,36,2), (51,60,0), (87,96,3), (111,120,1), (135,144,2), (159,168,0)]
SP = [(147, '[03]', .5, .9), (183, '[03]', .5, .9), (LAST, '[ad]---------', .5, 6)]
E, H = tk.charts(MEL, TEMPO, LAST, SP, bar=3, dbl=[b for b in range(3, 219, 3)], ge=.44)
def move(x):
    b, t, s = x; w = next((l for a, z, l in FAKE if a-1.2 <= b < z), -1)
    if w < 0 or t[0] in '<>{r': return x
    o = []
    for c in t:
        k = int(c) if c.isdigit() else 'abcd'.find(c)
        o.append((str((w+1) % 4) if c.isdigit() else 'abcd'[(w+1) % 4]) if k == w else c)
    t = ''.join(o)
    if t[0] == '[' and len({int(c) if c.isdigit() else 'abcd'.find(c) for c in t[1:t.index(']')]}) < 2: t = t[1]+t[t.index(']')+1:]
    return (b, t, s)
E, H = [move(x) for x in E], [move(x) for x in H]
CARD = dict(bpm=104, notes=[(0,1.45,'vn',.9,77),(1.5,.45,'vn',.85,79),(2,.95,'vn',.9,77),(3,2.9,'vn',.9,74),(6,1.45,'vn',.9,77),(7.5,.45,'vn',.85,79),(8,.95,'vn',.9,77)]+[(q,.9,'bn',.5,(46,53,58)[q%3]) for q in range(9)])
