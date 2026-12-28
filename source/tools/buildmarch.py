"""Build the standalone fourth-stage listening page.

python tools/buildmarch.py TAKES_FOLDER OUTPUT.html [--project /path/to/game]
TAKES_FOLDER contains {all,leads,parts}/s4_E_高手.wav, all recorded with the
same gameplay input and time origin. Run with Python 3, NumPy and FFmpeg.
"""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import sys
import wave

import numpy as np

HERE = Path(__file__).resolve().parent
STARTS = (16, 48, 160, 272, 304)
MIXES = ('all', 'leads', 'parts')
SR = 44100


def b64(data):
    return base64.b64encode(data).decode('ascii')


def extract(path, begin, end):
    with wave.open(str(path)) as f:
        if (f.getframerate(), f.getnchannels(), f.getsampwidth()) != (SR, 2, 2):
            raise ValueError(f'Expected 44.1 kHz stereo PCM16 in {path}')
        f.setpos(begin)
        raw = f.readframes(end - begin)
        if len(raw) != 4 * (end - begin):
            raise ValueError(f'Recording cut short at {path}')
    x = np.frombuffer(raw, '<i2').astype('<f4').reshape(-1, 2) / 32768.
    # Keep the level and dynamics of each input. Only soften the cut points.
    x[:110] *= np.linspace(0., 1., 110)[:, None]
    x[-800:] *= np.linspace(1., 0., 800)[:, None]
    if np.max(abs(x)) < .001:
        raise ValueError(f'Silent recording in {path} (frame {begin})')
    return x


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('takes', type=Path)
    cli.add_argument('output', type=Path)
    cli.add_argument('--project', type=Path, default=HERE.parents[1])
    cli.add_argument('--origin', type=float, default=2.8)
    args = cli.parse_args()
    assets = args.project / 'a'
    sys.path.insert(0, str(args.project / 'source'))
    from chart.duo import clock
    seconds = clock(json.loads((assets / 'm4.json').read_text()))
    spans = [(round((args.origin + seconds(b)) * SR),
              round((args.origin + seconds(b + 32)) * SR)) for b in STARTS]

    # Encode each *whole* set as one stream so the three voices share a common
    # timeline without per-excerpt encoder padding. Seek points are PCM frames.
    def encode(mix):
        src = args.takes / mix / 's4_E_高手.wav'
        clips = [extract(src, a, b) for a, b in spans]
        x = np.concatenate(clips)
        # Write a seekable file for MP3 gapless metadata (not stdout).
        from tempfile import TemporaryDirectory
        with TemporaryDirectory(dir=args.output.resolve().parent) as temp:
            path = Path(temp) / (mix + '.mp3')
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le',
                            '-ar', str(SR), '-ac', '2', '-i', 'pipe:0',
                            '-threads', '1', '-c:a', 'libmp3lame', '-b:a', '176k', str(path)],
                           check=True, input=x.astype('<f4').tobytes())
            data = b64(path.read_bytes())
        shapes = []
        for clip in clips:
            bins = np.array([np.sqrt(np.mean(b * b)) for b in np.array_split(clip, 86)])
            shapes.append(np.rint(3 + 36 * (bins / bins.max())**.77).astype(int).tolist())
        print(mix, len(x), 'frames, peak', round(float(abs(x).max()), 3), flush=True)
        return dict(mp3=data, shapes=shapes)

    with ThreadPoolExecutor(max_workers=3) as pool:
        tracks = list(pool.map(encode, MIXES))
    html = (HERE / 'march.tpl').read_text()
    for tag, file in dict(FONT='Huninn.woff2', LOGO='logo.webp', BA='f_ba.webp',
                          MA='f_ma.webp', JIE='f_jie.webp', DOG='f_dog.webp').items():
        html = html.replace(f'@@{tag}@@', b64((assets / file).read_bytes()))
    data = dict(tracks=tracks, lengths=[(b-a)/SR for a, b in spans])
    args.output.write_text(html.replace('@@DATA@@', json.dumps(data, separators=(',', ':'))))
    print(args.output, args.output.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
