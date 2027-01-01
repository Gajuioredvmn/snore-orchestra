// 立在場景裡的一張去背圖：有真的前後關係，會被前面的人和欄杆擋住。
import { T, scene } from '../gl.js';
import { pull } from '../net.js';
const TX = {};
export async function sheet(url) {
  if (!TX[url]) TX[url] = createImageBitmap(await pull(url), { premultiplyAlpha: 'premultiply', imageOrientation: 'flipY' });
  return TX[url];
}
export class Board {
  constructor(w, h) {
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-w / 2, 0, 0, w / 2, 0, 0, w / 2, 0, h, -w / 2, 0, h]), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.u = { t: { value: null }, o: { value: new T.Vector3() }, c: { value: new T.Vector3(1, 1, 1) }, al: { value: 1 }, f: { value: 1 }, r: { value: 0 }, mi: { value: 0 } };
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: 'uniform vec3 o;uniform float f,r,mi;out vec2 u;void main(){u=uv;vec3 p=position;p.x*=f;float c=cos(r),s=sin(r);p.xz=vec2(p.x*c-p.z*s,p.x*s+p.z*c);if(mi>.5)p.z*=-.8;gl_Position=projectionMatrix*viewMatrix*vec4(p+o,1.);}',
      fragmentShader: 'uniform sampler2D t;uniform vec3 c;uniform float al,mi;in vec2 u;out vec4 q;void main(){vec2 v=u;if(mi>.5)v.x+=sin(u.y*40.)*.012;vec4 k=texture(t,v);vec3 e=pow(k.rgb/max(k.a,.001),vec3(2.2));float a=al*(mi>.5?.34*(1.-u.y):1.);q=vec4(e*c*k.a,k.a)*a;}' }));
    this.mesh.frustumCulled = false; this.mesh.visible = false; scene.add(this.mesh);
  }
  async load(url) { const t = new T.Texture(await sheet(url)); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.premultiplyAlpha = false; t.needsUpdate = true; this.u.t.value = t; return this; }
  at(x, y, z, flip = 1, r = 0) { this.u.o.value.set(x, y, z); this.u.f.value = flip; this.u.r.value = r; }
}
// 貼在場景裡的一張透明畫布
export class Sheet {
  constructor(x, y, z, w, h, pw, ph, lin = 0) { // lin：畫布顏色照實轉成線性光（螢幕、鐘面），不然會泛白
    this.cv = document.createElement('canvas'); this.cv.width = pw; this.cv.height = ph; this.c = this.cv.getContext('2d'); this.key = '';
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([x - w / 2, y, z, x + w / 2, y, z, x + w / 2, y, z + h, x - w / 2, y, z + h]), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.t = new T.CanvasTexture(this.cv); this.t.generateMipmaps = true; this.t.minFilter = T.LinearMipmapLinearFilter; this.t.anisotropy = 4; this.t.premultiplyAlpha = true;
    this.u = { t: { value: this.t }, c: { value: new T.Vector3(1, 1, 1) }, li: { value: lin } };
    this.mesh = new T.Mesh(g, new T.ShaderMaterial({ glslVersion: T.GLSL3, uniforms: this.u, transparent: true, depthWrite: false, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor,
      vertexShader: 'out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);}', fragmentShader: 'uniform sampler2D t;uniform vec3 c;uniform float li;in vec2 u;out vec4 q;void main(){vec4 k=texture(t,u);if(li>.5)k.rgb=pow(k.rgb/max(k.a,.001),vec3(2.2))*k.a;q=vec4(k.rgb*c,k.a);}' }));
    this.mesh.frustumCulled = false; scene.add(this.mesh);
  }
  done() { this.t.needsUpdate = true; }
}
