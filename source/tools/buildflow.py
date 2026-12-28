"""Compare matched, full-combo stage four game recordings in a standalone HTML.

python tools/buildflow.py OLD_TAKES/all NEW_TAKES/all OUTPUT.html
"""
import argparse
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

import numpy as np

from buildmarch import SR, b64, extract

HERE = Path(__file__).resolve().parent
SPANS = ((16, 32), (112, 128), (216, 240))


def encode(folder, cuts, target):
    source = folder / 's4_E_高手.wav'
    clips = [extract(source, start, stop) for start, stop in cuts]
    # Write to a seekable file for MP3 encoder delay metadata. Both recordings
    # have identical cut points. No separate loudness or dynamics processing.
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le',
                    '-ar', str(SR), '-ac', '2', '-i', 'pipe:0', '-threads', '1',
                    '-c:a', 'libmp3lame', '-b:a', '192k', str(target)],
                   input=np.concatenate(clips).astype('<f4').tobytes(), check=True)
    # Stereo RMS at ~30 ms intervals. Use a common vertical scale for each pair.
    levels = [[float(np.sqrt(np.mean(bin_**2))) for bin_ in
               np.array_split(clip, round(len(clip) / SR / .03))] for clip in clips]
    return dict(mp3=b64(target.read_bytes()), levels=levels)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('before', type=Path)
    cli.add_argument('after', type=Path)
    cli.add_argument('output', type=Path)
    cli.add_argument('--origin', type=float, default=2.8)
    args = cli.parse_args()
    sys.path.insert(0, str(HERE.parent))
    from chart.duo import clock
    assets = HERE.parents[1] / 'a'
    seconds = clock(json.loads((assets / 'm4.json').read_text()))
    cuts = [(round((seconds(a) + args.origin) * SR),
             round((seconds(b) + args.origin) * SR)) for a, b in SPANS]
    with TemporaryDirectory(dir=args.output.resolve().parent) as tmp:
        tracks = [encode(directory, cuts, Path(tmp) / f'{i}.mp3')
                  for i, directory in enumerate((args.before, args.after))]
    sections = []
    for i, ((a, b), (first, last)) in enumerate(zip(SPANS, cuts)):
        peak = max(max(t['levels'][i]) for t in tracks)
        for track in tracks:
            track['levels'][i] = [round(100 * v / peak) for v in track['levels'][i]]
        sections.append(dict(label=f'{a}–{b} 拍', length=(last-first)/SR,
                             grid=[round(seconds(j)-seconds(a), 6) for j in range(a, b, 2)]))
    html = (HERE / 'flow.tpl').read_text()
    for tag, file in dict(FONT='Huninn.woff2', LOGO='logo.webp', BA='f_ba.webp',
                          MA='f_ma.webp', JIE='f_jie.webp', DOG='f_dog.webp').items():
        html = html.replace(f'@@{tag}@@', b64((assets / file).read_bytes()))
    data = dict(tracks=tracks, sections=sections)
    args.output.write_text(html.replace('@@DATA@@', json.dumps(data, separators=(',', ':'))))
    print(args.output, args.output.stat().st_size, 'bytes', [s['length'] for s in sections])


if __name__ == '__main__':
    main()
