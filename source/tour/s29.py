"""第二十九關〈社區瑜珈〉：薩提〈吉諾佩第〉第一號。全遊戲最慢的一關：吸氣的時候按住，老師說不要動，就真的不要動。

旋律取自公版樂譜（PDMX，長笛與鋼琴）。一拍快要一秒，音很少，忍得住比按得準重要。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/X/2/QmX2yTWCrTyXC5ay6NW7iP8cpKU8WsXEo2MDLSxCmQ7zvW.json'
LAST, BEATS = 108, 118
RAW, HAR = cut.build(FILE, [(3,0,9,105,0)], 1., bar=3) if glob.glob(FILE) else ([], {})
MEL = cut.mel(RAW, LAST, 74)
END = [(LAST, 6, 74, 1.)]
TEMPO = [(0,76),(7,78),(30,78),(42,80),(65,82),(78,84),(90,80),(100,74),(108,66),(118,66)]
LOUD = [(0,.36),(18,.42),(42,.52),(66,.66),(78,.74),(90,.66),(102,.76),(108,.9),(118,.9)]
MOOD = [(0,.0),(42,.1),(66,.3),(90,.2),(108,.4),(118,.4)]
RESTS = [(111,118)]
SHIFT = 0
CAST = ('hum', 'nose', 'deep', 'low')
D = (38,[50,54,57])
HARMONY = cut.harmony(HAR, LAST, 3, D, 10)
DUET = dict(ph=12, co=[7,18,31,42,51,66,78,90,99], sw=[])
# 不要動（起、迄、誰；9＝全部）：老師敲缽的時候
HAZ = [(21.6,29.2,9),(58.4,64.2,9),(95.2,98.3,9)]
STRICT = 1
SP = [(b, '..', 1, n) for b, n in ((21.2,8),(58.2,6),(95.1,3.2))]+[(108, "[ad]---", 1, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=3, off=0, special=SP, double=(42,66,78,90), gap=(.7,.5), hold=1.25, maxhold=4.2)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=3, off=0, special=SP, double=(7,31,42,51,66,78,90,99), gap=(.7,.5), hold=1.25, maxhold=4.2)
def tune(mode, line, L): # 淺眠：左手的低音也要有人呼
    if mode not in ('H',): return
    for b in range(3, 107, 3):
        if any(a-.3 < b < z+.3 for a, z, _ in HAZ) or any(abs(x[0]-b) < .01 and x[1] != 'tap' for x in line): continue
        used = [x for x in line if abs(x[0]-b) < .3]+[x for x in line if x[1] == 'hold' and x[0] <= b < x[0]+x[3]+.3]
        free = [l for l in (0, 3, 1, 2) if all(x[2] != l for x in used)]
        if free and len(used) < 2:
            h = [q for q in HARMONY if q[0] <= b+.01][-1]; line.append([b, 'tap', free[0], 0, h[2]+12, .7, 0, 0, 1])
    line.sort(key=lambda x: (x[0], x[2]))
CARD = dict(bpm=78, notes=[(0,1,'bn',.7,43),(1,2,'vc',.5,59),(3,1,'bn',.7,38),(4,2,'vc',.5,57),(1,1,'fl',.8,78),(2,1,'fl',.8,81),(3,1,'fl',.8,79),(4,1,'fl',.8,78),(5,1,'fl',.8,73)])
