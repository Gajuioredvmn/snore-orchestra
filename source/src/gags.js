// 八個場景的無聲笑點。所有位置沿用原始場景的半高座標，操作提示永遠畫在前面。
import { interlude, interludeArt } from './interludes.js';
import { T } from './gl.js';
import { cl, sm, mix } from './rig.js';
import { bg } from './stage.js';
import { slot, plate, SP } from './fx.js';

const { sin, cos, PI, abs } = Math;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const at = new T.Vector3();
const phase = (b, a, c, s = 0.5) => sm(a, a + s, b) * sm(c, c - s, b);
const arc = (x) => 4 * x * (1 - x);
const coord = (p) => plate(p.mouth(at), {});
const frames = [];
function show(k, x, y, s, a = 1, r = 0, sx = 1, c, add) {
  if (a > 0.005 && s > 0.0001) frames.push({ k, x, y, s, a, r, sx, c, add });
}

const gold = '#ffdd8d',
  cream = '#fff6d8',
  ink = '#301831',
  rose = '#bd2947';
function box(c, x, y, w, h, r, color, line, lw = 4) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = color;
  c.fill();
  if (line) {
    c.lineWidth = lw;
    c.strokeStyle = line;
    c.stroke();
  }
}
function text(c, word, x, y, px, color, bold = true) {
  c.fillStyle = color;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.font = (bold ? 'bold ' : '') + px + 'px Huninn, sans-serif';
  c.fillText(word, x, y);
}
function chevron(c, x, y, s, w) {
  c.beginPath();
  c.moveTo(x - w, y - s);
  c.lineTo(x, y);
  c.lineTo(x - w, y + s);
  c.stroke();
}
function wave(c) {
  c.lineCap = 'round';
  for (const [col, w] of [
    [ink, 16],
    [gold, 8],
  ]) {
    c.lineWidth = w;
    c.strokeStyle = col;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.arc(-80, 0, 48 + i * 29, -0.69, 0.69);
      c.stroke();
    }
  }
}
function sign(c, line) {
  box(c, -468, -69, 936, 138, 16, '#0c0f11', '#514846');
  box(c, -458, -60, 916, 120, 11, '#110f12', '#050305');
  text(c, line, 0, 0, 84, gold);
  c.globalCompositeOperation = 'source-atop';
  c.fillStyle = '#1f100cb5';
  for (let x = -448; x < 452; x += 7) c.fillRect(x, -60, 1.4, 120);
  for (let y = -56; y < 60; y += 7) c.fillRect(-452, y, 904, 1.6);
  c.strokeStyle = '#ed9243';
  c.lineWidth = 8;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (let i = 0; i < 2; i++) {
    chevron(c, -365 - i * 24, 0, 19, 14);
    chevron(c, 365 + i * 24, 0, 19, -14);
  }
}
function license(c) {
  box(c, -172, -92, 344, 184, 13, '#ffeecc', ink, 9);
  box(c, -160, -80, 320, 160, 5, '#fff6d9', rose, 3);
  text(c, '結婚書約', 0, -34, 53, rose);
  for (const [x, s] of [
    [-86, '咩先生'],
    [28, '咩小姐'],
  ]) {
    text(c, s, x, 33, 31, ink);
    box(c, x - 47, 54, 94, 3, 1, '#855446');
  }
  for (const x of [-135, 135]) text(c, '♥', x, -35, 35, rose);
}
function stamp(c) {
  c.strokeStyle = rose;
  c.lineWidth = 6;
  for (const r of [61, 53]) {
    c.beginPath();
    c.arc(0, 0, r, 0, PI * 2);
    c.stroke();
  }
  text(c, '核准', 0, -6, 38, rose);
  text(c, '★', 0, 29, 20, rose);
}
function glasses(c) {
  box(c, -99, -19, 198, 24, 6, '#f4d69b', ink, 7);
  for (const side of [-1, 1]) {
    const x = side * 48;
    box(c, x - 43, -32, 86, 64, 11, cream, ink, 7);
    box(c, x - 34, -23, 68, 46, 6, side > 0 ? '#3478c8' : '#cb3647');
    c.strokeStyle = '#ffffff9c';
    c.lineWidth = 5;
    c.beginPath();
    c.moveTo(x - 22, -1);
    c.lineTo(x - 12, -15);
    c.stroke();
  }
}
function ticket(c, n) {
  box(c, -93, -60, 186, 120, 13, cream, '#28223c', 7);
  box(c, -85, -52, 170, 23, 5, '#446976');
  text(c, '綿 羊 門 診', 0, -39, 18, cream);
  text(c, n, 0, 16, n === '∞' ? 92 : 71, rose);
}
export function gagArt(n) {
  interludeArt(n);
  if (n === 1) {
    slot('shake', 94, 164, wave);
    slot('clang', 226, 135, (c) => {
      c.strokeStyle = ink;
      c.lineWidth = 17;
      c.lineJoin = 'round';
      c.font = 'bold 99px Huninn';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.strokeText('喀啦', 0, -1);
      text(c, '喀啦', 0, -1, 99, gold);
    });
  }
  if (n === 2)
    for (const [i, line] of ['本車禁止打呼', '除非跟得上拍子', '下一站　夢鄉'].entries())
      slot('rail' + i, 948, 150, (c) => sign(c, line));
  if (n === 3) {
    slot('snoring', 212, 144, (c) => {
      c.lineJoin = 'round';
      c.lineWidth = 16;
      c.strokeStyle = '#25182f';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = 'bold 94px Huninn';
      c.strokeText('齁～', 0, 0);
      text(c, '齁～', 0, 0, 94, '#ffdf8f');
    });
  }
  if (n === 6) {
    slot('vows', 360, 200, license);
    slot('stamp', 144, 144, stamp);
  }
  if (n === 7) slot('movie', 214, 82, glasses);
  if (n === 8) {
    slot('nurse', 183, 114, (c) => {
      box(c, -85, -46, 170, 92, 18, cream, ink, 9);
      box(c, -31, -9, 62, 19, 2, rose);
      box(c, -10, -31, 20, 62, 2, rose);
    });
    for (const n of ['49', '50', '88', '99', '∞']) slot('wait' + n, 202, 135, (c) => ticket(c, n));
  }
}

