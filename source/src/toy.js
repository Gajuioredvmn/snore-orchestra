// 公仔頭：光滑的圓頭＋畫上去的五官（著色器即時畫），嘴巴眼睛眉毛都能變
import {T} from './gl.js';
import {L,COM,VP,att,LU,dummy,SHV,SHM,shU} from './people.js';
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255].map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4})};
const vs=`precision highp float;precision highp int;in vec3 p;in vec4 n,c;in vec3 bN,bL,bD,bM;uniform mat4 M,VP;uniform mat3 Nm;uniform float q;uniform vec4 gA;uniform vec4 nz;uniform float W;
out vec3 P,N,N0,O;centroid out vec3 C,B0,B1,B2,B3;flat out int mat;
${SHV}void main(){vec3 v=p*q,m=n.xyz;mat=int(n.w*127.+.5);O=v;vec3 nn=m;
 for(int i=0;i<2;i++){vec3 k=vec3(float(i*2-1)*W*.60,-.36,.44),d=v-k;float w=exp(-dot(d,d)*4.2);v+=normalize(d*.45+vec3(k.x*.55,-.10,.62))*gA.x*.27*w;nn=normalize(nn+d*gA.x*.9*w);}
 float lo=smoothstep(.35,-.45,v.y);v.xz*=1.+gA.x*.055*lo;
 v.y-=gA.z*.15*smoothstep(-.18,-.78,O.y)*smoothstep(-.35,.35,O.z);
 v.y*=1.-gA.w;v.xz*=1.+gA.w*.55;
 vec4 w=M*vec4(v,1.);P=w.xyz;N=Nm*nn;N0=Nm*m;C=c.rgb;B0=bN;B1=bL;B2=bD;B3=bM;gl_Position=VP*w;${SHM}}`;
