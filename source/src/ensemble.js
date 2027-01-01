// 打呼小樂團。每一鍵只有三種聲音，全部壓在同一個拍點上：
//   主唱唱旋律（audio.js）、低音整口呼嚕（和弦換的那一拍）、和聲輕輕墊同一拍。
// 連打越多，和聲的人越多。不在拍子以外的地方另外冒聲音。
const put=(tune,clip,left,right,at,seconds,gain,pan,swell=0)=>{
  if(!clip||seconds<.05)return;
  const {b,o}=tune.b,sr=b.sampleRate,pcm=b.getChannelData(0);
  const pos=Math.round(at*sr),src=Math.round((o+clip[0])*sr);
  const count=Math.min(left.length-pos,Math.round(Math.min(seconds,clip[1])*sr));
  if(count<sr*.03)return;
  const fade=Math.min(.09*sr,count*.3),l=gain*Math.sqrt((1-pan)*.5),r=gain*Math.sqrt((1+pan)*.5);
  const up=count*.62;
  for(let i=0;i<count;i++){
    const x=pcm[src+i]*Math.min(1,(count-i)/fade)*(swell?1-swell+swell*Math.min(1,i/up):1);
    left[pos+i]+=x*l;right[pos+i]+=x*r
  }
};
const chordAt=(j,b)=>j.harmony?.findLast(h=>h[0]<=b+.001);

export function band(tune,n,q,lane,at,span,v,level,left,right){
  if(n.full)level=3; // 最後一句不管連打多少，全員進來
  if(span<.12||n.voice)return;
  const j=tune.j,b=q.reel??q.b,h=chordAt(j,b);
  if(!h||b>=h[0]+h[1])return;
  const beat=Math.abs(b-Math.round(b))<.02;
  // 金色大合奏：每個人同時唱同一個音
  if(n.golden){
    for(const seat of Object.keys(j.s)){
      if(+seat===lane)continue;
      const c=j.s[seat].find(x=>x[0]===q.T);
      if(c)put(tune,[c[1],c[2]],left,right,at+.022,span-.022,n.pair?.29:.40,(+seat%2?.7:-.7),.5)
    }
  }
  if(n.pair&&lane%2||!beat||level<1&&!n.golden)return;
  const tones=h[3].filter(m=>{const d=Math.abs(m-q.T)%12;return d>1&&d<11}).slice(0,level>=3?3:level>=2?2:1);
  tones.forEach((m,i)=>put(tune,j.res[m],left,right,at+.022,Math.min(span-.022,.8),v*(.20+.03*level),[-.75,.75,0][i],.45));
}
// 低音折到大家都唱得出的音域，一口由小到大
band.bass=(tune,left,right,m,at,d,gain)=>{
  while(m>52)m-=12;
  while(m<35)m+=12;
  put(tune,tune.j.low?.[m],left,right,at,d,gain,-.12,.62)
};
band.fine=(tune,left,right,m,d,pan)=>put(tune,tune.j.res[m],left,right,0,d,.74,pan);
band.exhale=(tune,left,right,lane,at,d,gain)=>put(tune,tune.j.air?.[lane],left,right,at,d,gain,lane%2?.4:-.4);

// 排好哪一鍵帶低音：和弦換的時候，由最先按到的那一鍵負責，兩口至少隔 0.85 秒。
export function score(game,j){
  if(!j?.harmony)return;
  const notes=game.N.filter(n=>n.T!=null&&n.ty!=='rub'&&n.ty!=='mash');
  const T=b=>game.bm.T(b),bar=n=>n.reel??n.b;
  const close=(notes.at(-1)?.t??0)-2.6;
  let last=-9,seen=null,prev=null;
  for(const n of notes){
    n.low=null;n.pause=0;n.full=n.t>=close;
    const h=chordAt(j,bar(n));
    if(!h||bar(n)>=h[0]+h[1]||n.t===prev?.t)continue;
    prev=n;
    if(n.voice){last=n.t;seen=h;continue}
    if(h===seen||n.t-last<.85||bar(n)-h[0]>1.01)continue;
    n.low={m:h[2],d:1.2};last=n.t;seen=h
  }
  // 低音唱到下一口低音之前
  const lows=notes.filter(n=>n.low||n.voice);
  lows.forEach((n,i)=>{
    const room=(lows[i+1]?.t??n.t+1.4)-n.t;
    const d=Math.max(.35,Math.min(1.45,room*.92));
    if(n.low)n.low.d=d;else n.breath=d
  });
  // 這一句唱完離下一鍵還有空，就吐一口氣
  for(const n of notes){
    const end=n.t+Math.max(n.line?.span||0,n.md||0,n.ty==='hold'?n.e-n.t:0);
    if(Number.isFinite(n.boundary)&&!n.voice)n.pause=Math.max(0,n.boundary-end)
  }
}