// 關卡一／二的笑點在進入觀眾席之前，會跟著場景自然退掉。
function cabin(g, motion) {
  const b = g.bt,
    t = g.t,
    age = t - (g.lastPlayed ?? -20);
  const hit = age >= 0 ? sm(0.63, 0.075, age) : 0;
  const wet = sm(0.5, 0.12, bg.u.mask.value) * hit;
  const k = wet * sm(4, 8, b) * motion;
  const f = t * 48;
  bg.u.cabin.value.set(0.0075 * sin(f) * k, 0.0028 * cos(f * 1.13) * k);
  if (wet > 0.01) {
    for (const side of [-1, 1]) {
      const x = side === 1 ? 0.143 : -0.361;
      show('shake', x, 0.785 + 0.017 * sin(f) * k, 0.071 + 0.012 * k, wet, 0.12 * side, side);
    }
    show('clang', 0.203, 0.57 + 0.029 * k, 0.057, wet * sm(5, 6, b), 0.145 + 0.07 * k);
  }
}

function train(g) {
  const b = g.bt;
  // 整塊換字，字高以車廂原本的橘色到站燈牌為準。
  const a = phase(b, 1, 26, 0.52) * sm(0.36, 0.012, bg.u.mask.value);
  const i = b < 7.9 ? 0 : b < 17 ? 1 : 2,
    swap = b < 12 ? b - 7.9 : b - 17;
  show('rail' + i, 0, 1.002, 0.076, a, 0, 0.883);
  if (a)
    for (const side of [-1, 1])
      show('dot', side * 0.384, 1.002, 0.049, a * (0.17 + 0.2 * Math.exp(-abs(swap) * 5)));
}

