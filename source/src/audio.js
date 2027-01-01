import {LAST,TOUR} from './tour.js';
import {encounter,repeat} from './exchanges.js';
import {props,visitors} from './effects.js';
import {cue,accent,words,noises,captions} from './room.js';
import {arc} from './expression.js';
// 標題卡的前奏、節拍、玩家定音與失控鼾聲分開。演奏時只讓節拍常駐。
import {pull,pullJ} from './net.js';
import {responseBank,shade,inflection} from './answers.js';
import {band} from './ensemble.js';
import {timing,lead,clearTimbres} from './phrases.js';
import {marchBuffer} from './march.js';
import {phrasing} from './timbre.mjs';
export const AU={ctx:null,ok:false,focus:true,off:0,vol:{mus:1,sn:1,vo:1,scene:1},b:{},J:{},V:null};
// 外放時移走難以重現的次低頻，稍提低鼾的泛音與說話的子音。切換不重開音訊。
const filters=[];
export function speakerMix(on){
  AU.speaker=!!on;
  for(const [node,gain] of filters)
    node.gain.setTargetAtTime(on?gain:0,AU.ctx.currentTime,.024)
}
function equalizer(c,dest,spec){
  for(const [type,hz,q,db] of spec){
    const node=c.createBiquadFilter();
    node.type=type;node.frequency.value=hz;node.Q.value=q;
    node.gain.value=AU.speaker?db:0;
    node.connect(dest);filters.push([node,db]);dest=node
  }
  return dest
}
const base='a/';let el;
export function boot(){if(AU.ctx)return AU.ctx;const C=window.AudioContext||window.webkitAudioContext,c=AU.ctx=new C({latencyHint:'interactive'});
  const g=(v,to)=>{const n=c.createGain();n.gain.value=v;n.connect(to);return n};const lim=c.createDynamicsCompressor();lim.threshold.value=-7;lim.knee.value=5;lim.ratio.value=9;lim.attack.value=.003;lim.release.value=.16;// 強拍多人同時進來，壓縮器反應前幾毫秒會有突峰。僅收掉最外側峰值。
  // 先將 [-2,2] 對應到波形整形器的 [-1,1]，一般音量保持線性、無延遲。
  const guard=c.createWaveShaper(),table=new Float32Array(4097);
  for(let i=0;i<table.length;i++){
    const x=(i-2048)/1024,u=Math.abs(x);
    table[i]=u<.82?x:Math.sign(x)*(.82+.138*Math.tanh((u-.82)/.138))
  }
  guard.curve=table;guard.connect(c.destination);
  AU.master=g(.94,g(.5,guard));lim.connect(AU.master);AU.lim=lim;
  const sn=equalizer(c,lim,[['lowshelf',116,.7,-4],['peaking',328,1,2.4],['peaking',1950,.82,-1.6]]);
  const vo=equalizer(c,lim,[['peaking',2160,.85,2.2]]);
  AU.mus=g(.9,lim);AU.sn=g(1,sn);AU.loose=g(1,sn);AU.ch=g(CH,lim);AU.sfx=g(.95,lim);AU.vo=g(1.25,vo);AU.amb=g(1,lim);
  // 房間殘響：程式算的脈衝，睡夢越深空間越大
  const ir=(d,k,lp)=>{const n=c.sampleRate*d|0,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const x=b.getChannelData(h);let y=0;for(let i=0;i<n;i++){const t=i/c.sampleRate,r=(Math.random()*2-1)*Math.exp(-t*k);y+=(r-y)*lp;x[i]=y*(i<200?i/200:1)}}return b};
  AU.hall=c.createConvolver();AU.hall.buffer=ir(2.6,2.4,.35);AU.hs=g(.0,AU.hall);const hg=g(.9,lim);AU.hall.connect(hg);AU.room=c.createConvolver();AU.room.buffer=ir(.45,11,.5);AU.rs=g(.25,AU.room);AU.room.connect(g(.8,lim));AU.sn.connect(AU.hs);AU.sn.connect(AU.rs);AU.vs=g(.16,AU.room);AU.vo.connect(AU.vs);
  c.onstatechange=()=>{if(c.state==='interrupted'||(c.state==='suspended'&&!AU.paused))AU.lost&&AU.lost()};return c}
export async function unlock(){const c=boot();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  if(!el){el=document.createElement('audio');el.loop=true;el.setAttribute('playsinline','');const n=8000,h=new Uint8Array(44+n);const w=(o,s)=>{for(let i=0;i<s.length;i++)h[o+i]=s.charCodeAt(i)};const d=new DataView(h.buffer);w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);h.fill(128,44);el.src=URL.createObjectURL(new Blob([h],{type:'audio/wav'}))}
  try{el.play().catch(()=>{})}catch(e){}if(c.state!=='running')try{await c.resume()}catch(e){}AU.ok=c.state==='running'}
