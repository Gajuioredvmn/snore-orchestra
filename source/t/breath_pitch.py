"""檢查八關鼾聲的實際音高與接唱音程。執行 python source/t/breath_pitch.py。"""
import json
import subprocess
from pathlib import Path

import numpy as np


SOURCE = Path(__file__).resolve().parents[1]
ASSETS = SOURCE / 'dist/a' if (SOURCE / 'dist/a').is_dir() else SOURCE.parent / 'a'
SR = 44100


def dominant_midi(x):
    """獨立找最突出的音，不以譜面音高限制搜尋範圍，才能抓到八度錯誤。"""
    size = 2 << (len(x) - 1).bit_length()
    spectrum = np.abs(np.fft.rfft(x * np.hanning(len(x)), size))
    lo, hi = round(42 * size / SR), round(2300 * size / SR)
    k = lo + np.argmax(spectrum[lo:hi])
    # 以主峰和兩側的對數振幅做拋物線內插，降低低音的頻率量化誤差。
    a, b, c = np.log(spectrum[k-1:k+2] + 1e-12)
    peak = k + .5 * (a - c) / (a - 2*b + c)
    return 69 + 12 * np.log2(peak * SR / size / 440)


def check(n):
    bank = json.loads((ASSETS / f'live{n}.json').read_text())
    score = json.loads((ASSETS / f'm{n}.json').read_text())['mel']
    notes = np.array([m for _, _, m, _ in score])
    shift = bank['tr'][0][1]
    assert bank['tr'] == [[0, shift]] and shift % 12 == 0, (n, '全曲八度位移', bank['tr'])
    keys = set(notes + shift)
    lanes = bank['s']
    assert set(lanes) == {str(i) for i in range(3 if n == 1 else 4)}, (n, '聲部', lanes.keys())

    raw = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(ASSETS / f'live{n}.mp3'),
        '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-',
    ])
    audio = np.frombuffer(raw, dtype='<f4')
    sync = np.argmax(np.abs(audio[:round(.09 * SR)]))
    assert abs(sync - .05 * SR) <= 1, (n, '定位脈衝', sync)

    if n == 4:
        # 低音與和弦是獨立的短取樣，須連同手機用的高八度一起核對。
        expected = {m for _, _, low, chord in bank['harmony'] for m in [low, low+12, *chord]}
        assert len(bank['family']) == 4
        for lane, voice in enumerate(bank['family']):
            assert set(map(int, voice)) == expected
            for m, (t, d) in voice.items():
                assert d >= .31
                for offset, span in ((.010,.180), (.050,.260)):
                    x = audio[round((t+offset)*SR):round((t+offset+span)*SR)]
                    deviation = (100*(dominant_midi(x)-int(m))+600)%1200-600
                    assert abs(deviation) < 40, (lane, m, '伴奏偏差', deviation)
        print('第四關', 4*len(expected), '個獨立伴奏取樣音高通過')

    errors = []
    sequence = []
    for lane, samples in lanes.items():
        midis = [m for m, _, _ in samples]
        assert len(midis) == len(set(midis)), (n, lane, '重複音高')
        assert set(midis) == keys, (n, lane, '音高缺漏或多餘', keys.symmetric_difference(midis))
        measured = {}
        for midi, t, d in samples:
            start = round(t * SR)
            end = start + round(d * SR)
            assert 0 <= start < end <= len(audio) and d >= .2, (n, lane, midi, '音檔範圍')
            clip = audio[start:end]
            # 避開最初的鼻音上滑，另外檢查快拍常用的前 140 毫秒。
            body = dominant_midi(clip[round(.045 * SR):-round(.055 * SR)])
            hit = dominant_midi(clip[round(.010 * SR):round(.140 * SR)])
            errors.append((100 * (body - midi), 100 * (hit - midi), lane, midi))
            measured[midi] = body
        sequence.append([measured[m + shift] for m in notes])

    # 列出所有走音的音檔位置。半音等於 100 音分，短音容許多一些起音滑動。
    bad = [(lane, m, round(a, 2), round(b, 2)) for a, b, lane, m in errors
           if not (abs(a) <= 20 and abs((b + 600) % 1200 - 600) <= 40)]  # 起音那一下第二倍音較強，量成高八度不算走音
    assert not bad, (n, '走音（聲部、MIDI、持續音分、短音分）', bad)
    for a, left in enumerate(sequence):
        for b, right in enumerate(sequence):
            intervals = np.rint(np.subtract(right[1:], left[:-1]))
            wrong = np.flatnonzero(intervals != np.diff(notes))
            assert not len(wrong), (n, a, b, '接唱音程錯誤', wrong)

    def worst(i):
        item = max(errors, key=lambda row: abs(row[i]))
        return f'{item[i]:+.2f} 音分（聲部 {item[2]}，MIDI {item[3]}）'

    print(f'第 {n} 關，位移 {shift:+}，{len(lanes)} 聲部 × {len(keys)} 音高，'
          f'最大偏差為持續 {worst(0)}、短音 {worst(1)}')
    return len(errors), (len(notes) - 1) * len(lanes)**2


if __name__ == '__main__':
    samples, transitions = zip(*(check(n) for n in range(1, 9)))
    print(f'通過 {sum(samples)} 個取樣、{sum(transitions)} 個相鄰接唱音程。')
