import {night,backdrop} from './dream.js';
// 背景溶解、鼻涕泡泡、字與粒子
import {T,R,scene,over,cam,M2,P0,PA,V} from './gl.js';
import {tCRT,signal} from './telecast.js';
import {L,updateVP} from './people.js';import {pull} from './net.js';
const TL=new T.TextureLoader();
export async function tex(url,near){const b=await pull(url),i=await createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'}),t=new T.Texture(i);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=near?T.NearestFilter:T.LinearFilter;t.colorSpace=T.NoColorSpace;t.needsUpdate=true;t.onUpdate=()=>{i.close&&i.close();t.onUpdate=null};return t}
const black=(()=>{const t=new T.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t})();
const NO=`float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
export class BG{
  constructor(){const u=this.u={...night,cabin:{value:new T.Vector2()},tN:{value:black},tL:{value:black},tM:{value:black},tF:{value:black},t0:{value:black},t1:{value:black},tI:{value:black},k:{value:new T.Vector4()},kd:{value:new T.Vector2()},w:{value:new T.Vector4(1,0,0,0)},wD:{value:1},mask:{value:0},beat:{value:0},bob:{value:0},herd:{value:0},time:L.time,M2:{value:M2},iv:{value:new T.Matrix4()},ce:{value:new T.Vector3()},pa:{value:PA},spot:L.spot,spotC:L.spotC,glow:L.glow,glowC:L.glowC,amb:L.amb,pn:L.pn,strobe:{value:new T.Vector4()},win:{value:0},ride:{value:new T.Vector4()},tv:{value:0},tCRT,signal,eg:{value:new T.Vector3(1.6,.95,.4)},egk:{value:1},fl:{value:0},pan:{value:0},beam:{value:new T.Vector4()},beamC:{value:new T.Vector3(1,1,1)},E:{value:0}};
    const m=new T.RawShaderMaterial({glslVersion:T.GLSL3,depthWrite:false,depthTest:false,uniforms:u,vertexShader:`precision highp float;in vec3 position;out vec2 q;uniform mat4 M2;uniform float pa,E;void main(){q=vec2(position.x*pa,mix(-1.,1.+E,position.y*.5+.5));gl_Position=M2*vec4(q,0.,1.);}`,
    fragmentShader:`precision highp float;in vec2 q;out vec4 o;uniform sampler2D tN,tL,tM,tF,t0,t1,tI,tCRT;uniform vec2 cabin,signal;uniform vec4 k,w,spot,spotC,strobe,pn,ride;uniform float win,tv;uniform vec2 kd;uniform float wD,mask,beat,bob,herd,time,pa,fl,pan;uniform vec4 beam;uniform vec3 beamC;uniform mat4 iv;uniform vec3 ce,amb,eg;uniform float egk,E;uniform vec4 glow[5];uniform vec3 glowC[5];${NO}
    uniform mat4 M2;
    ${backdrop}
    vec3 outside(vec2 q){ // 車窗外：遠山、田、路燈、月亮；隧道裡一格一格的燈
      float x=ride.x;if(ride.y>1.5){vec3 c=vec3(.03,.04,.13)+vec3(.10,.05,.12)*smoothstep(1.,.7,q.y);for(int i=0;i<4;i++){float fi=float(i),pd=1.7+fi*.45,tt=time/pd+fi*.37,id=floor(tt),f=fract(tt);vec2 ce2=vec2(.14+h21(vec2(id,fi))*.42,.80+h21(vec2(fi,id+3.))*.17);vec2 d=q-ce2;float r=length(d),R=.12*(1.-pow(1.-f,3.));float an=atan(d.y,d.x);float sp=.5+.5*cos(an*14.+fi);float g=exp(-pow((r-R)*70.,2.))*pow(sp,5.)*2.6+exp(-r*r*900.)*(1.-smoothstep(0.,.25,f))*3.;vec3 cl=.6+.5*cos(6.283*(h21(vec2(id,fi+9.))+vec3(0.,.33,.67)));c+=cl*g*pow(1.-f,1.6);}return c*1.5;}if(ride.y>.5){float l=fract(q.x*.55+x*.9);float g=exp(-pow((l-.5)*13.,2.))*smoothstep(.10,.2,q.y)*smoothstep(.36,.26,q.y);return vec3(1.7,.85,.28)*g*2.2+vec3(.03,.03,.04)*(.5+.5*sin(q.x*40.+x*90.));}
      float ho=.225+ride.w;vec3 c=mix(vec3(.10,.13,.34),vec3(.02,.03,.12),smoothstep(ho,ho+.22,q.y));vec2 mo=q-vec2(ride.z,.335+ride.w);float d=length(mo);c+=vec3(1.3,1.1,.75)*smoothstep(.034,.030,d)+vec3(.35,.32,.4)*exp(-d*16.);
      float st=step(.9975,h21(floor(q*vec2(190.,190.))));c+=st*.5*step(ho+.03,q.y);
      float h1=ho+.045*n2(vec2(q.x*3.+x*.25,1.))+.03*n2(vec2(q.x*8.+x*.25,3.));if(q.y<h1)c=vec3(.045,.06,.16);
      float h2=ho-.035+.05*n2(vec2(q.x*4.+x*.9,7.));if(q.y<h2){c=vec3(.018,.028,.07);vec2 g=vec2(q.x*16.+x*3.6,q.y*30.);vec2 i=floor(g);float r=h21(i);vec2 f=fract(g)-.5;c+=step(.80,r)*vec3(1.6,1.05,.45)*(h21(i+3.)>.5?1.:.55)*smoothstep(.22,.08,length(f*vec2(1.,1.)));}
      float px=fract(q.x*.35+x*1.35);c*=1.-.92*smoothstep(.012,.008,abs(px-.5));float lp=length(vec2((px-.5)/.35*1.,q.y-.30-ride.w));c+=vec3(1.7,1.2,.6)*smoothstep(.022,.006,lp);return c;}
    vec3 television(vec2 u){
      // 依客廳遮罩的像素位置，校正略為傾斜的電視邊框。
      vec2 p=u*vec2(644.,1352.)-vec2(137.,458.);
      p.y/=67.;p.x=(p.x-4.*p.y)/(102.-2.*p.y);
      vec2 d=p-.5;
      vec3 rgb;
      if(signal.x>.5){
        vec3 ink=texture(tCRT,p).rgb;
        rgb=1.65*ink*ink;
      }else{
        // 待播時只有微光，隨拍子起伏。連鼾時燈條稍微升高。
        vec2 cells=vec2(p.x,1.-p.y)*vec2(13.,9.);
        float j=floor(cells.x),f=abs(j-6.)/6.;
        float level=2.+(1.-f)*(1.+signal.y*3.+1.4*cos(beat*3.14159-j*.7));
        float on=step(floor(cells.y),level)*step(1.,floor(cells.y));
        vec2 bars=step(vec2(.15),fract(cells))*step(fract(cells),vec2(.85));
        rgb=vec3(.008,.025,.063)+bars.x*bars.y*mix(vec3(.006,.014,.018),vec3(.025,.19,.23),on);
      }
      float scan=.955+.045*sin(p.y*131.+time*2.);
      return rgb*scan*(1.-.46*dot(d,d));
    }
    vec3 s(sampler2D t,vec2 u,float k){vec3 c=texture(t,u).rgb;return c*c*k;}
    void main(){vec2 u=vec2(q.x/pa*.5+.5,(1.+E-q.y)/(2.+E));vec3 c=vec3(0),d=vec3(0);float m=0.;
     if(mask<.999){
       // 山屋窗框跟著打呼震動。邊緣在木牆上收斂，鏡頭和音符不震。
       vec2 wall=u;
       if(dot(cabin,cabin)>0.){
         vec2 edge=1.-smoothstep(vec2(.244,.204),vec2(.29,.24),abs(q-vec2(-.141,.761)));
         wall+=edge.x*edge.y*cabin;
       }
       c=s(tN,wall,k.x)*w.x+s(tL,wall,k.y)*w.y+s(tM,wall,k.z)*w.z;
     }
     if(mask>.001){float n=n2(q*3.+time*.10)*.6+n2(q*9.-time*.16)*.4;float g=length((q-vec2(0.,.62))*vec2(1.05,.80));float e=mask*1.95-g*1.02-n*.24;m=smoothstep(0.,.055,e);
      float a=beat*3.14159;vec2 of=vec2(sin(a+q.x*5.+q.y*3.)*.004,abs(sin(a+floor(q.x*4.)*.0+q.x*2.6+q.y*4.))*.0125)*bob;of*=1.+dAct.y*dFrame.w*(.35+.10*dAct.x);
      of.y+=dAct.y*dFrame.w*(.008+dAct.x*.002)*sin(beat*1.57+q.x*7.-q.y*4.);
      vec2 v=u+of*vec2(.5/pa,1./(2.+E));
      vec3 b0=s(t0,u,kd.x);vec4 h=texture(t1,v);float id=texture(tI,v).r;float r=smoothstep(id*.97,id*.97+.05,herd+.0001)*step(.004,id);float up=1.-smoothstep(0.,.07,herd-id);
      d=mix(b0,h.rgb*h.rgb*kd.y*(1.+up*.8),h.a*r*(1.-smoothstep(.08,.40,dAct.y)))*wD;d=theatre(d,(M2*vec4(q,0.,1.)).xy,h.a*r);c=mix(c,d,m);float ed=exp(-pow((e-.02)*30.,2.))+.22*exp(-pow((e-.02)*9.,2.));vec2 g2=q*64.;vec2 ic=floor(g2);float rn=h21(ic);vec2 fp=fract(g2)-.5-(vec2(h21(ic+7.),h21(ic+13.))-.5)*.7;float tw=pow(max(0.,sin(time*(2.+rn*4.)+rn*40.)),3.);float sp=smoothstep(.16,.0,length(fp))*step(.62,rn)*tw;float cr=smoothstep(.5,.0,abs(fp.x)*9.+abs(fp.y)*1.4)+smoothstep(.5,.0,abs(fp.y)*9.+abs(fp.x)*1.4);sp+=cr*step(.9,rn)*tw*.7;c+=eg*(ed*.55*egk+sp*(1.6*exp(-pow((e-.04)*6.,2.))*egk+.35*m*(1.-smoothstep(.0,.5,e))))*step(mask,.985);}
     vec3 r=normalize((iv*vec4(q,1.,1.)).xyz);float dn=dot(r,pn.xyz);float tt=(pn.w-dot(ce,pn.xyz))/(abs(dn)<.02?-.02:dn);vec3 p=ce+r*tt;vec3 y=amb;
     if(spotC.w>0.){vec3 dd=p-spot.xyz;dd-=pn.xyz*dot(dd,pn.xyz);float l=length(dd);y+=spotC.rgb*spotC.w*smoothstep(spot.w,spot.w*.72,l)*(.75+.25*smoothstep(spot.w*.5,spot.w*.9,l));}
     for(int i=0;i<5;i++){if(glow[i].w<=0.)continue;vec3 z=glow[i].xyz-p;y+=glowC[i]*glow[i].w*.8/(1.+dot(z,z)*30.);}
     c+=s(tF,u,k.w)*(y+strobe.rgb*strobe.w)+fl;
     if(beam.w>.001){vec2 z=q-beam.xy;float r=length(z),a=atan(z.x,-z.y);float st=.52+.30*n2(vec2(a*7.+beam.z,time*.55))+.34*n2(vec2(a*31.-beam.z*2.,time*1.9));float e=smoothstep(1.45,.75,abs(a+.05))*exp(-r*.95)*smoothstep(.0,.05,r);float du=n2(q*vec2(26.,26.)+vec2(time*.35,-time*.22));e*=.86+.34*smoothstep(.72,.95,du);c+=beamC*(beam.w*(e*st+.9*exp(-r*r*420.)))*(1.-m*.55);}
     if(win>.001||tv>.001){vec2 im=texture(tI,u).gb;im*=1.-m;if(win>.001&&im.x>.01)c+=im.x*win*outside(q);if(tv>.001&&im.y>.01)c=mix(c,television(u),im.y*tv);}o=vec4(c,1.);}`});
    const p=new T.Mesh(new T.PlaneGeometry(2,2),m);p.frustumCulled=false;this.s=new T.Scene();this.s.add(p);this.own=[]}
  async load(base,pl,E=0){const u=this.u;u.E.value=E;for(const t of this.own)t.dispose();this.own=[];const g={N:'tN',L:'tL',M:'tM',F:'tF',D0:'t0',D1:'t1'},J=[];for(const k in g)u[g[k]].value=black;u.tI.value=black;
    for(const k in pl)if(g[k])J.push(tex(`${base}_${k}.webp`).then(t=>{u[g[k]].value=t;this.own.push(t)}));if(pl.I)J.push(tex(base+'_I.png',1).then(t=>{u.tI.value=t;this.own.push(t)}));await Promise.all(J);const q=k=>pl[k]?pl[k][0]:0;u.k.value.set(q('N'),q('L'),q('M'),q('F'));u.kd.value.set(q('D0'),q('D1')||q('D0'))}
  cam(){const e=cam.matrixWorld.elements,h=1/P0.elements[5];this.u.iv.value.set(e[0]*h,e[4]*h,-e[8],0,e[1]*h,e[5]*h,-e[9],0,e[2]*h,e[6]*h,-e[10],0,0,0,0,1);this.u.ce.value.copy(cam.position)}
}
// ---- 鼻涕泡泡 ----
const bg=new T.SphereGeometry(1,40,30);
export class Bubble{
  constructor(){this.u={VP:{value:null},A:{value:new T.Vector3()},d:{value:new T.Vector3(0,0,1)},r:{value:0},time:L.time,eye:L.eye,tint:{value:new T.Vector3(.4,.8,1.4)},li:{value:1},wob:{value:0},seed:{value:Math.random()*9},gap:{value:.012},al:{value:1}};
    this.mesh=new T.Mesh(bg,new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:this.u,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,
      vertexShader:`precision highp float;in vec3 position;uniform mat4 VP;uniform vec3 A,d;uniform float r,time,wob,seed,gap;out vec3 N,P,O;void main(){vec3 v=normalize(position);float w=sin(dot(v,vec3(4.,3.,5.))+time*5.+seed)*.022+sin(dot(v,vec3(-3.,6.,2.))-time*7.+seed)*.016;float R=r*(1.+w*(1.+wob*6.));vec3 c=A+d*(r+gap);float k=dot(v,-d);float s=smoothstep(.72,1.,k);vec3 lat=v+d*k;vec3 p=c+v*R;p=mix(p,A+lat*r*.25,s*s*.98);p.z-=r*.05*wob;N=normalize(mix(v,lat*2.-d*.2,s*.6));P=p;O=v;gl_Position=VP*vec4(p,1.);}`,
      fragmentShader:`precision highp float;in vec3 N,P,O;out vec4 o;uniform vec3 eye,tint;uniform float time,li,seed,al;void main(){vec3 n=normalize(N),v=normalize(eye-P);float f=1.-abs(dot(n,v)),f2=f*f,f4=f2*f2;float th=.9+.5*O.z+.35*sin(O.x*5.+time*1.3+seed)+.3*sin(O.y*7.-time)+f*1.8;vec3 ir=.5+.5*cos(6.2831*(th*vec3(1.,1.18,1.42)+vec3(0.,.33,.62)));
       vec3 rf=reflect(-v,n);float w1=smoothstep(.93,.965,dot(rf,normalize(vec3(-.45,.25,.86)))),w2=smoothstep(.985,.993,dot(rf,normalize(vec3(.62,-.1,.78)))),w3=smoothstep(.72,.9,dot(rf,normalize(vec3(.3,-.75,.2))))*.18;
       vec3 c=(ir*(.10+.95*f2)+tint*(.10+.55*f4+.18*f))*li+vec3(1.,.98,.94)*(w1*1.5+w2*1.9+w3)*(.35+.65*li);float a=clamp(.10+.42*f2+w1*.7+w2*.8,0.,.92);o=vec4(c*al,a*al);}`}));this.mesh.frustumCulled=false;this.mesh.visible=false;this.mesh.renderOrder=5}
}
// ---- 小道具（Blender 匯出）----
export class Prop{
  constructor(d,n){const a=d.a,g=new T.BufferGeometry();g.setAttribute('p',new T.BufferAttribute(a[n+'_p'],3,true));g.setAttribute('n',new T.BufferAttribute(a[n+'_n'],4,true));g.setAttribute('c',new T.BufferAttribute(a[n+'_c'],4,true));g.setIndex(new T.BufferAttribute(a[n+'_i'],1));
    this.u={VP:{value:null},M:{value:new T.Matrix4()},Nm:{value:new T.Matrix3()},q:{value:d.m.q[n]},eye:L.eye,sky:Prop.sky,key:Prop.key,kd:Prop.kd,em:{value:0},al:{value:1}};
    this.mesh=new T.Mesh(g,new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:this.u,vertexShader:`precision highp float;in vec3 p;in vec4 n,c;uniform mat4 VP,M;uniform mat3 Nm;uniform float q;out vec3 N,P,C;void main(){vec4 w=M*vec4(p*q,1.);P=w.xyz;N=Nm*n.xyz;C=c.rgb*c.rgb;gl_Position=VP*w;}`,
      fragmentShader:`precision highp float;in vec3 N,P,C;out vec4 o;uniform vec3 eye,sky,key,kd;uniform float em;void main(){vec3 n=normalize(N),v=normalize(eye-P);float d=max(0.,dot(n,kd)*.8+.2);vec3 c=C*(mix(sky,vec3(dot(sky,vec3(.3,.5,.2))),.55)*(.55+.45*n.z)+mix(key,vec3(dot(key,vec3(.3,.5,.2)))*vec3(1.15,1.,.8),.6)*d+em);c+=pow(max(0.,dot(n,normalize(v+kd))),40.)*.25*(key+em);c+=C*sky*pow(1.-max(0.,dot(n,v)),3.)*.7;o=vec4(c,1.);}`}));this.mesh.frustumCulled=false;this.mesh.visible=false}
  set(m){this.u.M.value.copy(m);this.u.Nm.value.getNormalMatrix(m)}
}
Prop.sky={value:new T.Vector3(.1,.13,.25)};Prop.key={value:new T.Vector3(.5,.6,.9)};Prop.kd={value:new T.Vector3(-.3,.5,.8).normalize()};
// ---- 圖集：鼾字、星星、水滴、Z、音符、羽毛 ----
export const AT={cv:document.createElement('canvas'),m:{},x:4,y:4,h:0,t:null};AT.cv.width=2048;AT.cv.height=4096;const A2=document.createElement('canvas'); // 先畫在大張上，再照實際高度裁成貼圖
const ax=AT.cv.getContext('2d');
export function atReset(){ax.clearRect(0,0,2048,4096);AT.m={};AT.x=AT.y=4;AT.h=0;base()}
export function slot(k,w,h,fn){w=Math.ceil(w);h=Math.ceil(h);if(AT.x+w+4>2048){AT.x=4;AT.y+=AT.h+4;AT.h=0}ax.save();ax.translate(AT.x+w/2,AT.y+h/2);fn(ax,w,h);ax.restore();AT.m[k]=[AT.x/2048,AT.y,(AT.x+w)/2048,AT.y+h,w/h];AT.x+=w+4;AT.h=Math.max(AT.h,h)}
export function word(k,t,{font='DelaGothicOne',px=96,c='#fff',c2=null,ol='#1a1024',ow=.2,sh='rgba(0,0,0,.35)',arc=0,rise=0,grow=0,bold=''}={}){ // 每個字大小、角度都不同的漫畫鼾字
  const ch=[...t];ax.font=`${bold} ${px}px ${font}`;let W=0;const ws=ch.map((q,i)=>{const s=1+grow*(i-(ch.length-1)/2);const w=ax.measureText(q).width*s*.92;W+=w;return[w,s]});const pad=px*.45,H=px*1.5+Math.abs(rise)*ch.length*px+pad;
  slot(k,W+pad*2,H,(x,w)=>{x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';const dr=(f)=>{let p=-W/2;ch.forEach((q,i)=>{const[a,s]=ws[i];x.save();x.translate(p+a/2,-(i-(ch.length-1)/2)*rise*px+((i%2)?1:-1)*px*.03);x.rotate(((i*37)%7-3)*.035+arc*(i-(ch.length-1)/2));x.scale(s,s);f(q);x.restore();p+=a})};
    x.font=`${bold} ${px}px ${font}`;x.strokeStyle=sh;x.lineWidth=px*ow*1.1;x.save();x.translate(px*.05,px*.09);dr(q=>x.strokeText(q,0,0));x.restore();x.strokeStyle=ol;x.lineWidth=px*ow;dr(q=>x.strokeText(q,0,0));if(c2){const g=x.createLinearGradient(0,-px*.5,0,px*.5);g.addColorStop(0,c);g.addColorStop(1,c2);x.fillStyle=g}else x.fillStyle=c;dr(q=>x.fillText(q,0,0));x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.28)';dr(q=>{x.save();x.beginPath();x.rect(-px,-px,px*2,px*.72);x.clip();x.fillText(q,-px*.025,-px*.035);x.restore()});x.globalCompositeOperation='source-over'})}
export function nums(){ // 診所：號碼牌、叫號燈、敲膝蓋的小槌子
  for(let i=0;i<4;i++){const q=String(45+i);slot('no'+i,132,104,x=>{x.lineJoin='round';x.fillStyle='#241531';x.beginPath();x.roundRect(-62,-47,124,94,14);x.fill();x.fillStyle='#fffaf0';x.beginPath();x.roundRect(-55,-40,110,80,9);x.fill();x.fillStyle=['#b79be6','#4fb0d8','#ff9a7a','#ffc93c'][i];x.fillRect(-55,-40,110,17);x.fillStyle='#fff';for(const u of[-36,36]){x.beginPath();x.arc(u,-32,4.5,0,7);x.fill()}x.font='58px DelaGothicOne';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#2a2440';x.fillText(q,0,11)});
    slot('led'+i,250,150,x=>{x.font='118px DelaGothicOne';x.textAlign='center';x.textBaseline='middle';x.filter='blur(9px)';x.fillStyle='rgba(255,60,40,.85)';x.fillText(q,0,6);x.filter='none';x.fillStyle='#ff6a4a';x.fillText(q,0,6);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(20,4,4,.42)';for(let y=-75;y<75;y+=7)x.fillRect(-125,y,250,2.2);x.globalCompositeOperation='source-over'})}
  slot('n88',102,140,x=>{x.textAlign='center';x.textBaseline='middle';x.fillStyle='#4a5a66';x.font='15px Huninn';x.fillText('安眠診所',0,-50);x.fillStyle='#d6402f';x.font='38px DelaGothicOne';x.fillText('088',0,-6);x.fillStyle='#8a94a0';for(const y of[30,40,50])x.fillRect(-34,y,y===50?40:68,3)});
  slot('ham',150,190,x=>{x.lineJoin='round';x.lineCap='round';x.strokeStyle='#241531';x.lineWidth=22;x.beginPath();x.moveTo(0,-46);x.lineTo(0,82);x.stroke();x.strokeStyle='#cfd6e2';x.lineWidth=11;x.stroke();x.beginPath();x.moveTo(-52,-84);x.lineTo(56,-62);x.lineTo(56,-34);x.lineTo(-52,-12);x.closePath();x.strokeStyle='#241531';x.lineWidth=13;x.stroke();x.fillStyle='#ff7a4a';x.fill();x.fillStyle='rgba(255,255,255,.4)';x.beginPath();x.moveTo(-44,-72);x.lineTo(48,-54);x.lineTo(48,-48);x.lineTo(-44,-60);x.fill()})}
let flk=null;export const loadFlock=async()=>{if(!flk)flk=await createImageBitmap(await pull('a/flock.webp'))};
function base(){if(flk)for(let i=0;i<5;i++)slot('sh'+i,176,176,x=>x.drawImage(flk,i*flk.width/5,0,flk.width/5,flk.height,-88,-88,176,176));
  [['#fff8e4','#7cc4f5'],['#ffc04a','#fff0b8'],['#ff86bb','#ffe3ef'],['#93dd5e','#efffd6'],['#4f97ff','#eaf4ff'],['#ff8a3c','#fff0dc'],['#a78bf0','#f1ebff']].forEach((q,i)=>slot('pa'+i,180,150,x=>{ // 手帕降落傘
    const W=76,T=-64,B=-6,bow=u=>{const a=u*Math.PI/2;return[Math.sin(a)*W,B-Math.cos(a)*(B-T)]};x.lineJoin='round';x.lineCap='round';
    x.strokeStyle='#241531';x.lineWidth=4;for(const u of[-1,-.6,-.2,.2,.6,1]){x.beginPath();x.moveTo(u*W,B-2);x.quadraticCurveTo(u*W*.55,34,0,68);x.stroke()}
    const shape=()=>{x.beginPath();x.moveTo(-W,B);for(let k=0;k<=24;k++){const p=bow(-1+k/12);x.lineTo(p[0],p[1])}for(let k=0;k<5;k++){const a=W-k*W*.4,b=a-W*.4;x.quadraticCurveTo((a+b)/2,B-15,b,B)}x.closePath()};
    shape();x.strokeStyle='#241531';x.lineWidth=13;x.stroke();x.save();shape();x.clip();for(let k=0;k<5;k++){const a=-W+k*W*.4,b=a+W*.4;x.fillStyle=q[k%2?1:0];x.beginPath();x.moveTo(0,T-4);x.quadraticCurveTo(a*1.06,T*.62,a,B+4);x.lineTo(b,B+4);x.quadraticCurveTo(b*1.06,T*.62,0,T-4);x.fill()}
    x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-26,-46,26,9,-.45,0,7);x.fill();x.fillStyle='rgba(60,20,60,.16)';x.fillRect(-W,B-17,W*2,20);x.restore()}));
  slot('bow',96,72,x=>{x.lineJoin='round';for(const s of[-1,1]){x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*22,-30,s*40,-20);x.quadraticCurveTo(s*34,0,s*40,20);x.quadraticCurveTo(s*22,30,0,0);x.closePath();x.strokeStyle='#241531';x.lineWidth=9;x.stroke();x.fillStyle='#ffb43a';x.fill()}x.beginPath();x.arc(0,0,11,0,7);x.strokeStyle='#241531';x.lineWidth=9;x.stroke();x.fillStyle='#ffe08a';x.fill()});
  // 連點小牌和換人虛線只進一次圖集，不在每一格重畫文字。
  for(let i=2;i<=8;i++)slot('repeat'+i,108,64,x=>{
    x.beginPath();x.roundRect(-49,-27,98,54,25);
    x.fillStyle='#241a3e';x.fill();x.strokeStyle='#94f2df';x.lineWidth=5;x.stroke();
    x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff8d1';
    x.font='bold 42px sans-serif';x.fillText('×'+i,0,2)
  });
  slot('route',256,48,x=>{
    x.lineCap='round';x.lineJoin='round';
    for(const [color,width] of [['#221639',13],['#87eed7',6]]){
      x.strokeStyle=color;x.lineWidth=width;x.setLineDash([12,16]);
      x.beginPath();x.moveTo(-118,8);x.quadraticCurveTo(-8,-20,97,3);x.stroke();
      x.setLineDash([]);x.beginPath();x.moveTo(97,-14);x.lineTo(117,7);x.lineTo(90,16);x.stroke()
    }
  });
  slot('star',96,96,x=>{x.fillStyle='#fff';x.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?9:44;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill()});
  slot('dot',64,64,x=>{const g=x.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-32,-32,64,64)});
  slot('drop',48,64,x=>{x.fillStyle='rgba(205,238,255,.85)';x.beginPath();x.moveTo(0,-28);x.bezierCurveTo(6,-8,18,2,18,12);x.arc(0,12,18,0,Math.PI);x.bezierCurveTo(-18,2,-6,-8,0,-28);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(-6,10,4,8,.3,0,7);x.fill()});
  slot('ring',160,160,x=>{x.strokeStyle='rgba(24,10,34,.55)';x.lineWidth=13;x.beginPath();x.arc(0,0,70,0,7);x.stroke();x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(0,0,70,0,7);x.stroke()});
  slot('dash',192,192,x=>{x.lineCap='round';x.strokeStyle='rgba(24,10,34,.6)';x.lineWidth=14;for(let i=0;i<16;i++){x.beginPath();x.arc(0,0,86,i*Math.PI/8,i*Math.PI/8+.2);x.stroke()}x.strokeStyle='#fff';x.lineWidth=7;for(let i=0;i<16;i++){x.beginPath();x.arc(0,0,86,i*Math.PI/8,i*Math.PI/8+.2);x.stroke()}});
  slot('half',192,192,x=>{x.lineCap='butt';x.strokeStyle='rgba(24,10,34,.65)';x.lineWidth=20;x.beginPath();x.arc(0,0,82,-1.42,1.42);x.stroke();x.strokeStyle='#fff';x.lineWidth=12;x.beginPath();x.arc(0,0,82,-1.40,1.40);x.stroke()});
  slot('seam',28,520,x=>{x.lineCap='round';for(let i=0;i<13;i++){const y=-250+i*40;x.strokeStyle='rgba(20,8,24,.55)';x.lineWidth=13;x.beginPath();x.moveTo(1,y+3);x.lineTo(1,y+23);x.stroke();x.strokeStyle='#f6e6c4';x.lineWidth=8;x.beginPath();x.moveTo(0,y);x.lineTo(0,y+20);x.stroke();x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2.5;x.beginPath();x.moveTo(-2,y);x.lineTo(-2,y+18);x.stroke()}});
  slot('burst',192,192,x=>{x.strokeStyle='#fff';x.lineCap='round';for(let i=0;i<12;i++){const a=i*Math.PI/6+.1,r=i%2?88:76;x.lineWidth=i%2?9:6;x.beginPath();x.moveTo(Math.cos(a)*50,Math.sin(a)*50);x.lineTo(Math.cos(a)*r,Math.sin(a)*r);x.stroke()}});
  slot('feather',56,120,x=>{x.fillStyle='#fdf8ee';x.beginPath();x.moveTo(0,56);x.bezierCurveTo(-30,20,-24,-30,4,-56);x.bezierCurveTo(26,-26,24,22,0,56);x.fill();x.strokeStyle='#cdbfa8';x.lineWidth=2.5;x.beginPath();x.moveTo(0,58);x.quadraticCurveTo(4,0,3,-46);x.stroke();for(let i=0;i<5;i++){x.beginPath();x.moveTo(2,30-i*18);x.lineTo(i%2?18:-17,18-i*18);x.stroke()}});
  for(const[k,g]of[['n1','♪'],['n2','♫'],['n3','♩']])slot(k,90,110,x=>{x.font='84px serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.strokeStyle='#241531';x.lineWidth=12;x.strokeText(g,0,4);x.fillStyle='#ffe3a0';x.fillText(g,0,4)});
  slot('beam',128,256,x=>{const g=x.createLinearGradient(0,128,0,-128);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,.18)');x.fillStyle=g;x.filter='blur(5px)';x.beginPath();x.moveTo(-5,122);x.lineTo(5,122);x.lineTo(54,-118);x.lineTo(-54,-118);x.fill();x.filter='none'});
  slot('torch',128,256,x=>{const g=x.createLinearGradient(0,128,0,-128);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,.12)');x.fillStyle=g;x.filter='blur(6px)';x.beginPath();x.moveTo(-13,118);x.lineTo(13,118);x.lineTo(54,-112);x.lineTo(-54,-112);x.fill();x.filter='none'});
  slot('puff',128,128,x=>{for(const[a,b,r]of[[0,0,34],[-24,8,24],[24,6,25],[-8,-20,24],[14,20,22]]){const g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,'rgba(255,255,255,.8)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128)}});
  slot('page',120,140,x=>{x.lineJoin='round';x.beginPath();x.moveTo(-46,-62);x.lineTo(30,-62);x.lineTo(48,-44);x.lineTo(48,62);x.lineTo(-46,62);x.closePath();x.strokeStyle='#241531';x.lineWidth=10;x.stroke();x.fillStyle='#fffaf0';x.fill();x.beginPath();x.moveTo(0,-42);x.lineTo(32,-6);x.lineTo(14,-6);x.lineTo(14,42);x.lineTo(-14,42);x.lineTo(-14,-6);x.lineTo(-32,-6);x.closePath();x.fillStyle='#8b5cf0';x.fill()});
  slot('leaf',84,104,x=>{x.lineJoin='round';x.beginPath();x.moveTo(-32,-44);x.quadraticCurveTo(0,-52,32,-42);x.lineTo(30,42);x.quadraticCurveTo(0,36,-34,46);x.closePath();x.strokeStyle='rgba(36,21,49,.8)';x.lineWidth=5;x.stroke();x.fillStyle='#fffaf0';x.fill();x.fillStyle='#b9b2c6';for(let i=0;i<6;i++)x.fillRect(-22,-32+i*12,i%3===2?26:42,3.5)});
  // 樂團退場：打瞌睡的樂器
  const OL='#241531',eye=(x,a,b,w,r=5)=>{x.strokeStyle=OL;x.lineWidth=3.4;x.lineCap='round';for(const s of[-1,1]){x.beginPath();x.arc(a+s*w,b-2,r,.25,Math.PI-.25);x.stroke()}x.fillStyle='#ff9a8a';for(const s of[-1,1]){x.beginPath();x.ellipse(a+s*(w+6),b+7,4.4,2.8,0,0,7);x.fill()}x.fillStyle='#7a2430';x.beginPath();x.ellipse(a,b+8,3.6,4.6,0,0,7);x.fill()},
    ol=(x,p,c,w=6)=>{x.lineJoin='round';x.lineCap='round';x.strokeStyle=OL;x.lineWidth=w*2;x.stroke(p);x.fillStyle=c;x.fill(p)},ln=(x,P,c,w,o=5)=>{const d=()=>{x.beginPath();P.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q))};x.lineCap='round';x.lineJoin='round';d();x.strokeStyle=OL;x.lineWidth=w+o*2;x.stroke();d();x.strokeStyle=c;x.lineWidth=w;x.stroke()},
    fid=(x,c,c2,k)=>{ln(x,[[0,-20],[0,-66*k]],'#3a2a34',9);ln(x,[[-9,-62*k],[9,-62*k]],'#5a4048',4,3.4);const p=new Path2D();p.moveTo(0,-34);p.bezierCurveTo(30,-36,32,-8,19,0);p.bezierCurveTo(17,6,18,8,22,12);p.bezierCurveTo(44,24,38,62,0,62);p.bezierCurveTo(-38,62,-44,24,-22,12);p.bezierCurveTo(-18,8,-17,6,-19,0);p.bezierCurveTo(-32,-8,-30,-36,0,-34);ol(x,p,c);x.save();x.clip(p);x.fillStyle=c2;x.beginPath();x.ellipse(-20,-8,16,46,.35,0,7);x.fill();x.restore();x.strokeStyle='rgba(36,21,49,.55)';x.lineWidth=1.6;for(const s of[-3,0,3]){x.beginPath();x.moveTo(s,-58*k);x.lineTo(s,20);x.stroke()}eye(x,0,34,13)};
  slot('ins_V',184,176,x=>{x.translate(4,4);x.rotate(.10);fid(x,'#d9793a','rgba(255,214,150,.45)',1);x.save();x.rotate(-.62);ln(x,[[-2,-62],[44,56]],'#8a5a34',4,4);x.strokeStyle='#fff6e2';x.lineWidth=2.4;x.beginPath();x.moveTo(3,-60);x.lineTo(50,50);x.stroke();x.restore()});
  slot('ins_L',150,190,x=>{x.translate(0,2);ln(x,[[0,60],[0,84]],'#c9ced8',4,4);x.scale(1.12,1.12);fid(x,'#a8512a','rgba(255,190,130,.38)',1.05)});
  slot('ins_R',190,130,x=>{x.rotate(-.10);const B=new Path2D();B.moveTo(30,-10);B.bezierCurveTo(52,-12,64,-24,74,-44);B.quadraticCurveTo(86,0,74,44);B.bezierCurveTo(64,24,52,12,30,10);B.closePath();ln(x,[[-76,0],[36,0]],'#ffc83a',10);ln(x,[[-34,2],[-44,14],[-40,34],[-20,38],[8,38],[24,30],[26,12],[16,2]],'#ffc83a',9);ol(x,B,'#ffd45e');x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(60,-14,5,16,.5,0,7);x.fill();ln(x,[[-82,-7],[-82,7]],'#ffe9a8',6,4.5);for(const u of[-18,-4,10]){ln(x,[[u,-6],[u,-22]],'#ffe9a8',5,4);ln(x,[[u-4,-24],[u+4,-24]],'#fff',4,3.4)}const f=new Path2D();f.ellipse(-8,20,21,16,0,0,7);ol(x,f,'#ffd45e',4.4);eye(x,-8,16,8,3.8)});
  slot('ins_W',124,210,x=>{x.rotate(.22);ln(x,[[0,-78],[0,52]],'#8f7ad6',24);const b=new Path2D();b.moveTo(-11,44);b.lineTo(11,44);b.quadraticCurveTo(14,62,29,77);b.quadraticCurveTo(0,84,-29,77);b.quadraticCurveTo(-14,62,-11,44);ol(x,b,'#8f7ad6',5.4);ln(x,[[-3,-90],[-1,-78]],'#ffe2a8',7,4.4);x.fillStyle='rgba(255,255,255,.34)';x.fillRect(-9,-74,5,118);for(const y of[-62,-48,18,32])ln(x,[[-8,y],[8,y]],'#fff3cf',6,2.8);const f=new Path2D();f.ellipse(0,-14,23,22,0,0,7);ol(x,f,'#b7a6f2',4.4);x.save();x.translate(0,-18);eye(x,0,0,7.4,3.6);x.restore()});
  slot('ins_D',180,150,x=>{ln(x,[[-34,34],[-48,64]],'#8a93a4',6,4.4);ln(x,[[34,34],[48,64]],'#8a93a4',6,4.4);ln(x,[[0,44],[0,66]],'#8a93a4',6,4.4);const b=new Path2D();b.moveTo(-66,-26);b.bezierCurveTo(-64,26,-34,50,0,50);b.bezierCurveTo(34,50,64,26,66,-26);b.closePath();ol(x,b,'#e07a3a');x.save();x.clip(b);x.fillStyle='rgba(255,220,170,.42)';x.beginPath();x.ellipse(-34,2,12,34,.4,0,7);x.fill();x.restore();const h=new Path2D();h.ellipse(0,-28,66,17,0,0,7);ol(x,h,'#fff3dc');x.strokeStyle='#d8c6a4';x.lineWidth=2.4;x.beginPath();x.ellipse(0,-28,50,11,0,0,7);x.stroke();eye(x,0,8,15)});
  slot('corn',96,96,x=>{x.lineJoin='round';const B=[[-14,-12,20],[15,-14,19],[17,13,18],[-12,15,20],[0,0,18]];x.fillStyle='#4a2a14';for(const[a,b,r]of B){x.beginPath();x.arc(a,b,r+5.5,0,7);x.fill()}for(const[i,[a,b,r]]of B.entries()){x.fillStyle=['#fff8df','#fff1c6','#ffe7a6','#fff4d2','#fffbe9'][i];x.beginPath();x.arc(a,b,r,0,7);x.fill()}x.fillStyle='#e9a83a';x.beginPath();x.ellipse(5,7,6,4,.5,0,7);x.fill();x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(-16,-18,7,4,-.6,0,7);x.fill()});
  slot('boom',224,224,x=>{x.lineJoin='round';x.beginPath();for(let i=0;i<28;i++){const a=i*Math.PI/14,r=i%2?64:[104,90,98,86][(i>>1)%4];x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();x.strokeStyle='rgba(60,14,10,.85)';x.lineWidth=11;x.stroke();x.fillStyle='#fff';x.fill()});
  slot('white',8,8,x=>{x.fillStyle='#fff';x.fillRect(-4,-4,8,8)});
  // 五線譜在被子下緣，外側漸淡。用同一張圖集，不另開渲染層。
  slot('staff',1000,240,x=>{
    const shade=x.createLinearGradient(0,-120,0,120);
    shade.addColorStop(0,'rgba(19,12,39,0)');
    shade.addColorStop(.45,'rgba(19,12,39,.73)');
    shade.addColorStop(1,'rgba(12,10,30,.85)');
    x.fillStyle=shade;x.fillRect(-500,-120,1000,240);
    const ink=x.createLinearGradient(-500,0,500,0);
    ink.addColorStop(0,'rgba(255,229,162,0)');
    ink.addColorStop(.2,'rgba(255,229,162,.48)');
    ink.addColorStop(.83,'rgba(255,229,162,.65)');
    ink.addColorStop(1,'rgba(255,229,162,0)');
    x.strokeStyle=ink;x.lineWidth=2;
    for(let line=-2;line<=2;line++){
      x.beginPath();
      for(let u=-500;u<=500;u+=10)x.lineTo(u,12+line*17-10*Math.sin(u*.006));
      x.stroke();
    }
  });
  for(const short of [false,true])slot(short?'quaver':'crotchet',58,88,x=>{
    const p=new Path2D();
    p.ellipse(-7,24,15,11,-.4,0,7);
    p.moveTo(0,24);p.lineTo(0,-33);p.lineTo(8,-33);
    if(short){p.bezierCurveTo(11,-18,31,-19,18,3);p.quadraticCurveTo(19,-8,8,-11)}
    p.lineTo(8,24);p.closePath();
    x.lineJoin='round';x.lineWidth=9;x.strokeStyle='#20142f';x.stroke(p);
    x.fillStyle='#fff';x.fill(p);
  });
  slot('arrow',150,170,x=>{x.lineJoin='round';x.beginPath();x.moveTo(0,-76);x.lineTo(62,-8);x.lineTo(26,-8);x.lineTo(26,74);x.lineTo(-26,74);x.lineTo(-26,-8);x.lineTo(-62,-8);x.closePath();x.strokeStyle='#241531';x.lineWidth=14;x.stroke();x.fillStyle='#fff';x.fill()});
}
export function atDone(){if(AT.t)AT.t.dispose();const H=Math.min(4096,Math.ceil((AT.y+AT.h+6)/64)*64);A2.width=2048;A2.height=H;A2.getContext('2d').drawImage(AT.cv,0,0);AT.H=H;for(const k in AT.m){AT.m[k][1]/=H;AT.m[k][3]/=H}AT.t=new T.CanvasTexture(A2);AT.t.premultiplyAlpha=true;AT.t.flipY=false;AT.t.generateMipmaps=true;AT.t.minFilter=T.LinearMipmapLinearFilter;AT.t.colorSpace=T.NoColorSpace;SP.u.t.value=AT.t}
// 平面精靈：座標＝背景圖座標（半高單位），跟著鏡頭走
const N=420;
export const SP=(()=>{const g=new T.BufferGeometry(),p=new Float32Array(N*4*4),c=new Float32Array(N*4*4),i=new Uint16Array(N*6);for(let k=0;k<N;k++){const o=k*4;i.set([o,o+1,o+2,o,o+2,o+3],k*6)}const P=new T.BufferAttribute(p,4),C=new T.BufferAttribute(c,4);P.setUsage(T.DynamicDrawUsage);C.setUsage(T.DynamicDrawUsage);g.setAttribute('p',P);g.setAttribute('c',C);g.setIndex(new T.BufferAttribute(i,1));
  const u={t:{value:null},M2:{value:M2}},m=new T.RawShaderMaterial({glslVersion:T.GLSL3,uniforms:u,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:`precision highp float;in vec4 p,c;uniform mat4 M2;out vec2 u;out vec4 k;void main(){u=p.zw;k=c;gl_Position=M2*vec4(p.xy,0.,1.);}`,fragmentShader:`precision highp float;in vec2 u;in vec4 k;out vec4 o;uniform sampler2D t;void main(){vec4 c=texture(t,u);float ad=step(2.,k.a),a=k.a-ad*2.;o=vec4(c.rgb*k.rgb*a,c.a*a*(1.-ad));}`});const me=new T.Mesh(g,m);me.frustumCulled=false;const s=new T.Scene();s.add(me);return{g,p,c,P,C,u,s,n:0,L:[],im:[]}})();
export const emit=o=>{if(SP.L.length>360)SP.L.shift();SP.L[o.bk?'unshift':'push']({x:0,y:0,vx:0,vy:0,g:0,dr:0,r:0,vr:0,s:.06,s1:null,sx:1,t:0,d:0,life:1,a:1,c:[1,1,1],add:0,pop:0,...o});};
// 同一個人連續打呼，前一個字提早淡掉。相鄰兩人一起唱就錯開上下位置。
export function emitWord(o){
  for(const q of SP.L){
    if(q.wordLane==null)continue;
    if(o.wordLane===q.wordLane)q.life=Math.min(q.life,q.t+.09);
    else if(Math.abs(o.x-q.x)<.86*(q.hw+o.hw)&&Math.abs(o.y-q.y)<.09){
      if(q.t<.12)o.y=q.y-.10;
      else q.life=Math.min(q.life,q.t+.09);
    }
  }
  emit(o);
}
export const im=o=>SP.im.push(o); // 只畫這一格
function quad(k,x,y,s,r,a,c,add,sx=1){const m=AT.m[k];if(!m||SP.n>=N)return;const h=s,w=s*m[4]*sx,cs=Math.cos(r),sn=Math.sin(r),o=SP.n*16,q=[[-w,h,0,1],[-w,-h,0,3],[w,-h,2,3],[w,h,2,1]];for(let i=0;i<4;i++){const[X,Y,U,W]=q[i],e=o+i*4;SP.p[e]=x+X*cs-Y*sn;SP.p[e+1]=y+X*sn+Y*cs;SP.p[e+2]=m[U];SP.p[e+3]=m[W];SP.c[e]=c[0];SP.c[e+1]=c[1];SP.c[e+2]=c[2];SP.c[e+3]=Math.min(.999,a)+(add?2:0)}SP.n++}
export function sprites(dt){SP.n=0;for(const o of SP.im)quad(o.k,o.x,o.y,o.s,o.r||0,o.a??1,o.c||[1,1,1],o.add,o.sx||1);SP.im.length=0;
  SP.L=SP.L.filter(o=>{o.t+=dt;if(o.t<o.d)return true;const t=o.t-o.d;if(t>=o.life)return false;const f=t/o.life,k=Math.exp(-o.dr*dt);o.vx*=k;o.vy=o.vy*k-o.g*dt;if(o.tx!=null){const e=f*f*(3-2*f);o.x0??=o.x;o.y0??=o.y;o.x=o.x0+(o.tx-o.x0)*e;o.y=o.y0+(o.ty-o.y0)*e+Math.sin(f*Math.PI)*(o.arc||0)}else{o.x+=o.vx*dt;o.y+=o.vy*dt}if(o.sway)o.x+=Math.sin(o.t*o.sway[0]+o.sway[2])*o.sway[1]*dt;o.r+=o.vr*dt;let s=o.s1==null?o.s:o.s+(o.s1-o.s)*f;if(o.pop){const e=Math.min(1,t/.16);s*=1+Math.sin(e*Math.PI)*.35*o.pop;s*=Math.min(1,.2+t/.06)}
    const a=o.a*(o.fi?Math.min(1,t/o.fi):1)*Math.min(1,(1-f)/(o.fo??.35));quad(o.k,o.x,o.y,s,o.r,a,o.c,o.add,o.sx);return true});
  SP.P.needsUpdate=SP.C.needsUpdate=true;SP.g.setDrawRange(0,SP.n*6)}
// 月亮也畫在這一層的最底下，小羊才能從月亮前面飄過去；b＝窗戶橫桿擋住的那一段
const MO=(()=>{const g=new T.BufferGeometry(),P=new T.BufferAttribute(new Float32Array(32),4),C=new T.BufferAttribute(new Float32Array(32).fill(1),4),m=SP.s.children[0].material.clone();g.setAttribute('p',P);g.setAttribute('c',C);g.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]);m.uniforms={t:{value:null},M2:{value:M2}};const me=new T.Mesh(g,m);me.frustumCulled=false;me.renderOrder=-1;me.visible=false;SP.s.children[0].renderOrder=1;SP.s.add(me);return{P,C,m,me,t:null}})();
export function moonTex(cv){if(!MO.t){const t=MO.t=new T.CanvasTexture(cv);t.premultiplyAlpha=true;t.flipY=false;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.colorSpace=T.NoColorSpace;MO.m.uniforms.t.value=t}MO.t.needsUpdate=true}
export function moonPut(x,y,s,a,b){MO.me.visible=a>.01&&!!MO.t;if(!MO.me.visible)return;{const q=(t,d,o)=>{d=Math.max(d,y-s);t=Math.max(d,Math.min(t,y+s));const v=(y+s-t)/(2*s),w=(y+s-d)/(2*s);MO.P.array.set([x-s,t,0,v,x-s,d,0,w,x+s,d,1,w,x+s,t,1,v],o)};q(y+s,b?b[1]:y-s,0);q(b?b[0]:y-s,y-s,16)}MO.P.needsUpdate=true;for(let i=3;i<32;i+=4)MO.C.array[i]=Math.min(.999,a);MO.C.needsUpdate=true}
export function drawSprites(){if((!SP.n&&!MO.me.visible)||!SP.u.t.value)return;R.setRenderTarget(null);R.render(SP.s,cam)}
const _p=new T.Vector3(),_m=new T.Matrix4();
export function plate(p,o={}){_p.copy(p).applyMatrix4(cam.matrixWorldInverse).applyMatrix4(P0);o.x=_p.x;o.y=_p.y;return o} // 世界 → 背景圖座標
