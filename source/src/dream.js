import {fill,TOUR,LAST,isTour} from './tour.js';
// 夢境羊在觀眾席與真人之間演出。不碰音符判定、音軌或樂曲的時鐘。
import { audience } from './audience.js';
import { T, V } from './gl.js';
import { cl, sm } from './rig.js';

const { cos, sin, PI } = Math,
  tau = 2 * PI;
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const sky = new T.Scene();
const center = new T.Vector2(),
  frame = new T.Vector4(),
  act = new T.Vector4();
export const night = { dFrame: { value: frame }, dAct: { value: act }, dCenter: { value: center } };

// 在原有的夢境觀眾席上，從第一個樂章起加入集體波浪、流星與發光的軌道。
export const backdrop = `
uniform vec4 dFrame,dAct; // 比例、中心高度、拍數、速度 ／ 關卡、深度、尾奏、擊中
uniform vec2 dCenter;
vec3 theatre(vec3 d,vec2 pixel,float choir){
  float level=dAct.x,vol=dAct.y,finale=dAct.z,hit=dAct.w;
  if(vol<.001)return d;
  float spin=dFrame.z*dFrame.w;
  vec2 p=vec2(pixel.x*.5,(pixel.y*.5-.5+dFrame.y)/dFrame.x)-dCenter;
  float y=.5-.5*pixel.y;
  float dist=length(p),r=dist+.0001;
  float space=smoothstep(4.5,8.,level)*(.54+.46*finale);
  float k=level/8.,top=1.-smoothstep(.43,.74,y);
  float a=atan(p.y,p.x+.00001);
  vec3 gold=vec3(1.,.50,.12),ice=vec3(.08,.64,1.2);
  vec3 pen=mix(gold,ice,.5-.5*cos(a*2.-spin*.26));
  vec3 ink=mix(vec3(.048,.012,.065),vec3(.01,.015,.09),k);
  float h=exp(-r*r*7.);
  vec3 c=d*(1.-top*(.52+.22*k))+ink*top;
  c*=1.-.36*space;
  c+=top*h*(ink*1.2+vec3(.19,.048,.012));
  c+=choir*top*vec3(.062,.027,.01)*pow(.5+.5*cos(p.x*12.-spin*1.57+p.y*3.),4.);
  // 第五樂章以後，整排紅椅漸漸沉進星雲。安可的最後一次變化蔓延到畫面下方。
  if(level>4.5){
    float a1=a*3.+r*13.-spin*.18;
    float swirl=sin(a1)+.3*sin(a1*2.+r*3.);
    float band=pow(max(.0,.5+.48*swirl),3.)*exp(-r*1.35);
    vec3 aurora=mix(vec3(.12,.32,1.),vec3(.86,.068,.42),.5+.5*cos(a1+r*3.));
    float mist=n2(p*6.+spin*.015)+.45*n2(p*24.-spin*.028);
    float x=space*(level>7.5?mix(top,1.,finale):top);
    c=mix(c,ink*.78,x*.92);
    c+=x*aurora*(band*(.2+.45*mist)+.034*mist);
    if(level>7.5){
      float fire=pow(.5+.5*cos(48.*a+.9*sin(8.*a-spin*.2)),9.);
      float plume=smoothstep(.24,.47,r)*(1.-smoothstep(.47,.99,r));
      float crest=abs(fract(r*.96-spin*.0625)-.55);
      c+=mix(pen,aurora,.6)*finale*plume*(fire*(.18+.20*hit)+.41*exp(-crest*57.));
    }
  }
  // 星芒與指揮棒的重拍同步。只照亮佈景，不讓角色和鼻泡閃動。
  vec2 cell=p*(level<5.?13.:20.);
  vec2 id=floor(cell),s=fract(cell)-.5;
  float v=h21(id);
  s+=(vec2(h21(id+9.),h21(id+51.))-.5)*.62;
  float l=length(s),ray=abs(s.x*s.y);
  float gl=(.46+.42*sin(spin*.8+v*98.))*(1.+.4*hit);
  float star=(exp(-l*20.)+exp(-ray*380.-l*8.))*step(.83-.19*k,v)*gl;
  c+=mix(gold,ice,step(.6,v))*star*1.6;
  float rr=(.198+.022*level)*(.93+.07*finale);
  float wheel=abs(r-rr);
  float ring=.28*exp(-wheel*46.)+.65*exp(-wheel*500.);
  c+=gold*ring*(.58+.37*cos(12.*a-spin*.39));
  if(level>1.5){
    float sun=abs(r-rr*1.10);
    c+=pen*exp(-sun*340.)*smoothstep(.1,.3,cos(a*36.+spin))*.47;
    c+=gold*(.035+.04*hit)*exp(-wheel*15.)*pow(.5+.5*cos(a*32.-spin*.31),3.);
  }
  if(level>5.5){
    float sun=abs(r-rr*1.34);
    float lyre=pow(.5+.5*cos(a*16.-spin*.14),8.);
    c+=pen*(.58*exp(-sun*530.)+exp(-sun*116.)*lyre);
  }
  float beam=pow(.5+.5*cos(22.*a+spin*.27),6.);
  c+=gold*(.032+.05*k)*beam*exp(-wheel*9.)*(1.+hit);
  return mix(d,c,vol*(.42-.14*space));
}
`;

