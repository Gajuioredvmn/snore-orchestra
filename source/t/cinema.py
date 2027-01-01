"""電影院四張譜的快板、中段接唱、長按尾音、漏按、逐拍字幕及舊回放。"""
from h import B

CHECK = r"""async ()=>{
  const {A,AU,G,ready,enter,newGame,newPractice}=__g;
  G.nd=1;A.boot();AU.off=0;AU.master.gain.value=0;
  await ready(7);await enter(7);await __g.oldCharts();await A.loadVoice('7');
  const source=AU.J['m7.json'].mel;
  const expected=source.filter(([b])=>b>=130&&b<146).map(([b,,m])=>[b-130,m]);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const labels=new Map([[16,'salty'],[18,'sweet'],[20,'both'],[44,'whoLeft'],
    [44.5,'whoRight'],[45,'stole'],[46,'my'],[46.5,'corn'],[50,'suspect'],[52,'whoDid'],
    [54,'awake'],[80,'reelLeft'],[81.5,'reelRight'],[84,'trailer'],[146,'whoLeft'],[152,'corn'],[158,'thatGuy'],[168,'salty'],[170,'sweet'],
    [172,'both'],[176,'refill'],[194,'bonus'],[208,'carry']]);
  const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})}),stats=[];
  const proto=AudioBufferSourceNode.prototype,start=proto.start;
  const sounds=[];
  proto.start=function(t,o,d){sounds.push({bank:this.buffer,t,o,d,rate:this.playbackRate.value});return start.apply(this,arguments)};
  try{
    for(const duo of [false,true])for(const hard of [false,true]){
      const old=newGame(7,hard,ui,duo,false,0,6);
      const middle=g=>g.N.filter(q=>q.b>=72&&q.b<114);
      const count=g=>new Set(middle(g).map(q=>q.b)).size;
      const index=2*Number(duo)+Number(hard);
      check(count(old)===[34,46,33,42][index],'changed old replay');
      check(!(duo&&hard)||old.own.length===3,'old swap missing');
      const practice=newPractice(7,hard,duo,1,ui);
      const g=newGame(7,hard,ui,duo);
      const mid=middle(g);
      const shape=a=>JSON.stringify(a.map(q=>[q.b,q.ty,q.l,q.d,q.T]));
      check(practice.firstBeat===72&&practice.end===g.bm.T(114)&&shape(practice.N)===shape(mid),'different practice');
      check(count(g)>=[65,78,61,75][index],'empty middle');
      if(duo)check(g.own.length===1,'swap interrupts trailer');
      for(const [i,q] of mid.entries()){
        const prev=mid[i-1],gap=q.t-prev?.t;
        check(q.T!=null&&q.i===g.N.indexOf(q),'unpitched player key '+q.b);
        check(!gap||gap>.23,'not enough time to tap '+q.b);
        check(q.boundary-Math.max(q.t,q.e)<.85,'missing response '+q.b);
        if(q.ty==='hold')check(q.cadence?.t===q.e&&q.boundary-q.e>.37,'no time to release');
        if(prev&&gap===0)check(q.ty==='hold'&&q.l!==prev.l,'unexpected chord '+q.b)
      }
      for(const [b,,m] of source.filter(([b])=>b>=88&&b<114)){
        const found=mid.some(q=>[q,...(q.turns||[])].some(note=>note.b===b&&note.T===m));
        check(found,'lost melody '+b)
      }
      g.run=true;g.ev=[];
      const open=[],seen=new Set();
      A.play(.25,0);
      for(const q of g.N){
        if(q.b>=16||seen.has(q.b))continue;
        seen.add(q.b);
        for(const n of [q,q.cadence].filter(Boolean)){
          const part=[n,...(n.turns||[])];
          check(n.line.span>0&&n.t+n.line.span<=n.boundary+.0001,'crossed next key '+n.b);
          for(const note of part){
            check(note.t>=n.t&&note.t<n.boundary,'unexpected note ownership');
            open.push([note.b,note.T])
          }
        }
      }
      check(JSON.stringify(open)===JSON.stringify(expected),'opening '+[duo,hard,open]);
      const trailer=g.N.filter(n=>n.b>=80&&n.b<88);
      const played=trailer.flatMap(n=>[n,...(n.turns||[])]).map(n=>n.T);
      check(JSON.stringify(played)===JSON.stringify(expected.map(x=>x[1])),'trailer melody');
      for(const q of g.N.filter(n=>n.reel!=null)){
        const previous=q.ty==='hold'?q.e:q.boundary;
        check(q.line.span>0&&q.line.span+q.t<=previous+.0001,'overrun '+q.b);
        const z=A.tune(q.l===9?0:q.l,q.T,{turn:q,gap:previous-q.t,combo:150});
        check(z?.part&&z.part.len<=Math.max(previous-q.t,(q.boundary??0)-q.t,q.low?.d||0)+.0001,'missing sound '+q.b+' '+[z&&Object.keys(z),z?.part?.len,previous-q.t,q.low?.d,q.pause]);
        const pcm=z.s.buffer.getChannelData(0);
        check(pcm.every(Number.isFinite)&&pcm.some(x=>Math.abs(x)>.01),'bad samples '+q.b);
        A.cut(z,.001)
      }
      for(const q of g.N.filter(n=>n.cadence)){
        check(q.t+q.line.span<=q.e&&q.cadence.t===q.e,'pre-sang release');
        const lane=g.lanes[q.l];q.s=3;lane.hold=q;
        AU.fake=g.t=q.e;sounds.length=0;
        g.release(lane,q,q.e);
        check(sounds.some(r=>r.bank===__g.MU.objects.b)===(q.reel!=null),'bucket should only sound in the opening');
        check(sounds.some(r=>r.bank.numberOfChannels===2&&Math.abs(r.d-q.cadence.line.span)<.0001),'no release note');
        sounds.length=0;q.auto=1;g.burst(q.l,q,'G');
        check(!sounds.length,'held without a release')
      }
      for(const [beat,key] of labels){
        const q=g.N.find(n=>n.b===beat);
        check(q,'no key '+beat);
        AU.fake=g.t=q.t;sounds.length=0;
        q.s=2;A.answerRoom(g,q,120);
        check(!sounds.length,'miss sang '+beat);
        q.s=1;A.answerRoom(g,q,120);A.answerRoom(g,q,120);
        const bank=beat>=80&&beat<=84?__g.MU.encounters.b:AU.v_7.b;
        const takes=sounds.filter(r=>r.bank===bank);
        check(takes.length===1&&takes[0].rate===1,'voice count/speed '+beat);
        const a=g.aside;
        check(a?.key===key&&a.caption.text[a.caption.i]===a.text,'wrong caption '+beat)
      }
      A.stop();
      const part=newPractice(7,hard,duo,2,ui,[8,11]);
      check(part.N.every(q=>!q.cadence),'practice sang past the ending');
      stats.push({duo,hard,notes:open.length,words:labels.size,from:count(old),to:count(g),gap:Math.max(...mid.map(q=>q.boundary-Math.max(q.t,q.e)))})
    }
    return stats
  }finally{proto.start=start;A.stop();AU.fake=null}
}"""

if __name__ == '__main__':
    b = B(w=360, h=780, port=8837)
    try:
        print(b.js(CHECK))
        assert not [e for e in b.err if e.startswith('PAGE ')], b.err
    finally:
        b.end()
