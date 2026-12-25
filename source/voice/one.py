# 指定台詞多試幾個種子，直到聽寫全對： python3 one.py id[,id] 起始種子 次數
import sys,time,json; sys.path.insert(0,'/home/claude/snore/voice'); import vt,cast,lines,soundfile as sf
O='/home/claude/vo/out/'; L={x['id']:x for x in lines.load()}
for k in sys.argv[1].split(','):
    x=L[k]
    for s in range(int(sys.argv[2]),int(sys.argv[2])+int(sys.argv[3])):
        J=json.load(open(O+'log.json')); R=J.setdefault(k,{}); n=len(vt.py(x['text'])) or 2; w,sr=vt.say(vt.spoken(f"({x['tone']}){x['text']}"),ref=cast.best(x['who']),seed=s,flow_steps=8,n=int(n*3.4+18)); sf.write(f'{O}{k}_{s}.wav',w,sr); m=vt.meas(w,sr); h=vt.hear(w,sr); p=vt.per(x['text'],h[0]); d=m['off']-m['on']; R[str(s)]=dict(per=round(p,2),dur=round(float(d),2),f0=float(m['f0']),h=h[0],ok=bool(d>.12*n and d<1.1*n+2.2 and m['off']<m['dur']-.02)); json.dump(J,open(O+'log.json','w'),ensure_ascii=False); print(k,s,R[str(s)],flush=True)
        if p<=.01 and R[str(s)]['ok']: break
