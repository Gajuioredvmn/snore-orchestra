"""Compact snore accompaniment reductions of the game arrangements.

Run python harmonies.py [output-directory] for all but stage 4 (family_harmony.py). No MIDI,
audio, external packages or network needed. Each event is [start beat,
span in beats, bass MIDI, upper MIDI pitches]. A span is a scheduling
window, not necessarily a sustain. Leave uncovered beats silent.

Sources are the project's songN.py parts, mN.json and sN_A/B/C recordings.
1 and 6 have no source score in the tree, so these are by-ear reductions
of their supplied stems, with inner notes thinned under passing tones.
"""
from pathlib import Path
import json
import sys

C, Cm = (48,52,55), (48,51,55)
D, D7, Ddim = (50,54,57), (48,54,57), (50,53,56)
Eb = (51,55,58)
E, Em, E7 = (52,56,59), (52,55,59), (50,56,59)
Fs, G, G7 = (49,54,58), (50,55,59), (50,53,59)
A, Am, A7 = (49,52,57), (48,52,57), (49,52,55)
Bb, Bb7, Bbm = (50,53,58), (50,53,56), (49,53,58)
B, Bm, B7 = (51,54,59), (50,54,59), (51,54,57)
Adim = (48,51,54)

class Part(list):
    def add(self,b,d,r,c=()):
        assert not self or self[-1][0]+self[-1][1] <= b+1e-5, b
        assert 0 < d and 35 <= r <= 47
        assert tuple(sorted(set(c))) == c and all(r < m <= 62 for m in c)
        self.append([b,d,r,c])
    def line(self,b,harmonies,d=2):
        for i,(r,c) in enumerate(harmonies):
            self.add(b+i*d,d,r,c)

def train():
    # song2 CH and bass(): wheel pulse, 2-beat echoes in the tunnel,
    # whole-tone lift after the exit, then three slowing brake chords.
    p = Part()
    plan = [(38,D),(43,G),(38,D),(40,Em),(43,G),(38,D),(45,Am),
            (40,Em),(38,D),(40,Em),(43,G),(40,Em),(45,Am),(38,D)]
    whistle = (43,(50,55,58))
    def wheels(b,h,tr=0):
        for i,(r,c) in enumerate(h):
            r += tr
            f = r+7 if r<=40 else r-5
            notes = tuple(m+tr for m in c)
            p.add(b+2*i,1,r,notes)
            reply = (50+tr,57+tr) if i==2 and len(h)==14 else notes
            p.add(b+2*i+1,1,f,reply)
    p.line(0,[whistle]*2)
    wheels(4,[(43,G),(38,D)])
    wheels(8,plan)
    p.line(36,[(43,(50,52,55)),(40,(50,52,55)),(40,Em),(38,D)])
    wheels(44,plan)
    p.add(72,2,*whistle)
    p.add(74.4,1.5,*whistle)
    p.line(76,[(r,(50,57) if i==2 else c[:2]) for i,(r,c) in enumerate(plan)])
    # Rising low string pickup over the E roll.
    p.line(104,[(40,(m,)) for m in (46,48,50,52)],1)
    wheels(108,plan,2)
    wheels(136,plan[6:12],2)
    p.line(148,[(40,E),(45,(52,54,57)),(35,(54,59)),(40,E7)])
    p.add(156,2.6,45,A)
    return p

def mountain():
    # song3 CA/CB: bass on even beats, low chord replies on odd beats.
    p = Part()
    p.add(0,3.7,42,(54,))
    a = [(35,Bm),(42,Bm),(35,Ddim),(42,C),(35,Bm),(42,Bm),(38,D),(45,D)]
    # Leave the C# fifth out over the D bass of the second augmented turn.
    b = [(42,(49,54)),(37,Fs),(38,(50,54,58)),(42,Fs)]*2
    p.line(4,a+a+b+a+b+a+a+b+a)
    for x in (148,164,180):
        p.add(x,2,35,Ddim)
        p.add(x+4,2,35,Ddim if x==180 else Bm)
        if x<180:
            p.line(x+8,[(43,G),(42,Bm),(42,Fs),(35,Bm)])
    p.line(188,[(35,Ddim)]*4+[(35,Bm)]*2,1)
    p.add(196,2,35,Bm)
    p.add(198,1.8,35,(50,59))
    return p

