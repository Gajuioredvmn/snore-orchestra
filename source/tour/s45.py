"""第四十五關〈露營區〉：韋瓦第《四季・夏》第三樂章，暴風雨（一七二五年）。

旋律取自公版樂譜（PDMX，弦樂五部）：第一、第二小提琴合起來的最高音。一直抖同一個音的地方是風，要兩指按住帳篷。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/V/D/QmVDn4WjT9xHpjcVf7wdgX8R6Urh1cPXnjw3gFMq667an8.json'
LAST, BEATS = 218, 228
CUTS = [(0,12,48), (48,60,33), (81,216,36), (117,285,101)]
if glob.glob(FILE):
    A, HAR = cut.build(FILE, [(a,0,s,n,0) for a,s,n in CUTS], 1., bar=3); B, _ = cut.build(FILE, [(a,1,s,n,0) for a,s,n in CUTS], 1., bar=3); o = {}
    for L in (A, B):
        for b, l, p in L:
            b = round(b*4)/4
            if b < LAST-.01 and p > o.get(b, (0, 0))[1]: o[b] = (l, p)
    RAW = [(b, l, p) for b, (l, p) in sorted(o.items())]
else: RAW, HAR = [], {}
D = dict((b, p) for b, _, p in RAW)
MEL = cut.mel(RAW, LAST, 79); END = [(LAST, 6, 79, 1.)]
TEMPO = [(0,124),(15,132),(48,134),(81,128),(117,120),(129,132),(177,136),(210,130),(215,112),(218,96),(228,96)]
LOUD = [(0,.56),(15,.70),(42,.76),(48,.80),(78,.86),(81,.70),(105,.84),(117,.62),(131,.84),(155,.90),(177,.96),(210,1),(218,1),(228,1)]
MOOD = [(0,-.5),(48,-.3),(81,-.4),(117,-.1),(177,.4),(228,1)]
RESTS = [(222,228)]
SHIFT = -12
CAST = ('low', 'high', 'hum', 'nose')
HARMONY = cut.harmony(HAR, LAST, 3, (43,[55,58,62]), 10)
DUET = dict(ph=12, co=[6,48,60,72,84,96,108,123,171,183], sw=[])
# 風：音一直停在同一個地方，兩指按住（拍子, 幾拍, 哪兩個角）
WIND = [(17,2,'ad'),(23,2,'bc'),(29,2,'ad'),(35,2,'bc'),(41,1.5,'ad'),(134,2,'bc'),(140,2,'ad'),(146,2,'bc'),(152,2,'ad'),(188,2.5,'bc'),(195,2,'ad'),(204,2,'bc')]
SP = [(b, f'[{k}]'+'-'*int(n*4-2), .25, n+.05) for b, n, k in WIND]+[(71, '{m}----------', .5, 6.3), (LAST, '[ad]------', .5, 5)]
DB = (0,2,4,6,8,10,48,52,54,56,58,60,64,68,81,84,87,90,93,96,99,102,105,108,111,114,117,119,121,123,125,127,177,191,209,211,213)
E = auto.chart(MEL, TEMPO, 0, LAST, bar=3, special=SP, double=(), gap=(.41,.2), hold=.62)
E = [x for x in E if not any(.1 < b-x[0] < .6 for b, *_ in SP)]
H = auto.chart(MEL, TEMPO, 1, LAST, bar=3, special=SP, double=DB, gap=(.41,.2), hold=.62)
CARD = dict(bpm=132, notes=[(i*.25, .22, 'vn', .9, p) for i, p in enumerate((74,72,70,69,67,66,64,62,60,58,57,55,55,55,55,55))]+[(4.25+i*.25, .22, 'vn', .95, p) for i, p in enumerate((79,77,75,74,72,70,69,67,65,63,62,60))]+[(0,.8,'bn',.7,43),(2.75,.9,'bn',.8,43),(4.25,.8,'bn',.7,48),(7.0,1.,'bn',.8,48)])