// 同步脈衝在 50 ms，第一個音效可能比它響。搜尋範圍只留編碼延遲，避開 100 ms 以後的內容。
async function buf(url){const b=await boot().decodeAudioData(await(await pull(base+url)).arrayBuffer());const x=b.getChannelData(0),n=Math.min(x.length,b.sampleRate*.09|0);let p=0,m=0;for(let i=0;i<n;i++){const a=Math.abs(x[i]);if(a>m){m=a;p=i}}return{b,o:p/b.sampleRate-.05}} // o：檔案時間 0 在解碼後的位置
const C={};export const get=u=>C[u]||(C[u]=buf(u).catch(e=>{delete C[u];throw e}));export const drop=u=>{delete C[u]};
export async function json(u){return AU.J[u]||(AU.J[u]=await pullJ(base+u))}
const now=()=>AU.ctx.currentTime;
function src(b,when,off,dur,rate=1,g=1,to,pan=0,loop){const c=AU.ctx,s=c.createBufferSource();s.buffer=b.b;s.playbackRate.value=rate;const n=c.createGain();n.gain.value=g;s.connect(n);let e=n;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;n.connect(p);e=p}e.connect(to);const w=Math.max(when,c.currentTime);if(loop){s.loop=true;s.loopStart=b.o+loop[0];s.loopEnd=b.o+loop[1];s.start(w,b.o+off)}else s.start(w,b.o+off,dur);return{s,n,w}}
// 磨牙有八種不同的短擦與咬合，切向時替換聲音，快速搓也不會無限疊加。
export async function loadGrit(){
  try{AU.grit=await get('grit.mp3')}catch{AU.grit=null}
}
export function grind(variant,pan=.28,level=1){
  if(AU.mute||AU.solo||!AU.vol.sn)return;
  recover(0);
  const j=(variant+8)%8;
  if(!AU.grit)return sfx('grind',.72,.75+.055*j,pan);
  const s=src(AU.grit,now(),.1+.2*j,.15,1,level*AU.vol.sn,AU.sfx,pan);
  // 只在換向咬合時改變擦齒的播放方向感，接唱和原配音仍然等速。
  if(MU.on&&MU.n===3&&AU.vol.scene>0){
    const r=s.s.playbackRate,swing=(variant%2?-1:1)*.33*Math.min(1,AU.vol.scene);
    r.setValueAtTime(1+swing,s.w);r.exponentialRampToValueAtTime(1-swing,s.w+.105)
  }
  return MU.on?track(s):s
}
export async function loadBase(){const[a,b,c]=await Promise.all([get('sfx.mp3'),json('sfx.json'),json('inst.json')]);AU.S=a;AU.Sj=b;AU.I=c;for(const k of ['pa','seat','bucket','whistle','buzz','drip','siren'])loadFx(k)}
// 遊戲中只留下倒數和操作本身的聲音，避免連擊鈴聲或漏拍提示蓋過鼾聲。
const fxMix={grind:.26,paper:.21,kick:.18,torch:.22,gong:.30,buzz:.55,pa:.5,drip:.6};
export const loadFx=async k=>{if(!AU['fx_'+k])AU['fx_'+k]=await get(`fx_${k}.mp3`).catch(()=>null)}; // 只有某一關會用到的聲音
export function sfx(k,g=1,rate=1,pan=0,when=0){
  if(!AU.S||!AU.ctx||AU.mute)return;
  if(MU.on&&!when){
    if(!fxMix[k])return;
    g*=fxMix[k]
  }
  const one=AU['fx_'+k];if(one)return src(one,when||now(),0,one.duration,rate,g*AU.vol.mus**.5,AU.sfx,pan);
  const j=AU.Sj[k];if(!j)return;
  return src(AU.S,when||now(),j[0],j[1],rate,g*AU.vol.mus**.5,AU.sfx,pan)
}
// ---- 鼾聲樂器 ----
export const RG={fan:[38,61],zhen:[52,73],xia:[67,89],lai:[47,69],du:[55,77],cai:[57,79],ke:[74,95],hu:[38,61],meng:[48,71],fang:[33,56],yan:[33,57],ba:[36,59],ma:[55,76],jie:[62,85],dog:[48,73],baby:[72,93],mo:[41,64],wen:[53,75],bao:[40,63],lun:[60,82],tong:[70,92],yu:[38,61],mi:[43,66],lei:[64,87],bian:[50,73],hou:[55,77],gan:[43,66],guo:[62,84],liu:[67,89],ao:[62,85],mian:[36,59],jing:[58,81]};
// 巡迴關的新角色借用音色相近的鼾聲，不另外增加下載量
const LEND={};for(const s of Object.values(TOUR))for(const k in s.people){LEND[k]=s.people[k][3];RG[k]=RG[LEND[k]]}
const iu=[];export const loadInst=async q=>{const ks=q.map(k=>LEND[k]||k);for(const k of ks)if(RG[k]){AU['i_'+k]=await get(`i_${k}.mp3`);const j=iu.indexOf(k);if(j>=0)iu.splice(j,1);iu.push(k)}while(iu.length>9){const k=iu.shift();delete AU['i_'+k];drop(`i_${k}.mp3`)}}; // 手機記憶體：只留最近用到的九種
export function fold(k,m){const[a,b]=RG[k];while(m>b)m-=12;while(m<a)m+=12;return m>b?m-12:m}
export function snore(k,m,{q='s',g=1,when=0,pan=0,dur}={}){if(MU.on)return;k=LEND[k]||k;const b=AU['i_'+k];if(!b||AU.mute)return;m=fold(k,m);let L=AU.I[k][q];if(!L||!L.length)L=AU.I[k].s;let j=L[0];for(const x of L)if(Math.abs(x[0]-m)<Math.abs(j[0]-m))j=x;const r=2**((m-j[0])/12),w=when||now(),s=src(b,w,j[1],dur?Math.min(dur*r,j[2]):j[2],r,g*AU.vol.sn,AU.sn,pan);if(dur&&dur*r<j[2]){const e=s.w+dur;s.n.gain.setValueAtTime(g*AU.vol.sn,Math.max(now(),e-.06));s.n.gain.linearRampToValueAtTime(.0001,e)}return s}
// 旋律用的打呼聲：每首歌一組，每顆音都錄在旋律真正的音高上，曲子才聽得出來
export const TU={n:0,j:null,b:null,tr(b){let r=0;for(const[x,t]of(this.j&&this.j.tr)||[])if(b>=x-1e-6)r=t;return r}}; // tr：這一段旋律整個移到哪個八度唱
export async function loadTune(n){
  for(let i=1;i<=LAST;i++)if(i!==n)for(const bank of ['live','t'])drop(bank+i+'.mp3');
  rack.clear();clearTimbres();TU.n=0;TU.b=TU.j=null;
  try{
    const [b,j]=await Promise.all([get('live'+n+'.mp3'),json('live'+n+'.json'),responseBank(n,loadInst)]);
    Object.assign(TU,{b,j,n})
  }catch{
    // 備用音庫仍按照本曲的固定八度播放，不能讓不同角色各自跳八度。
    const [b,j]=await Promise.all([get('t'+n+'.mp3'),json('tune.json')]);
    Object.assign(TU,{b,j:{...j[n],tr:[[0,[0,-12,0,12,-12,0,0,0,0][n]]]},n})
  }
}
// 譜面休止時的鼻噴、狗狗的短促回拍。沒有額外的有音高音符。
export function air(l,g=.65,pan=0,when=0,dur=.17){
  const j=TU.j?.air?.[l];if(!j||!TU.b||AU.mute)return;
  recover(when);
  const w=Math.max(when,now()),len=Math.min(dur,j[1]),v=g*AU.vol.sn;
  const s=src(TU.b,w,j[0],len,1,v,AU.sn,pan);
  s.n.gain.setValueAtTime(v,w+len*.62);
  s.n.gain.linearRampToValueAtTime(0,w+len);return track(s)
}
export function tune(l,m,{q='s',g=1,when=0,pan=0,dur,gap=Infinity,turn=null,combo=0}={}){
  const J=TU.j;if(!TU.b||!J)return null;
  if(AU.solo==='parts'&&TU.n===4&&!turn)return {rest:1};
  if(AU.mute)return{mute:1};
  if(m==null||gap<.035)return air(l,g*.64,pan,when,.092)||{rest:1};
  // 同一音庫中的每一人都有全曲每個音高的獨立鼾聲。
  const seat=turn?.soloist??l,list=J[q]?.[seat]??J.s[seat];if(!list?.length)return null;
  recover(when);
  g*=arc(TU.n,turn?.b);
  if(turn&&(J.res||turn.harmony&&TU.n===4&&J.family)){
    const hit=lookup(turn,l,gap,combo);
    const mix=hit?hit.mix:render(turn,l,m,list,gap,dur,combo);
    if(!mix)return {rest:1};
    return playMix(mix,g*AU.vol.sn*(AU.focus?1:.83),when,pan*mix.pan)
  }
  const j=list.reduce((a,x)=>Math.abs(x[0]-m)<Math.abs(a[0]-m)?x:a);
  const r=2**((m-j[0])/12),w=Math.max(when,now());
  const shape=dur?phrasing(TU.n,dur,gap):null;
  const len=Math.min(j[2]/r,gap,shape?.end??Infinity);
  const low=TU.n===7&&m<66?1.15:TU.n===1&&m<59?1.09:1;
  const v=g*AU.vol.sn*(shape?.accent??1)*low*(AU.focus?1:.83);
  const s=src(TU.b,w,j[1],len*r,r,v,AU.sn,pan*.74);
  const fade=Math.min(shape?.fade??.055,len*.38);
  s.part={bank:TU.b,off:j[1],len,rate:r,v,pan:pan*.74,fade};
  s.n.gain.setValueAtTime(v,w+len-fade);s.n.gain.linearRampToValueAtTime(0,w+len);
  return track(s)
}
// 混音只寫入記憶體。播放器、殘響與漏拍收尾都留在真正命中的路徑。
function render(turn,l,m,list,gap,dur,combo){
  const J=TU.j;
  if(turn?.harmony&&TU.n===4&&J.family){
    const mix=marchBuffer(AU.ctx,TU.b,J,turn,l,gap,AU.solo,AU,TU,combo);
    return mix&&{...mix,pan:.81}
  }
  if(turn?.voice==='bass'&&J.res){
    // 主旋律休息時可敲出的低聲部，一口完整的呼嚕。
    if(AU.solo==='leads')return null;
    const rate=TU.b.b.sampleRate,length=Math.min(gap+.25,turn.breath??.9);
    const mix=AU.ctx.createBuffer(2,Math.ceil(length*rate),rate);
    band.bass(TU,mix.getChannelData(0),mix.getChannelData(1),m,0,length,1.05);
    return {buffer:mix,length,pan:.30}
  }
  if(turn?.fine&&J.res?.[m]){
    // 碎音：中間聲部短短一口，左右分開，讓主旋律留在中間
    if(AU.solo==='leads')return null;
    const rate=TU.b.b.sampleRate,length=.30;
    const mix=AU.ctx.createBuffer(2,Math.ceil(length*rate),rate);
    band.fine(TU,mix.getChannelData(0),mix.getChannelData(1),m,length,l%2?.5:-.5);
    return {buffer:mix,length,pan:.25}
  }
  return trill(turn,list,gap,dur,l,combo)
}
// 快音與低聲部綁在同一次點擊，所有材料都取自打呼聲。
// 每個人唱一口。沒有補拍的計時器，也沒有會自己往後播的整曲音軌。
function trill(n,list,gap,dur,lane,combo){
  const tones=[n,...(n.turns||[])];
  const {scale:ratio,end,tail}=timing(n,gap);
  const sung=n.line?end+tail:Math.min(gap,phrasing(TU.n,dur,gap).end);
  if(sung<.012)return null;
  // 低音和句尾的吐氣可以唱得比這一鍵長一點，不佔用下一鍵的主音。
  const quiet=n.soloist!=null||AU.solo==='leads';
  const under=quiet?0:n.low?.d||0,rest=quiet||n.ty==='hold'&&gap<n.e-n.t?0:Math.min(.6,(n.pause||0)-.05,Math.max(0,(n.boundary??1e9)-n.t-sung-.02));
  const length=Math.max(sung,under,rest>.14?sung+rest:0);
  const bank=TU.b,rate=bank.b.sampleRate,data=bank.b.getChannelData(0);
  const buffer=AU.ctx.createBuffer(2,Math.ceil(length*rate),rate);
  const left=buffer.getChannelData(0),right=buffer.getChannelData(1);
  const voices=AU.solo!=='parts',s=TU.n;
  for(const [i,q] of tones.entries()){
    const clip=list.find(x=>x[0]===q.T);
    if(!clip)continue;
    const at=(q.t-n.t)*ratio,next=tones[i+1];
    const d=next?(next.t-q.t)*ratio:(n.line?end:sung)-at;
    const written=(i?q.e-q.t:n.md)*ratio;
    const v=(i?.92:1)*(.73+.27*q.v/n.v);
    const release=next?Math.min(.014,d*.2):tail;
    // 原始主音保持在中間，雙耳的和聲分開。聲部只在這一顆音裡面發聲。
    if(voices){
      // 取樣短於按住時間時，讓另一人用同音接手。兩人都在同一個可截斷的緩衝區裡。
      const partner=n.ty==='hold'&&d>clip[2]+.008?(lane+1)%Object.keys(TU.j.s).length:null;
      const answer=partner!=null&&TU.j.s[partner].find(x=>x[0]===q.T);
      if(answer){
        const join=Math.min(clip[2]-.088,d*.55),overlap=.078;
        lead(left,data,rate,bank.o,clip,at,join,written,v*.70,overlap,false,s,lane,q,AU.focus,right);
        lead(left,data,rate,bank.o,answer,at+join,d-join,d-join,v*.68,release,false,s,partner,q,AU.focus,right,overlap)
      }else lead(left,data,rate,bank.o,clip,at,d,written,v*.70,release,false,s,lane,q,AU.focus,right)
    }
    if(quiet||n.hush)continue;
    shade(AU,TU,q,lane,at,d,.38,left,right);
    band(TU,n,q,lane,at,d,v,tier(combo),left,right)
  }
  if(n.low&&!quiet)band.bass(TU,left,right,n.low.m,0,under,n.hush?.3:.6);
  if(rest>.14)band.exhale(TU,left,right,lane,sung-.03,rest,.40);
  return {buffer,length,pan:.46}
}
function playMix({buffer,length},v,when,pan){
  const bank={b:buffer,o:0};
  const s=src(bank,when,0,length,1,v,AU.sn,pan);
  s.part={bank,off:0,len:length,rate:1,v,pan,fade:0};
  return track(s)
}
// 短暫鬆手後從相同取樣的目前位置回來，轉音不會重唱或拖到下一拍。
export function resumeHold(original,elapsed){
  if(!original?.part||AU.mute||!MU.on)return null;
  const {bank,off,len,rate,v,pan,fade}=original.part;
  const w=Math.max(now(),original.w),at=elapsed??(w-original.w),left=len-at;
  if(at<0||left<=.012)return null;
  recover(w);
  const s=src(bank,w,off+at*rate,left*rate,rate,0,AU.sn,pan);
  const gain=s.n.gain,up=Math.min(.009,left*.25);
  gain.setValueAtTime(0,s.w);
  gain.linearRampToValueAtTime(v*(fade?Math.min(1,(left-up)/fade):1),s.w+up);
  if(fade){
    if(left>fade+up)gain.setValueAtTime(v,s.w+left-fade);
    gain.linearRampToValueAtTime(0,s.w+left)
  }
  return track(s)
}

