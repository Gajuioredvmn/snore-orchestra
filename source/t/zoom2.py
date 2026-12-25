import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B(w=420,h=700,dpr=1.5)
b.js('''async()=>{const g=__g;document.querySelector('#load').classList.add('off');await g.ready(1);const s=await g.enter(1);g.camSet({z:3.1,y:.30,x:0});window.__ts=1000}''')
def go(js,f):
    b.js('''(js)=>{const g=__g,s=g.G.st;eval(js);for(let i=0;i<40;i++){window.__ts+=40;g.step(window.__ts)}}''',js); b.pg.screenshot(path=f,clip=dict(x=0,y=100,width=420,height=500))
go("",'/tmp/z0.png')
go("s.P.forEach((p,i)=>{p.hold=1;p.hp=[.3,.7,1][i]})",'/tmp/z1.png')
go("s.P.forEach((p,i)=>{p.hold=0;p.wake=1;p.wT=[0,.6,1][i]})",'/tmp/z2.png')
b.end()
