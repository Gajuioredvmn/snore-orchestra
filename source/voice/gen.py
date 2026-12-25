import sys,os,time,json; sys.path.insert(0,'/home/claude/snore/voice'); import vt,cast,lines,soundfile as sf,numpy as np
O='/home/claude/vo/out/'; J=json.load(open(O+'log.json')) if os.path.exists(O+'log.json') else {}
only=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='all' else None; N=int(sys.argv[2]) if len(sys.argv)>2 else 3
L=lines.load()
if only: L=[x for x in L if x['who'] in only or x['id'] in only]
for rnd in range(N):
    for x in L:
        k=x['id']; R=J.setdefault(k,{}); lim=.12 if len(vt.py(x['text']))>4 else .1
        if any(v['per']<=lim and v['ok'] for v in R.values()): continue
        s=str(101+rnd); 
        if s in R: continue
        t0=time.time(); n=len(vt.py(x['text'])) or 2
        w,sr=vt.say(vt.spoken(f"({x['tone']}){x['text']}"),ref=cast.best(x['who']),seed=int(s),flow_steps=8,n=int(n*3.4+18)); f=f'{O}{k}_{s}.wav'; sf.write(f,w,sr)
        m=vt.meas(w,sr); h=vt.hear(w,sr); p=vt.per(x['text'],h[0]) if n>1 else 0; d=m['off']-m['on']; R[s]=dict(per=round(p,2),dur=round(float(d),2),f0=float(m['f0']),h=h[0],ok=bool(d>.12*n and d<1.1*n+2.2 and m['off']<m['dur']-.02))
        json.dump(J,open(O+'log.json','w'),ensure_ascii=False); print(k,s,R[s],round(time.time()-t0),flush=True)
print('done')
