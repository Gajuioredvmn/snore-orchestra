"""第三十八關〈書法班〉：德布西〈亞麻色頭髮的少女〉。

旋律取自公版樂譜（PDMX，豎笛加鋼琴）；長音的時候換鋼琴接著講，手才不會停。
一筆一筆寫一個「靜」字，十六畫。橫的一筆滑過去，直的按住；有人的臉快要碰到墨，往上一撥。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/U/c/QmUc8BQMT7v4hRdkJpUxGixmLgYe5MnZoyW5J2WBztEsFy.json'
LAST, BEATS = 120, 126
CUTS = [(3,0,84,0), (87,42,11,0), (98,83,22,0)]
if glob.glob(FILE):
    RAW, HAR = cut.build(FILE, [(a,0,s,n,u) for a,s,n,u in CUTS], 1., bar=1)
    ACC, HAR = cut.build(FILE, [(a,1,s,n,u) for a,s,n,u in CUTS], 1., bar=1)
    RAW = [(b, l, p-12 if p > 84 else p) for b, l, p in RAW if b < LAST-.01]; keep = []
    for i, (b, l, p) in enumerate(RAW): # 長音：聽到它半拍以後，鋼琴的短音接進來
        nx = RAW[i+1][0] if i+1 < len(RAW) else LAST; keep.append((b, l, p))
        if nx-b > 1.4: keep += [(c, .25, q if q > 50 else q+12) for c, m, q in ACC if b+.9 < c < nx-.3 and abs(c*4-round(c*4)) < .02 and q > 42]
    RAW = sorted({round(b, 3): (b, l, p) for b, l, p in reversed(sorted(keep))}.values())
else: RAW, HAR = [], {}
MEL = cut.mel(RAW, LAST, 78)
END = [(LAST, 6, 78, 1.)]
TEMPO = [(0,62),(3,66),(18,70),(33,66),(36,74),(54,78),(63,76),(81,72),(87,80),(98,76),(110,72),(118,66),(120,62),(126,62)]
LOUD = [(0,.42),(3,.48),(18,.56),(33,.60),(45,.78),(51,.82),(57,.64),(66,.72),(81,.62),(87,.90),(98,.94),(110,.98),(120,1),(126,1)]
MOOD = [(0,.1),(45,.5),(57,.1),(81,.0),(87,.7),(120,1),(126,1)]
RESTS = [(123,126)]
SHIFT = 0
CAST = ('hum', 'deep', 'nose', 'high')        # 畢直、閻台、舒法、宣芷
Gb = (42,[54,58,61])
HARMONY = cut.harmony(HAR, LAST, 1, Gb, 6)
DUET = dict(ph=12, co=[9,21,33,45,57,69,81,93,105], sw=[])
ON = {round(b, 2): (l, p) for b, l, p in MEL}
# 「靜」十六畫（拍子, 怎麼寫）
WANT = [3, 9, 16, 22, 27, 34, 39, 45, 52, 57, 63, 69, 78, 87, 98, 111]
near = lambda b: min(ON, key=lambda q: abs(q-b)) if ON else b
HOW = ['>', '>', 'b', '>', 'a', '>', '<', '>', '<', 'c', 'c', '<', '>', '>', '<', 'b']
INK = [near(b) for b in WANT]
DIP = [near(b) for b in (13, 30, 48, 60, 74, 92, 107)]   # 臉快碰到墨了：往上撥
DL = [1, 2, 0, 3, 1, 2, 0]
SP = [(b, h if h in '<>' else h+'---', .5 if h in '<>' else .25, 1.5 if h in '<>' else 1.1) for b, h in zip(INK, HOW)]+[(b, '{f%dU}' % l, .5, .6) for b, l in zip(DIP, DL)]+[(LAST, "[ad]-----", .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, bar=3, special=SP, double=(6,18,42,51,66,84,90,96,105,114), gap=(.42,.2), hold=.80)
H = auto.chart(MEL, TEMPO, 1, LAST, bar=3, special=SP, double=(6,12,18,24,36,42,51,54,66,72,84,90,96,102,105,108,114,117), gap=(.42,.2), hold=.80)
CARD = dict(bpm=70, notes=[(0,.95,'vn',.9,73),(1,.45,'vn',.8,73),(1.5,.2,'vn',.75,70),(1.75,.2,'vn',.75,66),(2,.45,'vn',.8,63),(2.5,.2,'vn',.75,66),(2.75,.2,'vn',.75,70),(3,.45,'vn',.85,73),(3.5,.2,'vn',.75,70),(3.75,.2,'vn',.75,66),(4,.45,'vn',.8,63),(3,1.5,'bn',.5,51)])
