// 垃圾車：一張去背的車尾，放在人的後面。照真的距離縮放，斗裡的枕頭會越堆越高。
import { T, V, cam, P0, scene } from '../gl.js';
import { pull } from '../net.js';
import { plate } from '../fx.js';
export const STOP = 3.3, JUNCTION = 15;
const BOX = [287, 603, 777, 1295], SIZE = [1064, 1716]; // 在整張圖裡的位置（art/truck25.py）
const Q = new T.Vector3();
let image = null;
export function pillow(x, w, c = '#fdfbf4', s = '#a9cdf0') { // 枕頭：四個角、藍條紋
  const h = w * .66, shape = () => { x.beginPath(); x.moveTo(-w * .5, -h * .5); x.quadraticCurveTo(0, -h * .36, w * .5, -h * .5); x.quadraticCurveTo(w * .40, 0, w * .5, h * .5); x.quadraticCurveTo(0, h * .40, -w * .5, h * .5); x.quadraticCurveTo(-w * .40, 0, -w * .5, -h * .5); x.closePath(); };
  x.lineJoin = 'round'; shape(); x.strokeStyle = '#2a2233'; x.lineWidth = w * .085; x.stroke(); x.fillStyle = c; x.fill(); x.save(); shape(); x.clip();
  x.fillStyle = s; for (const u of [-.30, -.02, .26]) x.fillRect(w * u, -h, w * .07, h * 2);
  x.fillStyle = 'rgba(70,60,110,.16)'; x.beginPath(); x.ellipse(0, h * .55, w * .6, h * .30, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.7)'; x.beginPath(); x.ellipse(-w * .14, -h * .24, w * .22, h * .09, -.06, 0, 7); x.fill(); x.restore();
}
export class Truck {
  constructor() {
    this.cv = document.createElement('canvas'); this.cv.width = BOX[2] - BOX[0]; this.cv.height = BOX[3] - BOX[1] + 30; this.x = this.cv.getContext('2d');
    this.n = 0; this.led = '倒車請注意'; this.at = [3.2, JUNCTION]; this.hit = 0; this.seen = 0; this.tint = new T.Vector3(1, 1, 1);
    // 從鏡頭反推這張圖在車尾那個平面上的四個角
    const inv = new T.Matrix4().multiplyMatrices(P0, cam.matrixWorldInverse).invert(), eye = cam.position, hw = SIZE[0] / SIZE[1];
    const at = (u, v) => { Q.set((u / SIZE[0] * 2 - 1) * hw, 1 - v / SIZE[1] * 2, .5).applyMatrix4(inv); const k = (STOP - eye.y) / (Q.y - eye.y); return [eye.x + (Q.x - eye.x) * k, STOP, eye.z + (Q.z - eye.z) * k]; };
    const [a, b, c, d] = BOX, g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([at(a, d + 30), at(c, d + 30), at(c, b), at(a, b)].flat()), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.t = new T.CanvasTexture(this.cv); this.t.generateMipmaps = true; this.t.minFilter = T.LinearMipmapLinearFilter; this.t.anisotropy = 4; this.t.premultiplyAlpha = true;
    this.u = { t: { value: this.t }, o: { value: new T.Vector3() }, c: { value: this.tint }, al: { value: 1 }, r: { value: 0 } };
    const m = new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: 'uniform vec3 o;uniform float r;out vec2 u;void main(){u=uv;vec3 p=position;float z=p.z-.3;p.x+=z*r;gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}',
      fragmentShader: 'uniform sampler2D t;uniform vec3 c;uniform float al;in vec2 u;out vec4 f;void main(){vec4 k=texture(t,u);vec3 q=k.rgb/max(k.a,.001);q=pow(q,vec3(2.25));float l=dot(q,vec3(.25,.6,.15));q=max(vec3(0),l+(q-l)*1.28);f=vec4(q*c*k.a,k.a)*al;}' });
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; this.mesh.visible = false; scene.add(this.mesh);
  }
  async load() { image = image || await createImageBitmap(await pull('a/truck.webp')); this.draw(); return this; }
  draw() {
    if (!image) return; // 圖還沒下載好
    const x = this.x, W = this.cv.width, H = this.cv.height; x.clearRect(0, 0, W, H);
    { const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,8,18,.75)'); g.addColorStop(1, 'rgba(8,8,18,0)'); x.save(); x.translate(W / 2, H - 42); x.scale(W * .50, 38); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); }
    x.drawImage(image, 0, 0);
    // 斗裡的枕頭，從下往上堆
    x.save(); x.beginPath(); x.rect(64, 272, W - 128, 232); x.clip();
    for (let i = 0; i < Math.min(this.n, 30); i++) { const r = i / 6 | 0, c = i % 6, j = Math.sin(i * 12.9) * .5; x.save(); x.translate(92 + c * 61 + (r % 2 ? 24 : 0) - 8 + j * 14, 486 - r * 40 + Math.cos(i * 7.1) * 7); x.rotate(j * .8); pillow(x, 104, ['#fdfbf4', '#ffeef2', '#f0f6ff'][i % 3], ['#a9cdf0', '#ff9fb8', '#9fd8b4'][(i * 2 + r) % 3]); x.restore(); }
    x.restore();
    x.fillStyle = '#15171f'; x.fillRect(96, 124, W - 192, 50); x.font = '46px Huninn'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#ffb640'; x.shadowColor = '#ff8a1a'; x.shadowBlur = 10; x.fillText(this.led, W / 2, 150); x.shadowBlur = 0;
    this.t.needsUpdate = true;
  }
  say(s) { if (s !== this.led) { this.led = s; this.draw(); } }
  add() { this.n++; this.hit = 1; this.draw(); }
  point(x, z, o = {}) { return plate(Q.set(this.at[0] + x, this.at[1], z), o); }
  get scale() { return (STOP + 10.92) / (this.at[1] + 10.92); }
  update(t, dt, go) {
    this.hit *= Math.exp(-dt * 9); const idle = Math.sin(t * 47) * .004, [x, y] = this.at;
    this.mesh.visible = x < 3.1 && x > -3.1; this.u.o.value.set(x + idle * .6, y - STOP, idle + this.hit * -.035 + (go ? Math.abs(Math.sin(t * 9)) * .03 : 0)); this.u.r.value = Math.sin(t * 5.5) * .004 * (go ? 3 : 1) + this.hit * .012 * Math.sin(t * 60);
  }
}
