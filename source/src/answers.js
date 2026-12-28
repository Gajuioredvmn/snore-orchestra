// 每一組角色的喉音都來自遊戲的鼾聲圖鑑。所有應答都在本次操作的緩衝區裡合成，
// 只用當下的主音、低音或和弦，從不排程下一鍵。低音、鼻哨、吸氣依序輪流出現。
const cast = [
  null,
  ['fan', 'xia', 'zhen'],
  ['lai', 'ke', 'cai', 'du'],
  ['fang', 'yan', 'hu', 'meng'],
  ['ba', 'jie', 'ma', 'dog', 'cai', 'baby'],
  ['meng', 'ke', 'ba', 'xia', 'dog', 'ma', 'hu'],
  ['bao', 'tong', 'jing', 'lun'],
  ['yu', 'lei', 'mi'],
  ['gan', 'liu', 'mian', 'fan', 'cai', 'meng', 'jie', 'tong', 'mi'],
];
export const finish = [0, 160, 132, 148, 304, 276, 83, 171, 223];

export async function responseBank(song, load) {
  const roles = cast[song] ?? [];
  await Promise.all(roles.map((k) => load([k]).catch(() => {})));
}

// 在角色的響亮音域取同名音，原始片段相隔兩個半音，偏差至多一個半音。
// 延遲、換氣和尾端的起伏都只動音量，旋律取樣本身維持等速。
export function inflection(au, key, target, high, burst = false) {
  const bank = au['i_' + key],
    list = au.I?.[key]?.s;
  if (!list?.length || !bank || !Number.isFinite(target)) return null;
  const low = list[0][0],
    top = list.at(-1)[0];
  while (target > top) target -= 12;
  while (target < low) target += 12;
  if (high && target + 12 <= top && target < 70) target += 12;
  // 爆發鼾的採樣音距很寬。只在有同音或相差一個半音的取樣時才換用。
  const hit = burst && au.I[key].b?.find(([m]) => Math.abs(m - target) <= 1);
  const [pitch, pos, len] = hit || list.reduce((a, b) => (Math.abs(a[0] - target) < Math.abs(b[0] - target) ? a : b));
  if (Math.abs(pitch - target) > 1) return null;
  return { bank, pos, len, speed: 2 ** ((target - pitch) / 12) };
}

export function mixer(sr, begin, span, strength, left, right) {
  return (source, amount, delay, seconds, pan) => {
    if (!source || delay >= span - 0.032) return;
    const { bank, pos, len, speed } = source;
    const pcm = bank.b.getChannelData(0),
      src = (bank.o + pos) * sr,
      dst = Math.round((begin + delay) * sr);
    const count = Math.min(
      left.length - dst,
      Math.floor((pcm.length - src - 1) / speed),
      Math.floor(sr * Math.min(seconds, span - delay, len / speed)),
    );
    const rise = Math.min(sr * 0.012, count * 0.2),
      fade = Math.min(sr * 0.046, count * 0.38);
    const a = amount * strength,
      l = right ? a * Math.sqrt(0.5 * (1 - pan)) : a,
      r = a * Math.sqrt(0.5 * (1 + pan));
    for (let i = 0; i < count; i++) {
      const f = src + i * speed,
        k = Math.floor(f);
      const x = (pcm[k] + (pcm[k + 1] - pcm[k]) * (f - k)) * Math.min(1, i / rise, (count - i) / fade);
      left[dst + i] += x * l;
      if (right) right[dst + i] += x * r;
    }
  };
}

