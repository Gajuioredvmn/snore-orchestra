"""照計畫表從樂譜剪出旋律，順便把每小節的和聲聽出來。給第十八關以後用。"""
import json
import numpy as np
KINDS = [((0,4,7),1.), ((0,3,7),.97), ((0,4,7,10),.95), ((0,3,6,9),.80)]


def line(t, r, low=False, mind=30):
    o = {}
    for x in t['notes']:
        if x.get('is_grace') or x['duration'] < mind: continue
        b = round(x['time']/r, 3)
        if b not in o or (x['pitch'] < o[b][0] if low else x['pitch'] > o[b][0]): o[b] = (x['pitch'], x['duration']/r)
    return o


def build(file, plan, u=1., bar=1, low=54, skip=()):
    """plan：(放在第幾拍, 聲部, 原譜位置, 幾拍, 升幾度)；u＝一拍是幾個四分音符。回傳 [(拍, 長, 音)]、{拍: 和聲}"""
    d = json.load(open(file)); r = d['resolution']; out, har = {}, {}
    notes = [(x['time']/r, (x['time']+x['duration'])/r, x['pitch']) for i, t in enumerate(d['tracks']) if not t.get('is_drum') and i not in skip for x in t['notes']]
    for at, k, src, n, up in plan:
        for b, (p, l) in line(d['tracks'][k], r).items():
            if src-.01 <= b < src+n*u-.01:
                q = round(at+(b-src)/u, 4)
                if q not in out or p+up > out[q][1]: out[q] = (l/u, p+up)
        g = int(np.ceil(at/bar-.01))*bar
        while g < at+n-.01:
            a = src+(g-at)*u; z = min(a+bar*u, src+n*u); w = np.zeros(12)
            for b, e, p in notes:
                o = min(e, z)-max(b, a)
                if o > .04: w[(p+up) % 12] += o*(1.5 if p < low else 1)
            if w.sum() > .3:
                _, q, c = max(((w[[(q+i) % 12 for i in c]].sum()*v/len(c)**.35, q, c) for q in range(12) for c, v in KINDS), key=lambda x: x[0])
                root = 36+q if 36+q >= 38 else 48+q
                har[g] = [g, bar, root if root <= 47 else root-12, sorted({50+((q+i-50) % 12) for i in c})[:4]]
            g += bar
    return [(b, l, p) for b, (l, p) in sorted(out.items())], har


def mel(raw, last, end):
    """接到下一個音為止，最後加上結尾的長音。"""
    raw = [x for x in raw if x[0] < last-.01]
    m = [(b, max(.1, min(l, (raw[i+1][0] if i+1 < len(raw) else last)-b)), p) for i, (b, l, p) in enumerate(raw)]
    return m+[(last, 6, end)]


def harmony(har, n, bar, tonic, tail):
    out = []; prev = [*tonic]
    g = 0
    while g < n:
        h = har.get(g); prev = h[2:] if h else prev; out.append([g, min(bar, n-g), prev[0], prev[1]]); g += bar
    return out+[[n, tail, *tonic]]
