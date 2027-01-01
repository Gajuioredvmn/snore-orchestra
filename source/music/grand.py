"""打呼樂團：跟著曲子一層一層加人，最後全員齊唱。python music/grand.py [關卡 …]（在 source 底下）

輸出 a/choir{n}.mp3。所有聲音都是 snore_voices 的打呼聲，落在拍子和和弦上。
  低音 → 和聲長音 → 走動的和弦 → 對旋律 → 旋律齊唱、高低八度 → 呼嚕定音鼓和吸氣漸強
遊戲裡彈得準就全開，漏拍會縮小（audio.js 的 choirLevel）。
"""
import importlib.util, json, re, sys
from functools import lru_cache
import numpy as np
from scipy.signal import fftconvolve
from breaths import A, D, SR, bp, encode, norm, song
import snore_voices as sv
import pulse

SRC = D.parent.parent
SHAPE = None


def shapes():
    global SHAPE
    if SHAPE is None:
        t = (SRC/'src/expression.js').read_text()
        t = t[t.index('const shape'):t.index('];\nfill(shape')]+']'
        t = re.sub(r'^const shape =', '', t); t = re.sub(r',\s*\]$', ']', t.strip())
        SHAPE = json.loads(re.sub(r'(?<![\d])\.(\d)', r'0.\1', re.sub(r',(\s*\])', r'\1', t)))
    return SHAPE


def plan(n, m):
    """每一拍的編制大小 0～1。整首往上長，中間留呼吸，最後五分之一只往上、不回頭。"""
    N = m['beats']; mel = m['mel']
    f = SRC/f'tour/s{n}.py'
    if f.exists():
        sp = importlib.util.spec_from_file_location(f'ts{n}', f); s = importlib.util.module_from_spec(sp); sp.loader.exec_module(s)
        line = [list(x) for x in s.LOUD]; rests = s.RESTS
    else:
        line = shapes()[n]; rests = pulse.RESTS[n]
    b = np.arange(0, N+8, .25); v = np.interp(b, *zip(*line)); lo, hi = np.percentile(v, 4), np.percentile(v, 96)
    wave = np.clip((v-lo)/(hi-lo), 0, 1); x = np.clip(b/N, 0, 1)
    I = .10+.58*x+.36*(wave-.45)
    # 最後一段從哪裡開始：八成附近、前面空最久的那一句
    gap = [(q[0]-p[0]-.25*abs(q[0]/N-.78)*40, q[0]) for p, q in zip(mel, mel[1:]) if .70 < q[0]/N < .86]
    P = max(gap)[1]
    u = np.clip((b-P)/(mel[-1][0]-P), 0, 1)
    I = np.where(b >= P, .74+.26*u, np.minimum(I, .80))
    hush = (b >= P-2) & (b < P); I[hush] = np.minimum(I[hush], .34)
    return (lambda q: float(np.interp(q, b, np.clip(I, .05, 1)))), P, rests


def reel(m, H):
    """第七關的片頭是尾奏剪過去的（src/cinema.js 的 reels），和聲跟旋律要一起剪。"""
    R = [(0,16,130,1),(24,40,146,1),(48,56,130,1),(64,72,138,1),(79.5,80,145.5,1),(80,88,130,2)]
    def move(rows):
        out = []
        for x in rows:
            b, d = x[0], x[1]
            for lo, hi in _free(R, m['beats']):          # 沒剪的地方照舊，長音到剪接點為止
                a, z = max(b, lo), min(b+d, hi)
                if z-a > .05 and (a == b or len(x) == 4 and isinstance(x[3], list)): out.append([a, z-a, *x[2:]])
            for to, end, src, sp in R:
                a, z = max(b, src), min(b+d, src+(end-to)*sp)
                if z-a > .05: out.append([round(to+(a-src)/sp, 4), (z-a)/sp, *x[2:]])
        return sorted(out, key=lambda x: x[0])
    return {**m, 'mel': move(m['mel'])}, move(H)


