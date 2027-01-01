"""照採好的旋律排譜：每個音符都落在旋律真的出聲的那一刻。長音按住，快的挑重拍，音高往左往右走。
chart(MEL, TEMPO, h) → 跟手排一樣的 [(拍, 文字, 一格幾拍)]；special＝[(拍, 文字, 格, 佔幾拍)] 先放，旋律讓開。"""
import bisect


def clock(tempo):
    bs = [b for b, _ in tempo]; vs = [v for _, v in tempo]
    def v(b):
        i = bisect.bisect_right(bs, b)-1
        if i < 0: return vs[0]
        if i >= len(bs)-1: return vs[-1]
        return vs[i]+(vs[i+1]-vs[i])*(b-bs[i])/max(1e-6, bs[i+1]-bs[i])
    T = [0.]; n = int((bs[-1]+12)*16)
    for k in range(n): T.append(T[-1]+60/v(k/16)/16)
    return lambda b: T[min(n, int(b*16))]+(b*16-int(b*16))*(T[min(n, int(b*16)+1)]-T[min(n, int(b*16))])


def chart(mel, tempo, h, last, bar=4, off=0, special=(), gap=(.36, .185), hold=.66, tail=.16, double=(), harm=None, win=8, side=.30, maxhold=3.2, same=None):
    t = clock(tempo); g = gap[1 if h else 0]; out = []; busy = [(b-.02, b+n-.02) for b, _, _, n in special]
    free = lambda b: not any(a <= b < z for a, z in busy)
    N = [(b, l, p) for b, l, p in mel if b < last-.01 and free(b)]
    def w(i):
        b, l, p = N[i]; x = (b-off) % bar; q = abs(b-round(b)) < .02
        return (3 if x < .02 else 1.6 if abs(x-bar/2) < .02 else 1. if q else .3 if abs((b*2) % 1) < .02 else 0)+min(1.5, (t(b+l)-t(b))*2)+(.25 if i and abs(p-N[i-1][2]) > 4 else 0)
    keep = set(); order = sorted(range(len(N)), key=lambda i: -w(i)); tt = [t(b) for b, _, _ in N]
    for i in order:   # 重的先挑，太近的讓開
        j = i-1; ok = True
        while j >= 0 and tt[i]-tt[j] < g-.004:
            if j in keep: ok = False; break
            j -= 1
        j = i+1
        while ok and j < len(N) and tt[j]-tt[i] < g-.004:
            if j in keep: ok = False; break
            j += 1
        if ok: keep.add(i)
    K = sorted(keep); last_t = [-9.]*4; pl = 1; ph = None; hold_end = -9
    for n, i in enumerate(K):
        b, l, p = N[i]; near = [q for c, _, q in N if abs(c-b) <= win]; lo, hi = min(near), max(near); x = (p-lo)/max(5, hi-lo); lane = min(3, int(x*4))
        nx = N[K[n+1]][0] if n+1 < len(K) else last; lim = min([a for a, _ in busy if a > b] or [1e9]); end = min(b+l, nx, lim+.02); d = t(end)-t(b); isH = d > hold
        if isH: end = min(end, next((c/4 for c in range(int(b*4)+1, int(end*4)+8) if t(c/4)-t(b) > maxhold), 1e9))
        need = same[1 if h else 0] if same else (.24 if h else .40)
        if ph is not None:  # 音往上走就往右、往下走就往左；同一個音兩邊輪流
            if p == ph: lane = {0: 1, 1: 2, 2: 1, 3: 2}[pl] if tt[i]-last_t[pl] < .9 else pl
            elif p > ph and lane <= pl and pl < 3: lane = pl+1
            elif p < ph and lane >= pl and pl > 0: lane = pl-1
        if tt[i]-last_t[lane] < need: c = [q for q in (lane+1, lane-1, lane+2, lane-2, lane+3, lane-3) if 0 <= q <= 3 and tt[i]-last_t[q] >= need]; lane = c[0] if c else max(range(4), key=lambda q: tt[i]-last_t[q])
        st = .25 if abs(b*2-round(b*2)) > .02 or (l % .5 > .02 and isH) else .5; two = any(abs(b-c) < .02 for c in double); m = (lane+2) % 4 if abs(lane-(lane+2) % 4) > 1 else 3-lane
        if isH:
            k = max(1, int(round((end-b)/st-max(1, tail/((t(end)-t(b))/max(.25, end-b))/st)))); s = 'abcd'[lane]; s = f"[{s}{'abcd'[m]}]" if two else s; out.append((b, s+'-'*k, st)); last_t[lane] = t(b+(k+1)*st)
            if two: last_t[m] = last_t[lane]
        else:
            s = f"[{lane}{m}]" if two else str(lane); out.append((b, s, st)); last_t[lane] = tt[i]
            if two: last_t[m] = tt[i]
        pl, ph = lane, p
    for b, s, st, n in special: out.append((b, s, st))
    return sorted(out, key=lambda x: x[0])