const fs=`precision highp float;precision highp int;in vec3 P,N,N0,O;centroid in vec3 C,B0,B1,B2,B3;flat in int mat;out vec4 o;
uniform float red,W,wM_;uniform vec4 uA,uB,uC,uD,uE,uF,eA,eB,bA,mA,mB;uniform vec3 cE,cB,cC,cM,cS;${COM}
float arc(vec2 p,float w,float k){float x=clamp(p.x,-w,w);for(int i=0;i<4;i++){float y=k*(1.-x*x/(w*w)),d=-2.*k*x/(w*w);x=clamp(x-((x-p.x)+(y-p.y)*d)/(1.+d*d),-w,w);}return length(p-vec2(x,k*(1.-x*x/(w*w))));}
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
float px;float cv(float d){return clamp(.5-d/px,0.,1.);}
float ell(vec2 p,vec2 r){float k=length(p/r);return (k-1.)*min(r.x,r.y)*mix(1.,k,.0);}
float ell2(vec2 p,vec2 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-4);}
vec3 face(vec3 a,vec2 q){ // 回傳畫好五官的底色
 px=max(length(fwidth(q))*.75,1e-4);float s=q.x<0.?-1.:1.,ax=abs(q.x);vec3 sk=a,ln=mix(a*.55,cE,.35);
 // 鬍渣
 if(uE.x>.01){float m=smoothstep(-.30,-.50,q.y+.10*smoothstep(.2,.6,ax))*smoothstep(.86,.62,ax);vec2 g=q*26.;vec2 id=floor(g);vec2 f=fract(g)-.5-(vec2(h13(vec3(id,1.)),h13(vec3(id,7.)))-.5)*.6;a=mix(a,cS,m*uE.x*.38);a=mix(a,cS*.55,m*uE.x*.55*cv((length(f)-.13)/26.));}
 // 腮紅
 {vec2 d=vec2(ax-uC.x,(q.y-uC.y)*1.25);a=mix(a,cC,uC.w*exp(-dot(d,d)/(uC.z*uC.z)*1.7));}
 // 皺紋
 if(uE.y>.01){float d=arc(q-vec2(0.,.50),.24,.03),d2=arc(q-vec2(0.,.60),.17,.025);float w=cv(min(d,d2)-.0085);vec2 e=vec2(ax-uA.x-uA.z*1.35,q.y-uA.y-.02);w=max(w,cv(min(seg(e,vec2(0.),vec2(.085,.045)),seg(e,vec2(0.,-.045),vec2(.09,-.055)))-.0075));vec2 k=vec2(ax-.20,q.y+.32);w=max(w,cv(seg(k,vec2(0.),vec2(.075,-.13))-.008));a=mix(a,ln,w*.42*min(1.,uE.y));}
 // 青春痘
 if(uE.z>.01){float w=9.;w=min(w,length(q-vec2(-.55,-.22)));w=min(w,length(q-vec2(-.66,-.36)));w=min(w,length(q-vec2(-.48,-.40)));w=min(w,length(q-vec2(.60,-.24)));w=min(w,length(q-vec2(.52,-.42)));w=min(w,length(q-vec2(.10,.36)));a=mix(a,vec3(.80,.16,.11),.75*cv(w-.024));a=mix(a,vec3(1.,.75,.62),.7*cv(length(vec2(0.))+w-.008));}
 vec2 e=vec2(ax-uA.x,q.y-uA.y);float es=uA.z,op=s<0.?eA.x:eA.y;
 // 黑眼圈
 if(uF.x>.01){float d=ell2(e-vec2(0.,-es*.62),vec2(es*1.12,es*.84));a=mix(a,vec3(.27,.17,.42),uF.x*.62*smoothstep(.045,-.075,d));a=mix(a,vec3(.22,.13,.36),uF.x*.70*cv(arc(e-vec2(0.,-es*.80),es*.86,-es*.60)-.011));}
 // 眉毛
 {float an=uB.w-bA.y*.62+bA.z*.3;vec2 b=vec2(ax-uA.x,q.y-(uB.x+bA.x*.085-bA.y*.035));b.y+=an*b.x;float d=arc(b,uB.y,.030)-uB.z*(1.-.30*abs(b.x)/uB.y);float c_=cv(d);if(uF.z>.01&&s<0.){float g=seg(q,vec2(-.30,.36),vec2(-.46,.02));c_*=1.-cv(g-.024);a=mix(a,mix(sk,vec3(1.,.78,.70),.7),cv(g-.013));}a=mix(a,cB,c_);}
 // 眼睛
 float cl=1.-smoothstep(.05,.15,op),sq=eB.y;
 {float d=arc(e-vec2(0.,es*.12),es,-es*.52*(1.-2.*eB.z))-.036*(1.-.30*abs(e.x)/es);for(float i=0.;i<uA.w;i+=1.){float x=es*(.42+.56*i/max(1.,uA.w-1.));float y=es*.12-es*.52*(1.-2.*eB.z)*(1.-x*x/(es*es));d=min(d,seg(e,vec2(x,y),vec2(x+.030+.030*i,y-.062+.012*i))-.0125);}
  float c2=min(seg(e,vec2(es*.72,es*.52),vec2(-es*.62,0.)),seg(e,vec2(es*.72,-es*.52),vec2(-es*.62,0.)))-.027;a=mix(a,cE,cl*mix(cv(d),cv(c2),step(.5,sq)));}
 if(op>.05){float sh=smoothstep(.35,.65,max(eB.x,uF.x));vec2 r=mix(vec2(es*.62,es*.86),vec2(es*1.04,es*1.06),sh);float ld=mix(-es*.95,es*1.12,op),d=max(ell2(e,r),e.y-ld);vec2 u=vec2(q.x-s*uA.x,e.y)-vec2(eA.z,eA.w)*es*mix(.25,.55,sh);
  vec3 wh=mix(vec3(.93,.92,.90),vec3(.95,.80,.78),uF.x*.35),c=mix(cE*.8,wh,sh);if(sh>.01){float pr=es*mix(.52,.27,eB.x);c=mix(c,vec3(.035,.022,.022),sh*cv(ell2(u,vec2(pr))));}
  vec2 hl=mix(vec2(-.17,.32),vec2(-.10,.12),sh)*es;c=mix(c,vec3(1.),cv(length(u-hl)-es*mix(.20,.10,sh)));c=mix(c,vec3(1.),(1.-sh)*cv(length(u-vec2(.16,-.30)*es)-es*.09));
  float k=1.-cl;a=mix(a,cE,k*cv(d-.022)*sh);a=mix(a,c,k*cv(d));float lw=sqrt(max(0.,1.-ld*ld/(r.y*r.y)))*r.x;if(ld<r.y&&lw>0.)a=mix(a,cE,k*cv(seg(e,vec2(-lw-.015,ld),vec2(lw+.03,ld))-.024));
  for(float i=0.;i<uA.w;i+=1.){float t=.35+.42*i;vec2 b=vec2(sin(t),cos(t))*r;b.y=min(b.y,ld);a=mix(a,cE,k*cv(seg(e,b,b+vec2(sin(t),cos(t))*.075)-.0125));}}
 // 眼淚
 if(eB.w>.01){float w=.052+.014*sin(q.y*26.+time*16.);float d=max(abs(e.x)-w,q.y-uA.y+es*.3);a=mix(a,vec3(.55,.83,1.),eB.w*.92*cv(d)*step(-.75,q.y));a=mix(a,vec3(.95,.99,1.),eB.w*cv(max(abs(e.x+.016)-.010,q.y-uA.y+es*.45)));}
 // 痣
 if(uF.y>.01)a=mix(a,vec3(.10,.035,.03),cv(length(q-vec2(.285,-.475))-.024));
 // 嘴
 {float w=max(mA.x,.02),h=max(mA.y,.013),fl=clamp(mA.z*2.2,0.,1.);vec2 m=q-vec2(0.,uD.y+mB.w-h*.55);m.y-=mA.z*w*((m.x*m.x)/(w*w)*.80-.30);m.y+=mB.z*.016*sin(m.x*46.+time*52.);vec2 r=vec2(w,m.y>0.?h*(1.-.55*fl):h);float d=ell2(m,r);d=max(d,(abs(m.x)-w)*.95);
  if(uD.z>.01&&mB.x<.5)a=mix(a,mix(vec3(.80,.10,.16),cM,.15),uD.z*cv(d-.034)*step(.0,uD.z));
  vec3 c=mix(cM,cM*.45,smoothstep(.0,-.10,d));c=mix(c,vec3(.93,.36,.36),smoothstep(.035,.06,h)*cv(ell2(m-vec2(0.,-h*.70),vec2(w*.74,h*.58))));
  float op2=smoothstep(.03,.06,h);if(uD.w>1.5&&op2>0.){float y=m.y-h*.62;float t=max(abs(y)-.032,d+.012);c=mix(c,vec3(.95),op2*cv(t));c=mix(c,vec3(.45,.52,.6),op2*cv(max(abs(y)-.008,d+.012)));c=mix(c,vec3(.3,.36,.45),op2*cv(max(abs(fract(m.x*17.)-.5)/17.-.012,max(abs(y)-.017,d+.012))));}
  a=mix(a,mix(cM,cE,.4)*.8,cv(d-.017));a=mix(a,c,cv(d)*smoothstep(.013,.028,h));
  if(uD.w>.5&&uD.w<1.5){vec2 b=q-vec2(0.,uD.y+mB.w-.005-h*.12);b.x=abs(b.x)-.034;float t=max(abs(b.x)-.029,abs(b.y+.026)-.034);a=mix(a,cE,cv(t-.010));a=mix(a,vec3(.97,.96,.92),cv(t));}
  if(mB.x>.02){vec2 g=q-vec2(0.,uD.y);float ww=.205,hh=.085*min(1.,mB.x*1.4);vec2 b=abs(g)-vec2(ww,hh)+.04;float t=length(max(b,0.))+min(max(b.x,b.y),0.)-.04;a=mix(a,cE,cv(t-.020));vec3 k=vec3(.96,.95,.91);k=mix(k,vec3(.35,.25,.25),cv(min(abs(fract(g.x*13.+.5)-.5)/13.,abs(g.y+.006*sin(g.x*60.)))-.006));a=mix(a,k,cv(t));}}
 return a;}
void main(){vec3 n=normalize(N),n0=normalize(N0),alb=C*C;float g=mat==0?.50:mat==1?.34:mat==3?.58:.62,sh=mat==1?.55:.30;
 vec3 c=lit(alb,B0,B1,B2,B3,n,n0,P,g,sh);
 if(mat==0){vec3 E=c/max(alb,vec3(.03));float m=smoothstep(-.02,.22,O.z);vec3 a=face(alb,O.xy);c=mix(c,E*a,m);}
 #ifdef JIE
 // 莫煩原本的白鼻尖也烘進了四種光源，光照後一併換回暖膚色。
 if(mat==3)c*=vec3(1.095,.567,.413);
 #endif
 if((mat==0||mat==3)&&red>.001){float m=smoothstep(.75,-.35,O.y)*.65+.35;c=mix(c,c*vec3(1.32,.46,.38),clamp(red,0.,1.)*m);}
 o=vec4(min(max(c,vec3(0.)),vec3(6.)),1.);}`;
