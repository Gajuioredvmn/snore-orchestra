// 繪圖核心：線性高動態 → 光暈 → 底片色調；鏡頭＝整張畫面的平移縮放
import * as T from 'three';
export {T};
export const PA=.62; // 背景圖寬高比
export const cv=document.getElementById('c');
export const R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__dev});
R.autoClear=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.setPixelRatio(1);
export const scene=new T.Scene(),over=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,60);cam.up.set(0,0,1);
scene.matrixWorldAutoUpdate=false;
export const V={w:1,h:1,dpr:1,a:.5,s:1,cx:0,cy:0,z:1,x:0,y:0,r:0,kick:0,safe:[-.46,.46,-.65,.8],q:1,E:0,o:0,ny:0,gy:0,B:0};
const HF=T.HalfFloatType;let main,b1,b2,b3,b4;
const fsq=new T.Mesh(new T.PlaneGeometry(2,2)),fsc=new T.Scene();fsq.frustumCulled=false;fsc.add(fsq);const fcam=new T.OrthographicCamera(-1,1,1,-1,0,1);
const vs=`out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const mk=(fs,un)=>new T.ShaderMaterial({glslVersion:T.GLSL3,vertexShader:vs,fragmentShader:'precision highp float;in vec2 u;out vec4 o;\n'+fs,uniforms:un,depthTest:false,depthWrite:false,blending:T.NoBlending});
const Mdown=mk(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=vec3(0);for(int i=0;i<4;i++){vec2 d=vec2(i&1,i>>1)*2.-1.;vec3 k=texture(t,u+d*px).rgb;c+=min(k,vec3(12.));}c*=.25;float l=max(c.r,max(c.g,c.b));c*=max(0.,l-th)/max(l,1e-4);o=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2()},th:{value:.62}});
const Mblur=mk(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture(t,u).rgb*.227;c+=(texture(t,u+d*1.385).rgb+texture(t,u-d*1.385).rgb)*.316;c+=(texture(t,u+d*3.231).rgb+texture(t,u-d*3.231).rgb)*.0703;o=vec4(c,1.);}`,{t:{value:null},d:{value:new T.Vector2()}});
export const post={ex:{value:1.},lid:{value:0},white:{value:0},warm:{value:0},vig:{value:1},time:{value:0},bl:{value:.9},red:{value:0},fade:{value:0},gray:{value:0}};
const Mcomp=mk(`uniform sampler2D t,b,c;uniform float ex,lid,white,warm,vig,time,bl,red,fade,gray;uniform vec2 res;
vec3 agxc(vec3 x){vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agx(vec3 v){const mat3 m=mat3(.842479,.0423282,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879143);v=m*v;v=clamp(log2(max(v,1e-6)),-12.47393,4.026069);v=(v+12.47393)/16.5;v=agxc(v);float l=dot(v,vec3(.2126,.7152,.0722));v=pow(max(v,0.),vec3(1.16));v=l+(v-l)*1.32;const mat3 n=mat3(1.19688,-.0528969,-.0529716,-.0980209,1.15190,-.0980435,-.0990297,-.0989612,1.15107);return n*v;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 k=texture(t,u).rgb;k+=(texture(b,u).rgb*.55+texture(c,u).rgb*.75)*bl;vec2 q=u-.5;
k*=ex*(1.-vig*smoothstep(.32,.95,length(q*vec2(.92,1.05)))*.62);k=mix(k,k*vec3(1.09,.99,.86),warm);k=mix(k,vec3(dot(k,vec3(.25,.6,.15))),gray);
k=agx(k);k=pow(max(k,0.),vec3(1.0));k+=white*vec3(1.,.97,.88);k=mix(k,k*vec3(1.1,.55,.5),red);
if(lid>.001){float e=lid*1.12;float a=.5-pow(abs(q.x)*1.05,2.)*.55;float up=.5+a-(e*(.5+a)),lo=.5-a+(e*(.5-a+.06))*.92;float m=smoothstep(up+.012,up-.03,u.y)*smoothstep(lo-.02,lo+.02,u.y);vec3 sk=mix(vec3(.11,.045,.04),vec3(.03,.012,.014),clamp(abs(u.y-.5)*1.4,0.,1.));k=mix(sk*(1.-.5*lid),k,m);}
k*=1.-fade;k+=(h(u*res+fract(time)*61.)-.5)*.02;o=vec4(k,1.);}`,{t:{value:null},b:{value:null},c:{value:null},res:{value:new T.Vector2()},...post});
export function resize(){
  const W=innerWidth,H=innerHeight;let w=W;if(W/H>PA&&!window.__wide)w=Math.round(H*PA); // 太寬：兩側拉布幕
  V.dpr=Math.min(devicePixelRatio||1,2)*V.q;V.w=w;V.h=H;V.a=w/H;cv.style.width=w+'px';cv.style.height=H+'px';cv.style.left=(W-w)/2+'px';V.ox=(W-w)/2;
  const pw=Math.max(2,Math.round(w*V.dpr)),ph=Math.max(2,Math.round(H*V.dpr));R.setSize(pw,ph,false);
  for(const r of[main,b1,b2,b3,b4])r&&r.dispose();const o={type:HF,depthBuffer:false,generateMipmaps:false};
  const mk2=(t,n)=>new T.WebGLRenderTarget(pw,ph,{type:t,samples:n,depthBuffer:true}),ok=r=>{R.setRenderTarget(r);const g=R.getContext(),v=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;R.setRenderTarget(null);return v};main=mk2(HF,V.q<.8?0:4);if(!ok(main)){main.dispose();main=mk2(HF,0);if(!ok(main)){main.dispose();main=mk2(T.UnsignedByteType,0);V.ldr=1}}const f=(d)=>new T.WebGLRenderTarget(Math.max(2,pw/d|0),Math.max(2,ph/d|0),o);b1=f(4);b2=f(4);b3=f(12);b4=f(12);Mcomp.uniforms.res.value.set(pw,ph);fit();document.documentElement.style.setProperty('--gw',w+'px');document.documentElement.style.setProperty('--gx',V.ox+'px');for(const g of onResize)g()}
