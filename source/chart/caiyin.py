"""採音：聽到一聲旋律，手上就有一下。

規則（整理自音樂遊戲譜師的教學與太鼓四難度實測）
1. 只採真的有聲音的拍點，不憑空加音。
2. 正拍先採，再採反拍，最後才採更細的音。
3. 長音交給長按、搓和連點，裡面不另外塞音。
4. 音高往上就往右邊的人走，同音留在同一個人，重複的樂句手法一樣。
5. 密度跟著樂曲的情緒走，安靜處稀、高潮處密。
"""
import numpy as np

# 每首歌的情緒曲線：（拍, 0 安靜～1 高潮）
MOOD = {
    '1': [(0,.15),(44,.35),(72,.55),(104,.35),(136,.75),(192,1)],
    '2': [(0,.2),(36,.6),(76,.35),(108,.8),(160,1)],
    '3': [(0,0),(52,.25),(84,.45),(116,.75),(147,1),(200,1)],
    '4': [(0,.4),(80,.6),(192,.35),(256,.7),(352,1)],
    '5': [(0,.1),(36,.3),(68,.5),(132,.8),(196,.4),(244,.7),(288,1),(318,1)],
    '6': [(0,.3),(40,.5),(56,.35),(72,.75),(104,1)],
    '7': [(0,.5),(40,.8),(72,.25),(114,.4),(130,.7),(178,1),(213,1)],
    '8': [(0,.3),(60,.35),(106,.8),(118,.55),(174,.7),(222,.9),(265,1)],
}
# 兩下之間最短幾秒：安靜處、高潮處
GAP = {'E': (.42, .265), 'H': (.225, .160)}
PEAK = {'E': 3.2, 'H': 4.6}                                 # 任何兩秒內平均每秒最多幾下
FIRST = {'1': {'E': (.48, .34)}, '2': {'E': (.44, .31)}, '3': {'H': (.285, .15)}}   # 前兩關是新手關
JACK = {'E': .27, 'H': .225}                                # 同一個人連點最短間隔
SING = ('tap', 'hold', 'fl')


def clock(score):
    g = np.arange(0, score['beats'] + 16, 1/48)
    q = np.interp(g, [x for x, _ in score['tempo']], [y for _, y in score['tempo']])
    t = np.concatenate([[0], np.cumsum(60/q[:-1]/48)])
    return lambda b: float(np.interp(b, g, t))


def strength(b):
    for step, rank in ((1, 0), (.5, 1), (.25, 2)):
        if abs(b/step - round(b/step)) < .02:
            return rank
    return 1.5   # 三連音


def patrol(mode, line):
    """第三關班長的手電筒照哪張床（跟 defs.js 的 haz 同一套），補音時讓開。"""
    spans = ([(20,27),(28,35),(36,51),(52,59),(60,67),(68,75),(76,83),(84,91),(92,99),(100,107),(108,115),(116,123),(124,131),(132,139),(140,147)]
             if mode == 'H' else [(20,35),(36,51),(52,67),(68,83),(84,99),(100,115),(116,131),(132,147)])
    out, last = [], -1
    for a, b in spans:
        free = [l for l in range(4) if not any(x[2] == l and x[0]+x[3] > a-.6 and x[0] < b+.6 for x in line)]
        if free:
            last = next((x for x in free if x != last and x != 3), free[0])
            out.append((a-.6, b+.6, last))
    return out


