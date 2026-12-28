// 電影院中段。從本關原譜取出獨立的起音，沒拆出的快音仍由前一鍵唱。
// 用新的陣列排練，舊收藏播放時仍可拿到錄製當時的音符和換邊時間。
export function cinemaPart(chart,score,key){
  const duo=key==='D'||key==='X',hard=key==='H'||key==='X';
  const pitches=new Map(score.mel.map(q=>[q[0],q]));
  const mel=score.mel.slice(),notes=chart[key].filter(([b])=>b<72||b>=114);
  const tap=(b,l,m,v=.62)=>notes.push([b,'tap',l,0,m,v,0,0,1]);
  const bass=(b,l,m)=>notes.push([b,'tap',l,0,m,.86,0,0,0,'bass']);
  function reply(b,l,m,d){
    // 休止處用本段和弦裡的音作答，角色親自唱。每個答句都有自己的按鍵。
    mel.push([b,d,m,.64]);
    tap(b,l,m,.64)
  }
  function lead(b,l){
    const [,,m,v]=pitches.get(b);
    if(duo&&[78,102].includes(b))notes.push([b,'co',9,0,m,v,0,0,1,m]);
    else tap(b,l,m,v)
  }
  // 慢下來時低鼾先問，高八度接答。讓兩側都能預備下一顆大羊。
  bass(72,0,40);reply(73,2,52,1);bass(74,1,40);reply(74.75,3,64,.75);
  lead(75.5,1);lead(76,2);bass(76.75,0,35);
  lead(77.5,1);
  lead(78,3);reply(78.75,1,71,.75);

  // 預告片每半拍換一次人。快音的實際音高由 cinemaMelody 在剪接後對齊。
  const seats=[0,2,1,3,0,2,1,3,0,1,3,0,2,1,3,0,2];
  for(const [i,l] of seats.entries()){
    let b=79.5+i/2;
    if(duo&&b===86){notes.push(chart[key].find(a=>a[0]===86));continue}
    if(duo&&(b===85.5||b===86.5))continue;
    if(hard&&b>=85.5&&b%1)b=Math.floor(b)+.667;
    // 第一次弱起從尾音剪入。淺眠把後三次弱起移到三連音的末拍。
    const source=i===0?145.5:129+i+(b%1>.6?.5:0);
    const [,,m,v]=pitches.get(source);
    tap(b,l,m,v)
  }

  // 兩次田園段左右相答。熟睡拆大拍，淺眠可逐顆點出三連音。
  for(const offset of [0,15]){
    const side=l=>offset?3-l:l;
    const at=b=>+(b+offset).toFixed(3);
    const beats=hard?
      [88,88.333,88.667,89,89.333,89.667,90.333,90.667,91,91.333,91.667]:
      [88,88.667,89,89.667,90.333,91,91.667];
    const lanes=hard?[1,2,0,3,1,2,0,2,1,3,0]:[1,2,0,3,1,2,0];
    beats.forEach((b,i)=>lead(at(b),side(lanes[i])));
    // 兩手同時按住一拍。放手到接唱還留半拍，不必邊按邊搶下一個音。
    const start=at(92.333);
    for(const l of (duo?[1,2]:[side(1),side(3)]))
      notes.push([start,'hold',l,1,pitches.get(start)[2],.55,0,0,1]);
    reply(at(93.833),side(0),offset?66:62,.5);
    lead(at(94.333),side(2));
    bass(at(95),side(1),38);
    lead(at(95.667),side(3));
    if(hard)lead(at(96),side(0));
    lead(at(96.333),side(2));
    // D7 的三聲短鼾，一次往下收，第二次往上接回號角。
    const chord=offset?[62,66,69]:[69,66,62];
    chord.forEach((m,i)=>reply(at([97,97.667,98.333][i]),side([0,3,1][i]),m,.66))
  }
  lead(99,3);bass(99.5,0,43);
  const dialogue=hard?[100,100.333,100.667,101,101.333]:[100,100.667,101];
  dialogue.forEach((b,i)=>lead(b,[2,0,3,1,2][i]));
  if(!duo)lead(101.667,hard?0:1);
  lead(102,2);lead(102.667,0);

  // 淺眠雙人固定左右，補回原本為換邊留白的兩段快板。
  if(key==='X'){
    for(const a of chart.H)if(a[0]>69&&a[0]<72||a[0]>126&&a[0]<134.5)
      notes.push(a)
  }
  return {notes:notes.sort((a,b)=>a[0]-b[0]),score:{...score,mel:mel.sort((a,b)=>a[0]-b[0])},
    own:duo?chart.o.D:undefined}
}
