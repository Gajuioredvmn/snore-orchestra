"""第五十七關以後共用的採譜工具：從公版樂譜剪段落、補和弦音、排音符。"""
import glob, json
import cut, auto
ROOT = '/home/claude/dl/pdx/PDMX/data/'
def find(k): f = glob.glob(ROOT+k+'*.json'); return f[0] if f else None
def top(f, lo=58, tracks=None, grid=4):
    """每一格最上面的聲部：[(拍, 長, 音)]"""
    d = json.load(open(f)); R = d['resolution']; B = {}
    for i, t in enumerate(d['tracks']):
        if t.get('is_drum') or (tracks is not None and i not in tracks): continue
        for x in t['notes']:
            if x.get('is_grace') or x['pitch'] < lo or x['duration'] < 30: continue
            b = round(x['time']/R*grid)/grid
            if x['pitch'] > B.get(b, (0, 0))[0]: B[b] = (x['pitch'], x['duration']/R)
    return sorted((b, l, p) for b, (p, l) in B.items())
def parts(P, last, bar=2, hi=88):
    """P：(放在第幾拍, 樂譜, 原譜拍, 幾拍, 升幾度, 最低音, 聲部, 速度倍率)。回傳 旋律、{拍: 和聲}"""
    RAW, HAR = [], {}
    for q in P:
        at, f, s, n, u = q[:5]; lo = q[5] if len(q) > 5 else 58; tr = q[6] if len(q) > 6 else None; k = q[7] if len(q) > 7 else 1.
        if not f: continue
        RAW += [(at+(b-s)/k, l/k, p+u-12*max(0, -(-(p+u-hi)//12))) for b, l, p in top(f, lo, tr) if s-.01 <= b < s+n-.01 and at+(b-s)/k < last-.01]
        HAR.update(cut.build(f, [(at, 0, s, n/k, u)], k, bar=bar)[1])
    return tidy(RAW, last), HAR
def tidy(RAW, last):
    B = {}
    for b, l, p in RAW: b = round(b, 3); B[b] = (b, l, p) if b not in B or p > B[b][2] else B[b]
    L = [B[b] for b in sorted(B)]
    return [(b, max(.1, min(l, (L[i+1][0] if i+1 < len(L) else last)-b)), p) for i, (b, l, p) in enumerate(L)]
def chord(HAR, b, bar=2): h = HAR.get(int(b//bar)*bar); return sorted({q+12*o for q in h[3] for o in (0, 1)}) if h else []
def fill(RAW, HAR, last, zones, bar=2, step=.5, mn=1., lo=58):
    """長音的尾巴補和弦音，才不會空掉"""
    add = []
    for i, (b, l, p) in enumerate(RAW):
        g = (RAW[i+1][0] if i+1 < len(RAW) else last)-b; C = [q for q in chord(HAR, b, bar) if lo <= q < p-1]
        if g >= mn-.01 and C and any(a <= b < z for a, z in zones): add += [(round(b+step*(j+1), 3), step, C[-1-(j % min(3, len(C)))]) for j in range(int(round(g/step))-1)]
    return tidy(RAW+add, last)
def charts(MEL, TEMPO, LAST, SP, bar=2, dbl=(), ge=.42, gh=.20, hold=.62, we=.6, wh=.24, easy=None):
    ok = lambda x, w: not any(.02 < b-x[0] < w for b, *_ in SP)
    return [x for x in auto.chart(easy or MEL, TEMPO, 0, LAST, bar=bar, special=SP, double=(), gap=(ge, .2), hold=hold) if ok(x, we)], [x for x in auto.chart(MEL, TEMPO, 1, LAST, bar=bar, special=SP, double=tuple(dbl), gap=(ge, gh), hold=hold) if ok(x, wh)]
def thin(C, TEMPO, BEATS, w, a, z, free=()):
    """a 到 z 拍之間，同一道至少隔 w 秒（人少的時候，不要一根手指連太快）"""
    T = [0.]
    bpm = lambda b: next((v0+(v1-v0)*(b-a0)/(a1-a0) for (a0, v0), (a1, v1) in zip(TEMPO, TEMPO[1:]) if a0 <= b <= a1), TEMPO[-1][1])
    for i in range(1, int(BEATS*24)+1): T.append(T[-1]+60/bpm((i-.5)/24)/24)
    sec = lambda b: T[min(len(T)-1, int(round(b*24)))]; out, lt = [], {}
    for x in C:
        b, t, s = x; ks = {int(c) if c.isdigit() else 'abcd'.index(c) for c in t if c in '0123abcd'}
        if a <= b < z and not any(0 <= b-c < n for c, n in free) and any(sec(b)-lt.get(k, -9) < w for k in ks): continue
        out.append(x)
        for k in ks: lt[k] = sec(b)+(t.count('-')*s*60/bpm(b) if '-' in t else 0)
    return out
def only(x, h):
    """只用 h 裡的那幾道"""
    b, t, s = x
    if len(h) == 4 or t[0] in '<>{r': return x
    t = ''.join(c if c in '-[].' else (str(h[int(c) % len(h)]) if c.isdigit() else 'abcd'[h['abcd'.index(c) % len(h)]]) for c in t)
    if t[0] == '[' and len({int(c) if c.isdigit() else 'abcd'.find(c) for c in t[1:t.index(']')]}) < 2: t = t[1]+t[t.index(']')+1:]
    return (b, t, s)