// 診所的口罩和配件共用材質 2。留下侯珍的金耳環和郝瑪的護理帽，
// 只過濾三角形，讓原有光照和表情仍對應到相同頂點。
const faceIndices=new WeakMap();
function visibleHead(d){
  const {m:{k},a:{i,n,p,c}}=d;
  if(k!=='hou'&&k!=='hao')return i;
  if(faceIndices.has(d))return faceIndices.get(d);
  const keep=v=>k==='hao'?p[3*v+1]>0:c[4*v]-c[4*v+2]>60;
  const out=new i.constructor(i.length);
  let size=0;
  for(let t=0;t<i.length;t+=3){
    const a=i[t],b=i[t+1],z=i[t+2];
    if(n[4*a+3]===2&&!(keep(a)&&keep(b)&&keep(z)))continue;
    out[size++]=a;out[size++]=b;out[size++]=z;
  }
  const faces=out.subarray(0,size);
  faceIndices.set(d,faces);
  return faces;
}
export class Head{
  constructor(d,bk,m,sh){const{m:q,a}=d,g=new T.BufferGeometry(),F=q.P;this.q=q;att(g,'p',a.p,3,true);att(g,'n',a.n,4,true);att(g,'c',a.c,4,true);for(const s of'NLDM')att(g,'b'+s,(bk&&bk[s])||(bk&&bk.N)||dummy(q.nv*3),3,true);g.setIndex(new T.BufferAttribute(visibleHead(d),1));
    this.M0=new T.Matrix4();if(m)this.M0.set(...m.flat());this.R=new T.Matrix4();this.s=Math.hypot(...[0,1,2].map(i=>this.M0.elements[i]));const v4=(...x)=>({value:new T.Vector4(...x)}),c3=h=>({value:new T.Vector3(...hx(h))});this.F=F;
    this.u={M:{value:new T.Matrix4()},VP,Nm:{value:new T.Matrix3()},q:{value:q.q},W:{value:F.W},gA:v4(0,0,0,0),nz:v4(F.ny,F.nz,F.nr,0),red:{value:0},uA:v4(F.ex,F.ey,F.es,F.la),uB:v4(F.by,F.bl,F.bt,F.ba),uC:v4(F.bx,F.byy,F.br,F.ba_),uD:v4(F.mw,F.my,F.lip,F.tee),uE:v4(F.st,F.wr,F.fr,0),uF:v4(F.bag,F.mole,F.scar,0),cE:c3(F.ec),cB:c3(F.bc),cC:c3(F.bco),cM:c3(F.mc),cS:c3(F.stc),eA:v4(0,0,0,0),eB:v4(0,0,0,0),bA:v4(0,0,0,0),mA:v4(F.mw,.02,0,0),mB:v4(0,0,0,0),...LU(),...(sh?shU(sh):{})};
    this.mesh=new T.Mesh(g,new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:vs,fragmentShader:fs,uniforms:this.u,defines:{...(sh?{SHL:1}:{}),...(q.k==='jie'?{JIE:1}:{})}}));this.mesh.frustumCulled=false;this.set()}
  wo=new T.Vector3();
  set(rx=0,ry=0,rz=0,dx=0,dy=0,dz=0,sc=1){const m=this.u.M.value,p=this._p||(this._p=new T.Matrix4());p.makeRotationFromEuler(_e.set(rx,ry,rz)).scale(_s.set(sc,sc,sc));const a=this.pv||(this.pv=new T.Vector3(0,-.85,-.2));_a.makeTranslation(a.x+dx,a.y+dy,a.z+dz);_b.makeTranslation(-a.x,-a.y,-a.z);m.copy(this.M0).multiply(_a).multiply(p).multiply(_b);m.elements[12]+=this.wo.x;m.elements[13]+=this.wo.y;m.elements[14]+=this.wo.z;this.u.Nm.value.getNormalMatrix(m)}
  pt(x,y,z,o){return o.set(x,y,z).applyMatrix4(this.u.M.value)}
}
const _e=new T.Euler(),_s=new T.Vector3(),_a=new T.Matrix4(),_b=new T.Matrix4();

