"""Fourth-stage oom-pah reduction of the user's existing game arrangement.

The original source MIDI isn't in the project. The compact harmonic blocks below
are a transcription of the supplied MP3 stems, guided by song4.py and m4.json,
not a claim of literal recovery of every pitch. The trio and finale are already
explicit in song4.py. No score, recordings, or other music are fetched.
"""
import json
from pathlib import Path

assets = Path(__file__).resolve().parents[2]/'a'
song = json.loads((assets / 'm4.json').read_text())
out = Path(__file__).with_name('breaths')/'h4.json'

# In the project mix s4_B, bass has an exposed low register, while s4_C has
# pitched horn/snore dyads between drum strokes. Compare to s4_A and repeated
# sections to reject drum hits, pitched snore noise and octave harmonics.
# Roots/fifths on even beats and upper voices on odd beats, except at the close.
# Compact inversions use common tones. Sevenths retain 3rd + 7th.
D  = (50, 54, 57)
A  = (49, 52, 57)
A7 = (49, 55, 57)
E7 = (50, 56, 59)
G  = (50, 55, 59)
Bm = (50, 54, 59)
Fs = (49, 54, 58)

# When the supplied bass rests, carry the local harmony through with a lighter
# rearticulation (e.g. the pickups just before the march, 10/14 and 266/270).
intro = [(38,D), (38,D), (38,A), (47,Bm), (44,E7), (40,E7), (45,A), (45,A7)]
march = [(38,D)]*8 + [
    (37,A7), (45,A7), (38,D), (38,D),
    (40,A), (40,E7), (45,A), (45,A7),
]
answer = [(40,E7)]*2 + [(45,D)]*2 + [(45,A7)]*2 + [(38,D)]*2
section_b = answer + [(38,G)]*4 + [(38,D)]*4
section_d = [(45,A7), (43,A7), (38,D), (42,D)]*3 + [(42,Fs), (42,Bm)]*2
# Tension over the F# pedal, moving Bm offbeats to F# major for the roll.
section_e = [(42,Bm)]*4 + [(42,Fs)]*4

# song4.py: trio() and the paired f=r / f=r-5 or r+7 pattern from build().
# Inner voices down an octave to clear room for the pitched snore melody.
trio = []
for symbol in 'AAAAEEAAAAAAEEEA':
    root, upper = (45,(61,64,69)) if symbol=='A' else (40,(62,64,68))
    fifth = root-5 if root >= 45 else root+7
    for low in (root, fifth):
        trio.append((low, tuple(note-12 for note in upper)))

parts = dict(intro=intro, bridge=intro, A1=march, A2=march, A3=march,
             A4=march, A5=march, B=section_b, D=section_d, E=section_e,
             trio=trio, end=answer)
events = []
for name,start,length in song['sec']:
    if name == 'fin':
        assert start == 352
        # Original three tutti hits; use the last one as a held cadence.
        events.extend((start+i,38,D) for i in range(3))
    else:
        cells = parts[name]
        assert len(cells)*2 == length, name
        events.extend((start+2*i,bass,voicing) for i,(bass,voicing) in enumerate(cells))

assert [b for b,_,_ in events] == list(range(0,352,2))+[352,353,354]
assert all(37<=bass<=47 and len(set(chord))==3 and min(chord)>bass
           and max(chord)<62 for _,bass,chord in events)
out.write_text('[\n'+',\n'.join('  '+json.dumps(e,separators=(',',':')) for e in events)+'\n]\n')
print('Wrote', len(events), 'events to', out)
