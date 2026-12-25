import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B()
b.js('''async()=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(1);const s=await g.enter(1);g.AU.mute=true;g.AU.fake=0;const ui={dim(a,b){g.G.dT=a},zz(){},off(){},combo(){},fail(){window.__f=1},done(){},};const m=g.newGame(1,false,ui);m.run=true}''')
print(b.js('''()=>{const g=__g,m=g.G.g;let o=[];let ts=1000;for(let t=1.6;t<6.4;t+=1/30){g.AU.fake=t;ts+=33.3;for(const n of m.N)if(!n.s&&n.t<=t+.01&&n.ty==='tap'){n.s=1;m.gain(n,'P',0);m.boom(n,'P')}g.step(ts);const P=m.st.P[0];if(o.length<14&&(t*10|0)%4==0)o.push([t.toFixed(2),m.g,m.got,P.kx,P.yaw,P.bl,P.inh,g.L.wN.value,g.L.glow.value[0].w,g.G.dr].map(x=>typeof x==='number'?+x.toFixed(3):x).join(' '))}return o.join('\\n')}'''))
print(b.err[-3:]); b.end()
