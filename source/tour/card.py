"""標題卡上那兩秒真的樂團。 python tour/card.py 9（需要製作用的樂器取樣，遊戲不需要）"""
import os, sys
os.environ['ORCH'] = '1'
sys.path[:0] = ['/home/claude/snore/music', os.path.dirname(os.path.abspath(__file__))]
from arr import Song, OUT, SR
import numpy as np, soundfile as sf
from make import load, ASSET, SRC
for n in map(int, sys.argv[1:]):
    c = load(n).CARD; s = Song(f't{n}', 8, [(0, c['bpm']), (24, c['bpm'])]); s.X = {}; s.ev = []; s.mel = []
    for b, d, k, v, *ms in c['notes']:
        for m in ms: s.n('A', k, b, d, m, v, 1.)
    s.render()
    x = sum(sf.read(f'{OUT}t{n}_{k}.wav')[0] for k in 'ABC'); w = round(2.24*SR); x = x[round(.1*SR):][:w].astype('f8')
    t = np.arange(len(x))/SR; e = np.clip(t/.012, 0, 1)*np.clip((w/SR-t)/.35, 0, 1)
    y = .81*np.tanh(.105*x/max(.002, np.sqrt(np.mean(x*x))))*e[:, None]
    p = np.zeros((round(.1*SR), 2)); y = np.vstack([p, y]); y[round(.05*SR)] = .99
    sf.write('/tmp/card.wav', y, SR); os.system(f'ffmpeg -loglevel error -y -i /tmp/card.wav -c:a libmp3lame -b:a 128k {ASSET}/curtain{n}.mp3'); print(n, 'ok', len(y)/SR)
