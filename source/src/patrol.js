// 從班長身後看他巡床。走位、轉頭、右臂沿用原版，燈光跟隨士兵鼻尖。
import { T, V, cam } from './gl.js';
import { L } from './people.js';
import { cl, sm, mix } from './rig.js';
import { bg } from './stage.js';
import { im, plate } from './fx.js';
const Q = new T.Vector3(),
  _m = new T.Matrix4(),
  _m2 = new T.Matrix4();
export function initPatrol(st, set) {
  st.S = set;
  st.yan = set.by.yan;
  st.bust = set.C.bust_yan;
  st.arm = set.C.arm_yan;
  st.fore = set.C.fore_yan;
  st.yx = 0;
  st.yz = 0.24;
  st.up = 0;
  st.sleep = 0;
  st.beam = 0;
  st.sp = new T.Vector3(0, 0, 0.5);
  st.C = st.P.map((p, i) => {
    const a = new T.Vector3();
    p.mouth(a);
    st.path(i, 0.72, Q);
    return a.lerp(Q, 0.42);
  });
  st.yan.wT = 0;
  {
    const e = cam.matrixWorld.elements;
    st.yan.nose(Q);
    st.yd = -(e[8] * (Q.x - e[12]) + e[9] * (Q.y - e[13]) + e[10] * (Q.z - e[14]));
  }
  // 轉身：0 面向我們，PI 面向床；頭先轉、身體跟上。手電筒在他的右手
  st.yw = st.hw = Math.PI;
  st.yv = st.hv = 0;
  st.ar = 0.6;
  st.us = 0;
  st.face = 0;
  st.lamp = 0;
  st.gl = 0;
  st.vx = 0;
  st.el = 0;
  st.pv = [st.arm, st.fore].map((c) => new T.Vector3(...c.m.pv));
  st.le = new T.Vector3();
  st.l0 = new T.Vector3(...st.fore.m.lens);
  st.yan.yaw = st.yan.yT = Math.PI;
  st.yan.h.pv = new T.Vector3(0, -0.85, 0);
}

function light(st, t) {
  const b = st.beam,
    f = st.gl;
  L.spot.value.set(st.sp.x, st.sp.y, st.sp.z, 0.36);
  L.spotC.value.set(1.3, 0.96, 0.55, 0.82 * b);
  if (b + f < 0.008) return;
  const a = plate(st.le, {});
  if (b > 0.008) {
    const z = plate(st.sp, {}),
      dx = z.x - a.x,
      dy = z.y - a.y,
      l = Math.hypot(dx, dy);
    if (l > 0.02) {
      const r = Math.atan2(dy, dx) - Math.PI / 2;
      const beam = { k: 'torch', x: a.x + 0.53 * dx, y: a.y + 0.53 * dy, s: l * 0.58, sx: 0.4 / l, r };
      im({ ...beam, a: 0.68 * b, c: [1, 0.83, 0.36] });
      im({ ...beam, a: 0.44 * b, c: [1, 0.86, 0.49], add: 1 });
      for (const sign of [-1, 1]) {
        const q = (0.09 * sign) / l,
          u = dx - dy * q,
          w = dy + dx * q;
        im({
          k: 'dot',
          x: a.x + 0.47 * u,
          y: a.y + 0.47 * w,
          s: l * 0.57,
          sx: 0.013 / l,
          r: Math.atan2(w, u) - Math.PI / 2,
          a: b * 0.39,
          c: [1, 0.85, 0.39],
          add: 1,
        });
      }
      im({ k: 'dot', x: z.x, y: z.y, s: 0.14, a: 0.11 * b, c: [1, 0.75, 0.32], add: 1 });
      for (let i = 0; i < 8; i++) {
        const u = 0.57 + 0.32 * Math.sin(i * 5.7 - t * 0.34),
          q = (u * 0.056 * Math.sin(i * 3.5 + t * 0.71)) / l;
        im({
          k: 'dot',
          x: a.x + u * dx - q * dy,
          y: a.y + u * dy + q * dx,
          s: 0.0035 + i * 0.0005,
          a: b * (0.36 + 0.26 * Math.sin(3 * i + t * 2.1)),
          c: [1, 0.96, 0.62],
          add: 1,
        });
      }
    }
  }
  im({ k: 'dot', x: a.x, y: a.y, s: 0.042 + 0.2 * f, a: 0.53 * b + 0.75 * f, c: [1, 0.88, 0.52], add: 1 });
  im({ k: 'dot', x: a.x, y: a.y, s: 0.021 + 0.048 * f, a: b + f, c: [1, 1, 0.94], add: 1 });
}