def enrich(song, mode, line, score, lanes=None):
    """回傳補過音的譜。原有的音一顆都不動。"""
    T = clock(score)
    xs, ys = zip(*MOOD[song])
    lo, hi = FIRST.get(song, {}).get(mode, GAP[mode])
    need = lambda b: lo + (hi - lo)*float(np.interp(b, xs, ys))
    notes = [list(x) for x in line]
    own = sorted({x[2] for x in notes if x[1] == 'tap' and x[2] < 9})
    lanes = lanes or own
    # 按住、搓、狂點、滑過、指揮手勢進行時，手上已經有事
    busy = []
    for x in notes:
        a, z = T(x[0]), T(x[0]+x[3])
        if x[1] in ('hold', 'rub', 'mash'):
            busy.append((a-.01, z+(.24 if mode == 'E' else .13)))
        elif x[1] in ('sw', 'ges', 'fl'):
            pad = .30 if mode == 'E' else .20
            busy.append((a-pad, a+pad))
    pitch = {round(q[0], 3): q[2] for q in score['mel']}
    times = sorted({round(T(x[0]), 4) for x in notes})
    # 一筆滑過的四顆只算一個動作
    hits = [T(x[0]) for x in notes if not (x[1] == 'sw' and x[6])]
    added = []
    todo = sorted(score['mel'], key=lambda q: (strength(q[0]), q[0]))
    done = {round(x[0], 3) for x in notes}
    for q in todo:
        b, t = round(q[0], 3), T(q[0])
        if b in done or any(a <= t <= z for a, z in busy):
            continue
        i = np.searchsorted(times, t)
        near = min([t-times[i-1]] if i else [9], default=9)
        near = min(near, times[i]-t if i < len(times) else 9)
        rank = strength(b)
        if near < need(b)*(1 if rank < 2 else 1.06):
            continue
        crowd = 1+max(sum(1 for y in hits if a <= y < a+2) for a in (t-1.99, t-1.5, t-1, t-.5, t))
        if crowd > 2*PEAK[mode]:
            continue
        hits.append(t)
        times.insert(i, round(t, 4)); done.add(b)
        added.append([b, 'tap', None, 0, q[2], round(q[3], 2), 0, 0, 1])
    lit = patrol(mode, line) if song == '3' else []
    # 由前往後排手指
    every = sorted(notes+added, key=lambda x: (x[0], x[2] if x[2] is not None else 9))
    for i, x in enumerate(every):
        if x[2] is not None:
            continue
        t = T(x[0])
        prev = next((y for y in reversed(every[:i]) if y[2] is not None and y[2] < 9), None)
        after = next((y for y in every[i+1:] if y[2] is not None and y[2] < 9), None)
        # 前面同一音高最近一次由誰唱，讓重複樂句保持同樣手法
        same = next((y[2] for y in reversed(every[:i]) if y[2] in lanes and y[4] == x[4] and x[0]-y[0] < 24), None)
        zone = {y[2] for y in notes if y[2] in lanes and abs(y[0]-x[0]) <= 4 and y[1] in SING} or set(lanes)
        step = 0 if not prev else int(np.sign(x[4]-prev[4]))
        best = None
        for l in lanes:
            cost = 0.
            if prev:
                want = min(max(lanes), max(min(lanes), prev[2]+step))
                cost += abs(l-want)*1.0
                if step and l == prev[2]:
                    cost += .8
            if same is not None and l != same:
                cost += .9
            if any(a < x[0] < b and l == k for a, b, k in lit):
                cost += 100
            if l not in zone:
                cost += 1.6
            for y in every[max(0, i-6):i+7]:
                if y is x or y[2] != l:
                    continue
                gap = abs(T(y[0])-t) if y[3] == 0 or y[0] > x[0] else t-T(y[0]+y[3])
                if gap < JACK[mode]:
                    cost += 40
                elif gap < JACK[mode]*1.3:
                    cost += .5
            if best is None or cost < best[0]-1e-9:
                best = (cost, l)
        x[2] = best[1] if best[0] < 40 else None
    kept = [x for x in every if x[2] is not None]
    return sorted(kept, key=lambda x: (x[0], x[2])), sum(1 for x in added if x[2] is not None)


def bass(song, mode, line, score, harmony, wait=.98, start=2.2):
    """旋律拉長音或休息超過一秒時，改採這一拍的低音，讓手不停下來。"""
    T = clock(score)
    line = [list(x) for x in line]
    onset = {round(q[0], 3) for q in score['mel']}
    lanes = sorted({x[2] for x in line if x[1] == 'tap' and x[2] < 9})
    added = 0
    while True:
        line.sort(key=lambda x: (x[0], x[2]))
        end, last, gap = 0., None, None
        for x in line:
            a = T(x[0])
            if a-max(end, start if end == 0 else 0) > (wait if end else .55):
                gap = (end, a, last, x)
                spot = None
                lo, hi = max(end, start if end == 0 else 0), a
                for h in harmony:
                    k = 0
                    while k < h[1]-.01:
                        b = h[0]+k; t = T(b); k += 1
                        room = min(t-lo if end else 9, hi-t)
                        if t < lo-.01 or room < .42 or round(b, 3) in onset:
                            continue
                        # 後面還有沒按到的旋律，就讓上一口把它唱完
                        if any(b < o < gap[3][0]-.01 for o in onset):
                            continue
                        score_ = -abs(t-(lo+hi)/2) if end else -t
                        if spot is None or score_ > spot[0]:
                            spot = (score_, b, h[2])
                if spot:
                    break
                gap = None
            end = max(end, T(x[0]+x[3])); last = x
        if not gap or not spot:
            return line, added
        # 低音交給左邊的人，避開剛唱完和馬上要唱的
        avoid = {y[2] for y in gap[2:] if y}
        if song == '3':
            avoid |= {k for a, b, k in patrol(mode, line) if a < spot[1] < b}
        seat = next((l for l in lanes if l not in avoid), lanes[0])
        line.append([round(spot[1], 3), 'tap', seat, 0, spot[2], .84, 0, 0, 0, 'bass'])
        added += 1
