// 舞台旁的碎念譜。每一欄都是一個需要命中的拍點，沒有播放整段的計時器。
// [原音索引，顯示短句，句內起點，句內終點，聲像，音量]。在自然停頓切句，人物不變調。
export const words = {
  time:['zhen_w','幾點了？',.02,.55,.08],
  hmm:['fan_w','嗯？',.015,.31,-.40],
  meal:['fan_w','吃飯了？',.50,1,-.40],
  market:['zhen_w','市場開了沒？',.78,1.62,.08],
  enough:['me_p11','夠了！',.02,.49,0],
  tune:['xia_o2','音準',.02,.75,.42],
  nice:['xia_o2','不錯耶！',1.05,1.84,.42],
  he:['fan_o3','他',.02,.35,-.36],
  asleep:['fan_o3','睡著了',.73,1.23,-.36],
  where:['cai_w','到哪裡了？',.02,.66,-.28],
  again:['cai_w','到哪裡了？',.91,1.59,-.28],
  class:['du_w','下課了嗎？',.025,.69,.23],
  tunnel:['car_s2','前方隧道',.02,1.02,.12],
  lights:['car_s2','請關燈',1.73,2.48,.12],
  snooze:['car_s2','繼續睡',2.85,3.70,.12],
  oops:['lai_o1','糟糕！',.02,.54,-.42,.84],
  past:['lai_o1','坐過站了！',.55,1.41,-.42,.84],
  count:['meng_w','答數！',.02,.58,.16,.85],
  one:['meng_w','一！',1.17,1.53,.16,.83],
  two:['meng_w','二！',1.92,2.27,.16,.83],
  yes:['hu_w','有！',.015,.56,-.42,.86],
  no:['fang_w','不是我！',.44,1.15,.42],
  loud:['ba_w','誰在吵！',.015,1.04,-.45],
  gas:['ma_w','瓦斯關了沒？',.015,.81,-.20],
  tv:['ba_o1','誰關我電視！',.02,1.42,-.45],
  kid:['jie_w','小孩哭了嗎？',.02,1.18,.23],
  complain:['lin_s1','吵死了！',.02,.88,.48,.82],
  clock:['lin_s1','幾點了啊！',1.19,1.94,.48,.82],
  tuba:['me_e4','低音號',.015,.86,0],
  winds:['me_e5','木管',.015,.47,0],
  join:['me_e5','進來',.73,1.16,0],
  all:['me_e6','全部的人',.02,1.14,0],
  sleep:['me_e7','一起睡！',.015,.73,0,.89],
  shh:['jing_q1','噓——',.02,.59,.30],
  page:['jing_q2','翻書',.035,.69,.30],
  soft:['jing_q2','小聲一點',.78,1.58,.30],
  drool:['jing_q4','口水',.015,.62,.30],
  wipe:['jing_q4','擦一擦',1.14,1.99,.30],
  done:['wen_o1','我看完了！',.02,.64,-.44,.86],
  first:['wen_o1','第一頁',1.28,1.8,-.44,.86],
  summer:['nar_v1','這個夏天',.02,.79,0],
  arrow:['nar_v2','一支箭',.02,.62,0],
  fruit:['nar_v3','一顆',.02,.56,0],
  apple:['nar_v3','蘋果',.81,1.40,0],
  popcorn:['mi_o1','我的爆米花呢？',.015,1.10,-.2],
  did:['lei_w','你是不是',.02,.72,.44],
  doze:['lei_w','睡著了！',.82,1.71,.44],
  awake:['bian_w','我沒睡！',.015,.70,.12,.95],
  movie:['me_i6','好看嗎？',.02,.75,0],
  which:['ao_j1','你掛幾號？',.02,.57,-.30],
  eight:['me_j2','八十八',.02,.70,0],
  wait:['hou_w','到我了沒？',.015,.67,-.46],
  expired:['hao_q1','過號',.02,.51,.36],
  rebook:['hao_q1','請重掛',.64,1.42,.36],
  shot:['liu_w','我不要打針！',.02,1.18,.45],
};

