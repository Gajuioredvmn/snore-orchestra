import {fill,TOUR,LAST,isTour} from './tour.js';
// 觀眾席小劇場。沿用每個座位原來的羊和燈色，角色從自己的座位起身。
// 座標 x、y 是舞台寬高的比例，尺寸用舞台寬計。畫在真人及所有操作提示後面。
import { T, V, M2, PA } from './gl.js';
import { cl, sm, mix } from './rig.js';
import seats from './seats.json';
import { propAtlas } from './props.js';

const { sin, cos, PI } = Math,
  tau = PI * 2;
const texts = [
  ['一張票，謝謝。', '喂？超好看！', '我只揪一隻喔。', '你揪了整排？！'],
  ['幫我留兩個位子！', '就兩個喔？', '兩個家族啦！', '裡面再擠一下！'],
  ['班長來了！', '全體裝睡…', '誰還在拍照？！', '班長睡了！繼續！'],
  ['我帶了點心。', '這叫點心？', '總舖師，上菜！', '再加開兩桌！'],
  ['安可！安可！', '我有話要說…', '嫁給我咩？', '我願意咩！'],
  ['圖書館要安靜。', '那就小聲結婚。', '新娘進場！', '捧花是我的！'],
  ['拍張婚紗照！', '親友先讓一下！', '看鏡頭，笑一個！', '舅舅，你擋到了！'],
  ['全家福，來！', '後排不要擠！', '新人跑去哪了？', '怎麼又是舅舅！'],
].flat();
// 保留四句原本的對話，在兩句之間插入兩隻羊的進展及謝幕笑點。
const extraLines = [
  '這邊有人坐嗎？',
  '咦？你也愛聽？',
  '手借我牽一下…',
  '班長！快放手！',
  '親家，初次見面！',
  '這桌我請！',
  '度蜜月去囉！',
  '啊？又回到這？',
  '一台嬰兒車！',
  '誰說只有一台？',
  '整排都是我們家！',
  '舅舅，別再擠囉！',
  '你願意嗎？',
  '呼嚕……算願意嗎？',
];
const bows = [
  ['只剩一個位子。', '擠一擠就好啦！'],
  ['別讓人發現喔。', '誰牽到我阿嬤！'],
  ['班長回頭了！', '他睡了！牽起來！'],
  ['親家，乾杯！', '再來三百桌！'],
  ['戒指會不會太小？', '這是游泳圈吧！'],
  ['接好捧花！', '下一個換舅舅！'],
  ['蜜月第一站…', '怎麼又是這一排！'],
  ['舅舅，幫忙顧一下！', '整車都叫我舅公！'],
];
const reactions = {
  perfect: '好聽到站起來了！',
  miss: '剛剛那聲是誰？',
  leave: '外套拿了，走！',
  refund: '退票！我自己也會打呼！',
  return: '等等！又好聽了！',
  chairs: '椅子也舉起來！',
  search: '查一下…打呼會破音嗎？',
  route: '查一下…附近耳鼻喉科',
  filming: '再來一次！沒按到錄影！',
  scalp: '黃牛票！賣三倍啦！',
  plugs: '耳塞！第二耳半價！',
};
fill(bows, 'bow', ['好聽！', '再來一首！']);
texts.push(...extraLines, ...bows.flat().filter(Boolean), ...Object.values(reactions));
// 同一隻青帽羊的八集短劇，專挑兩段主線之間出場，第三關和原本的巡房橋段合演。
const episodes = [
  null,
  [91, 112, '前面那位…', '舅舅！你擋到了！'],
  [89, 107, '這次我有備而來。', '你帶椅子上車？！'],
  [166, 187],
  [200, 228, '借過，雞排來了！', '加辣的舉蹄！'],
  [181, 201, '掌聲謝謝贊助商！', '雞排這麼好賺？！'],
  [76, 83, '外燴也包給你？', '小聲一點，上菜！'],
  [129, 154, '爆米花，買大桶…', '送一隻舅舅！'],
  [177, 210, '從前我看不到戲…', '現在整間是我的！'],
];
for (const [, , ...lines] of episodes.slice(1)) texts.push(...lines);
fill(episodes, 'episode', [1e6, 1e6 + 1]);
for (const s of Object.values(TOUR)) texts.push(...s.sheep.map((x) => x[2]));
function role({ n, b }) {
  const [start, end] = episodes[n];
  return windowAt(b, start, end, (end - start) * 0.115);
}
function series(st) {
  const { b, n, hit, motion } = st;
  const [start, end, setup, payoff] = episodes[n],
    t = (b - start) / (end - start);
  const rise = sm(0.09, 0.41, t),
    action = sm(0.31, 0.53, t),
    fling = arc(action) * motion;
  const step = motion * (0.01 * Math.sin(2.27 * b) + hit * 0.011),
    bob = motion * 0.093 * Math.sin(1.51 * b);
  const h = n === 5 ? 0.213 : 0.326;
  const standard = Math.min(1, 0.516 / V.a);
  const cap = (x, y, z, a, k = 1, hat = 'cap') => {
    const w = z * standard;
    actor(st, 0, x, y, w, a, k);
    const lift = w * V.a;
    prop('tie', x, y + lift * 0.151, w * 0.335, -0.19, k);
    prop(
      hat,
      x + w * a * 0.4,
      y - lift * (hat === 'chef' ? 0.696 : hat === 'crown' ? 0.656 : 0.569),
      w * (hat === 'chef' ? 0.91 : 0.84),
      a - 0.11,
      k,
    );
  };
  const uncle = (x, y, z, r, k = 1) => actor(st, 2, x, y, z * standard, r, k, 'uncle');
  // 演員在後排入鏡，招牌永遠避開下半部的操作區。
  prop('shade', 0.5, h, n === 5 ? 1.23 : 1.36, 0, 0.94, n === 5 ? 0.635 : 1.09);
  if (n === 1) {
    const lean = sm(0.17, 0.52, t),
      pivot = sm(0.66, 0.88, t);
    const dx = 0.5 - 0.205 * lean + 0.052 * pivot;
    prop('seat', 0.5, h + 0.034, 0.455, 0.017);
    cap(dx, h - 0.016 - step, 0.231, -0.25 * lean + 0.189 * pivot + bob);
    const ux = 0.51 + 0.1 * lean + 0.06 * pivot;
    uncle(ux, h + 0.062 + 0.8 * step, 0.292 + 0.048 * action, -0.12 * action - 0.18 * pivot - bob);
    chain(ux + 0.076, h + 0.086, ux + 0.169, h + 0.031 + step, 0.045);
    prop('camera', ux + 0.142, h + 0.006 + step, 0.153, 0.238);
    prop('flash', ux + 0.19, h - 0.007 + step, 0.264, 0.07, bell(t - 0.78, 0.038) * motion);
    prop('clap', dx - 0.132, h - 0.083 - step, 0.115, -0.44, action);
  } else if (n === 2) {
    const leap = sm(0.34, 0.56, t),
      settle = sm(0.7, 0.88, t),
      angle = (1 - action) * -0.78;
    const x = 0.384 - 0.192 * (1 - rise) + 0.028 * settle;
    const y = h + 0.011 - 0.052 * arc(leap) * motion - 0.015 * leap - step * 0.47;
    prop('fold', x - 0.131 * (1 - action), h + 0.05 - 0.036 * fling, 0.31, angle, 1, 0.326 * standard);
    cap(x, y + 0.105 * (1 - leap), 0.21, 0.14 + bob - 0.18 * fling);
    const ux = 0.731,
      uy = h + 0.071 - 0.038 * fling + 0.38 * step;
    uncle(ux, uy, 0.228, 0.36 * action + bob);
    chain(ux - 0.051, uy + 0.018, 0.578, uy - 0.028, 0.037);
    prop('invite', 0.581, uy - 0.039, 0.12, -0.21);
    prop('clap', ux + 0.109, uy - 0.061, 0.119, 0.638, action);
  } else if (n === 3) {
    const duck = st.hush,
      x = 0.403 - 0.065 * duck;
    const y = h + 0.024 + 0.038 * duck - step;
    cap(x, y, 0.271, 0.09 + bob);
    const k = sm(0.07, 0.257, t),
      py = y + 0.025 - 0.043 * k;
    for (const d of [-1, 1]) chain(x + d * 0.068, y + 0.029, x + d * 0.097, py + 0.008, 0.027);
    prop('scope', x + bob * 0.183, py, 0.226, 0.095 + bob, 1, 0.207 * standard);
    const ux = 0.737,
      uy = h + 0.045 + 0.03 * duck + step;
    uncle(ux, uy, 0.23, -0.24 + bob);
    prop('camera', ux - 0.062, uy + 0.039, 0.16, -0.2);
    prop('flash', ux - 0.009, uy + 0.004, 0.29, 0.09, motion * bell(b - 180.5, 0.31));
  } else if (n === 4) {
    const x = 0.419 - 0.412 * (1 - rise),
      y = h + 0.027 - 0.056 * arc(rise) * motion;
    cap(x, y - 0.014 + step * 0.51, 0.208, 0.093 + bob, 1, 'cap');
    prop('stand', x, y, 0.571, -0.086 * arc(rise), 1, 0.731 * standard);
    for (let j = -1; j <= 1; j++) prop('chicken', x + 0.106 * j, y + 0.053 + 0.003 * j, 0.121, 0.11 * j);
    const ux = 0.788 - 0.085 * action,
      uy = h + 0.069 - 0.041 * fling + step;
    uncle(ux, uy, 0.219, -0.172 - bob);
    chain(ux - 0.051, uy + 0.014, ux - 0.08, uy - 0.022, 0.029);
    prop('chicken', ux - 0.088, uy + 0.013 - 0.039 * action, 0.157, -0.41);
    prop('hot', ux + 0.093, uy + 0.015 - 0.037 * action, 0.129, 0.21, action);
    for (let i = 0; i < 5; i++) {
      const q = sm(0.42 + i * 0.048, 0.52 + i * 0.048, t),
        u = 0.12 + i * 0.177;
      const z = h + 0.175 - 0.039 * q + 0.009 * sin(i + b) * motion;
      chain(u, z + 0.01, u - 0.018, z - 0.028 * q, 0.04, q);
    }
  } else if (n === 5) {
    const s = Math.min(1, 0.495 / V.a);
    cap(0.197, h + 0.02 - step * 0.52, 0.153, 0.22 + bob);
    uncle(0.804, h + 0.024 + step * 0.45, 0.159, -0.231 - bob);
    for (const d of [-1, 1]) {
      const x = 0.5 + d * 0.21;
      chain(0.5 + d * 0.269, h + 0.025, x, h + 0.001, 0.027);
      prop('chicken', 0.5 + d * 0.365, h + 0.049, 0.101, d * 0.24, rise);
    }
    prop('sponsor', 0.5, h + 0.113 * (1 - rise), 0.46 + 0.037 * fling, 0.18 * (1 - rise), rise, 0.298 * s);
    for (let j = 0; j < 3; j++) {
      const a = 0.5 + 0.22 * (j === 1 ? -1 : 1);
      prop(
        'flash',
        a,
        h + (j === 2 ? 0.034 : -0.024),
        0.14,
        0.12,
        action * (0.5 + 0.38 * sin(b + j * 2) * motion),
      );
    }
  } else if (n === 6) {
    const x = 0.378 - 0.31 * (1 - rise),
      y = h + 0.013 - 0.034 * arc(rise) * motion;
    prop('arch', 0.5, h, 0.675, 0, 1, 0.6 * standard);
    cap(x, y, 0.206, bob, 1, 'chef');
    const ux = 0.714 + 0.31 * (1 - rise);
    uncle(ux, y + 0.006 + step, 0.216, -0.24 - bob);
    prop('table', 0.51, h + 0.094, 0.454, -0.043);
    const q = sm(0.31, 0.627, t),
      dish = h + 0.06;
    prop('chicken', 0.501, dish - 0.033, 0.163, 0.04, q);
    prop('cloche', 0.505 - 0.295 * q, dish - 0.063 * arc(q) * motion - 0.036 * q, 0.271, -0.597 * q);
    prop('flash', 0.542, dish - 0.051, 0.183, 0.52, q * (0.625 + 0.35 * motion * sin(b * 3)));
    prop('toast', ux - 0.066, y + 0.027 + 0.025 * action, 0.101, -0.19);
  } else if (n === 7) {
    const leap = sm(0.34, 0.54, t);
    const x = 0.26 - 0.244 * (1 - rise),
      y = h + 0.039 - step;
    cap(x, y, 0.22, 0.23 + bob);
    prop('popcorn', x + 0.003, y + 0.064, 0.162, -0.079);
    const ux = 0.629,
      uy = h + 0.081 - 0.101 * leap - 0.022 * fling + 0.67 * step;
    uncle(ux, uy, 0.255 + 0.026 * fling, -0.21 * action + bob, leap);
    prop('popcorn', ux, h + 0.087 - 0.019 * fling, 0.327, 0.055 * fling, 1, 0.35 * standard);
    for (let j = 0; j < 20; j++) {
      const k = (t - 0.326 - j * 0.007) * 2.23;
      if (k < 0 || k > 1) continue;
      const side = j % 2 ? 1 : -1;
      const tx = ux + side * ((j % 7) * 0.043 + 0.183) * k;
      const ty = h + 0.045 - (0.107 + (j % 5) * 0.026) * arc(k) * motion + 0.061 * k;
      prop('kernel', tx, ty, 0.032 + (j % 3) * 0.016, k * tau * motion, sm(0.03, 0.19, k) * sm(1, 0.74, k));
    }
  } else {
    const y = h + 0.001,
      a = sm(0.26, 0.55, t);
    for (let j = 0; j < 6; j++) {
      const k = sm(0.12 + 0.04 * j, 0.29 + 0.04 * j, t);
      const px = 0.106 + 0.158 * j,
        sz = 0.21 + 0.031 * (j % 3);
      prop('tower', px, y + 0.074 - 0.038 * (j % 3) + 0.135 * (1 - k), sz, 0.003, k, 0.447 * k * standard);
    }
    cap(0.37, y + 0.045 - 0.077 * rise + step, 0.221, 0.177 + bob, 1, action > 0.5 ? 'crown' : 'cap');
    uncle(0.654, y + 0.028 - 0.042 * rise - step, 0.221, -0.168 - bob);
    prop('logo', 0.5, y + 0.073 + 0.155 * (1 - a), 0.618 + 0.04 * fling, (1 - a) * 0.105, a, 0.394 * standard);
    for (const side of [-1, 1]) {
      const py = y + 0.081 + 0.028 * sin(b * 0.75) * motion;
      prop('confetti', 0.5 + side * 0.324, y + 0.008, 0.361, b * 0.29 * motion, a);
      prop(side > 0 ? 'popcorn' : 'chicken', 0.5 + side * 0.363, py, 0.167, 0.2 * side, a);
      prop(
        'flash',
        0.5 + side * 0.265,
        y + 0.03,
        0.117,
        0,
        a * (0.66 + 0.31 * motion * sin(2 * b + side * 1.2)),
      );
    }
  }
  if (n !== 3)
    talk(st, t < 0.404 ? setup : payoff, t < 0.404 ? windowAt(t, 0, 0.404, 0.068) : sm(0.404, 0.493, t));
}

