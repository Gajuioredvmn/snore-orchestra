"""第七十七關〈便利商店大夜班〉：蕭邦〈離別曲〉（練習曲作品 10 之 3，一八三二年）。

旋律照公版樂譜（PDMX）抄，升小三度，一個八分音符當一拍；中段接回主題的幾拍、最後的八度重疊是這個遊戲排的。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
LAST, BEATS = 170, 182
JOIN = [0, 35, 0, 83]                       # 梁上君、滿姨走進來坐下的拍
BELL = [(16, 2.2), (32, 1.9), (46, 2.2), (64, 1.9), (76, 3.8), (134, 2.2), (152, 1.9), (164, 3.8)]  # 自動門開，按住鈴聲
_f = tk.find('Y/i/QmYiTeB'); U = 3
def sky(f, lo=55):
    """主旋律還按著的時候，底下的伴奏不算"""
    o, e, q = [], 0, 0
    for b, l, p in tk.top(f, lo, None, 12) if f else []:
        if b < e-.05 and p < q: continue
        o.append((b, l, p)); e, q = b+l, p
    return o
S = sky(_f); RAW, HAR, ECHO = [], {}, []
def put(at, src, n, u=0):
    """原譜一拍算兩拍"""
    RAW.extend((round(at+(b-src)*2, 3), l*2, p+u+U) for b, l, p in S if src-.01 <= b < src+n-.01)
    HAR.update(cut.build(_f, [(at, 0, src, n*2, u+U)], .5, bar=2)[1]) if _f else None
A = (36+4-1, [55+3,59+3,64+3])
RAW += [(0,.5,62),(.5,.5,67),(1,.5,71),(1.5,.5,67),(2,.5,62),(2.5,.5,59),(3,1,62)]; HAR[0] = [0, 4, 43, [55,59,62]]
put(4, .5, 16); put(36, 16.5, 24); put(84, 40.5, 18)
RAW += [(120+i*.5, .5, p) for i, p in enumerate((82,81,79,76,74,72,69,66))]; HAR[120] = [120, 4, 38, [54,57,60,62]]
put(124, 16.5, 23)
RAW = [x if x[2] <= 87 else (x[0], x[1], x[2]-12) for x in RAW]
for b, l, p in list(RAW):
    if 36 <= b < 84 and l >= .9: ECHO.append((b, l, p-12, 'hum', .42, .3))
    if 84 <= b < 124 and b % 1 < .01: ECHO.append((b, .9, p-12, 'hum', .46, .3))
    if 124 <= b < LAST: ECHO += [(b, max(.4, l), p-12, 'low', .6, -.3), (b, max(.4, l), p+12 if p < 76 else p-5, 'nose', .26, .3)]
for b in range(4, LAST): # 伴奏：一拍一個和弦音，像冰箱的馬達
    h = HAR.get(b//2*2) or HAR.get(b//4*4)
    if h: (b % 2 == 0) and ECHO.append((b, 1.8, h[2]+(12 if h[2] < 40 else 0), 'low', .40+.2*(b > 84), 0)); [ECHO.append((b+.5*i, .4, h[3][(b+i*2) % len(h[3])], 'hum', .15+.09*(b > 84)+.05*(b > 124), (-.3, .3)[i])) for i in (0, 1)]
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST); RAW = tk.fill(RAW, HAR, LAST, [(4, 84)], bar=2, mn=1.9, step=.5); RAW = tk.fill(RAW, HAR, LAST, [(84, LAST)], bar=2, mn=.95, step=.5)
MEL = cut.mel(RAW, LAST, 79); END = [(LAST, 8, 79, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 12, 43, [55,59,62]]]
TEMPO = [(0,70),(4,74),(30,76),(36,76),(62,82),(76,72),(83,72),(84,86),(104,96),(118,94),(122,74),(124,76),(150,82),(164,72),(170,58),(182,58)]
LOUD = [(0,.34),(4,.42),(36,.50),(62,.60),(80,.50),(84,.62),(104,.78),(120,.84),(124,.76),(150,.96),(170,1),(182,1)]
MOOD = [(0,.1),(36,.3),(62,.5),(84,0),(110,-.3),(124,.5),(150,1),(182,1)]
RESTS = [(178,182)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[40,52,60,72,88,96,104,112,120,128,140,148,160], sw=[])
def here(b): return [k for k in range(4) if b >= JOIN[k]]
_h = ['c---', 'a---', 'b---', 'c---', 'b-------', 'd---', '[bc]---', '[ad]-------']
SP = [(b, t, .5, l) for t, (b, l) in zip(_h, BELL)]+[(LAST, '[ad]-------', .5, 6)]
def fx(C, w): return tk.thin([tk.only(x, here(x[0])) for x in C], TEMPO, BEATS, w, 0, 36)
E = fx(tk.charts(MEL, TEMPO, LAST, SP, bar=4, we=.45)[0], .44); H = fx(tk.charts(MEL, TEMPO, LAST, SP, bar=4, dbl=[*range(84, 170, 2)], wh=.22, gh=.18)[1], .28)
CARD = dict(bpm=74, notes=[(0,.95,'vn',.9,62),(1,.95,'vn',.95,67),(2,.45,'vn',.9,66),(2.5,.45,'vn',.9,67),(3,2.3,'vn',.95,69),(5.5,.45,'vn',.9,71),(6,.45,'vn',.9,71),(6.5,.45,'vn',.9,69),(7,1.6,'vn',.95,71)]+[(1+i*.5, .4, 'bn', .45, (55,59,62,59)[i % 4]) for i in range(14)])
