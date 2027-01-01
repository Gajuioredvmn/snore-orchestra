"""第三十四關〈山上寺廟〉：〈兩隻老虎〉（法國兒歌〈雅克弟兄〉，十八世紀）。

四個小朋友輪唱：一個唱完一句，下一個從頭開始，一句疊一句。
中段是馬勒〈第一號交響曲〉第三樂章用過的小調版（一八九三）：師父走過來的時候。旋律照傳統曲調自己排。
"""
import sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import auto
LAST, BEATS = 216, 224
# 一句兩小節，兩小節一樣：(第幾拍, 長, 大調第幾個半音)
P = [[(0,1,0),(1,1,2),(2,1,4),(3,1,0)], [(0,1,4),(1,1,5),(2,2,7)], [(0,.5,7),(.5,.5,9),(1,.5,7),(1.5,.5,5),(2,1,4),(3,1,0)], [(0,1,0),(1,1,-5),(2,2,0)]]
MI = {4: 3, 9: 8}
def bar(at, k, key, minor=False): return [(at+b, l, key+(MI.get(d, d) if minor else d)) for b, l, d in P[k]]
def line_(at, key, minor=False): return [x for k in range(4) for r in (0, 1) for x in bar(at+8*k+4*r, k, key, minor)]
F = 65
R1 = line_(4, F)
CAN = []                                        # (拍, 長, 音, 誰)
ECHO = []; EV = []                               # 疊在後面的那幾個人（合唱裡聽得到）
NAMES = ('high', 'nose', 'hum', 'high')
for blk in range(5):                            # 兩部輪唱：36～76
    for r in (0, 1):
        for v, k in ((0, blk), (1, blk-1)):
            if not 0 <= k < 4: continue
            me = (v == r) or not (0 <= (blk-1 if v == 0 else blk) < 4); key = F+(0 if v == 0 else 12)
            for b, l, p in bar(36+8*blk+4*r, k, key): (CAN.append((b, l, p, v*2+(1 if v else 0))) if me else (ECHO.append((b, l, p, NAMES[v*3], .30, -.5 if v == 0 else .5)), EV.append((b, l, p, v*2+(1 if v else 0)))))
R3 = line_(76, F-12, True)
PRE = [(108,.5,60),(108.5,.5,62),(109,.5,64),(109.5,.5,65),(110,.5,67),(110.5,.5,69),(111,.5,70),(111.5,.5,72)]
def orn(at):                                    # 第四遍：大家都醒著裝睡，唱得很快
    o = []
    for k, L in enumerate(([(0,0),(.5,4),(1,2),(1.5,5),(2,4),(2.5,7),(3,0),(3.5,4)], [(0,4),(.5,7),(1,5),(1.5,9),(2,7),(2.5,12),(3,7)], [(0,7),(.5,9),(1,7),(1.5,5),(2,4),(2.5,2),(3,0),(3.5,4)], [(0,0),(1,-5),(1.5,-1),(2,0),(3,0)])):
        for r in (0, 1):
            for i, (b, d) in enumerate(L): o.append((at+8*k+4*r+b, (L[i+1][0] if i+1 < len(L) else 4)-b, F+d))
    return o
R4 = orn(112)
BIG = []
for blk in range(8):                            # 四部輪唱：144～208，第二遍高八度
    key = F+(12 if blk >= 4 else 0)
    for r in (0, 1):
        lead = (blk+r) % 4 if blk >= 3 else (blk if r == 0 else max(0, blk-1))
        for v in range(4):
            k = blk-v
            if k < 0: continue
            k %= 4; up = key-(12 if v == 3 and blk >= 4 else 0)
            for b, l, p in bar(144+8*blk+4*r, k, up): (BIG.append((b, l, p, v)) if v == lead else (ECHO.append((b, l, p, NAMES[v], .30+.02*blk, (-.8, -.3, .3, .8)[v])), EV.append((b, l, p, v))))
