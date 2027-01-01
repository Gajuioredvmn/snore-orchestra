import {point,takeScene,stray} from './review.js';
import {cinemaMelody,gallop} from './cinema.js';
import {parts} from './exchanges.js';
// 節奏引擎：譜面 → 鼾團 → 泡泡 → 判定；長按、滑、搓、指揮手勢、手電筒
import {padLane,learnReach} from './thumb.js';
import {T,V,M2,toScreen} from './gl.js';
import {L,LC} from './people.js';
import {groupNotes,shortAttack} from './phrases.js';
import {finish} from './answers.js';
import {score as seatBand} from './ensemble.js';
import {arrange} from './march.js';
import {sung,drawMelody} from './melody.js';
import {emit,emitWord,im,plate,AT} from './fx.js';
import {choir,answerRoom,bucketRelease,AU,TU,snore,tune,air,grind,runaway,cut,resumeHold,sfx,at,songT} from './audio.js';
import {cl,sm,mix} from './rig.js';
const SV={p:1.34};
const REGRAB=.100,CHORD=.050;
const pxUnit=()=>V.h*.5*V.S;
const Q=new T.Vector3(),Q3={},INF=.30;
export class Beat{ // 拍 ↔ 秒（跟編曲程式同一條速度曲線）
  constructor(tp,beats){const n=(beats+16)*48|0;this.n=n;this.tt=new Float64Array(n+1);const f=b=>{let i=0;while(i<tp.length-1&&tp[i+1][0]<=b)i++;const[a,x]=tp[i],e=tp[i+1];return e&&b>a?x+(e[1]-x)*(b-a)/(e[0]-a):b<=a?x:x};for(let i=0;i<n;i++)this.tt[i+1]=this.tt[i]+60/f(i/48)/48}
  T(b){if(b<=0)return b*(this.tt[48]);const x=b*48,i=Math.min(this.n-1,x|0);return this.tt[i]+(this.tt[i+1]-this.tt[i])*(x-i)}
  B(t){if(t<=0)return t/this.tt[48];let a=0,b=this.n;while(b-a>1){const m=a+b>>1;this.tt[m]<=t?a=m:b=m}return(a+(t-this.tt[a])/(this.tt[b]-this.tt[a]))/48}
}
export class Game{
  constructor(st,ch,mel,hard,ui,until=null){Object.assign(this,{st,hard,ui,roll:Math.random});this.bm=new Beat(mel.tempo,mel.beats);this.mel=mel;const T_=b=>this.bm.T(b);
    this.W=hard?{p:.052,g:.105}:{p:.070,g:.140};this.hitWindow=this.W.g+.065; // 熟睡前後 205 ms，淺眠 170 ms。精準分數照舊。
    // 先讓瀏覽器送出已經按下的事件。仍依手指碰到螢幕的時間評分。
    this.queueGrace=.065;
    this.feedback={early:0,late:0,wrong:0};
    this.AP=(hard?1.44:1.8)*(st.ap||1);
    let id=0;this.N=ch.map(a=>({i:id++,b:a[0],ty:a[1],l:a[2],d:a[3],m:a[4],v:a[5],k:a[6],g:a[7],mh:a[8],voice:a[1]==='tap'?a[9]:null,partner:a[10],t:T_(a[0]),e:T_(a[0]+a[3]),s:0}));
    const score=st.song===7?cinemaMelody(mel.mel,this.N):mel.mel;
    this.mt=score.map(([b,d,m,v,source])=>{
      const note={b,t:T_(b),e:T_(b+d),m,T:m+TU.tr(b),v};
      if(st.song===7)note.reel=source??(b>=130&&b<194?b:null);
      return note
    });
    // 第四關接入中段時有兩個聲部共用同一拍，主旋律採上聲部。
    this.mt=this.mt.filter((n,i,a)=>!i||n.t!==a[i-1].t);
    for(const [i,n] of this.mt.entries())n.next=this.mt[i+1]?.t??Infinity;
    const cuts=st.song===7?new Map(this.mt.map((q,i)=>[q.b,i])):null;
    this.strays=new Map();this.streak=[];this.unruly=0;

    for(const n of this.N){
      n.T=n.m+TU.tr(n.b);
      if(n.voice){n.T=n.m;n.tones=[n.m];n.md=.21;continue}

      // 磨牙與狂點由手勢觸發，不排入背景旋律。
      if(!['tap','hold','fl','sw','ges','co'].includes(n.ty))continue;
      let match=null;
      const clip=cuts?.get(n.b);
      if(clip!=null&&this.mt[clip].reel!=null){
        match=this.mt[clip];
        n.reel=match.reel;n.source=clip;n.m=match.m;n.T=match.T;n.v=match.v;n.mh=1
      }else if(n.mh)for(const q of this.mt)if(Math.abs(q.b-n.b)<.13&&q.m===n.m&&
          (!match||Math.abs(q.b-n.b)<Math.abs(match.b-n.b)))match=q;
      if(match){
        n.md=match.e-n.t;
        n.next=match.next;
      }else{
        // 額外拍點只能延續正在響的音。休止中就用一口沒有定音的氣。
        const current=this.sounding(n.t);
        n.T=current?.T??null;n.next=current?.next??Infinity;
        n.md=current?current.e-n.t:0;n.mh=0
      }
    }
    groupNotes(this,until);
    if(st.song===7)gallop(this,until);
    parts(this);
    if(st.song!==4)seatBand(this,TU.j);
    if(st.song===4)arrange(this.N,this.bm,TU.j);
    else for(const n of this.N)if(n.voice==='bass'){
      n.next=n.boundary;
      n.md=Math.min(n.boundary-n.t,this.bm.T(n.b+1)-n.t,.52)
    }
    // 一筆滑過的四顆綁成一組
    this.SW=[];let c=null;for(const n of this.N)if(n.ty==='sw'){if(n.k===0){c={a:[],t:n.t,dir:n.l===0?1:-1};this.SW.push(c)}if(c){c.a.push(n);n.G=c}}
    this.lanes=st.lanes.map((k,i)=>({i,k,a:this.N.filter(n=>n.l===i),h:0,hold:null}));this.other=this.N.filter(n=>n.l===9);this.oh=0;
    const w={tap:1,hold:2,sw:.6,rub:2,ges:1,co:1.5,fl:1.3,mash:3};this.w=w;this.tot=this.N.reduce((s,n)=>s+w[n.ty],0);this.got=0;this.pos=0;
    this.blend=0;this.slips=0;this.g=st.g0??46;this.combo=0;this.max=0;this.cP=this.cG=this.cM=this.cW=0;this.er=[];this.dead=false;this.ptr=new Map();this.fxv=0;this.dream=0;this.dv=0;this.end=T_(st.end||mel.beats);this.t1=(this.N.length?this.N[0].t:0)+(hard?5:10);this.haz=(st.haz?st.haz(hard,this.N,this.bm):[]).map(h=>({b0:h[0],b1:h[1],l:h[2],t0:T_(h[0]),t1:T_(h[1]),c:0}));this.ev=(st.ev?st.ev(this,T_):[]).map(e=>({t:T_(e[0]),f:e[1]})).sort((a,b)=>a.t-b.t);this.eh=0;this.taps=0;this.caught=0;this.woke={};this.best={};this.swap=null;this.tm=-9;this.t=-9;this.bt=0}
  get score(){return Math.round(1000*this.got/this.tot)}
  get herd(){return cl((this.got/this.tot)**.62*1.03)}
  // 同拍兩鍵允許第二指晚到一點。第一指須在原判定內，不能靠同一鍵連點延長。
  deadline(n){return n.lateUntil??n.t+this.hitWindow}
  get chordWindow(){return this.hitWindow+CHORD}
  secondFinger(n,t){
    if(this.legacyInput||t<=n.t+this.hitWindow-.09||t>n.t+this.hitWindow)return;
    const other=n.ty==='co'?n:(this.N[n.i-1]?.t===n.t?this.N[n.i-1]:this.N[n.i+1]);
    if(other?.t!==n.t||other.s||other!==n&&other.l===n.l)return;
    other.lateUntil=Math.min(t+.09,n.t+this.chordWindow)
  }
  active(lane,t){
    if(lane.hold?.detached||!this.legacyHold&&lane.hold?.ty==='hold')return true;
    for(let i=lane.h;i<lane.a.length;i++){
      const n=lane.a[i];
      if(n.t>t+this.hitWindow)break;
      if(!n.s&&t<=this.deadline(n))return true
    }
    return false
  }
  // 用頭部當下的姿勢和鏡頭投影到 CSS 像素。頭、頭髮和兩頰共用一個觸控區。
  headAt(x,y,t){
    let nearest=Infinity,selected=-1;
    const center={},point={};
    const test=(p,l)=>{
      if(!p?.h.mesh.visible)return;
      const h=p.h,{W,H,top}=p.P;
      toScreen(h.pt(0,0,0,Q),center);
      let w=0,r=0;
      // 正面、側躺和仰頭都要算到下巴。在三個局部軸投影橢球，避免受裝置比例影響。
      for(let axis=0;axis<3;axis++){
        toScreen(h.pt(axis===0?W:0,axis===1?H:0,axis===2?1:0,Q),point);
        w+=(point.x-center.x)**2;r+=(point.y-center.y)**2
      }
      const dx=Math.max(24,Math.sqrt(w)*1.1+5),dy=Math.max(24,Math.sqrt(r)*1.12+5);
      const metric=(cx,cy)=>((x-cx)/dx)**2+((y-cy)/dy)**2;
      let d=metric(center.x,center.y);
      if(top>H){
        toScreen(h.pt(0,top-H,0,Q),point);
        d=Math.min(d,metric(point.x,point.y))
      }
      // 只有待按的臉往外多收約 6 個 CSS 像素。保留另一張臉的中心，不把點錯人算對。
      if(d>.40){
        if(d>1.15**2)return;
        if(this.active(this.lanes[l],t)){
          if(d>(1+Math.min(.15,6/Math.max(dx,dy)))**2)return
        }else{
          if(d>1)return;
          d+=1
        }
      }
      if(d<nearest){nearest=d;selected=l}
    };
    this.lanes.forEach((lane,i)=>test(this.st.P[i],i));
    if(selected<0&&this.st.song===5){
      for(const [i,row] of this.st.grp.entries())for(const p of row)test(p,i)
    }
    return selected
  }
  // 仍可直接點羊、點圈或按以往的床位。鍵盤和滑動沿用原來的分區。
  laneAt(x,y,t){
    if(t==='pad')return padLane(this,x,y,true);
    const pad=t==null?-1:padLane(this,x,y,false,t);
    if(pad>=0)return pad;
    const fallback=this.st.pick(x,y,this);
    if(t==null||this.st.song===5&&!this.mini&&t>this.bm.T(311.5))return fallback;
    const head=this.headAt(x,y,t);
    if(this.lanes[head]?.hold?.detached)return head;
    if(head<0&&this.lanes[fallback]?.hold?.detached)return fallback;
    const m=M2.elements,scale=V.S*V.h*.5;
    let best=Infinity,lane=head<0?fallback:head;
    const test=(o,r,l)=>{
      const px=(1+m[0]*o.x+m[4]*o.y+m[12])*V.w*.5;
      const py=(1-m[1]*o.x-m[5]*o.y-m[13])*V.h*.5;
      const d=(x-px)**2+(y-py)**2;
      const radius=Math.max(22,r*scale);
      if(d<=radius*radius&&d<best){best=d;lane=l}
    };
    for(const L of this.lanes){
      for(let i=L.h;i<L.a.length;i++){
        const n=L.a[i],r=n.t-t;
        if(r>this.hitWindow)break;
        if(n.s||t>this.deadline(n)||!pitched(n))continue;
        const b=this.ball(this.st.P[n.l],{},1);
        test(b,b.r*1.14,n.l);
        // 點下時以剛畫過的位置為準，特別是從中央飛向兩側的號碼羊。
        if(n.shown&&Math.abs(n.shown.t-t)<.10)test(n.shown,n.shown.z,n.l);
        const w=Math.min(1,1-r/this.AP),z=this.sheepSize(n,w);
        test(this.spot(n.l,w,z,{},n),z,n.l);
      }
    }
    // 泡泡邊緣的寬容範圍不可搶走另一張臉的按鍵。
    if(head>=0&&lane!==head&&best>Math.max(10,V.w*.035)**2&&
       this.active(this.lanes[head],t))return head;
    return lane
  }
  sheepSize(n,w){return .058*(this.st.shs||1)*(n.ty==='hold'?1.2:n.fine?.72:1)*(.86+.14*w)}
  // 等同拍的手指都結算後才校正，不在兩次 pointerdown 之間跳動音訊時鐘。
  calibrate(t){
    const target=this.offsetTarget;
    if(target==null||this.ui.man||this.mini||this.watch||this.ptr.size)return;
    if(this.N.some(n=>n.t<=t+this.hitWindow&&Math.max(n.e+this.hitWindow,this.deadline(n))>=t-(!n.s?this.queueGrace:0)))return;
    const delta=target-AU.off;
    AU.off+=cl(delta,-.004,.004);
    if(Math.abs(delta)<=.004){this.offsetTarget=null;this.ui.off?.(AU.off)}
  }
  // ---- 判定 ----
  dn(x){const lo=this.t<this.t1?13:0;this.g=cl(this.g-x*(this.hard&&this.st.mercy||1),lo,100)} // 開場先讓人找到節奏，不會一下就輸
  buzz(ms,l){
    if(this.vibrate===false||this.watch||!navigator.vibrate||AU.mute)return;
    const t=performance.now();
    if(t-this.lastBuzz<100)return;
    this.lastBuzz=t;
    // 網頁僅能控制脈衝長度。低沉的角色稍重，高聲部較輕。
    const who=this.lanes[l]?.k;
    const extra=['fan','lai','fang','ba','bao','yu','gan','hu'].includes(who)?6:
      ['xia','ke','jie','dog','tong','lei','liu'].includes(who)?-2:1;
    try{navigator.vibrate(Math.max(4,ms+extra))}catch{}
  }
  // 分數照常斷連擊。默契只控制本次按鍵的配器，連錯才會迅速退回獨唱。
  buildLevel(ahead){
    const extra=this.blend>0?Math.min(ahead,Math.max(0,3-this.combo)):0;
    return Math.min(150,this.blend+ahead*2+extra*1.5)
  }
  musicLevel(ahead=0,b=this.bt){
    const level=Math.max(this.combo+ahead,this.buildLevel(ahead));
    if(!(this.blend>0))return level;
    // 讓每段有起伏。主題重現先收小，下一輪才釋放全團和狂奏。
    const end=finish[this.st.song];
    const phrase=[0,16,16,16,32,32,8,16,16][this.st.song];
    const phase=(b%phrase)/phrase;
    const cap=b>=end?150:phase<.25?79:phase<.5?99:phase<.75?149:150;
    return Math.min(level,cap)
  }
  keepStreak(){
    this.blend=this.buildLevel(1);
    this.combo++;this.slips=0;choir(this.combo)
  }
  breakStreak(){
    this.combo=0;
    this.blend=Math.max(0,Math.min(150,this.blend)-[12,25,45,70][Math.min(3,this.slips++)]);
    choir(0,this.slips)
  }
  gain(n,q,e){
    n.precise=n.precise!==false&&q==='P';
    this.lastPlayed=songT();
    if(!this.watch&&this.lanes[n.l])this.ui.flash?.(n.l,q);
    const w=this.w[n.ty]*(n.part||1);this.got+=w*(q==='P'?1:.62);if(q==='P')this.cP++;else this.cG++;this.keepStreak();this.max=Math.max(this.max,this.combo);this.g=cl(this.g+(q==='P'?1.7:.8)*(this.hard?.8:1)*(n.part||1),0,100);if(Math.abs(e)<.14&&n.ty!=='sw'&&n.ty!=='rub'&&n.ty!=='ges')this.er.push(e);if(this.er.length>=(this.cal?10:6)&&!this.mini&&!this.ui.man){const s=this.er.splice(0,10).sort((a,b)=>a-b),k=s.length>>1,m=(s[k-1]+s[k])/2;this.offsetTarget=cl(AU.off+m*(this.cal?.35:.7),-.15,.42);this.cal=1}
    if(this.combo%25===0){this.ui.combo(this.combo);sfx('gold',.5)}this.buzz(q==='P'?10:5,n.l)}
  lose(n,l,v){
    // 碎音漏一顆只少一點分，不會吵醒人
    if(n.fine){this.cM++;this.countTiming(n);this.combo=0;this.blend=Math.max(0,this.blend-6);choir(0,1);this.dn(1.3*v);if(this.g<=0)this.fail();return}
    this.cM++;this.countTiming(n);this.breakStreak();this.dn((this.hard?6.2:4.1)*v);const p=this.st.P[l];if(p){if(n.ty==='tap'||n.ty==='hold'||n.ty==='fl')this.launch(n,false);this.woke[l]=(this.woke[l]||0)+1;const o=plate(p.mouth(Q),{});emit({k:'x'+(Math.random()*2|0),x:o.x,y:o.y-.06,vy:-.06,s:.028,life:.8,pop:1})}this.loose(n,l);if(this.g<=0)this.fail()}
  fail(){if(this.dead)return;this.dead=true;this.ui.fail()}
  pan(l){const n=this.lanes.length;return l===9?0:cl((this.st.px?this.st.px[l]:(l-(n-1)/2)/n)*1.1,-.8,.8)}
  sounding(t){
    for(let i=this.mt.length-1;i>=0;i--){
      const n=this.mt[i];if(n.t<=t+.0001)return t<n.e?n:null
    }
    return null
  }
  // 每次漏拍只讓漏掉的那個角色失控。相同角色的下一次動作會收掉上一口。
  quiet(l,hit=true){
    const old=this.strays.get(l);
    if(old){cut(old,.035);this.strays.delete(l)}
    if(hit)this.streak[l]=0
  }
  loose(n,l){
    if(this.dead||this.mini||!this.lanes[l])return;
    if(n.l!==9)n.scene??=takeScene(this);
    const missed=n.strayed??=new Set();
    if(missed.has(l))return;
    missed.add(l);
    this.lastPlayed=-Infinity;
    this.quiet(l,false);
    const streak=this.streak[l]=(this.streak[l]||0)+1;
    const sound=runaway(this.lanes[l].k,this.pan(l),streak,this.roll);
    if(sound){
      this.strays.set(l,sound);
      this.imprint={l,b:n.b,t:this.t,sample:sound.imprint}
    }
    this.unruly++;
    const p=this.st.P[l];
    if(!p)return;
    p.miss();p.murmur(1.1);
    this.word(l,false,1.08,true);
    const b=plate(p.mouth(Q),{});
    for(const dir of [-1,1])emit({k:'puff',x:b.x,y:b.y,s:.018,s1:.070,
      vx:.17*dir,vy:.12+Math.random()*.14,life:.46,r:Math.random()*3,vr:dir*3,a:.8})
  }
  // 合奏漏拍時只讓失手那一側的代表爆鼾。單人指揮由輪到的聲部回應。
  looseGroup(n,side){
    const choices=this.lanes.filter(x=>x.k!=='yao'&&(side==null||this.who(x.i,n.t)===side));
    if(choices.length)this.loose(n,choices[n.i%choices.length].i)
  }
  // 連點依手指按下的當下發聲，休止時只有一口氣。
  respond(l,t,g,dur){
    this.lastPlayed=t;
    this.quiet(l);
    if(this.mini)return snore(this.lanes[l].k,62,{g,pan:this.pan(l),dur});
    const n=this.sounding(t);
    if(!n)return air(l,g*.78,this.pan(l));
    return tune(l,n.T,{g,pan:this.pan(l),dur,gap:Math.min(n.next,n.e)-t})
  }
  rubSound(n,l,dir,t){
    if(t>=n.e||t-(n.scraped??-Infinity)<.048)return;
    n.scraped=t;
    // 每次換向只擦一次。拍點上的咬合重，細搓放輕，避免連續堆出刺耳的尖鳴。
    const beat=this.bm.B(Math.max(n.t,t)),pulse=Math.floor((beat-n.b)*2+.14);
    const strong=n.bite!==pulse;
    n.bite=pulse;
    n.stroke=(n.stroke??0)+1;
    const index=2*((n.stroke>>1)%4)+(dir<0?1:0);
    cut(n.grit,.019);
    n.grit=grind(index,this.pan(l)*.64+dir*.15,strong?.97:.54);
    if(this.mini||![3,5].includes(this.st.song))return;
    // 只有實際搓動才讓隊友代唱當下的一個音。按住不動、搓太快都不重複觸發。
    const q=this.sounding(Math.max(n.t,t+.035));
    if(!q||q.t<n.t-.001||q.t>=n.e||q===n.rubNote)return;
    const stop=Math.min(n.e,q.e,q.next);
    if(stop-Math.max(t,q.t)<.055)return;
    n.rubNote=q;
    const candidates=[0,1,2].filter(k=>!this.lit(t,k));
    if(!candidates.length)return;
    const singer=candidates[Math.round(2*q.b)%candidates.length];
    const note={...q,ty:'tap',l:singer,mh:1,boundary:stop,md:stop-q.t,
      line:{span:stop-q.t,linked:false}};
    n.reply=this.sing(note,.93)
  }
  part(n,l,g,dur){
    this.quiet(l);
    const t=songT(),start=Math.max(n.t,t),when=n.t>t?at(n.t):0,pan=this.pan(l);
    if(this.mini)return snore(this.lanes[l].k,n.m,{g,when,pan,dur});
    // 點拍、滑奏與撥動先唱再記分。長按和指揮先記分，磨牙的代唱不加分。
    const pending=n.s===1&&(n.ty==='tap'||n.ty==='sw'||n.ty==='fl');
    const combo=this.musicLevel(pending?1:0,n.b);
    answerRoom(this,n,combo,l);
    if(n.T==null)return air(l,g*.72,pan,when);
    // 手指按住的長音另行處理，提早放開就收音。
    const hold=n.ty==='hold'||n.thumbEnd,limit=hold?n.e:n.boundary;
    const gap=Math.max(0,(limit??Infinity)-start);
    const vol=g*(n.soloist!=null?1.27:1)*(n.voice?.92:n.leadOnly?.93:n.pair?.70:1);
    const left=hold?gap:Math.min(.66,Math.max(.095,n.md));
    const d=Math.max(.06,Math.min(dur??(n.thumbEnd?gap:.66),left));
    if(shortAttack(n,gap)){
      // 保留這一口的合聲和喉音，尤其是安可開頭的三個短音。
      const single=n.line||n.voice||n.soloist!=null?{...n,turns:null,boundary:n.t+.142,line:{span:.142,linked:false}}:null;
      return tune(l,n.T,{g:vol,when,pan,dur:.142,gap:.142,turn:single,combo})
    }
    return tune(l,n.T,{g:vol,when,pan,dur:d,gap,combo,turn:n.line||n.voice||n.soloist!=null?n:null})
  }
  sing(n,g=1,q='s',dur){
    sung(this,n,Math.max(songT(),n.t));
    return this.part(n,n.l,g*(this.mini?1:SV.p)*(.62+.4*n.v),dur)
  }
  boom(n,q){// 打呼成功的畫面：泡泡破、鼾字、水珠
    this.launch(n,true);    const p=this.st.P[n.l],o=plate(p.nose(Q),{}),P=q==='P',s=P?1:.78;p.puff(.75+.35*n.v);const d=p.bub?p.bub.u.d.value:null,r=p.rm;const c={};if(d){Q.copy(p.bub.u.A.value).addScaledVector(d,r);plate(Q,c)}else Object.assign(c,o);
    const col=P?[1,.86,.42]:LC[n.ty==='hold'?1:0].map(x=>Math.min(1,.55+x*.35));emit({k:'burst',x:c.x,y:c.y,s:.03*s,s1:.085*s,life:.24,c:col,r:Math.random()*3});if(P)emit({k:'ring',x:c.x,y:c.y,s:.03,s1:.12,life:.32,c:[1,.9,.6],a:.8});
    for(let i=0;i<(this.lightFX||n.pair?3:P?9:5);i++){const a=Math.random()*6.28,v=.12+Math.random()*.25;emit({k:P&&i%2?'star':'drop',x:c.x,y:c.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.12,g:.75,s:(P&&i%2?.012:.009)*(1+Math.random()),r:Math.random()*6,vr:(Math.random()-.5)*8,life:.45+Math.random()*.25,c:P&&i%2?[1,.85,.4]:[1,1,1]})}
    this.word(n.l,P,.9+.35*n.v);if(!this.st.march?.(n.b))sfx('pop'+(Math.random()*3|0),.18,1+n.l*.05,this.pan(n.l));if(P)sfx('spark',.16)}
  word(l,P,z=1,big){
    const p=this.st.P[l],k=this.lanes[l].k,o=plate(p.mouth(Q),{}),n=big?'B':(Math.random()*this.st.nw|0),sd=p.side;
    let key=`w_${k}_${n}${P?'g':''}`;
    if(!AT.m[key])key=`w_${k}_0`;
    const as=AT.m[key]?.[4]??3;
    const hot=this.lightFX||this.t-(this.lastWord??-9)<.175;
    this.lastWord=this.t;
    if(!big&&hot&&this.t-(this.lanes[l].printed??-9)<.28)return;
    this.lanes[l].printed=this.t;
    const tight=!big&&(hot||this.lanes[l].a.some(n=>!n.s&&n.t>this.t&&n.t-this.t<.36));
    const s1=(tight?.78:1)*Math.min((big?.10:.060)*z,(big?.235:.165)/as),hw=s1*as;
    const lim=Math.max(0,V.a/V.S-hw-.012),x=cl(o.x+sd*.03,V.X-lim,V.X+lim),vx=sd*(.04+Math.random()*.03);
    emitWord({k:key,wordLane:l,hw,x,y:o.y-(big?.085:.060),
      vx:Math.abs(x+vx*.4-V.X)>lim?0:vx,vy:-.17,dr:1.8,s:s1*(big?.78:.83),s1,
      r:sd*-.12+(Math.random()-.5)*.2,vr:sd*.12,life:big?.95:tight?.30:.62,pop:.8,sway:[9,.03,Math.random()*6]});
  }
  // ---- 手指 ----
  // 實際滑過一格就記下來。手指離開或瀏覽器合併事件時，不丟掉這一拍。
  cross(l,t){
    if(l<0||!this.SW.length)return;
    for(const group of this.SW){
      if(group.t>t+this.hitWindow)break;
      for(const q of group.a)if(!q.s&&q.l===l&&Math.abs(q.t-t)<=this.hitWindow)q.crossed=true;
    }
  }
  // 早點或晚點同一顆羊，留到確定漏拍才記原因。及時補按就完全不扣。
  countTiming(n){
    if(n.timing&&!n.counted){this.feedback[n.timing]++;n.counted=true}
  }
  outside(a,t,filter=pitched,p){
    const n=this.near(a,t,q=>filter(q)&&(!q.s||q.s===2),this.hitWindow+.09);
    if(!n||t>=n.t-this.hitWindow&&t<=this.deadline(n))return false;
    if(!n.timing){
      if(p&&this.recorded&&!this.watch){
        n.attempt=point(p,t);n.scene=takeScene(this)
      }
      n.timing=t<n.t?'early':'late';
      if(n.s===2)this.countTiming(n);
      if(!this.beforeOrAfter(t)&&n.l!==9)this.drift(n.l,t)
    }
    return true
  }
  gestureAt(t){
    return this.other.some(q=>q.ty==='ges'&&!q.s&&Math.abs(q.t-t)<.5)||
      this.SW.some(g=>t>=g.t-.55&&t<=g.a.at(-1).t+this.hitWindow&&g.a.some(q=>!q.s))
  }
  beforeOrAfter(t){
    return !this.mini&&this.N.length&&(t<this.N[0].t-this.hitWindow||
      (t>=this.N.at(-1).t&&this.N.every(q=>q.s===1||q.s===2)))
  }
  down(id,x,y,ts){const t=(this.judgeTime??songT(ts)),l=this.laneAt(x,y,typeof id==='number'?t:null);const p={id,x,y,x0:x,y0:y,pad:typeof id==='number'&&padLane(this,x,y)>=0,l,t0:t,h:[[t,x,y,l]],used:false,rd:0,rx:x,rt:t,rn:0};if(this.dead||!this.run)return;
    // 試按和收尾空拍不參與扣分、自動校準或手勢辨識。教學使用臨時音符。
    const L_=this.lanes[l];
    if(this.beforeOrAfter(t)){
      if(L_)this.outside(L_.a,t,undefined,p);
      return
    }
    const held=L_?.hold;
    if(held?.detached&&held.s===3&&t<=held.e+this.W.g*1.25){
      if(held.lifted!=null){
        if(t>held.lifted+REGRAB){
          // 同一次鬆手只算一次，補按太晚也不再扣一次點錯。
          this.release(L_,held,held.lifted);
          return
        }
        held.lifted=null;
        held.snd=resumeHold(held.original);
        for(const a of held.pending||[])if(a.t>=t)this.notesPlayed.push(a);
        held.pending=null
      }
      this.ptr.set(id,p);
      held.detached=false;held.p=id;p.used=true;
      if(this.hand&&held.ty==='hold')for(const lane of this.lanes){
        const peer=lane.hold;
        if(peer?.detached&&peer.t===held.t&&peer!==held){
          peer.detached=false;peer.p=id;
          if(peer.lifted!=null){
            peer.lifted=null;peer.snd=resumeHold(peer.original);
            for(const a of peer.pending||[])if(a.t>=t)this.notesPlayed.push(a);
            peer.pending=null
          }
        }
      }
      if(held.ty==='rub'){p.rn=held.ln||0;held.tail=null}
      return
    }
    // 同一人兩個密拍重疊時，靠近哪一顆就接哪一顆。近乎等距時先接畫面上較早的一顆。
    const n=L_&&this.target(L_.a,t);
    const ms=this.other.find(n=>n.ty==='mash'&&t>n.t-.16&&t<n.e+.45);
    if(!n&&L_&&!ms&&!this.mini&&!this.legacyHold&&!this.gestureAt(t)){
      if(held?.ty==='hold'&&held.s===3){
        // 換手時第二指可先落下。只換持有人，同一個音源繼續走。
        p.used=true;p.transfer=held;this.ptr.set(id,p);return
      }
      const tail=L_.tail;
      if(tail&&t>=tail.lift&&t<=tail.lift+REGRAB&&t<tail.n.e){
        // 後半段放手時已結算 Good。若又接回，只續唱原來的尾巴，不再計分。
        L_.tail=null;p.used=true;p.coda=tail.n;
        p.coda.snd=resumeHold(tail.original);
        for(const a of p.coda.pending||[])if(a.t>=t)this.notesPlayed.push(a);
        p.coda.pending=null;
        this.ptr.set(id,p);return
      }
    }
    // 同一路誤觸兩下不吃下一顆。真正的密拍、連點、換手與滑奏依原判定。
    if(L_&&t>=L_.hit&&t-L_.hit<=.085&&(!n||n.t-t>this.W.p)&&!ms&&!this.gestureAt(t))return;
    this.ptr.set(id,p);
    this.taps++;
    if(!n&&this.lit(t,l)){this.catch(l,p,t);return}
    // 滑奏預告和爆米花連點的保護時間不能吃掉上一顆普通音符。
    if(!n){
      if(ms&&!ms.s&&t<ms.e-.05){this.mashHit(ms,x,y,t);return}
      this.cross(l,t);
      if(!L_||ms||L_.hold?.ty==='rub')return;
      if(this.gestureAt(t)||this.outside(L_.a,t,undefined,p))return;
      this.wrong(l,p);return
    }
    this.pressNote(n,L_,p,t);
    if(this.hand&&!this.D&&['tap','hold'].includes(n.ty)){
      const other=this.mini
        ? this.lanes.find(a=>a.i!==n.l&&a.a[a.h]?.t===n.t)?.a.find(q=>!q.s&&q.t===n.t)
        : this.N[n.i-1]?.t===n.t?this.N[n.i-1]:this.N[n.i+1];
      if(other&&!other.s&&other.t===n.t&&other.ty===n.ty&&other.l!==n.l){
        // 一指同拍只接相同拍點的雙音。放手時兩個長音共用同一個指標。
        this.pressNote(other,this.lanes[other.l],p,t)
      }
    }
  }
  pressNote(n,L_,p,t){
    const l=n.l,id=p.id;
    this.secondFinger(n,t);
    if(this.recorded&&!this.watch){
      n.attempt=point(p,t);n.scene=null
    }
    learnReach(this,n,p,t);
    L_.hit=t;n.pressedAt=t;
    n.timing=null;
    if(n.ty==='fl'){p.used=true;n.s=3;n.p=id;n.dn=t;const P=this.st.P[l];P.kv-=.6;sfx('tick2',.35);return}
    p.used=true;const e=t-n.t,q=Math.abs(e)<=this.W.p?'P':'G';
    if(n.ty==='tap'){n.s=1;this.sing(n,q==='P'?1:.86);
      if(n.partner!=null){
        // 單人三聲齊奏的第三聲跟右側的羊同起，漏掉這顆就不代唱。
        this.part(n,n.partner,q==='P'?.92:.79);
        this.st.P[n.partner].puff(.58);
      }
      this.gain(n,q,e);this.boom(n,q);if(q==='G')this.hint(n);this.st.onHit&&this.st.onHit(this,n,q)}
    else if(n.ty==='hold'){n.s=3;n.q=q;n.p=id;L_.hold=n;n.part=.5;this.gain(n,q,e);this.er.length&&0;n.snd=this.sing(n,.95,'l',Math.max(.3,n.e-Math.max(t,n.t)+.25));const P=this.st.P[l];P.hold=1;P.hp=0;P.bl=0}
    else if(n.ty==='rub'){this.quiet(l);n.s=3;n.p=id;n.tk=0;n.ok=0;L_.hold=n;P_grit(this.st.rub||this.st.P[l],1)}}
  halfFlip(n,L_){if(this.hard){n.s=2;n.mt=this.t;this.lose(n,L_.i,.9)}else{n.s=1;this.sing(n,.8);this.gain(n,'G',99);this.boom(n,'G')}const o=plate(this.st.P[L_.i].mouth(Q),{});emit({k:'flick',x:o.x,y:o.y-.09,vy:-.03,s:.030,life:.8,pop:1})} // 只點沒撥
  hint(n){
    const p=this.st.P[n.l],o=plate(p.mouth(Q),{});
    emit({k:'goodHit',x:o.x-p.side*.075,y:o.y-.03,vy:-.04,s:.022,life:.42,a:.95})
  }
  target(notes,t){
    let selected=null;
    for(const n of notes){
      if(n.t>t+this.hitWindow)break;
      if(n.s||(!pitched(n)&&n.ty!=='rub')||t>this.deadline(n))continue;
      if(Math.abs(n.t-t)<=this.W.p)return n;
      // 同拍第二指先完成當前和弦，下一顆已進入精準區時才交給下一拍。
      if(selected?.lateUntil!=null)continue;
      if(!selected||Math.abs(n.t-t)+.030<Math.abs(selected.t-t))selected=n
    }
    return selected
  }
  near(a,t,f,distance=this.hitWindow){
    let best=null;
    for(const n of a){
      if(n.t>t+distance)break;
      if(!f(n))continue;
      const d=Math.abs(n.t-t);
      if(d<distance||(!best&&d<=distance)){best=n;distance=d}
    }
    return best
  }
  // 藍牙耳機延遲太大時，每一下都會落在判定外：看「點錯」跟音符差多少，夠一致就直接對上
  drift(l,t){if(this.mini||this.ui.man)return;let b=9;for(const n of this.lanes[l].a){if(n.t>t+.5)break;if((n.ty!=='tap'&&n.ty!=='hold')||n.s===1)continue;const e=t-n.t;if(Math.abs(e)<Math.abs(b))b=e}if(Math.abs(b)>.42)return;const E=this.e2||(this.e2=[]);E.push(b);if(E.length>9)E.shift();if(E.length<5)return;const md=a=>{a=[...a].sort((x,y)=>x-y);return a[a.length>>1]},m=md(E),d=md(E.map(x=>Math.abs(x-m)));if(Math.abs(m)>.10&&d<.055){this.offsetTarget=cl(AU.off+m,-.15,.42);this.e2=[];this.er=[];this.cal=1;this.ui.tip?.('正在<em>自動對拍</em>',1.4)}}
  wrong(l,p){stray(this,p,p.t0,l);this.drift(l,p.t0);this.cW++;this.feedback.wrong++;const P=this.st.P[l];this.breakStreak();this.dn((this.hard?2.4:1.3));sfx('poke',.6,.9+Math.random()*.2,this.pan(l));if(P){P.frown(.48,this.t);const o=plate(P.mouth(Q),{});emit({k:'q',x:o.x+.03,y:o.y+.06,vy:.1,s:.02,life:.6,pop:1})}if(this.g<=0)this.fail()}
  move(id,x,y,ts){const p=this.ptr.get(id);if(!p)return;const t=(this.judgeTime??songT(ts));
    if(!this.legacyHold&&!this.mini&&(p.transfer||p.coda||this.lanes[p.l]?.hold?.ty==='hold'&&this.lanes[p.l].hold.p===id))return;
    const rub=this.lanes.find(a=>a.hold?.ty==='rub'&&a.hold.p===id);
    const l=rub?rub.i:p.pad?this.laneAt(x,y,'pad'):this.laneAt(x,y);p.h.push([t,x,y,l]);if(p.h.length>40)p.h.shift();const dx=x-p.x;p.x=x;p.y=y;if(!this.run||this.dead)return;
    if(l!==p.l&&this.lit(t,l)&&l>=0){this.catch(l,p,t)}p.l=l;this.cross(l,t);
    // 搓：方向反轉算一下
    const d=x-p.rx;if(Math.abs(d)>V.w*.028){const s=Math.sign(d);if(s!==p.rd){p.rd=s;p.rn++;p.rl=t;for(const L_ of this.lanes)if(L_.hold&&L_.hold.ty==='rub'&&L_.hold.p===id){this.lastPlayed=t;this.rubSound(L_.hold,L_.i,s,t);this.st.onRub&&this.st.onRub(this,L_.i,s)}}p.rx=x}
    // 翻頁：在自己那一道，往箭頭方向撥
    for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t>t+this.hitWindow)break;if(n.ty!=='fl'||n.s===1||n.s===2||(n.s===3?n.p!==id:L_.i!==l||Math.abs(t-n.t)>this.hitWindow))continue;let i=p.h.length-1;while(i>0&&t-p.h[i][0]<.12)i--;const a=n.s===3?[0,p.x0,p.y0]:p.h[i],D=DR[n.k],vx=x-a[1],vy=y-a[2],pr=vx*D[0]+vy*D[1],or=Math.abs(vx*D[1])+Math.abs(vy*D[0]);if(pr>V.w*.05&&pr>or*.9){this.flick(n,(n.s===3?Math.min(t,n.dn+.06):t)-n.t-.02);break}}
    // 指揮手勢
    for(const n of this.other)if(n.ty==='ges'&&!n.s&&Math.abs(n.t-t)<this.W.g+.09){let i=p.h.length-1;while(i>0&&t-p.h[i][0]<.13)i--;const a=p.h[i],vx=x-a[1],vy=y-a[2],m=V.w*.085,D=[[0,-1],[0,1],[-1,0],[1,0]][n.k],pr=vx*D[0]+vy*D[1],or=Math.abs(vx*D[1])+Math.abs(vy*D[0]);if(pr>m&&pr>or*1.05&&(p.gt==null||t-p.gt>.12)){p.gt=t;this.gesHit(n,p,t-n.t-.03,t)}}}
  flick(n,e){this.fl2=(this.fl2||0)+1;const q=Math.abs(e)<=this.W.p*1.45?'P':'G',l=n.l;n.s=1;this.sing(n,q==='P'?1:.86);this.gain(n,q,99);this.boom(n,q);const o=plate(this.st.P[l].nose(Q),{}),D=DR[n.k];for(let i=0;i<4;i++)if(this.st.song!==25)emit({k:'leaf',x:o.x,y:o.y-.02,vx:D[0]*(.45+Math.random()*.35)+(Math.random()-.5)*.12,vy:-D[1]*.5+.12+Math.random()*.22,g:.35,dr:1.4,s:.030+Math.random()*.012,r:Math.random()*6,vr:D[0]*-6+(Math.random()-.5)*4,life:.75+Math.random()*.35});sfx('paper',.8,1.15+Math.random()*.2,this.pan(l));this.st.P[l].rT=D[0]*-.13;setTimeout(()=>{this.st.P[l].rT=0},240);this.st.onFlick&&this.st.onFlick(this,n,D);this.st.onHit&&this.st.onHit(this,n,q)}
  need(n){return n.need??=Math.max(4,Math.round((n.e-n.t)*(this.hard?5.2:3.6)*(this.D?1.7:1)))}
  drawMash(n,t){const st=this.st,r=n.t-t,C=st.co||[0,.05],p=Math.min(1,(n.c0||0)/this.need(n));if(r>0){const w=Math.min(1,1-r/this.AP);if(w<=0)return;const y=mix(this.top+.10,C[1]+.06,w),z=.112*(.82+.18*w),al=sm(0,.06,w),sw=Math.sin(t*2)*.08*sm(0,.2,r),x=C[0]; // 一大包從上面飄下來
      im({k:'dot',x,y,s:z*2.5,a:al*.5,c:[.03,.02,.08]});im({k:'pa1',x:x+Math.sin(sw)*z,y:y+z*1.28,s:z*1.2,r:-sw,a:al*sm(-.02,.12,r)});im({k:'boom',x,y,s:z*1.30*(1+.05*Math.sin(t*20)),r:t*.7,a:al,c:[1,.42,.16]});im({k:'sh2',x,y,s:z*.94,r:sw,a:al,c:[1,.80,.58]});return}
    if(!n.go){n.go=1;st.onBlast&&st.onBlast(this,n)}const u=cl((t-n.t)/(n.e-n.t)),x=C[0],y=C[1]+.05,j=n.j||0,s=.150+.006*Math.sin(t*38)+j*.026,f=sm(n.e+.06,n.e-.05,t);n.j=j*.84;
    im({k:'boom',x,y,s:s*1.5,r:-t*1.1,a:.62*f,c:[1,.30,.10]});im({k:'boom',x,y,s:s*1.10,r:t*1.7,a:.95*f,c:[1,.78,.22]});im({k:p>=1?'full':'mash',x,y,s:.060*(1+j*.20),r:Math.sin(t*31)*.04,a:f});
    for(let i=0;i<16;i++){const a=Math.PI/2-(i+.5)/16*6.283,on=(i+.5)/16<=p+.001;im({k:'corn',x:x+Math.cos(a)*.262,y:y+Math.sin(a)*.262,s:on?.030+.004*Math.sin(t*20+i):.019,r:i*1.3+(on?Math.sin(t*9+i)*.3:0),a:(on?1:.55)*f,c:on?[1,1,1]:[.34,.26,.36]})}}
  mashHit(n,x,y,t){n.c0=(n.c0||0)+1;n.j=1;this.need(n);this.st.onMash&&this.st.onMash(this,n,x,y);this.buzz(7)}
  gesHit(n,p,e){n.s=1;this.gh=1;this.gain(n,Math.abs(e)<.1?'P':'G',0);this.st.onGes&&this.st.onGes(this,n)}
  up(id,ts,paused=false){
    const p=this.ptr.get(id);this.ptr.delete(id);
    if(!p||!this.run)return;
    if(p.coda){this.silenceHold(p.coda,this.judgeTime??songT(ts));return}
    if(paused){
      for(const lane of this.lanes){
        const n=lane.hold;
        if(n?.p===id){n.detached=true;n.p=null}
      }
      return
    }
    const t=(this.judgeTime??songT(ts));for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t>t+.3)break;if(n.ty==='fl'&&n.s===3&&n.p===id)this.halfFlip(n,L_)}for(const L_ of this.lanes){const n=L_.hold;if(!n||n.p!==id)continue;
      if(n.ty==='hold'){
        const next=[...this.ptr.values()].find(q=>q.transfer===n);
        if(next){
          n.p=next.id;next.transfer=null;
          if(this.hand)for(const lane of this.lanes)if(lane.hold?.p===id&&lane.hold.t===n.t)lane.hold.p=next.id;
          continue
        }
        // 只有本來會斷掉的長音才等補按。正常放開保持原判定，聲音一律立即收掉。
        if(!this.legacyInput&&!this.mini&&t<n.e-this.W.g*1.25&&t<=n.t+(n.e-n.t)*.55){
          n.p=null;n.detached=true;n.lifted=t;
          n.original??=n.snd;
          this.silenceHold(n,t,true)
        }else this.release(L_,n,t)
      }
      // 放開和最後一次計分可能落在同一幀，保留已完成的搓動。
      if(n.ty==='rub'){
        cut(n.grit,.03);cut(n.reply,.034);
        if(t>=n.e-this.W.g)n.tail=p
      }}}
  silenceHold(n,t,recover=false){
    // 若剛好在轉音前鬆手，讓尾音在下一個取樣之前結束。
    let fade=recover?.06:.04;
    if(n.turns&&this.notesPlayed)this.notesPlayed=this.notesPlayed.filter(a=>{
      if(a.owner!==n||a.t<t)return true;
      if(recover)(n.pending??=[]).push(a);
      fade=Math.min(fade,a.t-t);
      return false
    });
    cut(n.snd,fade)
  }
  release(L_,n,t){n.releaseAt=t;const e=t-n.e,P=this.st.P[L_.i],w=this.W.g*1.25,len=n.e-n.t;L_.hold=null;P.hold=0;
    const late=!this.legacyHold&&!this.mini&&e<0&&n.lifted==null&&(e>=-w||t>n.t+len*.55);
    if(late)L_.tail={lift:t,n,original:n.original??n.snd};
    if(n.lifted==null)this.silenceHold(n,t,late);
    n.pending=n.original=n.lifted=null;
    if(Math.abs(e)<=w||(e>0&&n.auto)){n.s=1;const q=Math.abs(e)<=this.W.p*1.5?'P':'G';this.gain(n,q,99);this.burst(L_.i,n,q)}
    else if(t>n.t+len*.55){n.s=1;this.gain(n,'G',99);P.puff(.8);this.word(L_.i,false,1)}
    else{n.s=2;this.lose(n,L_.i,.8)}}
  burst(l,n,q){
    if(n.cadence&&!n.auto&&!this.mini&&!this.dead&&this.run&&!this.seeking){
      this.sing(n.cadence,q==='P'?1:.88);
      if(n.reel!=null)bucketRelease(this,n)
    }
    this.launch(n,true);
    const p=this.st.P[l],o=this.ball(p,{},1);
    p.murmur(.86);
    this.word(l,q==='P',.92);
    if(!this.watch)emit({k:'ring',x:o.x,y:o.y,s:o.r,s1:o.r*1.6,life:.21,c:[1,.82,.42]});
  }
  lit(t,l){for(const h of this.haz)if(t>h.t0+.05&&t<h.t1-.05&&(h.l===9||h.l===l))return h;return null}
  catch(l,p,time){const t=this.t;if(t-this.tm<1.4)return;if(p)stray(this,p,time,l,true);this.tm=t;this.caught++;this.breakStreak();this.dn((this.hard?15:11));this.st.onCaught&&this.st.onCaught(this,l);if(this.g<=0)this.fail()}
  // ---- 每一格 ----
  update(dt){const t=this.t=songT(),bt=this.bt=this.bm.B(t),st=this.st;
    const first=this.firstBeat??this.N[0]?.b??0,relative=bt-first;
    if(this.countIn>0&&relative>=-this.countIn){
      const i=Math.ceil(-relative);this.countIn=Math.max(0,i-1);
      if(i>0&&relative+i<.7)emit({k:'cnt'+(i-1),x:0,y:mix(V.B,V.gy,.5)-.04,s:.10,s1:.15,life:Math.min(.42,(this.bm.T(first)-this.bm.T(first-1))*.93),pop:1})
    }
    while(this.eh<this.ev.length&&this.ev[this.eh].t<=t)this.ev[this.eh++].f(this);
    for(const o of L.glow.value)o.w=0;
    for(const q of st.qs||[])q.clear&&q.clear();!this.watch&&this.drawUnder&&this.drawUnder(t,dt);
    if(!this.dead)drawMelody(this,t,dt);
    {const d=this.bm.T(bt+1)-this.bm.T(bt);this.hk=d>.64?2:d<.33?.5:1}
    for(const L_ of this.lanes){const P=st.P[L_.i],Lm=[];let inh=0,bl=0,ap=0;
      for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP+.05)break;
        if(n.s===1||n.s===2){if(j===L_.h)L_.h++;continue}
        // 允許瀏覽器稍晚交付補按，但以手指實際落下時間檢查這 100 ms。
        if(n.lifted!=null&&t>n.lifted+REGRAB+this.queueGrace){this.release(L_,n,n.lifted);continue}
        if(n.ty==='fl'&&n.s===3&&t>n.dn+.34&&!this.dead){this.halfFlip(n,L_);continue}
        if(!n.s&&n.ty!=='sw'&&!this.dead&&t>this.deadline(n)){
          if(t>this.deadline(n)+this.queueGrace){n.s=2;n.mt=t;this.lose(n,L_.i,n.ty==='tap'?1:1.2);P.bl=0}
          continue
        }
        if(this.blind(n)&&!n.s)continue;
        if(n.ty==='sw'){if(!n.s&&t>=n.t-.02)this.swipe(n,t,P);const u=(t-(n.t-this.AP))/(this.AP-INF);if(!n.s&&u>0&&u<1.03&&Lm.length<7)Lm.push({s:u,a:.75*sm(0,.12,u),c:2});if(!n.s&&n.t-t<INF){inh=Math.max(inh,sm(INF,0,n.t-t));bl=Math.max(bl,cl((1-(n.t-t)/INF))**.8)}continue}
        const u=(t-(n.t-this.AP))/(this.AP-INF),C=n.ty==='hold'?1:n.ty==='rub'?3:0;
        if(n.ty==='tap'||n.ty==='fl'){if(u>0&&u<1.03&&Lm.length<7)Lm.push({s:u,a:(.8+.3*n.v)*sm(0,.1,u)*(1-sm(.97,1.04,u)),c:C});const r=n.t-t;if(!n.s&&r<INF){const z=cl(1-r/INF);inh=Math.max(inh,z);bl=Math.max(bl,r>0?z**.75:1+Math.min(.22,-r*1.4));L_.nx=n}}
        else{const len=(n.e-n.t)/(this.AP-INF),hd=n.s===3?1:Math.min(1,u),tl=Math.max(0,u-len);if(u>0&&hd>tl+.004&&Lm.length<7)Lm.push({s:(hd+tl)/2,l:hd-tl,a:(C===3?.62+.25*Math.sin(t*40):.92)*sm(0,.1,u),c:C});const r=n.t-t;if(!n.s&&r<INF){const z=cl(1-r/INF);inh=Math.max(inh,z);if(C===1)bl=Math.max(bl,r>0?z**.75:1.1)}
          if(n.s===3&&n.ty==='hold'){const p=cl((t-n.t)/(n.e-n.t));P.hp=p;if(!this.watch)this.holdFx(L_,n,p,t);if(t>n.e+this.W.g*1.25){
            L_.hold=null;cut(n.snd);P.hold=0;
            if(n.detached){n.s=2;this.lose(n,L_.i,.8)}
            else{n.auto=1;n.s=1;this.gain(n,'G',99);this.burst(L_.i,n,'G')}
          }else if(this.dead)P.hold=0}
          if(n.s===3&&n.ty==='rub')this.rubFx(L_,n,t,P);if(!n.s&&n.ty==='rub'&&r<INF)P_grit(st.rub||P,cl(1-r/INF)*.7)}}
      for(const x of Lm)if(x.s>ap)ap=x.s+(x.l||0)/2;P.inh=inh;P.bl=P.hold?0:mix(P.bl,bl,bl>P.bl?1:.5);if(bl===0&&!P.hold)P.bl=0;
      if(P.bub){const c=L_.nx;P.bub.u.tint.value.set(...(c?.voice?[.36,1,.87]:c&&c.ty==='hold'?LC[1]:LC[0]));P.bub.u.li.value=.55+.75*this.st.bli}
      // 泡泡大小的目標圈：碰到圈就是剛好
      const n=L_.a.find(n=>!n.s&&!this.blind(n)&&(n.ty==='tap'||n.ty==='hold'||n.ty==='fl')&&n.t-t<this.AP*.92&&t<=this.deadline(n));if(!this.watch&&n&&P.bub){P.nose(Q);const d=P.dir.clone().applyMatrix3(P.h.u.Nm.value).normalize();Q.addScaledVector(d,P.rm+.015*P.h.s);const o=plate(Q,{}),ru=P.rm/st.ppu,r=n.t-t,a=.30*sm(this.AP*.92,this.AP*.7,r)+.70*sm(INF+.14,INF*.6,r);im({k:'dash',x:o.x,y:o.y,s:ru*1.14,r:t*1.2,a:a*.95,c:n.voice?[.36,1,.87]:n.ty==='hold'?[1,.72,.3]:n.ty==='fl'?[.80,.72,1]:[1,1,1]});if(n.ty==='fl'&&r<.95){const D=DR[n.k],k=sm(.95,.6,r),z=((t*2.2)%1);im({k:'arrow',x:o.x+D[0]*(.030+.055*z),y:o.y-D[1]*(.030+.055*z),s:.034,r:[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],a:k*(1-z*.55),c:[.86,.78,1]})}}
      if(!this.watch)this.flock(L_,t,P)}
    this.others(t,dt);if(!this.dead&&!this.watch)this.cues(t);
    // 夢境深度
    const d=cl((this.g-54)/30);this.dv+=(d-this.dv)*(1-Math.exp(-dt*(d>this.dv?.9:2.2)));this.dream=this.dv;
    // 短殘響只保留角色所在的房間，空拍不拖長。
    if(AU.hs)AU.hs.gain.value=.01+.025*this.dream;
    this.kick=(this.kick||0)*Math.exp(-dt*9);if(this.swap)this.swap(t,dt);
    if(!this.dead)this.calibrate(t);
    if(!this.dead&&t>this.end+(this.firstBeat!=null ? .15 : 1.2)&&!this.fin){this.fin=true;this.ui.done()}}
  // 小羊撐著手帕降落傘從畫面上方飄下來，落到鼻涕泡泡上的那一刻就是正拍
  get top(){return V.B+1/(V.s||1)+.07}
  blind(n){return this.hard&&!this.D&&isN(n)}
  spot(l,w,z,o={},n){const st=this.st,b=this.ball(st.P[l],Q3,1),x0=st.tx?st.tx[l]:b.x;if(n&&isN(n)&&n.s!==3){const C=st.nc,k=this.hard&&!this.D?0:sm(.80,1,w),y=mix(C[1],C[2],sm(.0,1,w));o.x=mix(C[0],b.x,k);o.y=mix(y,b.y+b.r*.92+z*.52,k);return o}o.x=mix(x0,b.x,w);o.y=mix(this.top,b.y+b.r*.92+z*.52,w);return o}
  flock(L_,t,P){const st=this.st,i=L_.i,A=[];for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP+.05)break;if(n.s&&!(n.s===3&&(n.ty==='hold'||n.ty==='fl')))continue;if(n.ty==='rub'&&st.rub)continue;if(!n.s&&n.ty!=='sw'&&t>this.deadline(n))continue;A.push(n)}
    const o={},e={},sp=(this.top-.1)/this.AP;for(let j=A.length-1;j>=0;j--){const n=A[j],r=n.t-t,w=Math.min(1,1-r/this.AP);if(w<=0)continue;const c=n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?4:0,z=this.sheepSize(n,w),al=sm(0,.05,w)*(1-(this.hide||0)*(this.hard?.76:.52)*sm(.17,.52,r));this.spot(i,w,z,o,n);
      if(!n.s&&pitched(n)){
        Object.assign(n.shown??={},o,{t,z});
        if(this.ptr.size&&r<.42&&!this.blind(n))for(const p of this.ptr.values()){
          if(p.pad||typeof p.id!=='number')continue;
          const px=pxUnit(),x=V.w*.5+(o.x-V.X)*px,y=V.h*.5-(o.y-V.Y)*px;
          if(Math.abs(x-p.x)>42||Math.abs(y-p.y)>55)continue;
          const above=V.Y+(V.h*.5-p.y+(this.guides?108:78))/px;
          im({k:'ring',x:o.x,y:above,s:.034,a:.86,c:ST[c]});
          im({k:'quaver',x:o.x,y:above,s:.026,c:ST[c]});
          break
        }
      }
      // 長音沿用金色尾巴，蝴蝶結抵達時放手
      if(c===1){const we=1-(n.e-t)/this.AP;this.spot(i,Math.max(0,we),z,e,n);const y0=n.s===3?o.y-.01:o.y+z*2.1,dx=e.x-o.x,dy=e.y-y0,l=Math.hypot(dx,dy);if(dy>.004){const q=Math.atan2(dy,dx),mx=(e.x+o.x)/2,my=(e.y+y0)/2;im({k:'white',x:mx,y:my,s:.0115,sx:l/2/.0115,r:q,a:al*.95,c:[.14,.08,.19]});im({k:'white',x:mx,y:my,s:.0070,sx:l/2/.0070,r:q,a:al,c:[1,.74,.30]});im({k:'white',x:mx-.0022,y:my,s:.0018,sx:l/2/.0018,r:q,a:al*.8,c:[1,.95,.7]})}if(we>0&&we<1)im({k:'bow',x:e.x,y:e.y,s:.021,a:al})}
      if(n.s===3&&c===1)continue;const nx=A[j+1],full=!nx||(nx.t-n.t)*sp>.22,sw=Math.sin(t*2.3+n.i*1.9)*.15*sm(0,.16,r),op=sm(-.02,.13,r),x=o.x,y=o.y;
      im({k:'dot',x,y:y+(full?z*.7:0),s:z*(full?2.7:1.9),a:al*(.46+.42*this.dream),c:[.03,.02,.08]});
      if(full&&op>.02)im({k:c===4?'pa6':'pa'+c,x:x+Math.sin(sw)*z*.9,y:y+z*(.25+1.05*(.45+.55*op)),s:z*1.08*(.45+.55*op),sx:1+.35*(1-op),r:-sw*.8,a:al*op});
      if(n.turns&&c===0&&!isN(n)){
        im({k:'dot',x:x+z*.70,y:y+z*.40,s:z*.49,a:al*.83,c:[.09,.05,.14]});
        im({k:'quaver',x:x+z*.70,y:y+z*.40,s:z*.40,a:al,c:[1,.86,.37]})
      }
      if(n.golden){
        im({k:'dash',x,y,s:z*1.14,r:-t*.88,c:[1,.79,.20],a:al*.91});
        for(const u of [-1,1])im({k:'star',x:x+u*z*.96,y:y+u*z*.53,s:z*.30,a:al,c:[1,.9,.48]})
      }
      im({k:'sh2',x,y,s:z,r:sw*.7+(r<=0?Math.sin(t*26)*.06:0),a:al,c:n.golden?[1.24,.94,.43]:n.voice?[.42,1,.86]:ST[c]});
      if(n.voice&&!n.fine){
        const bx=x+z*.67,by=y+z*.55;
        im({k:'dot',x:bx,y:by,s:z*.65,a:al,c:[.04,.10,.19]});
        for(const q of [-1,1])im({k:'quaver',x:bx+z*.145*q,y:by+q*z*.05,s:z*.40,a:al,c:[.36,1,.87]})
      }
      if(isN(n))im({k:'no'+n.l,x,y:y-z*.10,s:z*.72,r:sw*.5,a:al});if(c===4)im({k:'page',x,y:y-z*.05,s:z*.62,r:sw*.7+[0,Math.PI,Math.PI/2,-Math.PI/2][n.k],a:al})}}
  ball(P,o,k){P.nose(Q);const d=P.dir.clone().applyMatrix3(P.h.u.Nm.value).normalize(),r=P.rm*k;Q.addScaledVector(d,r+.008*P.h.s);plate(Q,o);o.r=r/this.st.ppu;return o}
  // 被彈飛去數羊／摔下來
  launch(n,ok){if(this.watch)return;const P=this.st.P[n.l];if(!P)return;const b=this.ball(P,{},ok?1:.6),c=ST[n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?4:0],x=b.x,y=b.y+b.r+.02;{const c_=n.ty==='hold'?1:n.ty==='sw'?2:n.ty==='rub'?3:n.ty==='fl'?6:0,s_=Math.random()<.5?-1:1;if(ok&&n.ty!=='hold')emit({k:'pa'+c_,x,y:y+.05,vx:s_*(.28+Math.random()*.1),vy:-.02,s:.040,s1:.026,r:s_*-.3,vr:s_*-2.2,life:.42,a:.85})}if(ok){if(Math.random()<.13)sfx('baa'+(Math.random()*4|0),.11,1.15+Math.random()*.35,this.pan(n.l));const V_=V,u=(34/V_.w*2-1)*V_.a/V_.S+V_.X,v=(1-34/V_.h*2)/V_.S+V_.Y;emit({k:'sh3',x,y,tx:u,ty:v,arc:.08,s:.046,s1:.022,a:.85,vr:(x<0?1:-1)*1.2,life:.50,fo:.16,c})}else emit({k:'sh4',x,y,vx:(Math.random()-.5)*.3,vy:.22,g:1.1,s:.048,vr:(Math.random()-.5)*7,life:.85,c})}
  // 看得懂的提示：滑的箭頭、搓的左右箭頭、雙押連線
  route(t){
    // 同拍、合擊、手勢和叫號都有各自的提示，不在另一人的螢幕上指路。
    if(!this.guides||this.mini||this.hide>.15||this.st.us||this.dead)return;
    const a=this.N;
    let i=this.routeIndex??0;
    while(i<a.length&&(a[i].s||t>this.deadline(a[i])))i++;
    this.routeIndex=i;
    const n=a[i],next=a[i+1];
    const simple=q=>q?.ty==='tap'&&!q.s&&!q.pair&&!isN(q)&&q.partner==null;
    if(!simple(n)||!simple(next)||n.t-t>.66||next.t-t>this.AP*.94||
       next.t-n.t>.65||this.D&&n.sd!==next.sd||this.lit(n.t,n.l)||this.lit(next.t,next.l))return;
    const p=this.ball(this.st.P[n.l],{},1),px=pxUnit();
    const alpha=.94*sm(.66,.39,n.t-t);
    const y=q=>Math.max(q.y+q.r+.112,q.y+73/px);
    if(next.l===n.l){
      let count=2;
      for(let j=i+2;j<a.length&&count<8;j++){
        const h=a[j];
        if(!simple(h)||h.l!==n.l||h.t-a[j-1].t>.65||this.D&&h.sd!==n.sd)break;
        count++
      }
      const dir=p.x>0?-1:1;
      im({k:'repeat'+count,x:p.x+dir*23/px,y:y(p)+.029,s:11.5/px,a:alpha});
    }else{
      if(next.t-n.t>.46||n.t-t>.42)return;
      const q=this.ball(this.st.P[next.l],{},1),d=q.x-p.x;
      const span=Math.min(128/px,Math.abs(d)-.094);
      if(span<35/px)return;
      // 用旋轉保留正面。負寬度會讓 WebGL 把往左的提示當成背面剔除。
      im({k:'route',x:p.x+d*.5,y:Math.max(y(p),y(q)),s:7.8/px,
          r:d<0?Math.PI:0,sx:span*px/(7.8*2*256/48),a:alpha*.87})
    }
  }
  cues(t){const st=this.st,a={},b={};
    this.route(t);
    // 每次只畫一組方向，過了最後一格才提示反向。
    const g=this.SW.find(group=>group.t-t<=1.1&&group.a.at(-1).t>=t-.018&&group.a.some(q=>!q.s));
    if(g){const r=g.t-t;const A=st.P[g.a[0].l],B=st.P[g.a[3].l];plate(A.nose(Q),a);plate(B.nose(Q),b);const k=sm(1.1,.76,r),d=g.dir,y=(a.y+b.y)/2-.108;for(let i=0;i<7;i++){const u=((t*1.5+i/7)%1+1)%1,x=mix(a.x-d*.05,b.x+d*.05,u);im({k:'arrow',x,y,s:.030,r:d>0?-Math.PI/2:Math.PI/2,a:k*.8*Math.sin(u*Math.PI),c:[1,.62,.86]})}im({k:this.D?'relay':'slide',x:0,y:y-.089,s:.040*(1+.05*Math.sin(t*16)),r:-d*.05,a:k})}
    for(const L_ of this.lanes)for(const n of L_.a){if(n.ty!=='rub'||n.s===1||n.s===2)continue;const r=n.t-t;if(r>1.1)break;const P=st.rub||st.P[L_.i],o=plate(P.mouth(Q),a),k=n.s===3?1:sm(1.1,.7,r),w=Math.sin(t*13)*.022;im({k:'rub',x:o.x,y:o.y-.115,s:.034*(1+.04*Math.sin(t*20)),a:k});for(const q of[-1,1])im({k:'arrow',x:o.x+q*(.085+w*q),y:o.y-.005,s:.026,r:q>0?-Math.PI/2:Math.PI/2,a:k,c:[.8,1,.6]})}
    // 同時點：兩隻羊牽一條線一起下來
    const up=[];for(const L_ of this.lanes)for(let j=L_.h;j<L_.a.length;j++){const n=L_.a[j];if(n.t-t>this.AP)break;if(!n.s&&(n.ty==='tap'||n.ty==='hold')&&n.t>t-.05)up.push(n)}
    for(let i=0;i<up.length;i++)for(let j=i+1;j<up.length;j++)if(Math.abs(up[i].t-up[j].t)<.02){const w=Math.min(1,1-(up[i].t-t)/this.AP);this.spot(up[i].l,w,.05,a);this.spot(up[j].l,w,.05,b);const dx=b.x-a.x,dy=b.y-a.y,l=Math.max(.01,Math.hypot(dx,dy)-.075),k=sm(0,.08,w),r=Math.atan2(dy,dx);im({k:'white',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:.0080,sx:l/2/.0080,r,a:k*.75,c:[.12,.05,.2]});im({k:'white',x:(a.x+b.x)/2,y:(a.y+b.y)/2,s:.0042,sx:l/2/.0042,r,a:k,c:[1,.92,.6]})}}
  holdFx(lane,n,progress,t){
    // 和落點共用同一個圓心。進度只畫在外緣，留空中央的鼻尖。
    const p=this.st.P[lane.i],o=this.ball(p,{},1),r=o.r*1.14;
    const release=n.e-t<=this.W.g*1.25;
    im({k:'ring',x:o.x,y:o.y,s:r,a:.78,c:release?[1,1,.88]:[1,.72,.28]});
    const a=Math.PI/2-progress*2*Math.PI;
    im({k:'star',x:o.x+Math.cos(a)*r*.875,y:o.y+Math.sin(a)*r*.875,s:.016,c:[1,.93,.57]});
    const finger=this.ptr.get(n.p);
    if(finger&&!finger.pad&&typeof n.p==='number'){
      // 放開的提示移到拇指上方，鎖定原本鼻尖。相鄰的下一顆也有高處預告。
      const z=pxUnit(),above=Math.max(o.y+r+.06,V.Y+(V.h*.5-finger.y+64)/z);
      const y=Math.min(above,V.Y+1/V.S-.18);
      im({k:release?'let':'star',x:o.x,y,s:release?.034:.023,c:[1,.94,.62]});
    }else if(release)im({k:'let',x:o.x,y:o.y-r-.051,s:.030});
  }
  rubFx(L_,n,t,P){P=this.st.rub||P;const p=n.detached?null:n.tail||this.ptr.get(n.p)||[...this.ptr.values()].find(q=>q.l===L_.i);if(p)n.p=p.id;const st=this.hard?.5:1,b=this.bm.B(t),ticks=Math.max(1,Math.floor(n.d/st));P_grit(P,p&&p.rl&&t-p.rl<.35?1:.45);while(n.b+(n.tk+1)*st<=b+.001&&n.tk<ticks){n.tk++;const ok=p&&p.rn>(p.ln||0);if(p)p.ln=p.rn;const w=this.w.rub/ticks;if(ok){this.lastPlayed=t;n.ok++;this.got+=w;this.g=cl(this.g+.6,0,100);this.word(L_.i,true,.7)}else{this.dn(1.1)}}
    if(t>n.e){n.s=1;n.tail=null;L_.hold=null;const r=n.ok/ticks;P_grit(P,0);if(r>.6){this.cP++;this.keepStreak();this.max=Math.max(this.max,this.combo);sfx('gold',.4)}else if(r>.25){this.cG++;this.keepStreak()}else{n.s=2;this.lose(n,L_.i,.7)}}}
  swipe(n,t,P){const w=this.hitWindow;if(n.crossed){n.s=1;this.sing(n,1);this.gain(n,'P',99);this.boom({...n,v:.6},'P');P.rT=n.G.dir*-.16;setTimeout(()=>P.rT=0,260);n.G.ok=(n.G.ok||0)+1;this.st.onSw&&this.st.onSw(this,n)}else if(t>n.t+w){n.s=2;this.loose(n,n.l);n.G.bad=(n.G.bad||0)+1;this.breakStreak();this.cM++;this.dn(1.6);if(this.g<=0)this.fail()}}
  others(t,dt){for(const n of this.other){if(n.s||n.t-t>this.AP+1.4)continue;if(n.e<t-3){n.s=2;continue}
      if(n.ty==='ges'){if(t>n.t+this.W.g+.1){n.s=2;this.looseGroup(n);if((this.gn=(this.gn||0)+1)<=4&&!this.gh)continue;this.breakStreak();this.cM++;this.dn(2.4);if(this.g<=0)this.fail()}}
      else if(n.ty==='mash'){if(!this.watch)this.drawMash(n,t);if(t>n.e+.10){const r=(n.c0||0)/this.need(n);if(r>=.5){n.s=1;n.part=Math.min(1,r);this.gain(n,r>=1?'P':'G',99)}else{n.s=2;this.breakStreak();this.cM++;this.dn(5);this.looseGroup(n);if(this.g<=0)this.fail()}this.st.onMashEnd&&this.st.onMashEnd(this,n,r)}}
    }
    !this.watch&&this.st.drawOther&&this.st.drawOther(this,t,dt)}
  get stx(){return this.st}
}
const DR=[[0,-1],[0,1],[-1,0],[1,0]]; // 上 下 左 右（畫面座標）
const pitched=n=>n.ty==='tap'||n.ty==='hold'||n.ty==='fl';
const isN=n=>n.g===1&&(n.ty==='tap'||n.ty==='hold'); // 叫號
const ST=[[1,1,1],[1,.80,.36],[1,.70,.86],[.74,1,.66],[.84,.78,1.15]]; // 小羊顏色：點 長按 滑 搓
const P_grit=(P,v)=>{if(P)P.gT=v};