function patrol(g, motion) {
  const { st, bt: b, t } = g,
    y = st.yan;
  if (!st.sleep || !y || b < 188) return;
  // 最後一床巡完，班長自己的鼻泡跟著他最後四次吸氣一起長大。
  const breathe = 0.5 - 0.5 * cos(((b - 188) * PI) / 2),
    start = sm(188, 190, b);
  y.bl = start * (0.27 + 0.51 * breathe);
  y.nd += start * (0.047 + 0.081 * breathe) * motion;
  y.rT += 0.18 * start * motion;
  const o = coord(y),
    air = sm(188, 189, b);
  const dx = o.x > 0.025 ? -1 : 1;
  show('snoring', o.x + dx * 0.278, o.y + 0.098 + 0.035 * breathe, 0.066 + 0.012 * breathe, air, 0.15 * dx);
  for (let i = 0; i < 2; i++) {
    const k = ((b - 188) / 4 + 0.5 * i) % 1;
    show(
      'z' + (i + 1),
      o.x - dx * (0.222 + 0.052 * sin(k * 3)),
      o.y + 0.08 + 0.19 * k,
      0.031 + 0.022 * k,
      air * sin(k * PI),
      -0.35,
    );
  }
}
const musicians = ['ba', 'cai', 'baby', 'dog', 'du', 'ma', 'zhen', 'xia', 'hu', 'yao', 'fang', 'lai'];
const instruments = 'VLVWRDRWLVDR';
function hall(g, motion) {
  const { st, bt: b } = g;
  if (b > 155 || b < 0) return;
  // 每次要加進呼嚕合唱前，四位後排樂手先一起打瞌睡，樂器滑到被子上。
  for (const [i, key] of musicians.entries()) {
    const p = st.S.by[key];
    if (!p) continue;
    const entry = [36, 68, 132][st.grp.find((row) => row.includes(p)).indexOf(p)];
    const down = sm(entry - 6 + (i % 4), entry - 3 + (i % 4), b);
    p.wake = 1 - down;
    p.lidT = down === 1 ? null : mix(0.82, 0, down);
    p.look = [Math.sin(i + PI * b * 0.25) * 0.13, -0.28];
    p.nd = 0.06 * sin(b * 1.57 + i) * motion * (1 - down) + 0.19 * down * sm(entry + 9, entry + 3, b);
    p.rT = (i % 2 ? 1 : -1) * (0.056 * cos(b * 1.57) * motion + 0.23 * down) * sm(entry + 10, entry + 4, b);
    const o = coord(p),
      hand = i % 2 ? 1 : -1;
    const a = sm(0, 3, b) * sm(entry + 6, entry + 1, b);
    if (a > 0) {
      const slip = arc(down);
      show(
        'ins_' + instruments[i],
        o.x + hand * 0.027 * (1 - down),
        o.y - 0.086 - 0.065 * down + 0.014 * slip,
        0.053,
        a,
        hand * (0.18 + 0.13 * sin(b * PI) * motion + down * 1.28),
      );
      show('z' + (1 + (i % 3)), o.x + 0.036 * hand, o.y + 0.06 + down * 0.04, 0.035, a * down, -0.13);
    }
  }
}

// 圖書館的「噓」結束後，她又探頭，這次來當證婚人。
export const witness = (g) =>
  g?.run &&
  !g.mini &&
  !g.dead &&
  !g.ovation?.finale &&
  ((g.bt > 75.1 && g.bt < 81.6) || (g.bt >= 84.7 && g.bt < 94.2));
