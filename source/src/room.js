import {fill,TOUR,LAST,isTour} from './tour.js';
// 舞台旁的碎念譜。每一欄都是一個需要命中的拍點，沒有播放整段的計時器。
// [原音索引，顯示短句，句內起點，句內終點，聲像，音量]。在自然停頓切句，人物不變調。
export const words = {
  trainBeat:['car_s3','終點站到了',.015,1.015,-.32,1.06],
  trainDrop:['car_s3','到、到',.49,.91,.26,.92],
  trainSleep:['car_s2','繼續睡！',2.83,3.7,-.26,1.03],
  liveYan:['yan_q1','誰在打呼？',.01,.98,-.35,.88],
  liveSir:['hu2_o1','報告班長',.01,.6,.26,1.26],
  liveYou:['hu2_o1','是您！',1.18,1.69,.26,1.32],
  snoring:['me_g4','打呼？',.01,.72,-.31,1.13],
  whatNote:['me_g4','什麼音？',1.76,2.66,.1,1.01],
  quietHat:['jing_q1','噓！',.06,.23,-.36,1.12],
  quietBrush:['jing_q1','噓——',.044,.56,.41,1.14],
  reelLeft:['nar_title','打呼',.01,.53,-.42,1.11],
  reelRight:['nar_title','打呼',.01,.53,.42,1.08],
  trailer:['nar_title','交響樂團！',.72,1.59,.04,1.13],
  boss:['fan_z1','老闆！',.21,.68,-.42],
  rice:['fan_z1','滷肉飯',.84,1.45,-.42],
  moreRice:['fan_z1','加飯！',1.59,2.05,-.38],
  chicken:['fan_z3','那隻雞腿',.015,.78,-.4],
  mine:['fan_z3','是我的！',.83,1.43,-.40],
  queue:['xia_z2','在排隊！',.82,1.65,.45],
  terminal:['car_s3','終點站到了',.02,1.03,.12,.94],
  wake:['car_s3','請叫醒',1.72,2.42,.12,.94],
  neighbor:['car_s3','您的鄰居',2.8,3.64,.12,.94],
  threeStops:['du_o1','我三站之前就該下車了！',.01,1.64,.23,.98],
  whoSnored:['yan_q1','誰在打呼？',.01,.98,.09,.78],
  him:['fang_z3','是他！',.17,.79,.40,1.24],
  sir:['hu2_o1','報告班長',.01,.57,-.45,1.20],
  youSir:['hu2_o1','是您！',1.18,1.69,-.42,1.22],
  meSir:['yan_o2','我？',.19,.74,.10,1.02],
  screen:['ba_z2','電視',.015,.58,-.42],
  keepOn:['ba_z2','不要關！',.84,1.45,-.42],
  stillHere:['ba_z2','我有在看！',1.46,2.4,-.42],
  allSlept:['news_h1','全場睡著',.015,.92,.4,.83],
  standing:['news_h1','指揮站著！',.98,1.90,.4,.83],
  dishes:['ma_z1','碗洗了沒有？',.20,1.22,-.17],
  stars:['yu_o1','三顆星',.02,.70,-.5,.92],
  middle:['yu_o1','中間',1.6,2.23,-.46,.91],
  dull:['yu_o1','有點悶。',3.03,3.73,-.46,.96],
  folks:['me_e3','各位！',.01,.45,.14],
  dontWake:['me_e3','不要醒來',1.36,2.48,.16,1.1],
  library:['jing_q3','圖書館',.01,.84,.30],
  noBeds:['jing_q3','不是臥室！',1.43,2.28,.30],
  save1:['lun_z3','存檔',.01,.54,.09,.89],
  save2:['lun_z3','存檔',.74,1.33,.09,.89],
  save3:['lun_z3','存檔！',1.68,2.25,.09,.89],
  nextPlease:['mian_z1','下一位……',.02,.7,-.26,1.07],
  cured:['hao_o2','都好了？',.01,.70,.34,.81],
  callWho:['hao_o2','那我要叫誰？',.86,2.39,.34,.86],
  mo:['hao_o1','莫眠',1.39,2.06,.34,.96],
  mister:['hao_o1','先生！',2.32,3.01,.34,.96],
  doctor:['me_j7','醫生？',.015,.76,-.18],
  dreaming:['me_j9','是夢話。',.91,1.9,-.18],
  // 同一桶爆米花從點餐唱到破案。把「誰」切在氣口，「偷吃」和「我的」分給下一拍。
  salty:['mi_z1','鹹的',.025,.52,-.35,1.1],
  sweet:['mi_z1','甜的',.60,1.07,.35,1.12],
  both:['mi_z1','各一桶！',1.14,1.80,-.2,1.18],
  cola:['mi_z2','可樂',.01,.52,-.36,1.12],
  noIce:['mi_z2','去冰！',.94,1.68,.27,1.54],
  refill:['mi_z3','可以續嗎？',.63,1.48,-.21,1.12],
  whoLeft:['mi_w','誰？',.01,.28,-.49,1.23],
  whoRight:['mi_w','誰？',.01,.28,.49,1.12],
  stole:['mi_w','偷吃',.42,.831,-.20,1.29],
  my:['mi_w','我的',.839,1.055,-.15,1.33],
  corn:['mi_w','爆米花！',1.058,1.73,-.09,1.16],
  suspect:['bian_o1','兇手',.54,.968,.34,1.42],
  whoDid:['bian_o1','是誰？',.97,1.535,.34,1.36],
  thatGuy:['ao_i4','他！',.015,.34,.44,1.11],
  offTarget:['ao_i4','射歪了！',.56,1.42,.44,1.18],
  chance:['nar_v4','只有一次機會！',.93,2.015,0,1.16],
  credits:['yu_w','片尾',.015,.485,-.42,1.1],
  bonus:['yu_w','有彩蛋嗎？',.89,1.90,-.42,1.1],
  out1:['dan_s1','散場了！',.01,.54,.28,1.06],
  out2:['dan_s1','散場了！',.54,1.22,-.28,1.06],
  carry:['dan_s1','人也帶走！',2.53,3.48,0,1.08],
  eyes:['bian_o2','我閉著眼睛',.55,1.39,.15],
  watch:['bian_o2','看！',1.42,1.78,.14],
  sleepless:['me_a1','都沒睡！',2.81,3.62,-.40,1.10],
  attention:['yan_o3','全體都有！',.02,.955,.14,.81],
  roll:['yan_q2','通通',.024,.67,.05,.86],
  orders:['yan_q2','給我睡好！',.898,1.851,.05,.88],
  station:['cai_w','到哪',.025,.335,-.22,.88],
  turnOff:['ba_o1','誰關',.02,.44,-.45,.98],
  together:['me_e7','一起',.015,.37,.05,.96],
  read:['wen_o1','我看',.025,.35,-.37,.86],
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
  did:['lei_w','你是不是',.02,.72,.44,1.24],
  doze:['lei_w','睡著了！',.82,1.71,.44,1.17],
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
   [150,'enough'],[152,'hmm'],[154,'meal'],[174,'time'],[175,'time'],[176,'meal'],
   [178,'he'],[180,'asleep'],[182,'hmm'],[183,'he'],[184,'asleep'],[186,'sleepless']],
  [[16,'where'],[17.5,'again'],[21,'class'],[48,'where'],[49.5,'again'],[51,'where'],[52,'again'],[54,'class'],
   [70,'tunnel'],[77,'lights'],[79,'snooze'],[93,'where'],[94,'again'],[96,'snooze'],
   [108,'station'],[109,'station'],[110,'where'],[112,'past'],[114,'oops'],
   [138,'station'],[139,'station'],[141,'where'],[142,'again'],[144,'oops'],[146,'past']],
  [[12,'count'],[14,'one'],[15,'two'],[16,'yes'],[29,'no'],
   [60,'count'],[62,'one'],[64,'two'],[93,'count'],[96,'one'],[98,'two'],[100,'yes'],
   [120,'roll'],[122,'orders'],[126,'yes'],[153,'count'],[156,'one'],[158,'one'],[160,'two'],[162,'one'],[164,'two'],[169,'no'],[172,'yes'],[174,'no'],[176,'yes'],[178,'no']],
  [[24,'loud'],[62,'gas'],[66,'tv'],[90,'complain'],[94,'clock'],[140,'loud'],[144,'gas'],[148,'tv'],
   [206,'kid'],[212,'loud'],[234,'complain'],[238,'clock'],[276,'gas'],[280,'kid'],[286,'tv'],
   [292,'turnOff'],[294,'turnOff'],[296,'tv'],[304,'gas'],[308,'kid'],
   [312,'complain'],[316,'clock'],[322,'loud'],[330,'turnOff'],[331,'turnOff'],[334,'tv']],
  [[4,'tuba'],[6,'join'],[34,'winds'],[36,'join'],[66,'tuba'],[68,'join'],[98,'winds'],[100,'join'],
   [128,'all'],[136,'join'],[156,'tuba'],[158,'winds'],[160,'join'],[204,'all'],[208,'sleep'],
   [244,'winds'],[246,'join'],[248,'join'],[270,'all'],[274,'sleep'],[282,'tuba'],[284,'join'],[286,'winds'],[288,'join'],[290,'join'],
   [296,'all'],[300,'together'],[302,'sleep']],
  [[12,'page'],[13,'soft'],[14.5,'shh'],[15.5,'shh'],[28,'done'],[29.5,'first'],[33,'shh'],
   [43,'shh'],[45,'page'],[46,'soft'],[55,'drool'],[56,'wipe'],[65,'page'],[66,'page'],[67,'soft'],
   [70,'shh'],[74.5,'read'],[75,'read'],[75.5,'done'],[77,'first'],[84,'done'],[85,'first'],[87,'shh'],[95,'shh'],[95.5,'shh'],[97,'first'],[98.5,'page'],[99.5,'soft'],[101,'shh']],
  [], // 電影院的分句與字幕共用下方的拍點
  [[70,'which'],[72,'eight'],[74,'which'],[76,'eight'],[78,'wait'],[92,'expired'],[96,'rebook'],
   [106,'wait'],[108,'eight'],[126,'shot'],[174,'wait'],[186,'expired'],[188,'rebook'],
   // 同一串答數分給不同人。兩個長音讓角色開口，等下一個命中才接下一句。
   [198,'time'],[202,'which'],[206.5,'attention'],[210.5,'one'],[212,'two'],[216,'eight'],
   [232,'where'],[240,'shh'],[243,'awake'],[246,'tv'],[252,'all'],[256,'sleep']],
].map(row=>new Map(row));