// 只預算眼前的一小段。時間被壓縮、連擊分段改變或換模式時改用即時混音。
const rack=new Map();
export const tier=c=>c>=150?5:c>=100?4:c>=80?3:c>=50?2:c>=20?1:0;
function lookup(n,l,gap,combo){
  const a=rack.get(n)?.get(l);
  if(!a||a.bank!==TU.b||a.ctx!==AU.ctx||a.grade!==tier(combo)||a.focus!==AU.focus||AU.solo)return;
  if(gap===a.gap||n.fine)return a;
  if(n.voice==='bass'&&!n.harmony)return gap+.25>=(n.breath??.9)?a:null;
  const {scale,end}=timing(n,gap);
  if((n.line||n.harmony)&&scale===1&&end===a.end)return a
}
// 每次空檔至多做一個聲部，不在排程裡建立音源節點。
export function preparePart(g){
  if(!g?.run||g.mini||g.watch||AU.mute||AU.solo||!TU.b||!TU.j?.res||TU.n!==g.st.song||!AU.vol.sn)return false;
  const t=g.t;
  for(const n of rack.keys())if(n.s||n.t<t-.34)rack.delete(n);
  let ahead=0;
  for(const n of g.N){
    if(n.t>t+1.55)break;
    if(n.s||n.t<t-.25)continue;
    ahead++;
    const combo=g.musicLevel?.(ahead,n.b)??g.combo+ahead;
    if(n.T==null||!(n.line||n.harmony||n.voice==='bass'||n.fine))continue;
    const gap=(n.ty==='hold'?n.e:n.boundary)-n.t;
    if(!(gap>=.035))continue;
    const lanes=n.ty==='co'||n.ty==='ges'?g.lanes.keys():n.partner!=null?[n.l,n.partner]:[n.l];
    for(const l of lanes){
      if(lookup(n,l,gap,combo))continue;
      const list=TU.j.s[n.soloist??l];
      if(!list?.length)continue;
      const mix=render(n,l,n.T,list,gap,.66,combo);
      let row=rack.get(n);
      if(!row){
        if(rack.size>=26)rack.delete(rack.keys().next().value);
        rack.set(n,row=new Map())
      }
      row.set(l,{mix,gap,bank:TU.b,ctx:AU.ctx,end:timing(n,gap).end,focus:AU.focus,grade:tier(combo)});
      return true
    }
  }
  return false
}
export function cut(s,t=.04){
  if(!s?.n||s.cut)return;
  s.cut=true;
  if(s.echo)cut(s.echo,t);
  const n=now(),g=s.n.gain;
  // 合成的樂句本身已有收尾，增益是定值。明確標出放手的時刻，
  // 避免瀏覽器把下方的淡出從上一個增益事件就開始算。
  if(s.part?.fade===0)g.setValueAtTime(s.part.v,n);
  else if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(n);
  else{const v=g.value;g.cancelScheduledValues(n);g.setValueAtTime(v,n)}
  g.linearRampToValueAtTime(0,n+t);
  try{s.s.stop(n+t+.002)}catch{}
}
const active=new Set();
// 不同人在下一拍接回時，前面失控的尾音也要讓開。同拍漏掉一位時
// 仍然能聽到他短促的一聲。依聲音開始時間計算，暫停不會耗掉時限。
function recover(when){
  const start=now(),onset=Math.max(start,when);
  for(const s of active)if(s.stray&&!s.cut){
    const close=Math.min(s.until,Math.max(onset+.03,s.w+.105));
    if(close>=s.until)continue;
    cut(s,close-start)
  }
}
function track(s){
  active.add(s);
  s.s.addEventListener('ended',()=>active.delete(s),{once:true});
  return s
}
// 電視與寶寶都是點中才會出現的一次性插話，走配音音量，沿用暫停及重玩清理。
export function livingRoom(key,t){
  const clip=TU.j?.home?.[key];
  if(!clip||!MU.on||TU.n!==4||AU.solo||AU.mute||!AU.vol.vo)return;
  const baby=key.startsWith('cry'),news=key.startsWith('news');
  const g=AU.vol.vo*(baby?.70:news?.65:.86);
  return track(src(TU.b,at(t),clip[0],clip[1],1,g,AU.vo,baby?.08:-.53))
}
// 只由已經判定成功的輸入進來。旁邊的物件是短打擊樂，碎念是原演員的一小句。
// 它們走原本「節拍」及「說話」的音量，跟長按、重播、暫停共用音訊時鐘。
const taps={
  knock:[0,.17,.76],stir:[.025,.23,.58],foot0:[0,.06,.41],foot1:[0,.12,.47],
  tock:[0,.115,.40],torch:[0,.075,.33],boots:[.037,.24,.83],snap:[0,.05,.42],
  stamp:[0,.12,.43],flip2:[0,.16,.81],paper:[0,.22,.64],reel:[0,.21,.55],
  corn0:[0,.05,.36],corn1:[0,.05,.37],corn2:[0,.05,.39],corn3:[0,.05,.36],crunch:[.01,.23,.63]
};
// 聲音短到可以塞進一個弱拍。停手時不靠迴圈填滿餘下的節奏。
const found={remote:['peg',0,.114,.61],door:['door',0,.45,.56],
  bell:['ring',0,.232,.42],pulse:['heart',0,.35,.58]};
