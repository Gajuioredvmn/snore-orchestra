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
     const g=setup(),q=g.N.find((n,i)=>n.ty==='tap'&&i>0);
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