// 接話採用四份譜共有的拍點。樂手的原先夢話和巡房指令有優先權。
fill(noises,'noise',null);
const skits=[null,
  [[38,'boss'],[40,'rice'],[42,'moreRice'],[44,'moreRice'],[108,'chicken'],[110,'mine'],[112,'queue'],[114,'moreRice']],
  [[80,'wake'],[82,'neighbor'],[84,'threeStops'],[124,'terminal'],[126,'oops'],[128,'past'],[86,'trainBeat'],[89,'trainDrop'],[90,'trainDrop'],[91,'trainSleep']],
  [[54,'him'],[102,'whoSnored'],[106,'sir'],[108,'youSir'],[110,'meSir']],
  [[68,'allSlept'],[72,'liveYan'],[75,'liveSir'],[78,'liveYou'],[96,'screen'],[98,'screen'],[100,'keepOn'],[104,'allSlept'],[108,'stillHere'],[112,'standing'],[116,'dishes'],
   [252,'screen'],[254,'keepOn'],[258,'stillHere'],[262,'allSlept'],[266,'standing']],
  [[106,'snoring'],[110,'whatNote'],[182,'stars'],[184,'middle'],[186,'dull'],[188,'winds'],[190,'join'],[192,'stars'],
   [230,'folks'],[232,'dontWake'],[236,'stars'],[238,'stars'],[240,'join']],
  [[34.5,'quietHat'],[35,'quietHat'],[35.5,'quietBrush'],[36.5,'quietHat'],[37,'quietHat'],[37.5,'quietBrush'],[20,'library'],[21,'noBeds'],[22,'shh'],[58,'save1'],[60,'save2'],[64,'save3'],[68,'shh']],
  [],
  [[98,'nextPlease'],[100,'nextPlease'],[112,'doctor'],[116,'dreaming'],
   [172,'cured'],[176,'callWho'],[182,'mo'],[184,'mister']]
];
fill(lines,'words',()=>new Map());fill(skits,'skits',[]);
for(let song=1;song<9;song++)
  for(const [beat,key] of skits[song])lines[song].set(beat,key);