// ---------------- 棉被：花色、鋪棉都在著色器裡算，近看也銳利 ----------------
const qv=`precision highp float;in vec3 p;in vec4 n,c,dd;in vec2 s;in vec3 bN,bL,bD,bM;uniform mat4 M,VP;uniform float q,br,jump,Lw,Ww,time,am;uniform vec4 lump[8];out vec3 P,N,N0;centroid out vec3 C,B0,B1,B2,B3;out vec2 S;
void main(){vec3 v=p*q;float a=s.x*1.5,l=s.y*2.-1.;vec3 m=n.xyz,u=vec3(0.,.12,1.);float D=0.;float Y=a*Lw,X=l*Ww;for(int i=0;i<8;i++){if(lump[i].y<=0.)continue;vec2 e=vec2(X-lump[i].w,Y-lump[i].x*Lw);D+=lump[i].y*exp(-dot(e,e)*lump[i].z);}
 float mid=1.-smoothstep(.55,1.,abs(l)),b=br*exp(-pow((a-.80)*3.6,2.))*mid;float jp=jump*exp(-pow((a-.72)*2.6,2.))*mid;v+=u*am*(b*.034+jp*.075-D*.030*(1.-smoothstep(.8,1.,abs(l))));
 vec4 w=M*vec4(v,1.);P=w.xyz;N=m;N0=m;C=c.rgb;B0=bN;B1=bL;B2=bD;B3=bM;S=vec2(X,Y);gl_Position=VP*w;}`;
