// 每個人的演技：吸氣、鼓臉、打呼甩肉、被夾鼻子、差點醒、說夢話、醒來
import {T} from './gl.js';
import {L} from './people.js';
import {Bubble,Prop,emit,plate} from './fx.js';
export const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const A=new T.Vector3(),B=new T.Vector3(),Mx=new T.Matrix4(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3();
export class Person{
  constructor(k,h,o={}){this.k=k;this.h=h;this.o=o;this.cl=o.cl||[];this.side=o.side||1;const P=h.q.P;this.P=P;this.tip=new T.Vector3(.40*P.nr*this.side,P.ny-.50*P.nr,P.nz+P.nr*.95);this.pin=new T.Vector3(0,P.ny,P.nz+P.nr*1.05);this.mo=new T.Vector3(0,P.my,P.mz+.05);this.dir=new T.Vector3(.44*this.side,-.16,.88).normalize();this.topY=P.top;
    this.bub=o.bub===false?null:new Bubble();this.rm=(o.rm||.56)*h.s;this.reset()}
  reset(){Object.assign(this,{t:0,hit:-9,hv:0,rel:-9,rv:0,mis:-9,mv:0,mur:-9,mn:0,wake:0,wk:0,pn:0,hold:0,hp:0,bl:0,inh:0,talk:null,to:0,tr:0,lid:0,lidT:null,look:[0,0],lk:[0,0],kx:0,kv:0,yaw:0,yv:0,yT:0,yM:0,smile:0,sT:0,seed:Math.random()*9,blink:2+Math.random()*3,blk:-9,red:0,mood:0,wT:0,wt:0,rT:0,rr:0,grit:0,gT:0,cry:0,cT:0,joy:0,off:[0,0,0]})}
  nose(o){const q=this.dir,k=.03;return this.h.pt(this.tip.x+q.x*k,this.tip.y+q.y*k,this.tip.z+q.z*k,o)}
  mouth(o){return this.h.pt(this.mo.x,this.mo.y,this.mo.z,o)}
  top(o){return this.h.pt(0,this.topY,.1,o)}
  puff(v=1){this.hit=this.t;this.hv=v;this.kv-=1.5*v;this.yv+=(Math.random()-.5)*1.2*v}
  blast(v=1){this.rel=this.t;this.rv=v;this.kv-=3.4*v;this.hold=0}
  miss(v=1){this.mis=this.t;this.mv=v;this.yM=(Math.random()<.5?-1:1)*.16*v;this.hold=0}
  murmur(v=.5){this.mur=this.t;this.mn=v}
  say(v){this.talk=v;return v}
  update(t,dt,bt,vt){ // t 視覺秒數、bt 拍
    this.t=t;const h=this.h,u=h.u,F=h.F,e1=(t>=this.hit?Math.exp(-(t-this.hit)*7.5):0)*this.hv,tr=t-this.rel,b1=(tr>=0?Math.exp(-tr*2.7):0)*this.rv,ms=(t>=this.mis?cl(1-(t-this.mis)/1.5):0)*this.mv,mu=(t>=this.mur?Math.exp(-(t-this.mur)*7):0)*this.mn;
    const k=a=>1-Math.exp(-dt*a);this.wk+=(this.wake-this.wk)*k(11);this.wt+=(this.wT-this.wt)*k(14);this.pn+=((this.hold?1:0)-this.pn)*k(28);this.smile+=(this.sT-this.smile)*k(5);this.grit+=(this.gT-this.grit)*k(12);this.cry+=(this.cT-this.cry)*k(7);this.red+=((this.hold?this.hp:0)-this.red)*k(this.hold?20:3.2);
    let to=0,tp=0;if(this.talk){const v=this.talk,x=(vt-v.t0),m=v.v&&v.v.m;if(x>v.d+.12)this.talk=null;else if(m&&x>=0){const i=x*25,j=Math.min(m.length/2-1,i|0),f=i-j,n=Math.min(m.length/2-1,j+1);to=mix(m[j*2],m[n*2],cl(f));tp=mix(m[j*2+1],m[n*2+1],cl(f))}}this.to+=(to-this.to)*k(30);this.tr+=(tp-this.tr)*k(24);to=this.to;tp=this.tr;
    const br=Math.sin(bt*Math.PI/4+this.seed*.3),bo=.5-.5*br,aw=this.wk,inh=this.inh*(1-aw)*(1-this.pn),q=this.pn,hp=q*this.hp,fl=t-this.hit,w1=Math.sin(fl*58)*e1,w2=b1*Math.sin(tr*48),tre=hp*Math.sin(t*71+this.seed)*.5,wt=this.wt;
    // 嘴：睡著微張、打呼大圓、憋氣抿成波浪、說話跟著聲音
    const idle=(1-aw)*(.16+.16*bo),oA=cl(Math.max(idle*(1-inh)*(1-q),e1*(1+.16*Math.sin(fl*62)),mu*.5,b1*1.2*(1+.12*Math.sin(tr*50)),this.cry*1.05*(1+.10*Math.sin(t*23)),to*.82,aw*(wt>.5?.30*wt:0)*(this.talk?0:1)),0,1.25),big=cl(e1+b1+this.cry);
    const mw=F.mw,wv=mix(mw,Math.max(.125,mw),big)*(1+.45*Math.max(0,this.smile)*(1-big))*(1-.38*inh)*(1-.30*tp*(1-big))*(1+.10*to)*(1-.25*q);u.mA.value.set(wv,Math.max(.013,.19*oA*(1-q*(1-b1))),cl(this.smile*.95*(1-e1*.7)-ms*.8-hp*.55-Math.max(0,this.mood)*aw*(this.talk?.2:.75)-this.cry*.3,-1,1),0);u.mB.value.set(this.grit*(1-to),0,q*(1-b1)+ms*.25,.02*inh);if(this.k==='baby'){const c=1-cl(this.cry*1.6);u.mA.value.y*=1-.80*c;u.mB.value.w+=.115*c}
    // 眼睛
    this.blink-=dt;if(this.blink<0){this.blink=2.2+Math.random()*3.4;this.blk=t}const bk=t-this.blk,bc=bk>=0&&bk<.15?Math.sin(bk/.15*Math.PI):0;let ld=this.lidT??aw*(.88+.2*wt);if(this.joy)ld=0;ld=mix(this.lid,ld,k(18));this.lid=ld;const twi=ms>.02?sm(.15,.7,ms)*.42:0,sq=(b1>.22||hp>.45||this.cry>.4)?1:0;u.eA.value.set(cl(ld*(1-bc)+(this.side>0?twi:0),0,1.12),cl(ld*(1-bc)+(this.side>0?0:twi),0,1.12),0,0);
    this.lk[0]+=(this.look[0]-this.lk[0])*k(12);this.lk[1]+=(this.look[1]-this.lk[1])*k(12);const js=aw*(.02+.05*wt);u.eA.value.z=this.lk[0]+Math.sin(t*2.3+this.seed)*js;u.eA.value.w=this.lk[1]+Math.sin(t*1.7+this.seed*2)*js;u.eB.value.set(aw*sm(.42,.75,wt),sq,this.joy?1:0,this.cry);
    // 眉
    u.bA.value.set(cl(e1*.6+inh*.35+aw*(.12+wt*.9)*(this.mood>0?.25:1)+b1*.9,0,1.3),cl(hp*.9+ms*.9+this.grit*.55+Math.max(0,this.mood)*aw,0,1.1),this.cry,0);
    u.gA.value.set(cl(inh*.42+q*(.45+.75*this.hp)+tre*.12,0,1.25),cl(q*1.02,0,1.05),cl(oA*(1-q)*.95,0,1.1),cl(this.kx*.030,-.05,.07)+w1*.010+w2*.014-inh*.012);
    // 頭：彈簧
    this.kv+=(-this.kx*190-this.kv*15)*dt;this.kx+=this.kv*dt;this.yv+=(((this.o.yaw||0)+(this.yT||0)+this.yM-this.yaw)*70-this.yv*11)*dt;this.yaw+=this.yv*dt;if(ms<=0)this.yM=0;this.rr+=((this.rT||0)-this.rr)*k(9);
    const pl=Math.max(0,Math.sin(bt*Math.PI))**4*.012;if(this.wo)h.wo.copy(this.wo);h.set(cl(-this.kx*.05,-.03,.09)+inh*.035+pl+aw*this.up*1+(this.nd||0),this.yaw+tre*.012,this.rr+Math.sin(bt*Math.PI/4+this.seed)*.014+w2*.03,this.off[0],this.off[1],this.off[2]);
    u.red.value=cl(this.red*1.05+this.cry*.45,0,1);for(const c of this.cl){c.u.br.value=(.5+.5*br)*(1-aw*.6)+inh*.7+hp*1.0-e1*.4;if(c.u.jump)c.u.jump.value=e1*.55+b1*1.1}
    // 泡泡
    const b=this.bub;if(b){const r=this.bl*this.rm;b.mesh.visible=r>.004*h.s;if(b.mesh.visible){this.nose(b.u.A.value);A.copy(this.dir);b.u.d.value.copy(A.applyMatrix3(u.Nm.value).normalize());b.u.r.value=r;b.u.gap.value=.008*h.s}}
  }
  up=0;
  peg(m,op=0,out=0){// 夾子的姿勢：夾口在鼻頭兩側，柄朝外
    const h=this.h;Z.set(0,.42,.9).normalize();X.set(1,0,0);Y.crossVectors(Z,X);A.copy(this.pin);A.addScaledVector(Z,.02+out);Mx.makeBasis(X,Y,Z).setPosition(A);return m.copy(h.u.M.value).multiply(Mx)}
}
// 小羊走的路：一串世界座標，照畫面上的長度等速走
const _a={x:0,y:0},_b={x:0,y:0},_v=new T.Vector3();
export function polyPath(P1,mx=.405){const P0=P1.map(p=>{plate(_v.set(...p),_a);const k=Math.abs(_a.x)>mx?mx/Math.abs(_a.x):1;return[p[0]*k,p[1],p[2]]}),P=[];let my=-9;P0.forEach((p,i)=>{plate(_v.set(...p),_a);if(_a.y>my+.004||i===P0.length-1){if(i===P0.length-1)while(P.length>1&&_a.y<my+.004){P.pop();plate(_v.set(...P[P.length-1]),_b);my=_b.y}P.push(p);my=_a.y}});
  const n=P.length,c=[0];for(let i=1;i<n;i++){plate(_v.set(...P[i-1]),_a);plate(_v.set(...P[i]),_b);c.push(c[i-1]+Math.hypot(_b.x-_a.x,_b.y-_a.y))}const L=c[n-1];return(u,o)=>{const d=cl(u)*L;let i=1;while(i<n-1&&c[i]<d)i++;const f=(d-c[i-1])/Math.max(1e-6,c[i]-c[i-1]),A=P[i-1],B=P[i];return o.set(mix(A[0],B[0],f),mix(A[1],B[1],f),mix(A[2],B[2],f))}}
