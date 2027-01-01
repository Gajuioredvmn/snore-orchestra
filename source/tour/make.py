"""巡迴關（第九關以後）：從一份關卡檔做出旋律、和聲、譜面、鼾聲音庫、節拍和標題卡音樂。

在 source 底下執行：
  python tour/make.py song 9     旋律、和聲、節拍、鼾聲音庫（要有公版樂譜）
  python chart/charts.py         全部譜面，會自動帶入巡迴關
"""
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
SRC = HERE.parent
ASSET = SRC.parent/'a'
SCORES = [Path('/home/claude/dl/pdx/PDMX/data'), Path('/home/claude/dl/pdmx/PDMX/data')]


def stages():
    return sorted(int(p.stem[1:]) for p in HERE.glob('s*.py') if p.stem[1:].isdigit())


def load(n):
    spec = importlib.util.spec_from_file_location(f'tour_s{n}', HERE/f's{n}.py')
    m = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(m)
    return m


def voices(path):
    f = next(p/(path+'.json') for p in SCORES if (p/(path+'.json')).exists())
    d = json.loads(f.read_text())
    r = d['resolution']
    out = []
    for t in d['tracks']:
        q = {}
        for x in t['notes']:
            if x.get('is_grace'):
                continue
            b = round(x['time']/r, 4)
            if b not in q or x['pitch'] > q[b][2]:       # 同時多音取最高的旋律音
                q[b] = [b, round(x['duration']/r, 4), x['pitch']]
        out.append([q[b] for b in sorted(q)])
    return out


def melody(s):
    if hasattr(s, 'MEL'):
        raw = [list(x) for x in s.MEL]
    else:
        v = voices(s.SCORE)
        raw = []
        for at, src, span, k, *shift in s.CUTS:
            for b, d, m in v[k]:
                if src-.001 <= b < src+span-.001:
                    raw.append([round(at+b-src, 4), min(d, src+span-b), m+(shift[0] if shift else 0)])
        raw += [list(x[:3]) for x in s.END]
    raw.sort()
    mel = []
    for i, (b, d, m) in enumerate(raw):
        if i+1 < len(raw):
            d = min(d, raw[i+1][0]-b)
        beat = .06 if abs(b-round(b)) < .01 else 0
        v = float(np.interp(b, *zip(*s.LOUD)))+beat
        if hasattr(s, 'SOFT') and d < s.SOFT[0]:                  # 很快的裝飾音唱小聲一點，主音才聽得清楚
            v *= s.SOFT[1]
        mel.append([round(b, 4), round(max(.1, d*.96), 4), m, round(min(1., v), 3)])
    return dict(mel=mel, beats=s.BEATS, tempo=[list(x) for x in s.TEMPO], x={}, sec=[])


def chords(s):
    """沒有手寫和聲的關：把每小節各聲部的音加起來，對到最像的三和弦，最低音當低音。"""
    f = next(p/(s.SCORE+'.json') for p in SCORES if (p/(s.SCORE+'.json')).exists())
    d = json.loads(f.read_text()); r = d['resolution']
    N = [(x['time']/r, (x['time']+x['duration'])/r, x['pitch']) for t in d['tracks'] if not t.get('is_drum') for x in t['notes']]
    kinds = [((0,4,7), 1.), ((0,3,7), 1.), ((0,4,7,10), .93), ((0,3,6), .88), ((0,3,7,10), .9)]
    out = []
    for at, src, span, *_ in s.CUTS:
        first = int(np.ceil(at/s.BAR-.001))*s.BAR
        for g in range(first, int(at+span), s.BAR):
            a = src+g-at; z = min(a+s.BAR, src+span)
            w = np.zeros(12); low = None
            for b, e, p in N:
                o = min(e, z)-max(b, a)
                if o > .05:
                    w[p % 12] += o
                    if b < a+.6 and (low is None or p < low):
                        low = p
            if w.sum() < .5:
                continue
            score = [(w[[(q+i) % 12 for i in k]].sum()*v/len(k)**.35+(.3 if low is not None and low % 12 == q else 0), q, k) for q in range(12) for k, v in kinds]
            _, q, k = max(score, key=lambda x: x[0])
            root = (low if low is not None else q)
            if root % 12 not in [(q+i) % 12 for i in k]:
                root = q
            while root > 47: root -= 12
            while root < 36: root += 12
            c = sorted({50+((q+i-50) % 12) for i in k})[:4]
            out.append([g, min(s.BAR, z-a), root, c])
    b, d_, p, _ = s.END[0]
    last = [x for x in out if x[0] < b][-1]
    tonic = p % 12
    out.append([b, d_, 36+((tonic-36) % 12), sorted({50+((tonic+i-50) % 12) for i in getattr(s, 'FINAL', (0, 4, 7))})])
    return out