const qf=`precision highp float;in vec3 P,N,N0;centroid in vec3 C,B0,B1,B2,B3;in vec2 S;out vec4 o;uniform vec4 lump[8];uniform vec3 c0,c1,c2,c3,cb;uniform float pid,Lw,Ww,qs,bw,hw_,seedq;${COM}
float px;float cv(float d){return clamp(.5-d/px,0.,1.);}
vec2 rt(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
float star(vec2 p,float r){float a=atan(p.x,p.y),k=6.28318/5.;a=mod(a+k*.5,k)-k*.5;vec2 q=length(p)*vec2(abs(sin(a)),cos(a));vec2 A=vec2(0.,r),B=r*.46*vec2(sin(k*.5),cos(k*.5));vec2 d=normalize(B-A),nn=vec2(d.y,-d.x);return -dot(q-A,nn)*sign(nn.y)*sign(dot(-A,nn)*sign(nn.y))*1.;}
float flower(vec2 p,float r,float nP){float a=atan(p.y,p.x);float k=6.28318/nP;float b=mod(a,k)-k*.5;vec2 q=length(p)*vec2(cos(b),sin(b));return length((q-vec2(r*.56,0.))/vec2(1.,.82))-r*.44;}
vec3 pat(vec2 u){int k=int(pid+.5);vec3 a=c0;
 if(k==1){float v=mod(u.y+.02,.235);a=mix(a,c1,cv(abs(v-.1175)-.034));a=mix(a,c2,cv(abs(abs(v-.1175)-.058)-.0055));}
 else if(k==2||k==8||k==4){vec2 g=vec2(.150,.165);vec2 id=floor(u/g);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 w=id+vec2(i,j);float h=h13(vec3(w,seedq)),h2=h13(vec3(w,seedq+5.));if(h>.74)continue;vec2 c=(w+.5+(vec2(h2,h13(vec3(w,seedq+9.)))-.5)*.62)*g;vec2 p=rt(u-c,h*20.);
   if(k==2){float r=.036+.016*h2;a=mix(a,mix(c1,c3,step(.5,h2)),cv(flower(p,r,5.)));a=mix(a,c2,cv(length(p)-r*.24));}
   if(k==4){float r=.038+.018*h2,an=atan(p.x,p.y),z=6.28318/5.;an=abs(mod(an+z*.5,z)-z*.5);vec2 q=length(p)*vec2(sin(an),cos(an));vec2 A=vec2(0.,r),B=r*.45*vec2(sin(z*.5),cos(z*.5));float d=((q.x-A.x)*(B.y-A.y)-(q.y-A.y)*(B.x-A.x))/length(B-A);a=mix(a,mix(c1,c2,step(.62,h2)),cv(-d));}
   if(k==8){float r=.045;if(h2>.42){float d=max(length(p)-r,-(length(p-vec2(r*.55,r*.18))-r*.86));a=mix(a,c1,cv(d));}else{p=u-c;float d=min(min(length(p)-.030,length(p-vec2(.034,-.006))-.022),length(p+vec2(.034,.006))-.022);a=mix(a,c2,cv(d));}}}}
 else if(k==3){vec2 g=u/.128;vec2 f=abs(fract(g)-.5)*.128;float x=cv(f.x-.032),y=cv(f.y-.032);a=mix(mix(c0,c1,.45*(x+y)),c1,x*y);a=mix(a,c0,(1.-x)*(1.-y));}
 else if(k==5){vec2 g=vec2(.168,.168);vec2 id=floor(u/g+vec2(.5,0.)),f=fract(u/g+vec2(.5,0.))-.5;float h=h13(vec3(id,seedq)),h2=h13(vec3(id,seedq+3.));a=h<.27?c0:h<.52?c1:h<.77?c2:c3;vec3 t=mix(a,vec3(1.),.55);vec2 p=f*g;if(h2<.25){vec2 q=mod(p+.021,.042)-.021;a=mix(a,t,cv(length(q)-.0085));}else if(h2<.45)a=mix(a,t,cv(abs(mod(p.x+p.y,.040)-.020)-.0085));else if(h2<.6)a=mix(a,t,cv(flower(p,.050,6.)));else if(h2<.72)a=mix(a,t,max(cv(abs(mod(p.x+.02,.04)-.02)-.004),cv(abs(mod(p.y+.02,.04)-.02)-.004)));}
 else if(k==6){vec2 g=vec2(.10,.10);vec2 w=u/g;w.x+=.5*mod(floor(w.y),2.);vec2 f=(fract(w)-.5)*g;a=mix(a,c1,cv(length(f)-.026));}
 else if(k==7){vec2 f=mod(u+vec2(.0,.03),.30)-.15;a=mix(a,c1,.55*cv(abs(f.x)-.055));a=mix(a,c1,.55*cv(abs(f.y)-.055));a=mix(a,c2,.8*cv(abs(abs(f.x)-.085)-.007));a=mix(a,c2,.8*cv(abs(abs(f.y)-.085)-.007));}
 else if(k==9){float t=Lw-u.y;a=mix(a,c1,cv(abs(t-bw-.075)-.020));a=mix(a,c1,cv(abs(t-bw-.135)-.010));a*=.90+.20*h13(vec3(floor(u*170.),1.));}
 else if(k==10){vec2 g=vec2(.27,.30);vec2 id=floor(u/g+vec2(.5*0.,0.));for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 w=id+vec2(i,j);float h=h13(vec3(w,seedq)),h2=h13(vec3(w,seedq+5.));vec2 c=(w+.5+(vec2(h2,h)-.5)*.35)*g;vec2 p=rt(u-c,h*6.28);for(int l=0;l<3;l++){float an=float(l)*2.1+.6;vec2 e=rt(p,an)-vec2(.100,0.);float d=length(e/vec2(1.,.46))-.046;a=mix(a,c3,cv(d));a=mix(a,c3*.6,cv(abs(e.y)-.003)*cv(length(e/vec2(1.,.46))-.036));}
    float sc=.80+.3*h2;a=mix(a,c1,cv(flower(p,.098*sc,6.)));a=mix(a,mix(c1,c0,.35),cv(flower(rt(p,.5),.068*sc,5.)));a=mix(a,c1*1.06,cv(flower(p,.046*sc,5.)));a=mix(a,c2,cv(length(p)-.017*sc));}}
 else if(k==11){vec2 w=vec2(u.x+u.y,u.x-u.y)/.17;vec2 f=abs(fract(w)-.5);float d=(.5-max(f.x,f.y))*.12;a=mix(a,c1,cv(d-.0032));a=mix(a,c1,cv(length(vec2(.5-f.x,.5-f.y))*.12-.011));}
 return a;}
float puffh(vec2 u){int k=int(qs+.5);if(k==0)return 0.;vec2 w;if(k==1)w=u/.168+vec2(.5,0.);else if(k==2)w=vec2(.5,u.y/.1175);else if(k==3)w=vec2(u.x+u.y,u.x-u.y)/.17;else w=u/.22+vec2(.5,0.);vec2 f=abs(fract(w)-.5)*2.;float a=(k==2?1.:1.-pow(f.x,3.5))*(1.-pow(f.y,3.5));return a;}
void main(){vec3 n=normalize(N),n0=n,alb=C*C;px=max(length(fwidth(S))*.72,1e-5);float t=Lw-S.y;float bd=cv(bw-t);bd=1.-bd;
 // 鋪棉的隆起：用高度差推法線
 float e=.004;float inb=1.-smoothstep(bw-.006,bw+.02,bw+bw-t+.0)*0.;float h0=puffh(S),hx=puffh(S+vec2(e,0.))-puffh(S-vec2(e,0.)),hy=puffh(S+vec2(0.,e))-puffh(S-vec2(0.,e));float k=bd>.5?0.:1.;vec3 T=normalize(cross(vec3(0.,1.,0.),n)),B=cross(n,T);n=normalize(n-(T*hx+B*hy)*.0225/(2.*e)*k*(1.-smoothstep(.004,.02,px)));
 float wv=sin(S.x*900.)*sin(S.y*900.)*(1.-smoothstep(.0006,.002,px));
 vec3 pt=mix(pat(S),cb,bd);pt=min(pt,vec3(.80,.78,.75));pt*=1.+.05*wv;float ao=mix(1.,.62+.38*smoothstep(0.,.55,h0),k*step(.5,qs));ao*=1.-.45*exp(-pow((t-bw)*42.,2.))*(1.-bd);
 vec3 c=lit(pt*0.+alb,B0,B1,B2,B3,n,n0,P,.10,.75);vec3 E=c/max(alb,vec3(.03));c=E*pt*ao;
 for(int i=0;i<8;i++){vec4 q=lump[i];if(q.y<=0.)continue;vec2 d=vec2(S.x-q.w,(S.y-q.x*Lw)*1.25+.012);c*=1.-.52*min(1.,q.y)*exp(-dot(d,d)*q.z*1.7);}
 o=vec4(min(max(c,vec3(0.)),vec3(6.)),1.);}`;