const propNames = [
  'arch',
  'aisle',
  'veil',
  'bouquet',
  'tripod',
  'cake',
  'ring',
  'invite',
  'phone',
  'table',
  'shades',
  'tie',
  'camera',
  'balloon',
  'flash',
  'heart',
  'seat',
  'coat',
  'mint',
  'peach',
  'stare',
  'peek',
  'flush',
  'bag',
  'hat',
  'palm',
  'pram',
  'canopy',
  'toast',
  'milk',
  'confetti',
  'pacifier',
  'popcorn',
  'clap',
  'wheel',
  'shade',
  'cap',
  'fold',
  'scope',
  'chicken',
  'stand',
  'sponsor',
  'chef',
  'cloche',
  'kernel',
  'tower',
  'logo',
  'crown',
  'hot',
];
// 從第一排的手機開始，這群觀眾把整個夜晚拍成一門生意。
const sideShow=[null,
  [56,69,'只拍一小段喔。','你開直播了啦！'],
  [108,121,'前排票！最後一張！','那是我的回程票！'],
  [152,161,'班長後援會集合！','手電筒照我這邊！'],
  [259,286,'雞排排這邊！','現在叫到八十八號！'],
  [239,257,'有人反對嗎？','我反對！沒吃到雞排！'],
  [89,97,'新郎，請吻新娘。','新郎，請先起床。'],
  [156,174,'今晚首映，婚禮實錄！','怎麼整部都拍到舅舅！'],
  [128,151,'一張票換一張股票！','夢境羊娛樂，明天上市！']
];
fill(sideShow,'sideShow',[1e6,1e6+1]);
for(const [, , ...lines] of sideShow.slice(1,9))texts.push(...lines);

function matinee(st){
  const {n,b,motion,hit}=st;
  const [start,end,first,last]=sideShow[n];
  const t=(b-start)/(end-start),x=sm(.32,.58,t),lift=arc(x)*motion;
  const y=n===5?.25:.322,scale=Math.min(1,.54/V.a);
  const bob=motion*.008*sin(PI*b);
  const sheepAt=(id,h,k,size,tag='',r=0,sleep=0,a=1)=>{
    actor(st,id,h,y+k,size*scale,r,a,tag,sleep)
  };
  const card=(k,x,h,w,r=0,a=1)=>prop(k,x,y+h,w*scale,r,a,w*scale*.28);
  const glow=(x,h,w,a)=>prop('snap',x,y+h,w,0,a,w,1.55);
  prop('shade',.5,y,1.32,0,.96,n===5?.63:1.04);
  if(n===1){
    sheepAt(1,.26,.016,.235,'phone',-.13);
    sheepAt(0,.49,.028,.24,'wave',.12);
    sheepAt(3,.77,.023,.22,'camera',-.10);
    card('rec',.67,-.054,.23,.03,x);
    for(let j=0;j<5;j++){
      const f=(t*2+j*.21)%1;
      prop('heart',.76+.096*sin(3*j+f),y+.07-.18*f,.069,j*.45,arc(f)*x)
    }
    glow(.76,.023,.38,lift*.8)
  }else if(n===2){
    sheepAt(1,.72-.10*x,.021,.23,'wave',.19);
    sheepAt(2,.31+.06*x,.019,.24,'uncle',-.14);
    const ticket=.458+.034*x;
    chain(.37,y+.018,ticket,y-.034-.024*lift,.027);
    card('resale',ticket,-.06-lift*.02,.32,-.18+.4*x);
    for(let i=0;i<4;i++)card('souvenir',.20+i*.067,.065-i*.002,.172,-.45+i*.26,x)
  }else if(n===3){
    for(let i=0;i<5;i++){
      const h=.152+i*.175,jump=hit*motion*(i%2?.014:.007)-.029*st.hush;
      sheepAt(i%4,h,.025-jump,.184,'wave',.09*sin(b+i));
      card('fanYan',h,-.029-jump+(i%2?.008:-.022),.213,.12*sin(b+i),1-.73*st.hush);
      prop('heart',h,y-.072-jump,.06,.2,x)
    }
    for(const side of [-1,1])glow(.5+side*.26,0,.30,.52*x*(.6+hit*.4))
  }else if(n===4){
    prop('stand',.25,y,.39,0,1,.35);
    sheepAt(0,.24,0,.179);
    prop('chef',.24,y-.049,.136,-.04);
    for(let i=0;i<4;i++){
      const h=.492+i*.133-x*.055,k=.002+i*.012;
      sheepAt((i+1)%4,h,k,.16,'',-.10+.04*i);
      if(i<2)prop('chicken',h+.029,y+k+.024,.089,-.51+bob*7)
    }
    prop('table',.245,y+.056,.37,0,1,.128);
    for(let j=0;j<3;j++)prop('chicken',.15+j*.085,y+.027-.029*lift,.112,.18+j*.26);
    card('order88',.59,-.065,.334,-.04,x)
  }else if(n===5){
    prop('arch',.405,y-.027,.44,0,1,.295);
    sheepAt(0,.308,.011,.18,'groom',.05);
    sheepAt(1,.49,.011,.19,'bride',-.043);
    sheepAt(2,.82-x*.105,.024-lift*.039,.207,'uncle',-.25*x);
    prop('chicken',.82-x*.096,y-.05-.039*lift,.135,.35,x);
    prop('heart',.395,y-.045,.106,.19,1-x)
  }else if(n===6){
    prop('arch',.5,y-.01,.61,0,1,.405);
    sheepAt(1,.63,.027,.23,'bride',-.03+.13*x);
    sheepAt(0,.37,.022+.026*x,.235,'groom',-.63*x,x);
    prop('heart',.5,y-.044,.113,0,1-x);
    for(const side of [-1,1])sheepAt(2,.5+side*.364,.044,.17,'camera',-.23*side,0,x);
    glow(.15,.044,.22,lift*.6)
  }else if(n===7){
    prop('filmFrame',.50,y,.68,0,1,.371);
    prop('arch',.50,y-.02,.37,0,.93,.276);
    sheepAt(0,.422,.012,.143,'groom',.12);
    sheepAt(1,.578,.012,.143,'bride',-.12);
    sheepAt(2,.84-.34*x,.03-lift*.03,.126+x*.195,'uncle',bob*8);
    for(const side of [-1,1]){
      sheepAt(3,.5+side*.36,.065,.181,'',-.2*side);
      prop('popcorn',.5+side*.30,y+.085,.14,side*.18)
    }
  }else{
    for(let i=0;i<4;i++){
      const h=.202+i*.194;
      sheepAt((i+2)%4,h,.035,.204,i%2?'groom':'uncle',-.12+.062*i);
      card(i%2?'souvenir':'resale',h,.064+bob,.20,.15*sin(3*i+b),1-x)
    }
    card('stocks',.50,-.064-.015*lift,.53,-.048,x);
    for(let i=0;i<7;i++)card('shares',.14+i*.121,.064-.117*lift+.009*cos(i*4),.157,.25*sin(i+b),x);
    prop('crown',.206,y-.023,.138,-.23,x)
  }
  const firstHalf=t<.465;
  talk(st,firstHalf?first:last,firstHalf?sm(.46,.37,t):sm(.465,.55,t))
}

const extras = ['filmFrame','order88','stocks','shares','shadow', 'hoof', 'arm', 'paper', 'window', 'petal', 'zzz', 'snap', 'refundStub', 'bubble', 'resale', 'mobile', 'earplug', 'packet', 'rec', 'fanMo', 'fanYan', 'souvenir', 'tri', 'mallet', 'tub'];
const tile = Object.fromEntries([...propNames, ...texts, ...extras].map((name, i) => [name, i]));
const textRows = Math.ceil((texts.length + extras.length) / 4);
const QUADS = 1024;
const scene = new T.Scene(),
  meshData = new T.InstancedBufferGeometry();
const buffers = {};
function field(name) {
  const v = new T.InstancedBufferAttribute(new Float32Array(QUADS * 4), 4);
  v.setUsage(T.DynamicDrawUsage);
  meshData.setAttribute(name, v);
  buffers[name] = v;
  return v;
}
const box = field('box'),
  uv = field('region'),
  style = field('style');
let sprite,
  words,
  material,
  used = 0,
  group = 1;

