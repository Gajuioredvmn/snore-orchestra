import {fill,TOUR,LAST,isTour} from './tour.js';
import {colour} from './expression.js';
// 同一隻羊唱的音共用時間軸。音頭跟譜，尾巴只延續已經按出的音。
const breaths=fill([0,.14,.14,.12,.20,.18,.095,.105,.13],'breath',.12);
const golds=fill([0,190,156,198,354,312,104,208,260],'gold',-1),hushes=fill([0,188,152,180,346,304,101.5,198,252],'hush',-1);

export function groupNotes(g,until){
  const song=g.st.song,notes=g.N,finish=until==null?Infinity:g.bm.T(until);
  const finale=g.bm.T(g.st.end??g.mel.beats);
  const gold=golds[song];
  for(const [i,n] of notes.entries()){
    n.golden=n.b===gold&&!n.voice;
    n.rise=Math.min(1,Math.max(0,1-(finale-n.t)/20));
    n.hush=n.b===hushes[song];
    if(n.T==null)continue;
    if(notes[i-1]?.t===n.t||notes[i+1]?.t===n.t)n.pair=true;
    const next=notes.find((x,k)=>k>i&&x.t>n.t+.002);
    n.boundary=next?.t??finish;
    if(!n.mh||!['tap','fl','ges','co','sw','hold'].includes(n.ty))continue;
    const hold=n.ty==='hold';
    const keyEnd=hold?Math.min(n.boundary,n.e):n.boundary;
    // 長按遇到另一個鍵就維持單音。單獨長按時可以順著原譜轉音。
    if(hold&&keyEnd<n.e-.001){
      // 最後的長音跨過狗狗的伴奏鍵。這裡只把媽媽同一個音延續到放手。
      if(n.golden&&song===4)n.line={span:Math.min(n.md,n.e-n.t),linked:false};
      continue
    }
    if(hold&&n.next>=n.e-.004){
      // 長按獨唱原本只送出單聲道乾聲。讓低音與和聲在手指壓住時回應。
      if(song!==4)n.line={span:Math.min(n.md,keyEnd-n.t),linked:false};
      continue
    }
    const turns=[];
    let prev=n.t,end=n.t+n.md;
    if(n.ty!=='sw'||n.k===3&&[7,8].includes(song))for(const q of g.mt){
      if(q.t<=n.t+.003)continue;
      if(q.t>=keyEnd-.004||turns.length===(hold?7:n.ty==='sw'?4:3))break;
      // 慢板兩個緊連的音也可一起唱。較遠的音前面有休止就換氣。
      if(q.t-n.t>(hold?n.e-n.t:1.065)||((q.t-n.t>.525||q.t-prev>.51)&&q.t-end>.075))break;
      turns.push(q);prev=q.t;end=q.e
    }
    if(hold&&!turns.length)continue;
    if(turns.length)n.turns=turns;
    // 青羊只管自己那一聲低音。既有的白羊長音可以越過低音鍵，但不能再起音。
    const last=turns.at(-1)||n;
    let stop=keyEnd;
    if(!hold&&song===4&&next?.voice&&end>stop&&last.next>stop){
      stop=notes.find(x=>!x.voice&&x.t>=n.boundary)?.t??finish
    }
    const limit=Math.min(stop,last.next);
    const linked=limit-end<=breaths[song]&&limit-end<=(end-prev)*1.1;
    n.line={span:(linked?limit:end)-n.t,linked:linked&&!hold}
  }
}

// 遲按時只縮短這一口的間隔，取樣本身永遠等速。譜面顯示也用同一比例。
export function shortAttack(n,gap){
  // 密拍遲按時保住本音的起音。只縮去裝飾音，不把下一顆預先唱出來。
  const limit=n.turns?.length ? .035 : .116;
  return n.ty!=='hold'&&n.T!=null&&gap<limit&&gap<n.boundary-n.t-.005
}
export function timing(n,gap){
  const step=(n.ty==='hold'?n.e:n.boundary)-n.t,span=n.line?.span||0;
  const window=n.harmony?Math.min(.74,step):span;
  const scale=window>0?Math.min(1,gap/window):1;
  const late=Number.isFinite(step)?Math.max(0,step-gap):0;
  const end=span>step?span-late:span*scale;
  const tail=n.line?.linked?Math.min(.036,end*.20):0;
  return {scale,end,tail}
}

// 晚一點命中時需縮短尾音，預算好的喉音前段仍可原樣使用。每次開演清空。
const timbres=new Map();
export const clearTimbres=()=>timbres.clear();
function tone(song,lane,q,pcm,src,count,rate,focus){
  const prev=timbres.get(q)?.[lane];
  if(prev&&prev.pcm===pcm&&prev.src===src&&prev.rate===rate&&prev.focus===focus&&
     prev.song===song&&prev.b===q.b&&prev.voice.length>=count)return prev.voice;
  const voice=colour(song,lane,q,pcm,src,count,rate,focus);
  if(voice){
    if(!timbres.has(q)){
      if(timbres.size>=32)timbres.delete(timbres.keys().next().value);
      timbres.set(q,[])
    }
    timbres.get(q)[lane]={pcm,src,rate,focus,song,b:q.b,voice}
  }
  return voice
}

// 主音保持原錄音的起音與喉音。連音短暫交疊，跳音在原譜收尾處開始退弱。
export function lead(wave,pcm,rate,offset,clip,at,room,written,v,tail,light=false,song,lane,q,focus,right,fadeIn=0){
  const pos=Math.round(at*rate),src=Math.round((offset+clip[1])*rate);
  const count=Math.min(wave.length-pos,Math.round(Math.min(clip[2],room+tail)*rate));
  // 鼾聲的起音已有 9 毫秒吸氣。讓前一音在相接時仍保有氣流，
  // 只在最後一段做弧形收音，跳音或休止保留原本的換氣。
  const voice=tone(song,lane,q,pcm,src,count,rate,focus);
  const fade=Math.min((tail?tail+.003:.052)*rate,count*.36);
  const start=Math.max(0,Math.min(room,written)*rate);
  const attack=fadeIn*rate;
  const soft=light?.50:.32;
  const slope=soft/Math.max(1,room*rate-start);
  // 像吸氣一樣由小到大。起音留足力氣，按下去馬上聽得到。
  const swell=Math.min(.55*Math.min(room,written),.42)*rate,floor=fadeIn?1:.30;
  for(let k=0;k<count;k++){
    const a=(k<=start?1:1-Math.min(soft,(k-start)*slope))*(k<swell?floor+(1.16-floor)*(k/swell)**1.2:1.16);
    const x=Math.min(1,(count-k)/fade);
    const release=tail?x*(2-x):x*x*(3-2*x);
    const rise=k<attack?Math.sqrt(k/attack):1;
    const x0=(voice?voice[k]:pcm[src+k])*v*a*release*rise;
    wave[pos+k]+=x0;
    if(right)right[pos+k]+=x0
  }
}
