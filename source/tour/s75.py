"""第七十五關〈日照中心〉：畢夏普〈甜蜜的家庭〉（一八二三年）。

旋律、和聲照公版樂譜（PDMX）抄。第一遍很慢，第二遍腳開始打拍子，第三遍古力的湯匙進來。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 196, 208
SPOON = 132                                  # 古力開始敲湯匙
_f = tk.find('V/t/QmVtB26')
RAW, HAR = tk.parts([(4, _f, 0, 64, 0, 62), (68, _f, 0, 64, 0, 62), (132, _f, 0, 64, 2, 62)], LAST, 4, 91); ECHO = []
RAW = [x for x in RAW if x[0] >= 4]
RAW += [(0,1,65),(1,1,69),(2,1,72),(3,1,69)]; HAR[0] = [0, 4, 41, [53,57,60]]
T2 = []
for b, l, p in RAW: # 第二遍以後：旋律高八度、加花
    if b >= 68: p = p+12 if p+12 <= 89 else p
    T2.append((b, l, p))
RAW = T2
for b, l, p in list(RAW):
    if b >= 68: ECHO.append((b, max(.3, l), p-12, 'hum', .48, .3))
    if b >= 132: ECHO.append((b, max(.3, l), p-5 if 0 else p-24 if p > 80 else p-12, 'low', .5, -.3))
for b in range(20, LAST, 1): # 腳打拍子：一開始只有二、四拍
    if b < 68 and b % 2 == 0: continue
    ECHO.append((b, .2, 48 if b % 2 == 0 else 55, 'low', .30 if b < 68 else .44, (-.4,.4)[b % 2]))
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST)
RAW = tk.fill(RAW, HAR, LAST, [(4, 68)], bar=4, mn=2., step=1.); RAW = tk.fill(RAW, HAR, LAST, [(68, 132)], bar=4, mn=1., step=.5); RAW = tk.fill(RAW, HAR, LAST, [(132, LAST)], bar=4, mn=1., step=.5)
MEL = cut.mel(RAW, LAST, 86); END = [(LAST, 8, 86, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 12, 43, [55,59,62]]]
HARMONY[-1] = [LAST, 12, 43, [55,59,62]]
TEMPO = [(0,76),(4,80),(64,84),(68,100),(128,104),(132,112),(188,116),(194,96),(196,80),(208,80)]
LOUD = [(0,.34),(4,.44),(36,.52),(68,.66),(100,.74),(132,.90),(164,1),(196,1),(208,1)]
MOOD = [(0,-.2),(36,.2),(68,.4),(132,.8),(208,1)]
RESTS = [(204,208)]
SHIFT = 0
CAST = ('high', 'low', 'nose', 'hum')
DUET = dict(ph=16, co=[20,36,52,76,84,92,100,108,116,124,140,148,156,164,172,180,188], sw=[])
def three(x): # 古力還沒敲之前，第四道沒有音符
    return tk.only(x, [0, 1, 2]) if x[0] < SPOON else tk.only(x, [0, 1, 2]) if x[0] < LAST else x
SE = [(b, '3', .5, .3) for b in range(SPOON, LAST, 4) for b in (b, b+2)]; SH = [(b, '3', .5, .3) for b in range(SPOON, LAST)]
BE = tk.charts(MEL, TEMPO, LAST, [(LAST, '[ad]-------', .5, 5)], bar=4)[0]; BH = tk.charts(MEL, TEMPO, LAST, [(LAST, '[ad]-------', .5, 5)], bar=4, gh=.2)[1]
def mix(C, S, w): # 湯匙照自己的拍子走，跟旋律可以一起按
    C = [three(x) for x in C]; D = {round(b, 2): t for b, t, *_ in S}; out = []
    for b, t, s in C:
        k = round(b, 2)
        if k in D and b < LAST:
            d = D.pop(k); t = '['+(t.strip('[]') if t[0] != '[' else t[1:t.index(']')])[0]+d+']'+('' if '-' not in t else '') if '-' not in t else t
            if '-' in t: D[k] = d; out.append((b, t, s)); continue
        out.append((b, t, s))
    hold = [(b, b+(1+t.count('-'))*s) for b, t, s in out if '-' in t and b < LAST]
    out += [(b, '3', .5) for b in D if not any(a-.01 <= b < a+.01 for a, z in hold)]
    return sorted(out)
E, H = mix(BE, SE, .3), mix(BH, SH, .2)
CARD = dict(bpm=92, notes=[(0,.7,'vn',.9,77),(.75,.2,'vn',.9,79),(1,1.4,'vn',.95,81),(2.5,.45,'vn',.9,82),(3,1.4,'vn',.92,82),(4.5,.45,'vn',.9,84),(5,1.4,'vn',.95,84),(6.5,.45,'vn',.9,81),(7,.95,'vn',.9,81),(8,.95,'vn',.9,84),(9,1.4,'vn',.92,82),(10.5,.45,'vn',.9,81),(11,.95,'vn',.9,82),(12,.95,'vn',.9,79),(13,1.6,'vn',.95,81)]+[(b+1,.5,'bn',.5,(53,57,60,57)[b%4]) for b in range(13)])