// 三種基本立體共用材質與緩衝區；同種零件合併送出，讓一整群羊一起轉身。
const batches = [];
let pearl, box, taper;
function batch(geometry, count) {
  const mat = new T.ShaderMaterial({
    uniforms: night,
    vertexShader: `
      uniform vec4 dFrame;
      varying vec3 norm,pigment;
      void main(){
        vec3 point=(instanceMatrix*vec4(position,1.)).xyz;
        mat3 b=mat3(instanceMatrix);
        norm=b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2])));
        pigment=instanceColor;
        gl_Position=vec4(point.x*2.,point.y*2.*dFrame.x+1.-2.*dFrame.y,-point.z*.7,1.);
      }`,
    fragmentShader: `
      varying vec3 norm,pigment;
      uniform vec4 dAct;
      void main(){
        vec3 N=normalize(norm),sun=normalize(vec3(-.48,.78,.6));
        float light=max(0.,dot(N,sun)*.74+.38);
        float rim=pow(1.-max(0.,N.z),2.5);
        float metal=step(1.,pigment.r);
        float spec=pow(max(0.,dot(N,normalize(sun+vec3(0,0,1)))),mix(14.,40.,metal));
        vec3 c=pigment*(vec3(.25,.19,.34)+vec3(.91,.76,.57)*light);
        c+=vec3(1.,.68,.33)*rim*(.07+.26*light+metal*.25);
        c+=spec*(.033+.8*metal);
        c+=vec3(.05,.13,.36)*max(0.,dot(N,vec3(.73,-.42,-.46)))*.5;
        c*=.83+.075*dAct.w;
        gl_FragColor=vec4(c,1.);
      }`,
  });
  const b = new T.InstancedMesh(geometry, mat, count);
  b.setColorAt(0, new T.Color(1, 1, 1));
  b.instanceMatrix.setUsage(T.DynamicDrawUsage);
  b.instanceColor.setUsage(T.DynamicDrawUsage);
  b.frustumCulled = false;
  b.count = 0;
  sky.add(b);
  batches.push(b);
  return b;
}
function init() {
  pearl = batch(new T.SphereGeometry(1, 16, 12), 220);

  box = batch(new T.BoxGeometry(2, 2, 2), 240);
  taper = batch(new T.CylinderGeometry(0.18, 1, 2, 10), 80);
}
const part = new T.Matrix4(),
  root = new T.Matrix4(),
  euler = new T.Euler(),
  scale = new T.Vector3(),
  color = new T.Color();
const wool = [0.79, 0.76, 0.81],
  coal = [0.079, 0.039, 0.052],
  boot = [0.032, 0.018, 0.035],
  pink = [0.72, 0.099, 0.092],
  gold = [1.65, 0.77, 0.095],
  ivory = [1.45, 1.21, 0.84],
  blue = [0.064, 0.26, 0.68],
  mint = [0.09, 0.89, 0.72],
  red = [0.68, 0.025, 0.042],
  black = [0.018, 0.016, 0.045],
  cream = [0.88, 0.6, 0.33],
  teal = [0.045, 0.3, 0.37];