function library(g, motion) {
  const { st, bt: b } = g;
  if (!witness(g) || !st.J || b >= 84) return;
  const o = coord(st.J),
    a = phase(b, 75.45, 81.42, 0.52),
    seal = sm(78.35, 78.67, b);
  const x = o.x,
    y = o.y - 0.073 + 0.014 * sin(b * 4) * motion * (1 - seal);
  st.J.look = [0, -0.6];
  st.J.mood = 1 - seal;
  show('vows', x, y, 0.072, a, 0.045);
  if (seal > 0) {
    show('stamp', x + 0.087, y - 0.022 + 0.126 * (1 - seal), 0.036 + 0.052 * (1 - seal), a * seal, 0.26);
    show('burst', x + 0.087, y - 0.022, 0.125, a * sm(79.22, 78.62, b) * seal * motion);
  }
}
function cinema(g, motion) {
  const { bt: b } = g;
  // 第一隻從爆米花桶探頭，第二隻從飲料杯跳出，兩位都自備立體眼鏡。
  for (let j = 0; j < 3; j++) {
    const start = [74, 123, 166][j],
      a = phase(b, start, start + 18, 1.6);
    if (!a) continue;
    const critic = g.st.P[0]; // 被搶走爆米花的鄰座瞥一眼又睡著
    const glance = phase(b, start + 3, start + 10, 1.2);
    if (critic) {
      critic.lidT = glance > 0.005 ? 0.7 * glance : null;
      critic.look = [0.72 * glance, -0.55 * glance];
    }
    for (let i = 0; i <= j; i++) {
      const hop = sm(start + i, start + 3 + i, b);
      const x = [-0.125, 0.115, 0.34][i] + 0.015 * sin(b * PI * 0.5 + i) * motion;
      const y =
        [-0.188, -0.243, -0.224][i] -
        0.115 * (1 - hop) +
        0.048 * arc(hop) * motion +
        0.006 * sin(b * PI + 3 * i) * motion;
      const size = 0.084 * (0.77 + 0.23 * hop);
      show('sh3', x, y, size, a, 0.1 * motion * cos(b + i));
      show('movie', x, y + 0.18 * size, size * 0.22, a, 0.1 * motion * cos(b + i));
      for (let k = 0; k < 4; k++) {
        const u = cl(hop * 1.45 - k * 0.08);
        show(
          'corn',
          x + 0.055 * (k - 1.5) * u,
          y + 0.081 * arc(u) + 0.009 * k,
          0.021,
          sin(u * PI) * a,
          k + u * 4,
        );
      }
    }
  }
}
function clinic(g, motion) {
  const { bt: b } = g;
  // 受診羊群一批多過一批；牠們的紙票在診所下方，跟能點的 45~48 號分開。
  if (confused(g) && g.st.J) {
    const nurse = g.st.J;
    nurse.look = [0.53 * sin(b * 0.79), -0.57];
    const o = coord(nurse);
    if (b < 250) show('q', o.x + 0.11, o.y + 0.071, 0.036, 0.9, 0.16);
  }
  for (const [start, count] of [
    [67, 1],
    [119, 3],
    [218, 5],
    [246, 9],
  ]) {
    const a = phase(b, start, start + 21, 2);
    if (!a) continue;
    for (let i = 0; i < count; i++) {
      const mask = sm(start + i * 0.75, start + 2.5 + i * 0.75, b) * a;
      const x = [0.289, 0.07, -0.157, -0.354, 0.401, 0.186, -0.035, -0.25, -0.406][i];
      const y =
        -0.225 + 0.012 * sin(b * PI * 0.5 - i * 0.73) * motion - 0.18 * (1 - mask) + (i > 4 ? 0.09 : 0);
      const s = i > 4 ? 0.063 : 0.085;
      show(i % 2 ? 'sh3' : 'sh2', x, y, s, mask, 0.07 * cos(b + i) * motion);
      if (!i) show('nurse', x, y + 0.7 * s, 0.025, mask, -0.1);
      else if (i <= 4)
        show(
          'wait' + (count === 9 && i === 4 ? '∞' : ['', '49', '50', '88', '99'][i]),
          x,
          y - 0.34 * s,
          0.028,
          mask,
          -0.12,
        );
    }
  }
}
export const confused = (g) =>
  g?.run &&
  !g.mini &&
  !g.dead &&
  !g.ovation?.finale &&
  ((g.bt >= 219 && g.bt < 235) || (g.bt >= 247 && g.bt <= 262));
