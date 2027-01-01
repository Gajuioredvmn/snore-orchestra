import {fill,TOUR,LAST,isTour} from './tour.js';
// 貼圖只在入場時製作一次。五官、道具與畫面分開，讓視線跟著身體轉動。
import { slot } from './fx.js';
import { sm } from './rig.js';
import { L } from './people.js';

const { sin, cos, PI } = Math;
const ink = '#281527',
  ivory = '#fff3da',
  red = '#c33243',
  gold = '#ffcd6f',
  turquoise = '#65e8db';
function paint(c, color, border, w = 4) {
  if (color) {
    c.fillStyle = color;
    c.fill();
  }
  if (border) {
    c.lineWidth = w;
    c.strokeStyle = border;
    c.stroke();
  }
}
function ellipse(c, x, y, w, h, color, border, l = 4) {
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, 7);
  paint(c, color, border, l);
}
function box(c, x, y, w, h, r, color, border, l) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  paint(c, color, border, l);
}
function path(c, d, color, border, w = 5) {
  const p = new Path2D(d);
  if (color) {
    c.fillStyle = color;
    c.fill(p);
  }
  if (border) {
    c.lineWidth = w;
    c.strokeStyle = border;
    c.stroke(p);
  }
}
function glow(c, x, y, w, h, colors) {
  const g = c.createRadialGradient(x - w * 0.3, y - h * 0.6, 1, x, y, h * 1.18);
  colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
  return g;
}
function text(c, s, x, y, size, fill) {
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  c.font = 'bold ' + size + 'px Huninn, sans-serif';
  c.fillText(s, x, y);
}
function shade(c, x, y, w, h) {
  const g = c.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#ffe4ae');
  g.addColorStop(1, '#cf7657');
  ellipse(c, x, y, w, h, g, ink, 5);
}
function palette(c) {
  c.lineJoin = c.lineCap = 'round';
}
function snout(c, sleep, dy = 8) {
  ellipse(c, 0, dy + 12, 51, 39, glow(c, 0, dy, 42, 44, ['#fff5ce', '#ffdfaa', '#d68a57']), ink, 3);
  ellipse(c, 0, dy, 21, 14, ink);
  ellipse(c, -8, dy - 5, 5, 3, '#fff7db');
  if (sleep) ellipse(c, 0, dy + 31, 12, 14, '#49222a', ink);
  else path(c, 'M0 19L0 29 Q-12 24 -21 34 M0 29Q12 24 21 34', null, ink, 6);
}
function bear(c, sleep) {
  palette(c);
  for (const d of [-1, 1]) {
    ellipse(c, 85 * d, -75, 36, 35, '#755039', ink, 6);
    ellipse(c, 85 * d, -75, 21, 21, '#e59c77', ink, 3);
  }
  ellipse(c, 0, -8, 106, 92, glow(c, 0, -8, 118, 106, ['#cea06d', '#955c38', '#543436']), ink, 6);
  for (const d of [-1, 1]) {
    c.save();
    c.scale(d, 1);
    ellipse(c, 71, 11, 17, 9, '#df8663');
    if (sleep) path(c, 'M36 -14Q50 -4 64 -18', null, ink, 7);
    else {
      ellipse(c, 51, -13, 11, 13, ink);
      ellipse(c, 46, -17, 3, 3, ivory);
      path(c, 'M30 -28L68 -47', null, ink, 9);
    }
    c.restore();
  }
  snout(c, sleep);
  if (!sleep) path(c, 'M-10 -63 L-6 -48 M-23 -57 L-16 -43 M3 -67L4 -54', null, '#683834', 4);
}
function placard(c, line, fill = ivory, fg = ink) {
  palette(c);
  box(c, -236, -54, 472, 108, 30, ink);
  box(c, -232, -54, 464, 99, 27, fill, ink, 5);
  text(c, line, 0, -5, Math.min(64, 402 / line.length), fg);
}
function tv(c) {
  palette(c);
  box(c, -276, -167, 552, 334, 26, '#341e39', ink, 5);
  box(c, -264, -155, 528, 305, 18, '#163b64', gold, 5);
  for (let i = 0; i < 8; i++) {
    const x = -253 + 64 * i,
      h = 60 + 56 * cos(31 * i + 5);
    box(c, x, 51 - h, 54, h, 2, '#236695');
    for (let y = 63 - h; y < 29; y += 21)
      for (let j = 0; j < 2; j++) box(c, x + 12 + 20 * j, y, 11, 9, 1, '#5095aa');
  }
  box(c, -245, -134, 151, 59, 10, red);
  ellipse(c, -221, -105, 9, 9, ivory);
  text(c, '直播', -160, -105, 39, ivory);
  path(c, 'M-120 95L-103 34Q0 -4 103 34L120 95Z', '#182c4b', ink, 6);
  path(c, 'M-51 22L0 93L51 22Z', ivory);
  path(c, 'M-15 32L0 62L15 32Z', red);
  box(c, -263, 63, 526, 84, 9, red);
}
function anchor(c, sleep) {
  palette(c);
  shade(c, 0, 0, 98, 86);
  path(
    c,
    'M-100 14Q-142 -94 -29 -94Q-14 -119 50 -97Q96 -91 99 -46L120 -28Q114 -15 100 6Q68 -8 51 -55Q-6 -21 -72 -36L-93 14Z',
    '#532d34',
    ink,
    6,
  );
  path(c, 'M-70 -60Q-21 -53 20 -82', null, '#754945', 12);
  for (const d of [-1, 1]) {
    const x = 45 * d;
    box(c, x - 36, -24, 72, 45, 12, '#d7c39c', ink, 5);
    if (sleep) path(c, 'M' + (x - 14) + ' 0 q14 14 28 0', null, ink, 6);
    else ellipse(c, x, -1, 7, 13, ink);
  }
  path(c, 'M-9 -4L9 -4', null, ink, 6);
  ellipse(c, 0, 49, sleep ? 17 : 13, sleep ? 22 : 9, '#77323c', ink, 5);
  ellipse(c, 0, sleep ? 60 : 54, 10, 5, '#ef7561');
}
function marquee(c) {
  palette(c);
  box(c, -385, -175, 770, 350, 22, '#180e23', ivory, 6);
  const g = c.createLinearGradient(0, -135, 0, 135);
  g.addColorStop(0, '#183959');
  g.addColorStop(0.7, '#bd5a56');
  g.addColorStop(1, '#ffe5a1');
  box(c, -378, -132, 756, 264, 0, g);
  ellipse(c, 201, -14, 83, 82, '#ffeea4');
  for (let i = 0; i < 14; i++) {
    const x = -376 + i * 57,
      h = 58 + 46 * sin(i * 13.97);
    box(c, x, 130 - h, 55, h, 2, '#36213d');
    for (let j = 0; j < 2; j++)
      for (let y = 116; y >= 142 - h; y -= 24) box(c, x + 9 + 21 * j, y, 10, 10, 1, '#ed9c74');
  }
  for (let y of [-154, 154]) for (let i = -9; i <= 9; i++) box(c, i * 39 - 11, y - 9, 23, 18, 4, '#f7d89f');
  for (let i = 0; i < 7; i++) box(c, -357 + 100 * i, -128, 1, 248, 0, '#fff4da38');
}
function actor(c, i) {
  palette(c);
  const t = i / 4,
    turn = Math.sin(t * PI);
  ellipse(c, 0, 6, 86, 95, '#47202b', ink, 6);
  c.save();
  c.beginPath();
  c.ellipse(0, 6, 86, 95, 0, 0, 7);
  c.clip();
  c.translate((1 - t) * 143, 0);
  c.scale(0.52 + 0.48 * t, 1);
  shade(c, 0, 7, 85, 95);
  for (const d of [-1, 1]) {
    const x = 42 * d;
    ellipse(c, x, 21, 8, 14, '#220f21');
    c.save();
    c.translate(x, 0);
    c.scale(d, 1);
    path(c, 'M-22 3L22 -9', null, ink, 9);
    path(c, 'M-43 55Q-23 39 2 56L20 44Q20 78 -43 61Z', ink, ink, 4);
    c.restore();
  }
  if (i === 4) ellipse(c, 0, 80, 12, 10, '#602031', ink);
  c.restore();
  path(c, 'M-55 89L-110 41L-112 85Q-37 143 0 116L12 89Z', '#cc373f', ink, 5);
  path(c, 'M0 85L114 45L106 99L67 115L0 115Z', '#e13f48', ink, 5);
  c.save();
  c.rotate(-0.05 + 0.14 * turn);
  path(c, 'M-88 -40Q-69 -125 -49 -108Q-11 -91 35 -112Q74 -130 84 -41Z', '#7c452e', ink, 7);
  box(c, -79, -59, 161, 34, 7, '#412838', ink, 5);
  path(
    c,
    'M-141 -63Q-129 -39 -60 -41L69 -41Q130 -41 141 -68C159 -6 77 -18 34 0Q6 14 -22 5Q-60 -11 -88 -14Q-154 -20 -141 -63Z',
    '#b4673e',
    ink,
    6,
  );
  c.restore();
}
function medic(c) {
  palette(c);
  box(c, -74, 20, 148, 92, 30, '#c1dfdf', ink, 6);
  path(c, 'M-49 29L-44 68L-14 63L-9 91M44 31L44 85L28 85', null, '#334366', 7);
  ellipse(c, 23, 85, 12, 13, '#79bcc9', ink, 4);
  shade(c, 0, -22, 95, 87);
  path(c, 'M-90 -45Q-94 -114 8 -102Q90 -103 94 -29L76 -56Q2 -64 -90 -45', '#a8a2a0', ink);
  box(c, -92, -88, 188, 25, 8, '#344d66', ink, 4);
  ellipse(c, 0, -82, 35, 36, '#e2f7ff', ink, 6);
  ellipse(c, 0, -82, 11, 11, '#648092', ink);
  for (const d of [-1, 1]) {
    ellipse(c, 44 * d, -19, 34, 33, '#d6a57b', ink, 6);
    path(c, 'M' + (44 * d - 15) + ' -23q14 18 30 0', null, ink, 6);
  }
  path(c, 'M-10 -23H10', null, ink);
  ellipse(c, 0, 30, 14, 21, '#672136', ink, 4);
  path(c, 'M-36 20Q-8 3 0 17Q19 6 37 20L29 31L2 26L-26 32Z', '#b4b0a8', ink, 3);
}
function sleepless(c) {
  palette(c);
  const hair = '#545270';
  path(
    c,
    'M-87 4L-108 -42L-78 -36L-91 -84L-51 -72L-46 -112L-21 -84L0 -120L29 -76L51 -109L56 -51L102 -71L80 -28L111 -38L85 8Z',
    hair,
    ink,
    6,
  );
  shade(c, 0, 16, 87, 85);
  for (const d of [-1, 1]) {
    const x = d * 40;
    ellipse(c, x, 22, 26, 24, '#915054');
    ellipse(c, x, 13, 25, 25, ivory, ink, 4);
    ellipse(c, x - 5, 12, 7, 9, ink);
    path(c, 'M' + (x - 18) + ' -22q18 -16 35 -9', null, ink, 5);
  }
  path(c, 'M-19 72Q-4 61 21 70', null, ink, 6);
  path(c, 'M76 -11Q33 55 76 56Q109 56 76 -11', '#95eee9', ink, 4);
}
export function interludeArt(n) {
  if (n === 1) {
    slot('grr', 264, 234, (c) => bear(c, false));
    slot('zzz', 264, 234, (c) => bear(c, true));
    slot('paw', 94, 70, (c) => {
      ellipse(c, 0, 0, 42, 31, '#995636', ink, 6);
      for (let i = -1; i <= 1; i++) ellipse(c, 19 * i, 15, 7, 13, ivory, ink, 3);
    });
    slot('growl', 480, 120, (c) => placard(c, '吵死熊了！'));
    slot('doze', 480, 120, (c) => placard(c, '借我睡一下…'));
  } else if (n === 2) {
    slot('bulb', 110, 78, (c) => {
      box(c, -51, -35, 102, 70, 18, ink);
      box(c, -45, -28, 90, 56, 11, '#ffffff');
      box(c, -37, -21, 74, 9, 4, '#fefeee');
    });
  } else if (n === 4) {
    slot('news', 560, 344, tv);
    slot('talking', 250, 244, (c) => anchor(c, false));
    slot('passed', 250, 244, (c) => anchor(c, true));
    slot('mic', 108, 206, (c) => {
      box(c, -11, -4, 22, 97, 5, ink);
      ellipse(c, 0, -53, 42, 44, '#465568', ink, 5);
      box(c, -50, -22, 100, 61, 6, red, ivory, 5);
      text(c, '鼾', 0, 8, 43, ivory);
    });
    for (const [i, s] of ['全台鼾災！', '主播也睡了'].entries())
      slot('banner' + i, 512, 82, (c) => text(c, s, 0, 0, 68, ivory));
  } else if (n === 5) {
    slot('judgment', 480, 120, (c) => placard(c, '前衛藝術！', gold));
    slot('standing', 480, 120, (c) => placard(c, '睡得真好！', ivory));
    for (const i of [8, 9, 10])
      slot('vote' + i, 140, 162, (c) => {
        box(c, -10, 12, 20, 64, 4, '#be7135', ink);
        ellipse(c, 0, -12, 64, 62, ivory, red, 7);
        text(c, i, 0, -12, 83, red);
      });
  } else if (n === 6) {
    slot('quiet', 480, 120, (c) => placard(c, '請保持安靜', turquoise));
    slot('loud', 480, 120, (c) => placard(c, '齁～嚕嚕嚕！', gold));
  } else if (n === 7) {
    slot('west', 780, 366, marquee);
    for (let i = 0; i < 5; i++) slot('star' + i, 304, 250, (c) => actor(c, i));
    slot('cut', 480, 120, (c) => placard(c, '誰在配音？'));
  } else if (n === 8) {
    slot('doctor', 232, 256, medic);
    slot('mo', 244, 254, sleepless);
    slot('awake', 480, 120, (c) => placard(c, '只剩我醒著？', ivory));
  }
}