function pose(x, y, z, s, roll = 0, yaw = 0, pitch = 0) {
  root
    .makeRotationFromEuler(euler.set(pitch, yaw, roll, 'ZXY'))
    .scale(scale.setScalar(s))
    .setPosition(x, y, z);
}
function shape(mesh, c, x, y, z, w, h = w, d = w, r = 0, tilt = 0, pan = 0) {
  part
    .makeRotationFromEuler(euler.set(tilt, pan, r, 'ZXY'))
    .scale(scale.set(w, h, d))
    .setPosition(x, y, z);
  mesh.setMatrixAt(mesh.count, part.premultiply(root));
  mesh.setColorAt(mesh.count++, color.setRGB(c[0], c[1], c[2]));
}
let round;
function ball(c, x, y, z, w, h = w, d = w, r = 0, tilt = 0, pan = 0) {
  shape(round, c, x, y, z, w, h, d, r, tilt, pan);
}
const block = (...a) => shape(box, ...a);
const cone = (...a) => shape(taper, ...a);
const both = [-1, 1];
function gem(x, y, z, r, c = gold) {
  for (let i = 0; i < 5; i++) {
    const a = (tau * i) / 5;
    cone(c, x + sin(a) * r * 0.4, y + cos(a) * r * 0.4, z, r * 0.36, r * 0.6, r * 0.24, -a);
  }
}
function crown(h) {
  ball(gold, 0, h, 0.4, 0.53, 0.11, 0.34);
  for (let j = -2; j <= 2; j++) {
    const u = j * 0.225,
      d = 0.28 - 0.055 * (Math.abs(j) % 2),
      t = 0.46 - 0.022 * j * j;
    cone(gold, u, h + d * 0.57, t, 0.165, d * 0.82, 0.12, -0.17 * j);
    ball(ivory, u * 1.19, h + d * 1.38, t, 0.047);
    ball(j % 2 ? red : mint, u, h + 0.048, t + 0.26, 0.064, 0.09, 0.035);
  }
}
function costume(n, t) {
  const l = 1.01;
  if (n === 1) {
    ball(black, -0.05, l, 0.32, 0.53, 0.072, 0.42, 0.13);
    block(black, -0.1, l + 0.255, 0.32, 0.345, 0.24, 0.27, 0.13);
    block(red, -0.085, l + 0.137, 0.353, 0.355, 0.062, 0.275, 0.13);
    ball(gold, -0.17, l + 0.13, 0.64, 0.068);
    ball(black, -0.133, l + 0.47, 0.32, 0.361, 0.06, 0.32, 0.13);
  } else if (n === 2 || n === 3) {
    const c = n === 2 ? [0.026, 0.073, 0.18] : [0.125, 0.22, 0.093];
    ball(c, 0, l + 0.08, 0.35, 0.585, 0.263, 0.51);
    ball(black, 0, l - 0.024, 0.61, 0.566, 0.087, 0.46);
    block(c, 0, l + 0.053, 0.698, 0.454, 0.094, 0.17);
    block(gold, 0, l - 0.01, 0.876, 0.454, 0.019, 0.018);
    gem(0, l + 0.112, 0.901, 0.13);
    if (n === 3)
      for (const j of both) {
        ball(gold, 0.73 * j, 0.09, 0.43, 0.275, 0.1, 0.2, -0.18 * j);
        for (let i = 0; i < 5; i++)
          block(gold, j * (0.57 + 0.082 * i), -0.012 - 0.014 * i, 0.56, 0.025, 0.083, 0.027, -0.15 * j);
      }
  } else if (n === 4) {
    const rose = [0.75, 0.125, 0.3];
    ball(rose, -0.04, 1.045, 0.33, 0.57, 0.35, 0.46, 0.24);
    cone(rose, 0.32, 1.255, 0.3, 0.32, 0.48, 0.34, -1.91);
    ball(wool, 0.78, 1.08, 0.3, 0.16);
    ball(cream, 0, 0.97, 0.47, 0.6, 0.11, 0.48, 0.12);
    for (let j = 0; j < 5; j++)
      ball(ivory, (j - 2) * 0.19, 1.18 + (j % 2) * 0.08, 0.78 - 0.042 * (j - 2) ** 2, 0.032);
  } else {
    crown(l + 0.025 + 0.032 * sin((t * PI) / 2));
    if (n >= 6) {
      for (const j of both)
        for (let i = 0; i < 14; i++) {
          const q = i / 13,
            r = 0.4 - 0.235 * q,
            a = q * 1.77 * PI;
          ball(gold, j * (0.799 - r * cos(a)), 0.56 + sin(a) * r, 0.36 + q * 0.24, 0.115 - 0.067 * q);
        }
    }
  }
}