const balance={steam:.39,creak:.52,tri:.38,bark:.59,yip:.54,cough:.76,throat:.76,stick:.65,
  stick2:.69,bucket:.82,keys:.78,seat:.59,locker:.77,tin:.76,buzz:.51,sip:.84,hiss:.67};
function objectNote(tap,song){
  if(tap==='room'||tap==='rail'){
    const item=noises[song];
    if(MU.noise&&MU.n===song&&item)return [MU.noise,item[1],item[2],tap==='rail'?.78:item[3]]
  }
  if(props[tap]&&MU.objects)return [MU.objects,...props[tap],balance[tap]??.70];
  const [id,offset,len,vol]=found[tap]||[tap,...(taps[tap]||[])];
  const info=AU.Sj?.[id];
  if(AU.S&&info&&len)return [AU.S,info[0]+offset,Math.min(len,info[1]-offset),vol]
}
function phrase(bank,when,offset,length,gain,bus,pan,rate=1){
  const s=track(src(bank,when,offset,length*rate,rate,0,bus,pan)),v=s.n.gain;
  v.setValueAtTime(0,s.w);v.linearRampToValueAtTime(gain,s.w+.003);
  v.setValueAtTime(gain,s.w+length-Math.min(.035,length*.24));
  v.linearRampToValueAtTime(0,s.w+length);
  return s
}
// 只處理已命中的當前鍵。額外聲部有獨立的極短淡入淡出，共用暫停和退場清理。
const encounters={yan_q1:[.14,.99,0],hu2_o1:[1.21,1.70,0],me_g4:[2.99,2.67,0],nar_title:[5.74,1.60,0]};
function trade(game,n,l){
  if(!MU.on||AU.solo||AU.mute||game.mini||game.seeking||!game.run||game.dead||
    game.N[n.i]!==n||n.s!==1&&n.s!==3||n.exchanged)return;
  const song=game.st.song,b=n.b;
  n.exchanged=true;
  const solo=n.soloist!=null, w=Math.max(now(),at(n.t)), t=w-MU.t0;
  const gap=Math.max(.04,Math.min(.65,(n.boundary??n.e)-t));
  const scene=AU.vol.scene,volume=AU.vol.sn,beat=AU.vol.mus*scene;
  // 取同一顆主音的不同人聲，不改變原譜音高。極短的回話不會拖到下一鍵。
  const pitched=(i,m,delay,d,gain,pan,rate=1)=>{
    const sample=TU.j.s?.[i]?.find(a=>a[0]===m);
    if(!sample||gap-delay<.036||!volume)return;
    return phrase(TU.b,w+delay,sample[1],Math.min(sample[2]/rate,d,gap-delay),gain*volume,AU.sn,pan,rate)
  };
  const fx=(id,delay,d,amount,side,rate=1)=>{
    const s=AU.Sj?.[id];if(!s||!beat||gap-delay<.03)return;
    return phrase(AU.S,w+delay,s[0],Math.min(s[1]/rate,d,gap-delay),amount*beat,AU.sfx,side,rate)
  };
  if(solo){
    game.soloCue={l:n.soloist,t,d:Math.min(1.05,gap+.42)};
    const p=game.st.P[n.soloist];
    if(p&&l!==n.soloist)p.puff(.57);
  }
  const imitation=repeat(game,n,l);
  if(imitation&&volume&&n.T!=null){
    const {seat,delay,gap:spacing}=imitation;
    const answer=pitched(seat,n.T,delay,Math.min(.255,spacing*.48),.42,game.pan(seat));
    if(answer){
      game.echoCue={l:seat,t:t+delay,d:.39};
    }
  }
  // 漏拍那個人的怪聲只留一個音頭，下一次按中才從隔壁傳回來。
  const z=game.imprint;
  if(z&&b>z.b){
    game.imprint=null;
    if(z.sample&&volume&&t-z.t<2.8&&gap>.092&&!n.golden){
      const seat=z.l===0?1:z.l-1;
      const [off,span,rate]=z.sample;
      const speed=rate*(seat%2?1.19:.84);
      const d=Math.min(.185,gap-.032,span/speed);
      phrase(AU.rogue,w+.026,off,d,.44*volume,AU.sn,game.pan(seat),speed);
      game.mimicCue={l:seat,t:t+.026,d:.45};
    }
  }
  if(n.inhale&&volume&&!game.breathed){
    game.breathed=true;
    const left=n.inhale-t;
    const span=Math.min(.34,left-.032);
    // 長空拍時緊接手指，絕不在鬆手後等幾秒才吸氣。
    if(span>.068){
      const delay=Math.min(.075,Math.max(0,left-.36));
      for(const [i,a] of Object.entries(TU.j.air||{})){
        const du=span-.017*i;
        if(du>.045)phrase(TU.b,w+delay+.017*i,a[0],Math.min(du,a[1]),.49*volume,AU.sn,game.pan(+i))
      }
      if(AU.Sj?.gasp)phrase(AU.S,w+delay,AU.Sj.gasp[0],Math.min(.31,span),.66*volume,AU.sn,0);
      game.breathCue={t:t+delay,d:span}
    }
  }
  const part=encounter(song,b);
  if(!part||!scene||game.lastGuest===b)return;
  game.lastGuest=b;
  const step=game.bm.T(b+1)-n.t;
  const side=b%2===0?-.47:.47;
  const mark=(id)=>game.guest={...part,id,t,b,d:Math.min(1.4,Math.max(.66,step*2.5))};
  switch(song){
    case 1:{
      if(!n.mh||n.T==null)return;
      const bass=TU.j.res?.[n.T-12]||TU.j.res?.[n.T-24];
      if(bass&&volume)phrase(TU.b,w+.018,bass[0],Math.min(bass[1],gap,.42),.82*volume*scene,AU.sn,-.67);
      if(volume&&gap>.075)pitched(0,n.T,.03,.44,1.17*scene,-.63,.5);
      mark('bear');break
    }
    case 2:
      if(b===86||b===89||b===90||b===91)fx('tick2',.023,.064,.52,side);
      mark('train');break;
    case 3:{
      const yan=inflection(AU,'yan',n.T,false);
      if(!yan||gap<.10)return;
      // 這是士兵手機裡的錄音。巡房本人的表情、口令和尾奏照舊。
      fx('ring',0,.153,.73,.63,1.12);
      if(volume)phrase(yan.bank,w+.065,yan.pos,Math.min(yan.len/yan.speed,.27,gap-.06),.93*volume*scene,AU.sn,.65,yan.speed);
      mark('phone');break
    }
    case 4:
      game.broadcast={kind:'alert',value:b<75?'army':'boss',start:b,end:Math.min(b+4,81)};
      if(b===68||b===75)fx('call',0,.18,.34,-.59);
      mark('tv');break;
    case 5:
      if(b===108||b===114)fx('down',.02,.23,.56,side);
      if(b===112||b===116)fx('knock',.01,.12,.58,side);
      mark('pit');break;
    case 6:
      if(b===35||b===37)fx('kick',0,.115,.78,-.32,.87);
      else {fx('snap',.01,.12,.62,.37);fx('tick',step*.21,.048,.42,-.32)}
      mark('shh');break;
    case 7:
      if(b===80||b===84)fx('boom0',0,.35,.47,side);
      if(b===82||b===85)fx('reel',.017,.17,.72,side);
      mark('movie');break;
    case 8:
      fx('heart',0,.23,.79,-.27,1.16);
      fx('snap',Math.min(.17,step*.36),.11,.89,.42);
      mark('pulse');break;
  }
}

