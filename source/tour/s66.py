"""第六十六關〈商務旅館〉：貝多芬〈告別〉奏鳴曲（作品 81a，一八一〇年）第一樂章。

開頭三個音，貝多芬在上面寫了字：Le-be-wohl（再、見、了）。照公版樂譜（Humdrum，craigsapp/beethoven-piano-sonatas）抄。
每出現一次「再見了」，就少一個人。最後那一大段，是莫眠想起來的。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk, krn
_p = pathlib.Path('/home/claude/dl/mine/b26.krn')
N = krn.read(_p)[0] if _p.exists() else []
LAST, BEATS = 242, 252
CALL = [56, 110, 148, 170]; GONE = [0, 1, 3, 2]; MEM = 178   # 再見了的拍、走掉的那一道、開始回想
RAW, HAR, ECHO = [], {}, []
def seg(at, a, n, u=0, step=4):
    global HAR
    RAW.extend((at+b-a, l, p+u) for b, l, p in krn.top(N, a, a+n)); HAR.update(krn.chords(N, a, n, at, step, u))
def call(at, u, big=0):
    for i, (l, p, q) in enumerate(((1,67,63),(1,65,58),(3.5,63,60 if not big else 55))):
        RAW.append((at+i, l, p+u)); ECHO.append((at+i, l, q+u, 'nose', .5, -.2)); big and ECHO.append((at+i, l, p+u+12, 'hum', .4, .3))
    HAR[at] = [at, 1, 39+u, [51+u,55+u,58+u]]; HAR[at+1] = [at+1, 1, 46+u if 46+u < 48 else 34+u+12, [50+u,53+u,58+u]]; HAR[at+2] = [at+2, 4, 36+u if not big else 39+u, [51+u,55+u,60+u] if not big else [51+u,55+u,58+u]]
seg(0, 0, 8, 0, 2); seg(8, 32, 48)
call(56, 0); seg(62, 80, 48); call(110, 0); seg(116, 128, 32); call(148, 0)
seg(154, 12, 8, 0, 2); RAW += [(162+i*.5, .5, p) for i, p in enumerate((70,69,70,69,70,69,75,74,70,69,70,69,70,67,65,62))]; HAR[162] = [162, 4, 46, [50,53,58]]; HAR[166] = [166, 4, 46, [50,53,56]]
call(170, 0)
seg(178, 32, 48, 2); call(226, 2, 1); call(232, 5, 1)
RAW += [(238+i*.5, .5, p) for i, p in enumerate((75,79,80,82,84,87,86,82))]; HAR[238] = [238, 2, 44, [56,60,63]]; HAR[240] = [240, 2, 46, [53,56,58]]
for b, l, p in list(RAW):
    if 178 <= b < 226: ECHO.append((b, max(.3, l), p-12, 'low', .46, -.3)); (b % 1 < .01) and ECHO.append((b, max(.3, l), p+12 if p < 75 else p, 'nose', .28, .3))
RAW = tk.tidy([x for x in RAW if x[0] < LAST], LAST)
RAW = tk.fill(RAW, HAR, LAST, [(8, 56), (62, 110), (116, 148), (178, 226)], bar=4, mn=1.5); RAW = tk.fill(RAW, HAR, LAST, [(178, 226), (8, 56)], bar=4, mn=1.)
MEL = cut.mel(RAW, LAST, 87); END = [(LAST, 9, 87, 1.)]
HARMONY = [HAR[k] for k in sorted(HAR) if k < LAST]+[[LAST, 10, 39, [55,58,63]]]
TEMPO = [(0,72),(7,80),(8,160),(52,164),(56,92),(61,96),(62,166),(106,168),(110,88),(115,92),(116,160),(144,150),(148,80),(154,74),(162,112),(170,66),(176,70),(178,150),(200,158),(224,150),(226,92),(238,120),(242,84),(252,84)]
LOUD = [(0,.56),(8,.72),(56,.66),(62,.74),(110,.56),(116,.64),(148,.50),(154,.46),(162,.48),(170,.40),(178,.84),(200,.94),(226,1),(242,1),(252,1)]
MOOD = [(0,-.1),(8,.5),(56,-.3),(62,.4),(110,-.4),(116,.2),(148,-.5),(178,.9),(252,1)]
RESTS = [(175.5,178),(248,252)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=16, co=[16,24,32,40,72,80,96,104,186,194,202,210,218], sw=[])
def here(b): # 這一拍，哪幾道還有人
    if b >= MEM: return [0, 1, 2, 3]
    return [k for k in range(4) if not any(g == k and b >= c for c, g in zip(CALL, GONE))]
SPE, SPH = [(LAST, '[ad]------', .5, 5)], [(LAST, '[ad]------', .5, 5)]
for c, g in zip(CALL, GONE): # 走的那個人，最後一個長音是他的……然後換剩下的人接
    h = here(c); L = [h[0], h[-1]] if h else [g, g]
    for S in (SPE, SPH):
        if c == 170: S += [(c, '2', .5, .9), (c+1, '2', .5, .9), (c+2, 'c---', .5, 3)]
        else: S += [(c, str(g), .5, .9), (c+1, str(g), .5, .9), (c+2, f"[{'abcd'[L[0]]}{'abcd'[L[-1]]}]-----" if L[0] != L[-1] else 'abcd'[L[0]]+'-----', .5, 3.4)]
for c in (226, 232):
    for S in (SPE, SPH): S += [(c, '[03]', .5, .9), (c+1, '[12]', .5, .9), (c+2, '[bc]-----' if c == 226 else '[ad]-----', .5, 3.4)]
SPE += [(162+i, '2', .5, .9) for i in range(8)]; SPH += [(162+i*2, '2.222', .25, 1.9) if 0 else (162+i, '2' if i % 2 else '22', .5, .9) for i in range(8)]
def who(x):
    b, t, s = x; h = here(b)
    if b in CALL or any(0 < b-c < 3 for c in CALL) or len(h) == 4 or t[0] in '<>{r': return x
    o = [c if (c in '-[].' ) else (str(h[int(c) % len(h)]) if c.isdigit() else 'abcd'[h['abcd'.index(c) % len(h)]]) for c in t]; t = ''.join(o)
    if t[0] == '[' and len({int(c) if c.isdigit() else 'abcd'.find(c) for c in t[1:t.index(']')]}) < 2: t = t[1]+t[t.index(']')+1:]
    return (b, t, s)
def thin(C, w): # 剩下的人少，同一道不要連太快
    import bisect
    T = [0.]; B = [x/8 for x in range(BEATS*8+1)]
    bpm = lambda b: next((v0+(v1-v0)*(b-a0)/(a1-a0) for (a0, v0), (a1, v1) in zip(TEMPO, TEMPO[1:]) if a0 <= b <= a1), TEMPO[-1][1])
    for b in B[1:]: T.append(T[-1]+60/bpm(b-.0625)/8)
    sec = lambda b: T[min(len(T)-1, int(round(b*8)))]; out, lt = [], {}
    for x in C:
        b, t, s = x; ks = {int(c) if c.isdigit() else 'abcd'.index(c) for c in t if c in '0123abcd'}
        if MEM > b > 56 and not any(0 <= b-c < 3 for c in CALL) and any(sec(b)-lt.get(k, -9) < w for k in ks): continue
        out.append(x)
        for k in ks: lt[k] = sec(b)+(t.count('-')*s*60/bpm(b) if '-' in t else (len(t)-1)*s*60/bpm(b) if t.isdigit() else 0)
    return out
E = thin([who(x) for x in tk.charts(MEL, TEMPO, LAST, SPE, bar=4, we=.5)[0]], .40); H = thin([who(x) for x in tk.charts(MEL, TEMPO, LAST, SPH, bar=4, dbl=[*range(8, 56, 4), *range(178, 226, 2)], wh=.24, gh=.17)[1]], .24)
CARD = dict(bpm=72, notes=[(0,.95,'vn',.9,67),(1,.95,'vn',.9,65),(2,1.45,'vn',.92,63),(0,.95,'bn',.6,51),(1,.95,'bn',.6,46),(2,1.45,'bn',.6,48),(3.5,.35,'vn',.9,63),(3.875,.1,'vn',.9,68),(4,.45,'vn',.92,67),(4.5,.35,'vn',.9,67),(4.875,.1,'vn',.9,73),(5,.45,'vn',.92,72),(5.5,.35,'vn',.9,72),(5.875,.1,'vn',.9,74),(6,.9,'vn',.95,75)])