// 前腳各有獨立的落拍，後腳反向踢，翅膀從肩膀張開。拍子來自譜面的變速表。
function ram(n, t) {
  const jump = cos(PI * t),
    step = sin(PI * t),
    lift = act.w;
  const trim = wool;
  if (n >= 5) {
    const sets = n === 8 ? 2 : 1;
    for (const side of both)
      for (let k = 0; k < sets; k++)
        for (let i = 0; i < 6; i++) {
          const a = 0.7 - 0.21 * i + 0.15 * step - 0.54 * k,
            reach = (n === 5 ? 0.79 : n === 6 ? 0.87 : 1.02) - i * 0.068 - 0.18 * k;
          const x = 0.77 + cos(a) * reach,
            y = 0.19 - 0.066 * i + sin(a) * reach;
          const tint = k
            ? i % 2
              ? gold
              : cream
            : n === 8
              ? [ivory, trim, [0.32, 0.66, 0.91], mint, [0.73, 0.29, 0.72], pink][i]
              : i % 2
                ? trim
                : ivory;
          ball(tint, side * x, y, -0.15 + k * 0.1, reach + 0.12, 0.18, 0.16, side * a);
          ball(
            k ? cream : trim,
            side * (x - 0.32 * cos(a)),
            y - 0.32 * sin(a),
            0.035 + k * 0.1,
            reach * 0.68,
            0.16,
            0.13,
            side * a,
          );
        }
  }
  ball(trim, 0, -0.12, 0, 0.99, 0.92, 0.79);
  for (let i = 0; i < 13; i++) {
    const a = (i * tau) / 13;
    ball(trim, 0.82 * cos(a), -0.14 + 0.73 * sin(a), 0.2, 0.307);
  }
  for (let i = 0; i < 11; i++) {
    const a = (i * tau) / 11;
    ball(trim, 0.555 * cos(a), -0.12 + 0.53 * sin(a), 0.55, 0.319 + 0.018 * cos(i * 17));
  }
  for (const side of both) {
    ball(boot, 0.44 * side, -0.976 + 0.074 * side * step, 0.49, 0.168, 0.24, 0.22, 0.35 * side);
    const a = side < 0 ? 0.35 + 0.39 * jump : 0.28 - 0.54 * jump + 0.32 * lift;
    const x = 0.83 + 0.484 * cos(a),
      y = -0.22 + 0.484 * sin(a);
    ball(coal, (side * (x + 0.82)) / 2, (y - 0.22) / 2, 0.48, 0.32, 0.111, 0.13, a * side);
    ball(boot, side * x, y, 0.56, 0.17, 0.137, 0.18, a * side);
    if (side === 1) {
      const r = a + 0.91;
      ball(gold, x + 0.32 * cos(r), y + 0.32 * sin(r), 0.6, 0.52, 0.032, 0.032, r);
      ball(ivory, x + 0.82 * cos(r), y + 0.82 * sin(r), 0.6, 0.069);
    }
    ball(coal, 0.607 * side, 0.594, 0.58, 0.329, 0.151, 0.143, side * (0.12 * jump - 0.24));
    ball(pink, 0.71 * side, 0.58, 0.694, 0.151, 0.07, 0.041, side * (0.12 * jump - 0.24));
    ball(red, 0.162 * side, -0.25, 0.931, 0.162, 0.132, 0.077, 0.25 * side);
  }
  ball(gold, 0, -0.25, 1.0, 0.091);
  ball(coal, 0, 0.433, 0.713, 0.576, 0.556, 0.414);
  const blink = sm(0.97, 1, cos((t * PI) / 4));
  for (const side of both) {
    ball(pink, side * 0.32, 0.315, 1.067, 0.097, 0.056, 0.033);
    ball(boot, side * 0.219, 0.632, 1.092, 0.094, 0.027, 0.039, side * (-0.2 + 0.23 * jump));
    const h = 1 - blink * 0.87;
    ball(black, side * 0.199, 0.475, 1.105, 0.057, 0.084 * h, 0.036);
    ball(ivory, side * 0.199 - 0.012, 0.47 + 0.034 * h, 1.139, 0.019 * h);
  }
  ball([0.49, 0.195, 0.153], 0, 0.338, 1.132, 0.067, 0.046, 0.025);
  const roar = n === 8 ? act.z * (0.55 + 0.45 * jump) : 0;
  ball(boot, 0, 0.202 - 0.036 * roar, 1.118, 0.073 + 0.071 * roar, 0.045 + 0.06 * lift + 0.079 * roar, 0.029);
  ball(pink, 0, 0.183 - 0.06 * lift - 0.084 * roar, 1.142, 0.046 + 0.037 * roar, 0.024 + 0.012 * roar, 0.011);
  for (let i = -1; i <= 1; i++) ball(trim, i * 0.25, 0.835 + 0.051 * cos(i * 2), 0.811, 0.225, 0.202, 0.224);
  costume(n, t);
}

