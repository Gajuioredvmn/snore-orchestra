import {reportCard,mountStudy} from './review.js';
import {cameo} from './cameo.js';
import {roundAt} from './answers.js';
import {setControls,thumbHUD} from './thumb.js';
import {layout as latestLayout,sheets,relay} from './relay.js';
import {weave} from './fine.js';
import {cinemaPart} from './cinema-part.js';
import {passages,passageNotes} from './practice.js';
import {demonstration,collectScene} from './program.js';
import {stageBusiness} from './business.js';
import {reactions,respond,depth,record,playback,startCurtain} from './ovation.js';
import {sightGags} from './gags.js';
import {prepareAudience} from './audience.js';
import {dreamStage} from './dream.js';
import {T,R,V,cv,post,resize,applyView,draw,cam,pxPerU,setCam,fit,onResize} from './gl.js';
import {L,updateVP,unpack,add,clear} from './people.js';import {Head} from './toy.js';import {scene} from './gl.js';
import {SP,sprites,drawSprites,emit,im,plate,moonTex,moonPut,AT} from './fx.js';
import * as A from './audio.js';import {AU,MU,sfx,voice} from './audio.js';
import {Set as Stage,bg,words,headData,loadProps,WD} from './stage.js';
import {DEF} from './defs.js';import {pullJ} from './net.js';import {Game} from './play.js';import {Duo} from './duo.js';import {cl,sm,mix} from './rig.js';
import {$,el,sub,dream,tip,show,hide,wait,black,moon,store,NM} from './ui.js';
export const G={mode:'boot',st:null,def:null,g:null,li:[1,.4,0],lt:[1,.4,0],dim:1,dT:1,dw:.7,dr:0,drT:null,cam:{z:1,x:0,y:0,r:0,o:0},tw:null,paused:false,sv:store.get(),bt:0,bpm:60,free:0,on:[]};
let last=0,ch=null;
export const camTo=(c,t=1.2,e='io')=>new Promise(r=>{G.tw={a:{...G.cam},b:{...G.cam,o:G.tw?G.tw.b.o:G.cam.o,...c},t:0,d:t,e,r}});
export const camSet=c=>{G.tw=null;Object.assign(G.cam,{z:1,x:0,y:0,r:0,o:0},c)} // o：0 劇情的視角，1 演奏的視角（人在下面）;
const ez={io:x=>x*x*(3-2*x),o:x=>1-(1-x)**3,i:x=>x*x*x,l:x=>x};
export function step(ts,intermediate=false){let dt=Math.max(0,Math.min(.05,(ts-last)/1000||.016));last=ts;if(G.paused&&G.g?.run)return;if(G.paused)dt=0;const T0=L.time.value=ts/1000;post.time.value=T0;
  if(G.tw){const w=G.tw;w.t+=dt;const k=ez[w.e](Math.min(1,w.t/w.d));for(const q of['z','x','y','r','o'])G.cam[q]=mix(w.a[q],w.b[q],k);if(w.t>=w.d){G.tw=null;w.r()}}
  const st=G.st,g=G.g;let t=T0,bt;
  if(g&&g.run){
    // 同一音訊時刻只更新一次判定和計分。掉格時補算場景動作即可。
    if(!intermediate){
      A.sync();
      if(!G.paused){g.update(dt);if(!g.recorded)respond(g)}
      if(!g.watch)hud(g,g.t)
    }
    t=g.t;bt=g.bt
  }
  else if(g?.ovation?.finale){t=g.end+g.ovation.elapsed;bt=g.bt}
  else{G.free+=dt*G.bpm/60;bt=G.free}G.bt=bt;
  if(st){for(let i=0;i<3;i++)G.li[i]+=(G.lt[i]-G.li[i])*(1-Math.exp(-dt*2.2));G.dim+=(G.dT-G.dim)*(1-Math.exp(-dt*1.6));const d=G.drT??depth(g,g&&g.run?g.dream*(g.st.dreamRamp?.(bt)??1):0);G.dr+=(d-G.dr)*(1-Math.exp(-dt*(G.drT!=null?1.4:5)));
    {const f=G.def&&G.def.fm;st.light(G.li[0]*G.dim*(f?f[0]:1),G.li[1]*mix(1,G.dim,1-G.dw)*(f?f[1]:1),G.li[2]*(f?f[2]:1),G.dr,1)}const u=bg.u;const dm=Math.abs(G.dr-(G.pr??G.dr))/(dt||.016);G.pr=G.dr;u.egk.value+=(.30+Math.min(1.1,dm*4)-u.egk.value)*(1-Math.exp(-dt*5));u.beat.value=bt;u.bob.value=sm(.3,.8,G.dr);u.herd.value=g?.ovation?.finale?1:g?g.herd:G.herd||0;
    st.update(t,dt,bt,AU.ctx?AU.ctx.currentTime:0);if(G.def&&G.def.tick)G.def.tick(G.def,t,dt,bt,g&&g.run?g:null);if(!intermediate){sightGags(g,dt);stageBusiness(g);cameo(g)}for(const f of G.on)f(t,dt,bt)}
  const pu=Math.pow(Math.max(0,1-((bt%1)+1)%1*3.2),2)*(g&&g.run?1:0);V.z=G.cam.z*(1+.004*pu);V.x=G.cam.x;V.y=G.cam.y+(V.jolt||0);V.r=G.cam.r+(V.lean||0);V.o=G.cam.o;{const lo=(G.tw?G.tw.b.o:G.cam.o)>.5?1+(G.def&&G.def.nc?2:0):0;if(lo!==G.lo){G.lo=lo;const q=document.body.classList;q.toggle('lo',lo>0);q.toggle('nt',lo>2)}}G.kick=(G.kick||0)*Math.exp(-dt*6);V.kick=Math.max((g&&g.kick)||0,G.kick);
  cam.updateMatrixWorld();applyView();updateVP();sprites(dt);luna(dt,g&&g.run);if(G.nd)return;if(window.__nd&&g&&g.run&&(G.fc=(G.fc||0)+1)%window.__nd)return;const sky=dreamStage(g,G.dr,bg.u);draw(sky?[bg.s,...sky]:[bg.s]);drawSprites();collectScene(g);if(g?.shot){const take=g.shot;g.shot=null;take(cv)}}
