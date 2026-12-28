"""python buildcompare.py NEW_RECORDINGS_FOLDER OUTPUT_HTML --old FOLDER [--assets FOLDER]"""
import argparse
import ast
import base64
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import wave

import numpy as np


HERE = Path(__file__).resolve().parent
ASSETS = HERE.parents[1] / 'a'

SONGS = [
    ('小夜曲', '莫札特', '山屋通鋪', 'fan zhen xia', 1.89, 9.73),
    ('丟丟銅仔', '宜蘭民謠', '末班區間車', 'lai cai du ke', 5.13, 12.33),
    ('山大王的宮殿', '葛利格', '教召寢室', 'hu meng fang yao', 2.46, 12.30),
    ('拉德茨基進行曲', '老約翰・史特勞斯', '老家客廳', 'ba ma jie dog', 5.06, 14.74),
    ('快樂頌', '貝多芬', '音樂廳', 'fan meng jie ke', 2.12, 10.91),
    ('糖梅仙子之舞', '柴可夫斯基', '圖書館', 'wen bao lun tong', 8.26, 15.57),
    ('威廉・泰爾序曲', '羅西尼', '電影院', 'yu mi bian lei', 0, 8.50),
    ('命運', '貝多芬', '安眠診所', 'hou gan guo liu', 0, 5.385),
]

SR = 44100
ENC = 'f32le'
FF = ['ffmpeg', '-nostdin', '-threads', '1', '-filter_threads', '1', '-hide_banner']
PCM = ['-f', ENC, '-ar', str(SR), '-ac', '2', '-i', 'pipe:0']


def inline(path):
    return base64.b64encode(path.read_bytes()).decode('ascii')


def read_game(folder, n, start, size):
    log = folder / 'rec.log'
    origin = 2.8
    if log.exists():
        rows = re.findall(rf'(?m)^{n} E 高手 (\{{[^\n]+?\}})', log.read_text())
        if rows:
            perf = ast.literal_eval(rows[-1])
            assert perf.get('wild', 0) == 0 and perf.get('M', 0) == 0, perf
            origin = perf['T0']
    with wave.open(str(folder / f's{n}_E_高手.wav')) as source:
        assert (source.getframerate(), source.getnchannels(), source.getsampwidth()) == (SR, 2, 2)
        source.setpos(round((start + origin) * SR))
        data = np.frombuffer(source.readframes(size), '<i2').reshape(-1, 2)
        assert len(data) == size
    return data.astype('<f4') / 32768


def read_stem(path, start, size):
    # 與遊戲同樣先從前 90 毫秒找定位脈衝。只解碼到樂句結尾。
    cmd = FF + ['-v', 'error', '-i', str(path), '-t', str(start + size / SR + .22),
                '-f', ENC, '-ar', str(SR), '-ac', '2', '-']
    x = np.frombuffer(subprocess.check_output(cmd), '<f4').reshape(-1, 2)
    peak = np.argmax(abs(x[:round(.09 * SR), 0]))
    assert abs(peak / SR - .05) < .04
    p = peak + round((.05 + start) * SR)
    assert p + size <= len(x)
    return x[p:p + size]


def measure(x):
    # 依 EBU R128 的整段響度做固定增益匹配，保留樂句內的強弱。
    cmd = FF + PCM + ['-af', 'ebur128=peak=true:framelog=verbose', '-f', 'null', '-']
    raw = subprocess.run(cmd, input=x.astype('<f4').tobytes(), check=True, stderr=subprocess.PIPE)
    report = raw.stderr.decode().split('Summary:')[-1]
    lufs = float(re.search(r'I:\s+([-0-9.]+) LUFS', report)[1])
    tp = float(re.search(r'Peak:\s+([-0-9.]+) dBFS', report)[1])
    assert lufs > -60
    return lufs, tp


def pack(path, x):
    cmd = FF + ['-v', 'error'] + PCM + ['-c:a', 'libmp3lame', '-b:a', '144k', str(path)]
    subprocess.run(cmd, input=x.astype('<f4').tobytes(), check=True)
    bins = np.array([np.mean(b * b)**.5 for b in np.array_split(x, 84)])
    shape = np.rint(3 + 33 * (bins / bins.max())**.75).astype(int).tolist()
    return dict(mp3=inline(path), wave=shape)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('new', type=Path)
    ap.add_argument('output', type=Path)
    ap.add_argument('--old', type=Path, required=True)
    ap.add_argument('--assets', type=Path, default=ASSETS)
    args = ap.parse_args()
    a = args.assets
    with TemporaryDirectory(dir=HERE) as tmp:
        def section(n, start, end, name=''):
            size = round(SR * (end - start))
            if n == 7 and name == '疾馳':
                from gallop import reference
                ref = reference(a, start, size, SR)
            else:
                ref = sum(read_stem(a / f's{n}_{k}.mp3', start, size) for k in 'ABC')
            takes = [ref, read_game(args.old, n, start, size), read_game(args.new, n, start, size)]
            for x in takes:
                x[:260] *= np.linspace(0, 1, 260)[:, None]
                x[-1700:] *= np.linspace(1, 0, 1700)[:, None]
            metering = [measure(x) for x in takes]
            target = min(-18, min(lufs - tp - 2.1 for lufs, tp in metering))
            tracks = []
            for i, (x, (lufs, tp)) in enumerate(zip(takes, metering)):
                tracks.append(pack(Path(tmp) / f'{n}_{start}_{i}.mp3', x * 10**((target - lufs) / 20)))
            print(f'{n} {start:.3f}–{end:.3f} s    {target:.1f} LUFS', flush=True)
            return dict(title=name, start=start, seconds=round(size / SR, 3), tracks=tracks)

        def build(n):
            title, author, place, cast, start, end = SONGS[n - 1]
            sections = [section(n, start, end, '暴風雨' if n == 7 else '')]
            if n == 7:
                sections.append(section(7, 75.93, 82.39, '疾馳'))
            return dict(title=title, author=author, place=place,
                        cast=[inline(a / f'f_{key}.webp') for key in cast.split()], sections=sections)

        with ThreadPoolExecutor(max_workers=3) as pool:
            songs = list(pool.map(build, range(1, 9)))
    tpl = (HERE / 'compare.tpl').read_text()
    html = tpl.replace('@@FONT@@', inline(a / 'Huninn.woff2')).replace('@@LOGO@@', inline(a / 'logo.webp'))
    args.output.write_text(html.replace('@@SONGS@@', json.dumps(songs, ensure_ascii=False, separators=(',', ':'))))
    print(args.output, args.output.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