const height = [0, 0.286, 0.286, 0.284, 0.265, 0.205, 0.28, 0.284, 0.306];
const radius = [0, 0.126, 0.129, 0.133, 0.14, 0.136, 0.155, 0.18, 0.215];
fill(height, 'h', (s) => s.dream?.[0] ?? 0.284);
fill(radius, 'r', (s) => s.dream?.[1] ?? 0.15);
export function dreamStage(g, d, u) {
  frame.set(V.a, 0, 0, 0);
  act.set(0, 0, 0, 0);
  const finale=g?.ovation?.finale;
  if ((!g?.run && !finale) || g.mini || d < 0.055) return null;
  const n = g.st.song,
    bt = g.bt,
    progress = cl(g.t / g.end);
  const strength = finale ? 1 : sm(0.055, 0.68, d) * sm(0, 0.155, g.herd) * (1 - 0.87 * (g.hide || 0));
  if (strength < 0.001) return null;

  const end = sm(n === 8 ? 0.65 : 0.54, 0.91, progress);
  const motion = quiet.matches ? 0.15 : 1;
  let hit = 0;
  for (const q of g.notesPlayed || []) {
    const age = g.t - q.t;
    if (age >= 0 && age < 0.7) hit = Math.max(hit, Math.exp(-age * 5));
  }
  const t = bt * motion;
  frame.set(V.a, height[n], bt, motion);
  act.set(n, strength, end, hit);
  const amp = sm(0.03, 0.86, strength),
    grow = 0.68 + 0.17 * sm(0.08, 0.6, progress) + 0.15 * end;
  center.set(motion * 0.014 * sin(t * 0.19), motion * 0.008 * cos((t * PI) / 2));
  const crowd = audience(g, u, n, strength, hit, motion);
  const place = sm(0.12, 0.27, progress);
  center.set(center.x + 0.394 * place, center.y + ((height[n] - 0.184) / V.a) * place);
  if (!pearl) init();
  for (const b of batches) b.count = 0;
  if (amp < 0.001) return [crowd];
  round = pearl;
  const size =
    Math.min(0.088, radius[n] * grow) *
    (1 - 0.64 * place) *
    amp *
    (1 + 0.024 * motion * cos(t * PI) + 0.04 * hit);
  pose(
    center.x,
    center.y,
    0,
    size,
    0.082 * motion * sin((t * PI) / 2),
    0.31 * sin(t * 0.34),
    0.053 * cos(t * PI),
  );
  ram(n, t);

  for (const b of batches) {
    b.visible = b.count > 0;
    if (!b.visible) continue;
    if (window.__dev && b.count > b.instanceMatrix.count) throw Error('夢境羊超出幾何緩衝區');
    b.instanceMatrix.clearUpdateRanges();
    b.instanceColor.clearUpdateRanges();
    b.instanceMatrix.addUpdateRange(0, b.count * 16);
    b.instanceColor.addUpdateRange(0, b.count * 3);
    b.instanceMatrix.needsUpdate = true;
    b.instanceColor.needsUpdate = true;
  }
  return [crowd, sky];
}