export function patrol(st, t, dt, bt, g) {
  const y = st.yan,
    PI = Math.PI,
    ex = (k) => 1 - Math.exp(-dt * k),
    dead = g && g.dead;
  let H = null,
    near = 0,
    last = 0;
  if (g && !dead) {
    const z = g.haz[g.haz.length - 1];
    last = z && z.l === 9 && t > z.t0 && !st.sleep ? 1 : 0;
    for (const h of g.haz) {
      if (t > h.t0 - 0.55 && t < h.t1) {
        H = h;
        break;
      }
      if (h.l === 9 && h.t0 > t && h.t0 - t < 1.5) near = 1;
    }
  }
  // 前奏只照空檔中的床，正式查鋪由關卡決定。
  if (
    g &&
    !g.mini &&
    !H &&
    !dead &&
    !st.face &&
    bt < 18.5 &&
    !g.N.some((n) => n.l === 3 && n.b < 20 && n.b + n.d > bt - 1)
  )
    H = { l: 3, t0: -10, t1: g.bm.T(18.5) };
  const all = H && H.l === 9,
    us = st.up || st.sleep || all || dead || st.face || last || (near && st.us) ? 1 : 0,
    zz = g ? sm(128, 186, bt) : 0;
  st.us = us; // us：面向我們。被照的是床，就一定面向床；最後一次檢查完不再轉回去，直接站著睡著
  // 走到哪裡、光照到哪裡
  let tx = Math.sin(t * 0.7) * 0.34 - 0.1,
    on = 0;
  if (H && !st.up && !st.sleep) {
    on = sm(H.t0 - 0.5, H.t0, t) * sm(H.t1 + 0.05, H.t1 - 0.2, t);
    if (all) tx = 0.1;
    else {
      const c = st.C[H.l];
      tx = cl(c.x * 0.27 - 0.12, -0.38, 0.13);
      st.sp.lerp(st.P[H.l].nose(Q), st.beam < 0.01 ? 1 : ex(12));
    }
  }
  if (st.up || st.sleep) tx *= 0.4;
  const bk = sm(0.6, 0.92, -Math.cos(st.yw)),
    fr = sm(0.6, 0.92, Math.cos(st.yw));
  st.beam += ((all ? 0 : on * bk) - st.beam) * ex(st.up || st.sleep ? 22 : 12);
  st.gl += ((all ? on * fr : st.up && st.lamp ? fr : last ? 0.7 * fr : 0) - st.gl) * ex(st.sleep ? 1.7 : 13);
  const x0 = st.yx;
  st.yx += (tx - st.yx) * ex(3.2);
  st.vx += ((st.yx - x0) / Math.max(dt, 1e-3) - st.vx) * ex(6);
  st.yz +=
    ((st.up
      ? mix(1.52, 1.16, cl((V.B - V.cy) / Math.max(0.1, V.gy - V.cy))) * st.up
      : st.sleep
        ? g
          ? 1.24
          : 0.98
        : all || st.face || (us && g)
          ? 0.7
          : 0.35 + 0.05 * st.beam) -
      st.yz) *
    ex(st.up ? 16 : st.sleep ? 2.2 : all ? 11 : 6);
  const ce = cam.matrixWorld.elements,
    kq = (V.B - V.cy) / Math.max(0.1, V.gy - V.cy),
    far = 0.95 * kq,
    lk = (V.B - V.cy) * (st.yd + far - ce[10] * st.yz) * Math.tan((st.S.cam.fov * PI) / 360) - 0.2 * kq,
    ly = ce[5] * lk - ce[9] * far,
    lz = ce[6] * lk - ce[10] * far; // 視線往上移的時候，班長跟著上來，一樣從畫面下緣探頭
  (y.wo || (y.wo = new T.Vector3())).set(
    st.yx,
    ly,
    lz + st.yz + (us ? 0 : Math.abs(Math.sin(t * 5)) * 0.022 * cl(Math.abs(st.vx) * 5)),
  );
  // 轉身（一律從畫面右邊那一側轉，手才不會擦到帽子）：照床就轉到光的方向；巡邏時朝走的方向；檢查我們、抓到人、睡著才轉過來
  let ty, ta;
  const dx = st.sp.x - st.le.x,
    dy = st.sp.y - st.le.y;
  if (us) ty = 0;
  else if (H) {
    ty = Math.atan2(dx, -dy);
    if (ty < 0) ty += 2 * PI;
    ty = cl(ty, PI - 0.6, PI + 0.46);
  } else ty = PI - cl(st.vx * 4, -1, 1) * 0.55;
  st.yv += ((ty - st.yw) * (us ? 120 : 80) - st.yv * (us ? 18 : 15)) * dt;
  st.yw += st.yv * dt;
  const h0 = st.hw;
  st.hv += ((ty - st.hw) * 170 - st.hv * 21) * dt;
  st.hw += st.hv * dt;
  st.hw = cl(st.hw, st.yw - 0.2, st.yw + 0.2);
  y.yT = st.hw;
  y.yaw += st.hw - h0;
  ta = st.sleep ? (g ? -1 : 2.35) : H || us ? 0 : 0.16;
  ta += st.sleep ? 0 : zz * (0.1 + 0.08 * Math.sin(t * 2.1));
  st.ar += (ta - st.ar) * ex(st.sleep ? 1.5 : us ? 13 : 9);
  st.el +=
    ((st.sleep ? (g ? -0.62 : 0.3) : us ? -0.72 : H ? 0.02 : 0.1) - st.el) * ex(st.sleep ? 2.5 : us ? 11 : 9); // 手肘：照我們的時候前臂往後仰，燈面朝著鏡頭
  y.nd = st.sleep
    ? 0.08 + 0.05 * Math.sin(t * 1.1)
    : st.up
      ? 0
      : zz * (0.12 + 0.16 * Math.max(0, Math.sin(t * 1.5)) ** 3);
  y.rT = st.sleep ? 0.06 * Math.sin(t * 0.8) : 0;
  if (!g || !st.sleep) y.bl = 0;
  if (g && !st.sleep) {
    if (all && !st.up) {
      y.wake = 1;
      y.mood = 0.8;
      y.wT = 0.18;
      y.lidT = mix(1.02, 0.46, sm(0.45, 1, zz));
    } else if (!st.up) y.lidT = null;
  }
  _m.makeTranslation(y.wo.x, y.wo.y - 3.7, y.wo.z)
    .multiply(_m2.makeRotationZ(st.yw))
    .multiply(_m2.makeTranslation(0, 3.7, 0));
  if (st.bust) st.bust.u.M.value.copy(_m);
  for (const [i, c, a] of [
    [0, st.arm, st.ar],
    [1, st.fore, st.el],
  ]) {
    const p = st.pv[i];
    _m.multiply(_m2.makeTranslation(p.x, p.y, p.z))
      .multiply(_m2.makeRotationX(a))
      .multiply(_m2.makeTranslation(-p.x, -p.y, -p.z));
    c.u.M.value.copy(_m);
  }
  st.le.copy(st.l0).applyMatrix4(_m);
  bg.u.fl.value = 0;
  // 班長歪著脖子睡著，手腕一翻，手電筒才從床鋪移回自己的鼻尖。
  const ownLamp = st.sleep && g && !g.dead ? sm(188.4, 190.5, bt) * sm(200, 199, bt) : 0;
  if (ownLamp > 0) {
    st.sp.copy(y.nose(Q));
    const pulse = 0.5 + 0.5 * Math.cos((bt - 190) * PI);
    st.beam = ownLamp * (0.76 + 0.24 * pulse);
  }
  light(st, t);
  if (g)
    for (const h of g.haz)
      if (h.l === 9 && t > h.t0 - 0.45 && t < h.t1)
        im({
          k: 'fake',
          x: Math.sin(t * 60) * 0.004,
          y: V.B - 0.04,
          s: 0.105 * (1 + 0.1 * Math.exp(-Math.max(0, t - h.t0 + 0.45) * 9)),
          a: sm(h.t0 - 0.45, h.t0 - 0.32, t) * sm(h.t1, h.t1 - 0.12, t),
        });
  if (g)
    for (const h of g.haz)
      if (h.l !== 9 && t > h.t0 && t < h.t1) {
        const p = st.P[h.l],
          o = plate(p.mouth(Q), {});
        im({
          k: 'no',
          x: o.x,
          y: o.y - 0.115,
          s: 0.044 * (1 + 0.06 * Math.sin(t * 9)),
          a: 0.95 * sm(h.t0, h.t0 + 0.2, t),
        });
      }
}