function texture(canvas) {
  const t = new T.CanvasTexture(canvas);
  t.flipY = false;
  t.colorSpace = T.NoColorSpace;
  t.minFilter = T.LinearMipmapLinearFilter;
  return t;
}
function lettering() {
  const c = document.createElement('canvas');
  c.width = 2048;
  c.height = textRows * 128;
  const p = c.getContext('2d');
  for (let k = 0; k < texts.length + extras.length; k++) {
    p.save();
    p.translate((k % 4) * 512 + 256, (k >> 2) * 128 + 64);
    const oval = (x, y, w, h, fill) => {
      p.beginPath();
      p.ellipse(x, y, w, h, 0, 0, tau);
      p.fillStyle = fill;
      p.fill();
    };
    const panel = (x, y, w, h, r, fill, edge, b = 5) => {
      p.beginPath();
      p.roundRect(x, y, w, h, r);
      p.fillStyle = fill;
      p.fill();
      if (edge) {
        p.strokeStyle = edge;
        p.lineWidth = b;
        p.stroke();
      }
    };
    if (k < texts.length) {
      const line = texts[k],
        size = Math.min(58, 420 / line.length);
      p.font = 'bold ' + size + 'px Huninn, sans-serif';
      p.textAlign = 'center';
      p.textBaseline = 'middle';
      const w = Math.min(492, p.measureText(line).width + 69);
      p.shadowColor = '#261027aa';
      p.shadowOffsetY = 5;
      panel(-w / 2, -52, w, 92, 38, '#260c21', '#ffe1a2', 6);
      p.shadowColor = 'transparent';
      p.lineJoin = 'round';
      p.beginPath();
      p.moveTo(-30, 35);
      p.lineTo(-41, 56);
      p.lineTo(1, 35);
      p.strokeStyle = '#ffe1a2';
      p.stroke();
      p.fill();
      p.fillStyle = '#fff9df';
      p.fillText(line, 0, -4, 440);
      oval(-w / 2 + 17, -7, 4, 4, '#ffd16b');
      oval(w / 2 - 17, -7, 4, 4, '#ffd16b');
    } else {
      const name = extras[k - texts.length];
      if (name === 'shadow' || name === 'snap') {
        p.scale(4, 1);
        const grad = p.createRadialGradient(0, 0, 0, 0, 0, 61);
        grad.addColorStop(0, name === 'shadow' ? '#210d25ee' : '#fff2c9ee');
        grad.addColorStop(1, name === 'shadow' ? '#210d2500' : '#fff3cd00');
        oval(0, 0, 61, 61, grad);
      } else if (name === 'refundStub' || name === 'resale') {
        panel(-192, -55, 384, 110, 11, '#ffdf99', '#321027', 10);
        panel(-177, -42, 274, 84, 6, '#fff7db', '#a12236', 4);
        p.font = 'bold 78px Huninn, sans-serif';
        p.fillStyle = '#a12236';
        p.textAlign = 'center';
        p.textBaseline = 'middle';
        p.fillText(name === 'resale' ? '票 × ３' : '退 票', -39, 5);
        for (let i = -40; i <= 40; i += 20) oval(119, i, 4, 5, '#67233d');
        for (let i = 135; i <= 171; i += 9) panel(i, -29, 5, 58, 0, '#67233d');
      } else if (name === 'mobile') {
        panel(-139, -58, 278, 116, 24, '#372345', '#ffdfa9', 7);
        panel(-119, -49, 238, 98, 17, '#7dfaff');
        panel(-74, -32, 162, 15, 7, '#feffed');
        panel(-74, -7, 102, 11, 5, '#14b4ce');
        panel(-74, 14, 64, 11, 5, '#14b4ce');
        oval(129, 0, 6, 6, '#ffffce');
      } else if(name==='filmFrame'){
        panel(-248,-61,496,122,10,'#20162a','#e89861',4);
        panel(-230,-46,460,92,4,'#ffc56c');
        for(let i=-7;i<=7;i++)for(const s of [-1,1])panel(i*30-8,s*53-4,16,8,2,'#ffecd3')
      } else if(['order88','stocks','shares'].includes(name)){
        panel(-220,-55,440,110,12,name==='order88'?'#a13236':'#125351','#ffdf82',8);
        p.font='bold 83px Huninn, sans-serif';p.fillStyle='#fff8cd';p.textAlign='center';p.textBaseline='middle';
        p.fillText(name==='order88'?'取餐  88':name==='shares'?'股票':'夢境羊娛樂',0,4,392)
      } else if (name==='tri') {
        p.scale(4,1);
        p.lineJoin=p.lineCap='round';
        p.beginPath();p.moveTo(21,39);p.lineTo(-46,39);p.lineTo(0,-43);p.lineTo(44,36);
        for(const [w,c] of [[17,'#322642'],[10,'#ffb645'],[4,'#ffffed']]){
          p.strokeStyle=c;p.lineWidth=w;p.stroke()
        }
        oval(0,-45,12,11,'#d83244');
        oval(-3,-49,5,4,'#ffd3aa');
      } else if(name==='mallet'){
        panel(-204,-15,366,30,15,'#ffde78','#402a40',10);
        oval(151,0,65,54,'#422f48');oval(151,0,54,43,'#ff7165');oval(137,-18,21,15,'#fff0b8');
      } else if(name==='tub'){
        panel(-166,-31,332,88,22,'#ff6658','#362341',10);
        for(let j=-2;j<=2;j++)panel(j*65-16,-25,32,77,5,'#ffedd0');
        oval(0,-24,198,35,'#38213c');oval(0,-28,181,26,'#ffbd54');
        for(let j=-2;j<=2;j++)oval(j*65,-32-(j%2)*7,44,17,'#ffefb7');
        oval(0,14,62,21,'#513c69');oval(0,14,32,11,'#ffc141');
      } else if (name === 'rec' || name === 'fanMo' || name === 'fanYan' || name === 'souvenir') {
        const rec=name==='rec';
        const pink=name==='fanMo';
        panel(-204,-54,408,108,25,rec?'#141326':pink?'#a52c59':'#194254','#fff0b6',8);
        if(rec)oval(-116,0,26,26,'#ff534b');
        p.font='bold 92px Huninn, sans-serif';
        p.textAlign='center';p.textBaseline='middle';p.fillStyle=pink?'#ffe4d8':'#fff7ca';
        p.fillText(rec?'REC':pink?'莫眠 ♡':name==='fanYan'?'班長 ♡':'安可票',rec?38:0,5,rec?190:360);
      } else if (name === 'earplug') {
        panel(-204, -37, 347, 74, 34, '#ffb217', '#512137', 11);
        panel(-206, -22, 279, 23, 11, '#ffea79');
        oval(93, 0, 114, 59, '#6e1e36');
        oval(92, 0, 91, 51, '#ff6433');
        oval(92, -15, 64, 19, '#ffca74');
      } else if (name === 'packet') {
        panel(-185, -56, 370, 112, 19, '#163b49', '#fed26c', 8);
        panel(-172, -43, 344, 86, 13, '#40c4b6');
        for (const d of [-1, 1]) {
          panel(d * 77 - 41, -32, 82, 62, 26, '#ffdd67', '#692232', 6);
          oval(d * 77, 14, 55, 17, '#f85937');
          oval(d * 77 - 14, -14, 17, 11, '#ffffd9');
        }
      } else if (name === 'bubble') {
        oval(0, 0, 238, 59, '#defcff');
        oval(0, 0, 212, 53, '#73b6da');
        oval(12, -3, 192, 47, '#a6e5fc');
        oval(-64, -30, 63, 10, '#ffffff');
        oval(-137, -12, 22, 6, '#ffffff');
      } else if (name === 'hoof') {
        oval(0, 0, 232, 58, '#301c24');
        oval(-40, -5, 176, 48, '#5e3932');
        oval(-60, -25, 94, 11, '#90624a');
      } else if (name === 'arm') {
        panel(-241, -54, 482, 108, 54, '#563731', '#301524', 13);
      } else if (name === 'paper' || name === 'window') {
        panel(
          -248,
          -62,
          496,
          124,
          5,
          name === 'paper' ? '#fff5df' : '#692742',
          name === 'paper' ? '#d6aa72' : '#411728',
          2,
        );
      } else if (name === 'petal') {
        oval(0, 0, 210, 47, '#ff5277');
        oval(20, -12, 150, 22, '#ffbdba');
      } else {
        p.font = 'bold 97px Huninn, sans-serif';
        p.strokeStyle = '#321930';
        p.lineWidth = 11;
        p.fillStyle = '#ffe694';
        p.textAlign = 'center';
        p.strokeText('Z z z', 0, 34);
        p.fillText('Z z z', 0, 34);
      }
    }
    p.restore();
  }
  return c;
}

