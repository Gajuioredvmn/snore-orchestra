// 垃圾車：一張去背的車尾，放在人的後面。照真的距離縮放，斗裡的袋子會越堆越高。
import { T, V, cam, P0, scene } from '../gl.js';
import { pull } from '../net.js';
import { plate } from '../fx.js';
export const STOP = 3.3, JUNCTION = 15;
const BOX = [287, 603, 777, 1295], SIZE = [1064, 1716]; // 在整張圖裡的位置（art/truck25.py）
const Q = new T.Vector3();
let image = null;
export const BAG = { dai: ['#4f93dc', '#a9d0f4'], lin: ['#ffd84f', '#fff0b0'], dab: ['#79cf9a', '#c9f0d6'], xib: ['#b48af0', '#dcc8fa'] };
export function bag(x, w, [c, c2]) { // 打結的垃圾袋：兩隻耳朵、下面鼓鼓的
  const h = w * 1.18, body = () => { x.beginPath(); x.moveTo(-w * .07, -h * .24); x.bezierCurveTo(-w * .16, -h * .14, -w * .52, -h * .06, -w * .48, h * .24); x.bezierCurveTo(-w * .46, h * .50, -w * .20, h * .50, 0, h * .48); x.bezierCurveTo(w * .22, h * .51, w * .46, h * .48, w * .48, h * .22); x.bezierCurveTo(w * .50, -h * .06, w * .16, -h * .14, w * .07, -h * .24); x.closePath(); };
  const ear = (q) => { x.beginPath(); x.moveTo(0, -h * .25); x.quadraticCurveTo(q * w * .06, -h * .46, q * w * .26, -h * .50); x.quadraticCurveTo(q * w * .30, -h * .34, 0, -h * .22); x.closePath(); };
  x.lineJoin = 'round'; x.strokeStyle = '#2a2233'; x.lineWidth = w * .09; body(); x.stroke(); for (const q of [-1, 1]) { ear(q); x.stroke(); } body(); x.fillStyle = c; x.fill(); for (const q of [-1, 1]) { ear(q); x.fillStyle = c2; x.fill(); }
  x.save(); body(); x.clip(); x.fillStyle = 'rgba(30,20,70,.20)'; x.beginPath(); x.ellipse(w * .10, h * .46, w * .52, h * .20, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(30,20,70,.22)'; x.lineWidth = w * .035; for (const [a, b] of [[-.20, .10], [.18, .02], [.02, .22]]) { x.beginPath(); x.moveTo(w * a * .3, -h * .18); x.quadraticCurveTo(w * a * 1.2, h * b * .2, w * a * 1.4, h * b + h * .1); x.stroke(); }
  x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-w * .22, h * .08, w * .07, h * .15, .35, 0, 7); x.fill(); x.restore(); x.fillStyle = c2; x.strokeStyle = '#2a2233'; x.lineWidth = w * .05; x.beginPath(); x.ellipse(0, -h * .235, w * .10, h * .045, 0, 0, 7); x.fill(); x.stroke();
}
// 轉彎的樣子：整台車 0～90 度一共 25 格（art/truck25.py turn）
const TBOX = [164, 566, 958, 1032], TSIZE = [1161, 1872], PIVOT = 15;
let sheet = null;
const VS = 'uniform vec3 o;uniform float r;out vec2 u;void main(){u=uv;vec3 p=position;float z=p.z-.3;p.x+=z*r;gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}';
const FS = 'uniform sampler2D t;uniform vec3 c;uniform vec4 cell;in vec2 u;out vec4 f;void main(){vec4 k=texture(t,cell.xy+u*cell.zw);vec3 q=k.rgb/max(k.a,.001);q=pow(q,vec3(2.25));float l=dot(q,vec3(.25,.6,.15));q=max(vec3(0),l+(q-l)*1.28);f=vec4(q*c*k.a,k.a);}';
function corners([a, b, c, d], size, y) { // 從鏡頭反推這塊圖在 y 平面上的四個角
  const inv = new T.Matrix4().multiplyMatrices(P0, cam.matrixWorldInverse).invert(), eye = cam.position, hw = size[0] / size[1];
  const at = (u, v) => { Q.set((u / size[0] * 2 - 1) * hw, 1 - v / size[1] * 2, .5).applyMatrix4(inv); const k = (y - eye.y) / (Q.y - eye.y); return [eye.x + (Q.x - eye.x) * k, y, eye.z + (Q.z - eye.z) * k]; };
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([at(a, d), at(c, d), at(c, b), at(a, b)].flat()), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); return g;
}
export class Truck {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.width = BOX[2] - BOX[0]; this.cv.height = BOX[3] - BOX[1] + 30; this.x = this.cv.getContext('2d');
    this.n = 0; this.in = []; this.led = '倒車請注意'; this.at = [3.2, JUNCTION]; this.hit = 0; this.seen = 0; this.tint = new T.Vector3(1, 1, 1);
    const [a, b, c, d] = BOX, g = corners([a, b, c, d + 30], SIZE, STOP);
    this.t = new T.CanvasTexture(this.cv); this.t.generateMipmaps = true; this.t.minFilter = T.LinearMipmapLinearFilter; this.t.anisotropy = 4; this.t.premultiplyAlpha = true;
    const mk = (t) => ({ t: { value: t }, o: { value: new T.Vector3() }, c: { value: this.tint }, r: { value: 0 }, cell: { value: new T.Vector4(0, 0, 1, 1) } });
    const mat = (u) => new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, vertexShader: VS, fragmentShader: FS });
    this.u = mk(this.t); const m = mat(this.u); this.u2 = mk(null); this.turn = new T.Mesh(corners(TBOX, TSIZE, PIVOT), mat(this.u2)); this.turn.frustumCulled = false; this.turn.visible = false; scene.add(this.turn);
    this.at = [4.6, PIVOT, 90];
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; this.mesh.visible = false; scene.add(this.mesh);
  }
  async load() {
    image = image || await createImageBitmap(await pull('a/truck.webp')); this.draw();
    sheet = sheet || await createImageBitmap(await pull('a/trucks.webp'), { premultiplyAlpha: 'premultiply', imageOrientation: 'flipY' });
    const t = new T.Texture(sheet); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.needsUpdate = true; this.u2.t.value = t; return this;
  }
  draw() {
    if (!image) return; // 圖還沒下載好
    const x = this.x, W = this.cv.width, H = this.cv.height; x.clearRect(0, 0, W, H);
    { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,8,18,.75)'); g.addColorStop(1, 'rgba(8,8,18,0)'); x.save(); x.translate(W / 2, H - 42); x.scale(W * .50, 38); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); }
    x.drawImage(image, 0, 0);
    // 斗裡的垃圾袋，從下往上堆
    x.save(); x.beginPath(); x.rect(64, 272, W - 128, 232); x.clip();
    for (let i = 0; i < Math.min(this.n, 30); i++) { const r = i / 6 | 0, c = i % 6, j = Math.sin(i * 12.9) * .5; x.save(); x.translate(92 + c * 61 + (r % 2 ? 24 : 0) - 8 + j * 14, 470 - r * 46 + Math.cos(i * 7.1) * 7); x.rotate(j * .8); bag(x, 84, BAG[this.in[i] || ['dai', 'lin', 'dab', 'xib'][(i * 3 + r) % 4]]); x.restore(); }
    x.restore();
    x.fillStyle = '#15171f'; x.fillRect(96, 124, W - 192, 50); x.font = '46px Huninn'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffb640'; x.shadowColor = '#ff8a1a'; x.shadowBlur = 10; x.fillText(this.led, W / 2, 150); x.shadowBlur = 0;
    this.t.needsUpdate = true;
  }
  say(s) { if (s !== this.led) { this.led = s; this.draw(); } }
  add(k) { this.in[this.n] = k; this.n++; this.hit = 1; this.draw(); }
  get rear() { return this.at[1] - 2; } // at＝[左右, 車身中心的遠近, 轉了幾度]
  point(x, z, o = {}) { return plate(Q.set(this.at[0] + x, this.rear, z), o); }
  get scale() { return (STOP + 10.92) / (this.rear + 10.92); }
  update(t, dt, go) {
    this.hit *= Math.exp(-dt * 9); const idle = Math.sin(t * 47) * .004, [x, y, a] = this.at, turning = a > .6, out = Math.abs(x) > 4.3;
    this.mesh.visible = !turning && !out; this.turn.visible = turning && !out && !!this.u2.t.value;
    if (turning) { const i = Math.max(0, Math.min(24, Math.round(a / 90 * 24))); this.u2.cell.value.set((i % 5) / 5, 1 - ((i / 5 | 0) + 1) / 5, .2, .2); this.u2.o.value.set(x, y - PIVOT, idle * 2); }
    this.u.o.value.set(x + idle * .6, this.rear - STOP, idle + this.hit * -.035 + (go ? Math.abs(Math.sin(t * 9)) * .03 : 0)); this.u.r.value = Math.sin(t * 5.5) * .004 * (go ? 3 : 1) + this.hit * .012 * Math.sin(t * 60);
  }
}
