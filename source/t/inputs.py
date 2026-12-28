"""Exercise the canvas and keyboard listeners between rendered frames."""
from h import B


RUN = """async stage=>{
 const e=__g, cv=document.querySelector('#c'), v=e.V;
 const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
 e.G.nd=1;e.G.g=null;e.A.boot();e.AU.mute=true;e.AU.fake=-2;e.AU.off=0;
 await e.ready(stage);await e.enter(stage);e.camSet({o:1});e.step(1000);e.step(1020);
 const check=(ok,msg)=>{if(!ok)throw Error('stage '+stage+': '+msg)};
 const key=(k,state)=>window.dispatchEvent(new KeyboardEvent('key'+state,{
   key:k,code:k.length===1?'Key'+k.toUpperCase():k,cancelable:true
 }));
 const tap=k=>{key(k,'down');key(k,'up')};
 const set=t=>{e.AU.fake=t};
 const game=(hard,duo=false)=>{
   const g=e.newGame(stage,hard,ui,duo);
   g.run=true;e.testing.record(g);
   return g
 };
 // Isolate a passage without auto-playing the approach to it.
 const seek=(g,n)=>{
   for(const q of g.N)if(q.t<n.t)q.s=1;
   g.eh=g.ev.length;set(n.t);g.update(1/60);
 };
 const touch=(g,l,state,id=17)=>{
   const q=new e.T.Vector3();g.st.path(l,.75,q);
   const p=e.plate(q,{}),r=cv.getBoundingClientRect();
   cv.dispatchEvent(new PointerEvent('pointer'+state,{
     pointerId:id,pointerType:'touch',bubbles:true,cancelable:true,
     clientX:r.left+((p.x-v.X)*v.S/v.a*.5+.5)*v.w,
     clientY:r.top+(.5-(p.y-v.Y)*v.S*.5)*v.h
   }))
 };
 function slide(hard,mode){
   const g=game(hard),a=g.SW[0].a;
   seek(g,a[0]);
   for(const [i,q] of a.entries()){
     // A move and release inside a single frame must not erase the crossing.
     set(q.t-(i===3?.055:0));
     if(mode==='keys')tap('dfjk'[q.l]);
     else if(i<3||mode==='full')touch(g,q.l,i?'move':'down');
     if(i===3&&mode!=='keys')touch(g,a[mode==='full'?3:2].l,'up');
     g.update(1/60);
   }
   set(a[3].t);g.update(1/60);
   set(a[3].t+.21);g.update(1/60);
   const states=a.map(q=>q.s).join('');
   check(states===(mode==='skip'?'1112':'1111')&&g.cW===0,
     'slide '+mode+' states '+states+' wrong '+g.cW);
 }
 function hold(hard,keyboard){
   const g=game(hard),n=g.N.find(x=>x.ty==='hold');
   seek(g,n);
   const input=(state,id)=>keyboard?key((g.lanes.length===3?'fjk':'dfjk')[n.l],state):touch(g,n.l,state,id);
   input('down',17);check(n.s===3,'hold start');
   set(n.t+.05);g.update(1/60);
   e.G.paused=true;
   try{input('up',17)}finally{e.G.paused=false}
   check(n.s===3&&!g.cM&&!g.unruly,'release while paused');
   set(n.t+.09);g.update(1/60);input('down',29);
   set(n.e);input('up',29); // Judge this release before processing unrelated notes on other lanes.
   check(n.s===1&&!g.cM&&!g.cW&&!g.unruly&&g.cP===2,'resume and release');
 }
 function conduct(hard){
   const g=game(hard,true),first=g.N.find(q=>q.ty==='tap'&&q.l===0);
   seek(g,first);
   for(const k of 'was')tap(k);
   check(!g.taps,'W A S are only active during conducting');
   tap('d');
   check(first.s===1&&!g.cW,'D should tap the first lane outside conducting');
   for(let index=0;index<4;index++){
     const z=game(hard,true),target=z.other.filter(q=>q.ty==='ges')[index];
     seek(z,target);
     const pair=['wsad'[target.k],'Arrow'+['Up','Down','Left','Right'][target.k]];
     const side=index%2;
     tap(pair[side]);
     check(!target.s&&target.c[side^z.now(target.t).s]&&!target.c[(1-side)^z.now(target.t).s],
       'wrong hand for '+pair[side]);
     tap(pair[1-side]);z.update(1/60);
     check(target.s===1&&z.cP===1&&!z.cW,'both hands '+pair.join(' + '));
   }
 }
 for(const hard of [false,true]){
   if(stage!==3){hold(hard,true);hold(hard,false)}
   if([2,5,7,8].includes(stage))for(const mode of ['full','skip','keys'])slide(hard,mode);
   if(stage===5)conduct(hard);
 }
 return true
}"""


if __name__ == '__main__':
    browser = B(port=8543)
    try:
        for stage in [1, 2, 4, 5, 6, 7, 8]:
            assert browser.js(RUN, stage)
            print(stage, 'input checks passed', flush=True)
        assert not [s for s in browser.err if s.startswith('PAGE ')], browser.err
    finally:
        browser.end()
