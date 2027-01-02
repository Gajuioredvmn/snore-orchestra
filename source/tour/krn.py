"""讀 Humdrum **kern 樂譜（公版）：回傳 [(拍, 長, 音, 行)]，行 0 是最左邊（低音）。"""
import re
from fractions import Fraction as Fr
ST = dict(c=0, d=2, e=4, f=5, g=7, a=9, b=11)
def pitch(t):
    m = re.search(r'([a-gA-G])\1*', t)
    if not m: return None
    s = m.group(0); n = len(s); p = ST[s[0].lower()]+(60+12*(n-1) if s[0].islower() else 48-12*(n-1))
    return p+t.count('#')-t.count('-')
def dur(t):
    m = re.search(r'(\d+)(%(\d+))?(\.*)', t)
    if not m: return None
    d = int(m.group(1)); q = Fr(8) if d == 0 else Fr(4, d)*(int(m.group(3)) if m.group(3) else 1); a = q
    for _ in m.group(4): a /= 2; q += a
    return q
def read(path):
    N, t, col, kern, end, bars = [], Fr(0), None, [], [], []
    for l in open(path, encoding='utf8', errors='ignore'):
        l = l.rstrip('\n')
        if not l or l.startswith('!'): continue
        F = l.split('\t')
        if l.startswith('**'): kern = [f == '**kern' for f in F]; col = [i for i in range(len(F))]; end = [Fr(0)]*len(F); continue
        if l[0] == '=': bars.append(float(t)); continue
        if l[0] == '*':
            if any(f in ('*^', '*v', '*-', '*x') for f in F):
                K, C, E, i = [], [], [], 0
                while i < len(F):
                    if F[i] == '*^': K += [kern[i]]*2; C += [col[i]]*2; E += [end[i]]*2
                    elif F[i] == '*v':
                        j = i
                        while j+1 < len(F) and F[j+1] == '*v' and col[j+1] == col[i]: j += 1
                        K.append(kern[i]); C.append(col[i]); E.append(max(end[i:j+1])); i = j
                    elif F[i] != '*-': K.append(kern[i]); C.append(col[i]); E.append(end[i])
                    i += 1
                kern, col, end = K, C, E
            continue
        # 資料行：現在的時間 = 最早結束的那一行
        act = [i for i, f in enumerate(F) if kern[i] and f != '.']
        grace = all('q' in F[i].lower() for i in act) if act else False
        if act and not grace:
            t = max([end[i] for i in act])
            for i in act:
                for tok in F[i].split(' '):
                    if 'q' in tok.lower(): continue
                    d = dur(tok)
                    if d is None: continue
                    end[i] = t+d
                    if 'r' in tok: continue
                    p = pitch(tok)
                    if p is not None and not ('_' in tok or ']' in tok): N.append((float(t), float(d), p, col[i]))
                    elif p is not None:
                        for k in range(len(N)-1, -1, -1):
                            if N[k][2] == p: N[k] = (N[k][0], float(t+d)-N[k][0], p, N[k][3]); break
    return N, bars
def top(N, a, z, col=1, lo=55):
    B = {}
    for b, d, p, c in N:
        if c == col and a-.001 <= b < z-.001 and p >= lo and p > B.get(b, (0, 0))[1]: B[b] = (d, p)
    return sorted((b, d, p) for b, (d, p) in B.items())
def chords(N, src, n, at, step=4, u=0, k=1.):
    """從樂譜猜每一小節的和弦：{拍: [拍, 長, 低音, [三個音]]}"""
    H = {}; last = None
    for i in range(int(round(n/step))):
        a = src+i*step; W = [0.]*12; lowp = (999, 0)
        for b, d, p, c in N:
            o = min(b+d, a+step)-max(b, a)
            if o > .01: W[p % 12] += o*(1.4 if c == 0 else 1.); lowp = min(lowp, (p, b))
        best = None
        for r in range(12):
            for q, w in ((( 0,4,7), 1.), ((0,3,7), .98), ((0,4,10), .96), ((0,3,6), .86)):
                s = sum(W[(r+x) % 12] for x in q)*w+(.25*sum(W)/12 if lowp[0] % 12 == r else 0)-.35*(sum(W)-sum(W[(r+x) % 12] for x in q))
                if best is None or s > best[0]: best = (s, r, q)
        if sum(W) < .2 and last: best = last
        last = best; _, r, q = best; r = (r+u) % 12; root = 36+r if r < 9 else 24+r; root = root if root >= 36 else root+12
        H[at+i*step/k] = [at+i*step/k, step/k, root, sorted(48+(r+x) % 12+(12 if (r+x) % 12 < 3 else 0) for x in q)]
    return H
