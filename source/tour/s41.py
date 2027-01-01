"""第四十一關〈夜間動物園〉：柴可夫斯基〈天鵝湖〉情景。

旋律對過公版樂譜（PDMX，cc-zero，大提琴與鋼琴版），去掉那份譜開頭造成的半拍位移。
原曲主題有很多後半拍的短音，正好全部交給樹懶：牠永遠慢半拍。
長音後面的琶音取自伴奏的豎琴，四隻天鵝一筆滑過湖面。
"""
PC = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def pitch(t):
    return 12*(int(t[-1])+1)+PC[t[0]]+t.count('#')


def write(start, bars, up=0, cell=.5, bar=4):
    return [[start+i*bar+k*cell, pitch(t)+up] for i, line in enumerate(bars) for k, t in enumerate(line.split()) if t != '.']


def arp(b, notes, up=0):
    return write(b, [notes], up, 1/3)


T = ['F#4 . . . B3 C#4 D4 E4', 'F#4 . . D4 F#4 . . D4', 'F#4 . . B3 D4 B3 G3 D4', 'B3 . . . . . . .']
U = ['C#4 . D4 . E4 . F#4 G4', 'A4 . . G4 F#4 . G4 A4', 'B4 . . A4 G4 . A4 B4', 'C#5 . . B4 F#4 D4 C#4 B3']
W = U[:3]+['C5 . . G4 E4 . G4 C5', 'C#5 . . G#4 F#4 . . .']
HARP = 'D4 F#4 B4 D5 F#5 D5 B4 F#4 D4'
LOW = 'D4 F#4 B3 D4 F#4 B4 F#4 D4 B3'
RAW = arp(2, 'B3 D4 F#4 B4 D5 F#5 B4 F#4 D4 B3 D4 F#4')
AT = []
b = 6
for name, up in (('T',0),('T',0),('U',0),('W',0),('T',12),('T',12),('U',0),('W',0),('T',12),('T',0)):
    AT.append((name, b, up)); part = dict(T=T, U=U, W=W)[name]; RAW += write(b, part, up)
    if name == 'T' and len(AT) < 10: RAW += arp(b+13, HARP if len(AT) in (2, 6) else LOW, 0)
    b += 4*len(part)
LAST = b-4
RAW = sorted(x for x in RAW if x[0] < LAST)
MEL = [(x, (RAW[i+1][0] if i+1 < len(RAW) else LAST)-x, p) for i, (x, p) in enumerate(RAW)]+[(LAST, 6, 59)]
END = [(LAST, 6, 59, 1.)]
BEATS = LAST+10
S_ = [x[1] for x in AT]
TEMPO = [(0,84),(6,86),(22,90),(38,92),(54,96),(70,90),(S_[4],98),(S_[5],100),(S_[6],94),(S_[7],98),(S_[8]-4,92),(S_[8],104),(S_[9]-3,92),(S_[9],84),(LAST-4,74),(LAST,66),(BEATS,66)]
LOUD = [(0,.5),(6,.55),(38,.62),(54,.72),(S_[4]-2,.95),(S_[4],1),(S_[6]-1,.95),(S_[6],.68),(S_[7],.8),(S_[8],1),(S_[9]-2,.95),(S_[9],.5),(LAST,.6),(BEATS,.6)]
MOOD = [(0,.1),(38,.4),(S_[4],.9),(S_[6],.55),(S_[8],1),(S_[9],.3),(LAST,.8),(BEATS,.8)]
RESTS = [(S_[9]-2,S_[9]+4),(LAST+2,BEATS)]
SHIFT = -12
CAST = ('deep', 'low', 'burr', 'nose')      # 象樣、大口、獅長、等等
BM, EM, GG, FS, DD, AA, CC = (47,(50,54,59)), (40,(52,55,59)), (43,(55,59,62)), (42,(54,58,61)), (38,(57,62,66)), (45,(57,61,64)), (48,(55,60,64))
HT = [BM, BM, GG, BM]; HU = [AA, DD, GG, FS]; HW = [AA, DD, GG, CC, FS]
HARMONY = [[0,2,47,[50,54,59]], [2,4,47,[50,54,59]]]+[[q+4*i+k, 2, r, list(c)] for n, q, _ in AT for i, (r, c) in enumerate(dict(T=HT, U=HU, W=HW)[n]) for k in (0, 2) if q+4*i < LAST]+[[LAST, 6, 47, [50,54,59]]]
DUET = dict(ph=16, co=[6,22,38,54,S_[4],S_[5],S_[6],S_[7],S_[8]], sw=[38, S_[6]])
SL = (.5, 2/3)
E, H = [(2, "<", 2., 2/3), (4.667, "0", .5)], [(2, "<", 2., 2/3), (4.667, "0", .5), (5.333, "2", .5)]
for i, (n, q, up) in enumerate(AT):
    last = i == 9
    if n == 'T':
        v = i % 2
        E.append((q, ["c---012. 1..30..3 2..31.03", "a---210. 2..31..3 0..32.13"][v]))
        H.append((q, ["[1c]---0123 1..30..3 2..31013", "[1c]---2013 2..31..3 0..32103"][v] if up else ["c---0123 1..30..3 2..31013", "a---2013 2..31..3 0..32103"][v]))
        if last: continue
        for L in (E, H):
            L.append((q+12, "01"[v], .5)); L.append((q+13, "><"[v], 3., 2/3))
    elif n == 'U':
        E.append((q, "0.1.2.1. 2..31.2. 0..31.2. c--31.0."))
        H.append((q, "0.1.2.13 2..31.03 0..31.23 c--32103"))
    else:
        E.append((q, "0.1.2.1. 2..31.2. 0..31.2. c--31.2. b--3c---"))
        H.append((q, "0.1.2.13 2..31.03 0..31.23 c--31.23 b--3c---"))
E.append((LAST, "[ab]-----", 1)); H.append((LAST, "[ab]-----", 1))
CARD = dict(bpm=92, notes=[(0,1.9,'ob',.8,78),(2,.5,'ob',.7,71),(2.5,.5,'ob',.72,73),(3,.5,'ob',.76,74),(3.5,.5,'ob',.8,76),(4,1.9,'ob',.88,78)]+[(i/3,.5,'hp',.5,p) for i,p in enumerate((47,50,54,59,62,66,71,66,62,59,54,50,47,54,59))])
