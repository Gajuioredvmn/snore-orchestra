// 用這一關尾奏的騎兵快板剪一段片頭。保留原來的速度曲線。
// 第 8、12 拍是三拍長按，各自唱三拍，玩家準時放手才有第四拍。
const reels=[
  // 放映起點、終點、原譜起點、每拍原譜拍數
  [0,16,130],[24,40,146],
  [48,56,130],[64,72,138],
  // 預告片的片名只佔八拍，二倍拍速唱完一輪，接上三連音的田園段。
  [79.5,80,145.5],[80,88,130,2]
];
export function cinemaMelody(score,notes){
  const out=score.filter(([b])=>!reels.some(([from,to])=>from<=b&&b<to));
  const triplets=new Set(notes.filter(n=>n.b>85&&n.b<88).map(n=>n.b));
  for(const [from,to,source,speed=1] of reels){
    for(const [b,d,m,v] of score){
      if(b<source||b>=source+(to-from)*speed)continue;
      let start=from+(b-source)/speed;
      // 淺眠這幾個鍵已在三連音上。拉近原本的弱起，不能把下一鍵交給前一鍵唱。
      let duration=d/speed;
      const beat=Math.floor(start),third=beat+.667;
      if(speed===2&&start>=beat+.5&&triplets.has(third)){
        const after=start>=beat+.75,stretch=after?1.332:.668;
        start=(after?third:beat+.5)+(start-(after?beat+.75:beat+.5))*stretch;
        duration*=stretch
      }
      out.push([start,duration,m,v,b])
    }
  }
  // 號角過後的兩個弱起接上尾奏。原有的引子按鍵也能唱出主題。
  const early=notes.some(n=>n.b===129);
  for(const [b,d,m,v] of score)if(b>=145.5&&b<146){
    out.push([b-16-(early&&b===145.5?.5:0),d,m,v,b])
  }
  return out.sort((a,b)=>a[0]-b[0])
}

// 只把兩次操作之間的快音分給前一鍵。單、雙人模式省略的拍點不同。
// 保留原譜位置，讓低音和重音跟著片頭的剪接走。
export function gallop(game,until){
  const finish=game.bm.T(until??game.mel.beats);
  function phrase(n,first){
    const start=game.mt[first],turns=[];
    const stop=Math.min(finish,n.boundary,n.ty==='hold'?n.e:Infinity);
    for(let j=first+1;j<game.mt.length;j++){
      const x=game.mt[j];
      if(x.t>=stop-.001||x.reel==null)break;
      turns.push(x)
    }
    const last=turns.at(-1)||start;
    n.turns=turns.length?turns:null;
    n.line={span:Math.min(stop,last.e)-n.t,linked:false};
    return first+1+turns.length
  }
  for(const n of game.N){
    // 中段橘羊鬆手，各自把原譜長音剩下的半拍唱完。早退、漏放和練習段終點都不代唱。
    if(n.ty==='hold'&&n.d===1&&(n.b===92.333||n.b===107.333)){
      const end=Math.min(finish,n.boundary,game.bm.T(n.b+1.5));
      if(end>n.e+.01){
        const m=n.l%2?69:66;
        n.cadence={ty:'tap',l:n.l,b:n.b+1,t:n.e,e:end,m,T:m,mh:1,v:.46,pair:true,
          md:end-n.e,boundary:end,line:{span:end-n.e,linked:false}}
      }
    }
    if(n.reel==null)continue;
    const next=phrase(n,n.source);
    if(n.ty!=='hold'||n.b!==8&&n.b!==12)continue;
    const q=game.mt[next];
    if(!q||Math.abs(q.t-n.e)>.001||q.t>=Math.min(n.boundary,finish)-.001)continue;
    // 放手也是原有的判定。收音單獨保管，絕不塞進長按緩衝區，
    // 也不能唱到淺眠第 11.5、15.5 拍的下一個按鍵。
    n.cadence={...q,ty:'tap',l:n.l,mh:1,md:q.e-q.t,boundary:n.boundary};
    phrase(n.cadence,next)
  }
}