export class Quilt{
  constructor(d,n,q,m){const a=d.a,g=new T.BufferGeometry(),v=a[n+'_p'].length/3;att(g,'p',a[n+'_p'],3,true);att(g,'n',a[n+'_n'],4,true);att(g,'c',a[n+'_c'],4,true);att(g,'s',a[n+'_s'],2,true);att(g,'dd',a[n+'_d'],4,true);for(const s of'NLDM')att(g,'b'+s,a[n+'_'+s]||a[n+'_N']||dummy(v*3),3,true);g.setIndex(new T.BufferAttribute(a[n+'_i'],1));const c3=h=>({value:new T.Vector3(...hx(h||'#ffffff'))});this.m=m;this.wide=m.W;
    this.l=[...Array(8)].map(()=>new T.Vector4());this.u={M:{value:new T.Matrix4()},VP,q:{value:q},br:{value:0},jump:{value:0},lump:{value:this.l},Lw:{value:m.L},Ww:{value:m.W},am:{value:Math.max(.18,Math.min(1,m.L/1.1))},pid:{value:m.p},qs:{value:m.q},bw:{value:m.b},hw_:{value:0},seedq:{value:m.s||1},c0:c3(m.c[0]),c1:c3(m.c[1]),c2:c3(m.c[2]),c3:c3(m.c[3]),cb:c3(m.cb),...LU()};
    const nu=m.nu||61,cx=nu>>1,pp=a[n+'_p'],nr=pp.length/3/nu,at=(r,k,c=cx)=>pp[(r*nu+c)*3+k]*q/32767,ss=a[n+'_s'];this.g={nu,nr,at,ss,x:at(nr>>1,0),h:at(nr>>1,0,nu-1)-at(nr>>1,0,0),y0:at(0,1),y1:at(nr-1,1),L:m.L,W:m.W};
    this.mesh=new T.Mesh(g,new T.RawShaderMaterial({glslVersion:T.GLSL3,vertexShader:qv,fragmentShader:qf,uniforms:this.u,side:T.DoubleSide}));this.mesh.frustumCulled=false;this.n=0}
  clear(){this.n=0;for(const v of this.l)v.set(0,0,0,0)}
  dent(x,y,a=1,k=240){const g=this.g,v=(y-g.y0)/(g.y1-g.y0),u=(x-g.x)/g.h+.5;if(this.n>7||v<0||v>1||u<0||u>1)return;const c=Math.round(u*(g.nu-1)),r=v*(g.nr-1),r0=Math.min(g.nr-2,r|0),f=r-r0,i=(r0*g.nu+c)*2,j=i+g.nu*2,s=(g.ss[i]*(1-f)+g.ss[j]*f)/65535*1.5,l=(g.ss[i+1]*(1-f)+g.ss[j+1]*f)/65535*2-1;this.l[this.n++].set(s,a,k,l*g.W)}
  lumps(){}
}
