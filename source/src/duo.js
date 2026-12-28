// 雙人：同一床人，一人指揮一半。各自算羊、共用一個月亮；大羊要兩個人一起點；中間的縫線會移動；舊收藏的淺眠譜才換邊
import {V} from './gl.js';
import {emit,im,plate,AT} from './fx.js';
import {sfx,songT} from './audio.js';
import {sung} from './melody.js';
import {cl,sm,mix} from './rig.js';
import {Game} from './play.js';
export const WHO=['me','ao'],WN=['莫眠','敖葉'];const PC=[[.42,.72,1.25],[1.3,.62,.26]],PL=[[.55,.82,1],[1,.70,.42]];
export class Duo extends Game{
  constructor(st,ch,mel,hard,ui,own,until=null){super(st,ch,mel,hard,ui,until);this.own=(own||[[0,2,0]]).map(o=>({t:this.bm.T(o[0]),d:o[1],s:o[2]}));if(this.own[0].t<=0)this.own[0].t=-99;
    this.D=[0,1].map(()=>({got:0,tot:0,combo:0,max:0,P:0,G:0,M:0,W:0,C:0}));const L_=this.N[this.N.length-1];this.last=st.set==='s5'&&L_&&L_.ty==='hold'&&L_.b===312?L_:null;
    for(const n of this.N){n.c=[0,0];n.sd=n.l===9?2:this.who(n.l,n.t);if(n===this.last)n.sd=2;for(const i of n.sd===2?[0,1]:[n.sd])this.D[i].tot+=this.w[n.ty]}
    this.lx=null;this.mi=0;this.oi=0;this.hint_=0;
    // 換邊：先喊、再換
    for(let i=1;i<this.own.length;i++){const a=this.own[i-1],b=this.own[i];if(a.s!==b.s){this.ev.push({t:b.t-2.5,f:()=>{this.ui.ready&&this.ui.ready()}},{t:b.t-1.35,f:()=>{this.ui.swap&&this.ui.swap(b.s)}})}else if(a.d!==b.d){const p=b.d>a.d?0:1;this.ev.push({t:b.t-.9,f:()=>{const P=st.P[1],o=plate(P.mouth(P._q||(P._q=P.dir.clone())),{});emit({k:'own'+(p^b.s),x:(st.bx?st.bx[a.d]:0)*.0+0,y:o.y-.23,s:.050,s1:.056,life:1.5,pop:1});sfx('swish',.35,1.3)}})}}
    this.ev.sort((x,y)=>x.t-y.t)}
  now(t){let r=this.own[0];for(const o of this.own)if(o.t-(o.s!==r.s?1.0:.45)<=t)r=o;return r}
  who(l,t){let r=this.own[0];for(const o of this.own)if(o.t<=t+.002)r=o;return(l<r.d?0:1)^r.s}
  hs(x,t){return(x<V.w/2?0:1)^this.now(t).s} // 手指在哪一半 → 是誰
  sc(i){const d=this.D[i];return d.tot?Math.round(500*d.got/d.tot):0}
  get score(){return this.D?this.sc(0)+this.sc(1):0}
  get herd(){if(!this.D)return 0;const a=(this.D[0].got/(this.D[0].tot||1)+this.D[1].got/(this.D[1].tot||1))/2;return cl(a**.62*1.03)}
  cred(n,q,w){for(const i of(n.gs??n.sd)===2?[0,1]:[n.gs??n.sd]){const d=this.D[i];d.got+=w;d[q]++;d.combo++;d.max=Math.max(d.max,d.combo)}}
  gain(n,q,e){super.gain(n,q,e);this.cred(n,q,this.w[n.ty]*(n.part||1)*(q==='P'?1:.62))}
  bad(i){const d=this.D[i];d.M++;d.combo=0}
  wrong(l,p){
    if(this.outside(this.other,p.t0,n=>n.ty==='co',p))return;
    super.wrong(l,p);const d=this.D[this.who(l,this.t)];d.W++;d.combo=0}
  catch(l,p,t){const a=this.caught;super.catch(l,p,t);if(this.caught>a&&l>=0)this.D[this.who(l,this.t)].C++}
  rubFx(L_,n,t,P){const a=this.got;super.rubFx(L_,n,t,P);const g=this.got-a,d=this.D[n.sd];if(g>0)d.got+=g;if(n.s===1){d.P++;d.combo++;d.max=Math.max(d.max,d.combo)}}
  down(id,x,y,ts){const t=this.judgeTime??songT(ts);if(!this.dead&&this.run){
      const c=this.near(this.other,t,n=>n.ty==='co'&&!n.s&&n.t<=t+this.hitWindow&&t<=this.deadline(n),this.chordWindow);
      if(c){const sd=this.hs(x,t);this.ptr.set(id,{id,x,y,x0:x,y0:y,l:-1,t0:t,h:[[t,x,y,-1]],used:true,rd:0,rx:x,rt:t,rn:0});if(!c.c[sd])this.coTap(c,sd,t);return}
      if(t>=this.coHit&&t-this.coHit<=.085&&!this.N.some(n=>!n.s&&Math.abs(n.t-t)<=this.hitWindow))return;
      if(this.last&&this.last.s===3&&!this.last.detached&&this.legacyHold){this.ptr.set(id,{id,x,y,x0:x,y0:y,l:-1,t0:t,h:[[t,x,y,-1]],used:true,rd:0,rx:x,rt:t,rn:0});return}}
    super.down(id,x,y,ts)}
  // 指揮手勢：兩邊都要揮
  gesHit(n,p,e,t){const sd=this.hs(p.x0,t);if(n.c[sd])return;n.c[sd]=t;this.gh=1;const x=(sd^this.now(t).s?1:-1)*.24;emit({k:'ring',x,y:-.32,s:.04,s1:.12,life:.3,c:PL[sd]});if(n.c[0]&&n.c[1]){n.s=1;this.gain(n,Math.abs(e)<.1?'P':'G',99);this.st.onGes&&this.st.onGes(this,n)}else sfx('swish',.25,1.4)}
  coTap(n,sd,t){this.secondFinger(n,t);this.coHit=t;const e=t-n.t,q=Math.abs(e)<=this.W.p*1.15?'P':'G';n.c[sd]=t;n.q=n.q||['',''];n.q[sd]=q;this.er.push(e);if(this.er.length>30)this.er.shift();const C=this.coAt(),s=sd^this.now(t).s?1:-1;emit({k:'burst',x:C[0]+s*.07,y:C[1],s:.03,s1:.08,life:.2,c:PL[sd]});sfx('peg',.6,1.2,s*.4);if(n.c[0]&&n.c[1])this.coBoom(n)}
  coAt(){const st=this.st;if(st.lanes.length===3){const b=this.ball(st.P[1],{},1);return[b.x,b.y+.03]}return st.co||[0,.04]}
  coBoom(n){
    sung(this,n,Math.max(songT(),n.t));
    n.s=1;const P=n.q[0]==='P'&&n.q[1]==='P',C=this.coAt(),st=this.st;this.gain(n,P?'P':'G',99);st.P.slice(0,this.lanes.length).forEach((p,i)=>{setTimeout(()=>{p.puff(1.1);this.word(i,P,1.05)},i*28);const k=this.lanes[i].k;if(k!=='yao')this.part(n,i,.63,.60)});sfx('popbig',.55);sfx('gold',.45);if(P)sfx('spark',.3);this.kick=Math.max(this.kick||0,.8);
    emit({k:'burst',x:C[0],y:C[1],s:.07,s1:.22,life:.32,c:P?[1,.86,.42]:[1,1,1]});emit({k:'ring',x:C[0],y:C[1],s:.08,s1:.42,life:.5,c:[1,.9,.6]});for(let i=0;i<20;i++){const a=Math.random()*6.28,v=.25+Math.random()*.5;emit({k:i%3?'star':'feather',x:C[0],y:C[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v+.15,g:.5,dr:1.2,s:i%3?.014:.024,r:a,vr:(Math.random()-.5)*7,life:.7+Math.random()*.4,c:i%2?PL[0]:PL[1]})}
    for(const s of[-1,1])emit({k:s<0?'pa4':'pa5',x:C[0]+s*.06,y:C[1]+.12,vx:s*.42,vy:.05,s:.075,s1:.04,r:s*.3,vr:s*2,life:.6,a:.9});const u=(V.w*.5/V.w*2-1)*V.a/V.S+V.X,v=(1-34/V.h*2)/V.S+V.Y;emit({k:'sh3',x:C[0],y:C[1],tx:u,ty:v,arc:.10,s:.10,s1:.03,vr:2,life:.62,fo:.16,c:[1.3,1.18,.82]});emit({k:P?'team':'bothg',x:C[0],y:C[1]-.18,vy:.05,s:.052,s1:.060,life:.8,pop:1});st.onCo&&st.onCo(this,n)}
  others(t,dt){for(const n of this.other){if(n.s||n.t>t)continue;const end=n.ty==='co'?this.deadline(n)+this.queueGrace:n.t+this.W.g+.07;if(t<end)continue;
      if(n.ty==='co'){const a=n.c[0],b=n.c[1];if(a||b){const i=a?0:1;n.gs=i;n.s=1;this.gain(n,'G',99);this.bad(1-i);this.looseGroup(n,1-i);this.breakStreak();this.dn(this.hard?3.4:2.2);const C=this.coAt();emit({k:'miss'+(1-i),x:C[0],y:C[1]-.12,vy:-.03,s:.046,life:1.1,pop:1});emit({k:'sh4',x:C[0],y:C[1]+.05,vx:(i^this.now(t).s?-1:1)*.35,vy:.3,g:1.1,s:.10,vr:5,life:.95,c:[1,.90,.55]});sfx('boing',.5)}else{n.s=2;this.cM++;this.countTiming(n);this.breakStreak();this.dn(this.hard?6:4);const C=this.coAt();emit({k:'sh4',x:C[0],y:C[1]+.05,vy:.25,vx:.05,g:1.1,s:.10,vr:4,life:.95,c:[1,.90,.55]});this.looseGroup(n,0);this.looseGroup(n,1)}if(this.g<=0)this.fail()}
      else if(n.ty==='ges'&&(n.c[0]||n.c[1])){const i=n.c[0]?0:1;n.gs=i;n.s=1;this.gain(n,'G',99);this.bad(1-i);this.looseGroup(n,1-i);this.dn(1.2)}}
    super.others(t,dt)}
  update(dt){super.update(dt);const t=this.t;
    // 漏掉的算到該負責的人頭上
    for(let i=this.mi;i<this.N.length;i++){const n=this.N[i];if(n.t>t+.5)break;if(n.s===2&&!n.mc){n.mc=1;for(const j of n.sd===2?[0,1]:[n.sd])this.bad(j)}if(i===this.mi&&(n.s===1||n.mc))this.mi++}
    if(!this.watch)this.draw(t,dt)}
  // ---- 畫面 ----
  drawUnder(t,dt){const o=this.now(t),st=this.st,x=st.bx?st.bx[o.d]:0;if(this.lx==null)this.lx=x;this.lx+=(x-this.lx)*(1-Math.exp(-dt*6));this.sw=(this.sw??o.s)+((o.s)-(this.sw??o.s))*(1-Math.exp(-dt*5));const wob=Math.abs(x-this.lx),y1=st.ly??.0;
    for(const i of[0,1]){const h=mix(i,1-i,this.sw),X=mix(-.50,.50,h);im({k:'dot',x:X,y:-.55,s:.36,sx:.55,a:.15,c:PC[i],add:1});im({k:'dot',x:X,y:-.05,s:.30,sx:.40,a:.10,c:PC[i],add:1})}
    const L=(1+y1)/2,rr=Math.sin(t*9)*wob*.12,f=1-2*this.sw;for(const s of[-1,1]){const c=[0,1,2].map(i=>mix(PC[0][i],PC[1][i],.5+.5*s*f));im({k:'white',x:this.lx+s*.0125,y:-1+L,s:L,sx:.0045/L,r:rr,a:.62,c});im({k:'dot',x:this.lx+s*.055,y:-1+L*.8,s:L*.9,sx:.12/L,a:.20,c,add:1})}im({k:'seam',x:this.lx,y:-1+L,s:L,r:rr,a:.80,sx:.36/L})}
  draw(t){const st=this.st;for(const n of this.other){if(n.ty!=='co'||n.s)continue;const r=n.t-t;if(r>this.AP)break;if(t>this.deadline(n))continue;const w=Math.min(1,1-r/this.AP),C=this.coAt(),z=.100*(.84+.16*w),y=mix(this.top+.06,C[1]+.075,w),x=C[0],al=sm(0,.05,w),k=sm(this.AP*.92,this.AP*.66,r),sw=Math.sin(t*2.1)*.09*sm(0,.2,r),flip=this.now(t).s;
      im({k:'dash',x,y:C[1],s:.118,r:t*.9,a:k*.9});for(const i of[0,1]){const s=(i^flip)?1:-1,on=n.c[i];im({k:'half',x,y:C[1],s:.128,r:s>0?0:Math.PI,a:k*(on?1:.62),c:on?[1,1,1]:PL[i]});if(!on)im({k:'arrow',x:x+s*(.205+.012*Math.sin(t*10)),y:C[1],s:.026,r:s>0?Math.PI/2:-Math.PI/2,a:k*.9,c:PL[i]})}
      if(r<.75)im({k:'ring',x,y:C[1],s:.118*(1+cl(r/.75)*1.3),a:sm(.75,.45,r),c:Math.abs(r)<.07?[1,1,1]:[1,.9,.6]});
      im({k:'dot',x,y:y+z*.8,s:z*2.7,a:al*.5,c:[.03,.02,.08]});const op=.45+.55*sm(-.02,.13,r);for(const s of[-1,1])im({k:s<0?'pa4':'pa5',x:x+s*z*.80+Math.sin(sw)*z,y:y+z*(.25+1.05*op),s:z*1.0*op,r:-sw*.8-s*.16,a:al*(op>.5?1:0)});
      if(n.golden)im({k:'dash',x,y,s:z*1.29,r:-t*.88,c:[1,.79,.2],a:al});
      im({k:'sh2',x,y,s:z*1.12,r:sw*.6+(r<=0?Math.sin(t*26)*.05:0),a:al,c:[1.3,1.18,.82]});if(r<1.25)im({k:'both',x,y:C[1]-.185,s:.050*(1+.05*Math.sin(t*14)),a:sm(1.25,1.0,r)})}}
}
