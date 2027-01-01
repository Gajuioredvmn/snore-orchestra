"""逐關比對不同連擊次數下送進 Web Audio 的同一顆音符。"""
from h import B

CHECK = """async n=>{
  const {A,AU,ready,newGame}=__g;
  A.boot();
  await ready(n);
  const finish=[0,160,132,148,304,276,83,171,223][n];
  const test=(ok,msg)=>{if(!ok)throw Error(n+' '+msg)};
  const g=newGame(n,false,{man:true});
  const taps=g.N.filter(q=>q.ty==='tap'&&q.line&&q.T!=null&&!q.pair&&!q.leadOnly&&!q.voice);
  const a=taps.find(q=>q.b<finish&&q.md>.18&&q.boundary-q.t>.18&&!q.turns);
  const end=g.N.findLast(q=>q.b>=finish&&q.line&&!q.voice&&!q.leadOnly&&q.T!=null&&
      (q.ty==='tap'||q.ty==='hold')&&q.line.span>.17&&!q.turns);
  test(a&&end,'缺少主音或尾奏');
  let layered=a;
  const proto=AudioBufferSourceNode.prototype,start=proto.start,clips=[];
  proto.start=function(t,off,len){
    clips.push({buffer:this.buffer,off,len,rate:this.playbackRate.value});
    return start.apply(this,arguments)
  };
  const take=(key,c,solo=null,late=0)=>{
    const hold=key.ty==='hold';
    g.combo=hold?c:c-1;
    AU.fake=key.t+late;
    AU.solo=solo;
    clips.length=0;
    g.sing({...key,s:hold?3:1});
    test(clips.length===1&&clips[0].off===0&&clips[0].rate===1,'一次命中啟動多個音源或變調');
    const b=clips[0].buffer;
    const out=b.getChannelData(0).slice();
    if(b.numberOfChannels===2){
      const right=b.getChannelData(1);
      for(let i=0;i<out.length;i++)out[i]=(out[i]+right[i])*.5
    }
    test(out.every(Number.isFinite),'無效的取樣');
    return out
  };
  const delta=(a,b)=>{
    test(a.length===b.length,'連擊改動時長');
    let diff=0,power=0;
    for(let i=0;i<a.length;i++){diff+=(a[i]-b[i])**2;power+=a[i]**2}
    return Math.sqrt(diff/power)
  };
  try{
    for(const q of taps.filter(q=>q.b<finish&&q.md>.18&&q.boundary-q.t>.18&&!q.turns)){layered=q;if(delta(take(q,1),take(q,100))>.02)break}
    const set=[1,19,20,49,50,79,80,99,100,149,150,201].map(c=>take(layered,c));
    const levels=set.slice(1).map((b,i)=>delta(set[i],b));
    const head=Math.floor(.022*A.TU.b.b.sampleRate);
    test(set.every(b=>b.subarray(0,head).every((x,i)=>x===set[0][i])),'起音受和聲干擾');
    test(levels.every((d,i)=>i%2?d>.012&&d<1:d===0),'連擊分層錯誤 '+levels);
    test(delta(take(layered,1,'leads'),take(layered,150,'leads'))===0,'主音改動');
    test(delta(take(layered,1),take(layered,100))>.05,'手機單聲道聽不見合唱');
    test(delta(take(end,1),take(end,100))===0,'尾奏沒有全員入場');
    // 真正的尾聲必須至少有另一位角色進入。替換主唱以外、同音高的短樣本，
    // 測完立即復原，和弦及節拍資料不動。
    const bank=A.TU.j.s,original=take(end,1);
    const others=Object.keys(bank).filter(k=>+k!==end.l&&(n!==3||+k!==3));
    for(const k of others){
      const clip=bank[k].find(note=>note[0]===end.T);
      const duration=clip[2];
      try{
        clip[2]=0;
        test(delta(original,take(end,1))>.003,'尾奏缺少角色 '+k)
      }finally{clip[2]=duration}
    }
    const late=take(a,100,null,.11);
    test(late.length<=take(a,100).length,'遲按延長了尾音');
    if(n===4){
      const lead=g.N.find(q=>q.leadOnly&&q.line&&q.ty==='tap');
      test(delta(take(lead,1),take(lead,150))===0,'同拍伴奏被自動補唱');
    }
    return {beat:a.b,end:end.b,changes:levels.filter(x=>x>0).map(x=>x.toFixed(3))}
  }finally{proto.start=start;AU.fake=null;AU.solo=null;A.stop()}
}"""

if __name__ == '__main__':
    b = B(port=8441)
    try:
        for song in range(1, 9):
            print(song, b.js(CHECK,song), flush=True)
        assert not [e for e in b.err if e.startswith('PAGE ')], b.err
    finally:
        b.end()
