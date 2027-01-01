"""第三十一關〈自助洗衣店〉：林姆斯基－高沙可夫〈大黃蜂的飛行〉。機器一脫水，整排椅子跟著震。

旋律取自公版樂譜（PDMX，直笛與鋼琴）：一路半音往上往下飛；同一個音一直抖的地方，就是脫水，一直點。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/T/J/QmTJ3UYsbYxXRWfQFyTcLRkpqQ3mbnMTeSabREMfYFsaaa.json'
LAST, BEATS = 198, 208
RAW, HAR = cut.build(FILE, [(0,0,0,198,-12)], 1., bar=2) if glob.glob(FILE) else ([], {})
MEL = cut.mel(RAW, LAST, 76)
END = [(LAST, 7, 76, 1.)]
TEMPO = [(0,96),(8,104),(32,106),(48,108),(80,106),(100,108),(108,96),(115,98),(116,108),(144,112),(164,112),(184,116),(195,108),(198,92),(208,92)]
LOUD = [(0,.5),(8,.56),(32,.62),(48,.74),(64,.8),(80,.62),(100,.7),(116,.66),(144,.8),(164,.9),(180,1),(198,1),(208,1)]
MOOD = [(0,.3),(48,.5),(80,.4),(108,.2),(144,.7),(180,1),(208,1)]
RESTS = [(200.5,208)]
SHIFT = 0
CAST = ('nose', 'low', 'hum', 'deep')        # 辛睏、柯艾、簡旁、席衣
Em = (40,[52,55,59])
HARMONY = cut.harmony(HAR, LAST, 2, Em, 8)
DUET = dict(ph=16, co=[8,24,40,60,76,92,108,124,140,156,172,188], sw=[])
# 脫水（起、幾拍）：同一個音一直抖，就一直點
SPIN = [(48,4),(64,4),(152,4),(180,4)]
SP = [(b, "{m}", n, n+.3) for b, n in SPIN]+[(112, "[ad]-----", .5, 3.9), (198, "[bc]------", .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=4, special=SP, double=(8,32,80,100,116,144,164,188), gap=(.46,.25), hold=.50)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=4, special=SP, double=(8,16,24,32,40,56,72,80,88,100,108,116,124,132,144,164,172,188,194), gap=(.46,.25), hold=.50)
CARD = dict(bpm=104, notes=[(i*.25,.25,'fl',.8,p-12) for i,p in enumerate((95,94,93,92,93,92,91,90,91,90,89,88,87,86,85,84,83,82,81,80,81,80,79,78))]+[(0,.5,'bn',.7,40),(2,.5,'bn',.7,47),(4,.5,'bn',.7,40)])
