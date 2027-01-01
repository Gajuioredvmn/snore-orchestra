"""Only actual hits may trigger solos, echoes, imitations and cameos."""
from h import B

CHECK=r"""async n=>{
  const {A,AU,G,MU,ready,enter,newGame}=__g;
  const check=(ok,msg)=>{if(!ok)throw Error(n+' '+msg)};
  G.nd=1;A.boot();AU.off=0;AU.master.gain.value=0;
  G.g=null;await ready(n);await enter(n);await __g.oldCharts();await A.loadVoice(String(n));
  const ui=new Proxy({man:true},{get:(o,k)=>o[k]||(()=>{})});
  const output=[];
  const proto=AudioBufferSourceNode.prototype,start=proto.start;
  let scheduled=0;
  proto.start=function(...args){scheduled++;return start.apply(this,args)};
  try{
    for(const duo of [false,true])for(const hard of [false,true]){
      const g=newGame(n,hard,ui,duo);
      g.run=true;g.ev=[];
      A.play(.25,g.N[0].t);scheduled=0;
      for(const q of g.N)A.answerRoom(g,q,150);
      check(!scheduled,'played before input');
      let echo=0,solo=0,guest=0;
      const press=q=>{
        const last=g.echoCue,prev=g.guest,rec=g.soloCue;
        q.s=1;q.pressedAt=g.t=AU.fake=q.t;
        A.answerRoom(g,q,150,q.l===9?0:q.l);
        const count=scheduled;
        A.answerRoom(g,q,150,q.l===9?0:q.l);
        check(count===scheduled,'double trigger at '+q.b);
        if(last!==g.echoCue)echo++;
        if(prev!==g.guest)guest++;
        if(rec!==g.soloCue)solo++
      };
      for(const q of g.N)if(q.ty!=='rub'&&q.ty!=='mash')press(q);
      check(g.breathCue&&g.breathCue.d>0,'no collective breath');
      check(guest&&echo&&solo,'inactive '+[duo,hard,guest,echo,solo]);
      output.push([guest,echo,solo]);
      A.stop(0);
    }
    const g=newGame(n,false,ui,false);g.run=true;g.ev=[];
    const x=g.N.find(x=>x.ty==='tap'&&x.l!==9&&x.boundary-x.t>.15);
    const y=g.N.find(y=>y.b>x.b&&y.ty==='tap'&&y.l!==9&&y.boundary-y.t>.15);
    A.play(.25,x.t);g.t=AU.fake=x.t;g.loose(x,x.l);
    check(g.imprint?.sample&&!g.mimicCue,'miss did not save just the rogue snore');
    const h=scheduled;A.answerRoom(g,y,150);
    check(h===scheduled&&!g.mimicCue,'imitation before next hit');
    y.s=1;g.t=AU.fake=y.t;A.answerRoom(g,y,150);
    check(g.mimicCue&&g.mimicCue.l!==x.l&&!g.imprint,'no answering neighbour');
    return output
  }finally{A.stop(0);proto.start=start}
}"""

if __name__=='__main__':
    b=B(port=8866)
    try:
        for n in range(1,9):
            print(n,b.js(CHECK,n),flush=True)
        assert not [e for e in b.err if e.startswith('PAGE ')],b.err
    finally:
        b.end()
