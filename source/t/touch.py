"""Exercise every chart's touch targets and the timing of real missed-hit reports."""
from h import B

RUN = r"""async stage=>{
 const e=__g,V=e.V,cv=document.querySelector('#c');
 e.G.nd=1;e.G.g=null;e.A.boot();e.AU.mute=true;e.AU.fake=-2;e.AU.off=0;
 await e.ready(stage);await e.enter(stage);e.camSet({o:1});e.step(1000);e.step(1020);
 const screen=p=>[(.5+(p.x-V.X)*V.S/V.a*.5)*V.w,(.5-(p.y-V.Y)*V.S*.5)*V.h];
 const check=(v,msg)=>{if(!v)throw Error(stage+' '+msg)};
 const game=(hard=false,duo=false,man=true)=>{
   const ui=new Proxy({man},{get:(o,k)=>k in o?o[k]:(()=>{})});
   e.AU.off=0;
   const g=e.newGame(stage,hard,ui,duo);
   g.run=true;g.ev=[];e.testing.record(g);
   return g
 };
 const draw=(g,t)=>{e.AU.fake=t;g.update(1/60)};
 const isolate=(g,n)=>{for(const q of g.N)if(q.t<n.t)q.s=1};
 const at=(g,q)=>screen(g.ball(g.st.P[q.l],{},1));
 const send=(kind,x,y,id=55)=>{
   const r=cv.getBoundingClientRect();
   cv.dispatchEvent(new PointerEvent('pointer'+kind,{pointerId:id,pointerType:'touch',
      clientX:r.left+x,clientY:r.top+y,bubbles:true,cancelable:true}));
 };
 const tap=(x,y)=>{send('down',x,y);send('up',x,y)};
 let total=0;
 for(const hard of [false,true])for(const duo of [false,true]){
   const g=game(hard,duo);
   for(const q of g.N){
     if(!['tap','fl','hold'].includes(q.ty))continue;
     for(const lead of [0,.08,g.hitWindow-.01]){
       const t=g.t=e.AU.fake=q.t-lead,w=1-lead/g.AP;
       const z=.058*(g.st.shs||1)*(q.ty==='hold'?1.2:1)*(.86+.14*w);
       const [x,y]=screen(g.spot(q.l,w,z,{},q));
       check(g.laneAt(x,y,t)===q.l,'sheep '+q.b+' '+q.l);
       check(g.laneAt(...at(g,q),t)===q.l,'ring '+q.b+' '+q.l);
       total+=2
     }
   }
   // Late delivery may not count as a late touch. A genuinely late tap must not score.
   for(const timely of [true,false]){
     const nGame=game(hard,duo),q=nGame.N[0],deadline=q.t+nGame.hitWindow;
     draw(nGame,deadline+.03);
     check(!q.s&&!nGame.cM,'judged before event arrived');
     nGame.judgeTime=deadline+(timely?-.04:.01);
     nGame.down(10,...at(nGame,q));nGame.up(10);nGame.judgeTime=null;
     draw(nGame,deadline+nGame.queueGrace+.001);
     check(q.s===(timely?1:2)&&!nGame.cW,'deadline '+q.b+' '+q.s)
   }
 }
 for(const [beat,hard,delay] of ({1:[[182,false,-.085]],2:[[148,false,.12]],5:[[211,true,.11]],
   7:[[167,false,.12],[39.5,true,.11]],8:[[82,false,.12],[90,false,.12]]}[stage]||[])){
   const g=game(hard),q=g.N.find(n=>n.b===beat&&n.ty==='tap'),t=q.t+delay;
   for(const n of g.N)if(n.t<t-g.hitWindow)n.s=1;
   draw(g,t);tap(...at(g,q));
   check(q.s===1&&g.cG+g.cP===1&&!g.cW&&!g.other.some(a=>a.c0),'transition '+beat)
 }
 for(const [beat,l,early,edge,hard] of ({4:[[116,1,.08,-.85]],7:[[18,2,0,.85]],8:[[22,3,.15,0],[18,1,0,0,true]]}[stage]||[])){
   const g=game(hard),n=g.N.find(a=>a.b===beat&&a.l===l);
   isolate(g,n);draw(g,n.t-early);
   const [x,y]=screen(n.shown);
   send('down',x+edge*n.shown.z*V.S*V.h*.5,y);
   check(g.ptr.get(55)?.l===l&&n.s===(n.ty==='hold'?3:1)&&!g.cW,'edge '+beat);
   if(n.ty==='hold')draw(g,n.e);
   send('up',x,y);
   check(n.s===1,'release '+beat)
 }
 if(stage===4){
   const g=game(false,false,false);
   g.N[0].s=1;
   for(const [i,n] of g.N.slice(1,8).entries()){
     draw(g,n.t+(i<5?.1:-.11));tap(...at(g,n));
     check(n.s===1&&!g.cW&&e.AU.off===0,'chord calibration '+n.b);
   }
   draw(g,g.N[7].t+.26);
   check(e.AU.off>0&&e.AU.off<=.0041,'calibration in gap')
 }
 return total
}"""

if __name__ == '__main__':
    browser=B(w=360,h=780,port=8376)
    try:
        for n in range(1,9):
            print(n,browser.js(RUN,n),'touch positions OK',flush=True)
        assert not [m for m in browser.err if m.startswith('PAGE')],browser.err
    finally:
        browser.end()
