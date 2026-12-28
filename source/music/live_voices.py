"""用變速播放的真鼾聲接唱。先執行 music/breaths.py，再在 source 執行
python music/live_voices.py [關卡編號 …]。沿用原來音庫的時間碼和音域。
"""
from functools import lru_cache
import json
import sys

import numpy as np
from scipy.io import wavfile

from breaths import A, D, SR, TAKE, bp, edge, encode, norm, rms, take


# 左邊的聲音隨旋律變速，右邊保留原來的喉頭顫動與吸氣聲。
CAST = [
    None,
    [('rasp', 'deep'), ('hum', 'nose'), ('high', 'puff')],
    [('deep', 'low'), ('hum', 'nose'), ('rasp', 'burr'), ('high', 'high')],
    [('rasp', 'burr'), ('deep', 'deep'), ('high', 'rough'), ('hum', 'low')],
    [('rasp', 'burr'), ('hum', 'nose'), ('high', 'low'), ('deep', 'pup')],
    [('deep', 'low'), ('rasp', 'rasp'), ('hum', 'nose'), ('high', 'high')],
    [('hum', 'nose'), ('deep', 'low'), ('high', 'puff'), ('rasp', 'high')],
    [('deep', 'deep'), ('rasp', 'burr'), ('hum', 'nose'), ('high', 'rasp')],
    [('rasp', 'rasp'), ('deep', 'rough'), ('hum', 'hum'), ('high', 'burr')],
]


@lru_cache(None)
def recording(name):
    rate, data = wavfile.read(D / (TAKE[name][0] + '-28.wav'))
    assert rate == SR and data.ndim == 1
    return norm(bp(data.astype(float), 80, 5900))


def sample(name, seconds):
    x = recording(name)
    pos = seconds * SR
    i = pos.astype(int)
    return x[i] + (pos - i) * (x[i + 1] - x[i])


def cycle(name,t,target,center,hz,count):
    """用實際鼾聲的 count 個週期循環，餘弦交叉淡化，前後一週期的加權平均用來減少較低的副峰。"""
    span=count/hz
    p=(t+.00028*np.exp(-t/.009)-.00028)*target/hz
    dt=((p+span/2)%span)-span/2
    wt=.5+.5*np.cos(2*np.pi*dt/span)
    def take_(dt):
        pos=center+dt
        return .25*sample(name,pos+1/hz)+.5*sample(name,pos)+.25*sample(name,pos-1/hz)
    return norm(wt*take_(dt)+(1-wt)*take_(dt-np.sign(dt)*span))
def tape(pair,midi,duration,seed):
    name,throat=pair
    t=np.arange(round(SR*duration))/SR
    target=440*2**((midi-69)/12)
    # 人物共用一個音準穩定的鼻腔共鳴，再依聲部疊入不同鼾聲的音色。
    core=cycle('hum',t,target,1.100,224,12)
    c,hz,count={'hum':(1.55,233,8),'rasp':(3.76,261,6),'high':(1.914,320,15),'deep':(2.864,283,12)}[name]
    side=cycle(name,t,target,c,hz,count)
    # 取前 90 毫秒對齊兩個錄音的相位，避免同時演奏時互相抵消。
    size=int(.09*SR)
    x=core[:size]
    shifts=np.arange(round(SR/target))
    a=side[:len(x)+len(shifts)-1]
    shift=np.argmax(np.correlate(a,x,mode='valid'))
    side=np.roll(side,-shift)
    w=take(throat,duration,seed)
    air=norm(bp(w,400,6100))
    throat=norm(bp(w,150,1050))
    env=rms(w,.003)/np.maximum(.4,rms(w,.060))
    env=.49+.51*np.clip(env,.08,1.95)
    main=norm((core+.45*side)*env)
    # 前端和尾音留個別角色的原始呼吸，連續短音中仍能聽見主旋律。
    dry=norm(.74*air+.32*throat)
    wet=.43+.30*np.exp(-t/.020)+.11*np.clip((t-.13)/.18,0,1)
    y=main+wet*dry
    z=norm(np.tanh(y*.36))*edge(t,.009,duration,min(.092,duration*.24))
    return z*.143


def build(n):
    index = (A / f'breath{n}.json').read_bytes()
    meta = json.loads(index)
    assert len(CAST[n]) == len(meta['s'])
    end = max(start+d for start, d in meta['air'].values())
    out = np.zeros(round((end + .03) * SR))
    if n == 4:
        import living_room
    for i, pair in enumerate(CAST[n]):
        for midi, pos, duration in meta['s'][str(i)]:
            start = round(pos * SR)
            seed = n*100 + midi + i*9
            y = (living_room.singer(i,midi,duration,seed,cycle) if n == 4
                 else tape(pair,midi,duration,seed))
            out[start:start+len(y)] = y
        pos, duration = meta['air'][str(i)]
        start = round(pos * SR)
        air = take(pair[1], duration, n*8 + i)
        air = norm(bp(air, 170, 5800))*edge(np.arange(len(air))/SR, .005, duration, .09)
        out[start:start+len(air)] = np.tanh(air*.19)*.68
    # 同一口鼾聲的低聲部與八度共鳴。只存分離的短取樣，命中時才合成。
    harmony=json.loads((D / f'h{n}.json').read_text())
    if n==4:
        harmony=[[b,2,root,chord] for b,root,chord in harmony]
    meta['harmony']=harmony
    pitches={p for _,_,root,chord in harmony for p in [root,*chord] if p is not None}
    shifts=[0,-12,-12,12,12,12,-12,12,12]
    pitches.update(m+shifts[n] for m,_,_ in meta['s']['0'])
    parts=[out]
    meta['res']={}
    offset=len(out)
    # 音高範圍比獨唱寬，低鼾讓出起音給主旋律。
    for m in sorted(pitches):
        if not 30<=m<=91: continue
        pair=('deep','low') if m<54 else ('hum','nose') if m<66 else ('high','puff')
        duration=.43 if m<60 else .72
        y=tape(pair,m,duration,801*n+m)
        meta['res'][m]=[offset/SR,len(y)/SR]
        parts.extend([y,np.zeros(1323)])
        offset+=len(y)+1323
    if n == 4:
        living_room.extend(meta, parts, offset, cycle)
    out=np.concatenate(parts)
    encode(A / f'live{n}.mp3', out, 112)
    (A / f'live{n}.json').write_text(json.dumps(meta,separators=(',',':')))
    print(n, '完成', sum(map(len, meta['s'].values())), '個音', flush=True)


if __name__ == '__main__':
    for number in map(int, sys.argv[1:] or range(1, 9)):
        build(number)
