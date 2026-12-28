"""Render the comparison page's 16-beat string excerpt from the project score.

The existing end-of-level stems are accompaniment only. Use the violin/viola
and pizzicato parts specified in music/song7.py for this demonstration only.
"""
import ctypes as ct
from ctypes.util import find_library
import json
import os
from pathlib import Path
import sys
import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from chart.duo import clock


def reference(assets, start, frames, sr):
    score = json.loads((assets / 'm7.json').read_text())
    harmony = json.loads((assets / 'live7.json').read_text())['harmony']
    time = clock(score)
    notes = []

    def note(beat, dur, channel, pitch, level):
        pos = round(sr * (time(beat) - start))
        end = round(sr * (time(beat + dur) - start))
        notes.extend([(pos, 1, channel, pitch, level), (end, 0, channel, pitch, 0)])

    for b, d, m, vel in score['mel']:
        if 130 <= b < 146:
            vol = round(vel * (162 if b%1==0 else 142))
            note(b, d * .90, 0, m+12, vol)
            note(b, d * .90, 1, m, vol-12)
    for b, _, bass, chord in harmony:
        if 130 <= b < 146:
            note(b, .45, 2, bass, 98)
            note(b, .45, 2, bass+12, 84)
            for pitch in chord:
                note(b+.5, .35, 3, pitch+12, 61)

    lib = ct.CDLL(find_library('fluidsynth') or 'libfluidsynth.so.3')
    ptr, num, string = ct.c_void_p, ct.c_int, ct.c_char_p
    def call(name, result, *types):
        fn = getattr(lib, name)
        fn.argtypes = types
        fn.restype = result
        return fn
    settings = call('new_fluid_settings', ptr)()
    call('fluid_settings_setnum', num, ptr, string, ct.c_double)(settings, b'synth.sample-rate', sr)
    call('fluid_settings_setint', num, ptr, string, num)(settings, b'synth.cpu-cores', 1)
    synth = call('new_fluid_synth', ptr, ptr)(settings)
    try:
        bank = os.fsencode(os.environ.get('SOUNDFONT', '/usr/share/sounds/sf2/TimGM6mb.sf2'))
        sf = call('fluid_synth_sfload', num, ptr, string, num)(synth, bank, 1)
        if sf < 0:
            raise OSError('Set SOUNDFONT to a General MIDI .sf2 file')
        patch = call('fluid_synth_program_select', num, ptr, num, num, num, num)
        for channel, program in enumerate([40, 41, 45, 45]):
            if patch(synth, channel, sf, 0, program):
                raise RuntimeError('Missing General MIDI string program')
        on = call('fluid_synth_noteon', num, ptr, num, num, num)
        off = call('fluid_synth_noteoff', num, ptr, num, num)
        write = call('fluid_synth_write_float', num, ptr, num, ptr, num, num, ptr, num, num)
        out = np.zeros((frames, 2), dtype='f4')
        pos = 0
        for t, kind, ch, m, v in sorted(notes)+[(frames, 0, 0, 0, 0)]:
            end = min(frames, t)
            if end > pos:
                addr = out.ctypes.data
                status = write(synth, end-pos, addr, 2*pos, 2, addr, 2*pos+1, 2)
                if status:
                    raise RuntimeError('FluidSynth audio rendering failed')
                pos = end
            if pos == frames:
                break
            if kind:
                on(synth, ch, m, v)
            else:
                off(synth, ch, m)
        return out
    finally:
        call('delete_fluid_synth', None, ptr)(synth)
        call('delete_fluid_settings', None, ptr)(settings)
