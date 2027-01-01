"""第二十七關〈視障按摩〉：蒙悌〈查爾達斯舞曲〉。慢的時候按住，快的時候連點，按到痛的地方要放開。

旋律取自公版樂譜（PDMX，小提琴獨奏加室內樂）：慢板一整段，接快板、換大調喘一口氣、再快一次到底。
"""
import glob, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import cut, auto
FILE = '/home/claude/dl/pdx/PDMX/data/P/F/QmPFxqGAy9S3UhJR8PKBq5KDKkmoisr87quLnepLkFptzv.json'
LAST, BEATS = 206, 216
ok = glob.glob(FILE)
R1, H1 = cut.build(FILE, [(3,2,10.5,65,0)], .5, bar=2) if ok else ([], {})
R2, H2 = cut.build(FILE, [(68,2,116,32,0), (100,2,176,32,0), (132,2,240,16,0), (148,2,340,58,0)], 1., bar=2) if ok else ([], {})
RAW = sorted([x for x in R1 if x[0] < 67.9]+R2); HAR = {**{k: v for k, v in H1.items() if k < 68}, **H2}
MEL = cut.mel(RAW, LAST, 86)
END = [(LAST, 7, 86, 1.)]
TEMPO = [(0,92),(3,96),(20,100),(36,98),(52,102),(64,92),(67,84),(68,124),(84,134),(100,136),(128,132),(131,104),(132,92),(146,90),(148,128),(164,140),(196,150),(203,136),(206,112),(216,112)]
LOUD = [(0,.46),(3,.54),(36,.66),(66,.56),(68,.72),(100,.84),(130,.9),(132,.7),(147,.66),(148,.84),(180,.98),(206,1),(216,1)]
MOOD = [(0,.0),(36,.2),(68,.5),(100,.7),(132,.2),(148,.7),(190,1),(216,1)]
RESTS = [(208,216)]
SHIFT = -12
CAST = ('hum', 'nose', 'deep', 'low')        # 司機、廚師、打字的、袋伯
Dm = (38,[50,53,57])
HARMONY = cut.harmony(HAR, LAST, 2, Dm, 10)
DUET = dict(ph=16, co=[20,36,52,64,84,100,116,132,140,148,164,180,196], sw=[])
SP = [(206, "[bc]------", .5, 5)]
E = auto.chart(MEL, TEMPO, 0, LAST, special=SP, double=(20,36,52,68,100,132,140,148,180), gap=(.38,.2))
H = auto.chart(MEL, TEMPO, 1, LAST, special=SP, double=(20,36,52,68,84,100,116,132,136,140,148,164,180,196), gap=(.38,.2))
CARD = dict(bpm=96, notes=[(0,1,'vn',.7,57),(1,1,'vn',.7,58),(2,1,'vn',.7,57),(3,2.4,'vn',.95,69),(3,2,'bn',.7,38),(5,1,'bn',.6,50)])
