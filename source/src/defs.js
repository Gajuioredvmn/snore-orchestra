// 五個樂章的規則與演出
import {T,V,over} from './gl.js';
import {L,LC} from './people.js';
import {polyPath,cl,sm,mix} from './rig.js';
import {unview,bg,loadProps} from './stage.js';
import {plate,emit,im,Prop,SP,nums} from './fx.js';
import {sfx,voice,snore,AU} from './audio.js';
const Q=new T.Vector3(),Q1=new T.Vector3(),q0={x:0,y:0},_m=new T.Matrix4(),_m2=new T.Matrix4(),_e=new T.Euler();
// 點哪個人：離誰的身體路線最近
const byPath=(st,wy=.8)=>{const pts=st.P.slice(0,st.lanes.length).map((p,i)=>{const a=[];for(let k=0;k<=8;k++){st.path(i,k/8,Q);a.push(plate(Q,{}))}a.push(plate(p.nose(Q),{}),plate(p.top(Q),{}));return a});return(x,y)=>{const[u,v]=unview(x,y);let b=0,m=9;pts.forEach((a,i)=>{for(const p of a){const d=Math.hypot(p.x-u,(p.y-v)*wy);if(d<m){m=d;b=i}}});return b}};
const pop=(st,k=1)=>{const o=plate(Q.set(-.27+(Math.random()-.5)*.12,-.42,.98),{});emit({k:'corn',x:o.x,y:o.y,vx:(Math.random()-.5)*.95*k,vy:(.75+Math.random()*.65)*k,g:1.9,s:.017+Math.random()*.013,r:Math.random()*6,vr:(Math.random()-.5)*14,life:1.25+Math.random()*.4,fo:.2})}; // 爆米花噴出來
const own=pre=>(k,C)=>[C[pre+k]];
const basic=(st,set)=>{st.S=set;st.P=st.lanes.map(k=>set.by[k]);st.path_=st.P.map((p,i)=>polyPath(set.m.paths[st.lanes[i]]));st.path=(i,u,o)=>st.path_[i](u,o);st.lump=()=>{};st.qs=st.P.map(p=>p.cl[0]);st.quilt=i=>st.qs[i]&&st.qs[i].dent?st.qs[i]:null;st.pick=byPath(st)};
const ringCue=(g,n,x,y,s,c)=>{const r=n.t-g.t,a=sm(g.AP*.72,g.AP*.5,r)*(r>-.12?1:0);if(a<=0)return;const k=1+cl(r/.62,0,1.6)*1.5;im({k:'dash',x,y,s,r:g.t*1.4,a:a*.9,c});im({k:'ring',x,y,s:s*k,a:a*sm(1.1,.3,r)*.95+.05*a,c:Math.abs(r)<.07?[1,1,1]:c})};
export const DEF={
 // ---------------- 山屋 ----------------
 1:{set:'s1',song:1,lanes:['fan','zhen','xia'],tx:[-.30,0,.30],bx:[0,-.155,.155],ly:.06,name:'山屋通鋪',mv:'第一樂章',tune:'莫札特〈小夜曲〉',amb:'hut',ambG:1,o:{safe:[-.435,.435,-.74,.88],own:own('quilt_')},light:[1,.62,0],bpm:60,moonAt:[.009,.815,.063],
  singer:(b,m)=>m>=83?2:m>=78?1:0,init:basic,
  ev:g=>[[72,()=>g.ui.dim(.45)],[84,()=>g.ui.dim(1)],[33.6,()=>g.ui.zz(0)],[62.2,()=>g.ui.zz(1)],[101.6,()=>g.ui.zz(2)],[133.8,()=>g.ui.zz(0)],[166,()=>g.ui.zz(1)]]},
 // ---------------- 末班車 ----------------
 2:{set:'s2',song:2,lanes:['lai','cai','du','ke'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'末班區間車',mv:'第二樂章',tune:'宜蘭民謠〈丟丟銅仔〉',amb:'train',ambG:1.15,o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1],rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.75,.78,0],bpm:92,
  singer:(b,m)=>{m=b>=108?m-2:m;return m>=69?(b%28<14?2:3):m>=67?2:m>=64?1:0},
  init(st,set){basic(st,set);st.S=set;st.sw=0;st.sv=0;st.tun=0;st.lean=0;st.lv=0;st.spd=1;st.dist=0;bg.u.win.value=1;
    loadProps().then(d=>{st.straps=[-.98,-.60,-.20,.20,.60,.98].map(x=>{const p=new Prop(d,'strap');p.u.VP.value=set.P[0].h.u.VP.value;p.mesh.visible=true;p.x0=x;over.add(p.mesh);return p})})},
  tick(st,t,dt,bt,g){ // 車廂：前進、過彎、隧道
    st.spd+=((st.stop?0:1)-st.spd)*(1-Math.exp(-dt*(st.stop?1.1:.8)));st.dist+=dt*st.spd*.55;const u=bg.u;u.ride.value.set(st.dist,st.tun>.5?1:0,.05+.03*Math.sin(st.dist*.05),Math.sin(t*1.3)*.002);u.win.value=(1-bg.u.mask.value)*(1-st.sta||0);
    let tg=0;if(g)for(const w of g.SW){const r=w.t-t;if(r<.42&&r>-.85)tg=-w.dir*sm(.42,.05,r)*sm(-.85,-.45,r)}st.lv+=((tg-st.lean)*60-st.lv*9)*dt;st.lean+=st.lv*dt;V.lean=st.lean*.055;const j=st.spd*(Math.pow(Math.max(0,Math.sin(st.dist*24)),18)*.0032);V.jolt=j;
    if(st.straps)st.straps.forEach((p,i)=>{_m.makeRotationY(st.lean*.55+Math.sin(t*2.6+i*.8)*.05*st.spd);_m.setPosition(p.x0,-.78,2.955);p.set(_m)});
    // 隧道燈一格一格掃過
    const S=L.spotC.value;if(st.tun>.01&&g){const f=(bt%1+1)%1;L.spot.value.set(mix(2.6,-2.6,f),-.2,1.35,.95);S.set(1.9,1.0,.36,2.1*st.tun*sm(0,.12,f)*sm(1,.86,f))}else if(st.bell&&g){const f=Math.floor(bt)%2;L.spot.value.set(f?1.3:-1.3,-.2,1.5,1.5);S.set(1.6,.10,.06,.9*(1-((bt%1+1)%1)))}else S.w*=.8},
  ev:g=>[[26,()=>g.ui.zz(0)],[32.2,()=>g.ui.say('car_s1')],[43.8,()=>{}],[58.5,()=>g.ui.zz(1)],[69.5,()=>g.ui.say('car_s2')],[72,()=>{g.st.bell=1;sfx('tick',.0)}],[76,()=>{g.st.bell=0;g.st.tun=1;g.ui.light([.10,.10,0]);g.ui.say('me_b4');sfx('swish',.9,.6)}],[104,()=>{g.st.tun=0;g.ui.light([.75,.78,0]);sfx('horn',.7)}],[120.5,()=>g.ui.zz(3)],[134.5,()=>g.ui.zz(2)],[152,()=>{g.st.stop=1}]]},
 // ---------------- 教召 ----------------
 3:{set:'s3',song:3,lanes:['hu','meng','fang','yao'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'教召寢室',mv:'第三樂章',tune:'葛利格〈山大王的宮殿〉',amb:'barrack',ambG:1,moonAt:[-.157,.799,.045],o:{safe:[-.462,.462,-.93,.88],amp0:.16,wid:.32,lw:1.7,own:(k,C)=>k==='yan'?[]:[C['quilt_'+k]],side:[1,-1,1,-1,1],rm:.54,fab:n=>n==='bust_yan'?1:1},light:[1.05,.5,0],bpm:52,g0:48,
  singer:(b,m,h)=>m<47?0:m<59?(b%8<4?0:1):1,tr:[0,0,0,0],
  init(st,set){basic(st,set);st.S=set;st.yan=set.by.yan;st.bust=set.C.bust_yan;st.yx=0;st.yz=.24;st.up=0;st.sleep=0;st.tx=0;st.beam=0;st.sp=new T.Vector3(0,0,.5);st.C=st.P.map((p,i)=>{const a=new T.Vector3();p.mouth(a);st.path(i,.72,Q);return a.lerp(Q,.42)});st.yan.wT=0},
  haz(h,N,B){ // 找沒有音符的床來照
    const o=[],n=N.filter(n=>n.ty!=='foot'),free=(a,b)=>[0,1,2,3].filter(l=>!n.some(x=>x.l===l&&x.b+x.d>a-.6&&x.b<b+.6));let last=-1;for(const[a,b]of h?[[20,27],[28,35],[36,51],[52,59],[60,67],[68,75],[76,83],[84,91],[92,99],[100,107],[108,115],[116,123],[124,131],[132,139],[140,147]]:[[20,35],[36,51],[52,67],[68,83],[84,99],[100,115],[116,131],[132,147]]){const f=free(a,b);if(!f.length)continue;const l=f.find(x=>x!==last&&x!==3)??f[0];last=l;o.push([a,b,l])}for(const a of[150,154,166,170,182,186])o.push([a+.30,a+1.72,9]);return o},
  tick(st,t,dt,bt,g){const y=st.yan;let H=null,nx=null;if(g){for(const h of g.haz){if(t>h.t0-.55&&t<h.t1){H=h;break}}}
    let tx=Math.sin(t*.7)*.5,on=0;if(H){on=sm(H.t0-.5,H.t0,t)*sm(H.t1+.05,H.t1-.2,t);if(H.l===9){tx=0;st.sp.lerp(Q.set(0,-3.4,.4),1-Math.exp(-dt*16))}else{const c=st.C[H.l];tx=c.x*.55;st.sp.lerp(c,1-Math.exp(-dt*9))}}else st.sp.lerp(Q.set(Math.sin(t*.8)*.9,.8+Math.sin(t*.5)*1.6,.45),1-Math.exp(-dt*3));
    if(st.up||st.sleep)tx*=.4;if(st.sleep)on=0;st.beam+=(on-st.beam)*(1-Math.exp(-dt*12));st.yx+=(tx-st.yx)*(1-Math.exp(-dt*3.2));const up=st.up;st.yz+=((up?1.52*up:(st.sleep?.98:.24+.08*st.beam))-st.yz)*(1-Math.exp(-dt*(up?16:st.sleep?2.2:6)));
    (y.wo||(y.wo=new T.Vector3())).set(st.yx,0,st.yz+(st.yz<.36?Math.abs(Math.sin(t*5))*.022:0));if(st.bust)st.bust.u.M.value.makeTranslation(y.wo.x,y.wo.y,y.wo.z);
    const S=L.spotC.value,all=H&&H.l===9;L.spot.value.set(st.sp.x,st.sp.y,.45,all?.2:.60);S.set(1.7,1.42,.92,all?0:1.5*st.beam);bg.u.fl.value=0;
    if(st.beam>.02&&g){const a=plate(Q.set(st.yx+.34,-3.62,1.74+Math.max(0,st.yz-.1)*.3),{}),b=plate(Q1.set(st.sp.x,st.sp.y,.45),{}),dx=b.x-a.x,dy=b.y-a.y,l=Math.hypot(dx,dy);if(!all)im({k:'beam',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:l/2*1.04,sx:.62,r:Math.atan2(dy,dx)-Math.PI/2,a:.30*st.beam,c:[1,.9,.62],add:1});else{im({k:'dot',x:st.yx+.03,y:a.y+.02,s:.9*st.beam,a:.85*st.beam,c:[1,.95,.8],add:1});im({k:'dot',x:st.yx+.03,y:a.y+.02,s:.22,a:st.beam,c:[1,1,1],add:1})}}
    if(g)for(const h of g.haz)if(h.l===9&&t>h.t0-.45&&t<h.t1)im({k:'fake',x:Math.sin(t*60)*.004,y:-.37,s:.105*(1+.10*Math.exp(-Math.max(0,t-h.t0+.45)*9)),a:sm(h.t0-.45,h.t0-.32,t)*sm(h.t1,h.t1-.12,t)});
    if(g)for(const h of g.haz)if(h.l!==9&&t>h.t0&&t<h.t1){const p=st.P[h.l],o=plate(p.mouth(Q),{});im({k:'no',x:o.x,y:o.y-.115,s:.044*(1+.06*Math.sin(t*9)),a:.95*sm(h.t0,h.t0+.2,t)})}},
  onCaught(g,l){const st=this,i=(Math.random()*2|0)+1;st.up=1;st.yan.wake=1;st.yan.wT=1;st.yan.mood=1;g.ui.say('yan_got'+i,'yan');sfx('torch',.8);g.kick=1.2;g.ui.shout('被抓到了！');for(let k=0;k<4;k++)st.P[k].miss(.7);setTimeout(()=>{st.up=0;st.yan.wT=0},1250)},
  onHit(g,n){if(n.l===2){const o=plate(this.path(2,.42,Q),{});for(let i=0;i<5;i++)emit({k:'puff',x:o.x+(Math.random()-.5)*.05,y:o.y,vx:(Math.random()-.5)*.16,vy:.05+Math.random()*.10,dr:1.5,s:.020,s1:.055,life:.8,a:.5,c:[.93,.86,.42],r:Math.random()*6})}},
  onRub(g,i,s){sfx('grind',.55,.9+Math.random()*.25,.35);const p=this.P[i];p.yv+=s*1.1;const o=plate(p.mouth(Q),{});emit({k:'white',x:o.x+(Math.random()-.5)*.05,y:o.y,vx:s*.2,vy:.12,g:.7,s:.004,life:.35,c:[1,.95,.8]})},
  ev:g=>[[19.2,()=>g.ui.say('yan_q3','yan')],[34.6,()=>g.ui.zz(1)],[51.2,()=>g.ui.say('yan_q1','yan')],[74.6,()=>g.ui.zz(2)],[83.0,()=>g.ui.say('yan_q5','yan')],[114.8,()=>g.ui.say('yan_q4','yan')],[131.6,()=>g.ui.say('yan_yawn','yan')],[188,()=>{g.st.sleep=1;g.st.yan.lidT=0;g.st.yan.sT=.4}],[190,()=>g.st.yan.puff(1)],[192,()=>g.st.yan.puff(1)],[196,()=>g.st.yan.puff(1)],[198,()=>{g.st.yan.puff(1.2);snore('yan',35,{g:1})}]]},
 // ---------------- 老家 ----------------
 4:{set:'s4',song:4,wx:['baby'],lanes:['ba','ma','jie','dog'],tx:[-.39,-.20,.20,.39],co:[0,.02],ly:-.06,name:'老家客廳',mv:'第四樂章',tune:'老約翰・史特勞斯〈拉德茨基進行曲〉',amb:'home',ambG:1,o:{dg:.46,safe:[-.462,.462,-.80,.86],amp:{quilt:.125},wid:1.24,lw:6.0,own:(k,C)=>k==='baby'?[C.quilt_baby]:[],side:[1,-1,1,-1,1],rm:.54,fab:n=>n==='quilt'?.7:0},light:[1.1,.72,0],bpm:80,ap:1.0,
  singer:(b,m)=>m>=86?2:m>=78?1:0,tr:[0,0,0,0],
  init(st,set){st.S=set;st.P=st.lanes.map(k=>set.by[k]);st.baby=set.by.baby;const q=st.q=set.C.quilt,X=[-.84,-.28,.28,.84];st.path_=st.lanes.map(k=>polyPath(set.m.paths[k]));st.path=(i,u,o)=>st.path_[i](u,o);st.lump=()=>{};st.qs=[q];st.quilt=()=>q;st.feet=['ba','ma','jie','dog'].map((k,i)=>['L','R'].map((s,j)=>({c:set.C[`foot_${k}_${s}`],x:X[i]+(j?.098:-.098),s:j?1:-1,a:0,v:0})));st.pick=byPath(st);st.nex=0;st.fw=0;st.foots=plate(Q.set(0,-1.66,.05),{});
    loadProps().then(d=>{st.mit=[-1,1].map(s=>{const p=new Prop(d,'mitt');p.u.VP.value=set.P[0].h.u.VP.value;p.s=s;p.mesh.material.side=2;p.u.em.value=.12;over.add(p.mesh);return p})});bg.u.tv.value=1;bg.u.win.value=.9;bg.u.ride.value.set(0,2,0,0)},
  tick(st,t,dt,bt,g){let br=0;for(const p of st.P)br=Math.max(br,p.inh);st.q.u.br.value=.35+.2*Math.sin(bt*.8)+br*.5;
    if(g){const k=1-Math.exp(-dt*16);g.clapL+=(0-g.clapL)*k;g.clapR+=(0-g.clapR)*k}const id=Math.max(0,Math.sin(bt*Math.PI/2))*.03;
    st.feet.forEach((f2,i)=>f2.forEach(f=>{const c=g?(i<2?g.clapL:g.clapR):0,tg=-f.s*(c*.155)+f.s*(.05+id*(1-c));f.v+=((tg-f.a)*420-f.v*24)*dt;f.a+=f.v*dt;_m.makeTranslation(f.x,-1.25,.05).multiply(new T.Matrix4().makeRotationY(f.a)).multiply(new T.Matrix4().makeTranslation(-f.x,1.25,-.05));f.c.u.M.value.copy(_m)}));
    const e=g?g.earOn:0;if(st.mit)for(const p of st.mit){const v=e>.02||st.earShow>.02;p.mesh.visible=v;if(v){const f=1-e;_m.makeTranslation(p.s*(1.20+f*1.5),-.46-f*.5,.06+f*.5).multiply(_m2.makeRotationZ(p.s*f*-.5)).scale(Q1.set(-p.s*2.5,2.5,2.5));_m.premultiply(st.baby.h.u.M.value);p.set(_m)}}
    // 煙火閃光
    st.fw*=Math.exp(-dt*4.2);const s=bg.u.strobe.value;s.set(st.fc?st.fc[0]:1,st.fc?st.fc[1]:.6,st.fc?st.fc[2]:.3,st.fw*(1-bg.u.mask.value*.7));L.amb.value.set(s.x,s.y,s.z).multiplyScalar(st.fw*.55)},
  flash(c,v=1){this.fc=c;this.fw=v},
  drawOther(g,t,dt){const f=this.foots;let ear=0;for(const n of g.other){if(n.s)continue;const r=n.t-t;if(n.ty==='foot'&&r<1.3&&r>-.2){if(n.k===2){for(const s of[-1,1])ringCue(g,n,s*.24,f.y+.0,.060,[1,.72,.3])}else ringCue(g,n,g.D?((n.sd^g.now(n.t).s)?.24:-.24):0,f.y,.060,g.D?(n.sd?[1,.70,.42]:[.55,.82,1]):[.8,.92,1])}
      if(n.ty==='ear'&&r<1.9){ear=1;const b=plate(this.baby.h.pt(0,.05,.6,Q),{}),k=sm(1.9,1.4,r);if(!this.earT){this.earT=1;g.ui.say('me_d8');g.ui.cam({z:1.5,x:b.x*.6,y:b.y*.55},.5);sfx('fuse',.9)}im({k:'ear',x:b.x,y:b.y+.20,s:.040*(1+.05*Math.sin(t*20)),a:k});for(const s of[-1,1]){const on=n.ab&&n.ab[s<0?0:1];im({k:'dash',x:b.x+s*.215,y:b.y-.04,s:.075,a:k*(on?.35:1),c:on?[.5,1,.5]:[1,.45,.35],r:t*2*s})}
        // 引信火花往砲上爬
        const p=cl((t-n.t+1.4)/(n.e-n.t+1.4)),x=mix(-.40,.40,p),y=b.y+.34+.02*Math.sin(p*18);for(let i=0;i<14;i++){const u=i/13;if(u>p)im({k:'white',x:mix(-.40,.40,u),y:b.y+.34+.02*Math.sin(u*18),s:.004,sx:4.,c:[.75,.6,.4],a:k*.9})}im({k:'star',x,y,s:.018+Math.random()*.014,r:Math.random()*6,c:[1,.8,.3],add:1});if(Math.random()<.6)emit({k:'star',x,y,vx:(Math.random()-.5)*.3,vy:Math.random()*.25,g:.8,s:.006,life:.35,c:[1,.75,.3],add:1})}}
    if(!ear&&this.earT){this.earT=0}},
  onBoom(g,ok){sfx('boom0',1);sfx('cracker',.6);g.kick=1.6;this.flash([1.4,.8,.4],2.4);emit({k:'BOOM',x:0,y:.30,s:.085,s1:.13,life:.8,pop:1,r:-.08});g.ui.cam({z:1,x:0,y:0},.7);g.ui.shake();for(let i=0;i<26;i++){const a=Math.random()*6.28,v=.3+Math.random()*.7;emit({k:'star',x:.3,y:.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.6,dr:1.4,s:.014,r:a,vr:5,life:.9,c:[[1,.5,.3],[1,.9,.4],[.6,.9,1],[1,.5,.8]][i%4],add:1})}if(ok){this.baby.sT=1;setTimeout(()=>this.baby.sT=0,2500);g.ui.good('寶寶沒醒！')}else{const b=this.baby;b.cT=1;b.wake=.0;sfx('cry',.9);g.ui.shout('寶寶哭了！');for(const p of this.P)p.miss(1);setTimeout(()=>b.cT=0,2600)}},
  footWord(n,q){const f=this.foots;if(n.k===2){for(const s of[-1,1])emit({k:'PA',x:s*.24,y:f.y+.05,vy:.18,dr:2,s:.050,s1:.062,r:s*-.12,life:.5,pop:1});this.flash([1.2,.8,.45],.35)}else emit({k:'pa',x:(Math.random()-.5)*.2,y:f.y+.05,vy:.16,dr:2,s:.034,life:.45,pop:1})},
  ev:g=>{const F=(b,c)=>[b,()=>{g.st.flash(c,.9);sfx('boom1',.28,.8+Math.random()*.5,.5)}];return[[47.0,()=>g.ui.tip('大家用腳掌打拍子<br><em>一隻手指</em>點',2.6)],[72.5,()=>g.ui.tip('大聲！<em>兩隻手指</em>一起',2.4)],[88.6,()=>g.ui.zz(0)],[127.4,()=>g.ui.zz(1)],[143,()=>g.ui.zz(2)],F(164,[1,.5,.8]),F(172,[.5,.9,1]),F(180,[1,.85,.4]),F(188,[.7,.6,1]),[207.5,()=>g.ui.zz(1)],[239.5,()=>g.ui.zz(0)],F(276,[1,.6,.3]),F(284,[.5,1,.7]),F(292,[1,.5,.6]),F(304,[1,.85,.4]),F(312,[.6,.8,1]),F(320,[1,.5,.9]),F(328,[.5,1,.8]),F(336,[1,.7,.3]),F(344,[1,.5,.5]),F(352,[1,.9,.5]),F(354,[.6,.8,1])]}},
 // ---------------- 音樂廳 ----------------
 5:{set:'s5',song:5,wsm:['ba','zhen','cai','xia','hu','baby','dog','yao','du','ma','fang','lai','yan'],lanes:['fan','meng','jie','ke'],tx:[-.385,-.135,.135,.385],co:[0,-.06],ly:-.20,name:'音樂廳',mv:'終樂章',tune:'貝多芬〈快樂頌〉',amb:'hall',ambG:1,o:{safe:[-.462,.462,-.92,.86],amp0:.11,wid:.25,own:(k,C)=>k==='yan'?[]:[C['quilt_'+k]],side:[1,-1,1,-1],rm:.54},light:[.8,.9,0],bpm:66,g0:52,
  singer:(b,m)=>b<36?0:m<=62?0:m<=64?1:m<=66?2:3,tr:[0,0,0,0],
  init(st,set){basic(st,set);st.S=set;const G=[['ba','zhen','cai'],['xia','hu','baby'],['dog','yao','du'],['ma','fang','lai']];st.grp=G.map(a=>a.map(k=>set.by[k]));st.all=set.P;st.act=0;st.rub=set.by.yao;const pk=st.pick;st.pick=(x,y,g)=>{if(g){if(g.t>g.bm.T(311))return 0;const r=g.lanes[3].a.find(n=>n.ty==='rub'&&n.s!==1&&n.s!==2&&n.t-g.t<1.2);if(r){const[u,v]=unview(x,y),o=plate(st.rub.mouth(Q),{});if(Math.hypot(u-o.x,v-o.y)<.17)return 3}}return pk(x,y)};st.gx=0;st.trail=[]},
  tick(st,t,dt,bt,g){const lv=st.lv0||0;for(let i=0;i<4;i++){const P=st.P[i];for(const[j,p]of st.grp[i].entries())if(j<lv)p.inh=P.inh*.85}const y=st.S.by.yan;y.rT=Math.sin(bt*Math.PI/4)*.03;
    if(st.trail.length){const T0=st.trail;for(let i=1;i<T0.length;i++){const a=T0[i-1],b=T0[i],k=1-(t-b[0])/.45;if(k>0)im({k:'dot',x:b[1],y:b[2],s:.034*k+.004,a:.75*k,c:[1,.8,.35],add:1})}while(T0.length&&t-T0[0][0]>.45)T0.shift()}},
  onHit(g,n,q){const lv=this.lv0||0;this.grp[n.l].forEach((p,j)=>{if(j>=lv)return;setTimeout(()=>{p.puff(.7);const o=plate(p.mouth(Q),{});emit({k:`w_${p.k}_0`,x:o.x,y:o.y+.03,vy:.14,dr:1.4,s:.022,life:.5,pop:1})},30+j*45)})},
  onSw(g,n){this.onHit(g,n)},onRub(g,i,s){sfx('grind',.55,.9+Math.random()*.25,.2);this.rub.yv+=s*1.3},
  onGes(g,n){const D=[[0,1],[0,-1],[-1,0],[1,0]][n.k];this.all.forEach((p,i)=>{p.puff(.8);p.yT=D[0]*.22;p.kv-=D[1]*.8;setTimeout(()=>p.yT=0,260)});g.kick=Math.max(g.kick||0,.5);for(let i=0;i<4;i++)snore(this.lanes[i],n.m+[-12,-5,0,4][i],{g:.55,pan:(i-1.5)*.35,dur:.42});emit({k:'ring',x:0,y:-.32,s:.05,s1:.5,life:.5,c:[1,.85,.45],add:1});for(let i=0;i<12;i++)emit({k:i%2?'star':'n1',x:(Math.random()-.5)*.8,y:-.2+Math.random()*.3,vx:D[0]*.4,vy:.25+D[1]*.2,dr:1.2,s:.014+Math.random()*.01,r:Math.random(),life:.8,c:[1,.86,.5]});sfx('spark',.2)},
  drawOther(g,t){const a=g.other.filter(n=>n.ty==='ges'&&!n.s&&n.t-t<1.5&&n.t-t>-.2).slice(0,3);a.forEach((n,i)=>{const r=n.t-t,R=[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],D=[[0,1],[0,-1],[-1,0],[1,0]][n.k],k=sm(1.5,1.1,r),z=i?.6:1;if(i===0){ringCue(g,n,0,-.32,.085,[1,.82,.35]);const p=Math.sin(t*12)*.008;im({k:'arrow',x:D[0]*p,y:-.32+D[1]*p,s:.062,r:R,a:k,c:[1,.95,.75]})}else im({k:'arrow',x:.0+.17*i,y:-.32-.13,s:.026*z,r:R,a:k*.7})})
    for(const p of g.ptr.values())if(p.h.length){const h=p.h[p.h.length-1];const[u,v]=unview(h[1],h[2]);if(g.other.some(n=>n.ty==='ges'&&Math.abs(n.t-t)<2.5))this.trail.push([t,u,v])}},
  ev:g=>[[0,()=>{g.st.lv0=0}],[2.2,()=>g.ui.say('me_e4')],[34.6,()=>g.ui.say('me_e5')],[36,()=>{g.st.lv0=1}],[68,()=>{g.st.lv0=2}],[130.6,()=>g.ui.say('me_e6')],[132,()=>{g.st.lv0=3;g.ui.light([.5,1.25,0])}],[204,()=>g.ui.tip('跟著箭頭，<em>揮！</em>',3)],[209.6,()=>g.ui.say('me_e7')],[304,()=>{g.ui.cam({z:1.06,x:0,y:0},4)}],[311.2,()=>g.ui.tip('按住……',1.6)],[314.4,()=>g.ui.tip('<em>放手吧，睡了</em>',2.4)]]},
 // ---------------- 安可一 圖書館 ----------------
 6:{set:'s6',song:6,lanes:['wen','bao','lun','tong'],tx:[-.37,-.125,.125,.37],co:[0,.02],ly:-.30,name:'圖書館',mv:'安可一',tune:'柴可夫斯基〈糖梅仙子之舞〉',amb:'lib',ambG:1,ap:1.0,o:{safe:[-.462,.462,-.80,.90],own:own('body_'),side:[1,-1,1,-1,1],bl:.30,rm:.54,fab:()=>1},light:[.52,.94,.26],bpm:62,
  hush:[[43.6,47.9],[51.6,55.9]],singer:(b,m)=>m<58?1:m<66?0:m<71?2:3,
  init(st,set){basic(st,set);st.S=set;st.J=set.by.jing;st.bust=set.C.bust_jing;st.jz=-.72;st.jv=0;st.up=0;st.pg=st.lanes.map(k=>{const c=set.C['page_'+k];return{c,pv:c&&c.pv,rz:(c&&c.rz||0)*Math.PI/180,t:-9,d:-1}});if(st.J){st.J.wake=0;st.J.mood=.5;st.J.wT=0}},
  tick(st,t,dt,bt,g){let h=0,on=0;if(g)for(const[a,b]of st.hush){const ta=g.bm.T(a),tb=g.bm.T(b);h=Math.max(h,sm(ta-.05,ta+.35,t)*sm(tb+.02,tb-.25,t));if(t>ta-.62&&t<tb-.15)on=1}
    if(g)g.hide=h;const up=st.up||on;st.jv+=((up?0:-.72)-st.jz)*150*dt-st.jv*17*dt;st.jz+=st.jv*dt;if(st.J){const J=st.J;(J.wo||(J.wo=new T.Vector3())).set(0,0,st.jz);if(st.bust)st.bust.u.M.value.makeTranslation(0,0,st.jz);if(!st.film){J.wake=up?1:0;J.lidT=up?.92:0;J.mood=1;J.look=[Math.sin(t*1.6)*.35*(up?1:0),-.25]}}
    if(h>.02&&st.J){const o=plate(st.J.mouth(Q),{});im({k:'shh',x:o.x+.20,y:o.y+.075,s:.058*(1+.04*Math.sin(t*22)),r:-.10,a:h})}
    for(const p of st.pg){if(!p.c||!p.pv)continue;const u=cl((t-p.t)/.34),e=u*u*(3-2*u),a=t-p.t<.36?(p.d<0?-Math.PI*e:-Math.PI*(1-e)):0,z=p.pv;p.c.u.M.value.makeTranslation(z[0],z[1],z[2]).multiply(_m.makeRotationZ(p.rz)).multiply(_m2.makeRotationY(a)).multiply(new T.Matrix4().makeRotationZ(-p.rz)).multiply(new T.Matrix4().makeTranslation(-z[0],-z[1],-z[2]))}},
  onFlick(g,n,D){const p=this.pg[n.l];p.t=g.t;p.d=D[0]||(D[1]<0?-1:1);if(g.bt>63.5&&g.bt<72.4)for(let i=0;i<4;i++)emit({k:'leaf',x:(Math.random()-.5)*.8,y:-.36+Math.random()*.1,vx:D[0]*(.3+Math.random()*.4),vy:.55+Math.random()*.5,g:.5,dr:.8,s:.024+Math.random()*.014,r:Math.random()*6,vr:(Math.random()-.5)*9,life:1.2+Math.random()*.6})},
  ev:g=>[[7.4,()=>g.ui.zz(1)],[23.6,()=>g.ui.zz(0)],[39.4,()=>g.ui.zz(3)],[43.0,()=>{g.ui.say('jing_q1','jing')}],[43.4,()=>g.ui.tip(g.hard?'羊躲起來了<br>看<em>鼻涕泡泡</em>點':'她在看！<br>照剛剛的拍子<em>繼續點</em>',2.6)],[51.0,()=>g.ui.say('jing_q'+(2+(Math.random()*3|0)),'jing')],[60.6,()=>g.ui.zz(2)],[62.9,()=>g.ui.tip('考前衝刺！<br><em>狂翻書</em>',2.2)],[78,()=>g.ui.zz(0)],[92,()=>g.ui.zz(3)]]},
 // ---------------- 電影院 ----------------
 7:{set:'s7',song:7,lanes:['yu','mi','bian','lei'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'電影院',mv:'安可二',tune:'羅西尼〈威廉・泰爾序曲〉',amb:'cine',ambG:.8,ap:1.0,o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1],bl:.62,rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.80,1,1],bpm:112,
  singer:(b,m)=>m<53?0:m<65?1:m<72?2:3,
  init(st,set){basic(st,set);st.S=set;st.fm=[1,.75,0];st.fL=.75;st.fM=0;st.ln=0;st.bx=0;st.lb=-1;st.film=1},
  // 銀幕的光：暴風雨閃爍、爆炸、牧場的夕陽、騎兵隊一拍一閃
  tick(st,t,dt,bt,g){const b=g?bt:-9,fl=.5+.5*Math.sin(t*47)*Math.sin(t*31.7);let l=.72+.05*fl,m=0,n=1;st.ln*=Math.exp(-dt*5.5);st.bx*=Math.exp(-dt*1.5);
    if(g){const B=Math.floor(b);if(B!==st.lb){if([4,9,15,18,20,22,27,31,35,37,39,48,52,64,68].includes(B)){st.ln=1;V.jolt=.004}st.lb=B}
      if(b<84){l=.40+.12*fl;m=0;if(b>72)l=mix(.40,.16,sm(72,79,b))}
      else if(b<114){m=.92+.05*Math.sin(t*1.3);l=.10}
      else if(b<206){const p=Math.pow(1-((b%1+1)%1),1.6),k=B%2;l=.26+.42*p*k;m=.34+.52*p*(1-k)}
      else{l=.95*sm(212,206.5,b)+.12;m=.05}}
    l+=st.ln*1.15;m+=st.bx*1.5;l+=st.bx*.25;if(!st.film){l=.0;m=0;n=1}if(st.film===2){l=.82;m=.08;n=1.15}
    st.fL+=(l-st.fL)*(1-Math.exp(-dt*(l>st.fL?40:13)));st.fM+=(m-st.fM)*(1-Math.exp(-dt*(m>st.fM?30:7)));st.fm[0]=n;st.fm[1]=st.fL;st.fm[2]=st.fM;
    const u=bg.u;u.beam.value.set(-.028,.905,Math.floor(b/2)*3.1,st.film===2?0:.20*(st.fL+st.fM)+(st.film?.04:0));u.beamC.value.set(.78*st.fL+1.05*st.fM,.92*st.fL+.62*st.fM,1.05*st.fL+.26*st.fM).multiplyScalar(1/(st.fL+st.fM+.001));V.jolt=st.bx*.010*Math.sin(t*71)},
  burst(k){for(let i=0;i<k;i++)pop(this,1.1)},
  onBlast(g,n){this.bx=1;this.ln=.8;g.kick=1;for(let i=0;i<14;i++)pop(this,1.25)},
  onMash(g,n,x,y){this.bx=Math.min(1.15,this.bx+.22);for(let i=0;i<3;i++)pop(this,1);const l=Math.random()*4|0,P=this.P[l];P.puff(.8);snore(this.lanes[l].k,[40,47,56,64][l]+[0,3,7,12][Math.random()*4|0],{g:.42,pan:g.pan(l)});if(Math.random()<.5)g.word(l,true,.75);sfx('corn'+(Math.random()*4|0),.55,.9+Math.random()*.3)},
  onMashEnd(g,n,r){if(r>=1){sfx('gold',.6);for(let i=0;i<22;i++)pop(this,1.5)}},
  ev:g=>[[9,()=>g.ui.say('nar_v1','film')],[25,()=>g.ui.say('nar_v2','film')],[32.5,()=>g.ui.say('nar_v3','film')],[37.4,()=>g.ui.tip('要爆炸了！<br>誰都聽不到，<em>狂點！</em>',2.0)],[73,()=>g.ui.say('nar_v4','film')],[88,()=>g.ui.zz(0)],[90.6,()=>g.ui.tip('兩個人靠在一起<br><em>兩邊都按住</em>',2.6)],[103,()=>g.ui.say('dan_q1','dan')],[133,()=>g.ui.zz(1)],[149,()=>g.ui.say('dan_q2','dan')],[165,()=>g.ui.zz(3)],[181,()=>g.ui.zz(2)],[197.6,()=>g.ui.tip('最後一次！<em>狂點！</em>',1.6)]]},
 // ---------------- 診所 ----------------
 8:{set:'s8',song:8,lanes:['hou','gan','guo','liu'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'安眠診所',mv:'安可三',tune:'貝多芬〈命運〉',amb:'clinic',ambG:.8,ap:1.05,nc:[0,.60,.285],spr:()=>nums(),o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1,1],bl:.28,rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.42,.68,1],bpm:176,
  singer:(b,m)=>m<54?1:m<65?0:m<72?2:3,
  init(st,set){basic(st,set);st.S=set;st.J=set.by.hao;st.jz=0;st.jv=0;st.fm=[1,1,0];st.fL=1;st.fM=0;st.dm=0;st.nl=0;st.bn=[0,0,0,0];st.film=0;st.kn=st.lanes.map(k=>{const c=set.C['shin_'+k];return{c,pv:c&&c.pv,a:0,v:0}});if(st.J){st.J.wake=1;st.J.lidT=.9;st.J.mood=.35}},
  // 命運敲門的時候燈光壓下來
  tick(st,t,dt,bt,g){let l=1,m=0,n=1;if(g){const b=g.mini?70:bt,ff=g.mini?0:Math.max(sm(-1,0,b)*sm(16.5,14.5,b),sm(41.6,42,b)*sm(60.5,58,b),sm(76,84,b)*sm(118.5,116,b),.55*sm(166,174,b)*sm(207,205,b),sm(205.6,206,b)*sm(239,236,b),sm(245.6,246,b));l=1-.97*ff;m=.46*ff;n=1-.82*ff;for(const x of[2,10,42,44,46,54,82,90,98,106,108,208,212,216,218,224,232,246,248,250,252,256,258,260])if(b>=x&&b<x+4){const k=Math.exp(-(b-x)*1.5);m+=.50*k*Math.max(.25,ff);l+=.10*k}
      if(b>=60&&b<82&&!g.mini)l=1-.35*sm(60,82,b)}
    st.fL+=(l-st.fL)*(1-Math.exp(-dt*7));st.fM+=(m-st.fM)*(1-Math.exp(-dt*(m>st.fM?34:6)));st.fm[0]+=(n-st.fm[0])*(1-Math.exp(-dt*6));st.fm[1]=st.fL;st.fm[2]=st.fM;
    const dr=bg.u.mask.value;if(st.J){const J=st.J,up=st.jd=dr<(st.jd===false?.26:.36);st.jv+=((up?0:-.86)-st.jz)*(up?120:60)*dt-st.jv*(up?15:13)*dt;st.jz+=st.jv*dt;(J.wo||(J.wo=new T.Vector3())).set(0,0,st.jz);st.S.C.bust_hao&&st.S.C.bust_hao.u.M.value.makeTranslation(0,0,st.jz)} // 進到夢裡，護理師就蹲下去，不留在音樂廳
    if(st.J&&!st.film){st.J.wake=1;st.J.lidT=.88;st.J.look=[Math.sin(t*.9)*.35,-.2]}
    if(g&&g.run){let nx=null;for(const L_ of g.lanes)for(let j=L_.h;j<L_.a.length;j++){const q=L_.a[j];if(q.t-t>g.AP)break;if(q.g===1&&(q.ty==='tap'||q.ty==='hold')&&(!q.s||q.s===3)&&q.t>t-.1&&(!nx||q.t<nx.t))nx=q;if(q.g===1&&!q.vo&&(q.ty==='tap'||q.ty==='hold')&&q.t-t<g.AP*.86){q.vo=1;if(t-(st.cv||-9)>1.12){st.cv=t;voice('hao_n'+(45+q.l));st.J&&st.J.puff(.75)}else sfx('call',.22,1.2)}}
      if(nx){if(st.nx!==nx){st.nx=nx;st.nt=t}st.nl=nx.l}const on=nx?1:.55;im({k:'led'+st.nl,x:0,y:.678,s:.062*(1+.10*Math.exp(-(t-(st.nt||0))*9)),a:((nx||Math.sin(t*5)>-.3)?on:.25)*sm(.30,.08,dr),add:0});
      if(g.hard&&!g.D&&nx&&nx.ty)im({k:'dash',x:st.nc[0],y:st.nc[2]-.012,s:.066,r:t*1.2,a:sm(g.AP*.95,g.AP*.7,nx.t-t),c:[1,.9,.6]});
      for(let i=0;i<4;i++){const c=nx&&nx.l===i&&!(g.hard&&!g.D)?1:0;st.bn[i]+=(c-st.bn[i])*(1-Math.exp(-dt*12));im({k:'no'+i,x:st.tx[i]*1.0,y:-.352+.012*st.bn[i]*Math.abs(Math.sin(t*9)),s:.034*(1+.22*st.bn[i]),r:[-.06,.05,-.04,.07][i],a:.96})}
      // 小槌子：敲到膝蓋的那一下就是正拍
      for(const L_ of g.lanes)for(let j=L_.h;j<L_.a.length;j++){const q=L_.a[j];if(q.t-t>.75)break;if(q.ty!=='fl'||q.s===2)continue;const K=st.kn[q.l];if(!K.pv)continue;const o=plate(Q.set(...K.pv),{}),r=q.t-t,u=cl(1-r/.75),sd=o.x>st.tx[q.l]?1:-1;im({k:'ham',x:o.x+sd*(.052+.035*(1-u)),y:o.y-.045+.03*(1-u),s:.052,r:sd*(1.25*(1-u*u*u)+.55),sx:-sd,a:sm(0,.25,u)*sm(-.18,-.06,r)})}}
    for(const p of st.kn){if(!p.c||!p.pv)continue;const N=4;for(let i=0;i<N;i++){const h=dt/N;p.v+=(-120*p.a-7.5*p.v)*h;p.a+=p.v*h;if(p.a<-.10){p.a=-.10;p.v*=-.25}}const z=p.pv;p.c.u.M.value.makeTranslation(z[0],z[1],z[2]).multiply(_m.makeRotationX(-p.a)).multiply(_m2.makeTranslation(-z[0],-z[1],-z[2]))}},
  onFlick(g,n,D){const p=this.kn[n.l];p.v+=15.5;sfx('kick',.8,.95+Math.random()*.12);g.kick=.5;if(p.pv){const o=plate(Q.set(...p.pv),{});emit({k:'burst',x:o.x,y:o.y,s:.05,s1:.09,life:.3,a:.95,c:[1,.85,.5]})}},
  ev:g=>[[15.2,()=>g.ui.tip(g.hard&&!g.D?'叫號了！中間的羊<br>幾號，就點<em>拿那個號碼的人</em>':'看羊身上的<em>號碼</em><br>叫到誰，就點誰',3.4)],[50.6,()=>g.ui.tip('膝蓋！<br><em>往上撥！</em>',2.0)],[63,()=>g.ui.zz(0)],[91,()=>g.ui.say('hao_q1','hao')],[119.5,()=>g.ui.zz(2)],[135.5,()=>g.ui.zz(3)],[142.6,()=>0],[176,()=>g.ui.say('hao_q3','hao')],[192,()=>g.ui.zz(1)],[219,()=>g.ui.zz(3)]]},
};
