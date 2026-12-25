# 每個人用樂器檔唱同一段旋律：新舊比較（細部分數）
from vt9 import play; from lg import sc; from rs import pit; import soundfile as sf,json,sys,numpy as np
SR=44100
def clr(d,k): w,_=sf.read(f'{d}/{k}.wav'); J=json.load(open(f'{d}/{k}.json')); return float(np.mean([pit(w[int((e[1]+.03)*SR):int((e[1]+e[2])*SR)],e[0]) for e in J['s']]))
def row(d,k,mid): r=sc(play(d,k,mid,112)); return list(r.values())+[clr(d,k)]
if __name__=='__main__':
    D=sys.argv[1].split(','); ks=sys.argv[2].split(',') if len(sys.argv)>2 else list(json.load(open('/home/claude/snore/dist/a/inst.json'))); T={d:[] for d in D}
    for k in ks:
        J=json.load(open(f'{D[-1]}/{k}.json'))['s']; mid=(J[0][0]+J[-1][0])//2-4; o=[]
        for d in D: r=row(d,k,mid); T[d].append(r); o.append(' '.join(f'{n}{v:+.1f}' for n,v in zip('呼人唱弦合車樂',r))+f' 準{r[-1]:.2f}')
        print(f'{k:5}{mid}',' ｜ '.join(o),flush=True)
    print('平均 ',' ｜ '.join(' '.join(f'{n}{v:+.2f}' for n,v in zip('呼人唱弦合車樂',np.mean(T[d],0)))+f' 準{np.mean(T[d],0)[-1]:.2f}' for d in D))
