import sys,time; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B(); t0=time.time()
print(b.js('''async()=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(1);const s=await g.enter(1);g.AU.mute=true;g.AU.fake=0;const ui={dim(a,b){g.G.dT=a},zz(){},off(){},combo(){},fail(){},done(){},};const m=g.newGame(1,false,ui);m.run=true;document.querySelector('#hud').classList.add('on');return[m.N.length,m.auto.length,s.P.length,m.end]}'''),round(time.time()-t0,1))
import os
for i,(tt,extra) in enumerate(((3.0,''),(3.72,''),(6.3,''))):
    b.js('''([tt,i])=>{const g=__g;let t=Math.max(0,tt-1.2);window.__ts=window.__ts||1000;for(;t<=tt;t+=1/30){g.AU.fake=t;window.__ts+=33.3;const m=g.G.g;for(const n of m.N)if(!n.s&&n.t<=t+.01&&n.t<tt-.02){m.ptr.clear();const P=m.st.P[n.l];if(n.ty==='tap'){n.s=1;m.gain(n,'P',0);m.boom(n,'P')}}g.step(window.__ts)}}''',[tt,i]); b.shot(f'/tmp/g{i}.png')
print(b.err[:8]); b.end()