export function sightGags(g, dt) {
  bg.u.cabin.value.set(0, 0);
  if (!g?.run || g.mini || g.dead || g.ovation?.finale) return;
  const motion = reduced.matches ? 0.12 : 1;
  frames.length = 0;
  switch (g.st.song) {
    case 1:
      cabin(g, motion);
      break;
    case 2:
      train(g);
      break;
    case 3:
      patrol(g, motion);
      break;
    case 5:
      hall(g, motion);
      break;
    case 6:
      library(g, motion);
      break;
    case 7:
      cinema(g, motion);
      break;
    case 8:
      clinic(g, motion);
      break;
  }
  interlude(g, motion, show, coord);
  if(!g.lightFX){
    for(const q of [g.mimicCue,g.echoCue,g.soloCue,g.breathCue]){
      if(!q||g.t<q.t||g.t>=q.t+q.d)continue;
      const u=(g.t-q.t)/q.d,side=q.l%2===0?1:-1;
      if(q.l==null){
        for(const p of g.st.P){
          const o=coord(p);
          show('dot',o.x+.045*(1-u),o.y+.09*(1-u),.014,arc(u)*.86)
        }
      }else if(g.st.P[q.l]){
        const o=coord(g.st.P[q.l]);
        show('n2',o.x+side*(.054+.021*motion*u),o.y+.09+.08*motion*u,.036,arc(u),.14*side)
      }
    }
    const v=g.guest;
    if(v?.song===1&&g.t>=v.t&&g.t<v.t+.46){
      const u=(g.t-v.t)/.46;
      show('n2',-.27+.06*u,.666+.076*u,.052,arc(u),-.19)
    }
  }
  // 物件收到自己的重拍才動，沿用原本位置。不在角色頭部或落點上加提示。
  const f=g.foley;
  if(f&&g.t>=f.t&&g.t<f.t+.36&&!g.lightFX){
    const u=(g.t-f.t)/.36,k=arc(u)*motion,d=f.side;
    const age=g.t-(g.aside?.t??-9);
    switch(g.st.song){
      case 1:
        if(f.tap==='steam'&&bg.u.mask.value<.34){
          for(let j=0;j<3;j++)show('dot',.21+.016*sin((u+j)*6),.57+.10*u+.031*j,.027+j*.008,k*.67)
        }else if(bg.u.mask.value<.34)show('shake',d*.32,.66,.062+.018*k,k,.2*d,d);
        break;
      case 2:
        if(bg.u.mask.value<.34)show('dot',d*.34,1.002,.075,k*.72,0,1,[.96,.88,.55],1);
        break;
      case 4:
        if(f.tap==='remote')show('dot',.28,.66,.032+.019*k,k*.83);
        if(f.tap==='bark'||f.tap==='yip')show('shake',.33,-.57,.046+.013*k,k,.13*d,d);
        if(f.tap==='snap'&&g.st.march(g.bt))show('star',d*.26,-.58,.022+.013*k,k*.9,.4*d);
        break;
      case 5:
        if(f.tap==='cough'||f.tap==='throat')show('shake',d*.33,.73,.062,k,.2*d,d);
        else if(age>=0&&age<1.15)show('n2',d*.33,.73+u*.07,.041,k,.27*d);
        break;
      case 6:
        if(f.tap==='keys'||f.tap==='stamp'||f.tap==='type'||f.tap==='flip2'||f.tap==='paper')show('leaf',d*(.41-u*.086),.46+.135*k,.049,k,d*(u*3-1));
        break;
      case 7:
        if(f.tap==='sip'||f.tap==='gulp')show('dot',-.27,-.29+.15*u,.031,k*.8);
        else if(f.tap!=='room'&&f.tap!=='reel')show('corn',-.20+d*.1*u,-.25+.17*k,.028,k,u*4);
        break;
      case 8:
        if(f.tap==='pulse'||f.tap==='bell')show('dot',d*.338,.39,.042+.019*k,k*.7,0,1,[.39,.96,.86],1);
        else if(confused(g))show('q',d*.336,.379+.071*k,.036,k,d*.15);
        break;
    }
  }
  // 保留所有操作圖示與原本粒子的空間。
  if (frames.length && SP.im.length + frames.length + SP.L.length < SP.p.length / 16)
    SP.im.unshift(...frames);
}
