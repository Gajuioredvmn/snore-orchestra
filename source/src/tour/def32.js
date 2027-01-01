// 第三十二關 夜市：有人喊一聲「來了」，四台攤車一起跑，後面整條街往後退。
import { T, V, scene } from '../gl.js';
import { sm, cl, mix } from '../rig.js';
import { plate, im, emit, word } from '../fx.js';
import { L } from '../people.js';
import { sfx } from '../audio.js';
import { Sheet, sheet } from './board.js';
const Q = new T.Vector3(), _a = new T.Matrix4(), _b = new T.Matrix4(), _m = new T.Matrix4();
const XS = [-.810, -.270, .270, .810], RUN = [[34, 1], [66, -1], [102, 1], [134, -1], [166, 1], [202, -1]], SIGN = ['滷肉飯', '雞排', '紅豆餅', '蚵仔煎'], INK = ['#b8302a', '#a8541a', '#8a3a4a', '#1f6a80'];
function art() {
  word('run32', '來了！', { font: 'DelaGothicOne', px: 120, c: '#ffffff', c2: '#ff7a3a', ol: '#3a1008', grow: .07 });
  word('safe32', '沒事，回來。', { font: 'Iansui', px: 66, c: '#f4fff0', c2: '#a8e0a0', ol: '#12301a', rise: .04 });
}
function street() { // 會接起來的長圖：左右捲
  const w = 7.2, h = 2.50, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-w / 2, 1.27, .115, w / 2, 1.27, .115, w / 2, 1.27, .115 + h, -w / 2, 1.27, .115 + h]), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, .044, 1, .044, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const u = { t: { value: null }, o: { value: 0 }, c: { value: new T.Vector3(1, 1, 1) } }, m = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, depthWrite: true, side: T.DoubleSide, vertexShader: 'out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;uniform float o;uniform vec3 c;in vec2 u;out vec4 q;void main(){vec2 v=vec2(fract(u.x+o),u.y);vec3 e=pow(textureGrad(t,v,dFdx(u),dFdy(u)).rgb,vec3(2.2));q=vec4(e*c,1.);}' }));
  m.frustumCulled = false; m.visible = false; sheet('a/strip32.webp').then((b) => { const t = new T.Texture(b); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.wrapS = T.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; u.t.value = t; }).catch(() => {}); return { m, u };
}
export default (basic) => ({
  set: 's32', song: 32, spr: art, lanes: ['fan', 'jpi', 'hdb', 'oak'], tx: [-.385, -.13, .13, .385], co: [0, .05], ly: -.08,
  name: '夜市', mv: '第三十二樂章', tune: '布拉姆斯〈匈牙利舞曲第五號〉', amb: 'cine', ambG: .4, ap: 1.0,
  o: { safe: [-.462, .462, -.95, .88], amp0: .05, wid: .12, own: (k, C) => k === 'jca' ? [] : [C['body_' + k]], side: [-1, 1, -1, 1, 1], bl: .5, rm: .52, fab: () => 1 },
  light: [.92, .24, 0], bpm: 122,
  dreams: { fan: ['fan_32z'], jpi: ['jpi_32z'], hdb: ['hdb_32z'] },
  dreamRamp: (b) => sm(168, 172, b) * sm(300, 290, b),
  singer: (b, m) => m < 60 ? 3 : m < 66 ? 0 : m < 73 ? 1 : 2,
  init(st, set) {
    basic(st, set); st.S = set; st.C4 = st.lanes.map((k) => set.C['body_' + k]); st.K = set.by.jca; st.KB = set.C.body_jca; st.film = null; st.off = .17; st.v = 0; st.a = 0; st.dir = 1; st.ca = -9; st.ck = null; st.kx = 2.2; st.ky = 0; st.sk = -9;
    st.ST = st.ST || street(); scene.add(st.ST.m); st.SG = st.SG || SIGN.map((t, i) => { const s = new Sheet(XS[i], -.6065, .278, .400, .245, 400, 245, 0), c = s.c; c.fillStyle = '#fff8ea'; c.beginPath(); c.roundRect(6, 6, 388, 233, 14); c.fill(); c.fillStyle = INK[i]; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `${t.length > 2 ? 118 : 150}px Huninn`; c.fillText(t, 200, 128); s.done(); return s; }); st.SG.forEach((s) => scene.add(s.mesh));
    const k = st.K; k.wake = 1; k.lidT = .6; k.wT = .05; const inv = new T.Matrix4().copy(k.h.M0).invert(); k.h.pv = new T.Vector3(0, -1.02, 1.0).applyMatrix4(inv); k.h.pv.y = -.9;
  },
  go(st, t, d) { st.dir = d; st.ca = t; },
  onSw(g, n) { if (n.k === 0) { sfx('swish', .45, .8); } for (let i = 0; i < 2; i++) { const o = plate(Q.set(XS[n.l] - this.dir * .2, -.55, .05), {}); emit({ k: 'puff', x: o.x, y: o.y, vx: -this.dir * (.15 + Math.random() * .2), vy: .05 + Math.random() * .08, g: 0, dr: 1.2, s: .014, s1: .045, r: Math.random() * 6, vr: .6, life: .8, a: .5, c: [.8, .76, .8] }); } },
  tick(st, t, dt, bt, g) {
    st.tt = t; const live = g && !g.dead, play = live && !g.mini, real = L.wN.value + L.wL.value + L.wM.value > .45, F = st.film || {};
    if (live) for (const w of g.SW) { const r = w.t - t; if (r < .75 && r > -.3 && st.ck !== w) { st.ck = w; st.go(st, t, w.dir); if (real) sfx('whistle', .12, 1.1); } }
    const u = t - st.ca, run = F.run ?? (u > .5 && u < 2.3 ? 1 : 0); st.v += ((run ? st.dir * 3.4 : 0) - st.v) * (1 - Math.exp(-dt * (run ? 6 : 3.2))); st.off += st.v * dt / 7.2; st.a += Math.abs(st.v) * dt; const q = Math.min(1, Math.abs(st.v) / 2.6), lean = -cl(st.v, -3.4, 3.4) * .022;
    { const k = L.wN.value * .88 + L.wL.value * 1.0 + L.wM.value * 1.2; st.ST.m.visible = real && !!st.ST.u.t.value; st.ST.u.o.value = st.off; st.ST.u.c.value.set(k, k * .97, k * .98); }
    if (play && q > .3) g.kick = Math.max(g.kick || 0, .05 * q);
    st.P.forEach((p, i) => {
      const s = Math.sin(bt * Math.PI + i * .8), dx = s * .003 + st.v * .012, dz = Math.abs(Math.sin(st.a * 5 + i * 1.3)) * .022 * q, a = lean + Math.sin(st.a * 5 + i) * .010 * q; // 輪子著地點當軸
      _a.makeTranslation(XS[i] + dx, 0, dz); _b.makeRotationY(a); _a.multiply(_b); _b.makeTranslation(-XS[i], 0, 0); _a.multiply(_b); const c = st.C4[i]; if (c) c.u.M.value.copy(_a); const h = 1.08; (p.wo || (p.wo = new T.Vector3())).set(dx + Math.sin(a) * h, 0, dz + (Math.cos(a) - 1) * h); p.rT = -a + s * .018 - lean * .8; if (!p.wake) p.nd = .05 + .03 * Math.abs(Math.sin(st.a * 5 + i)) * q;
      const m = st.SG[i].mesh; m.visible = real; m.matrixAutoUpdate = false; m.matrix.copy(_a); m.matrixWorldNeedsUpdate = true; const w = L.wN.value * .62 + L.wL.value * .80 + L.wM.value * .95; st.SG[i].u.c.value.set(w, w * .98, w * .94);
      // 鍋子的煙
      if (real && Math.random() < dt * 1.3) { const o = plate(Q.set(XS[i] + .03 + dx, -.44, .72), {}); emit({ k: 'puff', x: o.x, y: o.y, vx: -st.v * .05 + (Math.random() - .5) * .02, vy: .07 + Math.random() * .03, g: -.01, dr: .4, s: .010, s1: .034, r: Math.random() * 6, vr: .3, life: 1.5, a: .22, fi: .3, c: [1, .97, .92] }); }
    });
    // 景察走進來
    { const k = st.K, on = real && F.cop !== undefined; k.h.mesh.visible = on && !!st.kv; if (st.KB) st.KB.mesh.visible = on && !!st.kv; st.kv = on; if (on) { const dx = F.cop - st.kx, sp = Math.sign(dx) * Math.min(Math.abs(dx), .75 * dt); st.kx += sp; const wk = cl(Math.abs(dx) * 8), sw = Math.sin(t * 9) * wk, hop = Math.abs(sw) * .014, yaw = F.yaw ?? cl(dx * 2, -.9, .9) * wk; st.yw = (st.yw || 0) + (yaw - (st.yw || 0)) * (1 - Math.exp(-dt * 6)); (k.wo || (k.wo = new T.Vector3())).set(st.kx, 0, hop); k.yaw = k.yT = -st.yw; k.yv = 0; k.rT = sw * .03; if (F.nod !== undefined) k.nd = F.nod; if (st.KB) st.KB.u.M.value.copy(_a.makeTranslation(st.kx, -1.02, hop)).multiply(_b.makeRotationZ(-st.yw * .8)).multiply(_m.makeTranslation(0, 1.02, 0)); if (wk > .5 && t - st.sk > .34) { st.sk = t; sfx('boots', .16, 1); } } else { st.kx = 2.2; } }
    if (!real) return; if (u < 1.3 && (play || g)) { const e = u; im({ k: 'run32', x: 0, y: .50, s: .074 * (1 + .4 * Math.exp(-e * 11)), a: sm(0, .04, e) * sm(1.3, .95, e), r: Math.sin(t * 42) * .03 * sm(.7, 0, e) }); } else if (play && u > 2.7 && u < 4.1) im({ k: 'safe32', x: 0, y: .50, s: .036, a: sm(2.7, 2.85, u) * sm(4.1, 3.7, u) });
    if (q > .4) for (let i = 0; i < 5; i++) { const y = .30 - i * .13 + .05 * Math.sin(i * 5), x = ((t * 1.9 * st.dir * -1 + i * .37) % 1 + 1) % 1 * 1.3 - .65; im({ k: 'dash', x, y, s: .008, sx: 9, a: .28 * q, c: [1, .94, .8] }); }
  },
  ev: (g) => [[30, () => g.ui.tip('喊「來了」：<em>一筆滑到底</em>', 1.8)], [32.6, () => g.ui.say('oak_32b')], [50, () => g.ui.zz(0)], [64.6, () => g.ui.say('oak_32b')], [88, () => g.ui.zz(1)], [101, () => g.ui.say('hdb_32b')], [120, () => g.ui.zz(2)], [132.6, () => g.ui.say('oak_32b')], [164.4, () => g.ui.say('jpi_32b')], [184, () => g.ui.zz(0)], [200.6, () => g.ui.say('oak_32b')]],
});