export function prepareAudience() {
  if (material) return;
  sprite = texture(propAtlas());
  words = texture(lettering());
  const plane = new T.PlaneGeometry(1, 1);
  meshData.setIndex(plane.index);
  meshData.setAttribute('position', plane.attributes.position);
  material = new T.RawShaderMaterial({
    glslVersion: T.GLSL3,
    side: T.BackSide,
    depthWrite: false,
    depthTest: false,
    transparent: true,
    uniforms: {
      flockTex: { value: null },
      ids: { value: null },
      art: { value: sprite },
      ink: { value: words },
      screen: { value: new T.Vector2() },
    },
    vertexShader: `precision highp float;
      in vec3 position;
      in vec4 box,region,style;
      uniform vec2 screen;
      out vec2 tc;
      flat out vec3 info;
      void main(){
        float c=cos(style.x),s=sin(style.x);
        vec2 d=mat2(c,s,-s,c)*(box.zw*position.xy);
        vec2 p=box.xy+d*vec2(1.,screen.x);
        gl_Position=vec4(p*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
        tc=region.xy+position.xy*region.zw;
        info=style.yzw;
      }`,
    fragmentShader: `precision highp float;
      uniform sampler2D flockTex,ids,art,ink;
      uniform vec2 screen;
      in vec2 tc;
      flat in vec3 info;
      out vec4 frag;
      void main(){
        vec4 c;
        if(info.y>0.){
          float id=texture(ids,tc).r;
          if(abs(id*255.-info.y)>.42)discard;
          c=texture(flockTex,tc);c.rgb*=c.rgb*screen.y;
        }else{
          c=info.y<-.5?texture(ink,tc):texture(art,tc);c.rgb*=c.rgb;
        }
        frag=vec4(c.rgb*info.z,c.a*info.x);
      }`,
  });
  const mesh = new T.Mesh(meshData, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 100;
  scene.add(mesh);
}

function quad(x, y, w, h, r, a, id, gain, cx, cy, cw, ch) {
  if (a < 0.003 || w <= 0.0001 || h <= 0.0001) return;
  if (used === QUADS) throw new Error('觀眾席的圖層超過上限');
  box.setXYZW(used, x, y, w, h);
  uv.setXYZW(used, cx, cy, cw, ch);
  style.setXYZW(used++, r, cl(a * group), id, gain);
}
function prop(k, x, y, w, r = 0, a = 1, h = w, gain = 1.28, flip = false) {
  const i = tile[k],
    word = i >= propNames.length,
    j = word ? i - propNames.length : i,
    cols = word ? 4 : 7,
    rows = word ? textRows : 7;
  quad(
    x,
    y,
    w,
    h,
    r,
    a,
    word ? -1 : 0,
    gain,
    ((j % cols) + 0.5) / cols,
    (Math.floor(j / cols) + 0.5) / rows,
    ((flip ? -1 : 1) * 0.99) / cols,
    0.99 / rows,
  );
}
function sheep(o, x, y, w, r = 0, a = 1, light = 1, press = 1) {
  const [id, cx, cy, sw, sh] = o;
  const h = (((sh / sw) * (2 + V.E)) / (2 * PA)) * w * press;
  quad(x, y, w, h, r, a, id, light, cx, cy, sw, sh);
}
const stage = Array.from({ length: LAST }, (_, idx) => {
  if (!seats[idx + 1]) return null;
  const rows = seats[idx + 1],
    list = rows.flat(),
    cast = seats.donors[idx + 1].map((id) => list.find((q) => q[0] === id));
  // 第一關的禮帽羊從右排起身。圖集裡的賓客也以同一排的燈色為準。
  const caller = idx === 0 ? list.find((o) => o[5] === 1 && !o[6] && o[1] > 0.6 && o[0] < 110) : null;
  // 左右兩邊各從原座位選一位應援團長，其餘的才分樂器。
  const band=new Map();
  for(const side of [-1,1]){
    const edge=list.filter(o=>!o[6]&&o[2]>.11&&o[2]<.51&&o[3]>.06&&
      (o[1]-.5)*side>.16&&(o[1]-.5)*side<.42).sort((a,b)=>a[0]-b[0]);
    let count=0;
    for(const o of edge){
      if([...band.keys()].some(q=>Math.hypot(o[1]-q[1],(o[2]-q[2])*2)<.145))continue;
      band.set(o,count===0&&idx>=4?'flag':idx<3||side<0?'tri':'tub');
      if(++count>=1+Math.floor(idx/2))break
    }
  }
  return { rows, cast, caller, band };
});

const windowAt = (x, a, b, k = 0.75) => sm(a, a + k, x) * sm(b, b - k, x);
const bell = (x, width) => Math.exp(-((x / width) ** 2));
const arc = (x) => 4 * x * (1 - x);
function place(o) {
  const qx = (o[1] - 0.5) * 2 * PA,
    qy = 1 + V.E - o[2] * (2 + V.E),
    e = M2.elements;
  return [
    0.5 + 0.5 * (e[0] * qx + e[4] * qy + e[12]),
    0.5 - 0.5 * (e[1] * qx + e[5] * qy + e[13]),
    (o[3] * V.S * PA) / V.a,
  ];
}
function chain(x, y, u, v, w, a = 1) {
  const r = Math.atan2((v - y) / V.a, u - x),
    l = Math.hypot((v - y) / V.a, u - x);
  prop('arm', (x + u) / 2, (y + v) / 2, l, r, a, w, 0.88);
  prop('hoof', u, v, w * 1.52, r, a, w * 1.3);
}
// 拍點落在兩蹄碰在一起的瞬間。用譜面的拍數，暫停和重播仍對拍。
function clap(st, x, y, w, a) {
  const v = w * V.a;
  const d = 0.079 + 0.202 * st.motion * (1 - st.beat);
  for (const dir of [-1, 1])
    chain(x + dir * w * 0.353, y + v * 0.276, x + dir * d * w, y + v * 0.176, 0.124 * w, a);
  prop('clap', x, y + v * 0.074, w * 0.49, 0, a * st.motion * st.beat ** 3);
}
// 失手和挽回都沿用遊戲時鐘。離場時讓觀眾朝最近的出口走，回來循原路坐下。
function react(st, x, y, w, kind, a, j, side) {
  const { event, b, motion } = st;
  const v = w * V.a;
  const eye = (kind === 1 ? -0.078 : -0.183) * v + y;
  const swing = sin(PI * b + j) * motion;
  if (event === 'miss') {
    prop('stare', x, eye, w * 0.64, 0.07 * side, a);
    return;
  }
  if (event === 'leave') {
    if (j % 3 !== 0 && j !== 2) {
      prop('coat', x + side * w * 0.39, y + 0.23 * v, w * 0.77, 0.27 * side, a);
    } else {
      const top = y - v * (0.49 + 0.063 * swing);
      for (const d of [-1, 1])
        chain(x + d * 0.31 * w, y + 0.22 * v, x + d * 0.43 * w, top, 0.125 * w, a);
      prop('refundStub', x, top - v * 0.123, w * 1.64, 0.11 * side + swing * 0.092, a, w * 0.47);
    }
    return;
  }
  if (event === 'chairs' && j % 2 === 0) {
    const top = y - v * (0.921 + 0.081 * swing);
    for (const d of [-1, 1])
      chain(x + d * 0.34 * w, y + 0.15 * v, x + d * 0.38 * w, top + 0.24 * v, 0.111 * w, a);
    prop('seat', x + 0.081 * swing * w, top, w * 1.12, -0.16 + 0.2 * swing, a);
    return;
  }
  if (event === 'perfect' || event === 'return' || event === 'chairs' || event === 'full') {
    if (j % 3 === 0 && event !== 'full') {
      clap(st, x, y, w, a);
    } else {
      const r = side * 0.37 + 0.56 * swing;
      const px = x + side * w * 0.433,
        py = y - 0.073 * v;
      prop(
        event === 'full' && j % 3 === 0 ? 'bouquet' : j % 2 ? 'peach' : 'mint',
        px + 0.282 * w * sin(r),
        py - v * 0.282 * cos(r),
        w * 0.813,
        r,
        a,
      );
      prop('hoof', px, py, w * 0.185, r, a, w * 0.149);
    }
  }
}
// 前排也跟著反應。深度變低或觀眾移往中央時，讓這兩隻羊仍能露出表情。
function aisleReaction(st) {
  const { event, pulse, away, motion, b, n } = st;
  if ((!event || pulse < 0.01) && !away) return;
  for (const d of [-1, 1]) {
    const size = n === 5 ? 0.122 : 0.171;
    const x = 0.5 + d * (0.346 + 0.303 * away);
    const y =
      (n === 5 ? 0.232 : n === 4 ? 0.404 : 0.452) -
      0.016 * motion * Math.max(0, cos(b * PI)) -
      0.045 * arc(away) * motion;
    const k = Math.max(pulse, away);
    const kind = d === 1 ? 3 : 0;
    actor(st, kind, x, y, size, d * 0.11, k);
    if (d === 1 && st.search) {
      prop('stare', x, y - size * V.a * 0.146, size * 0.64, 0.09, k);
      const px = x - size * 0.37, py = y + size * V.a * 0.14;
      prop('snap', px, py, size, 0, 0.55 * k, size);
      const film=st.search==='filming';
      prop('mobile', px, py, size * 1.17, film?-.13:1.4, k, size * 0.39);
      if(film)prop('rec',px,py,size*.82,-.13,k,size*.29);
      chain(x + size * 0.2, y + size * V.a * 0.23,
        px + size * 0.13, py + size * V.a * 0.083 * motion * sin(b * 9), size * 0.11, k);
    } else if (d === -1 && st.scalp) {
      prop('shades', x, y - size * V.a * 0.17, size * 0.6, -0.06, k);
      const r = 0.12 * motion * sin(b * 2);
      for (let i = 2; i >= 0; i--)
        prop('resale', x + size * (0.24 + 0.125 * i), y + size * V.a * (0.40 - 0.12 * i),
          size * 1.48, r - i * 0.13, k, size * 0.4);
      prop('hoof', x - size * 0.26, y + size * V.a * 0.40, size * 0.20, r, k, size * 0.21);
    } else react(st, x, y, size, kind, k, d + 1, d);
  }
}

// 各曲的音域不同，依移調後的主旋律分出高低音。只認玩家已經唱響的音。
function accents(g, st) {
  if (st.finale || (!g.sheepRange && !g.notesPlayed?.length)) return;
  if (!g.sheepRange) {
    const keys = g.mt.map((q) => q.T).sort((a, b) => a - b);
    g.sheepRange = {
      low: keys[Math.floor(keys.length * 0.19)],
      high: keys[Math.floor(keys.length * 0.85)],
      bounceAt: -Infinity,
      saleAt: -Infinity,
    };
  }
  const range = g.sheepRange;
  const free = (1 - st.hush) * (1 - st.away) * (1 - st.pulse) * (1 - role(st));
  for (const { n, t } of g.notesPlayed || []) {
    const dt = g.t - t;
    if (dt < 0 || dt > 0.45 || n.T == null) continue;
    if (n.voice === 'bass' || n.T <= range.low) {
      // 每排同時彈起，低音密集時維持單次彈跳的完整弧線。
      if (t - range.bounceAt > 0.42) range.bounceAt = t;
    } else if (free > 0.99 && n.T >= range.high && t - range.saleAt > 12) range.saleAt = t;
  }
  const age = g.t - range.saleAt;
  st.lift = arc(cl((g.t - range.bounceAt) / 0.4));
  st.plugs = windowAt(age, 0, 2.62, 0.22) * free;
  st.splash=age>0&&age<.85?age/.85:0;
  st.sale = st.plugs * sm(0.44, 0.75, age);
}

function earplugs(x, y, w, k) {
  for (const side of [-1, 1])
    prop('earplug', x + side * w * (0.57 - 0.14 * k), y, w * 0.32, -side * 0.25, k,
      w * 0.23, 1.2, side < 0);
}

// 一隻戴耳塞，隔壁青帽羊已經開賣。只用兩側的走道，台詞仍讓給劇情。
function sale(st) {
  const a = st.sale;
  if (a < 0.01) return;
  const w = (st.n === 5 ? 0.142 : 0.19) * Math.min(1, 0.52 / V.a);
  const x = 0.147, y = (st.n === 5 ? 0.244 : 0.325) + 0.025 * (1 - a) * st.motion;
  const v = w * V.a;
  actor(st, 0, x, y, w, -0.07, a);
  prop('cap', x, y - v * 0.533, w * 0.79, -0.13, a);
  earplugs(x, y - v * 0.17, w, a);
  const wave = sin(st.b * PI) * st.motion;
  chain(x + w * 0.29, y + v * 0.15, x + w * 0.62, y - v * 0.05, w * 0.13, a);
  prop('packet', x + w * 0.693, y - v * (0.25 + 0.055 * wave), w * 0.79, 0.16 * wave, a, w * 0.57);
}

function percussion(st,toy,x,y,w,r,a,side){
  const {motion,stroke,b}=st;
  const h=w*V.a,accent=stroke*motion;
  if(toy==='flag'){
    const turn=(Math.floor(b/4)%2?1:-1)===side;
    const up=turn?(.64+.19*accent):.37;
    const t=y-h*up;
    prop(side<0?'fanMo':'fanYan',x,t,w*(turn?1.56:1.24),r*.5+side*.15*accent,a,w*.45);
    for(const d of [-1,1])prop('hoof',x+d*w*.43,t+h*.16,w*.17,r,a,w*.17)
  }else{
    const tri=toy==='tri';
    const u=x+side*w*.24,v=y+h*(.31-.054*accent);
    prop(toy,u,v,w*(tri?.68:.85),r*.32+side*.15*accent,a,w*(tri?.61:.55));
    prop('mallet',x-side*w*(.31-.12*accent),y+h*(.03+.20*accent),w*.63,
      (side>0?0:PI)+side*(.73-.91*accent),a,w*.186);
    if(accent>.27)prop('snap',u+side*w*.28,v-h*.25,w*.44,r,a*accent,w*.4)
  }
}
function seatWave(st) {
  const { n, rows, b, motion, q, hit, hush, crush, cast, story, herd } = st;
  const wave = b * (n > 5 ? 0.65 : 0.81);
  const { event, pulse, away } = st;
  for (const [i, row] of rows.entries())
    for (const [j, o] of row.entries()) {
      const [x0, y0, w] = place(o),
        id = o[0],
        kind = o[5];
      if (x0 < -0.14 || x0 > 1.14 || y0 > 0.78 || w < 0.01) continue;
      const late = n >= 7 && crush > 0.01;
      const arrived = sm((id / 255) * 0.96, (id / 255) * 0.96 + 0.04, herd + 0.075 * story);
      if (arrived < 0.005) continue;
      const regular = 1 - (o[6] ? 1 : 0),
        safe = regular * sm(0.04, 0.1, y0) * sm(0.665, 0.51, y0);
      const side = j % 2 ? 1 : -1;
      const far=st.light&&y0<.31;
      const join = !far && st.combo >= 8 + ((i + j) % 3) * 8 && safe > 0.6 && !hush && !away && pulse < 0.05;
      const hop = join ? st.beat ** 2 : Math.max(0, cos(wave * PI - 3.4 * x0 - 1.36 * i)) ** 4;
      const jump = st.lift * (i % 2 ? 0.38 : 0.48);
      const laugh = sin(b * PI * 0.85 + j * 1.77 + i),
        reach = motion * safe * (1 - hush);
      const dive = Math.max(st.nap,hush) * (1 - 0.06 * (id % 3));
      const stack = late ? safe * crush * sm(0.03, 0.5, ((id * 17) % 23) / 22 + 0.18) : 0;
      let x = x0 + reach * w * (0.065 * laugh + 0.09 * sin(b * 0.53 + i)) + (0.5 - x0) * stack * 0.54;
      let y =
        y0 +
        V.a * w * (dive * 0.52 - (jump + 0.15 * hop + 0.064 * hit + 0.085 * arc(arrived)) * reach) +
        (0.39 - y0) * stack * 0.62;
      let r = V.r + safe * (0.14 * motion * laugh * (1 - hush) + side * dive * 0.86 + stack * 0.31 * side);
      let scale = 1 + reach * (0.058 * hop + 0.035 * hit) + stack * 0.23;
      const a =
        arrived *
        (1 - 0.48 * stack) *
        (o === st.caller ? 1 - sm(0.28, 0.8, st.strength) * sm(0.07, 0.18, q) : 1);
      const sideOut = x0 > 0.5 ? 1 : -1;
      // 低音把羊連同坐墊往走道推，六點鐘方向的操作區維持原位。
      if(!far&&reach&&st.lift>.01&&regular){
        const shove=reach*st.lift*sideOut*(.13+.03*(i%3));
        x+=w*shove;r+=shove*.48;
      }
      const go = away * safe * (id % 4 !== 0 ? 1 : 0);
      const emph = pulse * safe * (1 - hush);
      if (go > 0.01) {
        x = mix(x, 0.5 + sideOut * 0.69, go);
        r += go * sideOut * 0.39;
        y -= 0.026 * motion * arc(go);
        if (x < -0.17 || x > 1.17) continue;
      }
      if (emph > 0.01) {
        const up = event === 'perfect' || event === 'return' || event === 'chairs' || event === 'full';
        scale += emph * (up ? 0.11 : 0.22);
        y -= emph * w * V.a * (up ? 0.23 : 0.09);
        if (event === 'miss') r = mix(r, (x0 - 0.5) * -0.44, emph);
      }
      const cheer = (n === 4 ? sm(0.36, 0.7, q) : n >= 5 ? story : 0) * safe;
      if (cheer > 0.05 && id % 4 === 2) {
        const toy = n === 4 ? 'invite' : n >= 7 ? 'camera' : 'heart';
        prop(toy, x + w * 0.29, y - w * V.a * (0.49 + 0.14 * hop), w * 0.47, r + 0.22, a * cheer);
      }
      if (!far && safe > 0.5) prop('shadow', x, y + w * V.a * 0.49, w * 1.35, 0, a * 0.57, w * 0.39);
      sheep(o, x, y, w * scale, r, a, 0.74 + 0.2 * hop + 0.16 * hit, 1 - 0.51 * dive);
      if(far)continue;
      if(st.nap>.02&&safe>.65&&!away){
        const z=st.nap*motion*(.5+.5*sin(b*PI+side))*(.6+.4*st.stroke);
        if(id%3===1)prop('zzz',x+sideOut*w*.14,y-w*V.a*(.09+.33*z),w*.95,-.19*sideOut,a*st.nap,w*.39);
        else if(!st.light)prop('bubble',x-sideOut*w*.21,y+w*V.a*.17,w*(.21+.25*z),0,a*st.nap,w*(.21+.25*z));
        continue
      }
      if (st.plugs > 0.01 && safe > 0.5 && (i + j) % 2 === 1)
        earplugs(x, y - V.a * w * (kind === 1 ? 0.08 : 0.18), w * scale, a * st.plugs);
      if (emph > 0.02 || go > 0.02) {
        react(st, x, y, w * scale, kind, a * Math.max(go, emph), i + j, side);
        if (emph > 0.3 || go > 0.02) continue;
      }
      if (safe>.68 && w>.066 && !hush && !st.light && pulse<.1 && !away) {
        // 高音初到，還來不及戴耳塞的羊先噴一口飲料。
        if (st.splash && id%5===1 && st.plugs>.05) {
          const u=st.splash,d=-sideOut,v=w*V.a,alpha=a*st.plugs;
          prop('toast',x-d*w*.33,y+v*.17,w*.51,r-d*.28,alpha);
          for(let m=0;m<3;m++) {
            const z=cl(u*1.32-m*.139);
            prop('bubble',x+d*w*(.09+z*.87),y-v*(.1+arc(z)*(.28+m*.145)),
              w*(.125-.014*m),0,alpha*arc(z)*motion,w*.114)
          }
          continue
        }
        const toy=st.band.get(o);
        if(toy&&(toy==='flag'?st.cheering&&story>.16:st.combo>=8||st.accent===toy)){
          percussion(st,toy,x,y,w,r,a,sideOut);
          continue
        }
      }
      // 拍照和打電話的觀眾仍保留原來的動作，小羊也繼續從椅子後探頭。
      if (join && !(n === 1 && id % 3 === 1 && q > 0.31 && q < 0.85) &&
          !(n >= 6 && (i + j) % 3 === 1 && story > 0.5))
        clap(st, x, y, w * scale, a);
      if (n === 1 && id % 3 === 1 && safe > 0.4) {
        const turn = windowAt(q, 0.31 + i * 0.025, 0.85, 0.08);
        prop('phone', x - w * 0.31, y - w * V.a * 0.13, w * 0.47, 0.16, a * turn);
      }
      if (n === 3 && safe > 0.4 && j % 2 === 0)
        prop('zzz', x, y - w * V.a * 0.01, w * 0.92, -0.13, a * hush, w * 0.44);
      if (n >= 6 && safe > 0.4 && (i + j) % 3 === 1) {
        prop(n > 6 ? 'camera' : 'heart', x, y + w * V.a * 0.27, w * 0.52, r * 0.4, a * story);
      }
      // 原來同一張椅子上再擠進一個小孩，跟著大人探頭。
      if (n >= 2 && safe > 0.7 && (i + j) % 3 === 0) {
        const k = sm(0.33, 0.68, q) * (1 - hush);
        sheep(
          cast[(i + j) % 4],
          x + side * w * 0.42,
          y + 0.24 * w * V.a,
          w * 0.54 * sm(0, 0.28, k),
          r - 0.26 * side,
          a * k,
          0.92,
        );
      }
    }
}

// 前一幕的客人留在下一幕。走道的高度為音樂廳合唱團、客廳搖籃留空。
const cues = [
  null,
  [
    [34, 44],
    [77, 87],
    [155, 164.8],
    [164.8, 175],
  ],
  [
    [30, 38],
    [68, 75],
    [123, 134],
    [134, 144],
  ],
  [
    [161, 166],
    [166, 171],
    [177, 186],
    [189, 198],
  ],
  [
    [97, 112],
    [174, 189],
    [299, 310],
    [310, 325],
  ],
  [
    [52, 64],
    [166, 178],
    [223, 236],
    [285, 297],
  ],
  [
    [41, 45],
    [58, 63],
    [70, 72.4],
    [84, 89],
  ],
  [
    [45, 55],
    [101, 111],
    [178, 186.8],
    [186.8, 198],
  ],
  [
    [35, 50],
    [115, 130],
    [238, 251],
    [251, 264],
  ],
];
const aside = [
  [],
  [
    [116, 125, 0],
    [129, 141, 1],
  ],
  [[50, 59, 2]],
  [[171, 176, 3]],
  [
    [130, 143, 4],
    [236, 249, 5],
  ],
  [],
  [[72.4, 73.9, 12], [73.9, 76, 13]],
  [
    [57, 66, 6],
    [85, 94, 7],
  ],
  [
    [64, 76, 8],
    [92, 105, 9],
    [151, 169, 10],
    [215, 226, 11],
  ],
];
fill(cues, 'cues', []);
fill(aside, 'aside', []);
const stageSubtitle = document.getElementById('sub');
function talk(st, line, k) {
  // 同一行留給當下的角色台詞，觀眾的動作和下一句仍繼續。
  if (k < 0.002 || stageSubtitle?.classList.contains('on')) return;
  const y = st.signBottom ? st.signBottom + .08*V.a : st.n === 5 ? 0.122 : 0.144;
  const w = 0.52 + 0.024 * line.length;
  prop(line, 0.5, y - 0.013 * (1 - k), w, 0, k, 0.163, 1.29);
}
function say(st) {
  const { n, b } = st;
  if (n > 8)
    for (const [a, e, line] of TOUR[n].sheep)
      if (b >= a && b < e) {
        talk(st, line, windowAt(b, a, e, Math.min(0.75, (e - a) * 0.15)));
        return;
      }
  for (const [a, e, i] of aside[n])
    if (b >= a && b < e) {
      talk(st, extraLines[i], windowAt(b, a, e, Math.min(0.75, (e - a) * 0.15)));
      return;
    }
  for (const [i, [a, e]] of cues[n].entries())
    if (b >= a && b < e) {
      talk(st, texts[(n - 1) * 4 + i], windowAt(b, a, e, Math.min(0.72, (e - a) * 0.13)));
      return;
    }
  if (role(st) > 0.01) return;
  // 角色對白優先。反應的動作一律保留，字幕只在兩句劇情之間短暫顯示。
  if (st.event === 'leave' && st.n % 2) talk(st, reactions.refund, st.pulse);
  else if (st.search) talk(st, reactions[st.search], st.pulse);
  else if (st.scalp) talk(st, reactions.scalp, st.pulse);
  else if (reactions[st.event] && st.pulse > 0.01) talk(st, reactions[st.event], st.pulse);
  else if (st.sale > 0.01) talk(st, reactions.plugs, st.sale);
}
function roseRain(st, amount) {
  const { motion, b } = st;
  for (let j = 0; j < 24; j+=st.light?2:1) {
    const f = (j * 0.61803 + b * 0.042 * motion) % 1;
    const w = 0.016 + 0.024 * (0.5 + 0.5 * sin(j * 8.13));
    prop(
      j % 6 ? 'petal' : 'heart',
      0.5 + 0.437 * cos(3.3 * j) + 0.035 * sin(j + f * 8),
      0.11 + 0.425 * f,
      w,
      f * 8.7 + j,
      sin(PI * f) * amount,
      w * (j % 6 ? 0.47 : 0.87),
    );
  }
}
function actor(st, kind, x, y, w, r, a = 1, tag = '', mood = 0) {
  const { cast, b, hit, motion } = st;

  const v = w * V.a;
  const bodyY = y - motion * v * (hit * 0.047 + Math.abs(sin((b * PI) / 2 + kind)) * 0.044) * (1 - mood);
  const side = kind === 1 ? -1 : 1;
  prop('shadow', x, y + v * 0.52, w * 1.45, 0, a * 0.65, w * 0.41);
  const head = bodyY - v * 0.17,
    fall = 1 - 0.36 * mood;
  if (tag === 'bride') prop('veil', x, bodyY + 0.04 * v, w * 1.42, r, a);
  if (tag === 'wave' || tag === 'phone') {
    const arm = tag === 'wave' ? sin(b * PI + 0.2) * 0.23 * motion : 0;
    chain(
      x + side * w * 0.29,
      bodyY + 0.08 * v,
      x + side * w * (0.58 + arm),
      bodyY - v * (0.39 + arm),
      0.125 * w,
      a,
    );
  }
  sheep(cast[kind], x, bodyY, w, r, a, 1.14, fall);
  if (tag === 'bride') {
    const toss = st.n === 6 ? sm(83, 83.3, b) : 0;
    prop('bouquet', x - 0.05 * w, bodyY + 0.32 * v, w * 0.61, r * 0.4, a * (1 - toss));
  }
  if (tag === 'groom') prop('tie', x + 0.02 * w, bodyY + v * 0.205, w * 0.39, r, a);
  if (tag === 'phone') prop('phone', x + w * 0.332, bodyY - v * 0.083, w * 0.62, 0.12 + r, a);
  if (tag === 'camera') prop('camera', x - 0.02 * w, bodyY + 0.094 * v, w * 0.76, -0.07, a);
  if (tag === 'uncle') {
    prop('shades', x + 0.018 * w, head - 0.018 * v, w * 0.56, r, a);
    prop('tie', x, bodyY + v * 0.161, w * 0.36, -0.19, a);
  }
  if (mood > 0.05) prop('zzz', x + 0.036, bodyY - v * 0.55, w * 0.77, -0.16, a * mood, w * 0.3);
}
function crowd(st) {
  const { n, b, motion, crush, hush } = st;
  const count = [0, 6, 10, 11, 13, 8, 14, 18, 24][n] ?? 12,
    pic = n >= 7;
  for (let j = 0; j < count; j++) {
    const side = j % 2 ? 1 : -1,
      k = j >> 1,
      row = k % 3;
    const start =
      n === 1
        ? 158 + j * 1.2
        : n === 2
          ? 52 + 9 * j
          : n === 3
            ? 163 + j * 1.14
            : (0.22 + (0.46 * j) / count) * st.end;
    const walk = sm(start, start + (n === 3 ? 1.65 : n === 6 ? 2.2 : 4), b);
    if (!walk) continue;
    const s = walk * (1 - 0.3 * hush) * (1 - st.away * (j % 4 ? 0.82 : 0.34));
    const size = (n === 5 ? 0.08 : n === 8 ? 0.12 : 0.1) * (0.76 + 0.17 * (k % 3)) * (1 + crush * 0.57);
    const height = n === 5 ? 0.242 : n === 2 ? 0.402 : n === 4 ? 0.338 : 0.375;
    const px = 0.5 + side * (0.363 - 0.094 * Math.floor(k / 3));
    const py = height + (row - 1) * size * V.a * 1.12 + (k % 2 ? 0.019 : 0);
    const u = mix(0.5 + side * 0.632, px, walk);
    const z = motion * (0.021 * arc(walk) + 0.009 * Math.max(0, sin(b * 2.9 + j)));
    let x = u + side * 0.013 * sin(j + b * 1.42) * motion,
      y = py - z + 0.071 * (1 - walk) + hush * 0.026;
    if (pic) {
      const col = j % 8;
      const depth = Math.floor(j / 8);
      x = mix(x, 0.5 + (col - 3.5) * 0.118 + 0.029 * (depth % 2), crush);
      y = mix(y, 0.325 + depth * 0.07 + 0.02 * sin(j * 23), crush);
    }
    const r = 0.27 * sin(b * 1.6 + j * 11) * motion * (1 - hush) + hush * side * 1.13;
    actor(
      st,
      [2, 0, 3, 1][j % 4],
      x,
      y,
      size,
      r,
      s,
      n === 3 ? '' : pic && j % 4 === 1 ? 'camera' : j % 3 === 0 ? 'wave' : '',
      hush,
    );
    if (n === 6 && j % 3 === 0) prop('balloon', x + 0.027 * side, y - 0.068, size * 1.05, 0.16 * side, s);
  }
}
function pair(st, x, y, size, spacing, k = 1) {
  const { b, motion, n, hush } = st;
  // 新娘等宣誓，新郎的鼻泡越吹越大，破掉才驚醒。下一段接外燴舅舅。
  const nap = n === 6 ? windowAt(b, 72.8, 75.96, 0.47) : 0;
  const push = nap * motion * (0.58 * bell(b - 74.47, 0.18) + bell(b - 75.54, 0.2));
  const breath = 0.5 + 0.5 * cos((b - 73.68) * 4.27) * motion;
  for (const side of [-1, 1]) {
    const groom = side < 0;
    const roll = groom ? 0.1 : -0.12;
    const step=n>=6?(1-nap)*(1-hush)*(1-st.nap)*motion:0;
    const dance=step*(.55+.45*st.stroke);
    const r = side*.18*dance*cos(b*PI/2)+roll + 0.072 * sin(b * 1.52) * motion + side * hush * 1.04;
    actor(
      st,
      groom ? 1 : 3,
      x + size*.13*dance*sin(b*PI/2) + side * spacing - size * push * (groom ? 0.29 : 0.17),
      y - size*V.a*.10*dance*Math.max(0,side*sin(b*PI)) + (groom ? -0.013 + nap * 0.019 : 0) + hush * 0.03,
      size * (1 + (groom ? 0.066 * nap * breath : 0)),
      r - nap * (groom ? 0.66 : 0.25) - push * (groom ? 0.32 : 0.27),
      k,
      n >= 6 ? (groom ? 'groom' : 'bride') : groom ? 'wave' : '',
      groom ? Math.max(nap, hush) : hush,
    );
  }
  if (nap > 0) {
    const w = size * (0.22 + 0.39 * breath);
    // 新娘先輕推一下，再補一蹄。第二下把鼻泡戳破。
    const u = x - spacing - size * (0.19 + 0.29 * push) - w * 0.44;
    const touch = sm(73.82, 74.4, b);
    const hoof = x - spacing + size * (0.37 - 0.29 * push);
    chain(x + spacing - size * (0.31 + 0.17 * push), y + size * V.a * 0.06,
      mix(x + spacing - size * 0.39, hoof, touch), y - size * V.a * 0.011,
      size * 0.127, k * nap * touch);
    prop('clap', hoof, y - size * V.a * 0.12, size * 0.62, 0.28, k * push);
    prop('bubble', u, y - w * V.a * 0.2, w, 0, k * nap);
    prop('clap', u, y, 0.168, -0.6, k * motion * bell(b - 75.78, 0.085));
  }
}

function invite(st) {
  const { n, b, motion, hit } = st;
  // 忙著打電話的人還在原來那排等，朋友已經從兩邊擠進來。
  const call = windowAt(b, 47, 112, 5) + windowAt(b, 147, 176, 4);
  const y = n === 1 ? 0.294 : n === 2 ? 0.285 : 0.295;
  if (n === 1) {
    const arrival = sm(96, 113, b),
      shove = sm(158, 168, b);
    const x = mix(0.5, 0.365, arrival) + 0.03 * shove;
    const [sx, sy, w] = place(st.caller || st.cast[1]),
      stand = sm(24, 39, b);
    const glance = windowAt(b, 113, 146, 3);
    const gx = mix(sx, x, stand) + 0.043 * glance;
    const bx = mix(1.15, 0.615, arrival) - 0.035 * glance;
    if (glance) prop('seat', 0.5, y + 0.027, 0.493, 0, glance, 0.308);
    actor(
      st,
      1,
      gx,
      mix(sy, y, stand) - 0.043 * arc(stand) * motion,
      mix(w, 0.195, stand),
      -0.15 + 0.39 * glance + 0.1 * sin(b * 2) * motion,
      1,
      call > 0.5 ? 'phone' : 'wave',
    );
    if (arrival > 0) {
      actor(st, 3, bx, y + 0.011 - 0.046 * arc(arrival), 0.182, 0.14 - 0.34 * arrival, arrival, 'wave');
      if (glance) {
        cute(st, gx, y, 0.195, 1, glance);
        cute(st, bx, y + 0.011, 0.182, -1, glance);
      }
      prop('heart', 0.5, y - 0.079, 0.068 + 0.017 * hit, -0.16, arrival * sm(124, 129, b));
    }
    for (let i = 0; i < 3; i++) {
      const f = sm(92 + i * 25, 99 + i * 25, b);
      if (f > 0 && f < 1)
        prop('invite', mix(x, 0.9 - i * 0.37, f), y - 0.061 * arc(f) + f * 0.118, 0.092, 0.9 * f, sin(PI * f));
    }
  } else if (n === 2) {
    const hold = windowAt(b, 48, 150, 4);
    const spread = 0.102 + 0.032 * hold;
    pair(st, 0.5, y, 0.165, spread);
    clasp(st, 0.5, y + 0.018, spread, 0.165, hold);
    // 一邊拉著一整串親戚，來不及煞車時大家一起往前倒。
    for (const side of [-1, 1])
      for (let j = 0; j < 3; j++) {
        const drag = sm(82 + 16 * j, 88 + 16 * j, b),
          lurch = bell(b - 134 - 0.31 * j, 1.16);
        if (!drag) continue;
        const x = 0.5 + side * (0.18 + 0.102 * j + 0.34 * (1 - drag) - 0.051 * lurch),
          v = y - 0.037 + 0.017 * j + 0.011 * sin(b * 1.6 - j) * motion;
        chain(x - side * 0.12, v + 0.025, x - side * 0.033, v + 0.011, 0.021, drag);
        actor(st, [0, 2, 3][j], x, v, 0.1, -side * (0.19 + 0.55 * lurch), drag, 'wave');
      }
  } else {
    const spread = 0.112 + 0.154 * st.hush;
    pair(st, 0.5, y, 0.17, spread);
    clasp(st, 0.5, y + 0.021, spread, 0.17, (1 - st.hush) * sm(155, 159, b));
    if (st.hush > 0.01) prop('snap', 0.5, y + 0.014, 0.32, 0, st.hush * 0.72, 0.236);
    const spy = windowAt(b, 173, 188, 0.6);
    actor(st, 2, 0.73, y + 0.053, 0.122, 0.19, spy, 'camera');
    prop('flash', 0.775, y + 0.029, 0.15, 0, spy * bell(b - 180.5, 0.24));
    if (b > 188) prop('heart', 0.496, 0.214, 0.089 + 0.017 * hit, 0.11, sm(188, 190, b));
  }
}
function dinner(st) {
  const { b, motion } = st;
  const y = 0.28;
  pair(st, 0.5, y, 0.163, 0.11);
  const first = sm(93, 102, b),
    main = sm(156, 171, b);
  prop('table', 0.5, y + 0.07, 0.255 * first + 0.222 * main, 0.06 * (1 - first), first);
  for (const side of [-1, 1]) {
    const i = side < 0 ? 0 : 1;
    const s = i ? sm(301, 315, b) : sm(228, 239, b);
    const x = 0.5 + side * (0.35 + 0.38 * (1 - s));
    actor(st, i ? 2 : 0, x, y + 0.094 - 0.056 * arc(s), 0.135, 0.15 * side, s, 'wave');
    prop('table', x, y + 0.16 - 0.048 * arc(s), 0.322, 0.14 * side * (1 - s), s);
  }
  if (b > 116) parents(st, y, sm(116, 128, b), windowAt(b, 230, 260, 6));
  if (b > 250) {
    const u = ((b - 250) % 16) / 16;
    prop('invite', 0.18 + u * 0.62, 0.296 - 0.115 * arc(u), 0.095, u * tau * motion, sin(PI * u));
  }
}
function proposal(st) {
  const { b, hit, motion } = st;
  const kneel = sm(165, 173, b),
    show = sm(216, 223, b),
    yes = sm(281, 285, b);
  const lift = arc(yes) * 0.042 * motion,
    near = 0.115 - 0.044 * yes;
  const size = Math.min(0.16, 0.087 / V.a);
  actor(
    st,
    1,
    0.5 - near,
    0.214 + 0.028 * kneel - 0.025 * yes - lift,
    size,
    0.36 * kneel - 0.19 * yes,
    1,
    'groom',
  );
  actor(st, 3, 0.5 + near, 0.226 - lift, size, -0.14 - 0.25 * yes, 1, 'wave');
  prop('ring', 0.495, 0.258, 0.115 * show + 0.031 * arc(show), -0.12 * (1 - show), show);
  if (yes > 0) {
    roseRain(st, yes);
    for (let i = 0; i < 7; i++) {
      const f = (i / 7 + b * 0.087 * motion) % 1;
      prop(
        'heart',
        0.5 + 0.326 * sin(i * 7.15) * (0.38 + f),
        0.27 - f * 0.151,
        0.043 + 0.05 * f + 0.009 * hit,
        0.28 * sin(i),
        sin(PI * f) * yes,
      );
    }
  }
}
// 同一個快門，兩張不同的失敗婚紗照。相紙從相機滑出，畫面停住讓人看清楚。
function printPhoto(st, from, taken) {
  const { b, n, cast, motion } = st;
  const solo = n === 8;
  const k = sm(taken, taken + (solo ? 2.1 : 1.72), b),
    v = sm(taken + 10, taken + 7, b);
  const x = mix(from, solo ? 0.208 : 0.29, k),
    y = 0.456 - 0.049 * arc(k) * motion;
  const w = (0.04 + 0.321 * k + 0.068 * arc(k) * motion) * Math.min(1, 0.52 / V.a);
  const r = (solo ? 1 : -1) * (0.12 + 0.38 * (1 - k) * motion);
  const draw = (item, u, t, size, h = size, angle = 0) => {
    const xx = x + w * (cos(r) * u - sin(r) * t),
      yy = y + w * V.a * (sin(r) * u + cos(r) * t);
    if (typeof item === 'string') prop(item, xx, yy, w * size, r + angle, k * v, w * h);
    else sheep(cast[item], xx, yy, w * size, r + angle, k * v, 1.25);
  };
  draw('paper', 0, 0, 1, 0.99);
  draw('window', 0, -0.058, 0.897, 0.757);
  if (!solo) {
    draw('arch', 0, -0.056, 0.77, 0.72);
    draw(1, -0.19, -0.102, 0.28);
    draw('veil', 0.116, -0.1, 0.342);
    draw(3, 0.116, -0.1, 0.268);
    draw('bouquet', 0.12, -0.012, 0.14);
  }
  const dx = solo ? 0 : 0.202,
    dy = solo ? -0.065 : 0.034,
    z = solo ? 0.6 : 0.405;
  draw(2, dx, dy, z);
  draw('shades', dx, dy - 0.18 * z, z * 0.65);
  draw('tie', dx, dy + 0.18 * z, z * 0.4);
  draw('heart', 0, 0.39, 0.144);
  draw('snap', 0, 0, 1.6 * bell(b - taken - 0.18, 0.46) * motion, 1.48);
}
function wedding(st) {
  const { n, b, hit, crush, motion, flash } = st;
  const isPhoto = n >= 7;
  const y = n === 6 ? 0.322 : 0.324;
  const shell = sm(n === 6 ? 55 : 27, n === 6 ? 61 : 38, b);
  const walk = n === 6 ? sm(67, 76, b) : 1;
  const size = (isPhoto ? 0.158 : 0.174) * (0.88 + 0.12 * walk);
  const aisle = sm(57, 63, b);
  const scale = Math.min(1, 0.495 / V.a);
  const y0 = y - 0.018;
  prop('aisle', 0.5, y + 0.111 * scale, 0.463, 0, aisle * (1 - 0.63 * crush), 0.52 * scale);
  prop('arch', 0.5, y0, 0.648 * scale, 0, shell * (1 - 0.21 * crush), 0.6 * scale);
  if (isPhoto) {
    for (let i = 0; i < 2; i++) {
      const x = i ? 0.814 : 0.186;
      prop(i ? 'balloon' : 'cake', x, i ? 0.272 : 0.402, i ? 0.159 : 0.204, 0.12 * i, 0.98);
    }
  }
  pair(st, 0.5, y + 0.046 - 0.046 * walk, size, 0.095 + 0.3 * (1 - walk));
  if (n === 6) {
    prop('cake', 0.236, 0.417, 0.189, 0, shell);
    const f = sm(83.1, 85.5, b);
    if (f > 0) {
      const chase = sm(83.8, 85.65, b);
      actor(st, 2, 0.78 - 0.15 * chase, 0.424 - 0.085 * arc(chase), 0.152, -0.33 * chase, chase, 'wave');
      prop(
        'bouquet',
        0.592 + 0.055 * f,
        0.35 - 0.153 * arc(f) + 0.086 * f,
        0.117,
        tau * f * motion,
        sm(83, 83.3, b),
      );
      prop('heart', 0.671, 0.384, 0.066, 0, sm(85.5, 86, b));
    }
  } else {
    const x = n === 7 ? 0.278 : 0.765;
    const snap = sm(42, 50, b);
    actor(st, 0, x - 0.077, 0.442, 0.118, 0.11, snap, 'wave');
    prop('tripod', x, 0.453, 0.191, 0, snap);
    if (n === 7) {
      const sneak = sm(183, 188, b);
      actor(
        st,
        2,
        0.95 - 0.32 * sneak,
        0.38 + 0.024 * sneak - 0.021 * arc(sneak),
        0.114 + 0.156 * sneak,
        -0.26 * sneak,
        sm(159, 168, b),
        'uncle',
      );
    }
    if (n === 8) {
      // 親友合照：新人還沒站好，兩側已經把前排塞滿。
      const rush = sm(239, 249, b);
      for (let j = 0; j < 6; j++) {
        const side = j % 2 ? 1 : -1;
        const x = 0.5 + side * (0.081 + 0.154 * (j >> 1));
        const y = 0.392 + 0.043 * (j % 3) - 0.028 * arc(rush);
        actor(
          st,
          (j + 1) % 4,
          mix(x + side * 0.32, x, rush),
          y,
          0.171,
          -side * 0.22,
          rush,
          j % 3 === 0 ? 'camera' : 'wave',
        );
      }
      const sneak = sm(248, 253.6, b);
      if (sneak > 0.001) {
        const w = 0.106 + 0.354 * sneak + 0.037 * arc(sneak) + 0.023 * hit;
        const v = 0.5 - 0.081 * sneak - 0.084 * arc(sneak);
        actor(st, 2, 0.91 - 0.41 * sneak, v, w, -0.16 + 0.079 * sin(b * 1.5) * motion, sneak, 'uncle');
        // 眼鏡舅舅已經在裡面，還硬要再拍一張自拍。
        chain(0.59, v + 0.052, 0.808, v - 0.011, 0.038, sneak);
        prop('camera', 0.817, v - 0.025, 0.172, -0.23, sneak);
        prop('flash', 0.859, v - 0.055, 0.22, 0.37, flash * sneak);
      }
    }
    prop('flash', x + 0.047, 0.423, 0.245, 0.32, flash);
    const taken = n === 7 ? 189 : 255;
    if (b > taken) printPhoto(st, x, taken);
  }
  roseRain(st, n === 6 ? shell : 0.75);
}

function cute(st, x, y, w, d, a) {
  const v = w * V.a;
  const offset = d === 1 ? -0.075 : -0.172;
  const k = sm(-0.3, 0.01, sin(st.b * 0.7 + d * 0.36));
  prop(
    'peek',
    x + d * w * 0.043,
    y + v * offset,
    w * 0.449,
    0.1 * d,
    a * (0.45 + 0.55 * k),
    w * 0.402,
    1.26,
    d < 0,
  );
  prop('flush', x, y + v * (offset + 0.103), w * 0.793, 0.13 * d, a, w * 0.274);
}
function clasp(st, x, y, spread, size, hold) {
  if (hold < 0.01) return;
  const top = y - (0.012 + 0.008 * sin(st.b * 1.8)) * hold * st.motion;
  for (const d of [-1, 1]) {
    const palm = x + d * (0.008 + spread * 0.34 * (1 - hold));
    chain(x + d * (spread - size * 0.226), y, palm, top + d * 0.002, 0.035, hold);
  }
  prop('heart', x, top - 0.021, 0.061 + 0.009 * st.hit, -0.11, hold);
}
function parents(st, y, a, toast) {
  const { motion, b } = st;
  for (const d of [-1, 1]) {
    const x = 0.5 + d * (0.316 + 0.32 * (1 - a) - 0.017 * toast);
    actor(st, d === 1 ? 2 : 0, x, y + 0.004, 0.165, -d * 0.16, a, 'wave');
    prop(d === 1 ? 'tie' : 'hat', x, y + (d === 1 ? 0.016 : -0.037), d === 1 ? 0.082 : 0.149, -d * 0.126, a);
    const cheers = 0.014 * sin(b * 1.57) * motion;
    const px = x - d * 0.076,
      py = y + 0.054 - 0.056 * toast + cheers * toast;
    chain(x, y + 0.023, px, py, 0.027, a);
    prop('toast', px, py - 0.018, 0.117, -d * 0.346, a);
  }
}
function trip(st, opacity, arrived) {
  const { b, motion } = st;
  const lift = arc(arrived);
  const y = 0.31 - 0.027 * lift * motion;
  for (const d of [-1, 1]) {
    prop('palm', 0.5 + d * 0.292, y + 0.015 - 0.067 * lift, 0.313, -d * 0.22, opacity);
    const x = 0.5 + d * (0.111 + 0.119 * lift);
    const offset = (d === 1 ? 1 : 0) * 0.009;
    const v = y + motion * 0.007 * sin(b * 2.71 + d * 0.34) + offset;
    prop('seat', x, v + 0.025, 0.263, 0, 0.88 * arrived);
    actor(st, d === 1 ? 3 : 1, x, v, 0.205, -d * 0.097, 1, 'wave');
    prop('hat', x, v - (d === 1 ? 0.046 : 0.043), 0.196, -d * 0.21, opacity);
    prop('shades', x, v - (d === 1 ? 0.017 : 0.005), 0.115, -d * 0.097, opacity);
    const xBag = x + d * 0.147;
    prop('bag', xBag, v + 0.049, 0.166, d * 0.09 * (1 + lift), opacity);
    prop('invite', xBag + d * 0.023, v + 0.05, 0.071, -d * 0.22, opacity * arrived);
  }
  prop('popcorn', 0.5, y + 0.075, 0.223, -0.087, arrived);
  prop('heart', 0.5, y - 0.083, 0.091, -0.1, opacity);
  if (st.finale) {
    const uncle = sm(2, 2.68, st.elapsed);
    actor(st, 2, 0.18 - 0.32 * (1 - uncle), 0.452 - 0.069 * arc(uncle), 0.193, 0.25, uncle, 'uncle');
    prop('camera', 0.263, 0.458, 0.109, -0.18, uncle);
    prop('flash', 0.298, 0.435, 0.189, 0, bell(st.elapsed - 2.96, 0.143) * motion);
  }
}
function stroller(st, i, x, y, w, a, d = 1) {
  if (a < 0.01) return;
  const { b, motion, cast } = st;
  const v = w * V.a;
  const hop = motion * Math.abs(sin(b * PI * 0.5 + i * 0.532));
  const seat = y + v * (0.073 - 0.092 * hop);
  const angle = 0.08 * sin(b * 0.93 + i * 1.22) * motion;
  prop('shadow', x, y + 0.427 * v, w * 1.21, 0, 0.69 * a, w * 0.215);
  prop('canopy', x, y, w, angle, a);
  const baby = i % 2 === 1 ? 3 : 0;
  sheep(cast[baby], x + 0.047 * w, seat - 0.139 * v, w * 0.636, angle * 2, a, 1.36);
  prop('pacifier', x + 0.046 * w, seat - 0.15 * v, 0.257 * w, -0.09, a);
  prop('milk', x - 0.237 * w, seat - 0.067 * v, w * 0.384, -0.47 + angle * 2, a);
  prop('pram', x, y, w, angle, a);
  for (const dir of [-1, 1])
    prop('wheel', x + (0.205 * dir - 0.066) * w, y + 0.325 * v, 0.262 * w, b * motion * 2 * d, a);
}
function family(st, a, fill) {
  const { b, elapsed: t, finale, motion } = st;
  const y = 0.285;
  if (finale) {
    const uncle = sm(1.16, 2.21, t);
    actor(st, 2, 0.5, y + 0.046 - 0.024 * arc(uncle), 0.302, 0.13 * sin(b) * motion, uncle, 'uncle');
    prop('milk', 0.615, y + 0.086, 0.13, 0.38, uncle);
    prop('milk', 0.383, y + 0.086, 0.129, -0.55, uncle);
    for (const d of [-1, 1]) {
      const x = 0.5 + d * (0.175 + 0.128 * uncle);
      actor(st, d === 1 ? 3 : 1, x, y - 0.004, 0.198, -d * 0.14, 1, 'wave');
      prop('bag', x + d * 0.076, y + 0.036, 0.131, d * 0.18, uncle);
      prop('hat', x, y - 0.044, 0.202, -d * 0.172, uncle);
    }
  } else {
    pair(st, 0.5, y, 0.178, 0.126);
    prop('heart', 0.5, 0.198, 0.087, 0.113, a);
  }
  const amount = finale ? sm(0.5, 2.94, t) : fill;
  // 近處的三台嬰兒車先到，後排再一輛輛擠進走道。
  for (let i = 0; i < 9; i++) {
    const back = i < 4,
      side = i % 2 ? 1 : -1;
    const walk = back
      ? sm(0.38 + i * 0.097, 0.67 + i * 0.096, amount)
      : i === 6
        ? a
        : sm((i % 3) * 0.131, (i % 3) * 0.131 + 0.36, amount);
    if (!walk) continue;
    const u = back ? 0.5 + side * (0.418 + 0.011 * (i >> 1)) : 0.5 + 0.199 * (i - 6);
    const x = mix(0.5 + (i === 6 ? -1 : Math.sign(u - 0.5)) * 0.69, u, walk) + 0.021 * arc(walk) * motion;
    const v = back ? 0.217 + 0.117 * (i >> 1) : 0.449 + 0.015 * sin(i * 2.58);
    stroller(st, i, x, v - 0.047 * arc(walk) * motion, back ? 0.153 : i === 6 ? 0.26 : 0.224, walk, side);
  }
  if (!finale) {
    const wave = windowAt(b, 151, 223, 4);
    for (let i = 0; i < 4; i++) {
      const k = wave * sm(150 + 3 * i, 155 + 3 * i, b);
      const x = 0.192 + i * 0.202;
      stroller(st, i + 12, x, 0.371 - 0.014 * motion * cos(i + b), 0.163, k);
    }
  }
}
function finaleInvite(st, t) {
  const n = st.n;
  const meet = sm(0.44, 2.24, t),
    y = 0.304;
  const hush = n === 3 ? windowAt(t, 0.09, 1.91, 0.28) : 0;
  const squeeze = 0.122 + 0.154 * (1 - meet) + 0.043 * hush;
  const z = 0.219;
  if (n === 1) prop('seat', 0.5, y + 0.038, 0.529, 0, 1, 0.452);
  if (n === 3) prop('snap', 0.5 + motionSweep(st) * 0.3, y, 0.714, 0, 0.82 * hush, 0.61);
  for (const d of [-1, 1]) {
    const x = 0.5 + d * squeeze,
      v = y + 0.007 * d - 0.045 * arc(meet) * st.motion;
    actor(
      st,
      d === 1 ? 3 : 1,
      x,
      v,
      z,
      -d * (0.029 + 0.217 * meet) + d * hush * 0.92,
      1,
      n === 1 ? '' : 'wave',
      hush,
    );
    if (n === 1) cute(st, x, v, z, -d, meet);
  }
  if (n === 1) {
    prop('popcorn', 0.5, y + 0.086, 0.204, -0.06, sm(1.04, 2.16, t));
    for (let j = 0; j < 5; j++) {
      const f = (t * 0.605 * st.motion + j * 0.213) % 1;
      prop(
        'heart',
        0.5 + 0.184 * sin(j * 2.13) * f,
        y - 0.075 - f * 0.058,
        0.054 + 0.043 * arc(f),
        j * 0.54,
        sm(1.18, 2.14, t) * sin(PI * f),
      );
    }
  } else {
    clasp(st, 0.5, y + 0.028, squeeze, z, meet * (1 - hush));
    const join = sm(1.89, 2.9, t);
    for (let j = 0; j < 7; j++) {
      const x = (j + 0.5) / 7,
        v = 0.45 + motionSweep(st, j) * 0.017;
      if (j < 6) chain(x + 0.021, v + 0.01, x + 0.12, 0.46 + motionSweep(st, j + 1) * 0.017, 0.022, join);
      actor(st, j % 4, x, v, 0.119, 0.13 * sin(st.b + j), join);
      if (j > 0) chain(x - 0.062, v + 0.012, x - 0.085, v + 0.012 + 0.004 * sin(j), 0.018, join);
      if (n === 2 && j === 4) prop('hat', x, v - 0.03, 0.125, 0.14, join);
    }
    if (n === 3) {
      const spy = sm(1.4, 2.5, t);
      actor(st, 2, 0.817, 0.305, 0.16, 0.19, spy, 'camera');
      prop('flash', 0.857, 0.299, 0.233, 0.37, st.motion * bell(t - 2.85, 0.14));
    }
  }
}
const motionSweep = (st, j = 0) => sin(st.b * 1.78 - j * 0.8) * st.motion;
function finaleDinner(st, t) {
  const toast = sm(0.47, 1.04, t);
  const y = 0.306;
  actor(st, 1, 0.159, y, 0.194, 0.27, 1, 'wave');
  actor(st, 3, 0.841, y, 0.187, -0.16, 1, 'wave');
  for (const d of [-1, 1]) {
    const x = 0.5 + d * (0.164 - 0.055 * toast);
    actor(st, d === 1 ? 2 : 0, x, y, 0.198, -d * 0.13);
    prop(d === 1 ? 'tie' : 'hat', x, y + (d === 1 ? 0.017 : -0.041), d === 1 ? 0.088 : 0.206, -d * 0.171);
    const vx = 0.5 + d * (0.148 - 0.103 * toast),
      vy = y + 0.039 - 0.049 * toast;
    chain(x, y + 0.019, vx, vy, 0.027);
    prop('toast', vx, vy - 0.022, 0.149, -d * 0.22);
  }
  prop('flash', 0.5, y - 0.044, 0.19, 0.28, st.motion * bell(t - 1.13, 0.128));
  prop('table', 0.5, 0.406, 0.431);
  for (const d of [-1, 1]) {
    const k = sm(d === 1 ? 2.05 : 1.58, d === 1 ? 2.85 : 2.33, t);
    prop('table', 0.5 + d * (0.321 + 0.39 * (1 - k)), 0.447 - 0.052 * arc(k), 0.328, 0.16 * d * (1 - k), k);
  }
}
function finaleProposal(st, t) {
  const lift = sm(0.46, 1.22, t),
    grow = sm(1.48, 2.64, t);
  const near = 0.127 + 0.128 * grow;
  for (const d of [-1, 1])
    actor(
      st,
      d === 1 ? 3 : 1,
      0.5 + d * near,
      0.23 - 0.033 * arc(grow) * st.motion,
      0.177,
      -d * 0.274,
      1,
      d === 1 ? 'wave' : 'groom',
    );
  const r = (0.143 * lift + 0.178 * grow + 0.042 * arc(grow)) * Math.min(1, 0.467 / V.a);
  prop('ring', 0.5, 0.246 - 0.027 * grow, r, -0.12 * arc(grow), lift);
  prop(
    'flash',
    0.5 + r * 0.148,
    0.246 - 0.027 * grow - r * 0.362,
    0.127,
    0,
    grow * (0.64 + 0.25 * motionSweep(st)),
  );
  for (const d of [-1, 1]) prop('heart', 0.5 + 0.336 * d, 0.165, 0.068, 0.2 * d, grow);
}
function finaleWedding(st, t) {
  const k = sm(0.52, 2.12, t),
    land = sm(1.37, 2.19, t);
  const catchX = 0.5 + 0.122 * land;
  prop('aisle', 0.5, 0.431, 0.488, 0, 1, 0.468);
  prop('arch', 0.5, 0.303, 0.707, 0, 1, 0.615);
  pair({ ...st, b: 88 }, 0.5, 0.302, 0.198, 0.114);
  prop('cake', 0.185, 0.423, 0.245);
  actor(st, 2, catchX + 0.413 * (1 - land), 0.43 - 0.039 * arc(land), 0.264, -0.14, land, 'uncle');
  prop(
    'bouquet',
    0.598 + 0.029 * k,
    0.33 + 0.136 * k - 0.18 * arc(k) * st.motion,
    0.151 + 0.047 * k,
    Math.PI * 2 * k * st.motion,
  );
  prop('heart', 0.751, 0.387, 0.072, -0.16, land);
}
// 謝幕在主旋律結束後獨立計時。第三秒後讓每一關的紀念照都看得到當事羊。
function curtain(st) {
  const { elapsed: t, n, fc, motion } = st;
  // 全連擊時，前後排的拋花從開場接續到拍照。一般通關讓後排鼓掌。

  prop('shade', 0.5, n === 5 ? 0.228 : 0.352, 1.415, 0, 0.88, n === 5 ? 0.621 : 0.996);
  if (n <= 3) finaleInvite(st, t);
  else if (n === 4) finaleDinner(st, t);
  else if (n === 5) finaleProposal(st, t);
  else if (n === 6) finaleWedding(st, t);
  else if (n === 7) trip(st, 1, sm(0.44, 2.28, t));
  else if (n === 8) family(st, 1, 1);
  if (n >= 5 || fc) roseRain(st, sm(0.24, 1.34, t));
  if (fc) {
    const k = sm(0.09, 0.49, t);
    for (let j = 0; j < 10; j++) {
      const d = j % 2 ? 1 : -1,
        f = (j * 0.381966 + t * 0.49 * motion) % 1;
      const y = (n === 5 ? 0.288 : 0.523) - f * (n === 5 ? 0.196 : 0.425);
      const x = 0.5 + d * (0.468 - 0.321 * f + 0.051 * sin(j * 1.412));
      prop(
        j % 3 ? 'confetti' : 'bouquet',
        x,
        y,
        j % 3 ? 0.237 : 0.112,
        j + f * 3.9,
        k * sin(f * PI),
        j % 3 ? 0.294 : 0.112,
      );
    }
  }
  talk(st, bows[n > 8 ? n : n - 1][t < 1.69 ? 0 : 1], t < 1.69 ? windowAt(t, 0, 1.69, 0.16) : sm(1.69, 1.94, t));
}

export function audience(g, u, level, strength, hit, motion) {
  prepareAudience();
  const n = level,
    end = g.bm.B(g.end),
    {
      event: cue = '',
      age = 99,
      leaveAge = 2,
      away: leaving = false,
      finale = false,
      fc = false,
      elapsed = 0,
    } = g.ovation || {};
  const event = finale ? (fc ? 'full' : 'perfect') : cue;
  const b = finale ? end + elapsed * 2 : g.bt;
  const pulse = finale
    ? fc
      ? 0.93
      : 0.57
    : !event ? 0 : sm(0, 0.11, age) * sm(event === 'miss' ? 1.45 : 2.01, event === 'miss' ? 1.05 : 1.59, age);
  const away = finale
    ? 0
    : leaving
      ? sm(0.43, 1.74, age)
      : event === 'return'
        ? sm(0.43, 1.74, leaveAge) * sm(0.84, 0, age)
        : 0;
  // 下一音已接回來時，仍讓剛才的搜尋動作播完，換一個事件就停。
  if (event === 'miss' && g.ovation.series >= 2) g.searchAt = g.ovation.at;
  const st = {
    ...(stage[n - 1] || stage[6]),
    n,
    b,
    motion,
    end,
    hit,
    strength,
    light: !!g.lightFX,
    signBottom:g.signBottom,
    cheering: g.blend>=80 && b%16>=8,
    nap: n===8&&!finale?sm(251.5,255.5,b):0,
    stroke: sm(.32,.04,Math.abs(g.t-(g.lastPlayed??-99))),
    accent: Math.abs(g.t-(g.foley?.t??-99))<.65?g.foley?.tap:null,
    search: event === 'miss' && g.searchAt === g.ovation.at ? (n>=4?'filming':n%2?'search':'route') : '',
    scalp: event === 'chairs' || (event === 'perfect' && g.combo >= 24 && g.combo < 60),
    lift: 0,
    plugs: 0,
    sale: 0,
    combo: finale ? 0 : g.combo || 0,
    beat: 0.5 + 0.5 * cos(tau * b),
    event,
    pulse,
    away,
    elapsed,
    fc,
    finale,
    herd: finale ? 1 : g.herd,
    q: b / end,
    story: sm(0.29, 0.76, b / end),
    hush:
      g.haz?.some((h) => h.l === 9)
        ? Math.max(...g.haz.filter((h) => h.l === 9).map((h) => windowAt(b, h.b0 - 1, h.b1 + 0.46, 0.55)), 0)
        : 0,
    crush: finale
      ? 0
      : n === 8
        ? sm(110, 133, b) * 0.41 + 0.59 * sm(232, 246, b)
        : n === 7
          ? 0.4 * sm(135, 151, b)
          : 0,
    flash:
      motion *
      Math.max(
        ...(n === 8 ? [87, 161, 224, 246, 255, 260] : [71, 124, 162, 189, 201]).map((c) => bell(b - c, 0.34)),
      ),
  };
  const m = material.uniforms;
  m.flockTex.value = u.t1.value;
  m.ids.value = u.tI.value;
  m.screen.value.set(V.a, u.kd.value.y * u.wD.value);
  used = 0;
  group = sm(0.08, 0.4, strength);
  accents(g, st);
  seatWave(st);
  group = sm(0.28, 0.8, strength) * sm(0.07, 0.18, st.q);
  if (group > 0.005) {
    if (finale) curtain(st);
    else {
      const full = group,
        serial = role(st);
      const [a,e]=sideShow[n];
      const show=windowAt(b,a,e,.12*(e-a));
      group *= (1 - 0.77 * serial)*(1-show*.94);
      crowd(st);
      if (n > 8) { /* 巡迴關的觀眾只看戲，不演連續劇 */ }
      else if (n < 4) invite(st);
      else if (n === 4) dinner(st);
      else if (n === 5) proposal(st);
      else if (n === 7 || n === 8) {
        const change = n === 7 ? sm(113, 117, b) : sm(226, 231, b);
        const base = group;
        if (change < 1) {
          group = base * (1 - change);
          if (n === 7) trip(st, windowAt(b, 52, 116, 6), sm(59, 78, b));
          else family(st, sm(39, 57, b), sm(82, 151, b));
        }
        group = base * change;
        if (change > 0) wedding(st);
        group = base;
      } else wedding(st);
      group = full;
      if (serial > 0) {
        group *= serial;
        if (group > 0.55) g.episode = n;
        series(st);
        group = full;
      }
      if(show>.001){
        group=full*show;
        matinee(st);
        group=full
      }else{
        sale(st);
        aisleReaction(st);
        say(st)
      }
    }
  }
  meshData.instanceCount = used;
  for (const b of Object.values(buffers)) {
    b.clearUpdateRanges();
    b.addUpdateRange(0, used * 4);
    b.needsUpdate = true;
  }
  return scene;
}
