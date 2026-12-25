import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B(w=420,h=700,dpr=1)
b.js('''async(o)=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(3);await g.enter(3);g.AU.mute=true;const d=g.DEF[3];const tk=d.tick;d.tick=()=>{};const y=d.yan;y.wo=new g.T.Vector3(0,.1,o.z);d.bust.u.M.value.makeTranslation(0,.1,o.z);y.wake=1;y.wT=.8;y.mood=1;g.G.lt=[1,1,0];g.camSet({z:1.9,y:-.66});let ts=1000;for(let i=0;i<40;i++){ts+=40;g.step(ts)}}''',dict(z=.0)); b.shot('/tmp/yan0.png')
b.js('''()=>{const g=__g,d=g.DEF[3];for(const i of[0,1,2,3,4,5,6,7,8,9,10])0;d.yan.h.mesh.material.side=2;let ts=5000;for(let i=0;i<4;i++){ts+=40;g.step(ts)}}'''); b.shot('/tmp/yan1.png'); b.end()
from PIL import Image
a=[Image.open(f'/tmp/yan{i}.png').convert('RGB') for i in(0,1)]; im=Image.new('RGB',(840,700)); [im.paste(q,(i*420,0)) for i,q in enumerate(a)]; im.save('/tmp/yan.png')
