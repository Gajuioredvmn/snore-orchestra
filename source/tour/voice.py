"""巡迴關的配音打包：python tour/voice.py 9 id,id,…（需要製作用的錄音，遊戲不需要）"""
import sys, json, os, re, subprocess
SRC = open('/home/claude/snore/voice/pk.py').read().split('done=set()')[0]
import numpy as np, soundfile as sf
exec(SRC)
HERE = os.path.dirname(os.path.abspath(__file__)); AS = os.path.join(HERE, '../../a/')
n = sys.argv[1]; want = sys.argv[2].split(','); by = {x['id']: x for x in L}
X = [np.zeros(int(.1*SR), 'f4')]; X[0][int(.05*SR)] = .95; pos = .1; V = {}
def put(k, w, m):
    global pos
    V[ALIAS.get(k, k)] = dict(f=n, o=round(pos, 4), d=round(len(w)/SR, 3), m=m); X.extend([w, np.zeros(int(.06*SR), 'f4')]); pos += len(w)/SR+int(.06*SR)/SR
def one(k):
    b = best(k)
    if not b: print('缺', k); return None
    if b[0] > .2 or b[1]: print('不像', k, by[k]['text'], J[k][b[2]])
    return proc(k, b[2], by[k]['who'], by[k]['tone'])
ALIAS = {'me_6a': 'me_g1', 'me_6b': 'me_g2', 'news_5h': 'news_h3'}
for k in want:
    if '=' in k:                         # all_q1=cheng_g1+jia_g1…：大家一起喊
        name, parts = k.split('='); W_ = [one(p) for p in parts.split('+')]; W_ = [w for w in W_ if w]
        if not W_: continue
        off = [0, .045, .09, .03]; N = max(len(w[0])+int(off[i % 4]*SR) for i, w in enumerate(W_)); y = np.zeros(N, 'f4')
        for i, (w, m) in enumerate(W_): a = int(off[i % 4]*SR); y[a:a+len(w)] += w*1.15
        put(name, np.tanh(y/.9)*.9, W_[0][1]); continue
    r = one(k)
    if r and re.search(r'_\d+r\d', k):  # 無線電、電話裡的聲音：只留中間的頻率
        from scipy.signal import butter, sosfilt
        y = sosfilt(butter(4, [420, 2900], 'band', fs=SR, output='sos'), r[0]); y = np.tanh(y*3.2/max(1e-6, np.abs(y).max()))*.62; y += np.random.default_rng(1).normal(0, .006, len(y)); put(k, y.astype('f4'), r[1]); continue
    if r: put(k, np.tanh(r[0]*1.5/.9)*.9 if k.startswith('kai_') else r[0], r[1])
y = np.concatenate(X); sf.write('/tmp/v.wav', y, SR); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', '/tmp/v.wav', '-ac', '1', '-c:a', 'libmp3lame', '-b:a', '64k', AS+f'v_{n}.mp3'], check=True)
D = json.load(open(AS+'vo.json')); D['L'] = {k: v for k, v in D['L'].items() if v['f'] != n}; D['L'].update(V); json.dump(D, open(AS+'vo.json', 'w'), separators=(',', ':')); print(n, len(V), '句', round(len(y)/SR, 1), '秒')