const start = [0, 10, 12, 188, 44, 133, 85, 27, 247],
  seen = [0, 12, 14, 189, 47, 135, 86, 28, 249],
  end = [0, 24, 26, 200, 60, 150, 94, 37, 262];
fill(start,'interStart',1e6);fill(seen,'interSeen',1e6);fill(end,'interEnd',1e6);
export function interlude(g, motion, show, coord) {
  const b = g.bt,
    n = g.st.song;
  if (b < start[n] || b >= end[n]) {
    if (g.sceneActor) {
      const p = g.sceneActor;
      p.nd = p.rT = p.inh = 0;
      p.lidT = null;
      p.look = [0, 0];
      g.sceneActor = null;
    }
    return;
  }
  if (b >= seen[n]) g.climax = n;
  const a = sm(start[n], seen[n] - 0.04, b) * sm(end[n], end[n] - 1, b),
    pulse = 0.5 + 0.5 * cos(PI * 2 * b),
    age = Math.max(0, g.t - (g.lastPlayed ?? -10)),
    hit = sm(0.68, 0.09, age),
    sway = motion * sin(PI * 0.5 * b),
    jolt = motion * hit;
  const float = (k, x, y, size, r = 0, opacity = 1, sx = 1, c, add) =>
    show(k, x, y, size, a * opacity, r, sx, c, add);
  const gleam = (x, y, s, v, c) => float('dot', x, y, s, 0, v, 1, c, 1);
  const snooze = (x, y, s = 1, alpha = 1) => {
    for (let i = 0; i < 3; i++) {
      const u = (((b * 0.21 + i / 3) % 1) + 1) % 1;
      float(
        'z' + (i + 1),
        x + s * (0.046 * u + motion * 0.015 * sin(6 * u)),
        y + 0.165 * u,
        0.024 + 0.021 * u,
        -0.15,
        sin(u * PI) * alpha,
      );
    }
  };
  if (n === 1) {
    const d = sm(15.8, 17.3, b),
      x = -0.272 + 0.006 * sway,
      y = 0.666 + 0.013 * sway * (1 - d) - 0.013 * d + 0.01 * pulse * d * motion;
    float(d > 0.44 ? 'zzz' : 'grr', x, y, 0.103 + 0.011 * hit * d, -0.12 * d + 0.035 * sway);
    for (const dir of [-1, 1])
      float(
        'paw',
        x + dir * 0.077,
        0.58 + (dir === -1 ? 0.053 : 0) * (1 - d) * (0.5 + sway * 0.5),
        0.023,
        0.15 * dir,
      );
    float(d > 0.44 ? 'doze' : 'growl', 0.137, 0.699 + 0.012 * sway, 0.063, d > 0.44 ? -0.074 : 0.072);
    if (d > 0.44) snooze(-0.19, y + 0.062, 1, d);
  } else if (n === 2) {
    // 只讓燈槽沿正拍輪流點亮，車內人臉保持暖色，不做全屏頻閃。
    const c = [
      [1, 0.66, 0.21],
      [0.3, 0.97, 1],
      [1, 0.25, 0.45],
      [1, 0.85, 0.42],
    ];
    for (let j = 0; j < 10; j++) {
      const x = (j - 4.5) * 0.084,
        y = 1.275;
      const d = 0.5 + 0.5 * cos(j * 0.89 - b * PI),
        w = 0.18 + 0.78 * d;
      float('bulb', x, y, 0.022, 0, 0.84, 1, c[j % 4]);
      gleam(x, y, 0.073 + 0.013 * d, w * (0.66 + 0.29 * jolt) * motion, c[j % 4]);
      if (j % 2 === 1) gleam(x - 0.04, 0.92, 0.19, 0.31 * d * motion, c[j % 4]);
    }
    const angle = b * PI * 0.5;
    L.spot.value.set(1.9 * sin(angle), -0.2, 1.1, 1.23);
    L.spotC.value.set(
      1.26 + cos(angle) * 0.49,
      0.94,
      1.18 - cos(angle) * 0.84,
      0.8 * a * motion * (0.56 + 0.44 * jolt),
    );
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.193,
        k = 0.5 + 0.5 * cos(i * 1.8 - angle * 2);
      float(
        i % 2 ? 'n1' : 'n2',
        x + 0.016 * sway,
        0.302 + 0.078 * k * motion,
        0.039 + 0.008 * k,
        0.17 * sway,
        0.66 + 0.29 * k,
        1,
        c[i],
      );
    }
  } else if (n === 4) {
    const sleep = sm(49.3, 51.25, b),
      x = -0.079,
      y = 0.936 + 0.018 * sway,
      scale = 0.62 + 0.38 * a,
      off = 0.693 + 0.009 * motion * sin(b * 3.14);
    float('news', x, y, 0.203 * scale);
    float(
      sleep > 0.42 ? 'passed' : 'talking',
      x,
      y + 0.077 - 0.036 * sleep + 0.012 * sway,
      0.134 * scale,
      -0.3 * sleep + 0.032 * sway,
    );
    float('mic', x + 0.168, y + 0.017 - 0.044 * sleep, 0.096 * scale, 0.27 - 0.71 * sleep);
    float(sleep > 0.42 ? 'banner1' : 'banner0', x, y - 0.12, 0.046 * scale);
    if (sleep > 0.42) snooze(x + 0.15, y + 0.087, 1, sleep);
    float('star', -0.131, off, 0.019 + 0.007 * pulse, b, 0.73);
  } else if (n === 5) {
    const t = sm(137, 139, b);
    float(t < 0.5 ? 'standing' : 'judgment', 0, 0.994 + 0.014 * sway, 0.067, 0.03 * sway);
    for (let i = -1; i <= 1; i++) {
      const jump = sm(134 + (i + 1) * 2.6, 135 + (i + 1) * 2.6, b);
      float(
        'vote' + (8 + i + 1),
        i * 0.203,
        0.74 + 0.134 * jump + 0.013 * sway,
        0.084 + 0.014 * motion * hit,
        i * -0.117 + 0.08 * sway,
        jump,
      );
    }
    for (let j = 0; j < 6; j++) {
      const x = (j - 2.5) * 0.138;
      float('z' + ((j % 3) + 1), x, 0.336 + 0.061 * ((b * 0.15 + j * 0.37) % 1), 0.034, -0.16, 0.72);
    }
  } else if (n === 6 && g.st.J) {
    const p = g.st.J,
      o = coord(p),
      d = sm(87.5, 88.65, b);
    g.sceneActor = p;
    p.wake = 1 - d;
    p.lidT = 0.94 * (1 - d);
    p.mood = 1 - d;
    p.look = [-0.53 * sway, -0.3];
    p.rT = d * 0.21 * a;
    p.nd = d * (0.08 + 0.09 * hit) * a;
    p.inh = hit * d * 0.45;
    const pending = b < 88.5;
    float(
      pending ? 'quiet' : 'loud',
      o.x,
      o.y - 0.075,
      pending ? 0.045 : 0.058 + 0.006 * jolt,
      pending ? 0.04 * sway : 0.059 * sway,
    );
    if (!pending) {
      snooze(o.x + 0.101, o.y + 0.048, 1, d);
      for (const dir of [-1, 1]) {
        float(
          'burst',
          o.x + dir * 0.199,
          o.y + 0.038,
          0.069 + 0.047 * jolt,
          dir * 0.26,
          d * 0.78,
          1,
          [1, 0.69, 0.29],
        );
        float('n1', o.x + dir * (0.238 + 0.035 * sway), o.y + 0.077, 0.042, dir * 0.18, d);
      }
    }
  } else if (n === 7) {
    const t = sm(29, 31, b),
      d = sm(31, 31.6, b),
      y = 0.825;
    float('west', 0, y, 0.196, 0, 0.98);
    float('star' + Math.round(t * 4), -0.076 * t, y + 0.011 * sway, 0.136 + 0.021 * t, -0.065 * t);
    float('cut', 0, y - 0.226, 0.064, 0.014 * sway, d);
    const p = g.st.P[1],
      look = sm(30.4, 31.3, b) * sm(36.94, 35, b);
    g.sceneActor = p;
    p.lidT = look > 0.01 ? 0.66 * look : null;
    p.look = [-0.4 * look, 0.8 * look];
    float('q', 0.158, y + 0.041, 0.062, 0.14, d);
  } else if (n === 8 && g.st.J) {
    const p = g.st.J,
      o = coord(p),
      d = sm(249.8, 252.2, b);
    g.sceneActor = p;
    p.wake = 1 - d;
    p.lidT = 0.91 * (1 - d);
    p.mood = 0.28 * (1 - d);
    p.rT = -0.21 * d * a;
    p.nd = (0.1 + 0.08 * hit) * d * a;
    float('doctor', -0.027, 0.333 + 0.011 * sway, 0.128, 0.16 + 0.1 * sway);
    float('mo', 0.212, 0.342 + 0.005 * sway, 0.133, -0.09);
    float('awake', 0.103, 0.526, 0.058, 0.044, d);
    snooze(-0.067, 0.392, -1, 0.96);
    snooze(o.x - 0.046, o.y + 0.058, -1, d);
  }
}
