import def9 from './tour/def9.js';
import def10 from './tour/def10.js';
import def11 from './tour/def11.js';
import def12 from './tour/def12.js';
import def13 from './tour/def13.js';
import def14 from './tour/def14.js';
import def15 from './tour/def15.js';
import def16 from './tour/def16.js';
import def17 from './tour/def17.js';
import def18 from './tour/def18.js';
import def19 from './tour/def19.js';
import def20 from './tour/def20.js';
import def21 from './tour/def21.js';
import def22 from './tour/def22.js';
import def23 from './tour/def23.js';
import def24 from './tour/def24.js';
import def25 from './tour/def25.js';
import def26 from './tour/def26.js';
import def27 from './tour/def27.js';
import def28 from './tour/def28.js';
import def29 from './tour/def29.js';
import def30 from './tour/def30.js';
import def31 from './tour/def31.js';
import def32 from './tour/def32.js';
import def33 from './tour/def33.js';
import def34 from './tour/def34.js';
import def35 from './tour/def35.js';
import def36 from './tour/def36.js';
import def37 from './tour/def37.js';
import def38 from './tour/def38.js';
import def39 from './tour/def39.js';
import def40 from './tour/def40.js';
import def41 from './tour/def41.js';
import def42 from './tour/def42.js';
import def43 from './tour/def43.js';
import def44 from './tour/def44.js';
import def45 from './tour/def45.js';
import def46 from './tour/def46.js';
import def47 from './tour/def47.js';
import def48 from './tour/def48.js';
import def49 from './tour/def49.js';
import def50 from './tour/def50.js';
import def51 from './tour/def51.js';
import def52 from './tour/def52.js';
import def53 from './tour/def53.js';
import def54 from './tour/def54.js';
import def55 from './tour/def55.js';
import def56 from './tour/def56.js';
import def57 from './tour/def57.js';
import def58 from './tour/def58.js';
import def59 from './tour/def59.js';
import def60 from './tour/def60.js';
import def61 from './tour/def61.js';
import def62 from './tour/def62.js';
import def63 from './tour/def63.js';
import def64 from './tour/def64.js';
import def65 from './tour/def65.js';
import def66 from './tour/def66.js';
import def67 from './tour/def67.js';
import def68 from './tour/def68.js';
import def69 from './tour/def69.js';
import def70 from './tour/def70.js';
import def71 from './tour/def71.js';
import def72 from './tour/def72.js';
import def73 from './tour/def73.js';
import def74 from './tour/def74.js';
import def75 from './tour/def75.js';
import def76 from './tour/def76.js';
import def77 from './tour/def77.js';
import def78 from './tour/def78.js';
import def79 from './tour/def79.js';
import def80 from './tour/def80.js';
// 五個樂章的規則與演出
import {T,V,over} from './gl.js';
import {initPatrol,patrol} from './patrol.js';
import {sung} from './melody.js';
import {L,LC} from './people.js';
import {polyPath,cl,sm,mix} from './rig.js';
import {unview,bg,loadProps} from './stage.js';
import {plate,emit,im,Prop,SP,nums} from './fx.js';
import {telecast} from './telecast.js';
import {gagArt, witness, confused} from './gags.js';
import {sfx,voice,AU,songT,livingRoom} from './audio.js';
const Q=new T.Vector3(),Q1=new T.Vector3(),q0={x:0,y:0},_m=new T.Matrix4(),_m2=new T.Matrix4(),_e=new T.Euler();
// 點哪個人：離誰的身體路線最近
const byPath=(st,wy=.8)=>{const pts=st.P.slice(0,st.lanes.length).map((p,i)=>{const a=[];for(let k=0;k<=8;k++){st.path(i,k/8,Q);a.push(plate(Q,{}))}a.push(plate(p.nose(Q),{}),plate(p.top(Q),{}));return a});return(x,y)=>{const[u,v]=unview(x,y);let b=0,m=9;pts.forEach((a,i)=>{for(const p of a){const d=Math.hypot(p.x-u,(p.y-v)*wy);if(d<m){m=d;b=i}}});return b}};
const pop=(st,k=1)=>{const o=plate(Q.set(-.27+(Math.random()-.5)*.12,-.42,.98),{});emit({k:'corn',x:o.x,y:o.y,vx:(Math.random()-.5)*.95*k,vy:(.75+Math.random()*.65)*k,g:1.9,s:.017+Math.random()*.013,r:Math.random()*6,vr:(Math.random()-.5)*14,life:1.25+Math.random()*.4,fo:.2})}; // 爆米花噴出來
const own=pre=>(k,C)=>[C[pre+k]];
const basic=(st,set)=>{st.S=set;st.P=st.lanes.map(k=>set.by[k]);st.path_=st.P.map((p,i)=>polyPath(set.m.paths[st.lanes[i]]));st.path=(i,u,o)=>st.path_[i](u,o);st.lump=()=>{};st.qs=st.P.map(p=>p.cl[0]);st.quilt=i=>st.qs[i]&&st.qs[i].dent?st.qs[i]:null;st.pick=byPath(st)};
const ringCue=(g,n,x,y,s,c)=>{const r=n.t-g.t,a=sm(g.AP*.72,g.AP*.5,r)*(r>-.12?1:0);if(a<=0)return;const k=1+cl(r/.62,0,1.6)*1.5;im({k:'dash',x,y,s,r:g.t*1.4,a:a*.9,c});im({k:'ring',x,y,s:s*k,a:a*sm(1.1,.3,r)*.95+.05*a,c:Math.abs(r)<.07?[1,1,1]:c})};
export const DEF={
 9:def9(basic),10:def10(basic),11:def11(basic),12:def12(basic),13:def13(basic),14:def14(basic),15:def15(basic),16:def16(basic),17:def17(basic),18:def18(basic),19:def19(basic),20:def20(basic),21:def21(basic),22:def22(basic),23:def23(basic),24:def24(basic),25:def25(basic),26:def26(basic),27:def27(basic),28:def28(basic),29:def29(basic),30:def30(basic),31:def31(basic),32:def32(basic),33:def33(basic),34:def34(basic),35:def35(basic),36:def36(basic),37:def37(basic),38:def38(basic),39:def39(basic),40:def40(basic),41:def41(basic),42:def42(basic),43:def43(basic),44:def44(basic),45:def45(basic),46:def46(basic),47:def47(basic),48:def48(basic),49:def49(basic),50:def50(basic),51:def51(basic),52:def52(basic),53:def53(basic),54:def54(basic),55:def55(basic),56:def56(basic),57:def57(basic),58:def58(basic),59:def59(basic),60:def60(basic),61:def61(basic),62:def62(basic),63:def63(basic),64:def64(basic),65:def65(basic),66:def66(basic),67:def67(basic),68:def68(basic),69:def69(basic),70:def70(basic),71:def71(basic),72:def72(basic),73:def73(basic),74:def74(basic),75:def75(basic),76:def76(basic),77:def77(basic),78:def78(basic),79:def79(basic),80:def80(basic),
 // ---------------- 山屋 ----------------
 1:{set:'s1',song:1,spr:()=>gagArt(1),dreamRamp:b=>sm(23,32,b),lanes:['fan','zhen','xia'],tx:[-.30,0,.30],bx:[0,-.155,.155],ly:.06,name:'山屋通鋪',mv:'第一樂章',tune:'莫札特〈小夜曲〉',amb:'hut',ambG:1,o:{safe:[-.435,.435,-.74,.88],own:own('quilt_')},light:[1,.62,0],bpm:60,moonAt:[.034,.886,.058],moonBar:[.815,.8385],
  singer:(b,m)=>m>=83?2:m>=78?1:0,init:basic,
  ev:g=>[[72,()=>g.ui.dim(.45)],[84,()=>g.ui.dim(1)],[33.6,()=>g.ui.zz(0)],[62.2,()=>g.ui.zz(1)],[101.6,()=>g.ui.zz(2)],[133.8,()=>g.ui.zz(0)],[166,()=>g.ui.zz(1)]]},
 // ---------------- 末班車 ----------------
 2:{set:'s2',song:2,spr:()=>gagArt(2),dreamRamp:b=>sm(25,34,b),lanes:['lai','cai','du','ke'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'末班區間車',mv:'第二樂章',tune:'宜蘭民謠〈丟丟銅仔〉',amb:'train',ambG:1.15,o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1],rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.75,.78,0],bpm:92,
  singer:(b,m)=>{m=b>=108?m-2:m;return m>=69?(b%28<14?2:3):m>=67?2:m>=64?1:0},
  init(st,set){basic(st,set);st.S=set;st.sw=0;st.sv=0;st.tun=0;st.lean=0;st.lv=0;st.spd=1;st.dist=0;bg.u.win.value=1;
    loadProps().then(d=>{st.straps=[-.98,-.60,-.20,.20,.60,.98].map(x=>{const p=new Prop(d,'strap');p.u.VP.value=set.P[0].h.u.VP.value;p.mesh.visible=true;p.x0=x;over.add(p.mesh);return p})})},
  tick(st,t,dt,bt,g){ // 車廂：前進、過彎、隧道
    st.spd+=((st.stop?0:1)-st.spd)*(1-Math.exp(-dt*(st.stop?1.1:.8)));st.dist+=dt*st.spd*.55;const u=bg.u;u.ride.value.set(st.dist,st.tun>.5?1:0,.05+.03*Math.sin(st.dist*.05),Math.sin(t*1.3)*.002);u.win.value=(1-bg.u.mask.value)*(1-st.sta||0);
    let tg=0;if(g)for(const w of g.SW){const r=w.t-t;if(r<.42&&r>-.85)tg=-w.dir*sm(.42,.05,r)*sm(-.85,-.45,r)}st.lv+=((tg-st.lean)*60-st.lv*9)*dt;st.lean+=st.lv*dt;V.lean=st.lean*.055;const j=st.spd*(Math.pow(Math.max(0,Math.sin(st.dist*24)),18)*.0032);V.jolt=j;
    if(st.straps){const k=1-sm(.10,.40,bg.u.mask.value);st.straps.forEach((p,i)=>{p.mesh.visible=k>.02;const dt=t-(g?.foley?.t??-9)-.028*i;
      const bounce=dt>0&&dt<.4?Math.sin(dt*17)*Math.exp(-dt*5)*.12:0;
      _m.makeRotationY(st.lean*.55+Math.sin(t*2.6+i*.8)*.05*st.spd+bounce);_m.scale(Q.set(k,k,k));_m.setPosition(p.x0,-.78,2.955);p.set(_m)})} // 進了夢，吊環就收起來
    // 隧道燈一格一格掃過
    const S=L.spotC.value;if(st.tun>.01&&g){const f=(bt%1+1)%1;L.spot.value.set(mix(2.6,-2.6,f),-.2,1.35,.95);S.set(1.9,1.0,.36,2.1*st.tun*sm(0,.12,f)*sm(1,.86,f))}else if(st.bell&&g){const f=Math.floor(bt)%2;L.spot.value.set(f?1.3:-1.3,-.2,1.5,1.5);S.set(1.6,.10,.06,.9*(1-((bt%1+1)%1)))}else S.w*=.8},
  ev:g=>[[26,()=>g.ui.zz(0)],[32.2,()=>g.ui.say('car_s1')],[43.8,()=>{}],[58.5,()=>g.ui.zz(1)],[69.5,()=>g.ui.say('car_s2')],[72,()=>{g.st.bell=1;sfx('tick',.0)}],[76,()=>{g.st.bell=0;g.st.tun=1;g.ui.light([.10,.10,0]);g.ui.say('me_b4');sfx('swish',.9,.6)}],[104,()=>{g.st.tun=0;g.ui.light([.75,.78,0]);sfx('horn',.7)}],[120.5,()=>g.ui.zz(3)],[134.5,()=>g.ui.zz(2)],[152,()=>{g.st.stop=1}]]},
 // ---------------- 教召 ----------------
 3:{set:'s3',song:3,spr:()=>gagArt(3),lanes:['hu','meng','fang','yao'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'教召寢室',mv:'第三樂章',tune:'葛利格〈山大王的宮殿〉',amb:'barrack',ambG:1,moonAt:[-.157,.799,.045],o:{safe:[-.462,.462,-.93,.88],amp0:.16,wid:.32,lw:1.7,own:(k,C)=>k==='yan'?[]:[C['quilt_'+k]],side:[1,-1,1,-1,1],rm:.54,fab:n=>n==='bust_yan'?1:1},light:[1.05,.5,0],bpm:52,g0:48,
  singer:(b,m,h)=>m<47?0:m<59?(b%8<4?0:1):1,tr:[0,0,0,0],
  dreamRamp:b=>sm(136,164,b),
  init(st,set){basic(st,set);initPatrol(st,set)},
  haz(h,N,B){ // 找沒有音符的床來照
    const o=[],n=N.filter(n=>n.ty!=='foot'),free=(a,b)=>[0,1,2,3].filter(l=>!n.some(x=>x.l===l&&x.b+x.d>a-.6&&x.b<b+.6));let last=-1;for(const[a,b]of h?[[20,27],[28,35],[36,51],[52,59],[60,67],[68,75],[76,83],[84,91],[92,99],[100,107],[108,115],[116,123],[124,131],[132,139],[140,147]]:[[20,35],[36,51],[52,67],[68,83],[84,99],[100,115],[116,131],[132,147]]){const f=free(a,b);if(!f.length)continue;const l=f.find(x=>x!==last&&x!==3)??f[0];last=l;o.push([a,b,l])}for(const a of[150,154,166,170,182,186])o.push([a+.30,a+1.72,9]);return o},
  tick:patrol,
  onCaught(g,l){const st=this,i=(g.roll()*2|0)+1;st.up=1;st.lamp=1;st.yan.wake=1;st.yan.wT=1;st.yan.mood=1;g.ui.say('yan_got'+i,'yan');sfx('torch',.8);g.ui.shout('被抓到了！');st.P[l]?.frown(.55,g.t);setTimeout(()=>{st.up=0;st.lamp=0;st.yan.wT=0},1250)},
  onHit(g,n){if(n.l===2){const o=plate(this.path(2,this.us?.97:.80,Q),{});for(let i=0;i<6;i++)emit({k:'puff',bk:1,x:o.x+.075+(Math.random()-.5)*.03,y:o.y+(Math.random()-.5)*.02,vx:.03+Math.random()*.15,vy:.05+Math.random()*.13,dr:1.6,s:.018,s1:.052+Math.random()*.018,life:.75+Math.random()*.3,a:.72,c:i%2?[.90,.88,.46]:[.72,.80,.36],r:Math.random()*6,vr:(Math.random()-.5)*1.6})}}, // 屁煙從被子旁邊冒出來（不能從床尾冒，會蓋在班長帽子上；班長站高的時候再往上一點）,
  onRub(g,i,s){const p=this.P[i];p.yv+=s*1.1;const o=plate(p.mouth(Q),{});emit({k:'white',x:o.x+(Math.random()-.5)*.05,y:o.y,vx:s*.2,vy:.12,g:.7,s:.004,life:.35,c:[1,.95,.8]})},
  ev:g=>[[19.2,()=>g.ui.say('yan_q3','yan')],[34.6,()=>g.ui.zz(1)],[51.2,()=>g.ui.say('yan_q1','yan')],[74.6,()=>g.ui.zz(2)],[83.0,()=>g.ui.say('yan_q5','yan')],[114.8,()=>g.ui.say('yan_q4','yan')],[131.6,()=>g.ui.say('yan_yawn','yan')],[188,()=>{const y=g.st.yan;g.st.sleep=1;y.lidT=0;y.sT=.4;y.mood=0;y.wT=0;y.wake=0;y.look=[0,0]}],[190,()=>g.st.yan.puff(1)],[192,()=>g.st.yan.puff(1)],[196,()=>g.st.yan.puff(1)],[198,()=>{g.st.yan.puff(1.2)}]]},
 // ---------------- 老家 ----------------
 4:{set:'s4',song:4,spr:()=>gagArt(4),end:357.5,wx:['baby'],lanes:['ba','ma','jie','dog'],tx:[-.39,-.20,.20,.39],co:[0,.02],ly:-.06,name:'老家客廳',mv:'第四樂章',tune:'老約翰・史特勞斯〈拉德茨基進行曲〉',amb:'home',ambG:1,o:{dg:.46,safe:[-.462,.462,-.80,.86],amp:{quilt:.125},wid:1.24,lw:6.0,own:(k,C)=>k==='baby'?[C.quilt_baby]:[],side:[1,-1,1,-1,1],rm:.54,fab:n=>n==='quilt'?.7:0},light:[1.1,.72,0],bpm:80,ap:1.0,
  singer:(b,m)=>m>=86?2:m>=78?1:0,tr:[0,0,0,0],
  init(st,set){st.S=set;st.P=st.lanes.map(k=>set.by[k]);st.baby=set.by.baby;const q=st.q=set.C.quilt,X=[-.84,-.28,.28,.84];st.path_=st.lanes.map(k=>polyPath(set.m.paths[k]));st.path=(i,u,o)=>st.path_[i](u,o);st.lump=()=>{};st.qs=[q];st.quilt=()=>q;st.feet=['ba','ma','jie','dog'].map((k,i)=>['L','R'].map((s,j)=>({c:set.C[`foot_${k}_${s}`],x:X[i]+(j?.098:-.098),s:j?1:-1,a:0,v:0})));st.pick=byPath(st);
    telecast(null,0);st.baby.cT=0;st.pulse=[0,0];st.lastStep=-9;st.fw=0;st.baby.lidT=.63;st.baby.sT=.12;
    bg.u.tv.value=1;bg.u.win.value=.9;bg.u.ride.value.set(0,2,0,0)},
  // 腳拍是家人回應指揮的伴奏，沒有另一套判定或鏡頭。
  // 眼皮闔上時，客廳才慢慢變成夢裡的音樂廳。
  dreamRamp:b=>sm(52,88,b),
  march:b=>(b>=48&&b<80)||(b>=152&&b<192)||(b>=264&&b<272)||(b>=304&&b<336),
  onCo(g,n){this.onHit(g,n)},
  onHit(g,n,q){
    if(g.mini)return;
    // 電視跟著指揮報數。只要任一人命中該拍就會回應一次，沒有自動播報。
    const b=n.b;
    if(g.lastRoomBeat!==b){
      g.lastRoomBeat=b;
      if([8,10,12,14].includes(b)){
        const value=(b-6)/2;
        g.broadcast={kind:'count',start:b,end:b+1.92,value};
        livingRoom(String(value),n.t)
      }else if(b===20||b===28||b===32){
        // 先跑快訊，再切回原本的主播與報數。
        g.broadcast={kind:'alert',start:b,end:b===20?27.98:b+4,value:b};
      }else if(b===40){
        g.broadcast={kind:'news',start:b,end:47.9};
        livingRoom('news0',n.t)
      }else if(b===44&&g.broadcast?.kind==='news'){
        livingRoom('news1',n.t)
      }else if(b===6||b===54||b===204){
        const i=b===6?0:b===54?1:2;
        g.cryAt=n.t;
        livingRoom('cry'+i,n.t)
      }
    }
    if(!this.march(n.b)||n.t-this.lastStep<.2)return;
    this.lastStep=n.t;
    const big=n.b%4===0,side=n.l<2?0:1;
    this.pulse[side]=big?1:.68;
    if(big)this.pulse[1-side]=.55
  },
  tick(st,t,dt,bt,g){
    let br=0;for(const p of st.P)br=Math.max(br,p.inh);
    telecast(g&&!g.mini&&!g.dead?g:null,bt);
    if(g&&!g.mini){
      // 莫哭的眼皮隨樂句慢慢闔上，沒有照顧任務。
      const calm=sm(0,80,bt);
      const age=t-(g.cryAt??-10),answer=age<0||age>.58?0:sm(0,.065,age)*sm(.57,.31,age);
      st.baby.cT=answer*.93;
      st.baby.lidT=.63*(1-calm)+answer*.19;st.baby.sT=(.12+.58*calm)*(1-answer);
      if(answer>.1&&g.cried!==g.cryAt){
        g.cried=g.cryAt;st.baby.puff(.54);
        const p=plate(st.baby.mouth(Q),{});
        for(const side of [-1,1])emit({k:'drop',x:p.x+side*.037,y:p.y+.016,
          vx:side*.085,vy:.104,g:.56,s:.010,life:.51,c:[.54,.88,1],a:.90})
      }
    }
    const id=Math.max(0,Math.sin(bt*Math.PI/2))*.03;
    for(let i=0;i<2;i++)st.pulse[i]*=Math.exp(-dt*10);
    st.q.u.br.value=.35+.2*Math.sin(bt*.8)+br*.5+Math.max(...st.pulse)*.23;
    st.feet.forEach((pair,i)=>pair.forEach(f=>{
      const c=st.pulse[i<2?0:1],tg=f.s*(.05+id*(1-c)-c*.155);
      f.v+=((tg-f.a)*420-f.v*24)*dt;f.a+=f.v*dt;
      _m.makeTranslation(f.x,-1.25,.05).multiply(_m2.makeRotationY(f.a)).multiply(_m2.makeTranslation(-f.x,1.25,-.05));f.c.u.M.value.copy(_m)
    }));
    // 窗外煙火只映在房間裡，讓進行曲繼續。
    st.fw*=Math.exp(-dt*4.2);const s=bg.u.strobe.value;
    s.set(1,.74,.4,st.fw*(1-bg.u.mask.value*.7));L.amb.value.set(s.x,s.y,s.z).multiplyScalar(st.fw*.45)
  },
  ev:g=>[80,112,152,184,216,248,272,304,336,352].map((beat,i)=>[beat,()=>{
    const st=g.st,o=plate(st.baby.top(Q),{});
    emit({k:'z'+(1+i%3),x:o.x+.036,y:o.y-.014,vx:.038,vy:.076,s:.015,s1:.029,life:1.85,r:-.16,a:.87,sway:[3,.016,0]});
    if(beat>=152)st.fw=.24
  }])},
 // ---------------- 音樂廳 ----------------
 5:{set:'s5',song:5,spr:()=>gagArt(5),wsm:['ba','zhen','cai','xia','hu','baby','dog','yao','du','ma','fang','lai','yan'],lanes:['fan','meng','jie','ke'],tx:[-.385,-.135,.135,.385],co:[0,-.06],ly:-.20,moonAt:[0,1.215,.066],name:'音樂廳',mv:'第五樂章',tune:'貝多芬〈快樂頌〉',amb:'hall',ambG:1,o:{safe:[-.462,.462,-.92,.86],amp0:.11,wid:.25,own:(k,C)=>k==='yan'?[]:[C['quilt_'+k]],side:[1,-1,1,-1],rm:.54},light:[.8,.9,0],bpm:66,g0:52,
  singer:(b,m)=>b<36?0:m<=62?0:m<=64?1:m<=66?2:3,tr:[0,0,0,0],
  init(st,set){basic(st,set);st.S=set;const G=[['ba','zhen','cai'],['xia','hu','baby'],['dog','yao','du'],['ma','fang','lai']];st.grp=G.map(a=>a.map(k=>set.by[k]));st.all=set.P;st.act=0;st.rub=set.by.yao;const pk=st.pick;st.pick=(x,y,g)=>{if(g){if(!g.mini&&g.t>g.bm.T(311.5))return 0;const r=g.lanes[3].a.find(n=>n.ty==='rub'&&n.s!==1&&n.s!==2&&n.t-g.t<1.2);if(r){const[u,v]=unview(x,y),o=plate(st.rub.mouth(Q),{});if(Math.hypot(u-o.x,v-o.y)<.17)return 3}}return pk(x,y)};st.gx=0;st.trail=[]},
  tick(st,t,dt,bt,g){const lv=st.lv0||0;for(let i=0;i<4;i++){const P=st.P[i];for(const[j,p]of st.grp[i].entries())if(j<lv)p.inh=P.inh*.85}const y=st.S.by.yan;y.rT=Math.sin(bt*Math.PI/4)*.03;
    if(st.trail.length){const T0=st.trail;for(let i=1;i<T0.length;i++){const a=T0[i-1],b=T0[i],k=1-(t-b[0])/.45;if(k>0)im({k:'dot',x:b[1],y:b[2],s:.034*k+.004,a:.75*k,c:[1,.8,.35],add:1})}while(T0.length&&t-T0[0][0]>.45)T0.shift()}},
  onHit(g,n,q){const lv=this.lv0||0;this.grp[n.l].forEach((p,j)=>{if(j>=lv)return;setTimeout(()=>{p.puff(.7);const o=plate(p.mouth(Q),{});emit({k:`w_${p.k}_0`,x:o.x,y:o.y+.03,vy:.14,dr:1.4,s:.022,life:.5,pop:1})},30+j*45)})},
  onSw(g,n){this.onHit(g,n)},onRub(g,i,s){this.rub.yv+=s*1.3},
  // 撥一個人，全場跟著歪過去。兩邊同時撥只算一次
  onFlick(g,n,D){if(this.wave===n.t)return;this.wave=n.t;const l=n.l;this.all.forEach((p,i)=>{if(i===l)return;p.puff(.8);p.yT=D[0]*.22;p.kv+=D[1]*.8;setTimeout(()=>p.yT=0,260)});g.kick=Math.max(g.kick||0,.5);for(let i=0;i<12;i++)emit({k:i%2?'star':'n1',x:(Math.random()-.5)*.8,y:-.2+Math.random()*.3,vx:D[0]*.4,vy:.25-D[1]*.2,dr:1.2,s:.014+Math.random()*.01,r:Math.random(),life:.8,c:[1,.86,.5]});sfx('spark',.2)},
  onGes(g,n){
    sung(g,n,g.t);
    const D=[[0,1],[0,-1],[-1,0],[1,0]][n.k];this.all.forEach((p,i)=>{p.puff(.8);p.yT=D[0]*.22;p.kv-=D[1]*.8;setTimeout(()=>p.yT=0,260)});g.kick=Math.max(g.kick||0,.5);for(let i=0;i<4;i++)g.part(n,i,.62,.42);emit({k:'ring',x:0,y:-.32,s:.05,s1:.5,life:.5,c:[1,.85,.45],add:1});for(let i=0;i<12;i++)emit({k:i%2?'star':'n1',x:(Math.random()-.5)*.8,y:-.2+Math.random()*.3,vx:D[0]*.4,vy:.25+D[1]*.2,dr:1.2,s:.014+Math.random()*.01,r:Math.random(),life:.8,c:[1,.86,.5]});sfx('spark',.2)},
  drawOther(g,t){const a=g.other.filter(n=>n.ty==='ges'&&!n.s&&n.t-t<1.5&&n.t-t>-.2).slice(0,3);a.forEach((n,i)=>{const r=n.t-t,R=[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],D=[[0,1],[0,-1],[-1,0],[1,0]][n.k],k=sm(1.5,1.1,r),z=i?.6:1;if(i===0){ringCue(g,n,0,-.32,.085,[1,.82,.35]);const p=Math.sin(t*12)*.008;im({k:'arrow',x:D[0]*p,y:-.32+D[1]*p,s:.062,r:R,a:k,c:[1,.95,.75]})}else im({k:'arrow',x:.0+.17*i,y:-.32-.13,s:.026*z,r:R,a:k*.7})})
    for(const p of g.ptr.values())if(p.h.length){const h=p.h[p.h.length-1];const[u,v]=unview(h[1],h[2]);if(g.other.some(n=>n.ty==='ges'&&Math.abs(n.t-t)<2.5))this.trail.push([t,u,v])}},
  ev:g=>[[0,()=>{g.st.lv0=0}],[2.2,()=>g.ui.say('me_e4')],[34.6,()=>g.ui.say('me_e5')],[36,()=>{g.st.lv0=1}],[68,()=>{g.st.lv0=2}],[130.6,()=>g.ui.say('me_e6')],[132,()=>{g.st.lv0=3;g.ui.light([.5,1.25,0])}],[209,()=>g.ui.tip(g.D?'抱箭頭的羊，<em>兩邊一起撥</em>':'羊抱著箭頭，<em>往那邊撥他</em>',2.4)],[209.6,()=>g.ui.say('me_e7')],[304,()=>{g.ui.cam({z:1.06,x:0,y:0},4)}],[311.45,()=>g.ui.tip('橘羊到圈再<em>按住</em>',1.1)]]},
 // ---------------- 安可一 圖書館 ----------------
 6:{set:'s6',song:6,spr:()=>gagArt(6),lanes:['wen','bao','lun','tong'],tx:[-.37,-.125,.125,.37],co:[0,.02],ly:-.30,name:'圖書館',mv:'第六樂章',tune:'柴可夫斯基〈糖梅仙子之舞〉',amb:'lib',ambG:1,ap:1.0,o:{safe:[-.462,.462,-.80,.90],own:own('body_'),side:[1,-1,1,-1,1],bl:.30,rm:.54,fab:()=>1},light:[.52,.94,.26],bpm:62,
  hush:[[43.6,47.9],[51.6,55.9]],singer:(b,m)=>m<58?1:m<66?0:m<71?2:3,
  init(st,set){basic(st,set);st.S=set;st.J=set.by.jing;st.bust=set.C.bust_jing;st.jz=-.72;st.jv=0;st.up=0;st.pg=st.lanes.map(k=>{const c=set.C['page_'+k];return{c,pv:c&&c.pv,rz:(c&&c.rz||0)*Math.PI/180,t:-9,d:-1}});if(st.J){st.J.wake=0;st.J.mood=.5;st.J.wT=0}},
  tick(st,t,dt,bt,g){let h=0,on=0;if(g)for(const[a,b]of st.hush){const ta=g.bm.T(a),tb=g.bm.T(b);h=Math.max(h,sm(ta-.05,ta+.35,t)*sm(tb+.02,tb-.25,t));if(t>ta-.62&&t<tb-.15)on=1}
    if(g)g.hide=h;const up=st.up||on||witness(g);st.jv+=((up?0:-.72)-st.jz)*150*dt-st.jv*17*dt;st.jz+=st.jv*dt;if(st.J){const J=st.J;(J.wo||(J.wo=new T.Vector3())).set(0,0,st.jz);if(st.bust)st.bust.u.M.value.makeTranslation(0,0,st.jz);if(!st.film){J.wake=up?1:0;J.lidT=up?.92:0;J.mood=1;J.look=[Math.sin(t*1.6)*.35*(up?1:0),-.25]}}
    if(h>.02&&st.J){const o=plate(st.J.mouth(Q),{});im({k:'shh',x:o.x+.20,y:o.y+.075,s:.058*(1+.04*Math.sin(t*22)),r:-.10,a:h})}
    for(const p of st.pg){if(!p.c||!p.pv)continue;const u=cl((t-p.t)/.34),e=u*u*(3-2*u),a=t-p.t<.36?(p.d<0?-Math.PI*e:-Math.PI*(1-e)):0,z=p.pv;p.c.u.M.value.makeTranslation(z[0],z[1],z[2]).multiply(_m.makeRotationZ(p.rz)).multiply(_m2.makeRotationY(a)).multiply(new T.Matrix4().makeRotationZ(-p.rz)).multiply(new T.Matrix4().makeTranslation(-z[0],-z[1],-z[2]))}},
  onFlick(g,n,D){const p=this.pg[n.l];p.t=g.t;p.d=D[0]||(D[1]<0?-1:1);if(g.bt>63.5&&g.bt<72.4)for(let i=0;i<4;i++)emit({k:'leaf',x:(Math.random()-.5)*.8,y:-.36+Math.random()*.1,vx:D[0]*(.3+Math.random()*.4),vy:.55+Math.random()*.5,g:.5,dr:.8,s:.024+Math.random()*.014,r:Math.random()*6,vr:(Math.random()-.5)*9,life:1.2+Math.random()*.6})},
  ev:g=>[[7.4,()=>g.ui.zz(1)],[23.6,()=>g.ui.zz(0)],[39.4,()=>g.ui.zz(3)],[43.0,()=>{g.ui.say('jing_q1','jing')}],[43.4,()=>g.ui.tip('等<em>泡泡碰到圈</em>再點',2.6)],[51.0,()=>g.ui.say('jing_q'+(2+(g.roll()*3|0)),'jing')],[60.6,()=>g.ui.zz(2)],[62.9,()=>g.ui.tip('翻書時，<em>順箭頭撥</em>',2.2)],[78,()=>g.ui.zz(0)],[92,()=>g.ui.zz(3)]]},
 // ---------------- 電影院 ----------------
 7:{set:'s7',song:7,spr:()=>gagArt(7),lanes:['yu','mi','bian','lei'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'電影院',mv:'第七樂章',tune:'羅西尼〈威廉・泰爾序曲〉',amb:'cine',ambG:.8,ap:1.0,o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1],bl:.62,rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.80,1,1],bpm:112,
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
  onMash(g,n,x,y){this.bx=Math.min(1.15,this.bx+.22);for(let i=0;i<3;i++)pop(this,1);const l=g.roll()*4|0,P=this.P[l];P.puff(.8);g.respond(l,songT(),1.05,.20);if(Math.random()<.5)g.word(l,true,.75);sfx('corn'+(Math.random()*4|0),.55,.9+Math.random()*.3)},
  onMashEnd(g,n,r){if(r>=1){sfx('gold',.6);for(let i=0;i<22;i++)pop(this,1.5)}},
  ev:g=>[[37.4,()=>g.ui.tip('等大羊<em>爆開</em>再連點',1.3)],[88,()=>g.ui.zz(0)],[90.25,()=>g.ui.tip(g.hand?'同拍<em>按住其中一人</em>':'兩隻橘羊到圈，<em>一起按住</em>',1.25)],[103,()=>g.ui.say('dan_q1','dan')],[106,()=>g.ui.zz(1)],[139,()=>g.ui.say('dan_q2','dan')],[162.25,()=>g.ui.zz(3)],[181,()=>g.ui.zz(2)],[197.6,()=>g.ui.tip('等大羊<em>爆開</em>再連點',.9)]]},
 // ---------------- 診所 ----------------
 8:{set:'s8',song:8,lanes:['hou','gan','guo','liu'],tx:[-.37,-.125,.125,.37],co:[0,.05],ly:-.08,name:'安眠診所',mv:'第八樂章',tune:'貝多芬〈命運〉',amb:'clinic',ambG:.8,ap:1.05,nc:[0,.60,.285],spr:()=>{nums();gagArt(8)},o:{safe:[-.462,.462,-.70,.86],amp0:.085,wid:.13,own:own('body_'),side:[1,-1,1,-1,1],bl:.28,rm:.5,pn:[0,1,0,0],fab:()=>1},light:[.42,.68,1],bpm:176,
  singer:(b,m)=>m<54?1:m<65?0:m<72?2:3,
  init(st,set){basic(st,set);st.S=set;st.J=set.by.hao;st.jz=0;st.jv=0;st.fm=[1,1,0];st.fL=1;st.fM=0;st.dm=0;st.nl=0;st.nx=null;st.nt=-99;st.bn=[0,0,0,0];st.film=0;st.kn=st.lanes.map(k=>{const c=set.C['shin_'+k];return{c,pv:c&&c.pv,a:0,v:0}});if(st.J){st.J.wake=1;st.J.lidT=.9;st.J.mood=.35}},
  // 命運敲門的時候燈光壓下來
  tick(st,t,dt,bt,g){let l=1,m=0,n=1;if(g){const b=g.mini?70:bt,ff=g.mini?0:Math.max(sm(-1,0,b)*sm(16.5,14.5,b),sm(41.6,42,b)*sm(60.5,58,b),sm(76,84,b)*sm(118.5,116,b),.55*sm(166,174,b)*sm(207,205,b),sm(205.6,206,b)*sm(239,236,b),sm(245.6,246,b));l=1-.97*ff;m=.46*ff;n=1-.82*ff;for(const x of[2,10,42,44,46,54,82,90,98,106,108,208,212,216,218,224,232,246,248,250,252,256,258,260])if(b>=x&&b<x+4){const k=Math.exp(-(b-x)*1.5);m+=.50*k*Math.max(.25,ff);l+=.10*k}
      if(b>=60&&b<82&&!g.mini)l=1-.35*sm(60,82,b)}
    st.fL+=(l-st.fL)*(1-Math.exp(-dt*7));st.fM+=(m-st.fM)*(1-Math.exp(-dt*(m>st.fM?34:6)));st.fm[0]+=(n-st.fm[0])*(1-Math.exp(-dt*6));st.fm[1]=st.fL;st.fm[2]=st.fM;
    const dr=bg.u.mask.value;if(st.J){const J=st.J,up=st.jd=confused(g)||dr<(st.jd===false?.26:.36);st.jv+=((up?0:-.86)-st.jz)*(up?120:60)*dt-st.jv*(up?15:13)*dt;st.jz+=st.jv*dt;(J.wo||(J.wo=new T.Vector3())).set(0,0,st.jz);st.S.C.bust_hao&&st.S.C.bust_hao.u.M.value.makeTranslation(0,0,st.jz)} // 進到夢裡，護理師就蹲下去，不留在音樂廳
    if(st.J&&!st.film){st.J.wake=1;st.J.lidT=.88;st.J.look=[Math.sin(t*.9)*.35,-.2]}
    if(g&&g.run){
      let nx=null;
      for(const L_ of g.lanes)for(let j=L_.h;j<L_.a.length;j++){
        const q=L_.a[j];
        if(q.t-t>(g.baseAP??g.AP))break;
        if(q.g!==1||(q.ty!=='tap'&&q.ty!=='hold'))continue;
        if((!q.s||q.s===3)&&q.t>t-.1&&(!nx||q.t<nx.t))nx=q;
      }
      if(nx){
        if(st.nx!==nx){st.nx=nx;st.nt=t}
        st.nl=nx.l;
        // 只報當前燈牌，快速連號以畫面為準。沒有演奏就不額外說話。
        const ahead=nx.t-t;
        if(!nx.vo&&ahead<1.34){
          nx.vo=1;
          const id='hao_n'+(45+nx.l),duration=AU.V?.L[id]?.d??1.05;
          if(ahead>=duration+.16&&t-(g.lastCall??-Infinity)>1.65&&
              (g.mini||t-g.lastPlayed<1.25)&&!g.watch&&!g.seeking){
            const called=voice(id,{inPlay:true,g:g.mini?1:.68});
            if(called?.s){g.lastCall=t;st.J?.puff(.6)}
          }
        }
      }
      // 重玩或倒數時，沒有叫號就不放大燈牌。
      const on=nx?1:0,pulse=nx?Math.exp(-(t-st.nt)*9):0;
      im({k:'led'+st.nl,x:0,y:.678,s:.062*(1+.10*pulse),a:on*sm(.30,.08,dr),add:0});
      if(g.hard&&!g.D&&nx&&nx.ty)im({k:'dash',x:st.nc[0],y:st.nc[2]-.012,s:.066,r:t*1.2,a:sm(g.AP*.95,g.AP*.7,nx.t-t),c:[1,.9,.6]});
      if(!g.hand||g.watch)for(let i=0;i<4;i++){const c=nx&&nx.l===i&&(!(g.hard&&!g.D)||nx.t-t<.35)?1:0;st.bn[i]+=(c-st.bn[i])*(1-Math.exp(-dt*12));im({k:'no'+i,x:st.tx[i]*1.0,y:-.352+.012*st.bn[i]*Math.abs(Math.sin(t*9)),s:.034*(1+.28*st.bn[i]),c:[1,1,1-.68*st.bn[i]],r:[-.06,.05,-.04,.07][i],a:.96})}
      // 小槌子：敲到膝蓋的那一下就是正拍
      for(const L_ of g.lanes)for(let j=L_.h;j<L_.a.length;j++){const q=L_.a[j];if(q.t-t>.75)break;if(q.ty!=='fl'||q.s===2)continue;const K=st.kn[q.l];if(!K.pv)continue;const o=plate(Q.set(...K.pv),{}),r=q.t-t,u=cl(1-r/.75),sd=o.x>st.tx[q.l]?1:-1;im({k:'ham',x:o.x+sd*(.052+.035*(1-u)),y:o.y-.045+.03*(1-u),s:.052,r:sd*(1.25*(1-u*u*u)+.55),sx:-sd,a:sm(0,.25,u)*sm(-.18,-.06,r)})}}
    for(const p of st.kn){if(!p.c||!p.pv)continue;const N=4;for(let i=0;i<N;i++){const h=dt/N;p.v+=(-120*p.a-7.5*p.v)*h;p.a+=p.v*h;if(p.a<-.10){p.a=-.10;p.v*=-.25}}const z=p.pv;p.c.u.M.value.makeTranslation(z[0],z[1],z[2]).multiply(_m.makeRotationX(-p.a)).multiply(_m2.makeTranslation(-z[0],-z[1],-z[2]))}},
  onFlick(g,n,D){const p=this.kn[n.l];p.v+=15.5;sfx('kick',.8,.95+Math.random()*.12);g.kick=.5;if(p.pv){const o=plate(Q.set(...p.pv),{});emit({k:'burst',x:o.x,y:o.y,s:.05,s1:.09,life:.3,a:.95,c:[1,.85,.5]})}},
  ev:g=>{
    const events=[[15.2,()=>g.ui.tip('到拍點<em>數字羊</em>或<em>同號的人</em>',2.2)],[63,()=>g.ui.zz(0)],[91,()=>g.ui.say('hao_q1','hao')],[119.5,()=>g.ui.zz(2)],[135.5,()=>g.ui.zz(3)],[142.6,()=>0],[192,()=>g.ui.zz(1)],[219,()=>g.ui.zz(3)]];
    const first=g.N.find(n=>n.ty==='fl');
    if(first)events.push([g.bm.B(first.t-1.2),()=>g.ui.tip('紫羊到圈，<em>往上撥</em>',1.5)]);
    return events;
  }},
};
