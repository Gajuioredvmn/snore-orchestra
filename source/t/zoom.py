import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B(w=500,h=500,dpr=1.6)
b.js('''async()=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(1);const s=await g.enter(1);g.V.safe=[-.44,.44,.0,.7];g.resize();window.__ts=1000}''')
import json
def go(js,f):
    b.js('''(js)=>{const g=__g,s=g.G.st;eval(js);for(let i=0;i<40;i++){window.__ts+=40;g.step(window.__ts)}}''',js); b.shot(f)
go("",'/tmp/z0.png')
go("s.P.forEach((p,i)=>{p.hold=1;p.hp=[.3,.7,1][i]})",'/tmp/z1.png')
go("s.P.forEach((p,i)=>{p.hold=0;p.wake=1;p.wT=[0,.6,1][i]})",'/tmp/z2.png')
print([e for e in b.err if 'stall' not in e][:5]); b.end()
