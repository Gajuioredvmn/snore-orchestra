// 角色與寢具：Blender 烘好的四種光（夜 燈 夢 晨）＋即時表情、鼾團、動態光
import {T,scene,cam} from './gl.js';import {pullJ} from './net.js';
export async function unpack(url){const j=typeof url==='string'?await pullJ(url):url,s=atob(j.d),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
  const u=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer()),A={},C={i1:Int8Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,f4:Float32Array};
  for(const k in j.m.a){const[o,n,t]=j.m.a[k];A[k]=new C[t](u.buffer,o,n)}return{m:j.m,a:A}}
// 全場共用的燈光狀態
export const L={wN:{value:1},wL:{value:.6},wD:{value:0},wM:{value:0},sc:{value:new T.Vector4(1,1,1,1)},dN:{value:new T.Vector3(-.35,.62,.7).normalize()},dL:{value:new T.Vector3(.6,.4,.6).normalize()},dD:{value:new T.Vector3(-.2,-.5,.84).normalize()},dM:{value:new T.Vector3(-.4,.7,.5).normalize()},
  eye:{value:new T.Vector3()},pn:{value:new T.Vector4(0,0,1,0)},spot:{value:new T.Vector4(0,0,0,.4)},spotC:{value:new T.Vector4(0,0,0,0)},amb:{value:new T.Vector3()},glow:{value:[...Array(5)].map(()=>new T.Vector4())},glowC:{value:[...Array(5)].map(()=>new T.Vector3())},time:{value:0},_:{value:0}};
export const LC=[[.45,.85,1.5],[1.7,.72,.2],[1.5,.35,.95],[.55,1.5,.45],[1.6,1.25,.4]]; // 鼾團顏色：點 長按 滑 磨 腳
export const COM=`uniform float wN,wL,wD,wM;uniform vec4 sc;uniform vec3 dN,dL,dD,dM,eye,amb;uniform vec4 spot,spotC,pn;uniform vec4 glow[5];uniform vec3 glowC[5];uniform float time;
vec3 dec(vec3 c,float s){return c*c*s;}
float wr(vec3 n,vec3 l){return .34+.66*max(0.,(dot(n,l)+.32)/1.32);}
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1)),f.x),f.y),f.z);}
vec3 dyn(vec3 p,vec3 n){vec3 r=amb*(.6+.4*n.z);if(spotC.w>0.){vec3 d=p-spot.xyz;d-=pn.xyz*dot(d,pn.xyz);float g=smoothstep(spot.w,spot.w*.72,length(d));r+=spotC.rgb*spotC.w*g*(.35+.65*max(0.,dot(n,normalize(pn.xyz-d*.4+vec3(0.,-.25,.1)))));}
 for(int i=0;i<5;i++){if(glow[i].w<=0.)continue;vec3 d=glow[i].xyz-p;float q=dot(d,d);r+=glowC[i]*glow[i].w*(.25+.75*max(0.,dot(n,normalize(d))))/(1.+q*34.);}return r;}
vec3 lit(vec3 alb,vec3 b0,vec3 b1,vec3 b2,vec3 b3,vec3 n,vec3 n0,vec3 p,float gl,float sh){vec3 v=normalize(eye-p),c=vec3(0);
 vec3 a0=dec(b0,sc.x)*wN,a1=dec(b1,sc.y)*wL,a2=dec(b2,sc.z)*wD,a3=dec(b3,sc.w)*wM;
 c+=a0*clamp(wr(n,dN)/wr(n0,dN),.3,2.2)+a1*clamp(wr(n,dL)/wr(n0,dL),.3,2.2)+a2*clamp(wr(n,dD)/wr(n0,dD),.3,2.)+a3*clamp(wr(n,dM)/wr(n0,dM),.3,2.);
 vec3 al=max(alb,vec3(.03));float s;vec3 S=vec3(0);
 #define SP(d,a) s=pow(max(0.,dot(n,normalize(v+d))),mix(9.,64.,gl));S+=s*(a/al)*mix(.02,.2,gl);
 SP(dN,a0) SP(dL,a1) SP(dD,a2) SP(dM,a3)
 c+=min(S,vec3(1.2));float f=pow(1.-max(0.,dot(n,v)),3.);vec3 t=(a0+a1+a2+a3)/al;c+=t*f*sh*(.4+.6*alb);c+=alb*dyn(p,n);return c;}`;