export const onResize=[];
export function fit(){const[x0,x1,y0,y1]=V.safe,a=V.a;let s=Math.min(2*a/(x1-x0),2/(y1-y0));s=Math.max(s,1,a/PA);V.s=s;const mx=Math.max(0,PA-a/s),my=Math.max(0,1-1/s);V.cx=Math.max(-mx,Math.min(mx,(x0+x1)/2));V.cy=Math.max(-my,Math.min(my,(y0+y1)/2));V.gy=Math.max(V.cy,Math.min(V.E+my,V.ny+.45/s))} // gy：演奏時的視線高度，讓打呼的人落在畫面下面
export const M2=new T.Matrix4(),P0=new T.Matrix4();
export function setCam(c){const e=c.el*Math.PI/180,a=c.at;cam.position.set(a[0],a[1]-Math.cos(e)*c.dist,a[2]+Math.sin(e)*c.dist);if(c.pos)cam.position.set(...c.pos);cam.lookAt(a[0],a[1],a[2]);cam.updateMatrixWorld();const h=Math.tan(c.fov*Math.PI/360)*.5;P0.makePerspective(-h,h,h,-h,.5,60)}
export function applyView(){// 半高單位 → 螢幕
  const k=V.kick,a=V.a,ar=Math.abs(V.r),z=Math.max(V.z,1)*(1+ar*(.55+a*.2)+(k>.02?.012*Math.min(1.5,k):0)),s=V.s*z,c=Math.cos(V.r),n=Math.sin(V.r),mx=Math.max(0,PA-a/s),my=Math.max(0,1-1/s),cx=Math.max(-mx,Math.min(mx,V.cx+V.x)),o=V.o,B=V.B=V.cy+(V.gy-V.cy)*o,cy=Math.max(-my,Math.min(my+V.E*o,B+V.y)),X=cx+(k?(Math.random()-.5)*k*.018:0),Y=cy+(k?(Math.random()-.5)*k*.018:0);V.S=s;V.X=cx;V.Y=cy;
  M2.set(c*s/a,-n*s/a,0,(-X*c+Y*n)*s/a, n*s,c*s,0,(-X*n-Y*c)*s, 0,0,1,0, 0,0,0,1);cam.projectionMatrix.multiplyMatrices(M2,P0);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
const _v=new T.Vector3();
export function toScreen(p,out){_v.copy(p).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix);out.x=(_v.x*.5+.5)*V.w;out.y=(.5-_v.y*.5)*V.h;return out} // CSS px（畫布內）
export const pxPerU=()=>V.h*.5*(V.S||V.s*V.z); // 半高單位 → px
function pass(m,rt){fsq.material=m;R.setRenderTarget(rt);R.render(fsc,fcam)}
export function draw(bgs){R.setRenderTarget(main);R.setClearColor(window.__wide?(window.__bg??0x1a2140):0x05060c,1);R.clear(true,true,false);for(const b of bgs)R.render(b,cam);if(bgs.length>1)R.clearDepth();R.render(scene,cam);R.render(over,cam);
  Mdown.uniforms.t.value=main.texture;Mdown.uniforms.px.value.set(1/main.width,1/main.height);Mdown.uniforms.th.value=.75;pass(Mdown,b1);
  const bl=(a,b)=>{Mblur.uniforms.t.value=a.texture;Mblur.uniforms.d.value.set(1.3/a.width,0);pass(Mblur,b);Mblur.uniforms.t.value=b.texture;Mblur.uniforms.d.value.set(0,1.3/a.height);pass(Mblur,a)};
  bl(b1,b2);Mdown.uniforms.t.value=b1.texture;Mdown.uniforms.px.value.set(1.5/b1.width,1.5/b1.height);Mdown.uniforms.th.value=0;pass(Mdown,b3);if(!V.leanFX){bl(b3,b4);bl(b3,b4)}
  Mcomp.uniforms.t.value=main.texture;Mcomp.uniforms.b.value=b1.texture;Mcomp.uniforms.c.value=b3.texture;pass(Mcomp,null)}
