import {reportCard,mountStudy} from './review.js';
import {metronome} from './metronome.js';
import {halo} from './feedback.js';
import {passages,lengths} from './practice.js';
import {initTitles,details,report,award} from './honours.js';
import {initPack} from './install.js';
import {demonstration,highlight} from './program.js';
import {initLibrary,souvenir} from './library.js';
import {epilogue} from './epilogue.js';
// 故事、過場、選單、結算
import {setupAlbum,showPhoto,photoReady,curtain} from './mementos.js';
import {record,playback} from './ovation.js';
import {T,V,cv,post,resize} from './gl.js';
import {L} from './people.js';
import {SP,emit,im,plate,AT,word} from './fx.js';
import * as A from './audio.js';import {AU,MU,sfx,snore,voice} from './audio.js';
import {Set as Stage,bg,words,headData,loadProps,WD} from './stage.js';
import {DEF} from './defs.js';import {cl,sm,mix} from './rig.js';import {WN} from './duo.js';
import {G,quality,camTo,camSet,enter,ready,newGame,newPractice,step,charts,oldCharts} from './main.js';
import {$,el,sub,dream,tip,show,hide,wait,black,store,NM} from './ui.js';
import {TOUR,LAST,STAGES} from './tour.js';import TOURS,{CHAPTERS} from './tour/stories.js';
import TX from './tx.json';import {prefetch} from './net.js';
// 依網址直接試玩指定關卡，成績和解鎖只保留在這次試玩裡。
const screenings=location.hash==='#theatre'||location.hash==='#finale';
const previewLevel=screenings?8:['#family','#relay'].includes(location.hash)?4:Number(location.hash.match(/^#(?:play|practice)-(\d+)$/)?.[1]||0);
if(previewLevel)G.sv={seen:1,u:5,pg:previewLevel>=6?1:0,hand:G.sv.hand,smooth:G.sv.smooth,adapt:G.sv.adapt,reach:structuredClone(G.sv.reach||{}),speed:G.sv.speed,speaker:G.sv.speaker,guides:G.sv.guides,vibrate:G.sv.vibrate,v:{mus:1,sn:1,vo:1,scene:1,...G.sv.v},off:G.sv.off,man:G.sv.man,q:G.sv.q,focus:G.sv.focus,t1:1};
const Q=new T.Vector3(),sv=G.sv;sv.r=sv.r||{};sv.u=sv.u||1;sv.v=sv.v||{mus:1,sn:1,vo:1};sv.g=sv.g||{};const save=()=>{G.sv=sv;if(!previewLevel&&!spectating)store.set(sv);document.body.classList.toggle('saved',!!sv.seen)};
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+(b-a)*Math.random();
// ---- 可跳過的演出 ----
class Skip extends Error{}
let S=null;class Scene{constructor(){this.dead=false;this.w=[];S=this}
  sleep(s){return new Promise((r,j)=>{if(this.dead)return j(new Skip);const o={r:()=>{clearTimeout(o.t);this.w=this.w.filter(x=>x!==o);r()},j};o.t=setTimeout(o.r,s*1000);this.w.push(o)})}
  poke(){const a=this.w.filter(o=>o.line);a.forEach(o=>o.r())}
  line(s){return new Promise((r,j)=>{if(this.dead)return j(new Skip);const o={line:1,r:()=>{clearTimeout(o.t);this.w=this.w.filter(x=>x!==o);r()},j};o.t=setTimeout(o.r,s*1000);this.w.push(o)})}
  tap(){return new Promise((r,j)=>{if(this.dead)return j(new Skip);const o={r:x=>{G.tap=()=>this.poke();this.w=this.w.filter(y=>y!==o);r(x)},j:e=>{G.tap=null;j(e)}};G.tap=(x,y)=>{o.r([x,y])};this.w.push(o)})}
  kill(){if(this.dead)return;this.dead=true;for(const o of this.w){clearTimeout(o.t);o.j(new Skip)}this.w=[];sub();tip();hide('#news');hide('#rx');G.tap=null;if(this.v&&this.v.s)A.cut(this.v.s,.1);if(this.oc)A.cut(this.oc,.3)}}
async function play(fn,{skip=true}={}){if(AU.ctx)A.bgm(false);const s=new Scene();if(skip)show('#skip');G.tap=()=>s.poke();try{await fn(s)}catch(e){if(!(e instanceof Skip))throw e}finally{s.kill();hide('#skip');S=null;$('#dzs').innerHTML='';G.on.length=0;camSet({o:G.tw?G.tw.b.o:G.cam.o});A.duck(1);post.lid.value=0;post.gray.value=0}}
const dur=t=>.9+t.length*.17;
// 說一句：配音＋字幕＋對嘴
export function say(id,p,o={}){const x=TX[id];if(!x)return{d:0};const v=voice(id,o)||{d:dur(x[1]),t0:AU.ctx?AU.ctx.currentTime:0,v:null};if(p){p.say(v.v?v:{d:v.d,t0:v.t0,v:{m:fake(v.d)}})}return{...v,x}}
const fake=d=>{const n=Math.ceil(d*25),a=[];for(let i=0;i<=n;i++){const q=Math.max(0,Math.sin(i*.9)*.5+Math.sin(i*2.3)*.4+.2);a.push(q*.7,Math.max(0,Math.sin(i*.7))*.5)}return a};
const P=k=>G.st&&G.st.by[k];
async function line(id,p,o={}){const s=S,v=say(id,p===undefined?P(TX[id][0]==='me'?'mo':TX[id][0]):p,o);s.v=v;sub(v.x[0],v.x[1]);A.duck(o.duck??.45);await s.line(v.d+(o.gap??.35));sub();A.duck(1)}
// ---- 換景 ----
const O={c1:{amp0:.12,own:(k,C)=>[C['quilt_'+k]],side:[1,1,-1]},c2:{amp0:.085,wid:.13,own:(k,C)=>[C['body_'+k]],pn:[0,1,0,0],fab:()=>1},c3:{amp0:.15,wid:.32,lw:1.7,own:(k,C)=>[C['quilt_'+k]]},c4:{own:(k,C)=>k==='baby'?[C.quilt_baby]:[],lw:6,wid:1.24,fab:n=>n==='quilt'?.7:0},c0:{},c5:{own:()=>[],fab:()=>1},c6:{own:()=>[],fab:()=>1},c7:{own:()=>[],fab:()=>1,bl:.25},c8:{own:()=>[],fab:()=>1,bl:.30},c9:{own:()=>[],fab:()=>1},ca:{own:()=>[],fab:()=>1,bl:.28},cb:{own:()=>[],fab:()=>1,bl:.28},cc:{own:()=>[],fab:()=>1,bl:.25}};
const pre={};export const preload=n=>pre[n]||(pre[n]=(async()=>{const b=await prefetch(`a/${n}.json`);if(!b)return;const j=JSON.parse(await b.text());for(const h of j.m.heads)await headData(h.k);for(const k in j.m.pl)await prefetch(`a/${n}_${k}.${k==='I'?'png':'webp'}`)})().catch(()=>{}));
const SD={},songs=async n=>{if(SD[n])return;SD[n]=1;for(const k of ['pulse','choir','live','curtain'])await prefetch(`a/${k}${n}.mp3`)};const later=(...a)=>a.reduce((p,x)=>p.then(()=>typeof x==='number'?songs(x):preload(x)),Promise.resolve()).catch(()=>{});
const live=()=>{if(S&&S.dead)throw new Skip};
export async function shot(n,li,o={}){live();if(o.black!==0)await black(true,o.black??.25);live();G.g=null;G.on.length=0;const s=new Stage(n,{...O[n],...(o.o||{})});G.def=null;V.lean=V.jolt=0;await s.load();live();G.st=s;G.lt=[...li];G.li=[...li];G.dr=o.dr||0;G.drT=o.dr||0;G.dim=G.dT=1;G.bpm=o.bpm||54;camSet(o.cam||{});for(const p of s.P){p.wo=null}if(o.init)o.init(s);if(o.black!==0||o.open)black(false,o.fade??.35);return s}
export async function main(n,o={}){await black(true,.25);G.g=null;G.on.length=0;const s=await enter(n);G.bpm=DEF[n].bpm;camSet(o.cam||{});if(o.li){G.lt=[...o.li];G.li=[...o.li]}G.drT=o.dr??0;G.dr=o.dr??0;black(false,.4);return s}
// 睡著的人自己打呼（背景生活感）
function doze(ks,{every=1.6,g=.4,oct=0,words:w=true}={}){let t0=0;const f=(t)=>{if(t<t0)return;t0=t+every*rnd(.7,1.3)/Math.max(1,ks.length/2);const k=pick(ks),p=P(k);if(!p||p.wake>.3||p.talk||p.hold)return;p.inhT=t;const m={fan:43,zhen:62,xia:79,lai:55,cai:67,du:64,ke:86,hu:45,meng:55,fang:40,yan:40,ba:41,ma:64,jie:74,dog:57,baby:84,mo:50,wen:64,bao:48,lun:71,tong:79,yu:48,mi:55,lei:72,bian:62,hou:66,gan:52,guo:74,liu:79,mian:43,ao:76,jing:69}[k]||55;setTimeout(()=>{if(!G.st||G.st.by[k]!==p)return;p.inh=0;p.bl=0;p.puff(.7);snore(k,m+oct,{g,pan:rnd(-.3,.3)});if(w)pop(p,k,.8)},420)};G.on.push(f,(t)=>{for(const k of ks){const p=P(k);if(p&&p.inhT&&t-p.inhT<.42){p.inh=(t-p.inhT)/.42;p.bl=p.inh*.7}}})}
export function pop(p,k,z=1,gold){const o=plate(p.mouth(Q),{}),n=Math.random()*3|0;emit({k:`w_${k}_${n}${gold?'g':''}`,x:o.x+p.side*.05,y:o.y+.05,vx:p.side*.05,vy:.16,dr:1.4,s:.048*z,s1:.058*z,r:p.side*-.1,life:.9,pop:1,sway:[7,.03,0]})}
const zz=(p,z=1)=>{const f=(t)=>{if(Math.random()<.016){const o=plate(p.top(Q),{});emit({k:'z'+(1+(Math.random()*3|0)),x:o.x+rnd(-.03,.05),y:o.y-.02,vx:.03,vy:.09,s:.016*z,s1:.034*z,life:2.2,a:.9,r:rnd(-.3,.3),sway:[2.4,.05,Math.random()*6]})}};G.on.push(f);return f};
const awake=(p,w=0,look=[0,0])=>{p.wake=1;p.wT=w;p.look=look};
const insts=ks=>Promise.all(ks.map(k=>A.loadInst([k])));
// ---- 序章 ----
async function prologue(){await play(async s=>{
  await Promise.all([A.loadBase(),insts(['fan','zhen','xia','mo','cai','lai','hu']),A.loadVoice('1'),A.get('open.mp3').catch(()=>null)]);words(['fan','zhen','xia']);
  let st=await shot('c5',[.62,.34,0],{bpm:70,open:1,fade:1.2});const mo=P('mo');mo.sT=.5;mo.mood=0;let act=1;later('c0','c1','s1',1);const m=new T.Matrix4(),R=new T.Matrix4();
  G.on.push((t,dt,bt)=>{const b=bt*Math.PI;[['arm_R',1],['arm_L',-1]].forEach(([k,sd],i)=>{const c=st.C[k];if(!c)return;const z=c.pv,a=act*(.16*Math.sin(b+(i?.5:0))+.10*Math.sin(b*2))+(1-act)*-.55*1;R.makeRotationY(a*sd);m.makeTranslation(...z).multiply(R).multiply(new T.Matrix4().makeRotationX(act*.12*Math.cos(b)-(1-act)*.1)).multiply(new T.Matrix4().makeTranslation(-z[0],-z[1],-z[2]));c.u.M.value.copy(m)});mo.rT=act*Math.sin(b*.5)*.07;mo.yT=act*Math.sin(b*.5+1)*.12});
  // 三年前是真的管弦樂團（檔案第 14 秒是最後一個音）
  const D=i=>(AU.V&&AU.V.L[i]&&AU.V.L[i].d)||dur(TX[i][1]),ld=Math.min(13.4,D('me_p1')+D('me_p2')+3.0),tE=AU.ctx.currentTime+.1+ld;const oc=s.oc=await A.clip('open.mp3',14-ld,.1,.78).catch(()=>null);G.free=0;camSet({z:1.0,y:0});camTo({z:1.12},9);
  await s.sleep(.8);await line('me_p1',null);await line('me_p2',null);await s.sleep(Math.max(.1,tE-AU.ctx.currentTime-.9));sub('me',TX.me_p3[1],2.6);say('me_p3');await s.sleep(.9);act=0;G.kick=1;await s.sleep(2.4);A.cut(oc,1.2);s.oc=null;
  mo.sT=1;awake(mo,.1);await line('me_p4');
  await shot('c0',[.55,.36,0],{black:.12,cam:{z:1.55,y:-.35,x:-.12}});A.amb('hall',1);const sn=['fan','zhen','cai','lai','hu','xia'];let t0=0;G.on.push(t=>{if(t>t0){t0=t+rnd(.35,.8);const k=pick(sn);snore(k,pick([43,50,55,60,67]),{g:rnd(.16,.42),pan:rnd(-.8,.8)});emit({k:Math.random()<.5?'z'+(1+(Math.random()*3|0)):`w_${pick(['fan','zhen','xia'])}_${Math.random()*3|0}`,x:rnd(-.42,.42),y:rnd(-.55,.5),vy:.10,vx:rnd(-.03,.03),s:rnd(.022,.04),life:1.8,a:.95,r:rnd(-.2,.2),pop:.6})}});
  camTo({z:1.25,y:.05,x:.05},3.2);await s.sleep(.7);await line('me_p5',null);camTo({z:1.0,y:0,x:0},2.4);await s.sleep(1.4);
  await shot('c5',[.72,.30,0],{black:.08,cam:{z:1.35,y:.05}});const m2=P('mo');awake(m2,1);m2.lidT=1.08;act=0;camTo({z:1.62,y:.07},4);G.on.push(()=>{for(const[k,i]of[['arm_R',0],['arm_L',1]]){const c=G.st.C[k],z=c&&c.pv;if(c)c.u.M.value.makeTranslation(...z).multiply(new T.Matrix4().makeRotationY(i?.55:-.55)).multiply(new T.Matrix4().makeTranslation(-z[0],-z[1],-z[2]))}});await s.sleep(.8);await line('me_p6',m2,{gap:.9});
  $('#np h1').innerHTML='全場睡著<br>指揮站著';$('#np h2').textContent='名指揮莫眠登台　兩千觀眾無一倖免';$('.ph').style.backgroundImage='url(a/news1.webp)';$('.tx').textContent='昨晚音樂廳座無虛席，鼾聲四起。樂評人表示：「我本來有失眠，現在好了。」醫學中心已詢問錄音版權。莫眠本人拒絕受訪，據悉整夜未眠。';show('#news');sfx('paper',1);voice('news_h1');await s.sleep(2.6);await line('me_p7',null);hide('#news');
  st=await shot('c1',[.9,.35,0],{cam:{z:1.0}});const mm=P('mo');awake(mm,.15);A.amb('hut',1);doze(['fan','zhen'],{every:1.5,g:.4});camTo({z:1.12,y:.06},8);await s.sleep(.5);await line('me_p8');mm.look=[-.2,.3];await line('me_p9');mm.look=[-.55,0];mm.yT=-.22;await line('me_p10');P('fan').puff(1.2);snore('fan',43,{g:.9});pop(P('fan'),'fan',1.3);mm.gT=.8;mm.mood=.8;await s.sleep(.7);mm.look=[0,0];mm.yT=0;await line('me_p11')})}
// ---- 第一關：發現鼾聲是音符（互動教學）----
const G4=(w,m,g)=>A.tune(w,m,{g:g*1.45,dur:.5})||snore(w?'zhen':'fan',m-12*(w?0:1),{g}); // 小夜曲的那幾個音：兩個人在同一個八度接力，才聽得出是莫札特
async function intro1(){await Promise.all([A.loadBase(),insts(['fan','zhen','xia','mo']),A.loadVoice('1'),A.loadTune(1)]);words(['fan','zhen','xia']);await play(async s=>{
  await shot('c1',[.9,.35,0],{cam:{z:1.15,x:-.06,y:.05}});later('s1',1);A.amb('hut',1);const mo=P('mo'),fa=P('fan'),zh=P('zhen');awake(mo,0,[-.55,.05]);mo.yT=-.2;mo.mood=.7;camTo({z:1.0,x:-.155,y:.02},1.1);await s.sleep(.5);
  const bub=async(p,k,m,txt)=>{let on=1,t0=null;const f=t=>{t0??=t;if(on){p.bl=.35+.55*sm(0,.6,t-t0)+.12*Math.sin((t-t0)*7);p.inh=.8;p.bub.u.li.value=1.1;const o=plate(p.nose(Q),{});im({k:'dash',x:o.x+p.side*.02,y:o.y+.01,s:.085,r:t,a:.9})}};G.on.push(f);if(spectating)await s.sleep(1.1);else{tip(txt);await s.tap()}on=0;G.on=G.on.filter(x=>x!==f);tip();p.bl=0;p.inh=0;p.puff(1.2);const o=plate(p.nose(Q),{});emit({k:'burst',x:o.x,y:o.y,s:.05,s1:.13,life:.25,c:[1,.9,.5]});sfx('pop1',.5);sfx('poke',.6);G4(k==='zhen'?1:0,m,1);pop(p,k,1.4,true)};
  sub('me',TX.me_t1[1],2.5);say('me_t1',mo);await s.sleep(1.1);await bub(fa,'fan',67,'點一下，<em>戳破它</em>');await s.sleep(.55);mo.wT=.6;mo.mood=0;await line('me_t2');mo.look=[.55,.05];mo.yT=.2;camTo({z:1.0,x:.155,y:.02},.8);await bub(zh,'zhen',62,'那邊也有一個');await s.sleep(.55);mo.wT=.9;await line('me_t3');
  camTo({z:1.05,x:0,y:.02},.8);sub('me',TX.me_t4[1]);const N=[[0,67,0],[.74,62,1],[.98,67,0],[1.72,62,1],[1.96,67,0],[2.21,62,1],[2.46,67,0],[2.70,71,1],[2.95,74,1]];const v4=say('me_t4',mo,{g:.8});for(const[t,m,w]of N)setTimeout(()=>{if(s.dead)return;const p=w?zh:fa,k=w?'zhen':'fan';p.puff(.9);G4(w,m,.9);pop(p,k,1,true)},300+t*1000);await s.sleep(Math.max(3.9,v4.d+.3));sub();mo.look=[0,0];mo.yT=0;mo.wT=1;await line('me_t5');mo.lidT=1.05;await line('me_t6');await line('me_t7');mo.sT=.7;await line('me_t8')})}
// 練習：在真正的場地上一直給，直到點對
async function drill(n,plan,{duo}={}){const d=DEF[n],s=S;await Promise.all([A.loadBase(),charts(),A.json(`m${d.song}.json`),A.loadInst(d.lanes)]);if(s.dead)throw new Skip;let done=0;camTo({z:1,x:0,y:0,o:1},.9);const g=mini(n,duo);G.g=g;g.run=true;
  $('#hud').classList.toggle('teach',!!g.hand);show('#hud',!!g.hand);
  try{
    for(const p of plan){let ok=false,tries=0;while(!ok&&!s.dead&&tries++<3){ok=await p(g,s)}done++}
  }finally{
    $('#hud').classList.remove('teach');hide('#hud');G.g=null;calm()
  }
}
function mini(n,duo){ // 沒有音樂的小型遊戲：時間由自己走
  const g=newGame(n,false,UI(n,true),duo,false,sv.d?0:sv.hand);g.N=[];for(const l of g.lanes){l.a=[];l.h=0}g.other=[];g.SW=[];g.ev=[];g.haz=[];g.mini=true;g.lose=(k,l,v)=>{const p=g.st.P[l];if(p)p.miss(.6);sfx('stir',.4)};g.fail=()=>{};g.g=60;MU.t0=AU.ctx.currentTime;A.sync(true);g.end=1e9;g.tot=1;for(const k in g.w)g.w[k]=0;if(g.D){g.mi=0;for(const d of g.D)d.tot=1;g.last=null}return g}
let noteId=100000; // 編號要是整數，漏拍時靠它挑人
const note=(g,ty,l,dt,o={})=>{const t=g.t<-5?A.songT()+dt:g.t+dt,n={i:noteId++,ty,l,b:g.bm.B(t),d:0,m:o.m??60,v:.8,k:o.k||0,g:0,mh:0,t,e:t+(o.len||0),s:0,c:[0,0],sd:l===9?2:g.who?g.who(l,t):0,...o};if(l===9)g.other.push(n);else{g.lanes[l].a.push(n);g.lanes[l].a.sort((a,b)=>a.t-b.t)}return n};
// 教學用的一筆滑：四隻粉紅羊要編成一組，遊戲才知道是同一筆
const slide=(g,dt,dir,gap=.2,m=[55,57,59,62])=>{const G_={a:[],t:(g.t<-5?A.songT():g.t)+dt,dir};for(let i=0;i<4;i++){const n=note(g,'sw',dir>0?i:3-i,dt+i*gap,{m:m[i],k:i});n.G=G_;G_.a.push(n)}g.SW.push(G_);return G_.a};
const until=(s,f,m=12)=>new Promise((r,j)=>{const t0=performance.now(),k=()=>{if(s.dead)return j(new Skip);if(f())return r(true);if(performance.now()-t0>m*1000)return r(false);setTimeout(k,40)};k()});
async function teach1(){await main(1,{li:[1,.62,0]});await play(async s=>{A.amb('hut',.8);
  await drill(1,[async(g,s)=>{tip('小羊碰到圈，就<em>點那個人的頭</em><br>整顆頭都能點，也可以直接點羊');const a=note(g,'tap',1,2.3,{m:67}),b=note(g,'tap',0,3.4,{m:55}),c=note(g,'tap',2,4.5,{m:79});await until(s,()=>[a,b,c].every(n=>n.s===1||n.s===2));const ok=[a,b,c].filter(n=>n.s===1).length>=2;if(!ok)tip('再一次<br>等小羊<em>落到白圈上</em>再點');else sfx('spark',.4);await s.sleep(.8);return ok}]);
  tip();sub('me',TX.me_t9[1]);const v=say('me_t9',null,{maxDuration:1.14});await s.line(v.d+.2);sub();
  await drill(1,[async(g,s)=>{tip('橘羊到圈時<em>按住</em><br>金色尾巴收完就<em>放開</em>');const a=note(g,'hold',0,2.2,{m:50,len:1.7});await until(s,()=>a.s===1||a.s===2,8);const ok=a.s===1;if(!ok)tip('再一次。<em>按住不要放</em><br>看到「放！」再鬆手');else sfx('gold',.5);await s.sleep(1.1);return ok}]);
  tip();sub('me',TX.me_t10[1]);const w=say('me_t10');await s.line(Math.min(6,w.d+.2));sub('me',TX.me_t11[1]);const x=say('me_t11');await s.line(x.d+.2);sub()});sv.t1=1;save()}
// ---- 雙人：第一次先教大羊 ----
let hfT=0;function halves(s){const e=$('#hf');clearTimeout(hfT);e.classList.add('on');hfT=setTimeout(()=>e.classList.remove('on'),s*1000)}
async function teachDuo(n){const d=DEF[n];await Promise.all([ready(n),A.loadVoice('0'),A.loadInst(d.lanes)]);await main(n,{li:[...d.light]});document.body.classList.add('duo');document.body.classList.remove('dsw');await play(async s=>{A.amb(d.amb,d.ambG*.6);
  $('#hf').classList.add('on');sub('me',TX.me_k1[1]);const a=say('me_k1');await s.line(a.d+.25);sub('ao',TX.ao_d1[1]);const b=say('ao_d1');await s.line(b.d+.25);sub('me',TX.me_k2[1]);const c=say('me_k2');await s.line(c.d+.3);sub();$('#hf').classList.remove('on');
  await drill(n,[async(g,s)=>{tip('大羊下來了<br><em>兩個人一起點</em>');const c1=note(g,'co',9,2.8,{m:62,v:.9});await until(s,()=>c1.s===1||c1.s===2,7);const ok=c1.c[0]&&c1.c[1];if(!ok)tip('再一次<br>左邊右邊<em>同時點</em>');else sfx('gold',.5);await s.sleep(1.1);return ok}],{duo:true})});$('#hf').classList.remove('on');sv.td=1;save();tip()}
// ---- 第二關 ----
async function intro2(){await Promise.all([A.loadBase(),insts(['cai','lai','du','ke','mo']),A.loadVoice('2')]);words(DEF[2].lanes);await play(async s=>{
  const st=await shot('c2',[.7,.85,0],{cam:{z:1.12,x:-.10,y:.10}});later('s2',2);train();st.C.leek1.mesh.visible=false;A.amb('train',1);const mo=P('mo'),ca=P('cai');awake(mo,0);mo.sT=.4;await s.sleep(.5);await line('me_b1');mo.sT=0;mo.look=[.5,0];mo.yT=.18;camTo({z:1.05,x:.06,y:.08},1.2);ca.puff(1);snore('cai',67,{g:.8});pop(ca,'cai',1.1);await s.sleep(1.1);ca.puff(1.1);snore('cai',69,{g:.9});pop(ca,'cai',1.2);mo.wT=.5;await s.sleep(.9);mo.look=[0,0];mo.yT=0;mo.wT=0;mo.mood=.7;await line('me_b2');
  await main(2);const g0=DEF[2];A.amb('train',1);doze(DEF[2].lanes,{every:1.1,g:.5});await s.sleep(1.4);G.on.length=0;sub('me',TX.me_b3[1]);const v=say('me_b3');await s.line(v.d+.1);sub();
  if(!sv.t2){await drill(2,[async(g,s)=>{tip('過彎！順著方向<br><em>一筆滑過去</em>');const t=g.t<-5?A.songT()+2.5:g.t+2.5,G_={a:[],t,dir:1};for(let i=0;i<4;i++){const n=note(g,'sw',i,2.5+i*.17,{m:62+[0,2,5,9][i],k:i});n.G=G_;G_.a.push(n)}g.SW=[G_];await until(s,()=>G_.a.every(n=>n.s),7);const ok=G_.a.filter(n=>n.s===1).length>=3;tip(ok?'':'手指按著<em>從左滑到右</em>');if(ok)sfx('gold',.5);await s.sleep(.9);return ok}]);sv.t2=1;save()}tip()})}
function train(){let d=0;bg.u.win.value=1;G.on.push((t,dt)=>{d+=dt*.55;bg.u.ride.value.set(d,0,.10,Math.sin(t*1.3)*.002+.10);V.jolt=Math.pow(Math.max(0,Math.sin(d*24)),18)*.003})}
// ---- 第三關 ----
async function intro3(){await Promise.all([A.loadBase(),A.loadGrit(),insts(['hu','meng','fang','yan','mo']),A.loadVoice('3')]);words(DEF[3].lanes.concat('yan'));await play(async s=>{
  await shot('c3',[1,.5,0],{cam:{z:1.0,x:-.1}});later('s3',3);A.amb('barrack',1);const mo=P('mo');awake(mo,0);mo.mood=.4;camTo({z:1.14,x:-.12,y:.06},8);await s.sleep(.5);await line('me_c1');await line('me_c2');mo.look=[.5,0];P('yao').gT=1;A.grind(0,.23,.89);await s.sleep(.25);A.grind(3,.38,.92);await s.sleep(.5);P('yao').gT=0;mo.look=[0,0];await line('me_c3');
  await main(3);const d=DEF[3];A.amb('barrack',1);d.up=1;const y=d.yan;awake(y,.5);y.mood=1;sfx('boots',.8);await s.sleep(.5);await line('yan_s1',y);G.li=[1,1.3,0];sfx('torch',1);d.lamp=1;G.lt=[.95,.42,0];await line('yan_s2',y);d.up=0;d.lamp=0;y.wake=0;await s.sleep(.4);sub('me',TX.me_c4[1]);say('me_c4');await s.line(3.1);sub();
  if(!sv.t3){await drill(3,[async(g,s)=>{const t=g.t<-5?A.songT():g.t;tip('看到<em>「噓！」</em>先避開那張床<br>有羊的床照常點');g.haz=[{b0:0,b1:0,l:1,t0:t+.9,t1:t+4.6,c:0}];const a=note(g,'tap',0,2.2,{m:47}),b=note(g,'tap',2,3.3,{m:43});const c0=g.caught;await until(s,()=>[a,b].every(n=>n.s),7);await s.sleep(.6);const ok=[a,b].some(n=>n.s===1)&&g.caught===c0;if(!ok)tip('再一次。點<em>沒被照到</em>的人');await s.sleep(.8);return ok},
    async(g,s)=>{tip('姚亞磨牙：按住<em>左右搓</em>');sub('me',TX.me_c6[1],3);say('me_c6');const a=note(g,'rub',3,2.6,{len:2.2,d:4});a.b=g.bm.B(a.t);a.d=g.bm.B(a.e)-a.b;await until(s,()=>a.s===1||a.s===2,8);const ok=a.s===1;if(!ok)tip('再一次<br>按著他，<em>快快左右搓</em>');else sfx('gold',.5);await s.sleep(.9);return ok}]);sv.t3=1;save()}
  tip();sub('me',TX.me_c5[1]);say('me_c5');await s.line(2.8);sub()})}
// ---- 第四關 ----
async function intro4(){await Promise.all([A.loadBase(),insts(['ba','ma','jie','dog','baby','mo']),A.loadVoice('4')]);words(DEF[4].lanes.concat('baby'));await play(async s=>{
  await main(4);later('c4',4);const d=DEF[4];A.amb('home',1);doze(['ba','ma','jie','dog'],{every:1.5,g:.32});camSet({z:1.05,y:.1});await s.sleep(.3);await line('me_d1',null);await line('me_d2',null);
  const foc=async(k,id,z)=>{const p=d.S.by[k],o=plate(p.mouth(Q),{});camTo({z:1.75,x:o.x*.8,y:o.y*.62},.55,'o');await s.sleep(.35);say(z,p);dream(sc(p),TX[z][1],2.0);await s.sleep(.9);await line(id,null)};await foc('ba','me_d3','ba_z1');await foc('ma','me_d4','ma_z3');{const p=d.S.by.baby,o=plate(p.mouth(Q),{});camTo({z:1.75,x:o.x,y:o.y*.62},.55,'o');await s.sleep(.4);p.lidT=.96;p.look=[-.54,.26];p.wT=.4;await s.sleep(.8);await line('me_d5',null)}
  await shot('c4',[1.05,.7,0],{cam:{z:1.1}});const mo=P('mo');awake(mo,0);mo.mood=.5;bg.u.tv.value=0;camTo({z:1.25,y:.05},3);await s.sleep(.4);await line('me_d6');
  await main(4);
  const baby=d.baby,dad=d.P[0],o=plate(baby.mouth(Q),{});
  baby.lidT=.96;baby.look=[-.4,.12];camTo({z:1.44,x:o.x,y:o.y*.65},1);
  sub('','全家都睡了。只剩莫眠，還有莫哭。');await s.line(2.3);
  dad.puff(.92);snore('ba',50,{g:.75});pop(dad,'ba',1);await s.sleep(.28);
  baby.lidT=.28;baby.sT=.7;sub('','爸爸一打呼，莫哭的眼皮就往下掉。');await s.line(2.2);
  baby.lidT=.6;baby.look=[0,0];camTo({z:1,x:0,y:0},.85);
  sub('me','那就讓全家，給你唱首搖籃曲吧。');await s.line(2.1);sub();
  if(!sv.t4){
    if(sv.hand&&!sv.d){
      sub('me','兩個一起。');say('me_d7',null,{maxDuration:1.26});await s.line(1.48);sub()
    }else await line('me_d7',null);
    await drill(4,[async(g,s)=>{
      const keys=matchMedia('(pointer:fine)').matches;
      tip('兩隻羊一起到，<em style="color:#5cffde">青色</em>唱低音<br>'+(g.hand?'用一根手指點<em>其中一人</em>':keys?'同時按 <em>D ＋ J</em>，再按 <em>F ＋ K</em>':'<em>兩根手指一起點頭</em>'));
      const pair=(lead,low,t,m)=>[note(g,'tap',lead,t,{m}),note(g,'tap',low,t,{m:38,voice:'bass'})];
      const taps=[...pair(2,0,2.3,74),...pair(1,3,3.6,78)];
      await until(s,()=>taps.every(n=>n.s),7);
      const ok=taps.filter(n=>n.s===1).length>=3;
      if(!ok)tip(g.hand?'再一次，點一人就好。':'再一次。左手右手<em>同時</em>');else sfx('gold',.5);
      await s.sleep(.8);return ok
    }]);sv.t4=1;save()
  }
  tip()})}
async function intro5(){await Promise.all([A.loadBase(),insts(DEF[5].lanes.concat(['mo','yan'])),A.loadVoice('5')]);await play(async s=>{
  const st=await main(5,{li:[.6,.05,0]});later(5,'c6');A.amb('hall',1);camSet({z:1.5,y:-.45});camTo({z:1.0,y:0},7);await s.sleep(.6);await line('me_e1',null);G.lt=[.6,.85,0];sfx('curtain',.7);await line('me_e2',null);await s.sleep(.4);await line('me_e3',null);
  if(!sv.t5){await drill(5,[async(g,s)=>{tip('羊抱著箭頭落到他身上<br>按住他，<em>往那邊撥</em>');const q=[note(g,'fl',1,2.6,{m:66,k:3}),note(g,'fl',2,4.2,{m:67,k:2})];await until(s,()=>q.every(n=>n.s===1||n.s===2),9);const ok=q.some(n=>n.s===1);if(!ok)tip('再一次<br>手指放在他身上，<em>往箭頭那邊撥</em>');else sfx('gold',.5);await s.sleep(.9);return ok}]);sv.t5=1;save()}tip()})}
// ================= 安可場：白天也打呼 =================
const OP=[0,0,0,0,0,0,1,1,1]; // 做好的新場地
async function mart(){await Promise.all([A.loadBase(),insts(['mo']),A.loadVoice('6')]);await play(async s=>{
  const st=await shot('c7',[.52,.80,0],{cam:{z:1.0,y:.0},open:1});later('c8','s6',6);A.amb('store',1);const mo=P('mo'),ao=P('ao');awake(mo,.05);mo.mood=.2;awake(ao,0);ao.lidT=.50;ao.mood=.1;camTo({z:1.10,y:.02},9);await s.sleep(.6);sfx('door',.8);await s.sleep(.5);ao.look=[0,0];await line('ao_g1');mo.look=[.5,0];mo.yT=.18;await s.sleep(.4);mo.look=[0,0];mo.yT=0;await line('me_g1');await line('me_g2');ao.look=[-.5,0];ao.yT=-.18;await line('ao_g2');mo.look=[.5,0];mo.yT=.2;mo.wT=.3;await line('me_g3');ao.look=[0,0];ao.yT=0;await line('ao_g3');await line('ao_g4');ao.lidT=.72;await line('ao_g5');camTo({z:1.22,x:.05,y:.03},1.4);await line('ao_g6');mo.wT=.9;mo.lidT=1.05;mo.mood=0;G.kick=.6;await line('me_g4');ao.look=[-.55,0];ao.yT=-.2;ao.mood=.8;await line('ao_g7');camTo({z:1.12,x:-.05,y:.02},.8);mo.look=[0,0];mo.yT=0;await line('me_g5')});sv.p2=1;save()}
async function intro6(){await Promise.all([A.loadBase(),insts(['wen','bao','lun','tong','mo']),A.loadVoice('6')]);words(DEF[6].lanes.concat('jing'));if(!sv.p2)await mart();await play(async s=>{
  await shot('c8',[.62,.95,0],{cam:{z:1.0}});later('s6',6);A.amb('lib',1);const mo=P('mo'),ao=P('ao');awake(mo,.1);awake(ao,0);ao.lidT=.55;camTo({z:1.1,y:.03},8);let t0=0;G.on.push(t=>{if(t>t0){t0=t+rnd(.9,1.7);const k=pick(['wen','bao','lun','tong']);snore(k,{wen:64,bao:48,lun:71,tong:79}[k],{g:rnd(.18,.34),pan:rnd(-.6,.6)});emit({k:`w_${k}_${Math.random()*3|0}`,x:rnd(-.36,.36),y:rnd(.45,.72),vy:.07,s:.030,life:1.3,a:.8,pop:.7,r:rnd(-.15,.15)})}});await s.sleep(.5);ao.look=[-.35,.1];await line('ao_h1');mo.look=[.4,.1];await line('me_h1');ao.look=[0,0];await line('ao_h2');mo.look=[0,.45];mo.wT=.7;mo.mood=0;await s.sleep(.5);await line('me_h2');mo.look=[0,0];mo.lidT=1.05;await line('me_h3');
  await main(6);const d=DEF[6],j=d.J;A.amb('lib',1);doze(d.lanes,{every:1.3,g:.34});d.film=1;await s.sleep(1.2);G.on.length=0;d.up=1;awake(j,.2);j.mood=1;j.lidT=.9;G.kick=.8;sfx('shush',1);shout('噓——！');await line('jing_s1',j);await line('me_h4',null);{const o=plate(j.mouth(Q),{});camTo({z:1.45,x:o.x*.7,y:o.y*.55},.8)}j.mood=.3;await line('jing_s2',j,{gap:.15});camTo({z:2.3,x:0,y:-.20},.7);sfx('gold',.4);await s.sleep(1.5);camTo({z:1.0,x:0,y:0},.7);await line('ao_h3',null);d.up=0;d.film=0;j.wake=0;await s.sleep(.5);
  if(!sv.t6){await drill(6,[async(g,s)=>{sub('me',TX.me_h5[1],3.2);say('me_h5');tip('抱著紙的羊<br>往箭頭方向<em>撥過去</em>');const a=note(g,'fl',1,2.6,{m:64,k:3}),b=note(g,'fl',2,4.0,{m:67,k:2});await until(s,()=>[a,b].every(n=>n.s===1||n.s===2),8);const ok=(g.cP+g.cG)>0&&g.fl2>0;if(!ok)tip('再一次<br>手指放在他身上，<em>往旁邊撥</em>');else sfx('gold',.5);await s.sleep(.9);return ok}]);sv.t6=1;save()}
  tip();sub('me',TX.me_h6[1]);{const v=say('me_h6');await s.line(v.d+.2)}sub()})}
async function outro6(s,st,d){insts(['jing']);d.film=1;A.amb('lib',.6);G.lt=[.10,.12,1.05];await s.sleep(.6);sfx('chime3',.8);await s.sleep(1.5);sub('jing',TX.jing_o1[1]);const v=say('jing_o1');await s.line(v.d+.3);sub();for(const k of d.lanes)up(P(k),.5);await line('wen_o1');await line('bao_o1');P('lun').wT=.9;await line('lun_o1');d.up=1;d.J.wake=0;d.J.lidT=0;d.J.wT=0;d.J.sT=.6;await s.sleep(.7);{const o=plate(P('tong').mouth(Q),{});camTo({z:1.3,x:o.x*.5,y:.04},.7)}P('tong').look=[-.5,.4];P('tong').yT=-.2;await line('tong_o1');{const o=plate(d.J.mouth(Q),{});camTo({z:1.7,x:o.x*.8,y:o.y*.7},.8);zz(d.J,1.1)}d.J.puff(.8);snore('jing',69,{g:.7});await s.sleep(1.3);d.J.puff(.8);snore('jing',67,{g:.7});await s.sleep(.9);
  await shot('c8',[.10,.12,1.05],{cam:{z:1.05}});const mo=P('mo'),ao=P('ao');awake(mo,0);awake(ao,0);ao.lidT=.42;A.amb('lib',.6);await s.sleep(.4);ao.look=[-.3,.2];await line('ao_h4');mo.look=[.5,0];mo.yT=.2;await line('me_h7');ao.look=[0,0];ao.lidT=.30;await line('ao_h5',undefined,{gap:.6});ao.lidT=.62;await line('ao_h6');mo.look=[0,0];mo.yT=0;mo.sT=.5;await s.sleep(.5)}
const face=async(s,p,z=1.6,t=.7,k=.8)=>{const o=plate(p.mouth(Q),{});camTo({z,x:o.x*k,y:o.y*.55,o:0},t);await s.sleep(t*.7)};
const shout=(t,gd)=>{const e=$('#shout');e.textContent=t;e.classList.remove('on','gd');void e.offsetWidth;e.classList.add('on');if(gd)e.classList.add('gd')};
async function intro7(){await Promise.all([A.loadBase(),insts(['yu','mi','bian','lei','mo']),A.loadVoice('7')]);words(DEF[7].lanes);await play(async s=>{
  await shot('c9',[.75,.5,.05],{cam:{z:1.0}});later('s7',7);A.amb('cine',1);const mo=P('mo'),ao=P('ao');awake(mo,.1);awake(ao,0);ao.lidT=.52;G.on.push(t=>{const k=.5+.5*Math.sin(t*2.7)*Math.sin(t*1.3+1);G.lt=[.72,.34+.34*k,.30*(1-k)]});camTo({z:1.12,y:.05},9);await s.sleep(.6);await line('ao_i1');mo.look=[.5,0];mo.yT=.2;await line('me_i1');ao.look=[-.4,0];await line('ao_i2');ao.look=[0,0];mo.look=[0,0];mo.yT=0;mo.lidT=1.05;await s.sleep(.7);
  await main(7);const d=DEF[7];d.film=1;A.amb('cine',1);const yu=P('yu');awake(yu,.1);yu.lidT=.8;yu.mood=.7;await s.sleep(.5);await face(s,yu,1.7,.7,.9);await line('yu_s1',yu,{gap:.1});yu.wake=0;yu.lidT=0;yu.wT=0;await s.sleep(.35);yu.puff(1.1);snore('yu',45,{g:.9});pop(yu,'yu',1.2);await s.sleep(1.0);camTo({z:1.0,x:0,y:0},.7);doze(d.lanes,{every:1.0,g:.36});d.bx=1;d.ln=1;G.kick=.9;d.burst(12);sfx('corn1',.7);await s.sleep(.6);await line('me_i2',null);await line('me_i3',null);G.on.length=0;
  if(!sv.t7){await drill(7,[async(g,s)=>{sub('me',TX.me_i4[1],3);say('me_i4');tip('等大羊<em>爆開</em>再連點<br>點哪裡都可以');const a=note(g,'mash',9,2.6,{len:3.0,m:60});await until(s,()=>a.s===1||a.s===2,9);const ok=a.s===1;if(!ok)tip('再一次。<em>點快一點！</em>');else sfx('gold',.6);await s.sleep(.8);return ok},
    async(g,s)=>{sub('me',g.hand?'兩個人靠在一起。':TX.me_i5[1],g.hand?2.2:4);say('me_i5',null,g.hand?{maxDuration:2.24}:{});tip(g.hand?'橘羊同時到圈，<em>按住其中一人</em><br>看到「放！」再鬆手':'兩隻橘羊到圈就<em>一起按住</em><br>看到「放！」再鬆手');const a=note(g,'hold',2,3.2,{len:1.7,m:62}),b=note(g,'hold',3,3.2,{len:1.7,m:69});await until(s,()=>[a,b].every(n=>n.s===1||n.s===2),9);const ok=a.s===1&&b.s===1;if(!ok)tip(g.hand?'再一次，<em>按住一個人</em>。':'再一次。兩根手指<em>一起按住</em>');else sfx('gold',.6);await s.sleep(.8);return ok}]);sv.t7=1;save()}tip()})}
async function outro7(s,st,d){d.film=0;A.amb('cine',.6);G.lt=[1,1,1];await s.sleep(.9);sfx('reel',.6);await s.sleep(.9);d.film=2;sfx('knock',.7);sub('dan',TX.dan_s1[1]);const v=say('dan_s1');G.kick=.5;await s.line(v.d+.25);sub();for(const k of d.lanes)up(P(k),.5);const b=P('bian'),l=P('lei');await face(s,b,1.5,.6,.85);b.look=[.2,.1];await line('bian_o1');l.look=[-.6,0];l.yT=-.15;l.mood=1;await line('lei_o1');b.look=[.5,-.2];b.wT=.9;await line('bian_o2');await face(s,P('mi'),1.5,.6,.85);P('mi').look=[0,-.7];P('mi').mood=0;await line('mi_o1');await face(s,P('yu'),1.6,.6,.85);P('yu').mood=.8;await line('yu_o1');camTo({z:1,x:0,y:0},.6);
  await shot('c9',[.6,.95,.10],{cam:{z:1.05}});const mo=P('mo'),ao=P('ao');awake(mo,0);awake(ao,0);ao.lidT=.72;A.amb('cine',.5);camTo({z:1.18,y:.05},8);await s.sleep(.4);await line('ao_i3');mo.look=[.5,0];mo.yT=.2;await line('me_i6');await s.sleep(.5);await line('ao_i4');await s.sleep(.4);ao.look=[-.45,0];ao.yT=-.18;await line('ao_i5');mo.lidT=1.05;await line('ao_i6');mo.look=[0,0];mo.yT=0;await s.sleep(.4)}
async function intro8(){await Promise.all([A.loadBase(),insts(['hou','gan','guo','liu','ao','mo']),A.loadVoice('8')]);words(DEF[8].lanes,DEF[8].spr);await play(async s=>{
  await shot('ca',[.44,.64,0],{cam:{z:1.0}});later('s8',8);{const a=plate(Q.set(-.27,-.4459,.816),{}),b=plate(Q.set(-.27,-.499,.686),{});G.on.push(()=>{if(G.st&&G.st.name==='ca')im({k:'n88',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:Math.abs(a.y-b.y)/2})})}A.amb('clinic',1);const mo=P('mo'),ao=P('ao');awake(mo,.2);awake(ao,0);ao.lidT=.42;mo.look=[.1,.35];camTo({z:1.12,y:.05},9);await s.sleep(.5);await line('me_j1');mo.look=[0,0];ao.look=[-.4,-.2];await line('ao_j1');mo.look=[0,-.7];await line('me_j2');ao.look=[0,.45];await line('ao_j2');mo.look=[0,0];mo.lidT=1;await s.sleep(.8);await black(true,.3);shout('兩個小時後');await s.sleep(1.7);
  await main(8);const d=DEF[8],j=d.J;d.film=1;A.amb('clinic',1);doze(d.lanes,{every:1.2,g:.32});awake(j,.2);j.lidT=.9;await s.sleep(.8);sfx('bell2',.9);await s.sleep(.7);{const o=plate(j.mouth(Q),{});camTo({z:1.6,x:o.x*.9,y:o.y*.6},.7)}await line('hao_s1',j);camTo({z:1,x:0,y:0},.6);await s.sleep(.3);for(const q of[0,1,2,3])setTimeout(()=>{if(G.st===d.S&&!s.dead){sfx('tock',.9,q===3?.75:1);G.kick=q===3?.9:.3;if(q===3)d.fM=1.1}},q===3?620:q*170);await s.sleep(1.6);await line('me_j3',null);await line('me_j4',null);G.on.length=0;d.film=0;
  if(!sv.t8){await drill(8,[async(g,s)=>{sub('me',TX.me_j5[1],4);say('me_j5');tip('到拍點<em>數字羊</em><br>或點<em>同號的人</em>');const L=[1,3,0],q=L.map((l,i)=>note(g,'tap',l,3.0+i*1.7,{g:1,m:[55,79,67][i]}));await until(s,()=>q.every(n=>n.s===1||n.s===2),12);const ok=q.filter(n=>n.s===1).length>=2;if(!ok)tip('再一次<br>每個人膝蓋上都有<em>號碼牌</em>');else sfx('gold',.6);await s.sleep(.8);return ok},
    async(g,s)=>{sub('me',TX.me_j6[1],3);say('me_j6');tip('小槌子敲下去的時候<br>手指<em>往上撥</em>');const a=note(g,'fl',1,2.6,{k:0,m:55}),b=note(g,'fl',2,4.2,{k:0,m:71});await until(s,()=>[a,b].every(n=>n.s===1||n.s===2),9);const ok=(g.fl2||0)>0;if(!ok)tip('再一次<br>手指放在他身上，<em>往上撥</em>');else sfx('gold',.6);await s.sleep(1.0);return ok}]);sv.t8=1;save()}tip()})}
async function outro8(s,st,d){insts(['mian','ao']);d.film=1;A.amb('clinic',.6);await s.sleep(.7);for(const k of d.lanes)up(P(k),.5);const j=d.J;awake(j,.3);j.lidT=.9;await line('hou_o1');P('gan').wT=.9;await line('gan_o1');{const o=plate(j.mouth(Q),{});camTo({z:1.6,x:o.x*.9,y:o.y*.6},.6)}j.mood=0;j.lidT=1.05;await line('hao_o2',j);j.lidT=.85;await s.sleep(.3);sfx('bell2',.8);await s.sleep(.5);await line('hao_o1',j);
  await shot('cb',[.46,.66,0],{cam:{z:1.0}});const mo=P('mo'),ao=P('ao'),dr=P('mian');awake(mo,.2);awake(ao,0);ao.lidT=.42;A.amb('clinic',.6);zz(dr,1.1);let t0=0;const sn=t=>{if(t>t0&&!dr.talk){t0=t+2.6;dr.puff(.7);snore('mian',43,{g:.55})}};G.on.push(sn);camTo({z:1.15,y:.04},10);mo.look=[.5,0];mo.yT=.2;await s.sleep(1.5);await line('me_j7');await line('mian_z1',dr);mo.look=[0,0];mo.yT=0;mo.lidT=1.05;await line('me_j8');ao.look=[-.3,0];await line('ao_j3');await line('ao_j4');ao.look=[0,0];await line('mian_z2',dr);await s.sleep(.3);await line('mian_z3',dr);mo.mood=0;mo.lidT=1.1;await s.sleep(.4);await line('me_j9');ao.lidT=.24;await line('ao_j5');ao.wake=0;ao.lidT=0;ao.wT=0;await s.sleep(1.1);G.on.splice(G.on.indexOf(sn),1);
  await face(s,ao,1.55,.9,.85);zz(ao,1.1);ao.puff(.9);snore('ao',76,{g:.9});sfx('door',.35);await s.sleep(1.5);ao.puff(.9);snore('ao',72,{g:.9});await s.sleep(1.1);camTo({z:1.35,x:plate(mo.mouth(Q),{}).x*.6,y:.02},.8);mo.look=[.55,0];mo.yT=.22;mo.mood=.5;await line('me_j10');await s.sleep(.6);mo.lidT=.8;mo.mood=.2;mo.sT=.6;await line('me_j11');mo.look=[0,0];mo.yT=0;await s.sleep(.9);
  await shot('cc',[.40,.62,0],{cam:{z:1.0},black:.6});{const m2=P('mo'),dc=P('mian');awake(m2,0);m2.lidT=.58;awake(dc,.1);dc.lidT=.7;A.amb('store',1);camTo({z:1.12,y:.03},9);await s.sleep(.6);sfx('door',.9);await s.sleep(.7);await line('me_j12');dc.look=[-.4,0];dc.yT=-.15;dc.mood=0;await line('mian_o1');await s.sleep(.4);m2.look=[.5,0];m2.yT=.2;m2.mood=.5;await line('me_j13');await s.sleep(.7);m2.look=[0,0];m2.yT=0;dc.look=[0,0];await line('me_8a',m2,{gap:.3});await A.that();m2.lidT=.9;await s.sleep(3.3);await line('me_8b',m2,{gap:.5});dc.look=[-.4,0];await line('mian_8a',dc,{gap:.6});await line('ao_8a',null,{gap:.3});await line('me_8c',m2,{gap:.3});$('#rx').classList.add('on');sfx('paper',.9);await s.sleep(.5);await line('ao_8b',null,{gap:1.1});hide('#rx')}sv.end2=1;save()}
const sc=p=>{const o=plate(p.top(Q),{});return{x:((o.x-V.X)*V.S/V.a*.5+.5)*V.w,y:(.5-(o.y-V.Y)*V.S*.5)*V.h}};
// ---- 收尾 ----
async function morning(n,s){G.g=null;G.lt=[0,0,1.05];G.drT=0;sfx('rooster',.5);await s.sleep(1.4)}
const up=(p,w=0)=>{p.wake=1;p.wT=w;p.hold=0;p.bl=0;p.inh=0;p.sT=.3};
async function outro(n){camTo({z:1,x:0,y:0,o:0},1.6);await play(async s=>{const st=G.st,d=DEF[n];if(n!==5){G.g=null;G.drT=0;for(const p of d.P||[]){p.hold=0;p.bl=0;p.inh=0}}
  if(n===1){A.amb('hut',.6);await morning(1,s);sub('hut',TX.hut_o1[1]);const v=say('hut_o1');await s.line(v.d+.2);for(const p of st.P)up(p,.4);await line('fan_o1');await line('zhen_o1');P('xia').wT=1;P('xia').puff(1);await line('xia_o1');await shot('c1',[0,0,1.05],{cam:{z:1.2,y:.04}});const mo=P('mo');awake(mo,0);mo.lidT=.62;mo.mood=.2;await s.sleep(.5);await line('me_a1');mo.sT=.6;await line('me_a2');mo.sT=.2;await line('me_a3')}
  if(n===2){d.stop=1;d.sta=1;G.lt=[0,.4,1];sfx('horn',.6);sub('car',TX.car_s3[1]);const v=say('car_s3');await s.line(v.d+.3);const w=async(k,id,t)=>{up(P(k),t);await line(id)};await w('lai','lai_o1',1);await w('du','du_o1',.2);await w('ke','ke_o1',.6);const q=await shot('c2',[.1,.4,1],{cam:{z:1.08,y:.08}});q.C.leek1.mesh.visible=false;const mo=P('mo'),ca=P('cai');awake(mo,0,[.5,0]);mo.yT=.2;awake(ca,0,[-.5,0]);ca.yT=-.2;ca.sT=.8;await s.sleep(.4);await line('cai_o1');sfx('swish',.6);q.C.leek0.mesh.visible=false;q.C.leek1.mesh.visible=true;const o={x:-.16,y:.0};for(let i=0;i<8;i++)emit({k:'star',x:o.x+rnd(-.1,.1),y:o.y+rnd(-.05,.2),vy:.1,s:.016,life:.7,c:[.7,1,.5]});mo.look=[0,-.4];mo.yT=0;mo.wT=.3;await s.sleep(.9);mo.look=[0,0];await line('me_b5')}
  if(n===3){await morning(3,s);d.sleep=0;d.up=1;const y=d.yan;up(y,.4);y.mood=1;y.sT=0;y.lidT=null;for(const k of d.lanes)up(P(k),.2);sfx('stamp',.8);await line('yan_o1',y);P('hu').look=[0,-.4];await line('hu2_o1',P('hu'));y.mood=0;y.wT=.9;y.cT=0;await line('yan_o2',y);await s.sleep(.5);await shot('c3',[0,0,1.0],{cam:{z:1.15,x:-.12,y:.05}});const mo=P('mo');awake(mo,0);mo.sT=.8;await s.sleep(.3);await line('me_c7')}
  if(n===6)await outro6(s,st,d);if(n===7)await outro7(s,st,d);if(n===8)await outro8(s,st,d);if(TOURS[n])await TOURS[n].outro(KIT,s,st,d);
  if(n===4){
    const baby=d.baby,o=plate(baby.mouth(Q),{});
    bg.u.tv.value=0;baby.lidT=0;baby.sT=.9;zz(baby);
    camTo({z:1.5,x:o.x,y:o.y*.6},.9);
    await s.sleep(.45);baby.puff(.55);snore('baby',84,{g:.44});
    sub('','莫哭也睡了。這下總算安靜了……');await s.line(2.15);sub();
    sfx('knock',1);await s.sleep(.8);sub('gebi',TX.lin_s1[1]);const v=say('lin_s1');camTo({z:1.0},.3);G.kick=1;await s.line(v.d+.1);for(const p of d.P)up(p,1);await s.sleep(.9);sub('gebi',TX.lin_o1[1]);const w=say('lin_o1');await s.line(w.d+.4);sub();P('ba').wT=.3;P('ba').mood=1;await line('ba_o1');G.lt=[0,0,1.05];
    sub('','隔天一早');await s.line(1.3);sub();await shot('c4',[0,.22,1.2],{cam:{z:1.0,x:.12}});bg.u.tv.value=0;const mo=P('mo'),ji=P('jie');awake(mo,0,[.5,0]);mo.yT=.18;awake(ji,0,[-.5,0]);ji.yT=-.2;ji.sT=1;await line('jie_o1');await line('jie_o2');mo.look=[0,0];mo.yT=0;sfx('ring',.8);await s.sleep(1.5);mo.wT=.6;sub('tel',TX.tel_o1[1]);const a=say('tel_o1');await s.line(a.d+.3);sub('tel',TX.tel_o2[1]);const b=say('tel_o2');await s.line(b.d+.6);mo.mood=.4;mo.wT=0;await s.sleep(.8)}})
  if(n===5)await ending()}
const wk={yan:1.7,fan:.85,zhen:0,xia:-.85,cai:-1.7},_wa=new T.Matrix4(),_wb=new T.Matrix4();
function walk(st,k,x,h=0,r=0,th=0,dy=0){const p=P(k),c=st.C['walk_'+k];p.h.mesh.visible=c.mesh.visible=true;(p.wo||(p.wo=new T.Vector3())).set(x-wk[k],dy,h);c.u.M.value.makeTranslation(x,-1.35+dy,h).multiply(_wa.makeRotationZ(th)).multiply(_wb.makeTranslation(-wk[k],1.35,0));p.yT=th*.85;p.rT=r}
async function ending(){await play(async s=>{A.amb('hall',1);await Promise.all([A.loadVoice('5')]);
  const st=await shot('c6',[.5,.34,0],{black:.9,fade:1.2,cam:{z:1.32,y:-.10}});const mo=P('mo');for(const k in wk){P(k).h.mesh.visible=false;st.C['walk_'+k].mesh.visible=false}st.C.wrap.mesh.visible=false;P('mo').wake=1;P('mo').lidT=.42;P('mo').wT=0;
  const cp=sfx('clap1',.0),clap=()=>{sfx('clap1',rnd(.35,.5),rnd(.92,1.08),-.4);sfx('clap1',rnd(.35,.5),rnd(.92,1.08),.4)};clap();let ct=0;G.on.push(t=>{if(t>ct){ct=t+2.6;clap()}});
  camTo({z:1.0,y:0},6);await s.sleep(1.6);await line('me_f1');mo.look=[0,.4];await line('me_f2');mo.sT=.9;await line('me_f3',undefined,{gap:.6});mo.lidT=.16;mo.rT=.10;await line('me_f4',undefined,{gap:.9});mo.lidT=0;mo.wake=0;mo.rT=.16;zz(mo,1.3);await s.sleep(1.2);
  // 團員踮腳尖離場
  const act={},mv=(k,x,h=0,r=0,th=0,dy=0)=>walk(st,k,x,h,r,th,dy);
  const go=(k,x0,x1,d,hideAt)=>{const a={k,x0,x1,d,t:0,x:x0,th:act[k]?act[k].th:0,hide:hideAt};act[k]=a;return a};G.on.push((t,dt)=>{for(const k in act){const a=act[k];if(a.off)continue;a.t=Math.min(a.d,a.t+dt);const f=a.t/a.d,m=a.t<a.d,w=Math.sin(a.t*7.5);a.x=mix(a.x0,a.x1,f);a.th+=((m?.62*Math.sign(a.x1-a.x0):0)-a.th)*(1-Math.exp(-dt*7));mv(k,a.x,m?Math.abs(w)*.05:0,m?w*.06:0,a.th);if(m&&w*a.ls<0)sfx('tick2',.10,rnd(1.2,1.5));a.ls=w;const f0=plate(Q.set(a.x,-1.38,0),{});if(Math.abs(f0.x)<.7)im({k:'dot',x:f0.x,y:f0.y-.004,s:.030,sx:2.6,a:.42,c:[0,0,0]});if(!m&&a.hide){a.off=1;P(k).h.mesh.visible=st.C['walk_'+k].mesh.visible=false}}});
  for(const k in wk){const p=P(k);up(p,0);p.sT=.6}
  go('fan',-1.25,-.35,1.7);await s.sleep(1.5);await line('fan_o3',undefined,{gap:.15});go('zhen',1.25,.36,1.5);await s.sleep(1.1);await line('zhen_o2',undefined,{gap:.1});st.C.wrap.mesh.visible=true;sfx('swish',.6);mo.puff(.4);for(let i=0;i<14;i++)emit({k:'star',x:rnd(-.2,.2),y:rnd(-.2,.2),vy:.12,s:.016,life:.9,c:[1,.86,.5]});await s.sleep(.9);
  go('fan',-.35,-1.3,1.4,1);go('zhen',.36,1.3,1.4,1);await s.sleep(.5);go('cai',-1.3,-.36,1.4);await s.sleep(1.0);await line('cai_o2',undefined,{gap:.1});go('xia',1.3,.36,1.2);await s.sleep(.8);await line('xia_o2',undefined,{gap:.1});await s.sleep(.2);go('cai',-.36,-1.3,1.3,1);go('xia',.36,1.3,1.3,1);await s.sleep(.3);go('yan',-1.3,0,1.5);P('yan').wT=.3;await s.sleep(1.4);await line('yan_o3',undefined,{gap:.15});sfx('boots',.25);[['yan',0],['fan',-1.1],['zhen',-1.72],['cai',-2.34],['xia',-2.96]].forEach(([k,x])=>go(k,x,1.35,(1.35-x)/.80,1));await s.sleep(5.2);
  G.lt=[1,.10,0];camTo({z:1.5,y:-.02},5);mo.snT=0;let nt=0;G.on.push(t=>{if(t>nt){nt=t+2.4;mo.puff(.8);snore('mo',50,{g:.55});emit({k:'z3',x:.04,y:.30,vy:.10,vx:.03,s:.03,s1:.05,life:2,sway:[2,.05,0]})}});await s.sleep(2.2);
  // 大家都走光了，安靜下來，他才發現少一聲
  for(let i=0;i<40&&Object.keys(act).some(k=>!act[k].off);i++)await s.sleep(.2);
  G.on.length=0;for(const k in wk){P(k).h.mesh.visible=st.C['walk_'+k].mesh.visible=false}mo.sT=0;mo.mood=.1;camTo({z:1.42,y:-.02},2.2);await s.sleep(2.0);mo.lidT=.62;mo.wake=1;mo.rT=.04;await s.sleep(1.0);mo.lidT=1;mo.look=[-.45,.1];await s.sleep(.7);mo.look=[.45,.1];await s.sleep(.7);mo.look=[0,0];await line('me_5a',undefined,{gap:.5});await A.that(.9);await s.sleep(3.2);await line('me_5b',undefined,{gap:.9});
  $('#np h1').innerHTML='全場站著<br>指揮也站著';$('#np h2').textContent='打呼交響樂團一夕爆紅　指揮：「還差一聲」';$('.ph').style.backgroundImage='url(a/news2.webp)';$('.tx').textContent='昨晚音樂廳掌聲長達十二分鐘，全程以氣音進行。團長莫眠演出後一度閉眼，團員踮腳尖離場，他隨即醒來，表示「還差一聲」。記者追問是哪一聲，他要記者先打一聲來聽聽。';show('#news');sfx('paper',1);voice('news_h3');await s.sleep(5.2);hide('#news');await s.sleep(.6)});sv.end=1;save()}
const CASTA=[['mo','莫眠','指揮'],['fan','范統','低音號'],['zhen','甄會睡','中提琴'],['xia','夏一跳','短笛'],['lai','賴床','法國號'],['du','杜估','小號'],['cai','蔡籃','雙簧管'],['ke','柯艾','口哨'],['hu','胡嚕','低音鼓'],['meng','孟華','長號'],['fang','方琵','低音管'],['yao','姚亞','沙鈴'],['yan','嚴肅','低音長號'],['ba','莫吵','上低音號'],['ma','莫念','單簧管'],['jie','莫煩','長笛'],['baby','莫哭','三角鐵'],['dog','莫吠','薩克斯風'],['wen','溫書','豎笛'],['bao','鮑旨','大提琴'],['lun','倫雯','長笛'],['tong','童樺','鋼片琴'],['yu','余告','低音管'],['mi','包米華','定音鼓'],['bian','卞偉','中音號'],['lei','雷翩','英國管'],['hou','侯珍','中提琴'],['gan','甘茂','長號'],['guo','郭敏','第二小提琴'],['liu','劉畢水','三角鐵']];
const tourCast=()=>{if(!cleared(80))return'';const seen=new Set(CASTA.map(c=>c[0])),L=[];for(const n in TOUR)for(const k in TOUR[n].people||{}){if(seen.has(k))continue;seen.add(k);L.push([k,...TOUR[n].people[k]])}return`<div class="cast">${L.map(([k,n,p])=>`<div><img loading="lazy" src="a/f_${k}.webp" alt=""><u>${n}</u><small>${p}</small></div>`).join('')}</div>`};
const tourSongs=()=>cleared(80)?'<br>'+Object.keys(TOUR).map(n=>TOUR[n].tune).join('<br>'):'';
export const CR=()=>{const CAST=CASTA.filter(c=>(WH[c[0]]||0)<6||OP[WH[c[0]]]||c[3]&&cleared(c[3]));return`<img class="cl" src="a/logo.webp" alt="打呼交響樂團">一齣給睡不著的人的喜劇<b>演出</b><div class="cast">${CAST.map(([k,n,p],i)=>`<div style="--d:${(i*.37%2.4).toFixed(2)}s"><img src="a/f_${k}.webp" alt=""><u>${n}</u><small>${p}</small></div>`).join('')}</div><div class="fl">${'<i></i>'.repeat(7)}</div>${tourCast()}以及六十隻羊<b>曲目</b>莫札特《小夜曲》K. 525<br>宜蘭民謠〈丟丟銅仔〉<br>葛利格《皮爾金組曲》〈山大王的宮殿〉<br>老約翰・史特勞斯〈拉德茨基進行曲〉<br>貝多芬第九號交響曲〈快樂頌〉<br>柴可夫斯基《胡桃鉗》〈糖梅仙子之舞〉<br>${OP[7]?'羅西尼《威廉・泰爾》序曲<br>':''}${OP[8]?'貝多芬第五號交響曲〈命運〉<br>':''}巴達捷芙絲卡〈少女的祈禱〉${tourSongs()}<b>企劃</b>你<b>編劇　美術　程式　編曲</b>Claude<b>聲音素材</b><small>管弦樂取樣：Versilian Studios VSCO 2 Community Edition（CC0）<br>鼾聲與環境音：ESC-50 資料集中的 CC0 錄音（freesound.org）<br>樂譜：Mutopia、PDMX、Essen Folksong 公有領域資料<br>配音：VoxCPM2 語音合成<br>字型：粉圓、Dela Gothic One、Rampart One、佑字肅、霞鶩、芫荽（SIL OFL）</small><b>本遊戲沒有任何人被吵醒</b>除了你`};
async function credits(final){await black(true,.6);const c=$('#cr');c.innerHTML=CR();show('#cred');await black(false,.4);const h=c.offsetHeight+innerHeight,D=Math.min(200,Math.max(final?72:48,h/130));c.style.transition='none';c.style.transform='none';void c.offsetHeight;c.style.transition=`transform ${D}s linear`;c.style.transform=`translateY(${-h}px)`;
  await play(async s=>{await A.loadBase();const b=await A.get('credits.mp3').catch(()=>null);let m;if(b&&AU.ctx){const x=AU.ctx.createBufferSource();x.buffer=b.b;x.loop=D>72;const g=AU.ctx.createGain();g.gain.value=.8*AU.vol.mus;x.connect(g);g.connect(AU.mus);x.start();m={s:x,n:g}}try{await s.sleep(D-1)}finally{if(m)A.cut(m,.8)}});hide('#cred');
  if(final){await play(async s=>{ // 彩蛋：垃圾車
      await shot('c6',[1,.10,0],{cam:{z:1.45,y:0}});const st=G.st,mo=P('mo');for(const k of['yan','fan','zhen','xia','cai']){P(k).h.mesh.visible=st.C['walk_'+k].mesh.visible=false}zz(mo,1.2);await s.sleep(1.2);const b=await A.get('truck.mp3').catch(()=>null);let m;if(b){const x=AU.ctx.createBufferSource();x.buffer=b.b;const g=AU.ctx.createGain();g.gain.setValueAtTime(.05,AU.ctx.currentTime);g.gain.linearRampToValueAtTime(.8*AU.vol.mus,AU.ctx.currentTime+5);x.connect(g);g.connect(AU.lim);x.start();m={s:x,n:g}}sub('','♪ 垃圾車來了',2.6);await s.sleep(4.2);mo.lidT=.5;mo.wT=.2;mo.mood=.5;await s.sleep(.7);camTo({z:1.0,y:0},.35,'o');for(const[k,x,dy]of[['yan',0,0],['fan',-.44,.34],['zhen',.45,.34],['cai',-.86,.62],['xia',.86,.62]]){const p=P(k);walk(st,k,x,0,0,-x*.55,dy);up(p,.7);p.mood=.8;p.puff(.6)}if(m)A.cut(m,.12);shout('噓——！');G.kick=1;voice('fan_o2',{g:1.3});sfx('swish',.9,.7);await s.sleep(1.6);mo.lidT=0;mo.sT=1;mo.mood=0;await s.sleep(1.4);sub('nar',TX.nar_end[1],3);voice('nar_end');await s.sleep(2.6);await black(true,1.4)},{skip:true})}}
// ---- 遊戲中的對外介面 ----
// 只在有人演奏時才讓角色插話。舊收藏的雙人換邊仍保留原本的停頓。
function performing(){
  const g=G.g;
  return !!g?.run&&!g.dead&&(g.t-g.lastPlayed<(g.D?3:1.25)||
    g.lanes.some(l=>l.hold?.ty==='hold'))
}
let lastV=0;export function UI(n,mini){const d=DEF[n];const C=(id,gap=9)=>{const t=performance.now()/1000;if(mini||MU.on||!AU.vol.vo||t-lastV<gap)return;lastV=t;const v=say(id,null,{g:1.05});if(v.s)A.hush(v.d)};
  return{flash:(l,q)=>halo(d,l,q),man:!!sv.man,off:o=>{if(!sv.man){sv.off=o;save()}},dim:a=>{G.dT=a},light:a=>{G.lt=[...a]},cam:(c,t)=>camTo(c,t||1),shake(){G.g&&(G.g.kick=1.6)},tip:(h,s)=>tip(h,s),combo:k=>{const D=G.g&&G.g.D;if(k===25)C(D?'ao_d3':'me_go3');else if(k%50===0)C(k%100===0&&D?'ao_d3':'me_go4')},
   say:(id,w)=>{lastV=performance.now()/1000;const p=w?d.S&&d.S.by[w]||P(w):null;const v=say(id,p,{g:1.3,inPlay:performing()||n>8||/^yan_got/.test(id)});if(v.s)A.hush(v.d);sub(v.x[0],v.x[1],v.d+.25)},
   shout:t=>{const e=$('#shout');e.textContent=t;e.classList.remove('on','gd');void e.offsetWidth;e.classList.add('on')},good:t=>{const e=$('#shout');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on','gd');sfx('gold',.6)},
   zz:i=>{const k=d.lanes[i],p=d.P[i],a=d.dreams?.[k]||Object.keys(TX).filter(x=>x.startsWith(k+'_z'));if(!a.length||!p)return;const id=a[(G.g?.roll?.()??Math.random())*a.length|0];if(!mini&&!G.g?.watch&&!spectating)sv.g[id]=1;say(id,p,{g:1.25,inPlay:performing()});{const o=plate(p.mouth(Q),{});dream({x:((o.x-V.X)*V.S/V.a*.5+.5)*V.w,y:(.5-(o.y-.115-V.Y)*V.S*.5)*V.h},TX[id][1],2.2,p.side*-2,1)}},
   ready:()=>{const e=$('#shout');e.textContent='準備換邊';e.classList.remove('gd','on');void e.offsetWidth;e.classList.add('on','gd');sfx('tick',.9)},swap:s=>{const e=$('#shout');e.textContent='換邊！';e.classList.remove('gd','on');void e.offsetWidth;e.classList.add('on');sfx('boing',.7);sfx('swish',.9);lastV=performance.now()/1000;say('ao_d2',null,{g:1.1});document.body.classList.toggle('dsw',!!s);halves(1.9);G.kick=1},
   lvl:u=>{if(u>0)C(pick(['me_up1','me_up2']),14);else C(pick(['me_dn1','me_dn2','me_shh1','me_shh2','me_shh3'].concat(G.g&&G.g.D?['ao_d4','ao_d4']:[])),10)},fail:()=>G.end&&G.end('fail'),done:()=>G.end&&G.end('ok')}}
let wl=null;const awakeScreen=async on=>{try{if(on&&!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>wl=null)}else if(!on&&wl){await wl.release();wl=null}}catch(e){}};
async function card(n){const d=DEF[n];$('#card .a').textContent=d.mv;$('#card .b').textContent=d.name;$('#card .c').textContent=d.tune;show('#card');A.present();voice('nar_m'+n);await wait(2.5);hide('#card')}
let cur=null;
export async function perform(n,hard,duo){cur={n,hard,duo};document.body.classList.toggle('duo',!!duo);document.body.classList.remove('dsw');hide('#hud');tip();sub();G.on.length=0;A.bgm(false);A.amb(null);awakeScreen(true);await black(true,.25);const d=DEF[n];
  await Promise.all([ready(n),A.loadVoice(String(n)),A.loadVoice('0')]);const st=await enter(n);G.bpm=d.bpm;camSet({z:1.08});G.lt=[...d.light];G.li=d.light.map(x=>x*.3);black(false,.6);await card(n);
  const g=newGame(n,hard,UI(n),duo);cur.tape=record(g);if(duo){halves(4.2)}let res;const pr=new Promise(r=>res=r);G.end=r=>{G.end=null;res(r)};camTo({z:1,o:1},1.2);const {b:first,t:start}=g.N[0];
  // 第四個倒數拍的下一拍就是第一顆羊。略過開場尚未有音符的空小節。
  const lead=Math.max(g.AP+.44,.18+start-g.bm.T(first-4));
  g.start=start;A.play(lead,start);G.g=g;g.run=true;show('#hud');$('#bp').style.display='';if(document.hidden)G.interrupt?.();
  // 每一關的倒數都對齊第一顆羊，音效由音訊時鐘排程，畫面跟著聽到的拍點。
  g.countIn=4;A.countIn(g.bm,first);lastV=performance.now()/1000+lead;
  let lv=0;const iv=setInterval(()=>{if(G.g!==g)return clearInterval(iv);const z=g.dream>.92?1:g.g<24?-1:0;if(z!==lv){if(z)g.ui.lvl(z);lv=z}},300);
  const r=await pr;clearInterval(iv);g.run=false;if(r==='quit'){A.stop(.2);G.g=null;hide('#hud');return'desk'}if(r==='retry'){A.stop(.1);G.g=null;return perform(n,hard,duo)}
  cur.review=reportCard(g,cur.tape);
  if(r==='fail'){library?.finish(g);await failed(g,n);hide('#hud');return new Promise(o=>{const F=$('#fail');F.scrollTop=0;mountStudy(F,cur.review,()=>{hide('#fail');o('drill')});$('#f-timing').textContent=report(g.feedback);F.querySelector('h2').textContent=pick(['全部醒了','穿幫了','氣氛很僵']);F.querySelector('p').textContent=`數到 ${g.score} 隻羊`;const b=F.querySelector('.rw');b.innerHTML='';const add=(t,c,f)=>{const e=el('button','pat '+c,t);e.onclick=()=>{sfx('ui');hide('#fail');f()};b.append(e)};add('再哄一次','rd',()=>o(perform(n,hard,duo)));if(hard)add('換成熟睡','bl',()=>o(perform(n,false,duo)));const fc=(sv.f||(sv.f={}))[n]=(sv.f[n]||0)+1;save();if(fc>=2&&!sv.r[n+'e']&&!sv.r[n+'h']&&!(n===5&&sv.end)&&n<6)add(n<5?'先跳過這一場':'先看結局','pk',()=>{G.g=null;if(n===5)return o('end');sv.u=Math.max(sv.u,n+1);sv.nu=n+1;save();o('desk')});add('回床頭櫃','',()=>{G.g=null;o('desk')});show('#fail')})}
  hide('#hud');$('#bp').style.display='none';A.stop(.8);calm();
  await salute(g,false);library?.finish(g);cur.start=highlight(g);
  camTo({z:1,x:0,y:0,o:0},1.8);const R={...details(g),s:g.score,p:g.cP,g:g.cG,m:g.cM,w:g.cW,x:g.max,c:g.caught,k:Object.values(g.woke).reduce((a,b)=>a+b,0),D:g.D&&g.D.map((d,i)=>({...d,s:g.sc(i)}))};cur.R=R;return'ok'}
async function salute(g,repeat){
  tip();sub();hide('#shout');hide('#hf');$('#dzs').replaceChildren();
  camSet({o:1});G.drT=null;G.dr=1;G.dT=1;
  await curtain(g,repeat);
  G.drT=null;G.free=g.bt;
}
function pauseWatch(){
  if(!G.g?.watch||!G.g.run)return;
  G.paused=!G.paused;
  A.pause(G.paused);
  $('#watch-pause').textContent=G.paused?'繼續':'暫停'
}
// 結算、放映室和事件圖鑑共用同一套演奏。快轉時只重建狀態，不播放跳過的聲音。
let library,spectating=false;
async function screenTake(take,mode='record'){
  const {n,hard=false,duo=false,tape,story=false}=take;
  const archive=!!$('#theatre.on'), home=!!$('#title.on'),deskOpen=!!$('#desk.on');
  const bar=$('#watch-bar'),off=AU.off, priorDuo=document.body.classList.contains('duo');
  const sample=mode==='show'||mode==='moment',short=mode==='clip'||mode==='moment';
  const previous={};for(const [k,r] of Object.entries(AU.strays||{}))previous[k]=r.last;
  const snapshot=archive?JSON.stringify(sv):null;
  if(archive)awakeScreen(true);
  spectating=archive;
  let current;
  try{
    await A.unlock();await black(true,.23);hide('#res');hide('#theatre');hide('#title');hide('#desk');
    G.stop=false;G.g=null;tip();sub();G.on.length=0;
    document.body.classList.toggle('duo',!!duo);
    A.amb(null);A.bgm(false);
    if(story){
      // 欣賞時略去教學，保留角色對白和關卡過場。
      sv['t'+n]=1;sv.p2=0;
      if(n===1)await prologue();
      await INTRO[n]();await black(true,.24);A.amb(null);G.on.length=0;
    }
    await Promise.all([ready(n),A.loadVoice('0'),A.loadVoice(String(n))]);
    await enter(n);G.bpm=DEF[n].bpm;camSet({o:1});
    const ui=UI(n);
    ui.ready=ui.swap=ui.tip=ui.combo=ui.off=()=>{};
    if(tape&&!(tape.layout>=9))await oldCharts();
    const g=current=newGame(n,hard,ui,duo,!!tape&&!tape.layout,tape?.hand||0,tape?(tape.layout||0):undefined);
    const data=tape||demonstration(g);
    playback(g,data);AU.off=data.off;
    let from=short?Math.max(0,Math.min(g.end-10,mode==='moment'?g.bm.T(take.beat)-5:take.start||0)):0;
    const until=short?from+10:g.end;
    const exit=new Promise(done=>G.end=v=>{G.end=null;done(v)});
    $('#watch-pause').textContent='暫停';
    $('#watch-pause').onclick=pauseWatch;
    $('#watch-exit').textContent=archive?'回放映室':'回結算';
    $('#watch-exit').onclick=()=>G.end?.('exit');
    $('#watch-bar span').textContent=short?'十秒精華':sample?'純欣賞':'演奏重播';
    const meter=$('#watch-bar i');
    meter.style.transform='scaleX(0)';
    if(from>0){
      const old=AU.fake,mute=AU.mute;
      const muteUI=['say','zz','shout','good','shake'],original={...ui};
      try{
        g.seeking=true;g.run=true;AU.mute=true;
        for(const key of muteUI)ui[key]=key==='zz'?()=>g.roll():()=>{};
        AU.fake=from-.035+AU.off;g.update(0);
      }finally{
        g.run=false;g.seeking=false;AU.mute=mute;AU.fake=old;Object.assign(ui,original);
        SP.L.length=0;SP.im.length=0;G.dr=g.dream;G.tw=null;camSet({o:1});
        for(const p of G.st.P){p.t=from;p.hit=p.mis=p.rel=-9}
        G.kick=0;
      }
    }
    bar.hidden=false;
    G.on.push(()=>{
      meter.style.transform='scaleX('+cl((g.t-from)/(until-from))+')';
      if(short&&g.run&&g.t>=until)G.end?.('cut');
    });
    // 先開始時鐘，再開放操作，避免載入時誤按離場留下音軌。
    A.play(short?.15:.7,from);g.run=true;black(false,.23);
    const r=await exit;
    g.run=false;
    if(G.paused){G.paused=false;await A.pause(false)}
    A.stop(.12);bar.hidden=true;calm();G.on.length=0;
    if(r==='ok'&&!short){
      await salute(g,true);
      if(story)await outro(n);
      if(n===80&&sample)await epilogue();
    }
  }finally{
    if(current)current.run=false;
    G.end=null;G.paused=false;G.on.length=0;bar.hidden=true;
    if(AU.paused)await A.pause(false);
    document.body.classList.toggle('duo',priorDuo);
    AU.off=off;
    for(const [k,r] of Object.entries(AU.strays||{}))r.last=previous[k];
    await black(true,.2);
    A.stop(.08);G.g=null;tip();sub();hide('#shout');hide('#hf');$('#dzs').replaceChildren();
    spectating=false;
    if(archive){
      awakeScreen(false);
      for(const key in sv)delete sv[key];Object.assign(sv,JSON.parse(snapshot));
      if(home)await title();else if(deskOpen)await desk();else await title();
      show('#theatre');
    }else{
      G.drT=n===5?1:0;G.lt=RL[n]||[0,0,1];G.dT=1;
      camSet({o:0});A.amb(DEF[n].amb,.5);
      show('#res');await black(false,.22)
    }
  }
}
async function playEnding(){
  const home=!!$('#title.on');
  try{
    await A.unlock();await black(true,.18);hide('#theatre');hide('#title');hide('#desk');
    G.stop=false;G.on.length=0;G.g=null;A.bgm(false);A.amb(null);
    await epilogue();
  }finally{
    if(home)await title();else await desk();
    show('#theatre')
  }
}
async function failed(g,n){const d=DEF[n];if(n===3)d.face=1;for(const s of MU.L){const t=AU.ctx.currentTime;s.s.playbackRate.cancelScheduledValues(t);s.s.playbackRate.setValueAtTime(1,t);s.s.playbackRate.linearRampToValueAtTime(.25,t+1.0)}setTimeout(()=>A.stop(.25),950);sfx('fall',.7);tip();sub();G.dT=1;G.drT=0;G.lt=n===2?[.6,1.1,0]:[1,1.5,0];g.run=false;calm();const ps=G.st.P;for(const p of ps){p.hold=0;p.bl=0;p.inh=0;p.miss(1)}await wait(.9);sfx('gasp',.9);for(const p of ps){p.wake=1;p.wT=1;p.lidT=1.05;p.look=[0,0];p.puff(.5)}camTo({z:1.10,x:0,y:0,o:0},.35,'o');await wait(.7);const k=pick(d.lanes.filter(k=>TX[k+'_w']));const p=d.S?d.S.by[k]:P(k);if(k){const v=say(k+'_w',p);sub(k,TX[k+'_w'][1],v.d+.4);await wait(v.d+.5)}for(const p of ps)p.wT=.35;const f=pick(['me_fail1','me_fail2','me_fail3'].concat(g.D?['ao_d6','ao_d6','ao_d6']:[]));const v=say(f);sub(TX[f][0],TX[f][1],v.d+1.4);await wait(v.d*.6);G.g=null;G.drT=0}
const calm=()=>{const d=G.def;if(d&&d.lump&&d.P){for(let i=0;i<d.lanes.length;i++)d.lump(i,[]);for(const q of d.qs||[])q.clear&&q.clear()}for(const o of L.glow.value)o.w=0;for(const p of G.st?G.st.P:[]){p.hold=0;p.bl=0;p.inh=0;p.gT=0}};
const rank=s=>s>=930?'ZZZ':s>=780?'ZZ':s>=560?'Z':'z';
const cm=R=>R.s>=985?'連羊都睡著了':R.s>=930?'管理員說沒聽過這麼整齊的':R.s>=780?'大家都睡得很香':R.s>=560?'有人翻了幾次身':'能撐完全場已經很了不起';
async function results(n,hard,duo){
  ({n,hard,duo}=cur);const R=cur.R,k=n+(duo?'d':'')+(hard?'h':'e'),o=sv.r[k]||{s:0},nw=R.s>o.s;if(nw)sv.r[k]={s:R.s,x:R.x};if(n<5&&sv.u<n+1){sv.u=n+1;sv.nu=n+1}award(n,R,sv);save();if(n>=8){const m=STAGES.find(x=>x>n);if(m)later('s'+m,m)}else if(n<4)later('c'+(n+1),'s'+(n+1),n+1);else if(n===4)later('s5',5);else if(n===6&&OP[7])later('c9','s7',7);else if(n===7&&OP[8])later('ca','s8',8);const F=$('#res');
  $('#r-b').replaceChildren();
  $('#r-souvenir').hidden=true;
  $('#r-replay').onclick=$('#r-photos').onclick=null;
  F.querySelector('.hd').innerHTML=`<span>${DEF[n].mv}　${DEF[n].name}</span><span>${duo?'雙人・':''}${hard?'淺眠':'熟睡'}</span>`;$('#r-c').textContent=cm(R)+(nw&&o.s?'（刷新紀錄）':'');{const e=$('#r-2'),D=R.D;e.innerHTML='';if(D){const d=D[0].s-D[1].s,lo=Math.abs(d)<=6?-1:d<0?0:1;e.innerHTML=`<div class="two">${D.map((q,i)=>`<div class="${i===lo?'lamp':''}" style="--p:${['#6fb4ff','#ff9a4c'][i]}"><img src="a/f_${['mo','ao'][i]}.webp" alt=""><b>${q.s}</b><small>最長連鼾 ${q.max}</small><small>漏掉 ${q.M}　點錯 ${q.W}</small></div>`).join('')}</div>`;$('#r-c').textContent='';e.innerHTML+=`<p class="vd">${lo<0?'差不到幾隻羊，一起去關燈':`${WN[lo]}少數了 ${Math.abs(d)} 隻，請去關燈`}</p>`}}
  F.querySelector('dl').innerHTML=(R.D?[]:[['剛剛好',R.p],['命中',R.g],['漏掉',R.m],['最長連鼾',R.x],['吵醒',R.k+' 次'],...(n===3?[['被班長抓到',R.c+' 次']]:TOUR[n]&&DEF[n].haz?[['被抓到',R.c+' 次']]:[])]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');const st=$('#stamp');st.classList.remove('on');st.textContent=rank(R.s);show('#res');F.scrollTop=0;sfx('paper',.7);
  await new Promise(r=>{let t0=null;const f=ts=>{t0??=ts;const u=cl((ts-t0)/1300),v=Math.round(R.s*(1-(1-u)**3));$('#r-n').textContent=v;if(((ts/90)|0)%2===0&&u<1&&Math.random()<.3)sfx('baa'+(Math.random()*4|0),.16,rnd(.9,1.3),rnd(-.5,.5));u<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});st.classList.add('on');sfx('stamp',.9);if(duo)say('ao_d5');await wait(.35);
  $('#r-souvenir').hidden=false;
  $('#r-photos').textContent=photoReady()?'謝幕紀念照':'夢境羊相簿';
  $('#r-photos').onclick=()=>showPhoto(n);
  let watching=false;
  const view=async(run,best=false)=>{
    if(watching)return;
    watching=true;F.inert=true;
    try{await screenTake(run,best?'clip':'record')}catch(e){console.error(e);tip('重播暫時無法播放',2)}
    finally{F.inert=false;watching=false}
  };
  $('#r-replay').onclick=()=>view(cur);
  souvenir(cur,view);
  return new Promise(res=>{
    mountStudy(F,cur.review,()=>{hide('#res');res('drill')});
    const b=$('#r-b');b.innerHTML='';const add=(t,c,v)=>{const e=el('button','pat '+c,t);e.onclick=()=>{sfx('ui');hide('#res');res(v)};b.append(e)};add('再來一次','','retry');add(n<5&&sv.nu?'收下一張紙':'回床頭櫃','rd','desk')})}
const RL={5:[.7,.8,0],7:[.85,1.05,1],8:[.44,.70,1]};
// 同一小段可以連續練習。略過故事、前奏與過關流程，不觸動成績或進度。
let section=0;
async function relayPractice(){
  const {n,h,d}=pk;
  hide('#pick');hide('#title');hide('#desk');hide('#relay');hide('#hud');
  G.on.length=0;G.stop=false;G.g=null;
  document.body.classList.toggle('duo',!!d);
  A.bgm(false);A.amb(null);tip();sub();awakeScreen(true);
  const home=$('[data-p=desk]'),back=home.textContent;
  home.textContent='回練習選單';
  try{
    await Promise.all([ready(n),A.loadVoice(String(n)),A.loadVoice('0')]);
    G.bpm=DEF[n].bpm;
    for(;;){
      await enter(n);camSet({z:1,o:1});
      await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
      const g=newPractice(n,!!h,!!d,section,{...UI(n,true),man:true});
      const pr=new Promise(r=>G.end=action=>{G.end=null;r(action)});
      const lead=Math.max(g.AP+.44,.18+g.start-g.bm.T(g.firstBeat-4));
      document.body.classList.toggle('dsw',!!g.now?.(g.start).s);
      if(d)halves(Math.max(.8,lead-.85));
      g.countIn=4;
      A.play(lead,g.start);A.countIn(g.bm,g.firstBeat);
      g.run=true;show('#hud');$('#bp').style.display='';
      if(document.hidden)G.interrupt();
      const action=await pr;
      g.run=false;A.stop(.035);hide('#hud');hide('#hf');calm();G.g=null;
      tip();sub();hide('#shout');$('#dzs').replaceChildren();
      if(action==='retry')continue;
      relayMenu(action==='ok'?g:null);
      break
    }
  }finally{
    document.body.classList.remove('duo','dsw');
    home.textContent=back;awakeScreen(false)
  }
}
function relayMenu(result=null){
  const {n,h,d}=pk,parts=passages[n],buttons=$('#passages');
  const hand=sv.hand&&!d;
  const custom=section===2;
  const picker=$('#beat-range');picker.hidden=!custom;
  if(custom){
    const [a,b]=picker.querySelectorAll('input'),span=parts[2],end=lengths[n];
    a.max=end-3;b.max=end;a.value=span[0]+1;b.value=span[1];
    const update=source=>{
      if(source===a&&+b.value<+a.value+3)b.value=+a.value+3;
      if(source===b&&+a.value>+b.value-3)a.value=+b.value-3;
      span[0]=+a.value-1;span[1]=+b.value;
      for(const r of [a,b])r.nextElementSibling.textContent=r.value+' 拍';
      if(source){$('#practice-report').textContent='';$('#relay-go').textContent='開始練習'}
    };
    a.oninput=()=>update(a);b.oninput=()=>update(b);update()
  }
  const hint=custom?parts[2][3]:hand&&n===4?'白羊和青羊同拍點一人。下一拍換人時，記得再點一下。':
    hand&&n===7&&section?'兩隻橘羊同拍時按住一人，看到「放！」就鬆手，換另一邊接唱。':parts[section][3];
  $('#relay h3').textContent=DEF[n].name+'練習';
  buttons.replaceChildren();
  parts.forEach((part,i)=>{
    const b=el('button',section===i?'on':'',part[2]);
    b.setAttribute('aria-pressed',String(i===section));
    b.onclick=()=>{if(section===i)return;section=i;sfx('tick',.6);relayMenu()};
    buttons.append(b)
  });
  $('#relay-result').textContent=(d?'雙人':'單人')+'・'+(h?'淺眠':'熟睡')+'・不計入成績';
  $('#relay .relay-keys').hidden=n!==4||section!==0||!!d||!!hand;
  $('#practice-hint').textContent=hint+(d&&n===5?' 左右兩人要一起撥。':'');
  const missed=result?.D?result.D.reduce((a,x)=>a+x.M,0):result?.cM;
  $('#practice-report').innerHTML=result?'最長連鼾 '+result.max+'　漏拍 '+missed+'<br>'+report(result.feedback):'';
  $('#relay-go').textContent=result?'再練一次':'開始練習';
  $('#relay-full').textContent='回關卡選單';
  hide('#pick');show('#relay')
}
const INTRO=[0,intro1,intro2,intro3,intro4,intro5,intro6,intro7,intro8];
// 巡迴關的過場各自一個檔，這裡把演出的工具交給它們
const KIT={A,AU,G,V,T,P,Q,DEF,TX,line,main,shot,awake,face,camTo,camSet,doze,sfx,shout,tip,drill,note,slide,until,sv,save,pop,snore,sub,say,black,up,zz,emit,im,plate,rnd,pick,later,where:p=>plate(p.mouth(Q),{})};
for(const n in TOURS)INTRO[n]=async()=>{const d=DEF[n];await Promise.all([A.loadBase(),insts(TOUR[n].cast),A.loadVoice(String(n))]);words(d.lanes.concat(TOUR[n].extras||[]),d.spr);await play(s=>TOURS[n].intro(KIT,s))};
const cleared=n=>['e','h','de','dh'].some(x=>sv.r[n+x]);
const openTo=()=>STAGES.find(n=>n>=8&&!cleared(n))??LAST;
// 聽音名單：一個一個聽，不是的就劃掉
function route(){
  const L=$('#route-list');L.replaceChildren();const top=openTo();
  for(const [name,a,b] of CHAPTERS){
    if(!STAGES.some(n=>n>=a&&n<=b))continue;
    L.append(el('h4','',name));
    for(const n of STAGES.filter(n=>n>=a&&n<=b)){
      const on=n<=top&&(n<=8?cleared(n)||n<=sv.u:cleared(8)||!!previewLevel);
      const r=[sv.r[n+'h'],sv.r[n+'e'],sv.r[n+'dh'],sv.r[n+'de']].filter(Boolean).sort((x,y)=>y.s-x.s)[0];
      const b_=el('button','stop'+(on?'':' no')+(on&&!r?' new':''));
      b_.append(el('i','',String(n)),el('span','',on?DEF[n].name:'還沒到'),el('small','',on?DEF[n].tune:''),el('u','',r?rank(r.s):''));if(r&&n>8&&TOUR[n].heard)b_.querySelector('small').textContent=TOUR[n].heard;
      b_.disabled=!on;b_.onclick=()=>{sfx('paper',.7);hide('#route');ask(n)};L.append(b_)
    }
  }
  show('#route');const f=L.querySelector('.new');f?.scrollIntoView({block:'center'})
}
export async function run(n,hard,story,duo=false){await black(true,.3);if(story){if(n===1){await prologue();sv.seen=1;save()}await INTRO[n]();if(n===1&&!sv.t1)await teach1()}else if(n===1&&!sv.t1)await teach1();
  if(duo&&!sv.td)await teachDuo(n);let r=await perform(n,hard,duo);while(r==='ok'){let story80=n===80&&story;if(story){await outro(n);story=false;await black(true,.3)}if(n===8){sv.end2=1;save()}if(n===80){await epilogue();if(story80)await credits(true);story80=false;await black(true,.2)}if(!G.st||G.st.name!==DEF[n].set){await main(n,{li:RL[n]||[0,0,1]})}else{G.g=null;G.drT=n===5?1:0;G.lt=RL[n]||[0,0,1]}await black(false,.3);A.amb(DEF[n].amb,.5);const q=await results(n,hard,duo);if(q==='retry'){r=await perform(n,hard,duo);continue}
    if(q==='drill')r=q;
    break
  }
  if(r==='drill'){
    const {first,last}=cur.review;
    pk={n,h:+cur.hard,d:+cur.duo};section=2;
    const span=passages[n][section];span[0]=first;span[1]=last;
    cur=null;
    return relayPractice()
  }
  if(r==='end')await outro(5);cur=null;awakeScreen(false);await desk(n>8?1:undefined);if(n>8)route()}
// ---- 床頭櫃 ----
const IT={0:`<b>統一發票</b><u>大夜班　敖葉</u><br>茶葉蛋　1<br>安可場　白天也打呼`,6:`<div class="a"><b>借閱證</b><i>市立圖書館</i></div>莫眠<br>可借十冊　可睡一下午`,7:`<div class="a"><i>早場</i><b>威廉泰爾</b></div>蘋果末日<br>三廳　七排七號<br>附沙發一張`,8:`安眠診所<b>088</b>目前看診　003<br>前面還有　84 人`,1:`<b>睡不著山屋　床位單</b>姓名　<u>莫眠</u><br>床位　<u>通鋪四號（中間）</u><br>備註　<u>會打呼請自備耳塞</u>`,2:`<div class="a"><i>末班</i><b>區間車</b></div>3 車 4 座　不劃位但會睡死<br>當日有效　請自行下車`,3:`<b>教育召集令</b>莫眠　先生：<br>請攜帶私章、內褲五件<br>及良好睡眠<i>准予<br>失眠</i>`,4:`過年<br>回家<small>媽給<br>先別拆</small>`,5:`<b>敬邀</b>莫眠老師　再登本廳<br>椅子已換硬`};
const GH=['','','width:50%;height:12%;right:3%;top:39.5%;--r:7deg','width:48%;height:14%;left:5%;top:50%;--r:4deg','width:27%;height:24%;right:9%;top:56%;--r:-9deg','width:56%;height:13%;left:20%;top:70.5%;--r:-2deg'];
export async function desk(pg){pg=pg??(sv.pg||0);if(!OP.some(Boolean))pg=0;sv.pg=pg;save();await black(true,.3);$('#desk').classList.toggle('st2',!!pg);for(const q of['#title','#res','#fail','#hud','#gal'])hide(q);G.g=null;G.st=null;G.def=null;G.stop=true;A.stop(.2);A.amb('hut',.35);A.bgm(true);tip();sub();const I=$('#items');I.innerHTML='';for(let n=pg?6:1;n<=(pg?8:5);n++){if(pg?OP[n]:n<=sv.u){const b=el('button',`it i${n}`+(sv.nu===n?' new':''),IT[n]);const r=[sv.r[n+'h'],sv.r[n+'e'],sv.r[n+'dh'],sv.r[n+'de']].filter(Boolean).sort((a,b)=>b.s-a.s)[0];if(r)b.append(el('span','rk',rank(r.s)));b.onclick=()=>{sfx('paper',.7);ask(n)};I.append(b)}else if(!pg){const g=el('div','gh');g.style.cssText=GH[n];I.append(g)}}if(!pg&&OP.some(Boolean)){const b=el('button','it i0'+(sv.s2?'':' new'),IT[0]);b.onclick=()=>{sfx('door',.7);sv.s2=1;desk(1)};I.append(b)}if(pg&&(cleared(8)||previewLevel>8)){const b=el('button','it irx'+(cleared(9)?'':' new'),'<b>找那一聲</b>夠低・夠長<i>尾巴有哨音</i><small>不是的就劃掉</small>');b.onclick=()=>{sfx('paper',.7);route()};I.append(b)}$('#dk [data-go=title]').textContent=pg?'床頭櫃':'標題';if(sv.nu){setTimeout(()=>sfx('paper',1),350);sv.nu=0;save()}show('#desk');await black(false,.35)}
let pk=null;function ask(n){section=0;pk={n,h:sv.h?1:0};const P_=$('#pick');P_.querySelector('h3').textContent=DEF[n].name;P_.querySelector('.tu').textContent=DEF[n].tune;P_.querySelector('.ds').textContent=['','讓三張床接力唱出莫札特的小夜曲','粉紅羊過彎，照箭頭連著滑','看到「噓！」才避開那張床','青色小羊唱低音或和弦','跟著箭頭當指揮','紫羊到圈，順箭頭撥一下','騎兵快板・爆米花失竊案','號碼由左至右是 45 到 48'][n]??TOUR[n].pick[0];P_.querySelector('.ds').append(el('br'),el('small','',[
    '','羊到圈就點整顆頭，橘羊按到「放！」','從第一隻滑到最後一隻，換向再滑回來',
    '磨牙按住左右搓，或按住 K 交替按 ← →','點頭就能唱，同拍用兩指，長音按住',
    '羊抱著箭頭就往那邊撥，橘羊按到「放！」','館員探頭時，等泡泡碰到圈再點',
    '橘羊一起按到「放！」，大羊爆開再連點','到拍點數字羊，也可點同號的人'
  ][n]??TOUR[n].pick[1]));$('#ckt').textContent=n===1?'要看劇情（從開場播起）':'要看劇情';$('#ck').checked=!sv.r[n+'e']&&!sv.r[n+'h']&&!sv.r[n+'de']&&!sv.r[n+'dh']||!!sv.sty;pk.d=sv.d?1:0;seg();show('#pick')}
const seg=()=>{
  $('#pick-hand').hidden=!!pk.d;
  $('#pick-hand').value=String(sv.hand||0);
  $('#pick-hand').onchange=e=>{sv.hand=Number(e.target.value);save();seg()};
  if(pk.n===4||pk.n===7)$('#pick .ds small').textContent=pk.d||!sv.hand?
    (pk.n===4?'點頭就能唱，同拍用兩指，長音按住':'橘羊一起按到「放！」，大羊爆開再連點'):
    (pk.n===7?'同拍點一人，大羊爆開再連點':'同拍點一人，橘羊按到「放！」');
  if(pk.n===5)$('#pick .ds small').textContent=pk.d?'羊抱著箭頭，左右兩人一起往那邊撥':'羊抱著箭頭就往那邊撥，橘羊按到「放！」';
  document.querySelectorAll('.df button').forEach(b=>b.classList.toggle('on',+b.dataset.h===pk.h));document.querySelectorAll('.wh button').forEach(b=>b.classList.toggle('on',+b.dataset.w===pk.d));const s=document.querySelectorAll('.df span');s[0].innerHTML=pk.d?'一人管一半的床<br>大羊要一起點':'大家睡很沉<br>第一次玩選這個';s[1].innerHTML=pk.d?'固定左右<br>輪流接快音':'音很多<br>一碰就醒'};
// ---- 圖鑑 ----
for(const n in TOUR)for(const k in TOUR[n].people)CASTA.push([k,...TOUR[n].people[k].slice(0,2),+n]);
const WH={fan:1,zhen:1,xia:1,lai:2,du:2,cai:2,ke:2,hu:3,meng:3,fang:3,yao:3,yan:3,ba:4,ma:4,jie:4,dog:4,baby:4,wen:6,bao:6,lun:6,tong:6,yu:7,mi:7,lei:7,bian:7,hou:8,gan:8,guo:8,liu:8};
const GL=[['fan','范統','夢裡永遠在點餐。音域：低音號到地板。'],['zhen','甄會睡','髮捲是她的共鳴箱，買一送一。'],['xia','夏一跳','門牙缺縫，天生的短笛。被自己的鼾聲嚇醒過。'],['lai','賴床','鼾聲裡聽得出 KPI。'],['du','杜估','會在每一小節的第四拍點頭。'],['cai','蔡籃','八十歲，顫音是歲月給的。'],['ke','柯艾','身高一八八，打呼像小貓。請保密。'],['hu','胡嚕','有人以為是坦克車。'],['meng','孟華','睡著還在答數，節奏感全連最好。'],['fang','方琵','不是他。真的不是他。'],['yao','姚亞','用臼齒打沙鈴的工程師。'],['yan','嚴肅','站著也能睡的低音長號。他本人不知道。'],['ba','莫吵','唯一比電視大聲的東西。'],['ma','莫念','鼾聲是連音，中間不換氣。'],['jie','莫煩','高音一飆，連狗狗都想跟唱。'],['dog','莫吠','會跟著救護車唱二部。'],['baby','莫哭','奶嘴一吸一放，全團最準。'],['mo','莫眠','終於睡著的那天才錄到。'],['wen','溫書','讀到第一頁就睡著，三年都是第一頁。'],['bao','鮑旨','報紙是他的棉被，頭版最保暖。'],['lun','倫雯','夢裡也在按存檔。'],['tong','童樺','故事講到一半，換她講夢話。'],['yu','余告','看過的電影只剩片名，打呼倒是很完整。'],['mi','包米華','爆米花是他的枕頭，甜的那一邊比較軟。'],['bian','卞偉','每一部片，都從片尾開始看。'],['lei','雷翩','帶了三包面紙，睡到散場一張沒用。'],['hou','侯珍','早上五點來排隊。看診三分鐘，睡覺三小時。'],['gan','甘茂','他說他沒有感冒。鼻子說有。'],['guo','郭敏','對貓過敏，對花過敏，對早起最過敏。'],['liu','劉畢水','看到針筒會哭。看到醫生睡著，就不哭了。']].filter(g=>(WH[g[0]]||0)<6||OP[WH[g[0]]]);
for(const n in TOUR)for(const k in TOUR[n].people){WH[k]=+n;GL.push([k,TOUR[n].people[k][0],TOUR[n].people[k][2]])}
let gs='fan';async function gallery(){show('#gal');G.stop=false;await A.loadBase();const L_=$('#g-l');L_.innerHTML='';const has=k=>k==='mo'?sv.end:['e','h','de','dh'].some(x=>sv.r[WH[k]+x]);let c=0;for(const[k,n]of GL){const h=has(k);c+=h?1:0;const b=el('button',(h?'':'no')+(k===gs?' on':''),`<img src="a/f_${k}.webp" alt=""><span>${h?n:'還沒聽過'}</span>`);b.onclick=()=>{if(!h){sfx('back',.6);return}gs=k;L_.querySelectorAll('.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');gd()};L_.append(b)}$('#g-c').textContent=`收集 ${c}／${GL.length}`;if(!has(gs))gs=(GL.find(g=>has(g[0]))||[''])[0];gd()}
async function gd(){const g=GL.find(g=>g[0]===gs),D=$('#g-d');if(!g){D.querySelector('img').src='';D.querySelector('h4').textContent='先去聽一場';D.querySelector('p').textContent='演完一個樂章，那一床的人就會進圖鑑。';return}D.querySelector('img').src=`a/f_${gs}.webp`;D.querySelector('h4').textContent=g[1];D.querySelector('p').textContent=g[2];if(gs!=='yao')await A.loadInst([gs]);else await A.loadGrit();tone(3)}
const SCALE=[0,2,4,5,7,9,11,12];function tone(i){const k=gs;if(!k)return;const im_=$('#g-d img');im_.style.transform='scale(1.12)';setTimeout(()=>im_.style.transform='',110);if(k==='yao'){A.grind(i,0,1.06);return}const r=A.RG[k];if(A.RG[k])snore(k,r[0]+((r[0]%12)?12-r[0]%12:0)+SCALE[i],{g:.95})}
function keys(){const K=$('#keys');for(let i=0;i<8;i++){const e=el('i');K.append(e)}const hit=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.parentNode===K?[...K.children].indexOf(e):-1};const cur_=new Map();const d=(e)=>{e.preventDefault();const i=hit(e.clientX,e.clientY),o=cur_.get(e.pointerId);if(i===o)return;if(o>=0)K.children[o]?.classList.remove('dn');cur_.set(e.pointerId,i);if(i>=0){K.children[i].classList.add('dn');tone(i)}};K.addEventListener('pointerdown',e=>{try{K.setPointerCapture(e.pointerId)}catch(_){}cur_.delete(e.pointerId);d(e)});K.addEventListener('pointermove',e=>{if(cur_.has(e.pointerId))d(e)});for(const q of['pointerup','pointercancel'])K.addEventListener(q,e=>{const o=cur_.get(e.pointerId);cur_.delete(e.pointerId);if(o>=0)K.children[o]?.classList.remove('dn')})}
// ---- 設定 ----
function settings(){const B=$('#s-l');B.innerHTML='';const row=(n,k,a,b,s,f,fmt)=>{B.append(el('span','',n));const i=el('input');i.setAttribute('aria-label',n);i.type='range';i.min=a;i.max=b;i.step=s;i.value=k();const o=el('output','',fmt(k()));i.oninput=()=>{f(+i.value);o.textContent=fmt(k());save()};B.append(i,o)};const pc=v=>Math.round(v*100)+'%';row('節拍',()=>sv.v.mus,0,1.3,.05,v=>{sv.v.mus=v;AU.vol.mus=v;A.vols()},pc);row('打呼',()=>sv.v.sn,0,1.3,.05,v=>{sv.v.sn=v;AU.vol.sn=v},pc);row('說話',()=>sv.v.vo,0,1.3,.05,v=>{sv.v.vo=v;AU.vol.vo=v},pc);row('場景',()=>sv.v.scene??1,0,1.3,.05,v=>{sv.v.scene=v;AU.vol.scene=v},pc);row('對拍',()=>AU.off*1000,-150,420,5,v=>{AU.off=v/1000;sv.off=AU.off;sv.man=1},v=>(v>0?'+':'')+Math.round(v)+'ms');
  const sg=(n,a,g,s)=>{B.append(el('span','',n));const d=el('div','seg');a.forEach(([t,v])=>{const b=el('button',g()===v?'on':'',t);b.onclick=()=>{s(v);sfx('ui');save();[...d.children].forEach(x=>x.classList.toggle('on',x===b))};d.append(b)});B.append(d)};sg('漏拍',[['奔放打呼',1],['輕聲打呼',0]],()=>+AU.focus,v=>{sv.focus=v;AU.focus=!!v});sg('校準',[['自動',0],['手動',1]],()=>sv.man?1:0,v=>{sv.man=v});

  sg('落速',[['慢',.85],['標準',1],['快',1.2]],()=>sv.speed||1,v=>{sv.speed=v});
  sg('提示',[['連點與換人',1],['關',0]],()=>sv.guides===0?0:1,v=>{sv.guides=v});
  sg('音場',[['手機喇叭',1],['原音',0]],()=>+AU.speaker,v=>{sv.speaker=v;A.speakerMix(v)});
  sg('單手',[['關',0],['左手',1],['右手',2]],()=>sv.hand||0,v=>{sv.hand=v});
  if(typeof navigator.vibrate==='function')sg('震動',[['開',1],['關',0]],()=>sv.vibrate===0?0:1,v=>{sv.vibrate=v;if(!v)navigator.vibrate(0)});
  sg('拇指適應',[['開',1],['關',0]],()=>sv.adapt??1,v=>{sv.adapt=v;if(!v)delete sv.reach});
  sg('防卡頓',[['自動',1],['優先流暢',2],['關',0]],()=>sv.smooth??1,v=>{sv.smooth=v;quality()});
  sg('畫質',[['細緻',1],['省電',.7]],()=>sv.q||1,v=>{sv.q=v;quality()});sg('劇情',[['看過就跳',0],['每次都看',1]],()=>sv.sty?1:0,v=>{sv.sty=v})}
// ---- 開場 ----
async function title(){await black(true,.3);for(const q of['#desk','#res','#fail','#gal','#hud'])hide(q);G.stop=false;A.stop&&MU.L.length&&A.stop(.2);const st=await enter(1);G.def=null;G.bpm=50;camSet({z:1.05,y:.02});G.lt=[1,.7,0];G.li=[1,.7,0];G.on.length=0;let t0=0;doze(['fan','zhen','xia'],{every:1.5,g:AU.ok?.18:0});show('#title');await black(false,.5)}
export async function boot(){setupAlbum(!!previewLevel);library=initLibrary({sv,preview:!!previewLevel,save,play:screenTake,playEnd:playEnding});A.speakerMix(sv.speaker??matchMedia('(pointer:coarse)').matches);AU.focus=sv.focus!==0;AU.off=sv.off||0;Object.assign(AU.vol,sv.v);if(sv.q||sv.smooth===2)quality();save();keys();initTitles(sv);initPack();
  metronome(offset=>{sv.man=1;sv.off=AU.off=offset;save();settings()});
  const F=['DelaGothicOne','Huninn','RampartOne','YujiBoku','LXGWMarkerGothic','Iansui','NSerif'];await Promise.all(F.map(f=>document.fonts.load(`40px ${f}`,'打呼嚕Z').catch(()=>{})));
  AU.lost=()=>{if(G.g?.run&&!G.paused)G.interrupt()};const un=()=>{if(!G.paused&&!document.hidden)A.unlock()};for(const e of['pointerdown','touchend','click'])addEventListener(e,un,{capture:true});
  const on=(q,f)=>{$(q).onclick=()=>{f()}};await enter(1);G.def=null;G.bpm=50;camSet({z:1.05,y:.02});G.lt=G.li=[1,.7,0];doze(['fan','zhen','xia'],{every:1.5,g:0,words:true});show('#title');$('#load').classList.add('off');
  let busy=0;const guard=f=>async(...a)=>{if(busy)return;busy=1;try{await A.unlock();await f(...a)}catch(e){console.error(e);err(e);if($('#title').classList.contains('on')||$('#desk').classList.contains('on'))return;try{await desk()}catch(_){}}finally{busy=0}};
  on('#b-open',guard(async()=>{await A.loadBase();sfx('ui');hide('#title');G.on.length=0;busy=0;await black(true,.3);await prologue();await title()}));on('#b-start',guard(async()=>{sfx('ui');hide('#title');G.on.length=0;busy=0;await run(1,false,true)}));on('#b-cont',guard(async()=>{await A.loadBase();sfx('ui');G.on.length=0;busy=0;await desk()}));
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=guard(async()=>{await A.loadBase();sfx('ui');const g=b.dataset.go;if(g==='gal')await gallery();if(g==='set'){settings();show('#set');$('#set .sheet').scrollTop=0}if(g==='title')await($('#desk').classList.contains('on')&&sv.pg?desk(0):title())}));
  on('#route-x',()=>{sfx('back',.7);hide('#route')});
  on('#g-x',()=>{sfx('back',.7);hide('#gal');if($('#desk').classList.contains('on'))G.stop=true});on('#s-x',()=>{sfx('ui');hide('#set')});on('#s-c',guard(async()=>{sfx('ui');hide('#set');const st=G.stop;G.stop=true;await credits(false);G.stop=st}));
  document.querySelectorAll('.df button').forEach(b=>b.onclick=()=>{pk.h=+b.dataset.h;sfx('tick',.6);seg()});document.querySelectorAll('.wh button').forEach(b=>b.onclick=()=>{pk.d=+b.dataset.w;sfx('tick',.6);seg()});on('#p-x',()=>{
    sfx('back',.7);hide('#pick');
    if(!$('#title.on')&&!$('#desk.on'))desk()
  });on('#p-go',guard(async()=>{sfx('ui2');const n=pk.n,h=!!pk.h,s=$('#ck').checked;sv.h=pk.h;sv.d=pk.d;save();hide('#pick');hide('#desk');hide('#title');G.on.length=0;G.stop=false;busy=0;await run(n,h,s,!!pk.d)}));
  on('#skip',()=>{sfx('back',.6);S&&S.kill()});on('#bp',()=>pause(true));
  let generation=0,resuming=false;
  G.interrupt=()=>{
    const g=G.g;
    if(!g?.run)return;
    if(g.mini){if(document.hidden&&AU.ctx&&AU.ok){AU.bgp=1;AU.ctx.suspend()}return}
    if(!G.paused)pause(true);
    if(g.watch)return;
    ++generation;
    if(resuming){resuming=false;tip();A.pause(true);show('#pause')}
    for(const id of [...g.ptr.keys()])g.up(id,performance.now(),true)
  };
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=async()=>{
    const g=G.g,p=b.dataset.p;
    if(!G.paused||resuming||!g?.run||document.hidden)return;
    const ticket=++generation;
    const current=()=>ticket===generation&&g===G.g&&!document.hidden;
    resuming=true;hide('#pause');sfx('ui');
    if(p==='go'){
      const delay=Math.max(.28,Math.min(.7,g.bm?g.bm.T(g.bt+1)-g.t:.42));
      for(const n of ['３','２','１']){
        const detached=g.lanes?.some(l=>l.hold?.detached);
        tip((detached?'繼續時按回原位　':'')+n);
        await wait(delay);
        if(!current())return
      }
      tip()
    }
    try{await A.pause(false)}catch{G.interrupt();return}
    if(!current())return;
    resuming=false;G.paused=false;AU.bgp=0;
    if(p==='re')G.end?.('retry');
    if(p==='desk')G.end?.('quit')
  });
  const background=()=>{
    if(G.g?.run)G.interrupt();
    else if(AU.ctx&&AU.ok){AU.bgp=1;AU.ctx.suspend()}
  };
  const foreground=()=>{if(AU.bgp&&!G.paused){AU.bgp=0;AU.ctx.resume()}};
  document.addEventListener('visibilitychange',()=>document.hidden?background():foreground());
  addEventListener('pagehide',background);
  addEventListener('pageshow',()=>{if(!document.hidden)foreground()});
  A.loadBase().catch(()=>{});if(!sv.seen)later('c5',5);
  on('#relay-go',guard(relayPractice));
  on('#relay-full',()=>{
    hide('#relay');const {n,h,d}=pk,story=$('#ck').checked;ask(n);pk.h=h;pk.d=d;seg();$('#ck').checked=previewLevel?false:story;
    if(previewLevel)$('#ckt').textContent='要看劇情（試玩不存檔）'
  });
  on('#relay-try',()=>{section=0;relayMenu()});
  if(screenings){library.open();if(location.hash==='#finale')$('#reel-list .sun')?.focus({preventScroll:false})}
  else if(location.hash==='#relay'||/^#practice-[1-8]$/.test(location.hash)){pk={n:previewLevel,h:0,d:0};section=+(new URLSearchParams(location.search).get('part')==='2');relayMenu()}
  else if(previewLevel){ask(previewLevel);$('#ck').checked=location.hash==='#family';$('#ckt').textContent='要看劇情（試玩不存檔）'}}
function pause(on){if(G.paused||!G.g||!G.g.run)return;if(G.g.watch)return pauseWatch();G.paused=true;A.pause(true);show('#pause')}
function err(e){tip('載入失敗，請重新整理');setTimeout(()=>tip(),4000)}
export {INTRO,outro};