// 會轉身的人：光不是烘在頂點上，而是看「面現在朝哪裡」算出來（每種光 9 個係數＋最暗值）
export const SHV=`
#ifdef SHL
uniform vec3 shc[40];
vec3 she(int k,vec3 n,vec3 al){int i=k*10;vec3 e=shc[i]+shc[i+1]*n.x+shc[i+2]*n.y+shc[i+3]*n.z+shc[i+4]*n.x*n.y+shc[i+5]*n.y*n.z+shc[i+6]*n.x*n.z+shc[i+7]*(n.x*n.x-n.y*n.y)+shc[i+8]*(3.*n.z*n.z-1.);return sqrt(clamp(max(e,shc[i+9])*al,0.,1.));}
#endif
`,SHM=`
#ifdef SHL
{vec3 w0=normalize(N0),al=c.rgb*c.rgb;B0=she(0,w0,al);B1=she(1,w0,al);B2=she(2,w0,al);B3=she(3,w0,al);}
#endif
`,shU=a=>({shc:{value:[...Array(40)].map((_,i)=>new T.Vector3(a[i*3],a[i*3+1],a[i*3+2]))}});
const Cvs=`precision highp float;in vec3 p;in vec4 n,c,dd;in vec2 s;in vec3 bN,bL,bD,bM;uniform mat4 M,VP;uniform float q,br,amp,Lw,Ww,lw;uniform vec4 lump[8];uniform float len;out vec3 P,N,N0;centroid out vec3 C,B0,B1,B2,B3;out vec2 S;
${SHV}float gs(float a,float l,vec4 k){float d=a-k.x;float h=k.z*.5;d=sign(d)*max(0.,abs(d)-h);float e=(l-k.w)*lw;return k.y*exp(-(d*d)*520.*len)*exp(-e*e*3.4);}
void main(){vec3 v=p*q;float a=s.x*1.5,l=s.y*2.-1.;vec3 m=n.xyz;float D=0.,da=0.,db=0.;
 for(int i=0;i<8;i++){if(lump[i].y<=0.)continue;D+=gs(a,l,lump[i]);da+=gs(a+.012,l,lump[i]);db+=gs(a,l+.06,lump[i]);}
 float dm=length(dd.xyz);vec3 u=dd.xyz/max(dm,1e-3);dm=min(1.,dm);float b=br*exp(-pow((a-.8)*4.2,2.))*(1.-min(1.,l*l*lw*lw)*.6);vec3 v2=v+u*(min(D,1.3)*amp+b*.035)*dm;
 vec3 T=cross(u,vec3(1,0,0));T/=max(length(T),.15);vec3 nn=normalize(m-(T*(da-D)*amp/(.012*Lw)*.6+vec3(1,0,0)*(db-D)*amp/(.06*Ww)*.5)*dm);
 vec4 w=M*vec4(v2,1.);P=w.xyz;N=nn;N0=m;C=c.rgb;B0=bN;B1=bL;B2=bD;B3=bM;S=vec2(a,l);gl_Position=VP*w;
#ifdef SHL
mat3 R3=mat3(M);N=normalize(R3*nn);N0=normalize(R3*m);
#endif
${SHM}}`;
const Cfs=`precision highp float;in vec3 P,N,N0;centroid in vec3 C,B0,B1,B2,B3;in vec2 S;out vec4 o;uniform vec4 lump[8];uniform vec3 lcol[8];uniform float len,flash,fab,lw;uniform vec3 fcol;${COM}
void main(){vec3 n=normalize(N),n0=normalize(N0),alb=C*C;vec3 q=P*vec3(230.);float w=sin(q.x)*sin(q.y+q.z);n=normalize(n+vec3(w*.04*fab,w*.03*fab,0.));
 vec3 c=lit(alb,B0,B1,B2,B3,n,n0,P,mix(.42,.06,fab),mix(.3,.9,fab));vec3 g=vec3(0);
 for(int i=0;i<8;i++){vec4 k=lump[i];if(k.y<=0.)continue;float d=S.x-k.x,h=k.z*.5;d=sign(d)*max(0.,abs(d)-h);float y2=(S.y-k.w)*lw;y2*=y2;float e=exp(-d*d*620.*len)*exp(-y2*5.2)*k.y;float r=exp(-d*d*3000.*len)*exp(-y2*22.)*k.y;g+=lcol[i]*(e*.62*(.35+.65*sqrt(alb))+r*1.25);}
 c+=g+fcol*flash*(.3+.7*alb);o=vec4(min(max(c,vec3(0.)),vec3(6.)),1.);}`;
const vp=new T.Matrix4();export const VP={value:vp};export function updateVP(){vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);L.eye.value.copy(cam.position)}
export const att=(g,k,a,n,norm)=>g.setAttribute(k,new T.BufferAttribute(a,n,norm));export const LU=()=>({...L});
export const dummy=k=>new Uint8Array(k);
export class Cloth{
  constructor(d,n,q,len=2.3,fab=0,amp=.12,wid=.3,lw=1,sh=null){const a=d.a,g=new T.BufferGeometry(),v=a[n+'_p'].length/3;att(g,'p',a[n+'_p'],3,true);att(g,'n',a[n+'_n'],4,true);att(g,'c',a[n+'_c'],4,true);att(g,'s',a[n+'_s'],2,true);att(g,'dd',a[n+'_d'],4,true);for(const s of'NLDM')att(g,'b'+s,a[n+'_'+s]||a[n+'_N']||dummy(v*3),3,true);g.setIndex(new T.BufferAttribute(a[n+'_i'],1));
    this.l=[...Array(8)].map(()=>new T.Vector4());this.lc=[...Array(8)].map(()=>new T.Vector3());this.u={M:{value:new T.Matrix4()},VP,q:{value:q},br:{value:0},amp:{value:amp},lump:{value:this.l},lcol:{value:this.lc},len:{value:(len/2.3)**2},Lw:{value:len},Ww:{value:wid},lw:{value:lw},flash:{value:0},fcol:{value:new T.Vector3(1,1,1)},fab:{value:fab},...LU(),...(sh?shU(sh):{})};
    this.mesh=new T.Mesh(g,new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:Cvs,fragmentShader:Cfs,uniforms:this.u,side:T.DoubleSide,defines:sh?{SHL:1}:{}}));this.mesh.frustumCulled=false}
  lumps(L){for(let i=0;i<8;i++){const q=L[i];if(q){this.l[i].set(q.s,q.a,q.l||0,q.w||0);const c=LC[q.c||0],b=q.b??1;this.lc[i].set(c[0]*b,c[1]*b,c[2]*b)}else this.l[i].set(0,0,0,0)}}
}
export const add=o=>{o.mesh.matrixAutoUpdate=false;scene.add(o.mesh);return o};
export function clear(){for(const c of[...scene.children]){scene.remove(c);c.geometry&&c.geometry.dispose();c.material&&c.material.dispose()}}
