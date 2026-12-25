# 局部放大： python3 crop.py 關 秒 zoom x y 輸出 [g0]
import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
n,t,z,x,y=int(sys.argv[1]),float(sys.argv[2]),*[float(q) for q in sys.argv[3:6]]; out=sys.argv[6]; g0=float(sys.argv[7]) if len(sys.argv)>7 else 50
b=B(w=600,h=600,dpr=1)
b.js('''async([n,t,z,x,y,g0])=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(n);await g.enter(n);g.AU.mute=true;const ui=new Proxy({},{get:(o,k)=>o[k]||(()=>{})});const m=g.newGame(n,false,ui);m.run=true;m.g=g0;g.V.safe=[-.6,.6,-1,1];g.camSet({z,x,y});let ts=1000;for(let u=t-1.;u<=t;u+=1/20){g.AU.fake=u;ts+=50;for(const k of m.N)if(k.t<u)k.s=1;g.step(ts)}}''',[n,t,z,x,y,g0]); b.shot(out); print([e for e in b.err if 'stall' not in e and '404' not in e][:4]); b.end()