// 只在玩家放完長音這一下敲桶口，不受一般過關提示音的開關影響。
export function bucketRelease(game,n){
  if(!MU.on||MU.n!==7||AU.mute||AU.solo||!AU.vol.scene||!AU.vol.mus)return;
  const sound=objectNote('bucket',7);
  if(sound){
    const [bank,start,d,v]=sound;
    phrase(bank,Math.max(now(),at(n.e)),start,d,v*AU.vol.scene*AU.vol.mus,AU.sfx,n.b===8?-.36:.36)
  }
  game.st.burst?.(2)
}

export function answerRoom(game,n,level,l=n.l){
  if(n.fine)return;
  trade(game,n,l);
  if(!MU.on||AU.solo||AU.mute||!AU.vol.scene||game.mini||game.seeking||!game.run||game.dead||
     game.N[n.i]!==n||n.s!==1&&n.s!==3||game.roomBeats?.has(n.b))return;
  const song=game.st.song,b=n.b;
  const key=cue(song,b),tap=accent(song,b,level);
  if(!key&&!tap)return;
  // 同一拍的兩個頭可以前後錯開，中間甚至可能先碰到下一拍。
  (game.roomBeats??=new Set()).add(b);
  const w=Math.max(now(),at(n.t));
  const when=w-MU.t0;
  const sound=tap&&AU.vol.mus&&objectNote(tap,song);
  if(sound&&when-(game.lastFoley??-9)>.116){
    const [source,start,d,v]=sound;
    // 弱拍錯開一個短分拍，保留鼾聲的起音。很晚才接到則直接落在手上。
    const step=game.bm.T(b+1)-n.t;
    const offset=b%4===0?.023:Math.min(.136,step*.25);
    const delay=Math.max(0,Math.min(offset+(n.t-when), (n.boundary??n.e)-when-.04));
    const pan=(b%4<2?-1:1)*.32;
    const news=song===4&&b>=72&&b<=78&&AU.vol.vo>0;
    const gain=v*AU.vol.scene*AU.vol.mus*(news?.29:key?.76:1.10);
    phrase(source,w+delay,start,d,gain,AU.sfx,pan);
    // 一組車輪或三角鐵的短回彈，只有這次按下才敲出來。
    if(tap==='rail'&&AU.S&&AU.Sj.foot1){
      phrase(AU.S,w+delay,AU.Sj.foot1[0],.095,.42*gain,AU.sfx,-.56);
      phrase(AU.S,w+delay+Math.min(.115,step*.21),AU.Sj.foot0[0],.058,.35*gain,AU.sfx,.56)
    }
    if(song===7&&b>=16&&b<=22&&b%2===0){
      // 點餐的空拍用一左一右的爆米花接成馬蹄聲，不跨到下一個可按的頭。
      for(const [i,part] of [.50,.75].entries()){
        const away=n.t+step*part-when,hit=objectNote(i?'corn2':'corn0',7);
        if(hit&&away>delay+.04&&when+away+.06<=n.boundary)
          phrase(hit[0],w+away,hit[1],hit[2],hit[3]*AU.vol.scene*AU.vol.mus*1.25,AU.sfx,i?.44:-.44)
      }
    }
    game.lastFoley=when+delay;
    game.foley={tap,t:when+delay,side:Math.sign(pan)}
  }
  if(!key||!AU.vol.vo||w<(MU.speechEnd??0))return;
  const [id,text,start,end,pan,gain=1]=words[key],line=AU.V?.L[id];
  if(!line)return;
  const guest=line.f!==String(song),extra=guest&&encounters[id],sample=guest&&(extra||visitors[id]);
  const bank=extra?MU.encounters:guest?MU.guests:AU['v_'+line.f];
  if(!bank||guest&&(!sample||song!==MU.n))return;
  const offset=guest?sample[0]+start-sample[2]:line.o+start;
  const length=Math.min(line.d,end,guest?sample[1]+sample[2]:Infinity)-start;
  if(length<.04)return;
  const previous=game.aside;
  if(previous&&when<previous.t+previous.d){
    if(when-previous.t<.16)return;
    cut(previous.s,.028)
  }
  const amount=Math.min(1,AU.vol.vo*AU.vol.scene);
  const weight=song===3?1.07:song===8?(key==='attention'?1.07:1.24):song===5?1.35:song===7?1.21:1.24;
  const clinic=song===8&&['nextPlease','doctor','dreaming','cured','callWho','mo','mister'].includes(key);
  const whispers=song===3&&['him','sir','youSir','meSir'].includes(key);
  const reply=key==='liveSir'||key==='liveYou';
  const volume=gain*weight*(whispers?1.46:reply?1.22:1)*AU.vol.vo*AU.vol.scene;
  const s=phrase(bank,w,offset,length,volume,AU.vo,pan);
  if(key==='trainDrop'||key==='quietHat'){
    const wait=(game.bm.T(b+1)-n.t)*(key==='trainDrop'?.46:.23);
    s.echo=phrase(bank,w+wait,offset,Math.min(.15,length),volume*.74,AU.vo,-pan)
  }
  // 只在字頭進來時讓出空間，不動節拍和語音速度。說話音量為零時完全不衰減。
  const env=AU.sn.gain;
  env.cancelScheduledValues(w);
  env.setTargetAtTime(1-amount*(clinic?.50:whispers?.66:reply?.69:key==='liveYan'||key==='whoSnored'?.52:song===7?(n.reel!=null?.14:.32):song===8?.16:.31),w,.016);
  env.setTargetAtTime(1,w+length-.055,.045);
  const who=id.split('_')[0];
  const caption=song===7?captions.get(b):null;
  const show=caption?Math.max(.64,Math.min(1.16,game.bm.T(caption.until)-when+.06)):0;
  game.aside={key,text,t:when,d:length,s,who,guest,caption,show};
  n.spoken=key;
  MU.aside=game.aside;
  const p=game.st.S?.by[who];
  // 口型取原錄音相同的時段，不改頭部朝向或可點的範圍。
  if(p&&line.m){
    const from=Math.round(start*25)*2;
    p.say({t0:w,d:length,v:{m:line.m.slice(from,from+Math.ceil(length*25)*2)}})
  }
}
// 失控聲只接受角色名稱和方位。播放真人與狗的原始呼吸，不傳入旋律音高。
export function runaway(k,pan=0,streak=1,roll=Math.random){
  const role=AU.strays?.[k];if(!role||!AU.rogue||AU.mute)return;
  const a=role.clips, last=role.last;
  const i=last==null?Math.floor(roll()*a.length):(last+1+Math.floor(roll()*(a.length-1)))%a.length;
  role.last=i;
  const [off,span]=a[i], wild=AU.focus?1:.48, strength=Math.min(3,streak-1);
  const rate=role.pace*(.88+roll()*.24),t=now(),d=span/rate;
  const vol=AU.vol.sn*(.85+.08*strength)*(.58+.42*wild);
  const z=track(src(AU.rogue,t,off,span,rate,vol,AU.loose,pan));
  z.stray=true;z.until=t+d;z.imprint=[off,span,rate];
  // 各自打岔，有時一口拖長，有時半途鼻子一抽。變速不跟著曲子的調性。
  const v=z.s.playbackRate;
  v.setValueAtTime(rate,t);
  v.linearRampToValueAtTime(rate*(1+wild*(.07+roll()*.29)),t+d*.32);
  v.linearRampToValueAtTime(rate*(1-wild*(.16+roll()*.20)),t+d*.78);
  const gain=z.n.gain;
  gain.setValueAtTime(vol,t);
  if(roll()<.52){
    gain.linearRampToValueAtTime(vol*.21,t+d*.32);
    gain.linearRampToValueAtTime(vol*1.14,t+d*.43)
  }
  gain.setValueAtTime(vol,t+d*.70);
  gain.linearRampToValueAtTime(0,t+d);
  return z
}
// 標題卡只擁有一段 2.24 秒長的引子。演奏根本不載入完整管弦樂或合唱錄音。
export const MU={on:false,t0:0,L:[],buf:[],card:null};
const mg=()=>AU.vol.mus;
export const loadSong=async n=>{
  for(let i=1;i<=LAST;i++)if(i!==n){drop('curtain'+i+'.mp3');drop('pulse'+i+'.mp3');drop('choir'+i+'.mp3')}
  MU.buf=[];
  const room=noises[n];
  if(n!==7&&n!==8)drop('visitors.mp3');
  const news=n===4||n===5;
  if(!news)drop('reporters.mp3');
  const extra=[4,5,7].includes(n);
  if(!extra)drop('encounters.mp3');
  const [pulse,curtain,raw,map,noise,objects,guests,guestLines,choir]=await Promise.all([get('pulse'+n+'.mp3'),
    get('curtain'+n+'.mp3').catch(()=>null),get('runaway.mp3'),json('runaway.json'),
    room&&get('amb_'+room[0]+'.mp3').catch(()=>null),
    get('props.mp3').catch(()=>null),
    news?get('reporters.mp3').catch(()=>null):(n===7||n===8)&&get('visitors.mp3').catch(()=>null),
    extra&&get('encounters.mp3').catch(()=>null),
    get('choir'+n+'.mp3').catch(()=>null)]);
  MU.encounters=guestLines;
  MU.objects=objects;MU.guests=guests;
  MU.noise=noise;
  MU.buf=[pulse,choir];MU.curtain=curtain;MU.n=n;AU.rogue=raw;AU.strays=map;
  AU.mus.gain.cancelScheduledValues(now());AU.mus.gain.value=mg();
};
export function present(){
  if(MU.on||!MU.curtain||AU.mute)return;
  cut(MU.card);
  MU.card=src(MU.curtain,now(),.1,2.24,1,.78,AU.mus)
}
// 打呼樂團：音軌自己會一層一層長大。彈得順就全開，漏拍先退到後面，接回來再湧上來。
const CH=.64;
export function choir(combo,slips=0){
  if(!MU.on||!AU.ch||!MU.buf[1])return;
  const v=AU.solo?0:slips?Math.max(.22,.62-.2*slips):Math.min(1,.6+.05*combo);
  AU.ch.gain.cancelScheduledValues(now());
  AU.ch.gain.setTargetAtTime(CH*v*AU.vol.sn,now(),slips?.07:.28)
}
export function play(lead=.6,from=0){
  stop();amb(null);bgm(false);
  const w=now()+lead;MU.t0=w-from;
  const b=MU.buf[0];
  MU.L=[src(b,w,.1+from,b.b.duration-b.o-.1-from-.01,1,.68,AU.mus)];
  const q=MU.buf[1];
  if(q){
    AU.ch.gain.cancelScheduledValues(now());AU.ch.gain.setValueAtTime(CH*.6,now());
    MU.L.push(src(q,w,.1+from,q.b.duration-q.o-.1-from-.01,1,1,AU.ch))
  }
  MU.on=true;sync(true);
}
export function countIn(bm,first=0){
  MU.ticks=[4,3,2,1].map(i=>sfx('tick',i===1?1:.86,1,0,at(bm.T(first-i))));
}
export function stop(f=.05){
  rack.clear();clearTimbres();
  cut(MU.card,.015);MU.card=null;
  for(const s of MU.ticks||[])cut(s,.01);
  for(const s of MU.L)cut(s,f);
  for(const s of active)cut(s,.025);
  if(AU.sn){AU.sn.gain.cancelScheduledValues(now());AU.sn.gain.setValueAtTime(1,now())}
  active.clear();MU.speechEnd=0;MU.aside=null;MU.ticks=null;MU.L=[];MU.on=false
}
// 平滑時鐘：音訊時間一格一格跳，用效能時鐘內插
let k0=0,kp=0;
export function sync(f){const a=AU.ctx.currentTime,p=performance.now()/1000,e=a-p;if(f||Math.abs(e-k0)>.08||p-kp>1)k0=e;else k0+=(e-k0)*.06;kp=p}
const lat=()=>{const c=AU.ctx,o=c.outputLatency;return(o>0&&o<.4?o:(c.baseLatency||0)+.012)};
export const aud=(ts=performance.now())=>ts/1000+k0; // 瀏覽器時間 → 音訊時間
export const tapDelay=(ts,beat)=>aud(ts)-lat()-beat;
export const songT=ts=>AU.fake!=null?AU.fake-AU.off:aud(ts)-MU.t0-lat()-AU.off; // 耳朵聽到的歌曲時間
export const at=t=>MU.t0+t; // 歌曲時間 → 排程時間
// ---- 環境音、配音 ----
let am=null;export async function amb(k,g=1,f=1.2){if(am&&am.k===k){am.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),f/3);return}if(am){cut(am.s,k?f:.08);am=null}if(!k)return;const q={k};am=q;const b=await get(`amb_${k}.mp3`);if(am!==q)return;const L=b.b.duration-b.o-.1-.24;q.s=src(b,now()+.05,.22,0,1,0,AU.amb,0,[.22,.22+(AMB[k]||Math.floor(L))]);q.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),f/3)}
const AMB={hut:12,river:12,train:9,barrack:10,home:10,hall:8,lib:10,store:10,cine:10,clinic:10};
const voiceFile=async k=>{try{return AU['v_'+k]=await get(`v_${k}.mp3`)}catch(e){return null}};
// x5、x8 這些是後來補錄的台詞，跟著那一關一起載入
export async function loadVoice(k){
  try{
    if(!AU.V)AU.V=await json('vo.json');
    for(const q of Object.keys(AU).map(x=>x.match(/^v_x?(\d+)$/)?.[1]).filter(q=>q&&q!=='0'))if(q!==k&&k!=='0'){
      for(const f of [q,'x'+q])if(AU['v_'+f]){delete AU['v_'+f];drop(`v_${f}.mp3`)}
    }
    const more=Object.values(AU.V.L).some(v=>v.f==='x'+k);
    const [b]=await Promise.all([voiceFile(k),more&&voiceFile('x'+k)]);
    return b
  }catch(e){return null}
} // 配音載不到也要能玩
export function voice(id,{g=1,pan=0,when=0,inPlay=false,maxDuration=Infinity}={}){
  if(MU.on&&(!inPlay||AU.solo||!AU.vol.vo||!(MU.n>8||/^(yan_|kai_|all_|[a-z]+_z|hao_n4[5-8]$)/.test(id))))return null;
  let v=AU.V&&AU.V.L[id];if(!v||!AU.ctx)return null;if(!AU['v_'+v.f]&&AU.V.L[id+'@5'])v=AU.V.L[id+'@5'];// 可以只播放原錄音的完整首句，不改其他角色共用的語音庫。
  if(v.d>maxDuration)v={...v,d:maxDuration};
  const b=AU['v_'+v.f];if(!b)return{d:v.d,id,t0:now(),v};const s=AU.mute?null:src(b,when||now(),v.o,v.d,1,g*AU.vol.vo,AU.vo,pan);
  if(s&&MU.on){
    // 原本的夢話、班長和叫號永遠優先。
    if(MU.aside&&MU.aside.s.w+MU.aside.d+(MU.aside.s.echo?.46:0)>s.w)cut(MU.aside.s,.024);
    MU.aside=null;MU.speechEnd=s.w+v.d+.10;track(s)
  }
  return{s,d:v.d,id,t0:(s?s.w:now()),v}}
