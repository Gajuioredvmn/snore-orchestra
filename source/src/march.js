import {distance} from './expression.js';
// 老家客廳。把按鍵所屬的一小節鼾聲混成一口，所有時間均相對這次命中。
// 同拍有青羊時，另一隻羊只唱主旋律。青羊漏拍絕不代奏。
import {shade} from './answers.js';
import {timing,lead} from './phrases.js';

export function arrange(notes,bm,bank){
  for(let i=0;i<notes.length;i++){
    const n=notes[i],b=n.b;
    const h=bank?.harmony?.findLast(x=>x[0]<=b+.001);
    if(!h||b>=h[0]+h[1])continue;
    n.harmony=h;
    n.step=bm.T(b+1)-n.t;
    if(n.voice){
      n.tones=n.voice==='bass'?[h[2]]:h[3];
      n.T=n.tones.at(-1);
      n.md=n.voice==='bass'?.27:.20;
      n.next=n.boundary;
    }else{
      const other=notes[i-1]?.t===n.t?notes[i-1]:notes[i+1];
      if(other?.t===n.t&&other.voice)n.leadOnly=true
    }
  }
}

// 依拍點挑選原譜和弦與低音。重奏時由不同家人的喉音輪流答句。
function replies(n,lane,limit){
  const [beat,,root,c]=n.harmony,b=n.b,events=[];
  const bass=n.voice==='bass',chord=n.voice==='chord';
  const low=bass?lane:0,upper=chord?lane:1;
  const note=(pos,l,m,v,len=.58)=>{
    const t=pos*n.step;
    if(t<limit-.042)events.push({t,l,m,v,d:Math.min(.39,len*n.step)})
  };
  const boom=(pos,pitch,amount,len=.76)=>{
    note(pos,low,pitch,amount,len);
    // 手機喇叭上用同個人的高八度補出低音的輪廓。
    if(pitch===root)note(pos,low,pitch+12,amount*.38,len*.83)
  };
  const pah=(pos,gain,spread=0,len=.66)=>{
    c.forEach((m,i)=>note(pos+spread*i,chord?lane:[upper,2,3][i],m,gain*[.74,.84,.9][i],len))
  };
  const weak=b!==beat;
  const turn=b>=48&&b<80,hop=b>=160&&b<192,back=b>=272&&b<304;
  const big=b>=304,soft=b>=192&&b<256;
  if(chord){
    pah(0,.72,turn?.02:.006,.84);
    if(turn||big)note(1,upper,c.at(-1),.69,.45);
    return events
  }
  if(b>=352){
    boom(0,root,.88,1.25);pah(0,.52,0,1.12);
    return events
  }
  if(weak){
    pah(0,back?.62:.42,.012);
    return events
  }
  const weight=bass?.94:soft?.47:big?.80:.67;
  if(back){
    // 反拍，第一口短，第二口在拍子之間搶先回答。
    boom(0,root,weight,.46);
    pah(.5,.60,.015,.35);
    note(1.50,3,c[1],.86,.38)
  }else if(turn){
    boom(0,root,weight,.57);
    // 三人把和弦拆開接唱，下一小節反向。
    for(let i=0;i<3;i++)note([.5,1,1.5][i],[2,1,3][i],c[b%4?2-i:i],[.51,.58,.70][i],.46)
  }else if(hop){
    // 低聲部以八度跳進，交給狗狗一個短促的收音。
    boom(0,root,weight,.72);
    boom(1,root+12,.82,.53);
    note(1.5,3,c[2],.47,.37)
  }else if(big){
    boom(0,root,weight,.92);
    note(.5,2,c[2],.48,.41);
    pah(1,.53,.006,.67);
    if(b%4===2)note(1.5,3,c[0],.53,.38)
  }else{
    boom(0,root,weight,soft?1.20:.94);
    if(b>=16&&b<256)pah(1,soft?.29:.42,.015,soft?.92:.70)
  }
  return events
}

// 單獨的白羊才讓家人分開站。開場報數、新聞和寶寶哭聲留在原來的空間。
function seats(n,answer){
  const b=n.b;
  if(!answer.length||n.ty!=='tap'||n.voice||n.pair||n.leadOnly||
     b<16||b>=352||(b>=40&&b<48)||(b>=54&&b<56)||(b>=204&&b<206))return false;
  // 只在爸爸已有的八度重音內疊一聲。取當拍和弦的內聲，避開主音與低音的同音及小二度。
  const [beat,,root,chord]=n.harmony;
  if(b===beat){
    const bass=answer.find(a=>a.m===root+12&&a.l===0);
    const clear=(a,b)=>Math.abs(a-b)%12;
    const pitch=chord.find(m=>[root,n.T].every(p=>clear(m,p)>1&&clear(m,p)<11));
    if(bass&&pitch!=null){
      const soft=b>=192&&b<256;
      const gain=soft?.22:b>=304?.49:b%4===0?.41:.30;
      answer.push({...bass,l:b%4===0?1:2,m:pitch,v:gain})
    }
  }
  return true
}

