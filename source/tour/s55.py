"""第五十五關〈兒童音樂會〉：海頓〈驚愕交響曲〉第二樂章（一七九一年）。

主題前十六拍（C C E E G G E）自己照譜抄；後面的變奏是這個遊戲編的：十六分音符、小調、每個音敲兩下、高八度的對句。
那一聲大響之前會先變小聲：兩指按住，摀住莫哭的耳朵，響完再放。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
LAST, BEATS = 152, 162
BANG = [35, 67, 91, 123]                     # 大響的那一拍
T1 = [72,72,76,76,79,79,76,None, 77,77,74,74,71,71,67,None, 72,72,76,76,79,79,76,None, 72,72,78,78,79,None,None,None]
T2 = [79,79,76,76,77,77,74,None, 76,76,72,72,74,74,71,None, 72,72,76,76,79,79,84,None, 83,81,79,77,76,74,72,None]
H1 = [(48,[52,55,60]),(48,[52,55,60]),(41,[53,57,60]),(43,[53,55,59]),(48,[52,55,60]),(48,[52,55,60]),(50,[54,57,60]),(43,[55,59,62])]
H2 = [(48,[52,55,60]),(43,[53,55,59]),(48,[52,55,60]),(43,[53,55,59]),(48,[52,55,60]),(48,[52,55,60]),(43,[53,55,59]),(48,[52,55,60])]
MIN = {76:75, 77:77, 74:74, 71:71, 81:80, 83:83, 84:84, 72:72, 79:79, 78:78, 67:67}
RAW, HARMONY, ECHO = [], [], []
def seq(T): # 沒有音的格子，接在前一個音後面
    o = []
    for i, p in enumerate(T):
        if p is None: o and o.__setitem__(-1, (o[-1][0], o[-1][1]+.5, o[-1][2]))
        else: o.append((i*.5, .5, p))
    return o
def harm(at, H, minor=0): HARMONY.extend([at+2*i, 2, r, [q-1 if minor and q % 12 in (4, 9) else q for q in c]] for i, (r, c) in enumerate(H))
def plain(at, T, up=0): RAW.extend((at+b, l*.9, p+up) for b, l, p in seq(T))
def run(at, T, H, minor=0): # 每個音後面補一個十六分的鄰音或和弦音
    for b, l, p in seq(T):
        p = MIN[p] if minor else p; C = [q+12 for q in H[int(b//2)][1]]; C = [q-1 if minor and q % 12 in (4, 9) else q for q in C]; n = int(l/.25)
        for j in range(n): RAW.append((at+b+.25*j, .25, p if j == 0 else min([q for q in C if q != p], key=lambda q: abs(q-(p-3-2*(j % 3))))))
def twice(at, T, up=0): RAW.extend((at+b+.25*j, .25, p+up-(12 if p+up > 88 else 0)) for b, l, p in seq(T) for j in range(int(l/.25)))
def climb(at, T, H): # 主題放在上面，底下一直跑
    for b, l, p in seq(T):
        C = sorted(q+12 for q in H[int(b//2)][1]); RAW.append((at+b, .25, p+12 if p < 77 else p)); n = int(l/.25)
        for j in range(1, n): RAW.append((at+b+.25*j, .25, C[(int(b*4)+j) % len(C)]+(12 if j % 2 == 0 and l > .6 else 0)))
RAW += [(0,.9,60),(1,.9,64),(2,.9,67),(3,.9,72)]; HARMONY += [[0,4,48,[52,55,60]]]
plain(4, T1); harm(4, H1); plain(20, T1); harm(20, H1)
plain(36, T2); harm(36, H2); run(52, T1, H1); harm(52, H1)
run(68, T2, H2, 1); harm(68, H2, 1); twice(84, T1[:16]); harm(84, H1[:4])
twice(92, T2[:16]+T2[16:]); harm(92, H2); climb(108, T1, H1); harm(108, H1)
climb(124, T2, H2); harm(124, H2); plain(140, [84,84,88,88,91-12,91-12,88,None, 86,86,83,83,84,83,81,79, 84,79,76,79,84,88,84,None], 0); harm(140, [H1[0],H1[0],H2[1],H2[1],H1[0],H2[1]])
for at, T in ((92,T2),(108,T1),(124,T2)): ECHO += [(at+b, l, p-12, 'low', .5, -.3) for b, l, p in seq(T)]
def near(b): return any(k-2.01 < b < k+.99 and abs(b-k) > .01 for k in BANG)
RAW = sorted({round(b, 3): (b, l, p) for b, l, p in sorted(RAW, key=lambda x: x[2]) if not near(b) and b < LAST}.values())
for k in BANG: RAW = [x for x in RAW if abs(x[0]-k) > .01]+[(k-2, 1.9, 67), (k, .9, 79)]
RAW = sorted(RAW); RAW = [(b, min(l, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-b), p) for i, (b, l, p) in enumerate(RAW)]
MEL = cut.mel(RAW, LAST, 84); END = [(LAST, 6, 84, 1.)]
HARMONY = sorted(HARMONY, key=lambda h: h[0])+[[LAST, 10, 48, [52,55,60]]]
TEMPO = [(0,76),(4,80),(32,78),(36,84),(68,88),(92,90),(108,92),(148,90),(152,80),(162,80)]
LOUD = [(0,.44),(4,.50),(20,.40),(33,.30),(34.9,.30),(35,1),(36,.56),(52,.64),(65,.44),(66.9,.40),(67,1),(68,.80),(84,.66),(89,.46),(90.9,.44),(91,1),(92,.80),(108,.88),(121,.60),(122.9,.56),(123,1),(124,1),(152,1),(162,1)]
MOOD = [(0,.5),(68,-.5),(84,.3),(108,.7),(152,1)]
RESTS = [(157,162)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[12,28,44,60,76,100,116,132,140,148], sw=[])
SP = [(k-2, '[bc]-----', .5, 2.95) for k in BANG]+[(LAST, '[ad]------', .5, 5)]
def ok(x, w): return not any(.02 < b-x[0] < w for b, *_ in SP)
E = [x for x in auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SP, double=(), gap=(.36,.2), hold=.62) if ok(x, .5)]
H = [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SP, double=(4,8,12,36,40,44,48,52,56,68,72,76,80,92,96,100,104,108,112,116,124,128,132,136,140,144,148), gap=(.36,.16), hold=.62) if ok(x, .22)]
CARD = dict(bpm=84, notes=[(i*.5, .42, 'vn', .85, p) for i, p in enumerate((72,72,76,76,79,79,76))]+[(4+i*.5, .42, 'vn', .6, p) for i, p in enumerate((77,77,74,74,71,71,67))]+[(7.9,.1,'bn',.1,43)])
