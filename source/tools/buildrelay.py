"""Compare the same omitted fourth-stage hold in two recordings of the E chart.

python tools/buildrelay.py ../../scratch/relay ../relay.html
Inputs use the project's stereo PCM16 game recorder, with its 2.8 s lead-in.
"""
import argparse
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

from buildmarch import SR, b64, extract

HERE = Path(__file__).resolve().parent
FIRST, SKIP, LAST = 216, 225, 240
# 上一版熟睡單人譜的這一小段。依序為拍點、角色、按住拍數及是否為青羊。
OLD = [(216,1,0,0), (218,2,0,0), (220,3,0,0), (222,1,0,1),
       (225,2,2,0), (228,1,0,0), (230,2,0,0), (232,1,0,0),
       (234,2,0,0), (236,3,0,0), (238,1,0,1)]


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
    start = round(SR * (seconds(FIRST) + args.origin))
    end = round(SR * (seconds(LAST) + args.origin))

    def at(b):
        return round((seconds(b) - seconds(FIRST)), 6)

    def score(notes):
        return [[at(b), lane, at(b+d), part, int(b == SKIP and lane == 2)]
                for b, lane, d, part in notes]

    current = json.loads((assets / 'ch.json').read_text())['4']['E']
    new = [(n[0], n[2], n[3], int(n[-1] in ('bass', 'chord')))
           for n in current if FIRST <= n[0] < LAST]
    if not any(b == SKIP and lane == 2 and d for b, lane, d, _ in new):
        raise ValueError('The omitted sister hold is missing in the selected chart')
    if min(b for b, *_ in new if b > SKIP) != 226 or not any(
            b == 226 and lane == 0 and part for b, lane, _, part in new):
        raise ValueError('Expected a bass response by dad on beat 226')

    def encode(relative):
        pcm = extract(args.takes / relative, start, end)
        with TemporaryDirectory(dir=args.output.resolve().parent) as tmp:
            path = Path(tmp) / 'clip.mp3'
            # A seekable file carries sample delay info so all tracks line up.
            subprocess.run(['ffmpeg','-nostdin','-v','error','-f','f32le',
                            '-ar',str(SR),'-ac','2','-i','pipe:0','-threads','1',
                            '-c:a','libmp3lame','-b:a','192k',str(path)],
                           input=pcm.astype('<f4').tobytes(),check=True)
            return b64(path.read_bytes())

    tracks = [encode(f) for f in ('demo/before225.wav','demo/after225.wav',
                                  'takes/all/s4_E_高手.wav')]
    data = dict(tracks=tracks, old=score(OLD), current=score(new),
                grid=[at(b) for b in range(FIRST, LAST, 2)], skip=at(SKIP),
                start=at(221.5), duration=(end-start)/SR)
    html = (HERE / 'relay.tpl').read_text()
    for tag, file in dict(FONT='Huninn.woff2', LOGO='logo.webp', BA='f_ba.webp',
                          MA='f_ma.webp', JIE='f_jie.webp', DOG='f_dog.webp').items():
        html = html.replace(f'@@{tag}@@', b64((assets / file).read_bytes()))
    html = html.replace('@@DATA@@', json.dumps(data, separators=(',', ':')))
    args.output.write_text(html)
    print(args.output, args.output.stat().st_size, 'bytes', len(OLD), '→', len(new), 'cues')


if __name__ == '__main__':
    main()