let la=0,lr=null;addEventListener('resize',()=>lr=null);
function luna(dt,run){const on=run&&$('#hud').classList.contains('on');la+=((on?1:0)-la)*(1-Math.exp(-dt*7));if(la<.012&&!on){la=0;lg=-1;return moonPut(0,0,0,0)}const ma=G.def&&G.def.moonAt;let x,y,s;{if(!lr){const b=$('#moon').getBoundingClientRect();if(!b.width)return;lr=[b.left+b.width/2-V.ox,b.top+b.height/2,b.width/2]}x=(lr[0]/V.w*2-1)*V.a/V.S+V.X;y=(1-lr[1]/V.h*2)/V.S+V.Y;s=lr[2]/(V.h*.5)/V.S}let e=1;if(ma){e=sm(.25,.75,G.dr);x=mix(ma[0],x,e);y=mix(ma[1],y,e);s=mix(ma[2]*74/43,s,e)}moonPut(x,y,s,la,e<.01&&G.def.moonBar)} // 窗外的月亮；進了夢就升到畫面上面
// 分數跳動直接交給合成器，連打時不再強制瀏覽器讀取排版。
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function popHud(el,combo=false){
  if(reduced.matches||!el)return;
  el.effect?.cancel();
  el.effect=el.animate([{transform:'none'},{transform:combo?'scale(1.25)':'translateY(-9px) scale(1.08,.94)',offset:combo?.4:.5},
    {transform:'none'}],{duration:combo?180:220,easing:'ease-out'})
}
function hudDuo(g){
  for(const i of [0,1]){
    const score=g.sc(i),c=g.D[i].combo;
    if(score!==ld[i]){
      const e=$('#pl'+i),up=ld[i]>=0&&Math.floor(score/10)>Math.floor(ld[i]/10);
      ld[i]=score;e.querySelector('b').textContent=score;
      if(up)popHud(e.querySelector('img'))
    }
    if(c!==ld[i+2]){
      ld[i+2]=c;$('#pl'+i+' small').textContent=c>=5?'連鼾 '+c:''
    }
  }
}
let lg=-1,ls=-1,lc=-1,ld=[-1,-1,-1,-1];
function hud(g,t){
  thumbHUD(g,t);
  const start=g.start??0;
  if(g.D)hudDuo(g);
  const aside=g.aside;
  const line=aside&&!aside.s.cut&&t>=aside.t&&t<aside.t+Math.max(aside.show||.5,aside.d+.10);
  const part=line&&!$('#sub').classList.contains('on')&&!$('#tip').classList.contains('on')?aside.text:'';
  const adlib=$('#adlib');
  const current=part&&aside.caption;
  if(current){
    if(adlib.caption!==current){
      adlib.replaceChildren(...current.text.map((word,i)=>{
        const beat=document.createElement('span');
        beat.className=i===current.i?'now':i<current.i?'past':'';
        beat.textContent=word;
        return beat
      }));
      adlib.caption=current
    }
  }else if(adlib.caption||adlib.textContent!==part){
    adlib.caption=null;adlib.textContent=part
  }
  const level=A.tier(g.blend);
  const meter=$('#blend');
  const bout=g.mini?-1:roundAt(g.st.song,g.bt);
  const live=q=>q&&t>=q.t&&t<q.t+q.d;
  const label=g.goldenHit?'金色合奏':live(g.breathCue)?'吸氣！':live(g.mimicCue)?'學怪聲':
    live(g.soloCue)?(NM[g.lanes[g.soloCue.l].k]?.[0].split('（')[0]||'單人')+'獨奏':
    live(g.echoCue)?'學你打':bout>=0?['領唱','模仿','搶唱','鬥鼾'][bout]:['獨唱','和聲','對唱','顫音','全團','狂奏'][level];
  if(meter.dataset.level!==String(level)||meter.firstElementChild.textContent!==label){
    meter.dataset.level=level;
    meter.firstElementChild.textContent=label;
    meter.style.setProperty('--fill',level*20+'%')
  }
  if(Math.abs(g.g-lg)>.4||g.g<30){lg=g.g;moon(g.g,t,true);moonTex($('#moon'))}
  const s=g.score;
  if(s!==ls){
    if(!g.D&&ls>=0&&Math.floor(s/10)>Math.floor(ls/10))popHud($('#shp i'));
    ls=s;$('#shp span').textContent=s
  }
  if(g.combo!==lc){
    lc=g.combo;
    const c=$('#cmb');
    c.classList.toggle('on',lc>=5);
    if(lc>=5){
      c.firstElementChild.textContent='連鼾';
      c.lastElementChild.textContent=lc;
      if(!g.D)popHud(c,true)
    }
  }
  $('#prog').style.transform=`scaleX(${cl((t-start)/(g.end-start))})`
}
// ---- 載入一關 ----
export async function charts(){return ch||(ch=await pullJ('a/ch.json?v=caiyin1'))}
// 重新採音以前收藏的演奏，照當時的譜重播
let before=null;export async function oldCharts(){return before||(before=await pullJ('a/ch8.json'))}
export async function enter(n){const d=DEF[n];const s=new Stage(d.set,d.o);await Promise.all([s.load(),d.pre?.()]);prepareAudience();G.st=s;G.def=d;V.lean=V.jolt=0;for(const k of['stop','bell','tun','sta','lv0','sleep','up'])d[k]=0;d.init(d,s);d.ppu=s.ppu;d.nw=3;d.bli=1;d.px=s.P.map(p=>plate(p.nose(new T.Vector3()),{}).x);V.ny=(d.P||s.P).slice(0,d.lanes.length).reduce((a,p)=>a+plate(p.nose(new T.Vector3()),{}).y,0)/d.lanes.length;fit();G.lt=[...d.light];G.li=[...d.light];G.dr=0;G.drT=null;G.dim=G.dT=1;words(d.lanes.concat(d.wx||[]),d.spr,d.wsm);return s}
export async function ready(n){const d=DEF[n];await Promise.all([A.loadBase(),A.loadSong(d.song),A.loadTune(d.song),[3,5].includes(n)&&A.loadGrit(),charts(),A.json(`m${d.song}.json`)])}
function sheet(song,hard,duo,layout=latestLayout){
  const old=layout<sheets&&before?.[song],c=old||ch[song],score=AU.J['m'+song+'.json'],key=duo?(hard?'X':'D'):(hard?'H':'E');
  if(song===7&&layout>=7)return cinemaPart(c,score,key);
  if(song!==4&&(layout>=sheets||old&&layout>=8))return relay(song,c,score,key,layout);
  return {notes:c[key],score,own:c.o[key]}
}
export function newGame(n,hard,ui,duo,oldLayout=false,hand=G.sv.hand,layout=latestLayout){
  const d=DEF[n],part=sheet(d.song,hard,duo,layout);
  let {notes}=part;
  // 舊收藏仍用當時三個獨立按鍵的譜，保留原來的輸入和演出。
  if(oldLayout&&hard&&!duo)notes=notes.flatMap(a=>{
    if(a[10]==null)return [a];
    const right=a.slice(0,9),mid=[...right];mid[2]=a[10];
    return [mid,right];
  });
  const g=duo?new Duo(d,notes,part.score,hard,ui,part.own):new Game(d,notes,part.score,hard,ui);
  if(layout>=10)weave(g,A.TU.j,duo?0:Number(hand)||0);
  return G.g=reactions(setControls(g,G.sv,hand));
}
// 練習用原來的音庫、換邊規則和時間軸，開頭四拍對準第一隻羊。
export function newPractice(n,hard,duo,section,ui,range=passages[n][section]){
  const [first,stop]=range,d=DEF[n],part=sheet(d.song,hard,duo);
  const {notes,until:last}=passageNotes(part.notes,first,stop);
  const g=duo?new Duo(d,notes,part.score,hard,ui,part.own,last):new Game(d,notes,part.score,hard,ui,last);
  weave(g,A.TU.j,duo?0:Number(G.sv.hand)||0);
  g.firstBeat=g.N[0].b;
  g.start=g.N[0].t;
  g.end=g.bm.T(last);
  g.t1=g.end+2;
  g.ev=g.ev.filter(e=>e.t>=g.start&&e.t<g.end);
  // 從中途進場時只還原場所狀態。前面拍點的台詞和音效不重播。
  if(n===2){
    d.tun=+(g.firstBeat>=76&&g.firstBeat<104);
    d.bell=+(g.firstBeat>=72&&g.firstBeat<76);
    d.stop=+(g.firstBeat>=152);
    if(d.tun)G.lt=[.10,.10,0]
  }
  if(n===3&&g.firstBeat>=188){
    d.sleep=1;Object.assign(d.yan,{lidT:0,sT:.4,mood:0,wT:0,wake:0,look:[0,0]})
  }
  if(n===5)d.lv0=g.firstBeat<36?0:g.firstBeat<68?1:g.firstBeat<132?2:3;
  return G.g=setControls(g,G.sv)
}
export const newRelay=ui=>newPractice(4,false,false,0,ui);
// 跑不動就自動降一點解析度；降了沒變快（例如省電模式鎖 30 格）就還原
let fa=0,fn=0,fs=0,f0=0,load=0;
export function quality(){
  fs=fn=fa=load=0;
  const low=G.sv.smooth===2;
  V.leanFX=low;
  V.q=low?Math.min(.72,G.sv.q||1):G.sv.q||1;
  resize()
}
function perf(d){
  // 減省的是發光模糊和粒子。節拍仍跟音訊時鐘，手指照事件時間判分。
  const mode=G.sv.smooth??1;
  if(mode!==1){
    V.leanFX=mode===2;
    if(G.g)G.g.lightFX=V.leanFX;
    return
  }
  if(G.g?.run&&!G.paused&&!document.hidden&&d<250){
    load=cl(load+(d>38?4:d<26?-1:-.3),0,36);
    if(load>=18||load<=3)V.leanFX=G.g.lightFX=load>=18
  }
  if(G.sv.q||window.__nq||fs===9||G.paused||document.hidden||d>250||!G.st){fa=fn=0;return}fa+=d;if(++fn<150)return;const m=fa/fn;fa=fn=0;if(m<22){fs=fs?9:0;return}const q=x=>{V.q=x;resize()};if(fs===0){fs=1;f0=m;q(.8)}else if(fs===1){if(m>f0*.9){fs=9;q(1)}else{fs=2;q(.62)}}else fs=9}
