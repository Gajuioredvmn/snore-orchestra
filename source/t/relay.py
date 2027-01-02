"""八關新舊譜比較與實際發聲。用正式的音訊時鐘、練習切段和漏拍途徑。"""
from h import B

CHECK = r"""async n=>{
  const {A,G,AU,ready,newGame,newPractice,enter,testing}=__g;
  G.nd=1;A.boot();AU.master.gain.value=0;AU.off=0;AU.vol.scene=0;
  await ready(n);await enter(n);await __g.oldCharts();
  const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
  const before=[null,[154,232,156,189],[158,220,159,197],[129,172,127,160],
    [243,303,227,299],[173,274,262,263],[157,229,197,214],null,[154,213,144,180]];
  const limits=[0,1.01,.97,1.21,.79,1.10,1.16,1.08,1.03];
  const sample=[0,145,105,0,0,195,65.5,97,221][n];
  const count=g=>new Set(g.N.map(q=>q.b)).size;
  const shape=a=>JSON.stringify(a.map(q=>[q.b,q.d,q.ty,q.l,q.T,q.voice]));
  const result=[],events=[],src=AudioBufferSourceNode.prototype,start=src.start;
  const original=JSON.stringify(AU.J['m'+n+'.json']);
  src.start=function(){events.push(this.buffer);return start.apply(this,arguments)};
  try{
    for(const duo of [false,true])for(const hard of [false,true]){
      const i=2*Number(duo)+Number(hard),mode=n+'EHDX'[i];
      const check=(ok,msg)=>{if(!ok)throw Error(mode+' '+msg)};
      const prior=()=>newGame(n,hard,ui,duo,false,0,n===7?7:6);
      const old=prior(),saved=shape(old.N);
      // 碎音另外由 fine.py 檢查，這裡看主譜
      const g=newGame(n,hard,ui,duo,false,0,9);
      check(testing.record(g).layout===11,'wrong replay layout');
      if(n===4)check(saved===shape(g.N),'unrelated chart changed');
      else check((!before[n]||count(old)===before[n][i])&&count(g)>=count(old),'old or new count');
      if(duo)check(g.own.every(o=>o.s===0),'unexpected side swap');
      if(n===3)check(JSON.stringify(g.haz)===JSON.stringify(old.haz),'patrol changed');
      if(n===5){
        if(!i)check(count(g)>=243,'concert hall tap count '+count(g));
        const p=newPractice(5,hard,duo,0,ui);
        check(shape(p.N.filter(q=>!q.fine))===shape(g.N.filter(q=>q.b>=140&&q.b<244)),'practice differs');
      }
      let end=g.N[0].t,gap=0;
      for(const q of g.N){
        gap=Math.max(gap,q.t-end);
        end=Math.max(end,q.e);
        if(!['tap','hold','fl'].includes(q.ty))continue;
        const added=!old.N.some(a=>a.b===q.b&&a.l===q.l&&a.ty===q.ty&&a.T===q.T);
        if(added){
          check(q.T!=null&&!g.lit(q.t,q.l),'silent key or in spotlight '+q.b);
          check(!g.N.some(a=>a.t<q.t&&a.e>q.t+.001),'gesture not finished '+q.b);
          const j=A.TU.j;
          if(q.voice)check(q.m===j.harmony.findLast(h=>h[0]<=q.b)[2]&&j.res[q.T]&&j.res[q.T+12],'bass '+q.b);
          else check(j.s[q.l].some(a=>a[0]===q.T),'no exact pitch '+q.b)
        }
      }
      check(gap<limits[n],'too long between gestures '+gap);
      g.run=true;g.ev=[];A.play(.25,g.N[0].t);
      const holds=g.N.filter(q=>q.ty==='hold'&&(
        n===2&&q.b>=152||n===5&&[196,198,200,202,312].includes(q.b)));
      for(const q of holds){
        AU.fake=q.t;const sound=g.sing(q,1,'l',q.e-q.t);
        check(sound?.part&&Math.abs(sound.part.len-(q.e-q.t))<.002,'hold length '+q.b);
        const buffer=sound.s.buffer,sr=buffer.sampleRate;
        const last=buffer.getChannelData(0).slice(-Math.round(.16*sr),-Math.round(.06*sr));
        check(last.some(x=>Math.abs(x)>.025),'hold goes quiet '+q.b)
      }
      if(sample&&g.N.some(q=>q.b===sample)){
        const missed=g.N.find(q=>q.b===sample);
        for(const q of g.N)if(q!==missed)q.s=1;
        g.notesPlayed=[];events.length=0;
        AU.fake=missed.t;g.update(1/60);
        check(!events.length&&!g.notesPlayed.length,'sang without input');
        AU.fake=g.deadline(missed)+g.queueGrace+.01;g.update(1/60);
        check(missed.s===2&&events.length===1&&events[0]===AU.rogue.b,'missing wild snore '+sample)
      }
      A.stop();AU.fake=null;
      check(shape(prior().N)===saved&&JSON.stringify(AU.J['m'+n+'.json'])===original,'mutated source');
      result.push([mode,count(old),count(g),+gap.toFixed(3)])
    }
    return result
  }finally{src.start=start;AU.fake=null;A.stop()}
}"""

if __name__ == '__main__':
    b = B(w=360,h=780,port=8891)
    try:
        for song in range(1,9):
            print(b.js(CHECK,song),flush=True)
        assert not any(e.startswith('PAGE ') for e in b.err),b.err
    finally:
        b.end()
