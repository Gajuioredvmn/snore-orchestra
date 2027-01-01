import {fill,TOUR,LAST,isTour} from './tour.js';
// 拍數沿用原譜。獨奏換的是音庫和發音強弱，音符、手勢、出聲時刻與放手判定不動。
const solos=[null,[26,30,1],[44,48,2],[22,26,1],[82,88,3],
  [22,26,3],[24.5,28,2],[4,8,0],[140,145,1]];
const duets=[0,52,8,4,120,72,2,10,112];
const guests=[null,[16,23.5],[85,93],[136,145],[68,80],[106,118],[34.5,38],[79.5,87.5],[26,42.5]];
fill(solos,'solos',[1e6,1e6,0]);fill(duets,'echo',1e6);fill(guests,'guests',[1e6,1e6+1]);
export function parts(g){
  const song=g.st.song,[a,b,seat]=solos[song],gold=g.N.find(n=>n.golden);
  const before=gold&&g.N.findLast(n=>n.t<gold.t&&n.ty!=='rub'&&n.ty!=='mash');
  for(const n of g.N){
    if(n.b>=a&&n.b<b&&n.mh&&!n.voice&&n.l!==9)n.soloist=seat;
    if(before&&n.t===before.t)n.inhale=gold.t
  }
}
// 四拍收集、四拍回應。每個八拍重頭來過，只記玩家實際發聲的節奏與停頓。
// 回聲落在下一句相對位置相同的命中內，沒有輸入就不會自己播放。
export function repeat(g,n,l){
  const song=g.st.song,start=duets[song];
  if(n.b<start||n.b>=start+24||n.voice||n.l===9||n.soloist!=null)return;
  const pos=(n.b-start)%8,frame=n.b-pos;
  if(!g.beatBook||g.beatBook.frame!==frame)g.beatBook={frame,keys:[]};
  const a=g.beatBook.keys;
  if(pos<4){
    const time=n.pressedAt??n.t,last=a.at(-1);
    a.push({pos,l,lag:time-n.t,gap:last?Math.max(.05,time-last.time):.5,time});
    return
  }
  const k=a.find(x=>!x.used&&Math.abs(pos-4-x.pos)<.24);
  if(!k)return;
  k.used=true;
  const seat=(k.l+1)%g.lanes.length;
  return {seat:seat===l||g.lanes[seat].k==='yao'?(l+1)% (song===3?3:g.lanes.length):seat,
    delay:Math.min(.125,Math.max(.014,.063+k.lag*.58)),gap:k.gap}
}
export function encounter(song,b){
  const [a,z]=guests[song];
  if(b<a||b>=z)return;
  return {song,second:b>=(a+z)/2,until:z}
}