let pendingMix=false,nextMix=0;
function prepare(ts,g){
  if(pendingMix||!g?.run||g.watch||G.paused||document.hidden||ts<nextMix)return;
  pendingMix=true;
  const run=budget=>{
    pendingMix=false;
    if(g!==G.g||G.paused||document.hidden||navigator.scheduling?.isInputPending?.())return;
    if(budget&&!budget.didTimeout&&budget.timeRemaining()<3)return;
    if(!A.preparePart(g))nextMix=performance.now()+75
  };
  if(window.requestIdleCallback)window.requestIdleCallback(run,{timeout:110});
  else setTimeout(run,1)
}
// 手機掉格時，中間補算幾小步（不畫），動作跟配音才不會脫節
function loop(ts){if(!G.stop){if(last)perf(ts-last);if(last&&ts-last>70){const n=Math.min(G.g?.run?(G.g.lightFX?2:3):12,Math.ceil((ts-last)/45));G.nd=1;try{for(let i=1;i<n;i++)step(ts-(n-i)*45,true)}finally{G.nd=0}}step(ts);prepare(ts,G.g)}else last=0;requestAnimationFrame(loop)}
// ---- 手指 ----
const pos=e=>[e.clientX-(V.ox||0),e.clientY];
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}const p=pos(e);G.tap&&G.tap(...p);if(G.g?.run&&!G.g.watch&&!G.paused)G.g.down(e.pointerId,...p,e.timeStamp)},{passive:false});
cv.addEventListener('pointermove',e=>{if(!G.g?.run||G.g.watch||G.paused)return;const l=e.getCoalescedEvents?e.getCoalescedEvents():[e];for(const q of(l.length?l:[e]))G.g.move(e.pointerId,q.clientX-(V.ox||0),q.clientY,q.timeStamp||e.timeStamp)},{passive:false});
cv.addEventListener('pointerup',e=>{G.g?.run&&!G.g.watch&&G.g.up(e.pointerId,e.timeStamp,G.paused)});
cv.addEventListener('pointercancel',e=>{
  const g=G.g;
  if(!g?.run||g.watch||!g.ptr.has(e.pointerId))return;
  // 系統手勢或來電可能一次收走多根手指。先凍結時鐘，再交給長按接回流程。
  if(G.interrupt)G.interrupt();
  else g.up(e.pointerId,e.timeStamp,true)
});
for(const k of['touchstart','touchmove','gesturestart','contextmenu','dblclick'])document.addEventListener(k,e=>{if(k==='touchmove'&&e.target.closest?.('#reel-list,#album-grid,#res,#g-l,.sheet'))return;if(e.target===cv||k!=='touchstart')e.preventDefault()},{passive:false});
// 電腦鍵盤：D F J K 點人，方向鍵揮
const KY={d:0,f:1,j:2,k:3},AR={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
addEventListener('keydown',e=>{const g=G.g;if(e.repeat||!g||g.watch||!g.run||G.paused)return;const k=e.key.toLowerCase(),n=g.lanes.length;const wasd={w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
  // 指揮段才借用 D；其他時間仍點第一軌，左右手分開計分。
  const dual=g.D&&g.other.some(q=>q.ty==='ges'&&!q.s&&Math.abs(q.t-A.songT(e.timeStamp))<.32);
  const left=dual&&wasd[k];
  if(!left&&k in KY){const l=n===3?{d:0,f:0,j:1,k:2}[k]:KY[k];const p=toS(l);if(p){const f=g.lanes[l].a.find(x=>x.ty==='fl'&&!x.s&&Math.abs(x.t-g.t)<.25);g.down('k'+k,...p,e.timeStamp);if(f){const d=[[0,-1],[0,1],[-1,0],[1,0]][f.k];for(let i=1;i<5;i++)g.move('k'+k,p[0]+d[0]*V.w*.03*i,p[1]+d[1]*V.w*.03*i,e.timeStamp)}}}else if(left||AR[e.key]){e.preventDefault();const d=left||AR[e.key];
    // 壓住磨牙那一軌，左右方向鍵等同一次手指換向。
    const rub=g.lanes.find(a=>a.hold?.ty==='rub'&&g.ptr.has(a.hold.p));
    if(rub&&d[0]){
      const id=rub.hold.p,p=g.ptr.get(id);
      g.move(id,p.x0+d[0]*V.w*.05,p.y0,e.timeStamp);
      return
    }
    const x=V.w*(dual?(left?.25:.75):.5),y=V.h*.6,id=left?'wasd':'ar';
    g.down(id,x,y,e.timeStamp);
    for(let i=1;i<5;i++)g.move(id,x+d[0]*V.w*.04*i,y+d[1]*V.w*.04*i,e.timeStamp);
    g.up(id,e.timeStamp)
  }
});
addEventListener('keyup',e=>{const g=G.g;if(!g||g.watch||!g.run)return;const k=e.key.toLowerCase();if(k in KY)g.up('k'+k,e.timeStamp,G.paused);});
const _q=new T.Vector3();function toS(l){const st=G.def;if(!st||!st.path||l==null)return;st.path(l,.75,_q);const p=plate(_q,{});return[((p.x-V.X)*V.S/V.a*.5+.5)*V.w,(.5-(p.y-V.Y)*V.S*.5)*V.h]}
addEventListener('resize',()=>resize());
resize();
function look(){window.__wide=1;resize();post.vig.value=0;draw([])}
window.__g={oldCharts,look,G,A,AU,MU,V,L,post,step,enter,ready,newGame,newPractice,newRelay,camSet,camTo,DEF,sfx,voice,bg,emit,SP,resize,T,cam,plate,AT};
if(!window.__dev)import('./story.js').then(m=>{requestAnimationFrame(loop);m.boot()});else{window.__g.testing={record,playback,reportCard,mountStudy,startCurtain,demonstration};window.__story=()=>import('./story.js');window.__toy={Head,unpack,add,clear,setCam,scene}}