export function marchBuffer(ctx,bank,j,n,lane,gap,solo,au,tune,combo=0){
  const rate=bank.b.sampleRate,pcm=bank.b.getChannelData(0);
  const answer=n.soloist!=null&&!n.voice||n.leadOnly||n.hush&&!n.voice||solo==='leads'?[]:replies(n,lane,Math.min(.74,n.boundary-n.t));
  const stereo=seats(n,answer);
  // 連打越多，家人越多個加進來，輕輕墊在同一拍。最後一句全家都在
  const crowd=n.b>=345?5:[20,50,80,100,150].filter(x=>combo>=x).length;
  if(crowd&&answer.length&&!n.voice){
    const c=n.harmony[3],most=Math.max(...answer.map(a=>a.t+a.d));
    for(let i=0;i<Math.min(3,crowd);i++)answer.push({t:.022,l:[2,3,1][i],m:c[i%c.length],v:.11+.035*crowd,d:Math.min(.5,most-.022)})
  }
  const depth=n.voice?1:distance(4,n.b);
  const voices=n.voice||solo==='parts'?[]:[n,...(n.turns||[])];
  const {scale,end,tail}=timing(n,gap);
  // 低音與和弦仍受下一鍵限制，主旋律能把跨過低音鍵的長音唱完。
  const parts=Math.min(.74,n.boundary-n.t,Math.max(0,...answer.map(a=>a.t+a.d)))*scale;
  const length=Math.max(voices.length?end+tail:0,parts);
  if(length<.012)return null;
  const buffer=ctx.createBuffer(stereo?2:1,Math.ceil(length*rate),rate),out=buffer.getChannelData(0);
  function layer(at,clip,d,v,release,limit=length,wave=out){
    if(!clip||d<=0)return;
    const pos=Math.round(at*rate*scale),start=Math.round((bank.o+clip[0])*rate);
    const count=Math.min(Math.ceil(limit*rate)-pos,Math.round(Math.min(clip[1],d*scale)*rate));
    const tail=Math.min(release*rate,count*.27);
    for(let j=0;j<count;j++)wave[pos+j]+=pcm[start+j]*v*Math.min(1,(count-j)/tail)
  }
  for(const [i,q] of voices.entries()){
    const off=q.t-n.t,next=voices[i+1];
    const d=next?next.t-q.t:end/scale-off;
    const clip=j.s[n.soloist??lane]?.find(x=>x[0]===q.T)??j.s[lane].find(x=>x[0]===q.T);
    // 反拍和跳進保留原來的重音，只把後半口氣放輕，讓下一音接上去。
    const hop=n.b>=160&&n.b<192,back=n.b>=272&&n.b<304;
    const emphasis=back?(q.b%2===1?1.14:.79):hop?.87:1;
    const v=(i?.91:1)*(.73+.27*q.v/n.v)*emphasis;
    const written=(i?q.e-q.t:n.md)*(back?.76:hop?.91:1);
    const release=next?Math.min(.014,d*scale*.2):tail;
    if(clip)lead(out,pcm,rate,bank.o,clip,off*scale,d*scale,written*scale,v,release,hop||back,4,lane,q,au?.focus);
    if(n.soloist!=null)continue;
  }
  // 主旋律仍由按下的角色唱。只把同一口內的和聲依家人的位置分到左右。
  const right=stereo&&buffer.getChannelData(1);
  if(stereo)for(let i=0;i<out.length;i++)right[i]=out[i]*=Math.SQRT1_2;
  for(const a of answer){
    a.v*=depth;
    const clip=j.family[a.l][a.m];
    if(!stereo){layer(a.t,clip,a.d,a.v,.036,parts);continue}
    const side=[-.30,-.62,.54,.82][a.l];
    layer(a.t,clip,a.d,a.v*Math.sqrt((1-side)*.5),.036,parts);
    layer(a.t,clip,a.d,a.v*Math.sqrt((1+side)*.5),.036,parts,right)
  }
  // 最後一聲，全家同一個音
  if(n.b>=345&&!n.voice&&voices.length&&solo!=='leads'){
    for(const seat of Object.keys(j.s)){
      if(+seat===lane)continue;
      const c=j.s[seat].find(x=>x[0]===n.T);
      if(!c)continue;
      for(const wave of stereo?[out,right]:[out])layer(.022,[c[1],c[2]],Math.min(length-.022,end/scale),.26,.05,length,wave)
    }
  }
  if(au&&solo!=='leads'&&!n.leadOnly&&parts>.08 && answer.length){
    // 新增的聲線歸這顆羊，沿用它的原始時長與結束邊界。
    const span=Math.min(parts,n.voice?parts:n.md*scale),gain=depth*(n.pair?.72:1);
    shade(au,tune,n,lane,0,span,gain,out,right);
  }
  return {buffer,length}
}