def song(n):
    sys.path[:0] = [str(SRC/'music')]
    import breaths, pulse, snore_voices as sv
    s = load(n)
    m = melody(s)
    (ASSET/f'm{n}.json').write_text(json.dumps(m, separators=(',', ':')))
    (SRC/f'music/breaths/h{n}.json').write_text(json.dumps(getattr(s, 'HARMONY', None) or chords(s), separators=(',', ':')))
    _, T = breaths.song(n)
    # 每一人都備齊全曲每個音高
    need = {}
    for b, d, p, _ in m['mel']:
        k = p+s.SHIFT
        need[k] = max(need.get(k, 0), round(min(2.35, max(.70, T(b+d)-T(b)+.1)), 3))
    meta = dict(tr=[[0, s.SHIFT]], s={str(i): [[k, 0, d] for k, d in sorted(need.items())] for i in range(len(s.CAST))}, air={})
    (ASSET/f'breath{n}.json').write_text(json.dumps(meta, separators=(',', ':')))
    while len(sv.CAST) <= n:
        sv.CAST.append(None)
    sv.CAST[n] = s.CAST
    sv.SHIFT[n] = s.SHIFT
    sv.build(n)
    pulse.RESTS[n] = s.RESTS
    pulse.render(n)
    import grand
    grand.build(n)


def steer(line, haz, T, jack):
    """有人站在旁邊的時候，那個人的音交給同一邊的另一個人唱。"""
    line = sorted((list(x) for x in line), key=lambda x: (x[0], x[2]))
    out, moved, gone = [], 0, 0
    lit = lambda x: x[2] < 9 and any(x[2] == l and T(x[0]) < T(b)+.22 and T(x[0]+x[3]) > T(a)-.32 for a, b, l in haz)
    free = lambda x, l: not any(y is not x and y[2] == l and T(y[0])-jack < T(x[0]+x[3]) and T(y[0]+y[3])+jack > T(x[0]) for y in line)
    for x in line:
        if x[1] in ('tap', 'hold') and lit(x):
            y = [*x]; y[2] ^= 1
            if lit(y) or not free(x, y[2]):
                x[2] = -5; gone += 1; continue
            x[2] ^= 1; moved += 1
        elif x[1] == 'sw' and lit(x):
            print('  滑音撞到巡視', x[:3])
        out.append(x)
    return out, moved, gone


def add(C, melodies):
    """charts.py 做完前八關後呼叫。"""
    sys.path[:0] = [str(SRC/'chart')]
    import caiyin
    import charts
    import duo
    for n in stages():
        s, key = load(n), str(n)
        if not (ASSET/f'm{n}.json').exists():
            continue
        L = melodies[key] = json.loads((ASSET/f'm{n}.json').read_text())
        T = caiyin.clock(L)
        caiyin.MOOD[key] = s.MOOD
        if hasattr(s, 'GAP'):                     # 這一關一開始可以疏一點
            caiyin.FIRST[key] = s.GAP
        C[key] = {}
        for mode in 'EH':
            o = []
            for b0, text, *r in getattr(s, mode):
                charts.SW['d'] = r[1] if len(r) > 1 else .5
                o += charts.parse(text, b0, r[0] if r else .5)
            line = []
            for x in sorted(o, key=lambda x: (x['b'], x['l'])):
                q = min(L['mel'], key=lambda q: abs(q[0]-x['b'])+(0 if q[0] <= x['b']+.01 else .2))
                line.append([round(x['b'], 3), x['ty'], x['l'], round(x['d'], 3), q[2], round(q[3], 2),
                             x.get('k', 0), x.get('g', 0), int(abs(q[0]-x['b']) < .13 or x['ty'] == 'sw' and min(abs(u[0]-x['b']) for u in L['mel']) < .13)])
            miss = [x[:3] for x in line if not x[8]]
            if miss:
                print('  沒對到旋律', n, mode, miss)
            if getattr(s, 'STRICT', 0):          # 旋律休息的地方不留音符
                line = [x for x in line if x[8]]
            C[key][mode], k = caiyin.enrich(key, mode, line, L)
            if hasattr(s, 'tune'):
                s.tune(mode, C[key][mode], L)
        duo.CF[key] = s.DUET
        duo.LOCK[key] = [(T(b)-.3, T(b+4)) for b in getattr(s, 'LOOK', [])]
        duo.add_duets({key: C[key]}, melodies)
        harmony = json.loads((SRC/f'music/breaths/h{n}.json').read_text())
        for mode in 'EH':
            C[key][mode], k2 = caiyin.bass(key, mode, C[key][mode], L, harmony)
            if hasattr(s, 'HAZ'):
                for q in (mode, 'DX'['EH'.index(mode)]):
                    C[key][q], *k3 = steer(C[key][q], s.HAZ, T, .27 if q in 'ED' else .22)
                    print('  讓開巡視', n, q, '換手', k3[0], '拿掉', k3[1])
            ts = sorted({T(x[0]) for x in C[key][mode]})
            ends = [T(x[0]+x[3]) for x in C[key][mode]]
            hit = sum(any(abs(q[0]-x[0]) < .02 for x in C[key][mode]) for q in L['mel'])
            print(n, mode, '音符', len(C[key][mode]), '每秒', round(len(ts)/ts[-1], 2), '按到旋律', round(hit/len(L['mel']), 2),
                  '最密兩秒', max(sum(a <= t < a+2 for t in ts) for a in ts)/2, '最短', round(min(np.diff(ts)), 3),
                  '補低音', k2, '最長空檔', round(max(np.diff(ts)), 2), '全長', round(T(L['beats']), 1))


if __name__ == '__main__':
    for arg in sys.argv[2:]:
        song(int(arg))
