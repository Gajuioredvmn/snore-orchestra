// 每一組角色的喉音都來自遊戲的鼾聲圖鑑。所有應答都在本次操作的緩衝區裡合成，
// 只用當下的主音、低音或和弦，從不排程下一鍵。低音、鼻哨、吸氣依序輪流出現。
const cast = [
  null,
  ['fan', 'xia'],
  ['lai', 'ke'],
  ['fang', 'yan'],
  ['ba', 'jie', 'ma', 'dog', 'cai'],
  ['meng', 'ke'],
  ['bao', 'tong', 'jing'],
  ['yu', 'lei'],
  ['gan', 'liu', 'mian'],
];
const finish = [0, 160, 132, 148, 304, 276, 83, 171, 223];

export async function responseBank(song, load) {
  const roles = cast[song] ?? [];
  await Promise.all(roles.map((k) => load([k]).catch(() => {})));
}

// 在角色的響亮音域取同名音，原始片段相隔兩個半音，偏差至多一個半音。
// 延遲、換氣和尾端的起伏都只動音量，旋律取樣本身維持等速。
function inflection(au, key, target, high) {
  const bank = au['i_' + key],
    list = au.I?.[key]?.s;
  if (!list?.length || !bank || !Number.isFinite(target)) return null;
  const low = list[0][0],
    top = list.at(-1)[0];
  while (target > top) target -= 12;
  while (target < low) target += 12;
  if (high && target + 12 <= top && target < 70) target += 12;
  const [pitch, pos, len] = list.reduce((a, b) => (Math.abs(a[0] - target) < Math.abs(b[0] - target) ? a : b));
  if (Math.abs(pitch - target) > 1) return null;
  return { bank, pos, len, speed: 2 ** ((target - pitch) / 12) };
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
  function mix(source, amount, delay, seconds, pan) {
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
  } else if (n === 2) {
    // 火車，先左後右像跨過兩截鐵軌。尾奏最後幾個長音拉出雙聲汽笛。
    if (down) low(0.46, 0.029, 0.22);
    if (phase === 0 || phase === 5 || (last && span > 0.25)) high(0.46, 0.055, 0.27);
    if (span > 0.32) breath(0.52, span * 0.55, 0.145);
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
    if (b >= 256 && lane === 1 && !q.voice) mix(inflection(au, 'ma', q.T, false), .59, .037, .26, -.18);
  } else if (n === 5) {
    // 音樂廳，席次由近到遠。打呵欠的鼻音逐漸讓位給高聲。
    if (down || b < 132) low(0.53, 0.045, 0.4);
    if (b >= 66 && (phase === 2 || last)) high(last ? 0.6 : 0.39, 0.072, 0.34);
    if (span > 0.44) breath(0.43, span * 0.65, 0.18);
  } else if (n === 6) {
    // 輕輕吸氣再吹出帶顫動的哨音，保住本來短促的休止。
    if (down) low(0.36, 0.056, 0.17);
    if (phase % 2 === 1 || last || span > 0.35) high(last ? 0.69 : 0.52, 0.038, 0.21);
    if (phase === 4 || phase === 0) breath(0.42, span * 0.56, 0.14);
  } else if (n === 7) {
    // 銀幕前的快板，一長兩短。呼出與吸入交給不同方向。
    if (down || phase === 4) low(last ? 0.6 : 0.45, 0.028, 0.23);
    if (phase % 2 === 1 || last) high(0.5, 0.044, 0.137);
    if (span > 0.26) breath(0.48, span * 0.51, 0.11);
  } else {
    // 診所三短一長，短音只補喉嚨顫動，長音一層一層加入。
    low(last ? 0.56 : 0.43, 0.027, 0.27);
    if (span > 0.36 || (last && phase === 4)) high(0.5, 0.044, 0.26);
    if (span > 0.42) breath(0.53, span * 0.45, 0.17);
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

// 連擊獎勵只疊在手上這一個音。每一排都從本關原速的定音鼾聲取樣，
// 聲部不夠時保留同音合唱，絕不把別的音硬拉到附近的音高。
export function rally(au,tune,combo,key,q,lane,begin,span,strength,left,right){
  const {n,j,b:bank}=tune, last=q.b>=finish[n];
  if((!last&&combo<20)||span<.075||key.leadOnly||au.solo==='leads')return;
  // 多人齊奏已逐人發聲，只讓首席加一次和聲。班長的四個重音仍由 shade 負責。
  if((key.ty==='co'||key.ty==='ges')&&lane!==0||key.partner===lane)return;
  const h=j.harmony.findLast(a=>a[0]<=q.b+.001);
  if(!h||q.b>=h[0]+h[1])return;
  const [,,root,chord]=h, pitch=q.T;
  const seats=n===3?3:Object.keys(j.s).length;
  const all=last||combo>=100, tremolo=last||combo>=50, reverse=Math.floor(q.b)%2;
  const sr=bank.b.sampleRate, pcm=bank.b.getChannelData(0);
  const level=strength*(last?1.08:1)*(au.focus?1:.68);
  // 爸爸及其他獨立低音鍵僅疊原低音的八度，和弦鍵只用這一組和弦。
  const clear=m=>{const gap=Math.abs(m-pitch)%12;return gap>1&&gap<11};
  const inner=key.voice==='bass'?root+12:chord.find(clear)??(clear(root)?root:pitch);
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
  add(next(1),inner,.026,.39,.36);
  if(!tremolo)return;
  // 短拍交替高低，長拍在一口內回答。合唱時其餘床位也加入。
  const delay=Math.min(.112,span*.32);
  add(next(2),reverse?high:low,delay,.42,.24,.48);
  if(span>.27||all){
    const reply=span>.27?Math.min(.31,span*.54):Math.min(.055,span*.47);
    add(next(3),reverse?low:high,reply,.39,.28,.37)
  }
  if(all){
    // 長按尾奏時，各人用原音高依次換氣，放手仍由同一個音源一起收掉。
    for(let seat=0;seat<seats;seat++){
      if(seat===lane)continue;
      const wait=.031+Math.min(.052,span*.11)*seat;
      add(seat,pitch,wait,last?.29:.21,.42,seat%2?.33:.19);
      if(last&&span>.72)add(seat,pitch,span*(.42+.085*seat),.33,.46,.4)
    }
  }
}
