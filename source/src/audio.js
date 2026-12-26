// 聲音：三層管弦樂同步、鼾聲樂器、音效、環境音、配音；時間軸以音訊時鐘為準
import {pull,pullJ} from './net.js';
export const AU={ctx:null,ok:false,off:0,vol:{mus:1,sn:1,vo:1},b:{},J:{},V:null};
const base='a/';let el;
export function boot(){if(AU.ctx)return AU.ctx;const C=window.AudioContext||window.webkitAudioContext,c=AU.ctx=new C({latencyHint:'interactive'});
  const g=(v,to)=>{const n=c.createGain();n.gain.value=v;n.connect(to);return n};const lim=c.createDynamicsCompressor();lim.threshold.value=-7;lim.knee.value=5;lim.ratio.value=9;lim.attack.value=.003;lim.release.value=.16;AU.master=g(1,c.destination);lim.connect(AU.master);AU.lim=lim;
  AU.mus=g(.9,lim);AU.sn=g(1,lim);AU.sfx=g(.95,lim);AU.vo=g(1.25,lim);AU.amb=g(1,lim);
  // 房間殘響：程式算的脈衝，睡夢越深空間越大
  const ir=(d,k,lp)=>{const n=c.sampleRate*d|0,b=c.createBuffer(2,n,c.sampleRate);for(let h=0;h<2;h++){const x=b.getChannelData(h);let y=0;for(let i=0;i<n;i++){const t=i/c.sampleRate,r=(Math.random()*2-1)*Math.exp(-t*k);y+=(r-y)*lp;x[i]=y*(i<200?i/200:1)}}return b};
  AU.hall=c.createConvolver();AU.hall.buffer=ir(2.6,2.4,.35);AU.hs=g(.0,AU.hall);const hg=g(.9,lim);AU.hall.connect(hg);AU.room=c.createConvolver();AU.room.buffer=ir(.45,11,.5);AU.rs=g(.25,AU.room);AU.room.connect(g(.8,lim));AU.sn.connect(AU.hs);AU.sn.connect(AU.rs);AU.vs=g(.16,AU.room);AU.vo.connect(AU.vs);
  c.onstatechange=()=>{if(c.state==='interrupted'||(c.state==='suspended'&&!AU.paused))AU.lost&&AU.lost()};return c}
export async function unlock(){const c=boot();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  if(!el){el=document.createElement('audio');el.loop=true;el.setAttribute('playsinline','');const n=8000,h=new Uint8Array(44+n);const w=(o,s)=>{for(let i=0;i<s.length;i++)h[o+i]=s.charCodeAt(i)};const d=new DataView(h.buffer);w(0,'RIFF');d.setUint32(4,36+n,true);w(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);w(36,'data');d.setUint32(40,n,true);h.fill(128,44);el.src=URL.createObjectURL(new Blob([h],{type:'audio/wav'}))}
  try{el.play().catch(()=>{})}catch(e){}if(c.state!=='running')try{await c.resume()}catch(e){}AU.ok=c.state==='running'}
