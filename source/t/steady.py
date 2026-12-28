"""Check the motion added by wrong taps, missed notes, and recovery across all charts."""
from h import B

RUN = """async n=>{
 const e=__g, ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
 e.G.nd=1; e.G.g=null; e.A.boot(); e.AU.mute=true; e.AU.fake=-2;
 await e.ready(n); await e.enter(n); e.camSet({o:1}); e.step(1000);
 // Keep breathing at a fixed phase, independent of scenic movement and chart timing.
 e.G.def=null;
 let time=1000,max=0;
 const check=(ok,msg)=>{if(!ok)throw Error('stage '+n+': '+msg)};
 for(const hard of [false,true])for(const duo of [false,true]){
   const g=e.newGame(n,hard,ui,duo);
   g.run=g.watch=true; g.update=()=>{};g.t=0;g.bt=6;
   const people=g.st.P.slice(0,g.lanes.length), q=new e.T.Vector3();
   for(const p of people){p.reset();p.yaw=p.o.yaw||0;p.nd=0}
   const frame=()=>{g.t+=1/60;e.step(time+=1000/60)};
   frame();
   const rest=people.map(p=>p.nose(q).clone());
   const advance=count=>{
     for(let j=0;j<count;j++){
       frame();
       people.forEach((p,i)=>{
         const d=p.nose(q).distanceTo(rest[i]);
         max=Math.max(max,d);
         check(d<1e-7&&Math.abs(p.yaw-(p.o.yaw||0))<1e-7&&p.kv===0&&p.yv===0,
            p.k+' moved '+d+' at '+g.t);
       });
       check(!g.kick,'camera shake');
     }
   };
   for(const [i,p] of people.entries()){
     g.wrong(i,{t0:g.t});advance(4);
     check(p.h.u.bA.value.y>.3,'no frown');
     check(!g.ovation.neighbour,'neighbour reacted to a wrong tap');
     advance(18);
     check(p.h.u.bA.value.y===0,'frown stuck');
   }
   check(g.cW===people.length&&g.unruly===0,'wrong tap judgement');
   if(n===3){g.catch(0);advance(22);check(g.caught===1,'patrol')}
   check(!document.querySelector('#prank')&&!g.st.pegs&&!e.AT.m.peg,'face prop');
   for(let i=0;i<4;i++){
     g.lose({i,ty:'sw'},i%people.length,1);advance(10);
     check(!g.ovation.neighbour,'face prop on consecutive misses');
   }
   check(g.unruly===4&&g.cM===4&&!g.dead,'missed snore count');
   for(let j=0;j<3;j++){
     g.cP++;advance(6);
     check(!g.ovation.neighbour&&!document.querySelector('#prank'),'overlap at recovery');
   }
   check(people.every(p=>p.h.u.mA.value.z>0),'no relaxed expression');
   advance(48);check(people.every(p=>p.h.u.mA.value.z===0),'smile stuck');
   advance(84);check(!document.querySelector('#prank'),'overlay stuck');
   const a=people[0];a.hold=1;a.hp=.7;advance(16);
   check(a.h.u.gA.value.y===0&&a.h.u.mA.value.y>.07,'squeezed long note');
   g.wrong(0,{t0:g.t});check(a.hold===1,'released long note');a.hold=0;
   const h=g.N.find(q=>q.ty==='hold');
   if(h){
     const draw=t=>{
       e.SP.im.length=0;g.holdFx(g.lanes[h.l],h,.5,t);
       const keys=e.SP.im.map(f=>f.k);e.SP.im.length=0;return keys;
     };
     check(draw(h.t).includes('ring')&&!draw(h.t).includes('let')&&draw(h.e-.04).includes('let'),'release cue');
   }
   g.run=false;
 }
 return max
}"""

if __name__ == '__main__':
    b = B(port=8767)
    try:
        for n in range(1,9):
            print(n, 'max extra nose displacement across 4 charts', b.js(RUN,n))
        assert not [s for s in b.err if s.startswith('PAGE ')], b.err
    finally:
        b.end()
