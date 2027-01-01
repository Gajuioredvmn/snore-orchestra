import {fill,TOUR,LAST,isTour} from './tour.js';
// 兩條喜劇線都使用各關自己的拍數。圖鑑須真的演到這一幕才蓋章。
export const episodes = [
  null,
  [101, '前排借過', '舅舅，我只看得到你的頭！', 20, '熊也投降', '來抗議的熊，先睡著了。'],
  [98, '自備折疊椅', '有座位還自己帶椅子？', 22, '車廂燈光秀', '車輪、車燈和鼾聲終於對上拍了。'],
  [176, '反向查鋪', '班長查鋪，後排用望遠鏡查班長。', 195, '手電筒照到自己', '最後一床查完，還有一個人站著睡。'],
  [214, '走道雞排攤', '加辣的舉蹄！', 55, '主播也失守', '災情還在播，主播先打起呼。'],
  [191, '冠名贊助', '本場由羊記雞排贊助。', 144, '前衛藝術', '樂手睡得愈熟，觀眾愈感動。'],
  [79, '婚宴外燴', '小聲一點，上菜！', 91, '館員鼾聲最大', '噓！館員聽得到自己嗎？'],
  [141, '轉行賣爆米花', '買大桶送舅舅！', 34, '銀幕回頭看', '這一聲，連銀幕裡都聽得到。'],
  [194, '夢境羊娛樂股份有限公司', '從看不到戲，到自己當董事長。', 256, '全診所只剩我醒著', '掛號、看病、值班的都睡著了。']
];
fill(episodes,'moments',[1e6,'','',1e6,'','']);
export const accidents = {
  miss:['走音現場','到底是哪一床？'], doubleMiss:['再打個呼','連漏兩拍，呼嚕還自帶回音。'],
  tripleMiss:['散場了嗎','連漏三拍，觀眾開始找外套。'], return:['又好聽了','大家鬆了一口氣，羊也回來了。'],
  chairs:['連椅子都舉起來','連續命中六十次。'], full:['一隻都沒漏','花束、彩紙，全場起立。']
};
export function noteEvent(g, key, weight, time=g.t) {
  if (!g.recorded || g.watch || g.firstBeat!=null || g.mini || g.dead || time<0) return;
  const events = g.moments ||= {};
  if (!events[key]) events[key] = {key, time, weight};
}
export function collectScene(g) {
  if(!g?.run || g.watch || !g.recorded) return;
  const n=g.st.song, row=episodes[n];
  if(g.climax===n)noteEvent(g,'scene',6,g.bm.T(row[3]));
  if(g.episode===n)noteEvent(g,'episode',7,g.bm.T(row[0]));
}
export function highlight(g) {
  // 只在演完後找十秒。優先挑接住的副歌、輪唱和完整的長音。
  const end=Math.max(0,g.end-10), notes=g.N||[];
  let best=-Infinity, start=end;
  for(const [i,first] of notes.entries()){
    if(first.s!==1||first.ty==='sw'&&first.k)continue;
    const from=Math.max(0,Math.min(end,first.t-.32));
    if(from>0&&from!==end&&notes[i-1]?.t>from-.12)continue;
    let score=0,voices=0,good=0;
    for(const n of notes){
      if(n.t>=from+10)break;
      if(n.t<from){
        if((n.ty==='hold'||n.ty==='rub')&&n.e>from)score-=5;
        continue
      }
      if(n.s!==1){score-=9;continue}
      const last=from+10-n.t;
      score+=n.precise?.98:.6;
      if(n.l<9)voices|=1<<n.l;
      if(n.spoken&&last>.8)score+=3.6;
      if(n.pair||n.partner!=null)score+=.65;
      if(n.ty==='hold')score+=n.e<from+10?1.5:-4;
      if(n.ty==='sw'&&n.k===0&&n.G?.a.at(-1).t>=from+10)score-=3;
      ++good
    }
    for(;voices;voices&=voices-1)score+=1.4;
    if(good&&score>best){best=score;start=from}
    if(from===end)break;
  }
  return start;
}
// 「純欣賞」把熟睡單人譜轉成正常遊戲能讀取的手勢，包含換向、放手與滑奏。
// 不使用背景旋律或錄音，不改計分，不在實玩時產生手勢。
export function demonstration(g) {
  const actions = [];
  const pt = (l)=>[(l+.5)/g.lanes.length,.65];
  let id=0;
  const event=(t,type,l,xy)=>actions.push([t,type,id,t,...(xy||pt(l)),l]);
  const down=(t,l,xy)=>{id++;event(t,1,l,xy)};
  const move=(t,l,xy)=>event(t,2,l,xy);
  const up=t=>actions.push([t,3,id,t]);
  for (const n of g.N) {
    const {t,e,l,ty,k}=n;
    if(ty==='tap'||ty==='hold'){
      down(t,l);up(ty==='hold'?e:t+.055);
    }else if(ty==='rub'){
      down(t,l);
      for(let j=1;t+.075*j<e;j++)move(t+j*.075,l,[pt(l)[0]-(j%2)*.075,.65]);
      up(e);
    }else if(ty==='sw'&&!k){
      const line=n.G.a;
      down(t-.045,l);
      for(const q of line)move(q.t,q.l);
      up(line.at(-1).t+.085);
    }else if(ty==='fl'||ty==='ges'){
      const lane=ty==='ges'?-1:l;
      const [x,y]=lane===-1?[.5,.6]:pt(lane);
      const [dx,dy]=[[0,-1],[0,1],[-1,0],[1,0]][k];
      down(t-.04,lane,[x,y]);move(t,lane,[x+dx*.115,y+dy*.09]);up(t+.055);
    }else if(ty==='mash'){
      for(let at=t+.02;at<e-.05;at+=.115){down(at,-1,[.5,.57]);up(at+.05)}
    }
  }
  const stream=actions;
  for(let frame=-90;frame/60<g.end+1.5;frame++)stream.push([frame/60,0,1/60]);
  stream.sort((a,b)=>a[0]-b[0]);
  let seed=2371+g.st.song;
  const choices=Array.from({length:4096},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296));
  return {stream,choices,previous:{},off:0};
}