// 選單用的輕音樂
let bm=null;export async function bgm(on,g=.42){if(!on){if(bm&&bm.s)cut(bm.s,.8);bm=null;return}if(bm)return;const q=bm={};const b=await get('credits.mp3').catch(()=>null);if(bm!==q||!b)return;q.s=src(b,now()+.05,.1,0,1,0,AU.lim,0,[.1,b.b.duration-b.o-.3]);q.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),.9)}
export function duck(a,t=.25){if(AU.mus)AU.mus.gain.setTargetAtTime(mg()*a,now(),t/3)}
// 對話只讓伴奏稍微退後，保留鼾聲主旋律。
export function hush(d){
  if(MU.on||!AU.mus||!AU.vol.vo||AU.mute)return;
  const n=now(),g=AU.mus.gain,v=mg();
  g.cancelScheduledValues(n);g.setTargetAtTime(v*(1-.16*Math.min(1,AU.vol.vo)),n,.05);g.setTargetAtTime(v,n+d,.12)
}
export async function clip(u,off,lead=.1,g=1){const b=await get(u);return src(b,now()+lead,.1+off,b.b.duration-b.o-.1-off-.01,1,g*AU.vol.mus,AU.lim)}
// 莫眠一直在找的那一聲
// 垃圾車的喇叭
export const box25=(g=.5)=>clip('box25.mp3',0,.1,g).catch(()=>null);
export const that=(g=1.1)=>clip('that.mp3',0,.1,g).catch(()=>null);
export function pause(on){AU.paused=on;if(!AU.ctx)return;return on?AU.ctx.suspend():AU.ctx.resume().then(()=>sync(true))}
export function vols(){if(!AU.ctx)return;AU.mus.gain.value=mg()}
