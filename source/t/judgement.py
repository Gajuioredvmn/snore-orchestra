"""Check tap errors, retries, interruptions and event replay in every chart/mode."""
from h import B
from touch import RUN as TOUCH

RUN = TOUCH.split(' let total=0;')[0].replace(
    'e.testing.record(g);', 'g.tape=e.testing.record(g);'
) + r"""
 const totals={};
 for(const hard of [false,true])for(const duo of [false,true]){
   const mode='EHDX'[Number(hard)+Number(duo)*2];
   const setup=(replay=false)=>{
     const g=replay?e.newGame(stage,hard,{man:true,done(){},combo(){}},duo):game(hard,duo);
     g.run=true;g.ev=[];g.haz=[];
     return g
   };
   const only=(g,...notes)=>{for(const q of g.N)if(!notes.includes(q))q.s=1};
   const hit=(g,q,time)=>{draw(g,time);tap(...at(g,q))};
   const played=g=>[g.cP,g.cG,g.cM,g.cW,g.combo,g.got,g.feedback,g.D?.map(p=>[p.P,p.G,p.M,p.W,p.got])];
   const verify=(g,name)=>check(g.feedback.wrong===g.cW&&g.score<=1000,mode+' '+name+' '+JSON.stringify(played(g)));
   const verifyReplay=(g,ns)=>{
     const w=setup(true);only(w,...ns.map(n=>w.N[n.i]));
     e.testing.playback(w,g.tape);draw(w,g.t+.1);
     check(JSON.stringify(played(g))===JSON.stringify(played(w)),mode+' replay '+JSON.stringify([played(g),played(w)]));
   };
   for(const test of ['early','late','lateAfter','skipped','retry','wrong','double','queued']){
     const g=setup(),q=g.N.find((n,i)=>n.ty==='tap'&&!n.fine&&i>0);
     only(g,q);
     const end=q.t+g.hitWindow+g.queueGrace+.003;
     if(test==='wrong'){
       hit(g,{l:(q.l+1)%g.lanes.length},q.t);
       check(g.feedback.wrong===1&&!q.s,mode+' wrong character');
     }else if(test==='queued'){
       draw(g,q.t+g.hitWindow+.03);
       g.judgeTime=q.t+g.hitWindow-.01;tap(...at(g,q));g.judgeTime=null;
       check(q.s===1&&g.cG===1&&g.combo===1&&!g.cW,mode+' queue');
     }else if(test==='double'){
       hit(g,q,q.t);hit(g,q,q.t+.06);
       check(q.s===1&&g.combo===1&&g.cP===1&&!g.cW&&g.got===1,mode+' double');
     }else if(test==='lateAfter'){
       draw(g,end);hit(g,q,end+.004);hit(g,q,end+.009);
     }else if(test!=='skipped'){
       const t=q.t+(test==='late'?1:-1)*(g.hitWindow+.010);
       hit(g,q,t);hit(g,q,t+.005);
       check(!q.s&&!g.cW&&!g.got,mode+' '+test+' awarded or punished early');
       if(test==='retry')hit(g,q,q.t);
     }
     if(test!=='lateAfter')draw(g,end);
     const missed=!['queued','double','retry'].includes(test);
     verify(g,test);
     check(g.cM===+missed&&q.s===(missed?2:1)&&g.feedback.early===+(test==='early')&&
       g.feedback.late===+test.startsWith('late')&&g.cW===+(test==='wrong'),mode+' '+test+' '+JSON.stringify(played(g)));
     if(['double','early','lateAfter'].includes(test))verifyReplay(g,[q]);
   }
   if(stage!==3)for(const resume of [true,false]){
     const g=setup(),n=g.last||g.N.find(n=>n.ty==='hold');
     only(g,n);
     draw(g,n.t);send('down',...at(g,n),16);
     draw(g,n.t+.05);send('cancel',...at(g,n),16);
     check(n.detached&&n.s===3&&g.cP===1&&g.got===1&&!g.cM&&!g.cW,mode+' detached');
     if(resume){
       draw(g,n.t+.08);send('down',...at(g,n),17);
       check(n.p===17&&!n.detached&&g.cP===1,mode+' re-grab');
       draw(g,n.e);send('up',...at(g,n),17);
     }
     draw(g,n.e+.25);
     check(n.s===(resume?1:2)&&g.got===(resume?2:1)&&g.cM===+!resume&&!g.cG&&!g.cW,mode+' hold '+resume+' '+JSON.stringify(played(g)));
     verifyReplay(g,[n]);
   }
   if(duo){
     const g=setup(),n=g.other.find(n=>n.ty==='co');only(g,n);
     draw(g,n.t);tap(V.w*.25,V.h*.6);tap(V.w*.75,V.h*.6);
     draw(g,n.t+.04);tap(V.w*.25,V.h*.6);
     check(g.combo===1&&n.s===1&&!g.cW&&g.D.every(d=>d.P===1&&!d.W),mode+' co');
   }
   if(stage===4){
     // A thumb on the seam can land just across the geometric midpoint.
     const g=setup(),n=g.lanes[0].a.find(q=>q.ty==='tap');
     only(g,n);draw(g,n.t);
     const center=l=>g.st.P[l].h.pt(0,0,0,new e.T.Vector3()).project(e.cam);
     const edge=center(0).lerp(center(1),.55);
     tap((1+edge.x)*V.w*.5,(1-edge.y)*V.h*.5);
     check(n.s===1&&!g.cW,mode+' border chose idle neighbor');
   }
   // Lifting a finger accidentally is distinct from a system interruption.
   if(stage!==3)for(const retry of ['early','queued','late','none']){
     const g=setup(),n=g.last||g.N.find(a=>a.ty==='hold'&&a.e-a.t>.4);
     const flashes=[];g.ui.flash=(...a)=>flashes.push(a);
     only(g,n);
     draw(g,n.t);send('down',...at(g,n),16);
     const lifted=n.t+.035,back=['early','queued'].includes(retry);
     draw(g,lifted);send('up',...at(g,n),16);
     check(n.s===3&&!g.ptr.size&&!g.cM&&g.got===1,mode+' accidental lift');
     if(retry!=='none'){
       draw(g,lifted+(retry==='queued'?.135:retry==='late'?.101:.075));
       if(retry==='queued')g.judgeTime=lifted+.099;
       send('down',...at(g,n),17);g.judgeTime=null;
       if(back){
         check(n.p===17&&!n.detached&&!g.cW&&g.got===1&&flashes.length===1,mode+' finger swap');
         draw(g,n.e);send('up',...at(g,n),17)
       }
     }
     draw(g,n.e+.25);
     check(n.s===(back?1:2)&&!g.cW&&g.got===(back?2:1)&&g.cM===+!back&&
         g.unruly===+!back&&flashes.length===g.cP,mode+' lift '+retry);
     verifyReplay(g,[n]);
     if(retry==='early'){
       const w=setup(true);only(w,w.N[n.i]);
       e.testing.playback(w,{...g.tape,layout:3});draw(w,g.t+.1);
       check(w.N[n.i].s===2,mode+' old replay changed');
     }
   }
   // Late in a hold, changing fingers must not retrigger or lose the tail.
   if(stage!==3)for(const overlap of [true,false]){
     const g=setup(),n=g.last||g.N.find(a=>a.ty==='hold'&&a.e-a.t>.4);
     only(g,n);draw(g,n.t);send('down',...at(g,n),16);
     const lifted=n.t+(n.e-n.t)*.68;
     if(overlap){draw(g,lifted-.03);send('down',...at(g,n),17)}
     draw(g,lifted);send('up',...at(g,n),16);
     if(overlap)check(n.p===17&&n.s===3&&g.got===1,mode+' overlap');
     else{draw(g,lifted+.08);send('down',...at(g,n),17)}
     draw(g,n.e);send('up',...at(g,n),17);draw(g,n.e+.25);
     check(n.s===1&&!g.cW&&!g.cM&&g.combo===2&&g.got<=2&&g.got>=1.62,mode+' hold transfer');
     verifyReplay(g,[n])
   }
   for(const kind of duo?['co','tap']:['tap'])for(const delay of [.045,.055]){
     const g=setup(),a=kind==='co'?g.other.find(n=>n.ty==='co'):
       g.N.find((n,i)=>n.ty==='tap'&&n.t===g.N[i+1]?.t&&!g.N[i+1].fine);
     if(!a)continue;
     const b=kind==='co'?a:g.N[a.i+1],end=a.t+g.hitWindow;
     only(g,a,b);
     const both=delay<.05;
     draw(g,end-.02);
     send('down',...(kind==='co'?[V.w*.25,V.h*.6]:at(g,a)),31);
     draw(g,end+.08); // render before a queued touch, beyond the ordinary deadline
     g.judgeTime=end+delay;
     send('down',...(kind==='co'?[V.w*.75,V.h*.6]:at(g,b)),32);g.judgeTime=null;
     draw(g,end+.14);
     check(!g.cW&&!g.cP&&g.unruly===+!both,mode+' '+kind+' second finger '+delay);
     if(kind==='co')check(g.D.reduce((k,x)=>k+x.M,0)===+!both&&g.cG===1,mode+' co partial');
     else check(a.s===1&&b.s===(both?1:2)&&g.cG===(both?2:1),mode+' chord');
     verifyReplay(g,[a,b])
   }
   const g=setup(),pair=g.lanes.flatMap(l=>l.a.slice(1).map((n,i)=>[l.a[i],n]))
     .filter(([a,b])=>a.ty==='tap'&&b.ty==='tap'&&b.t>a.t)
     .sort(([a,b],[c,d])=>(b.t-a.t)-(d.t-c.t))[0];
   if(pair){
     only(g,...pair);
     const [a,b]=pair,start=Math.min(a.t+g.hitWindow-.005,b.t-g.W.p-.09);
     hit(g,a,start);hit(g,a,start+.06);
     check(a.s===1&&!b.s&&!g.cW&&g.combo===1,mode+' second note consumed');
     hit(g,b,b.t);check(b.s===1&&g.combo===2&&!g.cW,mode+' valid second tap lost');
   }
   const m=setup(),corn=m.other.find(n=>n.ty==='mash');
   if(corn){
     only(m,corn);
     for(let i=0;i<5;i++){draw(m,corn.t+i*.04);tap(V.w/2,V.h*.65)}
     check(corn.c0===5,mode+' mash lost taps');
   }
   totals[mode]=true
 }

 // Exercise real Web Audio scheduling with a frozen test clock. A re-grab must
 // use the same buffer at the elapsed position and keep the original end time.
 const {AU,A}=e,proto=AudioBufferSourceNode.prototype,start=proto.start,events=[];
 await A.pause(true);
 AU.mute=false;
 try{
   const g=game(),n=g.N.find(q=>q.ty==='hold'&&q.mh&&q.e-q.t>.4)||g.N.find(q=>q.ty==='tap');
   for(const q of g.N)if(q!==n)q.s=1;
   A.play(.3,n.t);
   proto.start=function(t,off,len){
     if(this.buffer!==AU.S.b&&this.buffer!==A.MU.noise?.b&&this.buffer!==A.MU.objects?.b&&this.buffer!==A.MU.guests?.b&&this.buffer!==AU['v_'+stage]?.b)events.push([this,t,off,len]);
     return start.apply(this,arguments)
   };
   draw(g,n.t-.125);
   check(!events.length,'pitched source started before a press');
   send('down',...at(g,n),18);
   const [src,onset,offset,length]=events[0];
   check(Math.abs(onset-A.at(n.t))<1e-6,'early note is off beat');
   if(n.ty==='hold'){
     draw(g,n.t+.04);send('up',...at(g,n),18);
     check(n.snd.cut&&events.length===1,'hold did not stop');
     // Move the frozen audio clock past the attack, with the next finger arriving 80 ms later.
     Object.defineProperty(AU.ctx,'currentTime',{configurable:true,value:onset+.12});
     draw(g,n.t+.12);send('down',...at(g,n),19);
     const [src2,at2,off2,len2]=events[1],rate=src.playbackRate.value;
     check(events.length===2&&src.buffer===src2.buffer&&Math.abs(at2-onset-.12)<1e-6&&
       Math.abs(off2-offset-.12*rate)<1e-6&&Math.abs(len2+off2-length-offset)<1e-6,
       're-grab restarted or stretched the note');
     draw(g,n.e);send('up',...at(g,n),19)
   }else send('up',...at(g,n),18)
 }finally{
   delete AU.ctx.currentTime;
   proto.start=start;A.stop();AU.mute=true;
   await A.pause(false)
 }
 return totals
}"""

if __name__ == '__main__':
    browser = B(w=360,h=780,port=8443)
    try:
        for stage in range(1,9):
            print(stage,browser.js(RUN,stage),flush=True)
        assert not [m for m in browser.err if m.startswith('PAGE ')],browser.err
    finally:
        browser.end()
