# 每一關：鼻子、嘴、頭頂、身體路線、腳在背景座標的位置  geo.py
import sys; sys.path.insert(0,'/home/claude/snore/t'); from h import B
b=B()
for n in [int(x) for x in (sys.argv[1] if len(sys.argv)>1 else '1,2,3,4,5,6,7,8').split(',')]:
    r=b.js('''async n=>{const g=__g;await g.ready(n);const s=await g.enter(n);const d=g.G.def,Q=new g.T.Vector3(),f=v=>{const o=g.plate(v,{});return[+o.x.toFixed(3),+o.y.toFixed(3)]};g.step(1000);return{V:[g.V.s,g.V.cx,g.V.cy].map(x=>+x.toFixed(3)),nose:d.P.map(p=>f(p.nose(Q))),mouth:d.P.map(p=>f(p.mouth(Q))),top:d.P.map(p=>f(p.top(Q))),path:d.P.slice(0,d.lanes.length).map((p,i)=>[0,.5,1].map(u=>{d.path(i,u,Q);return f(Q)})),all:Object.keys(s.by),oth:s.P.filter(p=>!d.P.includes(p)).map(p=>[p.k,...f(p.nose(Q))]),kn:(d.kn||[]).map(k=>k.pv?f(Q.set(...k.pv)):0),foots:d.foots&&[d.foots.x,d.foots.y],rs:d.P.map(p=>+(p.rm*p.h.s/s.ppu||0).toFixed(3))}}''',n)
    print(n,'V',r['V']); 
    for k in('nose','top','path','oth','kn','foots'): print('   ',k,r[k])
b.end()