async function buf(url){const b=await boot().decodeAudioData(await(await pull(base+url)).arrayBuffer());const x=b.getChannelData(0),n=Math.min(x.length,b.sampleRate*.3|0);let p=0,m=0;for(let i=0;i<n;i++){const a=Math.abs(x[i]);if(a>m){m=a;p=i}}return{b,o:p/b.sampleRate-.05}} // o：檔案時間 0 在解碼後的位置
const C={};export const get=u=>C[u]||(C[u]=buf(u).catch(e=>{delete C[u];throw e}));export const drop=u=>{delete C[u]};
export async function json(u){return AU.J[u]||(AU.J[u]=await pullJ(base+u))}
const now=()=>AU.ctx.currentTime;
function src(b,when,off,dur,rate=1,g=1,to,pan=0,loop){const c=AU.ctx,s=c.createBufferSource();s.buffer=b.b;s.playbackRate.value=rate;const n=c.createGain();n.gain.value=g;s.connect(n);let e=n;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;n.connect(p);e=p}e.connect(to);const w=Math.max(when,c.currentTime);if(loop){s.loop=true;s.loopStart=b.o+loop[0];s.loopEnd=b.o+loop[1];s.start(w,b.o+off)}else s.start(w,b.o+off,dur);return{s,n,w}}
export async function loadBase(){const[a,b,c]=await Promise.all([get('sfx.mp3'),json('sfx.json'),json('inst.json')]);AU.S=a;AU.Sj=b;AU.I=c}
export function sfx(k,g=1,rate=1,pan=0,when=0){if(!AU.S||!AU.ctx||AU.mute)return;const j=AU.Sj[k];if(!j)return;return src(AU.S,when||now(),j[0],j[1],rate,g*AU.vol.mus**.5,AU.sfx,pan)}
// ---- 鼾聲樂器 ----
export const RG={fan:[38,61],zhen:[52,73],xia:[67,89],lai:[47,69],du:[55,77],cai:[57,79],ke:[74,95],hu:[38,61],meng:[48,71],fang:[33,56],yan:[33,57],ba:[36,59],ma:[55,76],jie:[62,85],dog:[48,73],baby:[72,93],mo:[41,64],wen:[53,75],bao:[40,63],lun:[60,82],tong:[70,92],yu:[38,61],mi:[43,66],lei:[64,87],bian:[50,73],hou:[55,77],gan:[43,66],guo:[62,84],liu:[67,89],ao:[62,85],mian:[36,59],jing:[58,81]};
const iu=[];export const loadInst=async ks=>{for(const k of ks)if(RG[k]){AU['i_'+k]=await get(`i_${k}.mp3`);const j=iu.indexOf(k);if(j>=0)iu.splice(j,1);iu.push(k)}while(iu.length>9){const k=iu.shift();delete AU['i_'+k];drop(`i_${k}.mp3`)}}; // 手機記憶體：只留最近用到的九種
export function fold(k,m){const[a,b]=RG[k];while(m>b)m-=12;while(m<a)m+=12;return m>b?m-12:m}
export function snore(k,m,{q='s',g=1,when=0,pan=0,dur}={}){const b=AU['i_'+k];if(!b||AU.mute)return;m=fold(k,m);let L=AU.I[k][q];if(!L||!L.length)L=AU.I[k].s;let j=L[0];for(const x of L)if(Math.abs(x[0]-m)<Math.abs(j[0]-m))j=x;const r=2**((m-j[0])/12),w=when||now(),s=src(b,w,j[1],dur?Math.min(dur*r,j[2]):j[2],r,g*AU.vol.sn,AU.sn,pan);if(dur&&dur*r<j[2]){const e=s.w+dur;s.n.gain.setValueAtTime(g*AU.vol.sn,Math.max(now(),e-.06));s.n.gain.linearRampToValueAtTime(.0001,e)}return s}
// 旋律用的打呼聲：每首歌一組，每顆音都錄在旋律真正的音高上，曲子才聽得出來
export const TU={n:0,j:null,b:null,tr(b){let r=0;for(const[x,t]of(this.j&&this.j.tr)||[])if(b>=x-1e-6)r=t;return r}}; // tr：這一段旋律整個移到哪個八度唱
export const loadTune=async n=>{for(let i=1;i<9;i++)if(i!==n)drop(`t${i}.mp3`);TU.n=0;TU.b=null;try{const[b,j]=await Promise.all([get(`t${n}.mp3`),json('tune.json')]);TU.b=b;TU.j=j[n];TU.n=n}catch(e){}}; // 載不到就用原本的樂器
// bend：長鼾唱到一半旋律動了就跟著滑過去 [[時間,差幾個半音]…]；跳太遠滑不過去的，先小聲讓別人唱
export function tune(l,m,{q='s',g=1,when=0,pan=0,dur,bend}={}){const J=TU.j;if(!TU.b||!J)return null;if(AU.mute)return{mute:1};let j=null,D=99;const see=(k,i,p)=>{for(const x of(J[k]||{})[i]||[]){const d=Math.abs(x[0]-m)+p;if(d<D){D=d;j=x}}};see(q,l,0);if(D>.4){see(q==='s'?'m':'s',l,.3);for(const i in J.s)see('s',i,.6)}if(!j)return null;
  const r=2**((m-j[0])/12),G=g*AU.vol.sn,W=Math.max(when||0,now());let len=dur?(dur+.07)*r:j[2],gl=G;if(bend&&dur){let p=W,k=r;len=0;for(const[w,d]of bend)if(Math.abs(d)<=5.1){const x=Math.max(p,w);len+=(x-p)*k;p=x;k=r*2**(d/12)}len+=Math.max(0,W+dur+.07-p)*k}
  const s=src(TU.b,W,j[1],Math.min(len,j[2]),r,G,AU.sn,pan);if(bend)for(const[w,d]of bend){const x=Math.max(w,s.w);if(Math.abs(d)<=5.1){s.s.playbackRate.setTargetAtTime(r*2**(d/12),x,.014);gl=G}else gl=G*.3;s.n.gain.setTargetAtTime(gl,x,.03)}
  if(dur&&len<j[2]){const e=s.w+dur;s.n.gain.setValueAtTime(gl,Math.max(now(),e-.02));s.n.gain.linearRampToValueAtTime(.0001,e+.06)}return s}
