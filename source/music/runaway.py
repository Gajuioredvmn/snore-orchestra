"""漏拍用的原聲。每個角色有三種吸吐氣，不讀旋律音高或拍號。
另切八個僅供標題卡使用的短前奏，正式演奏時只載入節拍。
"""
from breaths import A, SR, raw, norm, edge, encode
import numpy as np
import json, subprocess

ROLES = {
    'deep': 'fan meng yu gan', 'nose':'zhen cai ma wen bian',
    'puff':'xia lun', 'low':'lai jie bao', 'burr':'hu ba mi liu',
    'rough':'fang yao', 'rasp':'du lei hou', 'pup':'dog',
    'high':'ke tong', 'hum':'guo',
}

def runaway():
    clips = [np.zeros(round(.1*SR))]
    info = {}
    pos = len(clips[0])
    for voice, cast in ROLES.items():
        a, core = raw(voice)
        takes=[]
        for j, before in enumerate((.12,.31,.035)):
            end = len(a) / SR
            start = max(0, min(core - before, end - .50))
            if j == 1: start = max(0, start - .12)
            if j == 2: start = min(start + .13, end - .36)
            x = a[round(start*SR):round((start+[.68,.92,.45][j])*SR)]
            d = len(x)/SR
            t = np.arange(len(x))/SR
            y = np.tanh(norm(x) * .31) * .66 * edge(t,.010,d,min(.094,d*.19))
            clips.extend((y, np.zeros(round(.04 * SR))))
            takes.append([pos/SR,d])
            pos+=len(y)+len(clips[-1])
        for i, k in enumerate(cast.split()):
            info[k] = dict(voice=voice, pace=(1.06 if k=='dog' else [.94,1.06,.86,1.14,1.0][i]), clips=takes)
    encode(A/'runaway.mp3',np.concatenate(clips),128)
    (A/'runaway.json').write_text(json.dumps(info,separators=(',',':')))

def opening(n):
    # 僅擷取片頭。最後 350 ms 在標題卡內收乾淨，沒有任何後半段音訊。
    window=round(2.24*SR)
    def stem(k):
        buf = subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(A/f's{n}_{k}.mp3'),
            '-t','2.4','-ar',str(SR),'-ac','2','-f','f32le','-'])
        x=np.frombuffer(buf,'<f4').reshape(-1,2)
        marker=np.argmax(np.abs(x[:round(.09*SR),0]))
        return x[marker+round(.05*SR):][:window]
    mix=sum(stem(k) for k in 'ABC')
    t=np.arange(window)/SR
    y=.81*np.tanh(.105*mix/max(.002,np.sqrt(np.mean(mix*mix))))*edge(t,.025,window/SR,.35)[:,None]
    encode(A/f'curtain{n}.mp3',np.vstack([np.zeros((round(.1*SR),2)),y]),128)

if __name__=='__main__':
    runaway()
    for n in range(1,9):opening(n)