// 在點中之後才把角色的鼻哨、喉音或急促吸氣混入這一口。
// 兩手一起按時，讓出另一手的聲部。原音先進來，個人音色再冒出來。
export function shade(au, tune, q, lane, begin, span, strength, left, right) {
  const { n, b: base, j } = tune;
  const b = q.b,
    line = j.harmony?.findLast((x) => x[0] <= b + 0.001);
  if (!line || b >= line[0] + line[1] || span < 0.083) return;
  const [start, , root, chord] = line;
  const [deep, whistle] = cast[n];
  const sr = base.b.sampleRate,
    last = b >= finish[n],
    down = Math.abs(b - start) < 0.001;
  const side = lane % 2 ? 1 : -1,
    phase = Math.floor(b * 2) % 8;
  const high = (g, t = 0.05, d = 0.22, pitch = q.T) =>
    mix(inflection(au, whistle, pitch, true), g, t, d, side * 0.76);
  const low = (g, t = 0.03, d = 0.27, pitch = root) =>
    mix(inflection(au, deep, pitch, false), g, t, d, -side * 0.46);
  const breath = (g, t, d, idx = lane) => {
    const clip = j.air?.[idx];
    if (clip) mix({ bank: base, pos: clip[0], len: clip[1], speed: 1 }, g, t, d, side * 0.69);
  };
  const mix = mixer(sr, begin, span, strength, left, right);

  // 各關有一小段只讓一位出來炫技。音符不改，換氣、顫音、遠近依個性輪流。
  const solo=spotlight(n,b);
  if(solo&&Number.isFinite(q.T)){
    const [role,high,pan,style]=solo,voice=inflection(au,role,q.T,high,style===1);
    if(voice){
      const short=style===1,delay=.034;
      mix(voice,short?.95:.81,delay,short?.128:.37,pan);
      if(span>.235&&style!==2)mix(voice,.66,Math.min(.235,span*.53),.235,-pan*.72);
      if(span>.33&&style===2){
        breath(.68,.21,.096);
        mix(inflection(au,deep,q.T,false),.91,.285,.40,-pan)
      }
    }
  }
  // 看台合唱只疊這一拍已經唱出的同音。先左後右，不替下一拍起音。
  if(n>=5&&b>=finish[n]&&span>.13&&!q.voice&&(!q.pair||lane%2===0)){
    const unison=n===8&&b>=258;
    for(const [i,k] of [cast[n][0],cast[n][1],cast[n][2]].entries()){
      if(!unison&&i===2)break;
      mix(inflection(au,k,q.T,i===1),unison?.58:.31,.053+i*.028,unison?.65:.25,(i-1)*.84)
    }
  }
  // 客串者的聲音也在這個音符內，每個人都只唱當下的和弦或主音。
  // 主播、館員和醫師的動作分別在這三段出現。雙音時只留一個位置。
  if (n === 4 && [50, 52, 56, 58].includes(b)) {
    mix(inflection(au, 'cai', q.T, false), b === 56 ? .95 : .71, .038, .27, -.75);
  } else if (n === 6 && b >= 88.5 && b <= 94) {
    const voice = inflection(au, 'jing', q.T, false);
    mix(voice, b % 1 ? 1.08 : .73, .037, .34, -.14);
    if (span > .31) mix(voice, .64, .22, .22, .17);
  } else if (n === 8 && b >= 252 && b <= 262 && (!q.pair || lane === (b === 252 ? 2 : b === 258 ? 0 : 1))) {
    const doctor = inflection(au, 'mian', root, false);
    mix(doctor, 1.07, .032, .38, -.39);
    if (span > .3) mix(doctor, .78, .24, .32, .31);
  }
  if (n === 1) {
    // 山屋，前排的粗聲先墊底，後排用短促鼻哨回答。
    if (down) low(last ? 0.57 : 0.4, 0.031, 0.28);
    if (phase === 2 || (last && phase % 2)) high(last ? 0.63 : 0.42, 0.044, 0.18);
    if (phase === 6 && span > 0.22) breath(0.46, span * 0.57, 0.16);
    // 一開始只模仿最後一個音，唱到再現部連短句都跟著學。
    if (phase === 3 || (b >= 104 && phase === 5))
      mix(inflection(au, 'zhen', q.T, false), .43, .056, .135, -side * .7);
  } else if (n === 2) {
    // 火車，先左後右像跨過兩截鐵軌。尾奏最後幾個長音拉出雙聲汽笛。
    if (down) low(0.46, 0.029, 0.22);
    if (phase === 0 || phase === 5 || (last && span > 0.25)) high(0.46, 0.055, 0.27);
    // 配合車廂的隧道燈，在對面車窗回送本人的原音，長音才有第二聲。
    if (b >= 76 && b < 104 && span > .17) {
      const sample = j.s[lane]?.find(([m]) => m === q.T);
      if (sample) {
        const echo = { bank: base, pos: sample[1], len: sample[2], speed: 1 };
        mix(echo, .49, .113, .19, -side * .86);
        if (span > .31) mix(echo, .29, .226, .15, side * .7);
      }
    } else if (span > .32) breath(.52, span * .55, .145);
    if (last && span > 0.57) high(0.58, span * 0.6, 0.26, chord.at(-1) ?? q.T);
  } else if (n === 3) {
    // 班長最後一次回頭之前只有士兵。班長睡著後，沿用他自己原來的鼾聲，
    // 與原有的四次鼓臉動作同拍，不觸碰巡房口令與說夢話的聲軌。
    if (b >= 188) {
      if ([190, 192, 196, 198].includes(b)) {
        const bass = b === 190 || b === 196 ? root + 12 : root;
        mix(inflection(au, 'yan', bass, false), 0.96, 0.027, 0.42, 0);
      } else if (b % 2) breath(0.57, span * 0.43, 0.13);
    } else {
      if (down || (last && phase === 2)) low(last ? 0.56 : 0.34, 0.042, 0.18);
      if (!down && phase === 2 && !last)
        mix(inflection(au, 'meng', q.T, false), .44, .041, .134, .64);
      if (last && phase === 4) breath(0.52, span * 0.47, 0.14);
    }
  } else if (n === 4) {
    // 配合原本的電視與哭聲，家庭的青羊和白羊各自負責自己的音。
    if (q.voice === 'bass') low(0.51, 0.029, 0.26);
    else if (q.voice === 'chord') high(last ? 0.55 : 0.4, 0.048, 0.19);
    else if (lane === 3 || (b >= 160 && b < 192)) breath(0.46, span * 0.47, 0.14, 3);
    else if (lane === 0 || (last && phase === 0)) low(last ? 0.56 : 0.34, 0.04, 0.21, q.T);
    else if (lane === 2 || last) high(last ? 0.57 : 0.37, 0.055, 0.16);
    else if (span > 0.29) breath(0.36, span * 0.66, 0.14);
    // 小狗在睡夢中嗚兩下。用牠原來的鼻噴取樣，短促切成兩個音節。
    if (lane === 3 && !q.voice && q.ty === 'tap' && span > .12) {
      const yip = inflection(au, 'dog', q.T, true);
      mix(yip, .75, .036, .091, .68);
      if (span > .20) mix(yip, .64, .135, .087, .86);
    }
    if (!q.voice && lane === 1 && (b >= 256 || (b >= 48 && phase === 4)))
      mix(inflection(au, 'ma', q.T, false), b >= 256 ? .59 : .42, .037, .26, -.18);
  } else if (n === 5) {
    // 跟著台上三次擴編。爸爸、夏一跳和小狗、媽媽分別接手低、中、高音。
    if (b < 36 || (down && b < 68)) low(.43, .045, .31);
    else {
      const group = b >= 132 ? 4 : b >= 68 ? 3 : 1;
      const guest = ['ba', 'xia', 'dog', 'ma'][Math.floor(b / 2) % group];
      const short = guest === 'dog';
      mix(inflection(au, guest, guest === 'ba' ? root : q.T, false),
        guest === 'ba' ? .32 : .47, .067, short ? .1 : .25, side * .62);
    }
    if (b >= 68 && (phase === 2 || last)) high(last ? .45 : .32, .098, .26);
    if (span > .44) breath(.43, span * .65, .18);
  } else if (n === 6) {
    // 輕輕吸氣再吹出帶顫動的哨音，保住本來短促的休止。
    if (down) low(0.36, 0.056, 0.17);
    if (phase % 2 === 1 || last || span > 0.35) high(last ? 0.69 : 0.52, 0.038, 0.21);
    if (phase === 4 || phase === 0) breath(0.42, span * 0.56, 0.14);
  } else if (n === 7) {
    // 銀幕前的快板，一長兩短。呼出與吸入交給不同方向。
    if (down || phase === 4) low(last ? 0.6 : 0.45, 0.028, 0.23);
    if (phase % 2 === 1 || last) high(0.5, 0.044, 0.137);
    if (b >= 114 && phase % 2 && span > .12)
      mix(inflection(au, 'mi', q.T, false), .37, .052, .089, -side * .85);
    else if (span > .26) breath(.48, span * .51, .11);
  } else {
    // 診所三短一長，短音只補喉嚨顫動，長音一層一層加入。
    low(last ? .43 : .36, .027, .23);
    if (span > .36 || (last && phase === 4)) high(.41, .044, .23);
    if (span > .42) breath(.46, span * .45, .17);
    // 先讓診所四位唱完開頭。之後每段換一位舊客，醫師入場時讓出空間。
    if (b >= 16 && b < 252 && (down || span > .36)) {
      const guest = cast[8][3 + Math.floor((b - 16) / (last ? 4 : 16)) % 6];
      mix(inflection(au, guest, q.T, false), .44, Math.min(.19, span * .41), .27, -side * .77);
    }
  }

  // 同一長音裡接力換氣，不跨越下一個旋律音或手指放開的時間。
  if (span > 0.65 && n !== 3 && n !== 4) {
    const count = Math.min(6, Math.floor(span / (last ? 0.255 : 0.36)));
    for (let i = 1; i <= count; i++) {
      const at = (span * i) / (count + 1),
        p = chord.length ? chord[(i - 1) % chord.length] : q.T;
      if (i % 2) low(0.45, at, 0.37, i === 1 ? root : p);
      else high(last ? 0.54 : 0.37, at, 0.32, p);
    }
  }
}