def joy():
    # song5 H1-H3 and HH. Start with the cello alone, then pizzicato,
    # a busier march, and a dominant pedal under the climb.
    p = Part()
    h1 = [(38,D),(38,D),(45,A),(38,D),(35,Bm),(38,D),(45,D),(45,A)]
    h2 = h1[:6]+[(45,(52,55)),(38,D)]
    h3 = [(45,A),(38,D),(45,A),(38,D),(45,A),(37,A7),(35,Bm),(45,A)]
    theme = h1+h2+h3+h2
    p.add(0,3.8,38)
    p.line(4,[(r,()) for r,c in h1]+[(r,c[:2]) for r,c in h2])
    p.line(36,h3+h2+theme)
    # Pulse each beat of the march, with a lighter second reply.
    for i,(r,c) in enumerate(theme):
        p.add(132+2*i,1,r,(50,57) if i in (1,9,25) else c[:2])
        p.add(133+2*i,1,r,c[-2:])
    p.line(196,[(45,c) for c in (A,(52,57),A,(52,57),A,(49,57),A7,A7)
                for _ in range(2)],1)
    p.line(212,theme)
    p.line(276,[(38,D),(38,(50,55,57)),(45,A),(38,D),
                (35,Bm),(43,G),(45,A),(45,A)])
    p.line(292,[(38,D),(45,D)]*6,1)
    p.add(304,1.6,38,D)
    p.add(306,1.6,38,D)
    for b in range(308,312):
        p.add(b,.8,38,D)
    p.add(312,5.5,38,D)
    return p

def storm():
    # song7: diminished thunder, chromatic bass, two 5-bar pastorales
    # in triple meter, then the fanfare and gallop (HA/HB).
    p = Part()
    p.line(0,[(38,(50,)),(38,(50,56,59)),(37,(53,56)),(37,(53,56,59)),
              (45,(50,53)),(45,(49,56))],4)
    p.line(24,[(40,Am),(40,Am),(40,Em),(40,Em),(40,Am),(40,(48,57)),
               (35,(54,59)),(35,(50,59))])
    for b in (40,56):
        p.add(b,2,40,Em)
        for i,r in enumerate([40]*8+[41,42,43,44,45,47]):
            p.add(b+i+2,1,r)
    p.line(72,[(40,(52,)),(40,(52,)),(35,(54,59)),(35,Bm),(35,(54,59)),(35,(54,59))])
    p.line(84,([(43,G)]*3+[(38,D7)]*2)*2,3)
    p.line(114,[(40,E),(35,E)]*4)
    ch = dict(E=(40,E),B=(35,B7),A=(45,A))
    ha = 'EEEEEEBBEEEEEBEE'
    hb = 'EEEEAAEEAAEEBBEE'
    p.line(130,[ch[h] for h in ha+ha+hb+ha+'EEBBEB'],1)
    p.line(200,[ch['B']]*3)
    p.add(206,.5,40,E)
    p.add(207,.5,40,E)
    p.add(208,3.6,40,E)
    return p

def fate():
    # song8: keep the rests, unison attacks and fermatas. Do not put a
    # regular pulse under the first two statements of the knocking motif.
    p = Part()
    def knock(b,r,z,d):
        for i in range(3):
            p.add(b+.5+i*.5,.42,r)
        p.add(b+2,d,z,(z+12,))
    knock(0,43,39,5.4)
    knock(8,41,38,5.8)
    p.line(16,[(36,(55,)),(44,(48,51)),(36,Cm),(36,Cm),
               (36,Cm),(43,(50,)),(43,G7),(43,G),(43,G7),
               (36,Cm),(43,G7),(36,Cm),(43,G7)])
    p.add(42,.8,36,Cm)
    p.add(44,.8,45,Adim)
    p.add(46,4.2,43,G)
    knock(52,44,41,5.2)
    c7,fm = (52,55,58),(48,53,56)
    p.line(60,[(36,Cm)]*2+[(43,G7)]*2+[(36,Cm),(36,(48,55))]+[(36,c7),(41,fm)]*2+
           [(43,G)]+[(36,Cm)]*4+[(43,G7)]*3+[(43,(50,53))]+[(45,Adim)]*4)
    p.add(106,.8,45,Adim)
    p.add(108,.8,46,Bb)
    for t in (110.5,111,111.5):
        p.add(t,.42,46)
    p.line(112,[(39,(51,)),(41,(53,)),(46,(58,))])
    # H2, H4-H7 and HR. The original scoring can sustain dissonances
    # against passing notes. In a compact offbeat reply, omit the
    # doubled D, Db or Gb where the lead moves by a semitone.
    F7 = (48,51,57)
    h2 = [(39,Eb),(46,(53,56)),(44,fm),(46,Bb7)]
    h4 = [(39,(55,58))]*3+[(44,(48,51,56))]
    h5 = [(46,Bbm),(41,F7)]*2
    h6 = [(39,(51,58)),(46,Bb7)]*2
    h7 = h6[:2]+[(36,(51,54,57)),(46,Bb)]
    hr = [(39,(51,58)),(39,Eb),(46,Bb7),(39,Eb),
          (46,Bb7),(39,Eb),(41,(48,51)),(46,(50,53))]
    p.line(118,h2*3+h4+h5+h6+h7+hr*2)
    for b,r in ((206,46),(210,46),(214,39)):
        for i in range(3):
            p.add(b+.5+i*.5,.42,r)
        p.add(b+2,.8,39,Eb)
    p.add(218,.8,39,Eb)
    knock(222,43,39,5.6)
    knock(230,41,38,6)
    p.add(238.5,2.5,36,Cm)
    p.add(241.5,2,36,Cm)
    for i in range(6):
        p.add(round(243.5+i*.4,1),.3,43)
    for b in (246,250):
        p.add(b,.8,36,Cm)
        p.add(b+2,.8,43,G)
    for t in (254.5,255,255.5):
        p.add(t,.42,36)
    for t in (256,258,260):
        p.add(t,3.6 if t==260 else .8,36,Cm)
    return p

