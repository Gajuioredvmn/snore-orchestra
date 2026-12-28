"""Check the real Web Audio sources for room percussion, speech and late attacks."""
from h import B

RUN = r"""async song=>{
  const {AU,A,MU,G,ready,enter,newGame}=__g;
  const check=(ok,msg)=>{if(!ok)throw Error(song+' '+msg)};
  G.nd=1;A.boot();AU.off=0;
  await ready(song);await enter(song);await A.loadVoice(String(song));
  const beat=[0,49,48,12,140,156,84,62,70][song];
  const want=['','time','where','count','loud','tuba','done','did','which'][song];
  const bank=AU['v_'+song].b;
  const logs=[],proto=AudioBufferSourceNode.prototype,start=proto.start;
  proto.start=function(t,o,d){
    logs.push({b:this.buffer,t,o,d,rate:this.playbackRate.value});
    return start.apply(this,arguments)
  };
  const words=()=>logs.filter(e=>e.b===bank);
  const foley=()=>logs.filter(e=>e.b===AU.S.b||e.b===MU.objects?.b||e.b===MU.noise?.b);
  const take=()=>{
    const g=newGame(song,false,{man:true});
    g.ev=[];g.run=true;
    const q=g.N.find(q=>q.b===beat&&q.ty==='tap')||g.N.find(q=>q.b===beat);
    check(q,'missing sample beat');
    A.play(.25,q.t);logs.length=0;
    g.t=AU.fake=q.t;
    return [g,q]
  };
  try{
    const [g,q]=take();
    A.preparePart(g);A.answerRoom(g,q,100);
    check(!logs.length,'played without a hit');
    q.s=1;g.part(q,q.l,1);
    const [v]=words();
    check(g.aside?.key===want&&words().length===1&&v.rate===1&&v.d>.1&&
          v.d<1.5&&Math.abs(v.t-A.at(q.t))<1e-5,'word, timing or playback rate');
    const scene=g.N.filter(n=>n.ty==='tap'&&n.b>beat&&n.b<beat+56);
    for(const n of scene){
      n.s=1;A.answerRoom(g,n,100);
      if(foley().length)break
    }
    check(foley().length>0&&foley().every(x=>x.d>0&&x.d<=(x.b===MU.objects?.b ? .72 : .25)&&x.rate===1),
        'missing or stretched prop');
    const count=logs.length;A.answerRoom(g,q,100);
    check(logs.length===count,'two fingers triggered the same word twice');
    if(song===3){
      const active=MU.aside;
      const line=A.voice('yan_q3',{inPlay:true});
      check(line?.s&&active.s.cut&&!MU.aside,'sergeant interrupted');
      const [next,r]=take();
      A.voice('yan_q3',{inPlay:true});r.s=1;next.part(r,r.l,1);
      check(words().length===1&&!next.aside,'spoke over sergeant')
    }
    for(const mode of ['scene','vo','miss']){
      const [m,r]=take();
      if(mode==='miss'){
        r.s=2;A.answerRoom(m,r,100);m.loose(r,r.l);
        check(logs.length===1&&logs[0].b===AU.rogue.b,'miss triggered a word or note')
      }else{
        AU.vol[mode]=0;r.s=1;
        const z=m.part(r,r.l,1);
        check(z&&!m.aside&&!words().length&&(mode!=='scene'||!foley().length),'volume '+mode);
        AU.vol[mode]=1
      }
    }
    if(song===8){
      const [concert]=take();
      const guestBeats=[198,206.5,210.5,212,232,240,243,246,252,256];
      for(const b of guestBeats){
        const q=concert.N.find(x=>x.b===b);
        check(q,'missing guest beat '+b);
        concert.t=AU.fake=q.t;logs.length=0;
        A.answerRoom(concert,q,100);
        check(!logs.length,'guest without a hit '+b);
        q.s=1;A.answerRoom(concert,q,100);A.answerRoom(concert,q,100);
        const spoken=logs.filter(x=>x.b===MU.guests.b);
        check(spoken.length===1&&spoken[0].rate===1&&q.spoken===concert.aside?.key,'guest '+b)
      }
      const [m]=take(),{b,j}=A.TU,rate=b.b.sampleRate;
      for(const beat of [.5,1,1.5,8.5,9,9.5]){
        const n=m.N.find(q=>q.b===beat);
        m.t=AU.fake=n.t+.145;n.s=1;
        const z=m.sing(n)?.part;
        check(z&&z.rate===1&&z.len>=.105&&z.len<=.15,'late attack '+beat);
        const pcm=b.b.getChannelData(0),out=z.bank.b.getChannelData(0);
        const offset=Math.round((b.o+j.s[n.l].find(x=>x[0]===n.T)[1])*rate);
        let xy=0,xx=0,yy=0;
        for(let i=0;i<Math.floor(rate*.007);i++){
          const x=pcm[offset+i],y=out[i];xy+=x*y;xx+=x*x;yy+=y*y
        }
        check(xy/Math.sqrt(xx*yy)>.99,'lost pitch '+beat)
      }
    }
    return want
  }finally{
    proto.start=start;AU.vol.vo=AU.vol.scene=1;AU.fake=null;A.stop()
  }
}"""

if __name__=='__main__':
    b=B(w=360,h=780,port=8757)
    try:
        for n in range(1,9):
            print(n,b.js(RUN,n),flush=True)
        assert not [err for err in b.err if err.startswith('PAGE ')],b.err
    finally:
        b.end()