// 每段一行。字幕跟著玩家點到的字換色，不能把下一句提早放出來。
const cinema=[
  [[16,'salty'],[18,'sweet'],[20,'both']],
  [[28,'cola'],[29,'noIce']],
  [[32,'salty'],[33,'sweet'],[34,'both']],
  [[36,'refill']],
  [[44,'whoLeft'],[44.5,'whoRight'],[45,'stole'],[46,'my'],[46.5,'corn']],
  [[50,'suspect'],[52,'whoDid'],[54,'awake']],
  [[62,'did'],[64,'doze']],
  [[66,'eyes'],[68,'watch']],
  [[76,'summer'],[78,'chance']],
  [[80,'reelLeft'],[81.5,'reelRight'],[84,'trailer']],
  [[99,'movie'],[100,'stars'],[101,'middle'],[102,'dull']],
  [[114,'arrow'],[118,'fruit'],[120,'corn']],
  [[123,'thatGuy'],[124,'offTarget']],
  [[146,'whoLeft'],[148,'whoRight'],[149,'stole'],[150,'my'],[152,'corn']],
  [[154,'suspect'],[156,'whoDid'],[158,'thatGuy'],[160,'awake']],
  [[168,'salty'],[170,'sweet'],[172,'both']],
  [[176,'refill']],
  [[192,'credits'],[194,'bonus']],
  [[198,'out1']],[[206,'out2'],[208,'carry']]
];
export const captions=new Map();
for(const row of cinema){
  const text=row.map(([,key])=>words[key][1]);
  row.forEach(([b,key],i)=>{
    lines[7].set(b,key);
    const gap=row[i+1]?.[0]-b;
    captions.set(b,{text,i,until:gap<=2?row[i+1][0]:b+1})
  })
}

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
// 以共通拍點安排物件的獨奏。沒命中就留白，節拍和原本譜面照走。
const breaks=[
  {},
  {12:'creak',28:'steam',38:'creak',42:'creak',60:'steam',72:'creak',80:'steam',104:'creak',108:'steam',132:'tri',144:'creak',156:'steam',164:'tri',182:'creak',188:'tri'},
  {14:'rail',24:'door',26:'hiss',28:'rail',34:'rail',44:'rail',58:'door',60:'hiss',64:'rail',78:'rail',82:'rail',90:'rail',100:'door',102:'hiss',116:'rail',122:'tri',126:'rail',140:'door',145:'rail',149:'hiss',152:'tri'},
  {8:'locker',10:'tin',14:'locker',16:'tin',30:'locker',32:'tin',56:'locker',58:'tin',62:'locker',64:'tin',88:'boots',92:'locker',96:'tin',98:'locker',120:'locker',124:'tin',138:'tri',156:'locker',158:'tin',160:'locker',162:'tin',164:'boots',180:'tri'},
  {20:'remote',28:'remote',32:'remote',48:'bark',52:'yip',58:'remote',72:'bark',74:'yip',86:'remote',112:'remote',118:'yip',126:'bucket',128:'bucket',152:'remote',160:'bark',171:'yip',176:'bark',181:'yip',192:'tri',220:'remote',238:'remote',260:'bark',270:'yip',286:'remote',300:'bark',302:'yip',312:'bucket',316:'bucket',324:'bark',326:'yip',334:'remote',340:'tri',346:'yip'},
  {8:'stick',10:'stick2',12:'cough',18:'throat',26:'seat',30:'stick',32:'stick',44:'cough',46:'throat',56:'seat',70:'stick',78:'cough',82:'throat',96:'stick',112:'seat',116:'bucket',122:'cough',124:'throat',144:'tri',156:'stick',158:'stick2',160:'stick',170:'cough',172:'throat',174:'cough',182:'seat',202:'stick',234:'cough',236:'throat',244:'stick',248:'stick',266:'seat',278:'tri',288:'stick',290:'stick',296:'stick2',310:'tri'},
  {4:'keys',6:'type',12:'stamp',20:'type',22:'keys',28:'stamp',42:'tri',56:'keys',58:'type',60:'stamp',62:'keys',63:'type',64:'keys',68:'stamp',70:'tri',74.5:'type',75:'type',77:'stamp',80.5:'tri',84:'keys',85:'stamp',86:'type',89:'keys',89.5:'type',91:'stamp',95:'keys',97:'stamp',103:'tri'},
  {8:'reel',12:'bucket',16:'corn0',18:'corn1',20:'bucket',22:'crunch',26:'reel',30:'sip',31:'gulp',34:'bucket',38:'corn2',48:'crunch',49:'gulp',53:'bucket',60:'buzz',69:'bucket',78:'sip',80:'gulp',86:'buzz',100:'bucket',106:'reel',118:'corn1',120:'corn3',126:'bucket',140:'crunch',144:'bucket',152:'gulp',158:'bucket',164:'sip',174:'bucket',180:'bucket',190:'buzz',198:'corn0',206:'tri'},
  {18:'pulse',20:'pulse',26:'bulb',28:'hiss',34:'pulse',36:'pulse',44:'bell',62:'bulb',64:'bulb',66:'hiss',70:'bell',74:'bell',82:'pulse',84:'pulse',98:'bulb',100:'hiss',106:'bell',116:'pulse',118:'pulse',124:'bulb',130:'hiss',142:'tri',158:'pulse',160:'pulse',170:'bulb',172:'bulb',174:'hiss',186:'bell',194:'pulse',196:'pulse',198:'creak',202:'bell',206.5:'locker',210.5:'boots',212:'boots',216:'pulse',224:'pulse',232:'rail',240:'flip2',243:'bucket',246:'remote',252:'stick',256:'tri',258:'pulse'}
];
fill(patterns,'pattern',{});fill(breaks,'breaks',{});
export function accent(song,b,level){
  if(breaks[song]?.[b])return breaks[song][b];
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
