"""第四關使用家人各自的原聲起音。合奏、電視報數和莫哭都由按鍵觸發。"""
import json
import subprocess

import numpy as np

from breaths import A, SR, bp, edge, norm, rms, take


def singer(lane, midi, duration, seed, cycle):
    # 同一音高下仍保留四種口腔形狀與氣流。鼻腔共鳴只用來穩定基音。
    t = np.arange(round(SR*duration))/SR
    hz = 440*2**((midi-69)/12)
    center = cycle('hum', t, hz, 1.100, 224, 12)
    name, loc, f, count, breath = [
        ('deep', 2.864, 283, 12, 'burr'),
        ('hum', 1.55, 233, 8, 'nose'),
        ('high', 1.914, 320, 15, 'puff'),
        ('rasp', 3.76, 261, 6, 'pup'),
    ][lane]
    own = cycle(name,t,hz,loc,f,count)
    # 先把個別鼾聲與共同基音的波峰對齊，再改變共鳴比例。
    size = round(.085*SR)
    period = round(SR/hz)
    shift = np.argmax(np.correlate(own[:size+period-1],center[:size],mode='valid'))
    own = np.roll(own,-shift)
    w = take(breath, duration, seed)
    throat = norm(bp(w, 105, 1080))
    air = norm(bp(w, 760, 6200))
    flutter = np.clip(rms(w, .0025)/np.maximum(.32,rms(w,.052)), .08, 2.)
    # 保留音準，在共鳴頻段、喉顫速度和吸氣長短上分工。
    if lane == 0:
        # 爸爸，低厚的喉頭滾動，像一口氣忽大忽小。
        ring = norm(bp(own,65,720))
        voiced = norm(.75*center+1.04*ring)
        env = (.43+.57*flutter)*(.70+.30*np.cos(2*np.pi*(20*t+1.1*np.sin(6*t)*t)))
        hiss = .57*throat+.41*air
        mouth = .84+.20*np.minimum(t/.11,1)
    elif lane == 1:
        # 媽媽，緊鼻腔，長而滑順。
        ring = norm(bp(own,530,1280))
        voiced = norm(1.18*center+.45*own+.26*ring)
        env = (.79+.21*flutter)*(.88+.12*np.cos(2*np.pi*10*t))
        hiss = .14*throat+.28*air
        mouth = 1-.14*np.cos(2*np.pi*4.6*t)
    elif lane == 2:
        # 姊姊，高亮鼻哨伴隨細細的吸氣。
        ring = norm(bp(own,980,3400))
        voiced = norm(.90*center+.68*own+.61*ring)
        env = (.64+.36*flutter)*(.82+.18*np.cos(2*np.pi*31*t))
        hiss = .10*throat+.49*air
        mouth = .8+.43*np.exp(-t/.078)
    else:
        # 狗狗鼻子猛抽兩下，長音時仍聽得見鼻噴的起伏。
        ring = norm(bp(own,270,1750))
        voiced = norm(.88*center+.69*own+.47*ring)
        env = (.52+.48*flutter)*(.80+.20*np.cos(2*np.pi*25*t))
        hiss = .41*throat+.62*air
        mouth = .68+.7*np.exp(-t/.05)+.53*np.exp(-((t-.113)/.029)**2)
    rough = norm(hiss*(.83+.52*np.exp(-t/.032)))
    mix = norm(voiced*env)+[.57,.34,.41,.67][lane]*rough
    return norm(np.tanh(.37*mix*mouth))*edge(t,[.009,.013,.007,.005][lane],duration,
                                             min(.088,duration*.20))*.14


def cues():
    # 只切現有配音的短句。每個數字依當次命中獨立播出。
    lines=json.loads((A/'vo.json').read_text())['L']
    count,news=lines['meng_z1'],lines['news_h1']
    cry=json.loads((A/'sfx.json').read_text())['cry'][0]
    def read(file,start,d):
        cmd=['ffmpeg','-v','error','-ss',str(start),'-i',str(A/(file+'.mp3')),
             '-t',str(d),'-ac','1','-ar',str(SR),'-f','f32le','-']
        return np.frombuffer(subprocess.check_output(cmd),'<f4')
    def tv(samples):
        x = norm(bp(samples,295,3870))
        t = np.arange(len(x))/SR
        return norm(np.tanh(x*.56))*edge(t,.005,len(x)/SR,.025)*.115
    for i,(lo,hi) in enumerate([(.01,.33),(.57,.94),(1.083,1.49),(1.587,1.953)],1):
        yield str(i),tv(read('v_'+count['f'],count['o']+lo,hi-lo))
    # 台詞逗點處拆開。就算玩家停在第一句也不會自動接下句。
    for i,(lo,hi) in enumerate([(0.,.91),(.962,1.91)]):
        yield 'news'+str(i),tv(read('v_'+news['f'],news['o']+lo,hi-lo))
    for i,(lo,d) in enumerate([(0,.53),(.69,.56),(1.31,.55)]):
        x=read('sfx',cry+lo,d)
        t=np.arange(len(x))/SR
        yield 'cry'+str(i),norm(x)*edge(t,.023,len(x)/SR,.097)*.107


def extend(meta, parts, offset, cycle):
    def append(w):
        nonlocal offset
        info = [offset/SR, len(w)/SR]
        parts.extend([w, np.zeros(1323)])
        offset += len(w)+1323
        return info
    notes=set()
    for _,_,bass,chord in meta['harmony']:
        notes.update([bass,bass+12,*chord])
    # 小羊本人的音色演奏低音或和弦，音高超出主唱範圍也不需折回八度。
    meta['family']=[]
    for lane in range(4):
        meta['family'].append({m:append(singer(lane,m,.41,870+lane*70+m,cycle))
                               for m in sorted(notes)})
    meta['home']={name:append(w) for name,w in cues()}
