"""第五十九關〈製茶廠〉：江蘇民歌〈茉莉花〉。

旋律取自公版樂譜（PDMX，四重奏改編）的三段：素的一遍、兩段加花。
一家四口輪流翻茶：醒著翻茶的那一個不打呼，他那一道就沒有音符。換班的時候，手指滑過去再滑回來。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, tk
F = tk.find('S/j/QmSjKAm23dRX')
LAST, BEATS = 162, 172
P = [(0,F,0,54,0), (54,F,108,54,0), (108,F,162,54,0)]
RAW, HAR = tk.parts(P, LAST)
RAW = tk.fill(RAW, HAR, LAST, [(0, LAST)], mn=1.)
MEL = cut.mel(RAW, LAST, 84); END = [(LAST, 7, 84, 1.)]
HARMONY = cut.harmony(HAR, LAST, 2, (48,[52,55,60]), 10)
ECHO = [(b, max(.4, l), p-12, 'low', .46, -.3) for b, l, p in RAW if b >= 108 and b % .5 < .01]
TEMPO = [(0,88),(8,94),(50,90),(54,96),(104,96),(108,100),(150,100),(160,88),(162,80),(172,80)]
LOUD = [(0,.44),(27,.54),(54,.66),(81,.76),(108,.90),(135,1),(162,1),(172,1)]
MOOD = [(0,.3),(54,.3),(81,.1),(108,.6),(162,1)]
RESTS = [(168,172)]
SHIFT = 0
CAST = ('low', 'nose', 'hum', 'high')
DUET = dict(ph=8, co=[14,22,38,46,62,70,88,98,116,124,142,150], sw=[])
TURN = [25, 52, 79, 106, 133]                         # 換班：滑過去、滑回來
SHIFTS = [(0,1), (27,2), (54,1), (81,0), (108,0), (135,-1)]   # 從哪一拍開始，誰醒著
SP = [(b, '>', .25, .95) for b in TURN]+[(b+1, '<', .25, .95) for b in TURN]+[(LAST, '[ad]------', .5, 5)]
E, H = tk.charts(MEL, TEMPO, LAST, SP, dbl=[b for b in range(0, 162, 4)], ge=.42)
def awake(b): return [w for s, w in SHIFTS if s <= b][-1]
def move(x):
    b, t, s = x; w = awake(b)
    if w < 0 or b >= LAST or t[0] in '<>{r': return x
    m = {w: (w+1) % 4}; o = []
    for c in t:
        k = int(c) if c.isdigit() else 'abcd'.find(c)
        if k == w: c = str(m[w]) if c.isdigit() else 'abcd'[m[w]]
        o.append(c)
    t = ''.join(o)
    if t[0] == '[' and len({int(c) if c.isdigit() else 'abcd'.find(c) for c in t[1:t.index(']')]}) < 2: t = t[1]+t[t.index(']')+1:]
    return (b, t, s)
E, H = [move(x) for x in E], [move(x) for x in H]
CARD = dict(bpm=90, notes=[(b, l, 'vn', .92, p) for b, l, p in ((0,.95,76),(1,.45,76),(1.5,.45,79),(2,.45,81),(2.5,.45,84),(3,.45,84),(3.5,.45,81),(4,.95,79),(5,.45,79),(5.5,.45,81),(6,1.8,79))]+[(q,.9,'bn',.55,(48,55)[q//2%2]) for q in range(0,8,2)])