export const cut=(s,t=.05)=>{if(!s||!s.n)return;const n=now();s.n.gain.cancelScheduledValues(n);s.n.gain.setTargetAtTime(0,n,t/3);try{s.s.stop(n+t*2)}catch(e){}};
// ---- 音樂 ----
export const MU={on:false,t0:0,L:[],lv:[1,0,0]};
const SG=[1,.9,1.15,1.12,1.1,1.26,.8,1.28,.86];const mg=()=>.9*AU.vol.mus*(SG[MU.n]||1);
export const loadSong=async n=>{for(let i=1;i<9;i++)if(i!==n)for(const k of'ABC')drop(`s${i}_${k}.mp3`);MU.buf=null;MU.buf=await Promise.all(['A','B','C'].map(k=>get(`s${n}_${k}.mp3`)));MU.n=n;AU.mus.gain.value=mg()};
export function play(lead=.6,from=0){stop();const w=now()+lead;MU.t0=w-from;MU.L=MU.buf.map((b,i)=>{const s=src(b,w,.1+from,b.b.duration-b.o-.1-from-.01,1,MU.lv[i],AU.mus);return s});MU.on=true;sync(true)}
export function stop(f=.05){for(const s of MU.L){const n=now();s.n.gain.cancelScheduledValues(n);s.n.gain.setTargetAtTime(0,n,f/3);try{s.s.stop(n+f*2)}catch(e){}}MU.L=[];MU.on=false}
export function layers(a,b,c,t=.6){const v=[a,b,c];if(MU.lv.every((x,i)=>Math.abs(x-v[i])<.01))return;MU.lv=v;MU.L.forEach((s,i)=>s.n.gain.setTargetAtTime(v[i],now(),t/3))}
// 平滑時鐘：音訊時間一格一格跳，用效能時鐘內插
let k0=0,kp=0;
export function sync(f){const a=AU.ctx.currentTime,p=performance.now()/1000,e=a-p;if(f||Math.abs(e-k0)>.08||p-kp>1)k0=e;else k0+=(e-k0)*.06;kp=p}
const lat=()=>{const c=AU.ctx,o=c.outputLatency;return(o>0&&o<.4?o:(c.baseLatency||0)+.012)};
export const aud=(ts=performance.now())=>ts/1000+k0; // 瀏覽器時間 → 音訊時間
export const songT=ts=>AU.fake!=null?AU.fake-AU.off:aud(ts)-MU.t0-lat()-AU.off; // 耳朵聽到的歌曲時間
export const at=t=>MU.t0+t; // 歌曲時間 → 排程時間
// ---- 環境音、配音 ----
let am=null;export async function amb(k,g=1,f=1.2){if(am&&am.k===k){am.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),f/3);return}if(am){cut(am.s,f);am=null}if(!k)return;const q={k};am=q;const b=await get(`amb_${k}.mp3`);if(am!==q)return;const L=b.b.duration-b.o-.1-.24;q.s=src(b,now()+.05,.22,0,1,0,AU.amb,0,[.22,.22+(AMB[k]||Math.floor(L))]);q.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),f/3)}
const AMB={hut:12,train:9,barrack:10,home:10,hall:8,lib:10,store:10,cine:10,clinic:10};
export async function loadVoice(k){try{for(const q of'12345')if(q!==k&&k!=='0'){delete AU['v_'+q];drop(`v_${q}.mp3`)}if(!AU.V)AU.V=await json('vo.json');return AU['v_'+k]=await get(`v_${k}.mp3`)}catch(e){return null}} // 配音載不到也要能玩
export function voice(id,{g=1,pan=0,when=0}={}){let v=AU.V&&AU.V.L[id];if(!v||!AU.ctx)return null;if(!AU['v_'+v.f]&&AU.V.L[id+'@5'])v=AU.V.L[id+'@5'];const b=AU['v_'+v.f];if(!b)return{d:v.d,id,t0:now(),v};const s=AU.mute?null:src(b,when||now(),v.o,v.d,1,g*AU.vol.vo,AU.vo,pan);return{s,d:v.d,id,t0:(s?s.w:now()),v}}
// 選單用的輕音樂
let bm=null;export async function bgm(on,g=.42){if(!on){if(bm&&bm.s)cut(bm.s,.8);bm=null;return}if(bm)return;const q=bm={};const b=await get('credits.mp3').catch(()=>null);if(bm!==q||!b)return;q.s=src(b,now()+.05,.1,0,1,0,AU.lim,0,[.1,b.b.duration-b.o-.3]);q.s.n.gain.setTargetAtTime(g*AU.vol.mus,now(),.9)}
export function duck(a,t=.25){if(AU.mus)AU.mus.gain.setTargetAtTime(mg()*a,now(),t/3)}
export function hush(d,a=.60){if(!AU.sn)return;const n=now();for(const[x,v]of[[AU.sn,1],[AU.mus,mg()]]){x.gain.setTargetAtTime(v*a,n,.05);x.gain.setTargetAtTime(v,n+d,.12)}} // 有人講話的時候，音樂和旋律一起讓一下
export async function clip(u,off,lead=.1,g=1){const b=await get(u);return src(b,now()+lead,.1+off,b.b.duration-b.o-.1-off-.01,1,g*AU.vol.mus,AU.lim)}
export function pause(on){AU.paused=on;if(!AU.ctx)return;return on?AU.ctx.suspend():AU.ctx.resume().then(()=>sync(true))}
export function vols(){if(!AU.ctx)return;AU.mus.gain.value=mg()}