// 一句的低聲、高聲、鼻音裝飾、重音和答句間隔。合唱仍只佔這一鍵。
// 教召的答數由胡嚕和孟華唱，嚴班長維持原來四拍，姚亞仍負責磨牙。
const duets = [
  null,
  ['fan', 'xia', 'zhen', 'fan', .36],
  ['lai', 'ke', 'du', 'cai', .48],
  ['hu', 'meng', 'meng', 'hu', .25],
  ['ba', 'jie', 'ma', 'dog', .41],
  ['hu', 'xia', 'ma', 'ba', .53],
  ['bao', 'tong', 'lun', 'bao', .29],
  ['yu', 'lei', 'mi', 'mi', .34],
  ['gan', 'liu', 'cai', 'fan', .46],
];

// 先示範、再模仿、最後搶同一個尾音。每組四小句，長短由該關速度決定。
const bouts=[null,
  [66,4,'fan','xia','zhen'],[56,4,'lai','ke','du'],
  [86,4,'hu','meng','fang'],[152,8,'ba','ma','dog'],
  [168,6,'hu','xia','ba'],[30,3,'bao','tong','jing'],
  [112,5,'yu','lei','mi'],[146,6,'gan','liu','mian']
];
export function roundAt(n,b){
  const [start,beats]=bouts[n];
  const turn=Math.floor((b-start)/beats);
  return turn<0||turn>3?-1:turn
}
export function rally(au,tune,combo,key,q,lane,begin,span,strength,left,right){
  const {n,j,b:bank}=tune, last=q.b>=finish[n];
  const bout=roundAt(n,q.b);
  if((!last&&combo<20&&bout<0&&!key.rise)||span<.075||key.leadOnly||au.solo==='leads')return;
  // 多人齊奏已逐人發聲，只讓首席加一次和聲。班長的四個重音仍由 shade 負責。
  if((key.ty==='co'||key.ty==='ges')&&lane!==0||key.partner===lane)return;
  const h=j.harmony.findLast(a=>a[0]<=q.b+.001);
  if(!h||q.b>=h[0]+h[1])return;
  const [,,root,chord]=h, pitch=q.T;
  const seats=n===3?3:Object.keys(j.s).length;
  const all=last||combo>=100, ornament=last||combo>=80, wild=combo>=150;
  const reverse=Math.floor(q.b)%2, down=Math.abs(q.b-h[0])<.001;
  const sr=bank.b.sampleRate, pcm=bank.b.getChannelData(0);
  // 全員入場時讓出主音。圖書館的悄聲與教召最後四拍留給館員和班長。
  // 最後二十秒先讓低聲部站到前排，再加高聲和齊奏。留一拍收小，下一鍵才爆發。
  const rise=key.rise||0;
  const dynamics=key.hush?.14:key.golden?1:rise?.45+.66*rise:bout>=0?.76:1;
  const level=strength*dynamics*(au.focus?1:.68)*(n===3&&q.b>=188?.58:n===6?.76:1);
  // 爸爸及其他獨立低音鍵僅疊原低音的八度，和弦鍵只用這一組和弦。
  const clear=m=>{const gap=Math.abs(m-pitch)%12;return gap>1&&gap<11};
  const inner=key.voice==='bass'?root+12:chord.find(clear)??(!key.voice&&clear(root)?root:pitch);
  const low=key.voice==='chord'?chord[0]:clear(root)||root%12===pitch%12?root:inner;
  const high=key.voice==='bass'?root+12:pitch;
  // 先讓出主唱的吸氣。強弱用音量包絡與鼻腔震動呈現，速度和音準固定。
  function add(seat,m,delay,gain,seconds,pulse=0){
    const sample=j.s[seat].find(x=>x[0]===m);
    const clip=sample?[sample[1],sample[2]]:j.family?.[seat]?.[m]??j.res[m];
    if(!clip)return;
    const start=Math.round((bank.o+clip[0])*sr), pos=Math.round((begin+delay)*sr);
    const count=Math.min(left.length-pos,pcm.length-start,Math.floor(sr*Math.min(clip[1],span-delay,seconds)));
    if(count<.025*sr)return;
    const side=1.38*seat/(seats-1)-.69, strength=gain*level;
    const a=right?strength*Math.sqrt(.5*(1-side)):strength;
    const b=right?strength*Math.sqrt(.5*(1+side)):0;
    const rise=Math.min(.011*sr,.2*count),fall=Math.min(.056*sr,.32*count);
    const hz=2*Math.PI*(seat%2?11+seat:18+seat)/sr;
    for(let k=0;k<count;k++){
      const air=pulse?1+pulse*Math.sin(k*hz):1;
      const v=pcm[start+k]*Math.min(1,k/rise,(count-k)/fall)*air;
      left[pos+k]+=v*a;
      if(right)right[pos+k]+=v*b
    }
  }
  const next=k=>(lane+k)%seats;
  const mix=mixer(sr,begin,span,level,left,right);
  if(bout>=0&&!key.voice){
    const [start,beats,first,second,third]=bouts[n];
    const roles=[first,second,third],role=roles[bout%3];
    const stage=[-.74,.58,.15],step=(q.b-start)%beats;
    const imitation=inflection(au,role,pitch,bout===1||bout===2,bout===2);
    // 每人都學同一種「長、短短」口氣。最後錯開三個聲線，用同音疊出吵架的效果。
    const chop=step>=beats*.48,when=.031;
    if(bout<3){
      mix(imitation,.98,when,chop?.11:.42,stage[bout]);
      if(chop&&span>.19)mix(imitation,.84,Math.min(.184,span*.51),.125,stage[bout]*.65);
      if(bout===2&&span>.39)mix(inflection(au,first,pitch,false),.85,.25,.235,-.76)
    }else{
      for(const [i,k] of roles.entries()){
        const at=.026+Math.min(.10,span*.20)*i;
        mix(inflection(au,k,pitch,i>0,i===2),i===step%3?.96:.62,at,i===2?.102:.23,stage[i]);
      }
    }
    if(combo<20)return
  }
  // 回到主題前齊齊吸氣。只有這一次擊中的主音會穿過假收尾。
  if(key.hush)return;
  if(rise&& !key.voice){
    const [bass,top,nasal]=duets[n];
    const lowVoice=inflection(au,bass,low,false);
    const highVoice=inflection(au,top,high,true);
    mix(lowVoice,.63,.033,.34,-.6);
    if(rise>.28)mix(highVoice,.55,Math.min(.10,span*.37),.31,.73);
    if(rise>.59&&span>.16){
      mix(inflection(au,nasal,pitch,true,true),.52,span*.49,.146,.13);
    }
    if(key.golden){
      // 金色長音只堆同名音。分批換氣，沒有後續的定時器，放手會一併淡出。
      const roles=cast[n].filter(k=>k!=='yan');
      const group=wild?roles:roles.slice(0,3);
      const stretch=Math.min(.156,(span-.075)/(group.length+1));
      for(const [i,k] of group.entries()){
        const voice=inflection(au,k,pitch,i%2===1,wild&&i%3===2);
        mix(voice,wild?.63:.48,.035+stretch*i,.50,(i%2?1:-1)*(.88-.08*i));
      }
      if(span>.55){
        // 在長音內把重心從低聲移到高聲，再合上。主唱持續一口氣。
        for(let j=0,at=.32;at<span-.10;j++,at+=.194){
          const role=group[j%group.length];
          mix(inflection(au,role,pitch,j%2===1),.66+.22*at/span,at,.43,j%2?.58:-.58);
          if(wild&&at>span*.48)add(next(1+j),pitch,at+.043,.48,.39,.48)
        }
      }
    }
  }
  add(next(1),inner,.026,all?.26:.36,.36,ornament?.39:0);
  if(!last&&combo<50)return;

  // 低聲與高聲輪流領答。夠長才在同一口內互答，快板隔一顆再輪到另一人。
  const [bass,soprano,nose,accent,spacing]=duets[n];
  const side=reverse?.82:-.82;
  const call=(upper,delay,gain,pan)=>{
    const m=upper?high:low;
    const source=inflection(au,upper?soprano:bass,m,upper);
    if(source)mix(source,gain,delay,upper?.18:.23,pan);
    else add(next(upper?2:1),m,delay,gain,.22,.35);
  };
  const delay=Math.max(.026,Math.min(.094,span*.28));
  call(reverse,delay,all?.28:.42,side);
  if(span>.22)call(!reverse,Math.min(.35,delay+span*spacing),all?.33:.39,-side);
  if(!ornament)return;

  // 鼻音先短促地唱當拍的內聲，再回主音。低音羊只回原低音的八度。
  const grace=Math.max(.028,Math.min(.16,span*.44));
  const tr=inflection(au,nose,inner,true);
  if(tr)mix(tr,.34,grace,.084,-side);
  else add(next(2),inner,grace,.32,.096,.54);
  if(span>.24){
    const reply=inflection(au,nose,high,true);
    mix(reply,.36,grace+.078,.14,side*.64);
  }
  if(all){
    // 長按尾奏時，各人用原音高依次換氣，放手仍由同一個音源一起收掉。
    for(let seat=0;seat<seats;seat++){
      if(seat===lane)continue;
      const wait=.031+Math.min(.052,span*.11)*seat;
      add(seat,pitch,wait,last?.25:.21,.42,seat%2?.33:.19);
      if(last&&span>.72)add(seat,pitch,span*(.42+.085*seat),.33,.46,.4)
    }
  }

  if(wild){
    // 強拍齊吼，弱拍另一側接回。突出的換氣避開台詞和最後一聲班長鼾。
    const punch=inflection(au,accent,down?low:high,!down,true);
    const at=Math.max(.025,Math.min(down?.038:.14,span*(down?.23:.52)));
    if(punch)mix(punch,down?.45:.34,at,down?.21:.12,down?0:-side);
    else add(next(1),down?low:high,at,.38,.14,.62);
    if(down&&span>.2&&!(n===3&&q.b>=188)){
      const air=j.air?.[next(1)];
      if(air)mix({bank,pos:air[0],len:air[1],speed:1},.49,span*.64,.134,side);
    }
  }
}

// 升高只用原音同名的八度。長氣中途吸一口，再由另一位接完同一顆音。
const features=[null,
  [[68,80,'fan',0,-.7,2],[106,117,'xia',1,.62,1]],
  [[60,70,'du',0,.28,1],[113,125,'ke',1,.75,2]],
  [[88,96,'hu',0,-.67,1],[136,143,'fang',0,.56,2]],
  [[152,160,'ba',0,-.60,1],[160,171,'ma',1,-.24,2],[171,192,'dog',1,.80,0],
   [202,214,'baby',1,.23,1],[264,272,'ba',0,-.68,2],[338,348,'dog',1,.77,2]],
  [[172,181,'xia',1,.64,1],[230,241,'ba',0,-.80,2]],
  [[34,42,'bao',0,-.45,2],[64,72,'tong',1,.80,1]],
  [[112,125,'mi',0,-.31,2],[168,177,'lei',1,.78,1]],
  [[146,163,'gan',0,-.40,2],[176,186,'liu',1,.68,1],[223,240,'mian',0,-.34,2]],
];
function spotlight(song,b){
  const part=features[song]?.find(a=>b>=a[0]&&b<a[1]);
  return part?.slice(2)
}