def serenade():
    # Low pizzicato in A, cello and bass in B, horn tones in C.
    # Opening unison calls give way to G and D pedal figures.
    p = Part()
    p.line(0,[(43,(50,59)),(38,(55,59)),(43,(50,55)),(38,(48,54))],1)
    p.line(4,[(43,(50,55))]*2+[(43,G),(38,(50,57)),
              (36,(48,57)),(36,(48,57)),(42,D7),(38,D)])
    p.line(20,([(43,G)]*2+[(43,D7)]*2)*2)
    p.line(36,[(43,G),(45,(50,54)),(47,(50,55)),(42,(50,57)),
               (43,G),(45,(48,54)),(47,(50,55)),(47,(50,55))],1)
    for b in (44,60):
        p.line(b,[(47,(50,55)),(36,C),(38,D7),(40,Em),(36,Am),(38,D7)])
        if b==44:
            p.line(56,[(38,(55,59)),(38,D),(43,G),(43,(50,59))],1)
    p.line(72,[(43,G),(43,(50,)),(43,G),(43,(50,55)),(43,G)])
    p.line(82,[(43,C),(43,(50,57)),(43,G),(42,D),(43,G),(40,A7)],1)
    p.line(88,[(38,D),(38,A)]*2)
    p.line(96,[(38,D),(38,A),(38,D),(38,A),(45,(50,57)),(45,(50,57)),(45,(52,57)),(45,A)],1)
    # Recapitulation: lightly scored descending answer and repeated D.
    p.line(104,[(38,(54,57)),(43,(50,55)),(45,(48,54)),(38,D),
                (39,B7),(36,Am),(38,(55,59)),(38,D7)])
    p.line(120,[(47,(50,55)),(38,(50,57)),(38,(54,57)),(43,G),
                (43,G),(38,(50,57)),(38,(54,57)),(38,(50,57))])
    p.line(136,[(40,E7),(40,E7),(45,Am),(38,D7),(43,G),(36,(50,57))])
    p.line(148,[(38,G),(38,(50,55)),(38,(52,57)),(38,(50,57)),
                (43,(52,57)),(36,(52,57)),(36,Am),(38,(50,57)),
                (40,(52,57)),(38,(50,57)),(38,D7),(38,(50,57))])
    for b in (172,180):
        p.line(b,[(43,G),(38,G),(43,G),(43,(50,57))])
    p.add(188,1.5,43,G)
    p.add(190,1.8,43,G)
    return p

def plum():
    # Half-beat pizzicato responses from s6_B over the s6_A bass.
    # Preserve the descending chromatic inner voice over the E pedal,
    # the F#7 -> B turn and the descending sequence of sevenths.
    p = Part()
    p.line(0,[(40,Em),(40,(48,54,57)),(40,(49,55,58)),(40,(51,57))]*2,1)
    a = [(40,Em),(40,(48,54,57)),(40,(49,55)),(40,(50,59)),
         (40,(49,52,58)),(40,(48,54,57)),(40,(52,55)),(40,Em)]
    b = [(43,(52,55)),(45,(48,54)),(43,(50,55)),(42,(49,58)),
         (42,(50,54,59)),(42,(49,52,58)),(35,(54,59)),(35,B)]
    c = [(42,(49,52,58)),(42,(49,52,58)),(40,E7),(40,E7),
         (38,D7),(38,D7),(35,B7),(40,Em)]
    phrase = a+b+a+c
    p.line(8,phrase,1)
    # Quiet B pedal: leave space for the angular celesta figures.
    question = [(35,(54,)),(35,(49,54,57)),(35,(52,55)),(35,B)]
    whisper = [(40,Em),(37,(52,55,59)),(38,(50,54,57)),(35,(54,59))]
    p.line(40,(question+whisper)*2,1)
    p.line(56,[(35,(54,)),(35,(49,54)),(35,(54,57)),(35,(54,57)),
               (35,(49,57)),(35,(52,55)),(35,(54,57)),(35,B7)],1)
    # D# and B diminished arpeggios from the project's closing run.
    p.line(64,[(39,(48,57)),(39,(48,57)),(35,(53,56)),(35,(53,56))])
    p.line(72,phrase,1)
    p.add(104,.8,40,Em)
    return p

parts = {1:serenade, 2:train, 3:mountain, 5:joy, 6:plum, 7:storm, 8:fate}

def main(directory):
    directory.mkdir(parents=True,exist_ok=True)
    for n,make in parts.items():
        events = make()
        path = directory/f'h{n}.json'
        path.write_text(json.dumps(events,separators=(',',':'))+'\n')
        print(path, len(events), 'events')

if __name__=='__main__':
    main(Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name("breaths"))
