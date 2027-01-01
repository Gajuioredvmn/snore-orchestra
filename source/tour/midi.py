"""把 LilyPond 轉出來的 MIDI 變成跟 PDMX 一樣的格式。python3 tour/midi.py in.midi out.json"""
import sys, json, mido
m = mido.MidiFile(sys.argv[1]); R = 480; k = R/m.ticks_per_beat; out = dict(resolution=R, tracks=[], tempos=[], time_signatures=[], key_signatures=[], metadata={})
for t in m.tracks:
    at = 0; on = {}; N = []; name = None
    for e in t:
        at += e.time
        if e.type == 'track_name': name = e.name
        if e.type == 'note_on' and e.velocity: on.setdefault(e.note, []).append(at)
        elif e.type in ('note_off', 'note_on') and on.get(getattr(e, 'note', -1)): a = on[e.note].pop(0); N.append(dict(time=round(a*k), duration=round((at-a)*k), pitch=e.note))
    if N: out['tracks'].append(dict(name=name, program=0, is_drum=False, notes=sorted(N, key=lambda x: (x['time'], x['pitch']))))
json.dump(out, open(sys.argv[2], 'w')); print([(t['name'], len(t['notes']), t['notes'][-1]['time']/R) for t in out['tracks']])
