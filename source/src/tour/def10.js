// 第十關 午休教室：季名站在後面記名字。每寫上一個名字，就多一個人打呼；她轉過來看到誰，誰就憋住。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
const Q = new T.Vector3(), _m = new T.Matrix4(), _r = new T.Matrix4();
const AX = [0, 2.35], BOARD = [0, 3.68, 1.26, 2.66, .92]; // 黑板：x 中心、y、下緣、寬、高
// 寫名字的時候：名字、開始寫、寫完、黑板上的位置（左上角算起，單位是黑板的百分比）
export const NAMES = [['范盒', -3, 0], ['江話', 13.6, 16.4], ['甄愛睡', 45.4, 48.6], ['賴皮', 93.4, 96.6]];
const SPOT = [[.215, .40], [.215, .70], [.785, .40], [.785, .70]], WHO = ['heh', 'jhu', 'ais', 'lpi'];
function art() {
  word('hold10', '憋住！', { font: 'DelaGothicOne', px: 76, c: '#fff6d8', c2: '#ffb52e', ol: '#3a2008', grow: .06 });
  word('look10', '？', { font: 'DelaGothicOne', px: 84, c: '#ffffff', c2: '#ff8a7a', ol: '#3a0f14' });
  word('note10', '傳下去', { font: 'Iansui', px: 84, c: '#ffffff', c2: '#ffe6a0', ol: '#1c3a30', grow: .03 });
}
// 黑板上的粉筆字：一張透明的畫布，貼在真的黑板前面
class Chalk {
  constructor() {
    const [x, y, z, w, h] = BOARD; this.cv = document.createElement('canvas'); this.cv.width = 1330; this.cv.height = 460; this.c = this.cv.getContext('2d'); this.key = '';
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([x - w / 2, y, z, x + w / 2, y, z, x + w / 2, y, z + h, x - w / 2, y, z + h]), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.t = new T.CanvasTexture(this.cv); this.t.generateMipmaps = true; this.t.minFilter = T.LinearMipmapLinearFilter; this.t.anisotropy = 4; this.t.premultiplyAlpha = true;
    this.u = { t: { value: this.t }, c: { value: new T.Vector3(1, 1, 1) } };
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: 'out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;uniform vec3 c;in vec2 u;out vec4 q;void main(){vec4 k=texture(t,u);q=vec4(k.rgb*c,k.a);}' }));
    this.mesh.frustumCulled = false; scene.add(this.mesh);
  }
  // list：[文字, x, y, 寫到哪裡 0～1, 大小, 顏色]
  draw(list) {
    const key = list.map((a) => a[0] + Math.round(a[3] * 40)).join(); if (key === this.key) return; this.key = key;
    const { c, cv } = this, W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); c.textBaseline = 'middle'; c.lineCap = 'round';
    for (const [s, x, y, u, px, col] of list) {
      if (u <= 0) continue; c.font = `${px}px Iansui`; const w = c.measureText(s).width, x0 = x * W - w / 2;
      c.save(); c.beginPath(); c.rect(x0 - 12, y * H - px, (w + 24) * u, px * 2); c.clip(); c.fillStyle = col; c.globalAlpha = .93; c.fillText(s, x0, y * H);
      c.strokeStyle = col; c.globalAlpha = .28; c.lineWidth = 2.5; c.strokeText(s, x0 + 1.5, y * H + 1); c.restore();
    }
    // 粉筆粗粗的質感：挖掉細小的點
    c.save(); c.globalCompositeOperation = 'destination-out'; let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; c.fillStyle = '#000'; for (let i = 0; i < 2600; i++) { c.globalAlpha = .25 + .5 * R(); c.fillRect(R() * W, R() * H, 2 + 3 * R(), 1.6); } c.restore();
    this.t.needsUpdate = true;
  }
}
export default (basic) => ({
  set: 's10', song: 10, spr: art, lanes: WHO.slice(), tx: [-.385, -.125, .125, .38], co: [0, .05], ly: -.08,
  name: '午休教室', mv: '第十樂章', tune: '莫札特〈小星星變奏曲〉', amb: 'lib', ambG: .5, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'ji' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [1.0, .22, 0], bpm: 112,
  dreamRamp: (b) => sm(176, 183, b) * sm(300, 290, b),
  singer: (b, m) => m < 64 ? 0 : m < 69 ? 1 : m < 74 ? 2 : 3,
  init(st, set) {
    basic(st, set); st.S = set; st.J = set.by.ji; st.JB = set.C.body_ji; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.film = null; st.chalk = st.chalk || new Chalk(); scene.add(st.chalk.mesh); st.self = 0; st.jx = 0; st.extra = null;
    const j = st.J; st.yw = 0; st.yv = 0; st.face = 0; st.eye = [0, 0]; j.wake = 1; j.lidT = .8; j.wT = 0; j.feel = -.1; st.paper = null; st.dust = 0;
    const inv = new T.Matrix4().copy(j.h.M0).invert(); j.h.pv = new T.Vector3(AX[0], AX[1], 1.0).applyMatrix4(inv); j.h.pv.y = -.9;
  },
  may: (l, b) => b >= NAMES[l][2] - .8, // 名字還沒上黑板的人，先不打呼
  // 黑板上現在寫到哪裡
  board(st, bt, live) {
    const all = st.film?.all, list = [['午休　打呼登記', .5, .13, 1, 62, '#ffe9a8']];
    NAMES.forEach(([s, a, b], i) => list.push([s, ...SPOT[i], all ? 1 : live ? cl((bt - a) / (b - a)) : st.film?.names > i ? 1 : 0, 104, '#ffffff'])); list.push(['季名', .5, .52, st.self, 104, '#ffd3dc']); return list;
  },
  tick(st, t, dt, bt, g) {
    st.now = t; const j = st.J, live = g && !g.dead && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, PI = Math.PI;
    j.h.mesh.visible = real; if (st.JB) st.JB.mesh.visible = real; st.chalk.mesh.visible = real; const w = L.wN.value * .52 + L.wL.value * .86 + L.wM.value * .95; st.chalk.u.c.value.set(w, w, w * .98); st.chalk.draw(st.board(st, bt, live));
    // 轉身：要寫名字就面向黑板，寫完再轉回來
    let write = -1; if (live) NAMES.forEach(([, a, b], i) => { if (bt > a - .8 && bt < b + .3) write = i; });
    const back = live ? write >= 0 : st.film?.back, ty = back ? PI : 0; st.yv += ((ty - st.yw) * 62 - st.yv * 13) * dt; st.yw += st.yv * dt;
    // 走到要寫的那一邊
    const tx = write >= 0 ? (SPOT[write][0] - .5) * BOARD[3] * .62 : st.film?.x || 0, dx = tx - st.jx; st.jx += cl(dx * 4, -1.5, 1.5) * dt; const walk = cl(Math.abs(dx) * 5);
    // 看誰：正在按住的長音，或下一個長音
    let eye = -1, due = 9; if (live && write < 0) for (const n of g.N) { if (n.ty !== 'hold' || n.l > 3) continue; const r = n.t - t; if (r > 1.2) break; if (t < n.e + .1 && r < .55) { eye = n.l; due = r; } }
    const P = eye >= 0 ? st.P[eye] : null, turn = P ? (eye - 1.5) * .20 : Math.sin(t * .55) * .16; st.face += ((back ? 0 : turn) - st.face) * (1 - Math.exp(-dt * 9));
    j.yaw = j.yT = st.yw + st.face * .9; j.yv = 0; const hop = Math.abs(Math.sin(t * 9)) * .018 * walk; (j.wo || (j.wo = new T.Vector3())).set(st.jx, 0, hop);
    if (st.JB) st.JB.u.M.value.makeTranslation(AX[0] + st.jx, AX[1], hop).multiply(_r.makeRotationZ(st.yw + st.face * .25)).multiply(_m.makeTranslation(-AX[0], -AX[1], 0));
    if (!st.film?.ji) { j.look = P ? [cl((eye - 1.5) * .5, -.8, .8), -.55] : [Math.sin(t * .55) * .5, -.35]; j.lidT = P ? 1.05 : .72 + .1 * Math.sin(t * .8); }
    // 粉筆灰、粉筆聲
    if (live && write >= 0) { const [, a, b] = NAMES[write], u = (bt - a) / (b - a); if (u > 0 && u < 1 && t - st.dust > .11) { st.dust = t; if (Math.random() < .75) sfx('tick', .16, 1.5 + Math.random() * .5); const o = plate(Q.set((SPOT[write][0] - .5) * BOARD[3] + (u - .5) * .5, BOARD[1] - .1, BOARD[2] + (1 - SPOT[write][1]) * BOARD[4]), {}); emit({ k: 'white', x: o.x, y: o.y, vx: (Math.random() - .5) * .05, vy: -.05, g: .25, s: .004, life: .5, c: [1, 1, .95] }); } }
    // 四個同學：身體跟著拍子輕輕起伏；被看到的人憋氣
    st.P.forEach((p, i) => {
      const s = Math.sin(bt * PI / 2 + i * .7), d = s * .004; (p.wo || (p.wo = new T.Vector3())).set(d, 0, 0); p.rT = s * .018; const c = st.C4[i]; if (c) c.u.M.value.copy(_m.makeTranslation(d, 0, 0));
    });
    if (!live) return;
    if (P && real) { const o = plate(P.top(Q), {}), a = sm(.5, .3, due); im({ k: 'hold10', x: cl(o.x, -.365, .365), y: o.y + .055 + (due > 0 ? due * .05 : 0), s: .040 * (1 + .03 * Math.sin(t * 22)), a }); const q = plate(j.top(Q), {}); im({ k: 'look10', x: q.x, y: q.y + .045, s: .036, a: a * .95, r: Math.sin(t * 7) * .12 }); }
    // 紙條：跟著一筆滑的方向，從第一張桌子傳到最後一張
    for (const s of g.SW) { const r = t - s.t; if (r < -.35 || r > s.a[3].t - s.t + .3) continue; const q = cl(r / (s.a[3].t - s.t)) * 3, i = Math.min(2, Math.floor(q)), f = q - i, a = s.a, A = plate(st.P[a[i].l].mouth(Q), {}), ax = A.x, ay = A.y, B = plate(st.P[a[i + 1].l].mouth(Q), {}); im({ k: 'page', x: mix(ax, B.x, f), y: mix(ay, B.y, f) - .035 + Math.sin(f * PI) * .05, s: .040, r: Math.sin(t * 12) * .25, a: sm(-.35, -.15, r) * sm(s.a[3].t - s.t + .3, s.a[3].t - s.t + .1, r) }); }
    const u = bt - 184; if (u > 0 && u < 3.4) im({ k: 'note10', x: 0, y: .06, s: .084 * (1 + .2 * Math.exp(-u * 4)), a: sm(0, .25, u) * sm(3.4, 2.7, u) });
  },
  onSw(g, n) { if (n.k === 0) sfx('paper', .5, 1.1); const o = plate(this.path(n.l, .8, Q), {}); emit({ k: 'leaf', x: o.x, y: o.y + .04, vx: (Math.random() - .5) * .25, vy: .2, g: .5, dr: 1., s: .016, r: Math.random() * 6, vr: 4, life: .8 }); },
  ev: (g) => [[3.2, () => g.ui.zz(0)], [5.0, () => g.ui.tip('她看到你，就<em>憋住</em>', 1.8)], [17.2, () => g.ui.zz(1)], [49.4, () => g.ui.zz(2)], [97.4, () => g.ui.zz(3)], [126, () => g.ui.zz(0)], [150, () => g.ui.zz(2)], [183, () => g.ui.tip('紙條來了，<em>一筆滑過去</em>', 1.5)], [212, () => g.ui.zz(1)]],
});
