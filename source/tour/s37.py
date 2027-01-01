"""第三十七關〈辦桌喜宴〉：孟德爾頌〈婚禮進行曲〉。

旋律取自公版樂譜（PDMX，管風琴獨奏）：號角、主題、致詞的小聲段落、再上菜。
上菜的時候整個廟埕都在叫好（一直點）；有人在台上講話，就要小聲，講到一段落一起鼓掌（兩指）。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/W/a/QmWaPB4wkeLD71HBHRGgfpNSiuyvH6ktNMutJLnZECiTZM.json'
LAST, BEATS = 212, 220
PLAN = [(3,0,0,48,0), (51,0,96,33,0), (84,0,129,31,0), (116,0,224.75,31.7,0), (148,0,368,31.9,0), (180,0,512,16,0), (196,0,592,15.5,0)]
if glob.glob(FILE):
    RAW, HAR = cut.build(FILE, PLAN, 1., bar=2)
    RAW = [(b, l, p) for b, l, p in RAW if b < LAST-.01 and p >= 60 and not (148 <= b < 212 and abs(b % 1-.75) < .02 and p < 70) and not (b % .5 > .02 and abs(b % 1-.25) < .02) and not (116 <= b < 148 and p < 66)]
    RAW = [x for i, x in enumerate(RAW) if not (i and x[2] < RAW[i-1][2]-9 and x[0]+.01 < RAW[i-1][0]+RAW[i-1][1])]    # 底下的伴奏不算旋律
    RAW = sorted(RAW+[(b+1, .5, p-12 if p > 72 else p-5) for b, l, p in RAW if 116 <= b < 147 and b % 2 == 0])   # 致詞那段：長音底下有人小聲接一句
else: RAW, HAR = [], {}
def answer(raw):                                  # 長音底下接一句：同一個和弦裡，低三度、低五度的短音
    o = []; ons = [b for b, *_ in raw]
    for i, (b, l, p) in enumerate(raw):
        nx = ons[i+1] if i+1 < len(ons) else LAST
        if 116 <= b < 148 or nx-b < 1.4: continue
        h = HAR.get(int(b//2)*2); tone = [q for q in range(p-9, p-2) if h and q % 12 in {x % 12 for x in h[3]}] or [p-3]
        o += [(b+1, .5, tone[0])]+([(b+1.5, .5, tone[-1])] if nx-b > 1.9 else [])+([(b+.5, .5, tone[-1])] if nx-b < 1.9 else [])
    return sorted(raw+o)
RAW = answer([x for x in RAW if x[0] < 21 or abs(x[0]*4-round(x[0]*4)) < .05])
MEL = cut.mel(RAW, LAST, 84)
END = [(LAST, 6, 84, 1.)]
TEMPO = [(0,112),(3,120),(20,128),(51,130),(84,134),(115,126),(116,122),(147,124),(168,124),(179,120),(180,136),(204,132),(212,112),(220,112)]
LOUD = [(0,.50),(3,.58),(16,.80),(20,.86),(44,.80),(51,.52),(70,.58),(80,.74),(84,.92),(112,.86),(116,.50),(140,.58),(148,.48),(168,.54),(177,.76),(180,1),(212,1),(220,1)]
MOOD = [(0,.4),(20,.8),(51,.2),(84,.9),(116,.1),(148,.0),(180,1),(220,1)]
RESTS = [(215,220)]
SHIFT = -12
CAST = ('deep', 'hum', 'nose', 'low')        # 海量、游泳、游勇、墨水
C_ = (48,[52,55,60])
HARMONY = cut.harmony(HAR, LAST, 2, C_, 8)
DUET = dict(ph=16, co=[12,28,44,60,76,92,108,124,140,156,172,188,204], sw=[])
DISH = [20, 84, 180, 196]                         # 上菜
ON = {round(b, 2) for b, *_ in MEL}
CLAP = [b for b in (56,60,64,68,72,76,80,120,124,128,132,136,140,144,152,156,160,164,168,172,176) if b in ON and b % 8 == 4 or b in (80, 144)]   # 鼓掌
SP = [(b, '{m}------', .5, 4.4) for b in DISH]+[(b, '[%s]' % ('03', '12')[i % 2], .5, .9) for i, b in enumerate(CLAP)]+[(LAST, "[ad]------", .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=4, special=SP, double=(12,36,52,100,116,148,188,204), gap=(.40,.2), hold=.66)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=4, special=SP, double=(8,12,16,28,30,32,36,38,40,44,46,52,54,58,62,66,70,74,92,94,96,100,102,104,108,110,116,148,154,162,170,188,190,192,204,206,208), gap=(.40,.2), hold=.66)
CARD = dict(bpm=132, notes=[(0,.3,'hn' if 0 else 'vn',.8,60),(.33,.3,'vn',.8,60),(.67,.3,'vn',.8,60),(1,1.9,'vn',.95,72),(3,1.4,'vn',.9,71),(4.5,.45,'vn',.8,66),(5,.9,'vn',.9,69),(6,.9,'vn',.85,67),(7,.9,'vn',.85,65),(8,.9,'vn',.85,62),(9,1.6,'vn',.95,60),(1,1.9,'bn',.7,45),(3,1.9,'bn',.7,40),(5,1,'bn',.7,41),(7,1,'bn',.7,43),(9,1.6,'bn',.7,36)])
