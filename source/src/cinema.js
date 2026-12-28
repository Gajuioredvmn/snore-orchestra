import {inflection,mixer} from './answers.js';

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

// 片頭和追逐段都用同一套現場鼾聲。高八度取樣只留清楚的鼻腔共鳴，
// 下方留著玩家點到的人的喉音。小喇叭播不出低頻時仍有一條完整的旋律。
export function chase(au,bank,j,n,lane,clock,level){
  const {scale,end:length}=clock;
  if(length<.012)return null;
  const rate=bank.b.sampleRate,data=bank.b.getChannelData(0);
  const buffer=au.ctx.createBuffer(2,Math.ceil(length*rate),rate);
  const left=buffer.getChannelData(0),right=buffer.getChannelData(1);
  const seat=n.soloist??lane,solo=n.soloist!=null;
  const group=n.ty==='co'?.55:n.pair?.82:solo?.84:1;
  const choir=n.b>=171?Math.max(4,level):n.b>=79.5&&n.b<88?Math.min(2,level):level;
  const sample=(s,m)=>j.s[s].find(x=>x[0]===m)?.slice(1)??j.res[m];
  const cues=[n,...(n.turns||[])];
  function sing(clip,pitch,at,d,v,side,clear=false){
    if(!clip||d<.009)return;
    const pos=Math.round(at*rate),off=Math.round((bank.o+clip[0])*rate);
    // 以整數週期對齊五個切片，減少快速連音時會遮掉旋律的拍頻。
    const period=rate/(440*2**((pitch-69)/12));
    const stride=clear?Math.max(1,Math.round(.008*rate/period))*period:0;
    const count=Math.min(left.length-pos,Math.round(d*rate),Math.floor(clip[1]*rate-4*stride)-1);
    const a=Math.round(stride),b=Math.round(stride*2),c=Math.round(stride*3),e=Math.round(stride*4);
    const attack=rate*.004,decay=rate*.07,fade=Math.min(count*.38,rate*.029);
    const gl=group*v*(1-side),gr=group*v*(1+side);
    for(let k=0;k<count;k++){
      const i=off+k;
      const y=clear?.36*data[i]+.16*(data[i+a]+data[i+b]+data[i+c]+data[i+e]):data[i];
      const val=y*Math.min(1,k/attack,(count-k)/fade)*(.81+.34*Math.max(0,1-k/decay));
      left[pos+k]+=gl*val;right[pos+k]+=gr*val
    }
  }
  for(const [i,q] of cues.entries()){
    const b=q.reel,at=(q.t-n.t)*scale;
    const space=(cues[i+1]?(cues[i+1].t-n.t)*scale:length)-at;
    const written=(i?q.e-q.t:n.md)*scale;
    const step=Math.min(space,written),short=step<.139;
    const d=step*(step>.30?.99:short?.86:.81);
    const strong=b%1===0,accent=strong?1:short?.69:.89;
    const rush=q.b>=178,second=q.b>=24&&q.b<72||q.b>=146;
    const chaseScene=q.b>=48&&q.b<72;
    // 第一次是領唱，追逐換成低聲問句，最後由四人齊唱。
    if(au.solo!=='parts'){
      sing(sample(seat,q.T),q.T,at,d,accent*(solo?.99:chaseScene?.87:.75),-.09);
      const top=q.T+12;
      sing(sample(solo?seat:3,top),top,at,d,accent*(rush?.80:chaseScene?.52:second?.65:.74),.09,true)
    }
    if(solo||au.solo==='leads')continue;
    // 電影院裡的實際角色，一人打出低鼾、一人用鼻音接第二下。
    // 起音跟著按中的那一拍，咬字只佔本音前半段。
    if(strong&&d>.085){
      const who=chaseScene?'mi':b%4===2?'lei':b%2?'mi':'yu';
      const call=inflection(au,who,q.T,who==='lei',second&&b%2===0);
      const mix=mixer(rate,at,d,group*(au.focus?1:.52),left,right);
      mix(call,who==='lei'?.49:.37,.013,Math.min(.156,d*.84),b%2?-.42:.42);
      if((b-130)%4===0)sing(j.air[seat],q.T,at+.007,Math.min(.09,d*.6),rush?.41:.29,-.18)
    }
    const chord=j.harmony.findLast(h=>h[0]<=b);
    if(!chord)continue;
    const [,,root,notes]=chord;
    if(strong){
      // 馬蹄先重後輕，低聲只回應重拍，給兩個短鼾留出空間。
      const bass=b%2?root+12:root;
      sing(j.res[bass],bass,at,Math.min(.18,d),second?.55:.38,-.22);
      if(second)sing(sample(0,q.T-12),q.T-12,at+.008,d-.008,rush?.58:.42,.19)
    }
    // 每層在起音後才答唱，讓短鼾勾出馬蹄節奏。沒有跨拍的定時器。
    if(choir>=1&&d>.075){
      const back=(m,delay,gain,pan,seat)=>sing(sample(seat,m),m,at+delay,
        Math.min(.122,d-delay),gain*(au.focus?1:.68),pan);
      back(root+12,.024,.26,-.35,0);
      if(choir>=2)back(notes[1]+12,.030,.22,.40,2);
      if(choir>=3)back(q.T-12,.048,.29,-.1,1);
      if(choir>=4)back(q.T,.028,.23,.29,(seat+1)%4);
      if(choir>=5)back(q.T+12,.042,.28,-.24,(seat+2)%4)
    }
  }
  return {buffer,length,pan:.36}
}
