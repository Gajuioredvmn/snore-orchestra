import {fill,STAGES} from './tour.js';
// 半開區間，單雙人共用。邊界避開滑音與長按，實際起點取所選譜的第一顆。
export const passages=[null,
 [[38,55,'長短換氣','橘羊按住，看到「放！」再接下一隻。'],
  [150,172,'三床接力','盯著落點，換床時先讓上一個音唱完。']],
 [[32,48,'過彎四連滑','從粉紅羊的第一個圈一路滑過去，箭頭翻面再回頭。'],
  [144,160,'進站長音','最後兩趟滑完，改用長按，聽火車慢慢靠站。']],
 [[35,54,'夜哨磨牙','姚亞磨牙時按住左右搓。看到「噓！」就避開那張床。'],
  [172,200,'班長打盹','手電筒掃過全寢先停手，燈一移開就跟上快拍。']],
 [[216,240,'中段接唱','姊姊的長音按住，另一手接爸爸的低鼾。'],
  [326,358,'全家收尾','看清青羊跟白羊的落點，長音還沒放也能接下一聲。']],
 [[140,244,'接唱與指揮','先輪流點，再依序按住四個長音。羊抱著箭頭到圈，就往那邊撥。'],
  [274,302,'快板齊奏','快撥後換回點按，留意哪幾個圈同時亮起。']],
 [[28,40,'輕撥書頁','紫羊剛好進圈時，往箭頭方向撥一下。'],
  [56,72,'連翻八頁','紫羊照箭頭撥，白羊點一下。兩頁之間留意隔壁的回音。']],
 [[36,52,'爆米花連打','大羊爆開再連點，接著順箭頭滑過整排。'],
  [72,114,'中段接唱','跟著白羊輪流點。兩隻橘羊一起按住一拍，看到「放！」就鬆手，再接三聲短鼾。']],
 [[78,108,'連號滑音','從左到右是 45 到 48 號。看到粉紅羊就順著箭頭滑。'],
  [202,230,'急診叫號','先看數字找到人。紫羊往上撥，橘羊按到「放！」。']]
];

// 端點用譜面拍數儲存。畫面從第一拍開始數，結束滑桿含當拍。
export const lengths=[0,192,160,200,358,318,105,213,265];
const lastPhrase=[0,156,128,148,306,276,83,171,223];
fill(passages,'passages',null);fill(lengths,'beats',100);fill(lastPhrase,'last',80);
for(const n of STAGES)
  passages[n].push([lastPhrase[n],lengths[n],'自由選段','拖動起訖拍。遇到長音或滑音會保留完整手勢。']);

export function passageNotes(chart,first,last){
  // 先將同一筆滑音和跨拍手勢視作一段。只在端點切到手勢時向外移動。
  let from=first,until=last,sw=null;
  const spans=[];
  for(const [b,ty,,d,,,k] of chart){
    if(ty==='sw'){
      if(!k||!sw){sw=[b,b];spans.push(sw)}
      sw[1]=b+.01
    }else if(d>0)spans.push([b,b+d])
  }
  if(!chart.some(([b])=>from<=b&&b<until)){
    const q=chart.find(([b])=>b>=from)||chart.at(-1);
    from=Math.min(from,q[0]);until=Math.max(until,q[0]+1)
  }
  for(let i=spans.length-1;i>=0;i--){
    const [a,b]=spans[i];if(a<from&&b>from)from=a
  }
  for(const [a,b] of spans)if(a<until&&b>until)until=Math.ceil(b);
  return {notes:chart.filter(([b])=>from<=b&&b<until),until}
}
