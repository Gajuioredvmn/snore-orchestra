// 沿用原譜、原音庫和速度曲線。只在開局時排一次，練習和正式演出共用。
// 同一拍可有兩指，補一個起音時不能多加第三個觸點。
export const sheets=9;  // 重新採音後的譜。更早的收藏用 ch8.json 重播
export const layout=11; // 10：淺眠加入碎音　11：音樂廳的指揮改成撥人
// 指揮段。箭頭交給打呼的人接，不再另外擺一顆圈。偶數拍撥，奇數拍點。
const SEAT={61:0,62:0,64:1,66:2,67:2,69:3},BEAT=[1,2,3,0];
function conduct(notes,key){
  const duo=key==='D'||key==='X',hard=key==='H',waves=notes.filter(a=>a[1]==='ges'),rest=notes.filter(a=>a[1]!=='ges');
  if(!waves.length)return notes;
  const free=(l,b,r)=>!rest.some(a=>a[2]===l&&a[0]+a[3]>b-r&&a[0]<b+r);
  const seat=(m,b,r,from=[0,1,2,3])=>[...from].sort((x,y)=>Math.abs(x-SEAT[m])-Math.abs(y-SEAT[m])).find(l=>free(l,b,r))??from[0];
  const put=(a,ty,l,k=0)=>{const q=a.slice();q[1]=ty;q[2]=l;q[6]=k;rest.push(q)};
  let turn=0;
  for(const a of waves){
    const b=a[0],m=a[4],late=b>250,outer=late?[1,2]:[0,3],inner=late?[0,3]:[1,2];
    if(b%2){put(a,'tap',duo?inner[+(m>64)]:seat(m,b,.9));continue}
    const k=BEAT[turn++%4];
    if(duo){for(const l of outer)put(a,'fl',l,k);continue}
    const l=seat(m,b,1.1);put(a,'fl',l,k);
    if(hard&&b%4===0){const o=seat(m,b,1.1,l<2?[3,2]:[0,1]);if(free(o,b,.9))put(a,'fl',o,k)}
  }
  if(duo)for(const a of rest)if(a[0]===225.5||a[0]===241.5)a[2]=2;
  return rest.sort((a,b)=>a[0]-b[0]||a[2]-b[2])
}
export function relay(song,chart,score,key,version=layout){
  const duo=key==='D'||key==='X',hard=key==='H'||key==='X';
  const notes=chart[key].slice(),keys=new Set(notes.map(a=>a[0]));
  const melody=new Map(score.mel.map(q=>[q[0],q]));
  function add(a){
    if(!keys.has(a[0])){notes.push(a);keys.add(a[0])}
  }
  function remove(b){
    for(let i=notes.length-1;i>=0;i--)if(notes[i][0]===b)notes.splice(i,1);
    keys.delete(b)
  }
  function sing(b,l,d=0){
    const [,,m,v]=melody.get(b);
    add([b,d?'hold':'tap',l,d,m,v,0,0,1])
  }
  function split(beats,lanes){
    beats.forEach((b,i)=>sing(b,lanes[i%lanes.length]))
  }
  // 青羊是和聲譜中當拍的低音。休止中的回話也各自要點一下才能唱。
  function bass(b,l,root){
    add([b,'tap',l,0,root,.82,0,0,0,'bass'])
  }
  function answer(b,l,m,d){
    melody.set(b,[b,d,m,.61]);
    sing(b,l)
  }
  if(song===1){
    // 鼻哨的短引子交給旁邊的床。原來落在休止處的長按對回第 142 拍。
    remove(141.5);
    sing(142,2,1.5);
    if(key==='E'){
      for(const b of [125,133]){remove(b);bass(b,1,38)}
      split([89.5,93.5,101,107,115,136.5,179],[0,0,1,2,2,0,0])
    }
    if(duo){
      sing(46,1,1.25);bass(59,0,43);bass(111,0,38);
      sing(118,1,1.5);sing(120,0);sing(140,1);sing(168,1);sing(172,2);
      if(hard){
        split([93.5,94,95,96,96.5,97,97.5,98,98.5,99],[0,1,2,2,0,1,0,2,0,1]);
        split([157,157.5,158,158.5,159,159.5],[1,0,2,1,2,0]);
        sing(160,0,1);split([161.5,162,162.5,163,163.5],[2,1,0,1,2])
      }
    }
    bass(145,0,43);bass(169,0,38)
  }
  if(song===2){
    // 進隧道先是車輪低鼾、再由高聲部答覆。出隧道用四拍把低音傳給右側。
    for(let b=72;b<76;b++)remove(b);
    bass(72,0,43);answer(73,3,67,.88);answer(74,1,62,.92);answer(75,3,67,.84);
    for(let b=104;b<108;b++)remove(b);
    bass(104,0,40);answer(105,1,64,.92);answer(106,2,62,.92);answer(107,3,64,.92);
    if(keys.has(114.5)){remove(114.5);bass(114.5,3,42)}
    split([33.5,69.5,76,99,101.5,133.5,146.5],[1,1,2,2,1,1,2]);
    if(key==='X'){
      split([131,131.5,132],[1,3,0]);sing(134,0,2);sing(136,2);sing(137,0)
    }
    if(duo){sing(120,1);bass(148,0,40);sing(154,2,2)}
  }
  if(song===3){
    // 保留全寢手電筒掃過的六次停頓。磨牙結束才讓別床接歌。
    if(key==='E'){
      split([39,47,55,57,59,63,65,71,79,81],[1,0,0,2,2,0,0,1,2,1]);
      split([85,87,89,91,95,97,101,103,105,107,109,111],[0,1,1,0,1,2,0,1,1,0,0,1])
    }
    if(key==='X')split([81,84,85,86,87,144,145,148,149,152],[2,0,0,1,1,2,0,2,1,2]);
    if(duo)split([50,149,152,165,168,181,184],[0,2,0,2,0,2,0])
  }
  if(song===5){
    // 木管和低音分兩次接走快樂頌。最初只分句尾，第三排入場才逐拍交棒。
    if(key==='E'){
      split([55,59,61,63,69,73,77,79,85,89,93,95,101,103,105,109,111,113,115],
        [1,3,2,3,0,1,2,1,0,1,0,2,3,1,2,3,0,2,1]);
      split([123,125,127,133,135,137,139,141,143,146,149,151,153,155,157,159,162],
        [1,1,0,3,1,0,1,2,3,1,0,1,0,1,2,3,3]);
      split([165,167,169,171,173,175,177,183,185,187,189,191,194],
        [3,0,3,0,3,1,2,1,0,1,2,3,1]);
      split([245,247,249,251,253,255,257,263,265,267,269,271],[3,0,3,0,3,1,2,1,0,1,2,3])
    }
    if(key==='X'){
      split([129.5,130,132,133,134,135,194],[0,2,1,3,0,2,0]);
    }
    if(duo)for(let i=0;i<4;i++)sing(196+2*i,i,2);
    // 一拍雙音，下一拍交另一邊。保留開始指揮前的手勢準備時間。
    for(const b of [67,83,131,147,163,195,205,207,209]){
      const root=[83,147,205,207,209].includes(b)?45:38;
      bass(b,[67,131,147,163,205].includes(b)?3:0,root)
    }
    sing(210,1);
    if(keys.has(211)){remove(211);bass(211,3,45)}
  }
  if(song===6){
    if(key==='X')split([38.5,39,40,40.5,41,41.5,72.5,72.75,73,73.5],[3,2,0,3,1,2,3,2,3,1]);
    // 撥一頁，隔壁在半拍接字。保留八次原本的撥動，沒有新增撥動手勢。
    if(key==='E'){
      split([9,17,26,64.5,65.5,66.5,67.5,68.5,69.5,70.5,71.5,73,74,90],
        [1,3,0,2,3,0,1,2,3,0,1,0,3,0])
    }
  }
  if(song===8){
    // 保留叫號和四個起奏重音。長低音拆成同音接力，第二次的低鼾回應小孩哭聲。
    bass(51.25,2,43);sing(52.5,1);
    answer(56,duo?2:3,53,2);bass(58,0,41);
    sing(60,duo?3:0);
    if(duo){
      sing(114,1,1.5);sing(144,2);sing(146,0);sing(138,3);sing(140,1);
      sing(238.5,3)
    }
    bass(219.5,1,39);answer(221,2,58,1.1);
    sing(241.5,2);bass(244.5,1,43);
    for(const b of [247,249,251,253])if(keys.has(b)){
      remove(b);bass(b,b%4===3?2:1,b%4===3?36:43)
    }
  }
  notes.sort((a,b)=>a[0]-b[0]);
  // 延長的是正在按住的原音，不挪動拍點、不跨過下一個旋律起音。
  const mel=[...melody.values()].sort((a,b)=>a[0]-b[0]);
  for(const [b,ty,,d,m] of notes){
    if(ty!=='hold')continue;
    const i=mel.findIndex(a=>a[0]===b&&a[2]===m);
    if(i<0||d<=mel[i][1]||mel[i+1]?.[0]<b+d)continue;
    mel[i]=[b,d,m,mel[i][3]]
  }
  return {notes:song===5&&version>=11?conduct(notes.map(a=>a.slice()),key):notes,score:{...score,mel},own:duo?chart.o.D:undefined}
}
