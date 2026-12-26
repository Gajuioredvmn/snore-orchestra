// 節奏引擎：譜面 → 鼾團 → 泡泡 → 判定；長按、滑、搓、腳掌、摀耳、指揮手勢、手電筒
import {T,V,toScreen,pxPerU} from './gl.js';
import {L,LC} from './people.js';
import {emit,im,plate,AT} from './fx.js';
import {AU,MU,TU,snore,tune,cut,sfx,at,songT,aud,layers,fold,voice} from './audio.js';
import {cl,sm,mix} from './rig.js';
export const SV={p:1.55,a:1.3,o:.75}; // 音量：玩家點到的、大家自己接著唱的、樂團全員都還醒著的時候
const Q=new T.Vector3(),PM=new T.Matrix4(),q2={x:0,y:0},Q3={},INF=.30;
export class Beat{ // 拍 ↔ 秒（跟編曲程式同一條速度曲線）
  constructor(tp,beats){const n=(beats+16)*48|0;this.n=n;this.tt=new Float64Array(n+1);const f=b=>{let i=0;while(i<tp.length-1&&tp[i+1][0]<=b)i++;const[a,x]=tp[i],e=tp[i+1];return e&&b>a?x+(e[1]-x)*(b-a)/(e[0]-a):b<=a?x:x};for(let i=0;i<n;i++)this.tt[i+1]=this.tt[i]+60/f(i/48)/48}
  T(b){if(b<=0)return b*(this.tt[48]);const x=b*48,i=Math.min(this.n-1,x|0);return this.tt[i]+(this.tt[i+1]-this.tt[i])*(x-i)}
  B(t){if(t<=0)return t/this.tt[48];let a=0,b=this.n;while(b-a>1){const m=a+b>>1;this.tt[m]<=t?a=m:b=m}return(a+(t-this.tt[a])/(this.tt[b]-this.tt[a]))/48}
}
export class Game{
  constructor(st,ch,mel,hard,ui){Object.assign(this,{st,hard,ui});this.bm=new Beat(mel.tempo,mel.beats);this.mel=mel;const T_=b=>this.bm.T(b);
    this.W=hard?{p:.052,g:.105}:{p:.070,g:.140};this.AP=(hard?1.44:1.8)*(st.ap||1);
    let id=0;this.N=ch.map(a=>({i:id++,b:a[0],ty:a[1],l:a[2],d:a[3],m:a[4],v:a[5],k:a[6],g:a[7],mh:a[8],t:T_(a[0]),e:T_(a[0]+a[3]),s:0}));
    for(const n of this.N){n.T=n.m+TU.tr(n.b);if(!n.mh)continue;let q=null;for(const m of mel.mel){const d=Math.abs(m[0]-n.b);if(d<.13&&m[2]===n.m&&(!q||d<Math.abs(q[0]-n.b)))q=m}if(q)n.md=T_(q[0]+q[1])-n.t} // 旋律這顆音本來多長
    this.mt=mel.mel.map(q=>({t:T_(q[0]),T:q[2]+TU.tr(q[0])}));for(const n of this.N)if(n.ty==='hold')n.in=this.mt.filter(q=>q.t>n.t+.05&&q.t<n.e-.06); // 長鼾中間旋律又動了幾次
    // 一筆滑過的四顆綁成一組
    this.SW=[];let c=null;for(const n of this.N)if(n.ty==='sw'){if(n.k===0){c={a:[],t:n.t,dir:n.l===0?1:-1};this.SW.push(c)}if(c){c.a.push(n);n.G=c}}
    this.lanes=st.lanes.map((k,i)=>({i,k,a:this.N.filter(n=>n.l===i&&n.ty!=='foot'&&n.ty!=='ges'&&n.ty!=='ear'),h:0,hold:null}));this.other=this.N.filter(n=>n.l===9);this.oh=0;
    // 沒排進譜面的旋律，大家自己小聲哼
    const used=new Set(this.N.filter(n=>n.mh).map(n=>Math.round(n.b*16)));this.auto=mel.mel.filter(m=>![-1,0,1].some(o=>used.has(Math.round(m[0]*16)+o))).map(m=>({t:T_(m[0]),e:T_(m[0]+m[1]),m:m[2],T:m[2]+TU.tr(m[0]),v:m[3],l:st.singer?st.singer(m[0],m[2],hard):0}));this.ah=0;
    const w={tap:1,hold:2,sw:.6,rub:2,foot:1,ear:4,ges:1,co:1.5,fl:1.3,mash:3};this.w=w;this.tot=this.N.reduce((s,n)=>s+w[n.ty],0);this.got=0;this.pos=0;
    this.g=st.g0??46;this.combo=0;this.max=0;this.cP=this.cG=this.cM=this.cW=0;this.er=[];this.dead=false;this.ptr=new Map();this.fxv=0;this.dream=0;this.dv=0;this.end=T_(st.end||mel.beats);this.t1=(this.N.length?this.N[0].t:0)+(hard?5:10);this.haz=(st.haz?st.haz(hard,this.N,this.bm):[]).map(h=>({b0:h[0],b1:h[1],l:h[2],t0:T_(h[0]),t1:T_(h[1]),c:0}));this.ev=(st.ev?st.ev(this,T_):[]).map(e=>({t:T_(e[0]),f:e[1]})).sort((a,b)=>a.t-b.t);this.eh=0;this.taps=0;{const X=mel.x||{};this.lv=Object.keys(X).map(f=>({f,t:T_(X[f])})).sort((a,b)=>a.t-b.t);this.lh=0;this.x0=this.lv.length?this.lv[0].t:-9;this.x1=this.lv.length?this.lv[this.lv.length-1].t:-9;this.qs=[]}this.caught=0;this.woke={};this.best={};this.swap=null;this.clapL=this.clapR=0;this.earOn=0;this.tm=-9;this.t=-9;this.bt=0}
  get score(){return Math.round(1000*this.got/this.tot)}
  get herd(){return cl((this.got/this.tot)**.62*1.03)}
  laneAt(x,y){return this.st.pick(x,y,this)}
  // ---- 判定 ----
  dn(x){const lo=this.t<this.t1?13:0;this.g=cl(this.g>lo?Math.max(lo,this.g-x):this.g-x,0,100)} // 開場先讓人找到節奏，不會一下就輸
  gain(n,q,e){const w=this.w[n.ty]*(n.part||1);this.got+=w*(q==='P'?1:.62);if(q==='P')this.cP++;else this.cG++;this.combo++;this.max=Math.max(this.max,this.combo);this.g=cl(this.g+(q==='P'?1.7:.8)*(this.hard?.8:1),0,100);if(Math.abs(e)<.14&&n.ty!=='sw'&&n.ty!=='rub'&&n.ty!=='ges')this.er.push(e);if(this.er.length>=(this.cal?10:6)&&!this.mini&&!this.ui.man){const s=this.er.splice(0,10).sort((a,b)=>a-b),k=s.length>>1,m=(s[k-1]+s[k])/2;AU.off=cl(AU.off+m*(this.cal?.35:.7),-.15,.42);this.cal=1;this.ui.off&&this.ui.off(AU.off)}
    if(this.combo%25===0){this.ui.combo(this.combo);sfx('gold',.5)}if(navigator.vibrate&&!AU.mute)navigator.vibrate(q==='P'?12:6)}
  lose(n,l,v){this.cM++;this.combo=0;this.dn((this.hard?6.2:4.1)*v);const p=this.st.P[l];if(p){if(n.ty==='tap'||n.ty==='hold'||n.ty==='fl')this.launch(n,false);p.miss(v);this.woke[l]=(this.woke[l]||0)+1;const o=plate(p.mouth(Q),{});emit({k:'x'+(Math.random()*2|0),x:o.x,y:o.y-.06,vy:-.06,s:.028,life:.8,pop:1})}sfx('stir',.55,1,this.pan(l));if(this.g<=0)this.fail()}
  fail(){if(this.dead)return;this.dead=true;this.ui.fail()}
  pan(l){const n=this.lanes.length;return l===9?0:cl((this.st.px?this.st.px[l]:(l-(n-1)/2)/n)*1.1,-.8,.8)}
  mnow(){const M=this.mel.mel;let i=this.mp||0;while(i+1<M.length&&M[i+1][0]<=this.bt+.05)i++;this.mp=i;return M[i][2]+TU.tr(M[i][0])} // 旋律現在唱到哪一個音
  // 放手那一下「噗——」唱的是旋律當下那顆音，而且唱到下一顆音就收，不會蓋住後面的旋律
  now_(t,m){const M=this.mt;let i=M.length-1;while(i>=0&&M[i].t>t+.07)i--;const nx=M[i+1];return[i<0?m:M[i].T,nx?nx.t-t:9]}
  // 唱一顆旋律音：在真正的音高上，唱到該結束的時候
  sing(n,g=1,q='s',dur){const l=this.lanes[n.l]?n.l:0,k=this.lanes[l].k,t=songT(),w=n.t>t?at(n.t):0;if(!this.mini){const d=dur??(n.md?cl(n.t+n.md-Math.max(t,n.t),.13,1.45):.32),s=tune(l,n.T,{q:q==='s'&&d>.56?'m':q,g:g*SV.p*(.62+.4*n.v),when:w,pan:this.pan(l),dur:d,bend:q==='l'&&n.in&&n.in.length?n.in.map(x=>[at(x.t),x.T-n.T]):undefined});if(s)return s}
    return snore(k,n.m+(this.st.tr?.[n.l]||0),{q,g:g*(.62+.4*n.v),when:n.t>t?at(n.t):0,pan:this.pan(n.l),dur})}
  boom(n,q){// 打呼成功的畫面：泡泡破、鼾字、水珠
    this.launch(n,true);    const p=this.st.P[n.l],o=plate(p.nose(Q),{}),P=q==='P',s=P?1:.78;p.puff(.75+.35*n.v);const d=p.bub?p.bub.u.d.value:null,r=p.rm;const c={};if(d){Q.copy(p.bub.u.A.value).addScaledVector(d,r);plate(Q,c)}else Object.assign(c,o);
    const col=P?[1,.86,.42]:LC[n.ty==='hold'?1:0].map(x=>Math.min(1,.55+x*.35));emit({k:'burst',x:c.x,y:c.y,s:.03*s,s1:.085*s,life:.24,c:col,r:Math.random()*3});if(P)emit({k:'ring',x:c.x,y:c.y,s:.03,s1:.12,life:.32,c:[1,.9,.6],a:.8});
    for(let i=0;i<(P?9:5);i++){const a=Math.random()*6.28,v=.12+Math.random()*.25;emit({k:P&&i%2?'star':'drop',x:c.x,y:c.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.12,g:.75,s:(P&&i%2?.012:.009)*(1+Math.random()),r:Math.random()*6,vr:(Math.random()-.5)*8,life:.45+Math.random()*.25,c:P&&i%2?[1,.85,.4]:[1,1,1]})}
    this.word(n.l,P,.9+.35*n.v);sfx('pop'+(Math.random()*3|0),.34,1+n.l*.05,this.pan(n.l));if(P)sfx('spark',.16)}
  word(l,P,z=1,big){const p=this.st.P[l],k=this.lanes[l].k,o=plate(p.mouth(Q),{}),n=big?'B':(Math.random()*this.st.nw|0),sd=p.side;let key=`w_${k}_${n}${P?'g':''}`;if(!AT.m[key])key=`w_${k}_0`;const as=AT.m[key]?AT.m[key][4]:3,s1=(big?.10:.060)*z,q=Math.min(1,(big?.34:.26)/(s1*as)),hw=s1*as*q,lim=Math.max(0,V.a/V.S-hw-.012),x=cl(o.x+sd*.05,V.X-lim,V.X+lim),vx=sd*(.04+Math.random()*.03);emit({k:key,x,y:o.y-(big?.085:.060),vx:Math.abs(x+vx*.4-V.X)>lim?0:vx,vy:-.17,dr:1.8,s:s1*q*(big?.78:.83),s1:s1*q,r:sd*-.12+(Math.random()-.5)*.2,vr:sd*.12,life:big?1.15:.72,pop:1,sway:[9,.03,Math.random()*6]})}
  // ---- 手指 ----
  down(id,x,y,ts){const t=songT(ts),l=this.laneAt(x,y);const p={id,x,y,x0:x,y0:y,l,t0:t,h:[[t,x,y,l]],used:false,rd:0,rx:x,rt:t,rn:0};this.ptr.set(id,p);if(this.dead||!this.run)return;this.taps++;
    if(this.lit(t,l)){this.catch(l);return}
    const o=this.near(this.other,t,n=>n.ty==='foot'&&!n.s);if(o){this.foot(o,p,t);return}
    const ms=this.other.find(n=>n.ty==='mash'&&t>n.t-.16&&t<n.e+.45);if(ms&&!ms.s&&t<ms.e-.05){this.mashHit(ms,x,y,t);return}
    if(this.other.some(n=>n.ty==='ear'&&!n.s&&t>n.t-1.2&&t<n.e+.3))return;const busy=this.other.some(n=>n.ty==='ges'&&!n.s&&Math.abs(n.t-t)<.5)||this.SW.some(g=>Math.abs(g.t-t)<.55&&!g.a.every(n=>n.s));
    if(l<0)return;const L_=this.lanes[l];
    const n=this.near(L_.a,t,n=>!n.s&&(n.ty==='tap'||n.ty==='hold'||n.ty==='rub'||n.ty==='fl'));
    if((busy||ms)&&(!n||Math.abs(n.t-t)>.10))return; // 正要滑或揮、剛狂點完的時候，多點不算錯
    if(!n){const r=L_.a.find(n=>n.ty==='rub'&&n.s===3);if(r)return;this.wrong(l,p);return}
    if(n.ty==='fl'){p.used=true;n.s=3;n.p=id;n.dn=t;const P=this.st.P[l];P.kv-=.6;sfx('tick2',.35);return}
    p.used=true;const e=t-n.t,q=Math.abs(e)<=this.W.p?'P':'G';
    if(n.ty==='tap'){n.s=1;this.sing(n,q==='P'?1:.86);this.gain(n,q,e);this.boom(n,q);if(q==='G')this.hint(n,e);this.st.onHit&&this.st.onHit(this,n,q)}
    else if(n.ty==='hold'){n.s=3;n.q=q;n.p=id;L_.hold=n;n.part=.5;this.gain(n,q,e);this.er.length&&0;n.snd=this.sing(n,.95,'l',Math.max(.3,n.e-Math.max(t,n.t)+.25));const P=this.st.P[l];P.hold=1;P.hp=0;P.bl=0;sfx('peg',.8,1,this.pan(l));const c=plate(P.nose(Q),{});emit({k:'burst',x:c.x,y:c.y,s:.03,s1:.07,life:.2,c:[1,.75,.35]});P.kv-=1}
    else if(n.ty==='rub'){n.s=3;n.p=id;n.tk=0;n.ok=0;L_.hold=n;P_grit(this.st.rub||this.st.P[l],1)}}
  halfFlip(n,L_){if(this.hard){n.s=2;n.mt=this.t;this.lose(n,L_.i,.9)}else{n.s=1;this.sing(n,.8);this.gain(n,'G',99);this.boom(n,'G')}const o=plate(this.st.P[L_.i].mouth(Q),{});emit({k:'flick',x:o.x,y:o.y-.09,vy:-.03,s:.030,life:.8,pop:1})} // 只點沒撥
  hint(n,e){const p=this.st.P[n.l],o=plate(p.mouth(Q),{});emit({k:e<0?'early':'late',x:o.x-p.side*.075,y:o.y-.03,vy:-.04,s:.017,life:.5,a:.95})}
  near(a,t,f){let b=null,m=this.W.g+.02;for(const n of a){if(n.t>t+m)break;if(!f(n))continue;const d=Math.abs(n.t-t);if(d<=m&&(!b||n.t<b.t))b=n}return b}
  // 藍牙耳機延遲太大時，每一下都會落在判定外：看「點錯」跟音符差多少，夠一致就直接對上
  drift(l,t){if(this.mini||this.ui.man)return;let b=9;for(const n of this.lanes[l].a){if(n.t>t+.5)break;if((n.ty!=='tap'&&n.ty!=='hold')||n.s===1)continue;const e=t-n.t;if(Math.abs(e)<Math.abs(b))b=e}if(Math.abs(b)>.42)return;const E=this.e2||(this.e2=[]);E.push(b);if(E.length>9)E.shift();if(E.length<5)return;const md=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]},m=md(E),d=md(E.map(x=>Math.abs(x-m)));if(Math.abs(m)>.10&&d<.055){AU.off=cl(AU.off+m,-.15,.42);this.e2=[];this.er=[];this.cal=1;this.ui.off&&this.ui.off(AU.off);this.ui.tip&&this.ui.tip('聲音有延遲<br>已經<em>自動對好拍子</em>',2.4)}}
  wrong(l,p){this.drift(l,p.t0);this.cW++;const P=this.st.P[l];this.combo=0;this.dn((this.hard?2.4:1.3));sfx('poke',.6,.9+Math.random()*.2,this.pan(l));if(P){P.kv-=.9;P.mis=this.t-.9;P.mv=.6;const o=plate(P.mouth(Q),{});emit({k:'q',x:o.x+.03,y:o.y+.06,vy:.1,s:.02,life:.6,pop:1})}if(this.g<=0)this.fail()}
  foot(n,p,t){const e=t-n.t,big=n.k===2,q=Math.abs(e)<=this.W.p*1.15?'P':'G';this.clap(p.x<V.w/2?0:1,big);if(!big){n.s=1;this.gain(n,q,e);this.fword(n,q);return}
    if(n.fp){n.s=1;n.part=1;this.gain(n,q==='P'&&n.fq==='P'?'P':'G',e);this.fword(n,'P');sfx('foot1',.9,1,0)}else{n.fp=1;n.fq=q;n.ft=t}}
  clap(s,big){if(big){this.clapL=this.clapR=1}else if(s)this.clapR=1;else this.clapL=1;sfx(big?'foot1':'foot0',big?.6:.85,.94+Math.random()*.12,s?.35:-.35);this.st.onClap&&this.st.onClap(s,big)}
  fword(n,q){this.st.footWord&&this.st.footWord(n,q)}
  move(id,x,y,ts){const p=this.ptr.get(id);if(!p)return;const t=songT(ts),l=this.laneAt(x,y);p.h.push([t,x,y,l]);if(p.h.length>40)p.h.shift();const dx=x-p.x;p.x=x;p.y=y;if(!this.run||this.dead)return;
    if(l!==p.l&&this.lit(t,l)&&l>=0){this.catch(l)}p.l=l;
    // 搓：方向反轉算一下
    const d=x-p.rx;if(Math.abs(d)>V.w*.028){const s=Math.sign(d);if(s!==p.rd){p.rd=s;p.rn++;p.rl=t;for(const L_ of this.lanes)if(L_.hold&&L_.hold.ty==='rub'&&L_.hold.p===id)this.st.onRub&&this.st.onRub(this,L_.i,s)}p.rx=x}
    // 翻頁：在自己那一道，往箭頭方向撥
    for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t>t+.2)break;if(n.ty!=='fl'||n.s===1||n.s===2||(n.s===3?n.p!==id:L_.i!==l||t<n.t-this.W.g-.02))continue;let i=p.h.length-1;while(i>0&&t-p.h[i][0]<.12)i--;const a=n.s===3?[0,p.x0,p.y0]:p.h[i],D=DR[n.k],vx=x-a[1],vy=y-a[2],pr=vx*D[0]+vy*D[1],or=Math.abs(vx*D[1])+Math.abs(vy*D[0]);if(pr>V.w*.05&&pr>or*.9){this.flick(n,(n.s===3?Math.min(t,n.dn+.06):t)-n.t-.02);break}}
    // 指揮手勢
    for(const n of this.other)if(n.ty==='ges'&&!n.s&&Math.abs(n.t-t)<this.W.g+.09){let i=p.h.length-1;while(i>0&&t-p.h[i][0]<.13)i--;const a=p.h[i],vx=x-a[1],vy=y-a[2],m=V.w*.085,D=[[0,-1],[0,1],[-1,0],[1,0]][n.k],pr=vx*D[0]+vy*D[1],or=Math.abs(vx*D[1])+Math.abs(vy*D[0]);if(pr>m&&pr>or*1.05&&(p.gt==null||t-p.gt>.12)){p.gt=t;this.gesHit(n,p,t-n.t-.03,t)}}}
  flick(n,e){this.fl2=(this.fl2||0)+1;const q=Math.abs(e)<=this.W.p*1.45?'P':'G',l=n.l;n.s=1;this.sing(n,q==='P'?1:.86);this.gain(n,q,99);this.boom(n,q);const o=plate(this.st.P[l].nose(Q),{}),D=DR[n.k];for(let i=0;i<4;i++)emit({k:'leaf',x:o.x,y:o.y-.02,vx:D[0]*(.45+Math.random()*.35)+(Math.random()-.5)*.12,vy:-D[1]*.5+.12+Math.random()*.22,g:.35,dr:1.4,s:.030+Math.random()*.012,r:Math.random()*6,vr:D[0]*-6+(Math.random()-.5)*4,life:.75+Math.random()*.35});sfx('paper',.8,1.15+Math.random()*.2,this.pan(l));this.st.P[l].rT=D[0]*-.13;setTimeout(()=>{this.st.P[l].rT=0},240);this.st.onFlick&&this.st.onFlick(this,n,D);this.st.onHit&&this.st.onHit(this,n,q)}
  need(n){return n.need??=Math.max(4,Math.round((n.e-n.t)*(this.hard?5.2:3.6)*(this.D?1.7:1)))}
  drawMash(n,t){const st=this.st,r=n.t-t,C=st.co||[0,.05],p=Math.min(1,(n.c0||0)/this.need(n));if(r>0){const w=Math.min(1,1-r/this.AP);if(w<=0)return;const y=mix(this.top+.10,C[1]+.06,w),z=.112*(.82+.18*w),al=sm(0,.06,w),sw=Math.sin(t*2)*.08*sm(0,.2,r),x=C[0]; // 一大包從上面飄下來
      im({k:'dot',x,y,s:z*2.5,a:al*.5,c:[.03,.02,.08]});im({k:'pa1',x:x+Math.sin(sw)*z,y:y+z*1.28,s:z*1.2,r:-sw,a:al*sm(-.02,.12,r)});im({k:'boom',x,y,s:z*1.30*(1+.05*Math.sin(t*20)),r:t*.7,a:al,c:[1,.42,.16]});im({k:'sh2',x,y,s:z*.94,r:sw,a:al,c:[1,.80,.58]});im({k:'mash',x,y:y-z*1.42,s:.040*(1+.07*Math.sin(t*14)),a:al*sm(1.7,1.2,r)});return}
    if(!n.go){n.go=1;st.onBlast&&st.onBlast(this,n)}const u=cl((t-n.t)/(n.e-n.t)),x=C[0],y=C[1]+.05,j=n.j||0,s=.150+.006*Math.sin(t*38)+j*.026,f=sm(n.e+.06,n.e-.05,t);n.j=j*.84;
    im({k:'boom',x,y,s:s*1.5,r:-t*1.1,a:.62*f,c:[1,.30,.10]});im({k:'boom',x,y,s:s*1.10,r:t*1.7,a:.95*f,c:[1,.78,.22]});im({k:p>=1?'full':'mash',x,y,s:.060*(1+j*.20),r:Math.sin(t*31)*.04,a:f});
    for(let i=0;i<16;i++){const a=Math.PI/2-(i+.5)/16*6.283,on=(i+.5)/16<=p+.001;im({k:'corn',x:x+Math.cos(a)*.262,y:y+Math.sin(a)*.262,s:on?.030+.004*Math.sin(t*20+i):.019,r:i*1.3+(on?Math.sin(t*9+i)*.3:0),a:(on?1:.55)*f,c:on?[1,1,1]:[.34,.26,.36]})}}
  mashHit(n,x,y,t){n.c0=(n.c0||0)+1;n.j=1;this.need(n);this.st.onMash&&this.st.onMash(this,n,x,y);if(navigator.vibrate&&!AU.mute)navigator.vibrate(8)}
  gesHit(n,p,e){n.s=1;this.gh=1;this.gain(n,Math.abs(e)<.1?'P':'G',0);this.st.onGes&&this.st.onGes(this,n)}
  up(id,ts){const p=this.ptr.get(id);this.ptr.delete(id);if(!p||!this.run)return;const t=songT(ts);for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t>t+.3)break;if(n.ty==='fl'&&n.s===3&&n.p===id)this.halfFlip(n,L_)}for(const L_ of this.lanes){const n=L_.hold;if(n&&n.p===id&&n.ty==='hold')this.release(L_,n,t)}}
  release(L_,n,t){const e=t-n.e,P=this.st.P[L_.i],w=this.W.g*1.25,len=n.e-n.t;L_.hold=null;cut(n.snd,.04);P.hold=0;
    if(Math.abs(e)<=w||(e>0&&n.auto)){n.s=1;const q=Math.abs(e)<=this.W.p*1.5?'P':'G';this.gain(n,q,99);this.burst(L_.i,n,q)}
    else if(t>n.t+len*.55){n.s=1;this.gain(n,'G',99);P.puff(.8);const[T,r]=this.now_(t,n.T);(!this.mini&&tune(L_.i,T,{g:.7*SV.p,pan:this.pan(L_.i),dur:cl(r+.02,.16,.5)}))||snore(L_.k,n.m,{g:.7,pan:this.pan(L_.i)});this.word(L_.i,false,1);sfx('unpeg',.5)}
    else{n.s=2;sfx('unpeg',.6);this.lose(n,L_.i,.8)}}
  burst(l,n,q){this.launch(n,true);const P=this.st.P[l],k=this.lanes[l].k,o=plate(P.nose(Q),{});P.blast(1);const[T,r]=this.now_(songT(),n.T);(!this.mini&&tune(l,T,{q:'b',g:.95*SV.p,pan:this.pan(l),dur:cl(r+.02,.18,.95)}))||snore(k,n.m,{q:'b',g:1.05,pan:this.pan(l)});sfx('unpeg',.8,1,this.pan(l));sfx('popbig',.4);this.word(l,q==='P',1.15,true);this.kick=Math.max(this.kick||0,.55);
    for(let i=0;i<14;i++){const a=Math.random()*6.28,v=.2+Math.random()*.42;emit({k:i%3?'drop':i%2?'star':'feather',x:o.x,y:o.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.18,g:i%3?.8:.18,dr:1.2,s:i%3?.012+Math.random()*.008:.02,r:Math.random()*6,vr:(Math.random()-.5)*6,life:.6+Math.random()*.5})}emit({k:'ring',x:o.x,y:o.y,s:.04,s1:.24,life:.4,c:[1,.8,.45]});emit({k:'peg',x:o.x,y:o.y,vx:P.side*.35,vy:.55,g:1.3,s:.03,vr:P.side*-14,life:.8,r:0})}
  lit(t,l){for(const h of this.haz)if(t>h.t0+.05&&t<h.t1-.05&&(h.l===9||h.l===l))return h;return null}
  catch(l){const t=this.t;if(t-this.tm<1.4)return;this.tm=t;this.caught++;this.combo=0;this.dn((this.hard?15:11));this.st.onCaught&&this.st.onCaught(this,l);if(this.g<=0)this.fail()}
  // 樂團一組一組睡著、退場；之後的音樂全部是打呼聲
  quit(t){while(this.lh<this.lv.length&&t>=this.lv[this.lh].t){const q=this.lv[this.lh++],j=this.qs.filter(z=>Math.abs(z.t-q.t)<.05).length;this.qs.push({f:q.f,t:q.t,j});if(this.lh===this.lv.length)this.ui.alone&&setTimeout(()=>this.dead||this.ui.alone(),900)}
    if(!this.qs.length)return;const xs=this.lanes.map(l=>plate(this.st.P[l.i].nose(Q),{}).x).sort((a,b)=>a-b),X=xs.slice(1).map((x,i)=>(x+xs[i])/2).filter(x=>!this.st.nc||Math.abs(x)>.06);if(X.length<1)X.push(.2);this.qs=this.qs.filter(z=>{const k=z.j+(z.o??=this.lh%2),u=t-z.t-z.j*.14-(z.j/X.length|0)*.9;if(u<0)return true;if(u>2.7)return false;const x=X[(k*(X.length>2&&!z.j&&this.qs.length<2?2:1))%X.length],pop=u<.22?1.15*Math.sin(u/.22*1.9)/Math.sin(1.9):1,nod=.10*Math.sin(t*9)*sm(.7,.2,u)+.42*sm(.45,1.25,u)*(z.j%2?-1:1)+.05*Math.sin(u*3),up=Math.max(0,u-1.25);
      im({k:'ins_'+z.f,x:x+.018*Math.sin(u*2.2),y:V.B+.45+.16*up*up+.10*up,s:.066*pop,r:nod,a:sm(2.7,1.9,u)});if(u>.8&&u-(z.z||.5)>.34){z.z=u;emit({k:'z'+(1+(Math.random()*3|0)),x:x+.05,y:V.B+.505+.10*up,vx:.05,vy:.13,s:.016,s1:.034,life:.9,a:.95})}return true})}
  // ---- 每一格 ----
  update(dt){const t=this.t=songT(),bt=this.bt=this.bm.B(t),st=this.st;
    while(this.eh<this.ev.length&&this.ev[this.eh].t<=t)this.ev[this.eh++].f(this);
    if(!this.dead)this.quit(t);
    // 自動旋律：提早排程
    if(!this.dead)while(this.ah<this.auto.length&&this.auto[this.ah].t<t+.25+Math.max(0,AU.off)){const n=this.auto[this.ah++];if(n.t<t-.05)continue;const d=cl((n.e-n.t)*.97,.13,1.45);tune(n.l,n.T,{q:d>.56?'m':'s',g:(n.t>this.x0?SV.a:SV.o)*(.62+.4*n.v),when:at(n.t),pan:this.pan(n.l),dur:d})||snore(this.lanes[n.l].k,n.m,{g:(n.t>this.x1?.58:.36)*(.6+.5*n.v),when:at(n.t),pan:this.pan(n.l),dur:Math.min(.5,d)});(this.mq||(this.mq=[])).push(n)}
    if(this.mq)this.mq=this.mq.filter(n=>{if(n.t>t)return true;st.P[n.l].murmur(.6+.4*n.v);return false});
    for(const o of L.glow.value)o.w=0;for(const q of st.qs||[])q.clear&&q.clear();this.drawUnder&&this.drawUnder(t,dt);{const d=this.bm.T(bt+1)-this.bm.T(bt);this.hk=d>.64?2:d<.33?.5:1}
    for(const L_ of this.lanes){const P=st.P[L_.i],Lm=[];let inh=0,bl=0,ap=0;
      for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP+.05)break;
        if(n.s===1||n.s===2){if(j===L_.h)L_.h++;continue}
        if(n.ty==='fl'&&n.s===3&&t>n.dn+.34&&!this.dead){this.halfFlip(n,L_);continue}
        if(!n.s&&t>n.t+this.W.g+.02&&!this.dead&&n.ty!=='sw'){n.s=2;n.mt=t;if(n.ty==='rub'){}this.lose(n,L_.i,n.ty==='tap'?1:1.2);P.bl=0;continue}
        if(this.blind(n)&&!n.s)continue;
        if(n.ty==='sw'){if(!n.s&&t>=n.t-.02)this.swipe(n,t,P);const u=(t-(n.t-this.AP))/(this.AP-INF);if(!n.s&&u>0&&u<1.03&&Lm.length<7)Lm.push({s:u,a:.75*sm(0,.12,u),c:2});if(!n.s&&n.t-t<INF){inh=Math.max(inh,sm(INF,0,n.t-t));bl=Math.max(bl,cl((1-(n.t-t)/INF))**.8)}continue}
        const u=(t-(n.t-this.AP))/(this.AP-INF),C=n.ty==='hold'?1:n.ty==='rub'?3:0;
        if(n.ty==='tap'||n.ty==='fl'){if(u>0&&u<1.03&&Lm.length<7)Lm.push({s:u,a:(.8+.3*n.v)*sm(0,.1,u)*(1-sm(.97,1.04,u)),c:C});const r=n.t-t;if(!n.s&&r<INF){const z=cl(1-r/INF);inh=Math.max(inh,z);bl=Math.max(bl,r>0?z**.75:1+Math.min(.22,-r*1.4));L_.nx=n}}
        else{const len=(n.e-n.t)/(this.AP-INF),hd=n.s===3?1:Math.min(1,u),tl=Math.max(0,u-len);if(u>0&&hd>tl+.004&&Lm.length<7)Lm.push({s:(hd+tl)/2,l:hd-tl,a:(C===3?.62+.25*Math.sin(t*40):.92)*sm(0,.1,u),c:C});const r=n.t-t;if(!n.s&&r<INF){const z=cl(1-r/INF);inh=Math.max(inh,z);if(C===1)bl=Math.max(bl,r>0?z**.75:1.1)}
          if(n.s===3&&n.ty==='hold'){const p=cl((t-n.t)/(n.e-n.t));P.hp=p;this.holdFx(L_,n,p,t);if(t>n.e+this.W.g*1.25){n.auto=1;n.s=1;L_.hold=null;cut(n.snd);P.hold=0;this.gain(n,'G',99);this.burst(L_.i,n,'G')}else if(this.dead)P.hold=0}
          if(n.s===3&&n.ty==='rub')this.rubFx(L_,n,t,P);if(!n.s&&n.ty==='rub'&&r<INF)P_grit(st.rub||P,cl(1-r/INF)*.7)}}
      for(const x of Lm)if(x.s>ap)ap=x.s+(x.l||0)/2;P.inh=inh;P.bl=P.hold?0:mix(P.bl,bl,bl>P.bl?1:.5);if(bl===0&&!P.hold)P.bl=0;
      if(P.bub){const c=L_.nx;P.bub.u.tint.value.set(...(c&&c.ty==='hold'?LC[1]:LC[0]));P.bub.u.li.value=.55+.75*this.st.bli}
      // 泡泡大小的目標圈：碰到圈就是剛好
      const n=L_.a.find(n=>!n.s&&!this.blind(n)&&(n.ty==='tap'||n.ty==='hold'||n.ty==='fl')&&n.t-t<this.AP*.92&&n.t-t>-.1);if(n&&P.bub){P.nose(Q);const d=P.dir.clone().applyMatrix3(P.h.u.Nm.value).normalize();Q.addScaledVector(d,P.rm+.015*P.h.s);const o=plate(Q,{}),ru=P.rm/st.ppu,r=n.t-t,a=.30*sm(this.AP*.92,this.AP*.7,r)+.70*sm(INF+.14,INF*.6,r);im({k:'dash',x:o.x,y:o.y,s:ru*1.14,r:t*1.2,a:a*.95,c:n.ty==='hold'?[1,.72,.3]:n.ty==='fl'?[.80,.72,1]:[1,1,1]});if(n.ty==='fl'&&r<.95){const D=DR[n.k],k=sm(.95,.6,r),z=((t*2.2)%1);im({k:'arrow',x:o.x+D[0]*(.030+.055*z),y:o.y-D[1]*(.030+.055*z),s:.034,r:[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],a:k*(1-z*.55),c:[.86,.78,1]})}}
      this.flock(L_,t,P)}
    this.others(t,dt);if(!this.dead)this.cues(t);
    // 夢境深度
    const d=cl((this.g-54)/30);this.dv+=(d-this.dv)*(1-Math.exp(-dt*(d>this.dv?.9:2.2)));this.dream=this.dv;if(!this.dead){const q=1-.72*(this.hide||0);const o=1-sm(this.x0-.4,this.x1+.4,t);layers(.45+.55*q,mix(.25+.75*sm(22,50,this.g),1,o)*q,mix(sm(52,78,this.g),1,o)*q)}
    AU.hs&&(AU.hs.gain.value=.06+.30*this.dream);this.kick=(this.kick||0)*Math.exp(-dt*9);if(this.swap)this.swap(t,dt);
    if(!this.dead&&t>this.end+1.2&&!this.fin){this.fin=true;this.ui.done()}}
  // 小羊撐著手帕降落傘從畫面上方飄下來，落到鼻涕泡泡上的那一刻就是正拍
  get top(){return V.B+1/(V.s||1)+.07}
  blind(n){return this.hard&&!this.D&&isN(n)}
  spot(l,w,z,o={},n){const st=this.st,b=this.ball(st.P[l],Q3,1),x0=st.tx?st.tx[l]:b.x;if(n&&isN(n)&&n.s!==3){const C=st.nc,k=this.hard&&!this.D?0:sm(.80,1,w),y=mix(C[1],C[2],sm(.0,1,w));o.x=mix(C[0],b.x,k);o.y=mix(y,b.y+b.r*.92+z*.52,k);return o}o.x=mix(x0,b.x,w);o.y=mix(this.top,b.y+b.r*.92+z*.52,w);return o}
  flock(L_,t,P){const st=this.st,i=L_.i,A=[];for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP+.05)break;if(n.s&&!(n.s===3&&(n.ty==='hold'||n.ty==='fl')))continue;if(n.ty==='rub'&&st.rub)continue;A.push(n)}
    const o={},e={},zs=.058*(st.shs||1),sp=(this.top-.1)/this.AP;for(let j=A.length-1;j>=0;j--){const n=A[j],r=n.t-t,w=Math.min(1,1-r/this.AP);if(w<=0)continue;const c=n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?4:0,z=zs*(c===1?1.2:1)*(.86+.14*w),al=sm(0,.05,w)*(1-(this.hide||0)*(this.hard?.93:.70));this.spot(i,w,z,o,n);
      // 長按：尾巴有多長就夾多久，蝴蝶結落到鼻子上就放手
      if(c===1){const we=1-(n.e-t)/this.AP;this.spot(i,Math.max(0,we),z,e,n);const y0=n.s===3?o.y-.01:o.y+z*2.1,dx=e.x-o.x,dy=e.y-y0,l=Math.hypot(dx,dy);if(dy>.004){const q=Math.atan2(dy,dx),mx=(e.x+o.x)/2,my=(e.y+y0)/2;im({k:'white',x:mx,y:my,s:.0115,sx:l/2/.0115,r:q,a:al*.95,c:[.14,.08,.19]});im({k:'white',x:mx,y:my,s:.0070,sx:l/2/.0070,r:q,a:al,c:[1,.74,.30]});im({k:'white',x:mx-.0022,y:my,s:.0018,sx:l/2/.0018,r:q,a:al*.8,c:[1,.95,.7]})}if(we>0&&we<1)im({k:'bow',x:e.x,y:e.y,s:.021,a:al})}
      if(n.s===3&&c===1)continue;const nx=A[j+1],full=!nx||(nx.t-n.t)*sp>.22,sw=Math.sin(t*2.3+n.i*1.9)*.15*sm(0,.16,r),op=sm(-.02,.13,r),x=o.x,y=o.y;
      im({k:'dot',x,y:y+(full?z*.7:0),s:z*(full?2.7:1.9),a:al*.46,c:[.03,.02,.08]});
      if(full&&op>.02)im({k:c===4?'pa6':'pa'+c,x:x+Math.sin(sw)*z*.9,y:y+z*(.25+1.05*(.45+.55*op)),s:z*1.08*(.45+.55*op),sx:1+.35*(1-op),r:-sw*.8,a:al*op});
      im({k:'sh2',x,y,s:z,r:sw*.7+(r<=0?Math.sin(t*26)*.06:0),a:al,c:ST[c]});if(isN(n))im({k:'no'+n.l,x,y:y-z*.10,s:z*.72,r:sw*.5,a:al});if(c===4)im({k:'page',x,y:y-z*.05,s:z*.62,r:sw*.7+[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],a:al});if(c===1)im({k:'peg',x:x+z*.62,y:y+z*.12,s:.025,r:.4+sw,a:al})}}
  ball(P,o,k){P.nose(Q);const d=P.dir.clone().applyMatrix3(P.h.u.Nm.value).normalize(),r=P.rm*k;Q.addScaledVector(d,r+.008*P.h.s);plate(Q,o);o.r=r/this.st.ppu;return o}
  // 被彈飛去數羊／摔下來
  launch(n,ok){const P=this.st.P[n.l];if(!P)return;const b=this.ball(P,{},ok?1:.6),c=ST[n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?4:0],x=b.x,y=b.y+b.r+.02;{const c_=n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?6:0,s_=Math.random()<.5?-1:1;if(ok&&n.ty!=='hold')emit({k:'pa'+c_,x,y:y+.05,vx:s_*(.28+Math.random()*.1),vy:-.02,s:.040,s1:.026,r:s_*-.3,vr:s_*-2.2,life:.42,a:.85})}if(ok){if(Math.random()<.13)sfx('baa'+(Math.random()*4|0),.11,1.15+Math.random()*.35,this.pan(n.l));const V_=V,u=(34/V_.w*2-1)*V_.a/V_.S+V_.X,v=(1-34/V_.h*2)/V_.S+V_.Y;emit({k:'sh3',x,y,tx:u,ty:v,arc:.08,s:.046,s1:.022,a:.85,vr:(x<0?1:-1)*1.2,life:.50,fo:.16,c})}else emit({k:'sh4',x,y,vx:(Math.random()-.5)*.3,vy:.22,g:1.1,s:.048,vr:(Math.random()-.5)*7,life:.85,c})}
  // 看得懂的提示：滑的箭頭、搓的左右箭頭、雙押連線
  cues(t){const st=this.st,a={},b={};
    for(const g of this.SW){const r=g.t-t;if(r>1.35||r<-.45)continue;const A=st.P[g.a[0].l],B=st.P[g.a[3].l];plate(A.nose(Q),a);plate(B.nose(Q),b);const k=sm(1.35,.95,r)*sm(-.45,-.2,r),d=g.dir,y=(a.y+b.y)/2+.005;for(let i=0;i<7;i++){const u=((t*1.5+i/7)%1),x=mix(a.x-d*.05,b.x+d*.05,u);im({k:'arrow',x,y,s:.030,r:d>0?-Math.PI/2:Math.PI/2,a:k*.8*Math.sin(u*Math.PI),c:[1,.62,.86]})}im({k:this.D?'relay':'slide',x:0,y:y-.20,s:.046*(1+.05*Math.sin(t*16)),r:-d*.05,a:k})}
    for(const L_ of this.lanes)for(const n of L_.a){if(n.ty!=='rub'||n.s===1||n.s===2)continue;const r=n.t-t;if(r>1.1)break;const P=st.rub||st.P[L_.i],o=plate(P.mouth(Q),a),k=n.s===3?1:sm(1.1,.7,r),w=Math.sin(t*13)*.022;im({k:'rub',x:o.x,y:o.y-.115,s:.034*(1+.04*Math.sin(t*20)),a:k});for(const q of[-1,1])im({k:'arrow',x:o.x+q*(.085+w*q),y:o.y-.005,s:.026,r:q>0?-Math.PI/2:Math.PI/2,a:k,c:[.8,1,.6]})}
    // 同時點：兩隻羊牽一條線一起下來
    const up=[];for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP)break;if(!n.s&&(n.ty==='tap'||n.ty==='hold')&&n.t>t-.05&&!(this.hide>.5&&this.hard))up.push(n)}
    for(let i=0;i<up.length;i++)for(let j=i+1;j<up.length;j++)if(Math.abs(up[i].t-up[j].t)<.02){const w=Math.min(1,1-(up[i].t-t)/this.AP);this.spot(up[i].l,w,.05,a);this.spot(up[j].l,w,.05,b);const dx=b.x-a.x,dy=b.y-a.y,l=Math.max(.01,Math.hypot(dx,dy)-.075),k=sm(0,.08,w),r=Math.atan2(dy,dx);im({k:'white',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:.0080,sx:l/2/.0080,r,a:k*.75,c:[.12,.05,.2]});im({k:'white',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:.0042,sx:l/2/.0042,r,a:k,c:[1,.92,.6]})}}
  holdFx(L_,n,p,t){const P=this.st.P[L_.i];{const h=plate(Q.set(0,0,.98).applyMatrix4(P.peg(PM,0,0)),{}),z=.050*(this.st.shs||1)*1.12;im({k:'sh2',x:h.x+Math.sin(t*(20+40*p))*.0035*(1+2*p),y:h.y+z*.55,s:z,r:Math.sin(t*(20+40*p))*.05*(1+p),c:ST[1]})}const o=plate(P.nose(Q),{}),s=pxPerU(),r=.052+.012*p;const near=n.e-t<.45;for(let i=0;i<20;i++){if(i/20>p)break;const a=Math.PI/2-i/20*6.283;im({k:'dot',x:o.x+Math.cos(a)*r*1.5,y:o.y+Math.sin(a)*r*1.5,s:.011,c:near&&Math.sin(t*45)>0?[1,1,1]:[1,.75-.4*p,.25],add:1})}if(near)im({k:'let',x:o.x,y:o.y-.150,s:.036*(1+.12*Math.sin(t*30)),a:sm(.45,.3,n.e-t)});if(Math.random()<p*.35)emit({k:'drop',x:o.x+(Math.random()-.5)*.09,y:o.y+.05,vx:(Math.random()-.5)*.2,vy:.16,g:.5,s:.007,life:.4})}
  rubFx(L_,n,t,P){P=this.st.rub||P;const p=this.ptr.get(n.p)||[...this.ptr.values()].find(q=>q.l===L_.i);if(p)n.p=p.id;const st=this.hard?.5:1,b=this.bm.B(t);P_grit(P,p&&p.rl&&t-p.rl<.35?1:.45);while(n.b+(n.tk+1)*st<=b+.001&&n.tk<n.d/st){n.tk++;const ok=p&&p.rn>(p.ln||0);if(p)p.ln=p.rn;const w=this.w.rub/(n.d/st);if(ok){n.ok++;this.got+=w;this.g=cl(this.g+.6,0,100);this.word(L_.i,true,.7)}else{this.dn(1.1)}}
    if(t>n.e){n.s=1;L_.hold=null;const r=n.ok/(n.d/st);P_grit(P,0);if(r>.6){this.cP++;this.combo++;this.max=Math.max(this.max,this.combo);sfx('gold',.4)}else if(r>.25){this.cG++;this.combo++}else{n.s=2;this.lose(n,L_.i,.7)}}}
  swipe(n,t,P){let ok=false,w=this.W.g+.05;for(const p of this.ptr.values())for(const h of p.h)if(h[3]===n.l&&Math.abs(h[0]-n.t)<w){ok=true;break}if(ok){n.s=1;this.sing(n,1);this.gain(n,'P',99);this.boom({...n,v:.6},'P');P.rT=n.G.dir*-.16;setTimeout(()=>P.rT=0,260);n.G.ok=(n.G.ok||0)+1;this.st.onSw&&this.st.onSw(this,n)}else if(t>n.t+w){n.s=2;n.G.bad=(n.G.bad||0)+1;this.combo=0;this.cM++;this.dn(1.6);if(this.g<=0)this.fail()}}
  others(t,dt){let ea=0;for(const n of this.other)if(n.ty==='ear'&&!n.s&&n.t-t<1.2)ea=1;if(!ea)this.earOn*=Math.exp(-dt*7);for(const n of this.other){if(n.s||n.t-t>this.AP+1.4)continue;if(n.e<t-3){n.s=2;continue}
      if(n.ty==='foot'){if(n.fp&&t-n.ft>.16){n.s=1;n.part=.6;this.gain(n,'G',0);this.fword(n,'G')}else if(t>n.t+this.W.g+.03){n.s=2;this.combo=0;this.cM++;this.dn(2.6);sfx('stir',.3);if(this.g<=0)this.fail()}}
      else if(n.ty==='ges'){if(t>n.t+this.W.g+.1){n.s=2;if((this.gn=(this.gn||0)+1)<=4&&!this.gh)continue;this.combo=0;this.cM++;this.dn(2.4);if(this.g<=0)this.fail()}}
      else if(n.ty==='mash'){this.drawMash(n,t);if(t>n.e+.10){const r=(n.c0||0)/this.need(n);if(r>=.5){n.s=1;n.part=Math.min(1,r);this.gain(n,r>=1?'P':'G',99)}else{n.s=2;this.combo=0;this.cM++;this.dn(5);sfx('stir',.5);if(this.g<=0)this.fail()}this.st.onMashEnd&&this.st.onMashEnd(this,n,r)}}
      else if(n.ty==='ear'){if(t>n.t-1.2){let a=0,b=0;for(const p of this.ptr.values()){if(p.x<V.w/2)a=1;else b=1}this.earOn+=(((a+b)/2)-this.earOn)*(1-Math.exp(-dt*18));n.ab=[a,b];if(t>n.t){n.acc=(n.acc||0)+(a&&b?dt:0)}if(t>=n.e){n.s=1;const r=n.acc/(n.e-n.t);if(a&&b){this.gain(n,r>.6?'P':'G',99)}else{this.lose(n,-1,2.2);n.s=2}this.st.onBoom&&this.st.onBoom(this,a&&b)}}}}
    this.st.drawOther&&this.st.drawOther(this,t,dt)}
  get stx(){return this.st}
}
const DR=[[0,-1],[0,1],[-1,0],[1,0]]; // 上 下 左 右（畫面座標）
const isN=n=>n.g===1&&(n.ty==='tap'||n.ty==='hold'); // 叫號
const ST=[[1,1,1],[1,.80,.36],[1,.70,.86],[.74,1,.66],[.84,.78,1.15]]; // 小羊顏色：點 長按 滑 搓
const P_grit=(P,v)=>{if(P)P.gT=v};
