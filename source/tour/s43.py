"""第四十三關〈農場〉：〈王老先生有塊地〉（英美傳統童謠，曲調見於一九一七年以前的印本）。

旋律照傳統曲調自己排。動物一種一種加進來：後來的先叫，前面的照順序再叫一遍，越疊越長。
唱到「呦」的時候，公雞會歪掉，要往上撥回去。中段小調是半夜；最後升一個全音，全部一起。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import auto
A_ = [(0,1,0),(1,1,0),(2,1,0),(3,1,-5),(4,1,-3),(5,1,-3),(6,2,-5),(8,1,4),(9,1,4),(10,1,2),(11,1,2),(12,3,0)]
A2 = [(0,.5,0),(.5,.5,4),(1,.5,7),(1.5,.5,4),(2,1,0),(3,1,-5),(4,.5,-3),(4.5,.5,0),(5,1,-3),(6,1,-5),(7,.5,0),(7.5,.5,2),(8,.5,4),(8.5,.5,5),(9,1,4),(10,.5,2),(10.5,.5,4),(11,1,2),(12,3,0)]
B_ = [(0,1,0),(1,1,0),(2,1,0),(3,.5,-5),(3.5,.5,-5),(4,1,4),(5,1,4),(6,2,4),(8,.5,0),(8.5,.5,0),(9,1,0),(10,.5,4),(10.5,.5,4),(11,1,4),(12,.5,7),(12.5,.5,7),(13,.5,5),(13.5,.5,4),(14,1,2),(15,1,-1)]
CALL = [[(0,1.9,0),(2,1.9,-5)], [(0,.5,4),(.5,.5,4),(1,1,7),(2,.5,4),(2.5,.5,4),(3,1,7)], [(0,1,7),(1,1,9),(2,.5,7),(2.5,.5,9),(3,1,7)], [(0,.5,12),(.5,.5,7),(1,.5,12),(1.5,.5,7),(2,1,12),(3,1,7)]]
CE = [[(0,'a--',.5),(2,'a--',.5)], [(0,'1',.5),(1,'1',.5),(2,'1',.5),(3,'1',.5)], [(0,'2',.5),(1,'2',.5),(2,'2',.5),(3,'2',.5)], [(0,'3',.5),(1,'3',.5),(2,'3',.5),(3,'3',.5)]]
CH = [[(0,'[ad]--',.5),(2,'[ad]--',.5)], [(0,'1',.5),(.5,'2',.5),(1,'1',.5),(2,'1',.5),(2.5,'2',.5),(3,'1',.5)], [(0,'[02]',.5),(1,'2',.5),(2,'2',.5),(2.5,'1',.5),(3,'[02]',.5)], [(0,'3',.5),(.5,'2',.5),(1,'3',.5),(1.5,'2',.5),(2,'[13]',.5),(3,'[13]',.5)]]
MI = {4: 3, 9: 8, -3: -4}
MEL, SPE, SPH, HAR, ECHO, UP, TURN_ = [], [], [], [], [], [], []
G = 67
def ch(k, r, minor=0): # 級數 → (低音, 三和弦)
    r = {1: 0, 4: 5, 5: 7}[r] if r in (1, 4, 5) else r; R = (k+r) % 12; low = 36+R if R >= 3 else 48+R; t = [0, 3 if minor and r != 7 else 4, 7]
    return low, sorted(52+((R+q-4) % 12) for q in t)
def har(at, k, L, minor=0): [HAR.append([at+2*i, 2, *ch(k, r, minor)]) for i, r in enumerate(L)]
def A(at, k, v=0, minor=0, up=0, oh=True, thirds=0):
    for b, l, d in (A2 if v else A_): MEL.append((at+b, l, k+up+(MI.get(d, d) if minor else d)))
    har(at, k, (1,1,4,1,1,5,1,1), minor)
    if oh: UP.append(at+12)
    if thirds:
        for b, l, d in A_: ECHO.append((at+b, l, k+up-12+{0:4,-5:0,-3:0,4:7,2:5}[d]-(1 if minor and d in (0,) else 0), 'nose', .30, -.4)); ECHO.append((at+b, l, k+up-12+(d if thirds < 2 else {0:7,-5:4,-3:5,4:12,2:7}[d]), 'hum', .28, .5))
def B(at, k, n, minor=0, up=0): # n：這一段的新動物；先新的，再把前面的都叫一遍
    for b, l, d in B_: MEL.append((at+b, l, k+up+(MI.get(d, d) if minor else d)))
    har(at, k, (1,1,1,1,1,4,1,5), minor); at += 16
    for q in range(n, -1, -1):
        TURN_.append((at, q))
        for b, l, d in CALL[q]: MEL.append((at+b, l, k+up+(MI.get(d, d) if minor else d)))
        SPE.extend((at+b, s, st, .9 if s.isdigit() else 1.8) for b, s, st in CE[q]); SPH.extend((at+b, s, st, .4 if b % 1 == .5 or st == .25 else .9 if '-' not in s else 1.8) for b, s, st in CH[q]); har(at, k, (1, 1) if q else (1, 5), minor); at += 4
    return at
har(0, G, (1,5)); MEL += [(2,.5,62),(2.5,.5,64),(3,.5,66),(3.5,.5,62)]
t = 4; A(t, G); t += 16; A(t, G, 1); t += 16; t = B(t, G, 0); A(t, G, 0, thirds=1); t += 16
S2 = t; t = B(t, G, 1); A(t, G, 1, thirds=1); t += 16
S3 = t; A(t, G, 0, 1, oh=False); t += 16; t = B(t, G, 2, 1); S3e = t
MEL += [(t+.5*i, .5, p) for i, p in enumerate((62,64,66,67,69,71,72,74))]; har(t, G, (5,5)); t += 4
S4 = t; A(t, G, 1, up=12, thirds=2); t += 16; t = B(t, G, 3, up=0); 
MEL += [(t+.5*i, .5, p) for i, p in enumerate((64,66,68,69,71,73,74,76))]; har(t, 69, (5,5)); t += 4
S5 = t; K = 69; A(t, K, 0, up=12, thirds=2); [ECHO.append((t+.5*i, .5, K-12+[0,4,7,12,7,4,0,4, 5,9,12,9,0,4,7,4, 7,4,0,4,7,11,7,2, 0,4,7,12,7,4,0,4][i], 'high', .24, .2)) for i in range(32)]; t += 16
A(t, K, 1, up=12, oh=False, thirds=2); MEL[:] = [x for x in MEL if x[0] < t+8]; MEL += [(t+8,2,85),(t+10,2,83)]; t += 12
LAST = t; BEATS = t+10; END = [(LAST, 6, 81, 1.)]; MEL = sorted(MEL)+[(LAST, 6, 81)]; HAR = [x for x in HAR if x[0] < LAST]; HAR.append([LAST, 8, 45, [57,61,64]]); HARMONY = HAR; ECHO = [x for x in ECHO if x[0] < LAST]
TEMPO = [(0,148),(4,158),(S2,166),(S3-.01,160),(S3,138),(S3e,144),(S4,170),(S5-4,166),(S5,172),(S5+16,160),(LAST-4,138),(LAST,126),(BEATS,126)]
LOUD = [(0,.44),(4,.52),(36,.60),(S2,.70),(S3-1,.80),(S3,.54),(S3e,.66),(S4,.86),(S5-2,.95),(S5,1),(BEATS,1)]
MOOD = [(0,.3),(S2,.5),(S3,-.3),(S4,.6),(S5,1),(BEATS,1)]
RESTS = [(LAST+5, BEATS)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=16, co=list(range(12, int(LAST), 16)), sw=[])
LN = (1, 2, 1, 2, 1, 2, 1, 2)
FL = [(b, '{f%dU}' % LN[i % 8], .5, 2.) for i, b in enumerate(UP)]
TAIL = [(LAST-4, '[bc]--', .5, 1.9), (LAST-2, '[ad]--', .5, 1.9), (LAST, '[ad]------', .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=2, special=SPE+FL+TAIL, double=(), gap=(.35,.2), hold=.70)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=2, special=SPH+FL+TAIL, double=(4,12,20,28,S2,S2+4,S2+8,S3,S3+8,S4,S4+4,S4+8,S5,S5+4,S5+8,S5+16,S5+20), gap=(.35,.17), hold=.70)
CARD = dict(bpm=160, notes=[(b, l*.92, 'vn', .92, 67+d) for b, l, d in A_ if b < 8]+[(q, .8, 'bn', .7, p) for q, p in ((0,43),(2,50),(4,48),(6,43))]+[(8, 1.5, 'bn', .8, 43), (8, 1.5, 'vn', .9, 71)])