// 每一段只取單次聲響，長度以秒計。音高和播放速度保持原樣。
export const noises = [null,
  ['hut',3.41,.14,1.35],['train',1.85,.25,.49],null,['home',1.58,.14,1.73],
  null,['lib',2.55,.16,1.62],['cine',1.5,.22,1.83],['clinic',1.58,.15,1.82],
];
// 同一句先照常講，第二輪把原來的停頓換成切分，最後讓另一個人接錯話。
const lines = [
  [],
  [[16,'time'],[18,'hmm'],[20,'meal'],[49,'time'],[50,'time'],[51,'market'],[53,'meal'],
   [85,'tune'],[87,'nice'],[121.5,'time'],[123,'hmm'],[124,'meal'],[146,'time'],[147,'time'],[149,'enough'],
   [178,'he'],[180,'asleep']],
  [[16,'where'],[17.5,'again'],[21,'class'],[48,'where'],[49.5,'again'],[51,'where'],[52,'again'],[54,'class'],
   [70,'tunnel'],[77,'lights'],[79,'snooze'],[93,'where'],[94,'again'],[96,'snooze'],
   [141,'where'],[142,'again'],[144,'oops'],[146,'past']],
  [[12,'count'],[14,'one'],[15,'two'],[16,'yes'],[29,'no'],
   [60,'count'],[62,'one'],[64,'two'],[93,'count'],[96,'one'],[98,'two'],[100,'yes'],
   [158,'one'],[160,'two'],[162,'one'],[164,'two'],[169,'no']],
  [[24,'loud'],[62,'gas'],[66,'tv'],[90,'complain'],[94,'clock'],[140,'loud'],[144,'gas'],[148,'tv'],
   [206,'kid'],[212,'loud'],[234,'complain'],[238,'clock'],[276,'gas'],[280,'kid'],[286,'tv'],
   [312,'complain'],[316,'clock'],[322,'loud']],
  [[4,'tuba'],[6,'join'],[34,'winds'],[36,'join'],[66,'tuba'],[68,'join'],[98,'winds'],[100,'join'],
   [128,'all'],[136,'join'],[156,'tuba'],[158,'winds'],[160,'join'],[204,'all'],[208,'sleep'],
   [244,'winds'],[246,'join'],[248,'join'],[270,'all'],[274,'sleep'],[298,'all'],[302,'sleep']],
  [[12,'page'],[13,'soft'],[14.5,'shh'],[15.5,'shh'],[28,'done'],[29.5,'first'],[33,'shh'],
   [43,'shh'],[45,'page'],[46,'soft'],[55,'drool'],[56,'wipe'],[65,'page'],[66,'page'],[67,'soft'],
   [70,'shh'],[84,'done'],[85,'first'],[87,'shh'],[98.5,'page'],[99.5,'soft'],[101,'shh']],
  [[8,'summer'],[25,'arrow'],[32,'fruit'],[34,'apple'],[48,'popcorn'],[62,'did'],[64,'doze'],[66,'awake'],[68,'awake'],
   [76,'awake'],[99,'movie'],[101,'awake'],[118,'fruit'],[120,'apple'],[124,'popcorn'],
   [154,'did'],[156,'doze'],[158,'awake'],[188,'movie'],[190,'awake'],[192,'awake']],
  [[70,'which'],[72,'eight'],[74,'which'],[76,'eight'],[78,'wait'],[92,'expired'],[96,'rebook'],
   [106,'wait'],[108,'eight'],[126,'shot'],[174,'wait'],[186,'expired'],[188,'rebook'],
   [206.5,'which'],[208,'eight'],[210.5,'which'],[212,'eight'],[216,'wait'],[248,'which'],[250,'eight'],
   [252,'eight'],[256,'shot']],
].map(row=>new Map(row));

// 按下一拍才敲一下。四分拍、反拍與重音由各關原譜選定，不增加新操作。
const patterns = [
  {},
  {0:'knock',2:'stir',5.5:'foot0',6:'knock'},
  {0:'foot1',1:'tock',2:'foot1',3.5:'torch',4:'foot1',5:'tock',6:'foot0',7:'tock'},
  {0:'foot1',2:'foot0',4:'boots',6:'foot0'},
  {0:'foot1',2:'snap',4:'foot0',6:'snap'},
  {0:'stamp',2:'snap',4:'tock',6:'snap'},
  {0:'tock',1.5:'flip2',3.5:'paper',4:'tock',6.5:'flip2'},
  {0:'reel',1.5:'corn0',2:'corn1',4:'crunch',6:'corn3'},
  {0:'stamp',2:'tock',4:'snap',6:'tock'},
];
export function cue(song,b){
  return lines[song]?.get(b)
}
export function accent(song,b,level){
  if(!patterns[song]||b<8||song===3&&b>=186||song===6&&b>=43&&b<=55||
     song===4&&b<=48||song===8&&b<48)return;
  // 留出一半樂句給原來的呼嚕。後半場加反拍，每八拍仍留一口空氣。
  const k=b%8;
  if(song===2&&[105,106,107].includes(b))return b===106?'room':'tock';
  if([1,2,4,6,7,8].includes(song)&&k===0&&Math.floor(b/8)%2===song%2)return 'room';
  if(song===6&&b>=64&&b<72)return b%2?'tock':'flip2';
  if(song===7&&b>=168&&b<174)return b%1===0?'corn2':b%1===.5?'corn1':null;
  if(song===4&&b>=304&&b<336)return b%2===0?patterns[4][k]:null;
  if((Math.floor(b/8)+song)%2===0||k>4&&level<50)return;
  return patterns[song][k]
}