TOP = [(208,2,77),(210,2,72),(212,4,77)]
MEL = sorted([x[:3] for x in R1+CAN+R3+PRE+R4+BIG+TOP])+[(LAST, 6, 77)]
END = [(LAST, 6, 77, 1.)]
TEMPO = [(0,104),(4,114),(36,120),(70,118),(76,98),(104,98),(108,106),(112,128),(140,130),(144,124),(176,130),(204,128),(208,108),(216,102),(224,102)]
LOUD = [(0,.44),(4,.52),(36,.62),(68,.70),(76,.50),(104,.56),(112,.76),(140,.86),(144,.74),(176,.92),(200,1),(216,1),(224,1)]
MOOD = [(0,.1),(36,.3),(76,.0),(108,.4),(112,.6),(144,.6),(176,1),(224,1)]
RESTS = [(219,224)]
SHIFT = 0
CAST = ('high', 'nose', 'hum', 'high')        # 羅小聲、左步住、郝動、安晶
I, vi, IV, V, i, VI, V7 = (41,[53,57,60]), (38,[53,57,62]), (46,[53,58,62]), (48,[52,55,60]), (41,[53,56,60]), (37,[53,56,61]), (48,[52,58,60])
HARMONY = []
def har(at, *c):
    for q, x in enumerate(c): HARMONY.append([at+2*q, 2, x[0], x[1]])
har(0, I, I)
SOLO = (I,I,vi,I, I,I,V,I, I,vi,IV,I, I,V,I,I)
har(4, *SOLO)
for q in range(36, 76, 4): har(q, I, I if (q//4) % 2 else (48, [53,57,60]))
har(76, i,i,i,i, i,i,VI,i, i,i,VI,i, i,V7,i,i)
har(108, V, V7); har(112, *SOLO)
for q in range(144, 208, 4): har(q, I, (48, [53,57,60]) if (q//4) % 2 else I)
har(208, I, V, I, I); HARMONY.append([LAST, 8, 41, [53,57,60]])
DUET = dict(ph=16, co=[12,28,44,60,84,100,116,132,148,164,180,196], sw=[])
L4 = 'abcd'
def sung(ev, h, ohne=()): # 輪唱：誰唱就按誰；淺眠再加上唱第三句那個人的碎音
    o = []
    for b, l, p, v in ev:
        if b % 1 and not h: continue
        if l >= 2: o.append((b, L4[v]+'---' if not h or b % 8 >= 4 else f'[{L4[v]}{L4[3-v]}]---', .5)); continue
        if b % 1: o.append((b, str(v ^ 1), .5)); continue
        o.append((b, f'[{v}{(v+2) % 4}]' if h and b % 4 == 0 else str(v), .5))
    if h:                                       # 別人在唱「碎音句」：空的半拍補上去
        have = {round(b, 2) for b, *_ in o}; held = [(b, b+2, v) for b, l, p, v in ev if l >= 2]
        for b, l, p, v in ohne:
            if b % 1 and round(b, 2) not in have and not any(a-.1 < b < z+.1 and v in (w, 3-w) for a, z, w in held): o.append((b, str(v), .5)); have.add(round(b, 2))
            elif b % 2 == 1 and l == .5 and round(b, 2) not in have: o.append((b, str(v), .5)); have.add(round(b, 2))
    return sorted(o)
def part(mel, h, end, **k): return auto.chart([x[:3] for x in mel], TEMPO, h, end, bar=4, **{'gap': (.40, .2), 'hold': .80, **k})
TAIL = [(208, '[ab]--', .5), (210, '[cd]--', .5), (212, '[ad]-----', .5), (LAST, '[ad]------', .5)]
def whole(h): return sorted(part(R1, h, 36, double=(4,20))+sung(CAN, h, [x for x in EV if x[0] < 76])+part(R3, h, 108, double=(76,92))+part(PRE, h, 112)+part(R4, h, 144, double=(112,120,128,136) if h else (112,128))+sung(BIG, h, [x for x in EV if x[0] >= 144])+TAIL, key=lambda x: x[0])
E, H = whole(0), whole(1)
CARD = dict(bpm=116, notes=[(b, l*.95, 'vn', .9, 65+d) for b, l, d in P[0]]+[(4+b, l*.95, 'vn', .9, 65+d) for b, l, d in P[0]]+[(4+b, l*.95, 'ob', .7, 65+d) for b, l, d in P[1]]+[(q, .8, 'bn', .7, (41, 48)[q % 4 == 2]) for q in range(0, 8, 2)])
