"""預混本身不能發聲，也不能改變拍點、聲部、音量或取樣。"""
from h import B

CHECK="""async song=>{
  const {A,AU,ready,newGame}=__g;
  A.boot();await ready(song);
  const g=newGame(song,false,{man:true}),proto=AudioBufferSourceNode.prototype;
  let scheduled=0,checked=0,hits=0,late=0;
  const start=proto.start;
  proto.start=function(){scheduled++;return start.apply(this,arguments)};
  const check=(x,why)=>{if(!x)throw Error(song+' '+why)};
  const all=g.N.filter(n=>n.T!=null&&n.ty==='tap'&&(n.line||n.voice)&&!n.leadOnly);
  check(all.length,'沒有可測的音符');
  g.run=true;
  try{
    for(const [i,count] of [1,19,20,49,50,79,80,99,100,149,150,201].entries()){
      const n=all[Math.floor(i*all.length/12)];
      g.N=[n];n.s=0;g.t=n.t-.34;g.combo=count-1;
      scheduled=0;
      check(A.preparePart(g),'沒有預混 '+i);
      check(!scheduled,'預混自動播放');
      const sing=(delay,c=count)=>{
        AU.fake=n.t+delay;
        const s=A.tune(n.l,n.T,{turn:n,gap:n.boundary-Math.max(n.t,AU.fake),combo:c,dur:.66});
        if(!s?.s)return;
        const b=s.s.buffer;A.cut(s,.006);return b
      };
      const takes=[sing(0),sing(.028),sing(.081),sing(0,1)];
      check(takes[0]&&takes[0]===sing(0),'未使用預混音符');
      hits++;
      if(takes[1]===takes[0])late++;
      A.stop();
      const cold=[sing(0),sing(.028),sing(.081),sing(0,1)];
      for(let j=0;j<cold.length;j++){
        const a=takes[j],b=cold[j];
        if(!a&&!b)continue;
        check(a&&b&&a.length===b.length&&a.numberOfChannels===b.numberOfChannels,'長度或聲道改變 '+[i,j,n.b,n.ty,a?.length,b?.length,n.pause,n.low?.d]);
        for(let c=0;c<a.numberOfChannels;c++){
          const pcm=b.getChannelData(c);
          check(a.getChannelData(c).every((v,k)=>v===pcm[k]),'聲音差異 '+[i,j,c])
        }
        checked++
      }
    }
  }finally{proto.start=start;A.stop()}
  return {song,checked,hits,late}
}"""
b=B(port=8785)
try:
    for song in range(1,9):print(b.js(CHECK,song))
    assert not [e for e in b.err if e.startswith('PAGE')],b.err
finally:b.end()
