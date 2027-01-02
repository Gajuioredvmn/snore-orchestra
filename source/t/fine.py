"""淺眠碎音：不撞燈、不搶按住的手、不連打同一床、每顆都有聲音，越後面越密。python3 t/fine.py"""
from h import B
RUN=r"""async n=>{const e=__g;e.A.boot();e.AU.mute=true;await e.ready(n);await e.enter(n);const out=[],ui=new Proxy({},{get:()=>()=>{}});
 for(const duo of [false,true])for(const hand of duo?[0]:[0,1]){const g=e.newGame(n,true,ui,duo,false,hand),f=g.N.filter(q=>q.fine),bad=[];
  const again=e.newGame(n,true,ui,duo,false,hand);if(JSON.stringify(again.N.map(q=>[q.b,q.l,q.m]))!==JSON.stringify(g.N.map(q=>[q.b,q.l,q.m])))bad.push('每次不一樣');
  for(const q of f){if(!e.A.TU.j.res[q.T])bad.push('沒聲音 '+q.b);if(g.lit(q.t,q.l))bad.push('照到燈 '+q.b);
   for(const a of g.N){if(a===q)continue;if(a.l===q.l&&Math.abs(a.t-q.t)<.23)bad.push('同床連打 '+q.b);if(a.ty==='hold'&&a.t<=q.t&&a.e+.1>q.t&&(a.l===q.l||hand))bad.push('按住中 '+q.b);if(['rub','mash','ges'].includes(a.ty)&&a.t-.1<q.t&&a.e+.1>q.t)bad.push('手勢中 '+q.b)}}
  const E=g.N.at(-1).t,c=(a,z)=>g.N.filter(q=>q.t>=a*E&&q.t<z*E).length/(E*(z-a));
  out.push([duo?'雙人':hand?'單手':'單人',f.length,'前三成每秒',+c(0,.3).toFixed(1),'後三成',+c(.7,1).toFixed(1),[...new Set(bad)].slice(0,4)]);
  if(e.newGame(n,false,ui,duo).N.some(q=>q.fine))bad.push('熟睡也有碎音')}
 return out}"""
if __name__=='__main__':
    b=B(port=8927); ok=True
    import sys
    for n in (1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80):
        if sys.argv[1:] and str(n) not in sys.argv[1:]: continue
        r=b.js(RUN,n); print(n,r,flush=True); ok&=all(not x[-1] and (x[0]=='單手' or x[1]>40) for x in r)
    b.end(); assert ok; print('碎音全部通過')
