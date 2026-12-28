"""Build the standalone barracks listening page.

python tools/buildpatrol.py OLD_TAKES/all NEW_TAKES/all GAMEPLAY.png OUTPUT.html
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


def encode(folder, spans, target):
    path = folder / 's3_E_高手.wav'
    clips = [extract(path, start, end) for start, end in spans]
    # Encode both versions with identical boundaries and their actual game mix.
    # Using a seekable file preserves the gapless MP3 start/end metadata.
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le',
                    '-ar', str(SR), '-ac', '2', '-i', 'pipe:0', '-threads', '1',
                    '-c:a', 'libmp3lame', '-b:a', '192k', str(target)],
                   input=np.concatenate(clips).astype('<f4').tobytes(), check=True)
    levels = [[float(np.sqrt(np.mean(samples**2))) for samples in
               np.array_split(clip, round(len(clip) / SR / .035))] for clip in clips]
    return dict(mp3=b64(target.read_bytes()), levels=levels)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('before', type=Path)
    cli.add_argument('after', type=Path)
    cli.add_argument('screenshot', type=Path)
    cli.add_argument('output', type=Path)
    cli.add_argument('--origin', type=float, default=2.8)
    cli.add_argument('--chorus', type=int, nargs=2, metavar=('FIRST', 'LAST'), default=(140, 164))
    args = cli.parse_args()
    sys.path.insert(0, str(HERE.parent))
    from chart.duo import clock
    assets = HERE.parents[1] / 'a'
    score = json.loads((assets / 'm3.json').read_text())
    if not 0 <= args.chorus[0] < args.chorus[1] <= score['beats']:
        cli.error('The chorus selection must be within the stage.')
    shot = args.screenshot.read_bytes()
    if not shot.startswith(b'\x89PNG\r\n\x1a\n'):
        cli.error('Use a portrait PNG screenshot of the patrol.')
    seconds = clock(score)
    windows = [(16, 28), (38, 50), args.chorus]
    cuts = [(round((seconds(a) + args.origin) * SR),
             round((seconds(b) + args.origin) * SR)) for a, b in windows]
    with TemporaryDirectory(dir=args.output.resolve().parent) as tmp:
        tracks = [encode(directory, cuts, Path(tmp) / f'{i}.mp3')
                  for i, directory in enumerate((args.before, args.after))]
    sections = []
    for i, ((a, b), (first, last)) in enumerate(zip(windows, cuts)):
        # Stereo RMS, same vertical scale for both waveforms within each section.
        peak = max(max(t['levels'][i]) for t in tracks)
        for track in tracks:
            track['levels'][i] = [round(100 * v / peak) for v in track['levels'][i]]
        sections.append(dict(first=a, last=b, length=(last-first)/SR,
                             beats=[round(seconds(j)-seconds(a), 6) for j in range(a, b)]))
    html = (HERE / 'patrol.tpl').read_text()
    for tag, file in dict(FONT='Huninn.woff2', LOGO='logo.webp', YAN='f_yan.webp',
                          YAO='f_yao.webp', HU='f_hu.webp', MENG='f_meng.webp',
                          FANG='f_fang.webp').items():
        html = html.replace(f'@@{tag}@@', b64((assets / file).read_bytes()))
    data = dict(tracks=tracks, sections=sections)
    html = html.replace('@@SHOT@@', b64(shot))
    args.output.write_text(html.replace('@@DATA@@', json.dumps(data, separators=(',', ':'))))
    print(args.output, args.output.stat().st_size, 'bytes', [s['length'] for s in sections])


if __name__ == '__main__':
    main()