def _free(R, beats):
    at, out = 0, []
    for a, z, *_ in sorted(R):
        if a > at: out.append((at, a))
        at = max(at, z)
    return out+[(at, beats+8)]


@lru_cache(4000)
def note(name, midi, d, seed, depth=.30, air=.14, bright=0.):
    return sv.sing(name, midi, d, seed, depth=depth, air=air, bright=bright).astype('f4')


def build(n):
    m, T = song(n); H = json.loads((D/f'h{n}.json').read_text())
    if n == 7:
        m, H = reel(m, H)
    if n == 4:
        H = [[a*2 if False else a, 2, *r[-2:]] for a, *r in H]
    tr = json.loads((A/f'live{n}.json').read_text())['tr']; shift = tr[0][1]
    I, P, rests = plan(n, m); mel = m['mel']; last = mel[-1][0]
    L = round((T(m['beats'])+2.2)*SR); dry = np.zeros((2, L)); wet = np.zeros((2, L)); rng = np.random.default_rng(900+n)
    quiet = lambda b: any(a-.01 <= b < z-.01 for a, z in rests) and b < last-.01
    def stop(b, e):                            # 全體停的地方，長音也要停
        for a, z in rests:
            if b < a < e and a < last: e = a
        return e

    def put(y, t, g, pan, w=.5):
        i = round((.1+t)*SR); y = y[:max(0, L-i)]
        if i < 0 or not len(y): return
        lr = (np.sqrt((1-pan)/2), np.sqrt((1+pan)/2))
        for c in (0, 1):
            dry[c, i:i+len(y)] += y*g*lr[c]; wet[c, i:i+len(y)] += y*g*w*lr[c]

    def swell(y, up, top=1.):
        k = max(1, int(up*len(y))); e = np.ones(len(y)); e[:k] = (1-top)+top*np.sin(np.linspace(0, np.pi/2, k))**1.5; return y*e

    def crowd(name, p, t, d, g, pans, top=0., up=.5, seed=0, **k):
        """幾個人唱同一個音：每個人差一點點音準、晚一點點。"""
        d = round(max(.12, d), 2)
        for i, pan in enumerate(pans):
            y = note(name, p, d, seed*7+i, **k); c = (0, -7, 6, -4, 9)[i % 5]; r = 2**(c/1200)
            if c: y = np.interp(np.arange(0, len(y)-1, r), np.arange(len(y)), y)
            put(swell(y, up, top) if top else y, t+(0, .009, .016, .012, .02)[i % 5]*(1 if d > .3 else .5), g/len(pans)**.62, pan)

    def thump(t, g, p):                         # 呼嚕定音鼓
        y = sv.sing('deep', p, .8, 3, depth=.6, air=.1)*np.exp(-np.arange(int(.8*SR))/SR/.20)
        h = bp(rng.standard_normal(int(.8*SR)), 50, 260); h = norm(h)*np.exp(-np.arange(len(h))/SR/.05)*.12
        put(y*1.25+h, t, g, 0, .8)

    def rush(t0, t1, g):                        # 大家一起吸氣，越吸越滿
        d = t1-t0
        for q, (name, pan) in enumerate((('nose', -.8), ('high', .8), ('hum', 0))):
            y = norm(bp(sv.breath(name, d, .4), 300, 9000)); u = np.arange(len(y))/len(y)
            put(y*u**2.4*np.clip((1-u)/.03, 0, 1)*.143, t0, g, pan, .9)

    f = SRC/f'tour/s{n}.py'                      # 輪唱：別的聲部晚一點進來，一起放在合唱裡
    if f.exists() and 'ECHO' in f.read_text():
        sp = importlib.util.spec_from_file_location(f'te{n}', f); mod = importlib.util.module_from_spec(sp); sp.loader.exec_module(mod)
        for q, (b, l, p, who, g, pan) in enumerate(mod.ECHO): crowd(who, p, T(b), T(b+l)-T(b), g, (pan-.08, pan+.08), .15, .3, seed=q % 9, air=.10)

    H = [h for h in H if not quiet(h[0]) or any(abs(h[0]-q[0]) < .05 for q in mel)]
    for h in H: h[3] = sorted(p for p in h[3] if p is not None)
    prev = None; inner = None; lastbass = -9; lasthit = -9
    merged = []                                  # 一樣的和弦接成一口長音
    for h in H:
        if merged and merged[-1][2] == h[2] and merged[-1][3] == h[3] and abs(merged[-1][0]+merged[-1][1]-h[0]) < .02 and T(h[0]+h[1])-T(merged[-1][0]) < 2.6: merged[-1][1] += h[1]
        else: merged.append(list(h))
    for b, ln, root, ch in merged:
        end = stop(b, b+ln); t = T(b); d = T(end)-t; i = I(b); fin = b >= last-.3
        if d < .09: continue
        if fin: d = max(d, 2.6); i = 1
        r = root
        while r > 50: r -= 12
        while r < 36: r += 12
        # 低音
        if i > .07 and root is not None:
            g = .30+.54*i; crowd('deep', r, t, min(d*1.02, 3), g, (-.1, .12) if i < .7 else (-.25, 0, .25), .25, .3, depth=.45)
            if i > .62: crowd('low', r+12, t, min(d, 2.4), .34*i, (-.35, .35), .2, .3, depth=.4)
        # 和聲長音，人越來越多
        if ch and i > .26:
            k = np.clip((i-.2)/.8, 0, 1); pans = (-.55, .55) if i < .55 else (-.85, -.3, .35, .9)
            for q, p in enumerate(ch[:3]):
                crowd(('hum', 'nose', 'high')[q % 3], p, t, d+.06, .13+.15*k, pans if q % 2 else pans[::-1], .7, .45, seed=q, air=.10)
            if i > .72:
                for q, p in enumerate(ch[:3]):
                    crowd('high' if q else 'nose', p+12, t, d+.05, .07*k, (-.95, .95), .6, .5, seed=q+5, air=.08)
        # 定音鼓
        if i > .6 and ch and t-lasthit > (.9 if i < .85 else .42):
            thump(t, .30+.5*i, r if r > 40 else r); lasthit = t
        # 對旋律：法國號那樣的長線，跟旋律反著走
        if len(ch) > 1 and i > .5 and d > .28:
            now = min(mel, key=lambda q: abs(q[0]-b))[2]+shift
            pool = [p+o for p in ch for o in (0, 12) if 52 <= p+o <= 70 and abs(p+o-now) > 2] or ch
            a = inner or 60; inner = min(pool, key=lambda p: abs(p-a)+(3 if p == a else 0)+(0 if prev is None or (p-a)*(now-prev) <= 0 else 1.5)); prev = now
            crowd('hum', inner, t, d, (.14+.17*i)*(.42 if i > .72 else 1), (-.6, -.35, -.1), .35, .35, seed=9, bright=.3, air=.08)
    # 走動的和弦：半拍一格，換算成秒在 0.2～0.4 之間
    sec = (T(m['beats']*.6+1)-T(m['beats']*.6)); cell = 1.
    while sec*cell > .42: cell /= 2
    while sec*cell < .19: cell *= 2
    three = all(abs(h[1]-3) < .1 for h in merged[2:12]) or n in (25,)
    b = 0.; c = 0
    while b < last-.05:
        h = next((h for h in merged if h[0] <= b+.001 < h[0]+h[1]), None); i = I(b)
        if h and h[3] and i > .44 and not quiet(b):
            pos = round((b-h[0])/cell); ch = h[3]; order = (0, 1, 2, 1) if len(ch) > 2 else (0, 1)
            p = ch[order[pos % len(order)] % len(ch)]+(12 if i > .66 and pos % 2 else 0)
            dd = (T(b+cell)-T(b))*.82; k = (i-.44)/.56
            crowd('nose' if pos % 2 else 'low', p, T(b), dd, .11+.17*k, (.75, .4) if pos % 2 else (-.75, -.4), depth=.22, air=.10, seed=pos % 3)
        b = round(b+cell, 4); c += 1
    # 旋律：先有人在下面八度陪，最後全部齊唱再加高八度
    for b, ln, p, v in mel:
        i = I(b); p = p+next(s for x, s in reversed(tr) if x <= b+.001); d = max(.1, T(b+ln)-T(b)); t = T(b)
        if b >= last-.01: d = max(d, 2.6); i = 1
        if i > .60:
            k = (i-.6)/.4; q = p-12 if p-12 >= 43 else p
            crowd('low', q, t, d, (.16+.26*k)*max(v, .7), (-.5, .5), depth=.3)
        if i > .74:
            k = (i-.74)/.26; crowd('hum', p, t, d, (.42+.85*k)*max(v, .75), (-.6, -.2, .2, .6), bright=1.6, depth=.22)
            if p+12 <= 88: crowd('high', p+12, t, d, (.12+.36*k)*max(v, .75), (-.6, .6), depth=.18, air=.06)
    # 段落前的吸氣和滾奏
    marks = [P, last]; grid = np.arange(8, m['beats'], .5); lev = np.array([I(x) for x in grid])
    for a in range(8, len(grid)):
        if lev[a]-lev[max(0, a-6)] > .17 and all(abs(grid[a]-x) > 12 for x in marks): marks.append(grid[a])
    for x in marks:
        t1 = T(x); t0 = max(0, t1-(1.9 if x in (P, last) else 1.2)); g = .5+.5*I(x)
        if not any(a < x+.01 and z > x-1.5 and z-a > .6 for a, z in rests) or x == P: rush(t0, t1, .55*g)
        if x in (P, last):
            r = next((h[2] for h in reversed(merged) if h[0] <= x+.01), 40)
            while r > 47: r -= 12
            s = max(t0, t1-1.4)
            if x == P or not quiet(x-1):
                for q in np.arange(s, t1-.05, .085): thump(q, .10+.32*((q-s)/(t1-s))**1.6, r)
    # 大廳殘響，越後面越大
    k = int(2.3*SR); rv = np.random.default_rng(5).standard_normal((2, k))*np.exp(-np.arange(k)/SR*2.9); rv[:, :int(.018*SR)] = 0
    out = np.empty_like(dry); tt = np.arange(L)/SR-.1; beats = np.linspace(0, m['beats'], 800); env = np.interp(tt, [T(x) for x in beats], [I(x) for x in beats])
    for c in (0, 1):
        h = bp(rv[c], 180, 5200); h /= np.sqrt((h**2).sum()); w = fftconvolve(wet[c], h)[:L]; out[c] = dry[c]+w*(.38+.5*env)
    # 乾淨：四度音以下只留低音那一截，高頻柔一點
    out = np.stack([bp(x, 42, 11000) for x in out]); out *= .50+.72*env**1.6
    pk = np.percentile(np.abs(out), 99.97); out *= .80/pk; out = np.where(np.abs(out) > .8, np.sign(out)*(.8+.18*np.tanh((np.abs(out)-.8)/.18)), out)
    fade = np.clip((L-np.arange(L))/(.5*SR), 0, 1); out *= fade; out[:, :int(.06*SR)] = 0
    encode(A/f'choir{n}.mp3', out.T.astype('f4'), 128)
    db = [round(float(20*np.log10(np.sqrt((out[:, int(L*a/10):int(L*(a+1)/10)]**2).mean())+1e-6)), 1) for a in range(10)]
    print(n, '高潮從第', P, '拍', '每一成的音量', db, (A/f'choir{n}.mp3').stat().st_size//1024, 'KB', flush=True)


if __name__ == '__main__':
    for x in map(int, sys.argv[1:] or [*range(1, 9), 9, 17, 25, 41]): build(x)
