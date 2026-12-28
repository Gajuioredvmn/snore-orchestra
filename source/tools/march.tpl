<!doctype html><html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>打呼交響樂團 · 第四樂章　全家變奏曲</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@);font-display:swap}
*{box-sizing:border-box}
:root{font-family:hun,system-ui,sans-serif;color:#ffefd1;background:#16152e;font-size:16px;line-height:1.5}
body{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:clamp(24px,5vh,60px) 24px 32px;background:radial-gradient(ellipse at 16% 17%,#373161 0%,transparent 65%),radial-gradient(ellipse at 90% 92%,#283c5d,transparent 52%)}
main{width:min(890px,100%);min-width:0}
button,input{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:44px}
button{border:0;background:transparent;padding:0;-webkit-tap-highlight-color:transparent}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #61dcec;outline-offset:3px}
h1,h2,p{margin:0}
header{display:flex;align-items:center;gap:24px;margin-bottom:27px}
header img{width:114px;transform:rotate(-5deg);filter:drop-shadow(0 5px 3px #08081f66)}
h1{font-size:clamp(22px,3.7vw,32px);font-weight:600;letter-spacing:.04em}
header p{text-wrap:balance;color:#d6d4eb;font-size:16px;margin-top:3px}
.columns{display:grid;grid-template-columns:1.15fr 1fr;gap:32px;align-items:center}
article{isolation:isolate;position:relative;text-align:center;background:#fff0d3;color:#32233b;padding:27px 31px 24px;border-radius:26px 20px 26px 19px;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a;min-width:0;scroll-margin-top:12px;--ink:#354878}
article:before{content:"";position:absolute;inset:9px;border:2px dashed #c78b6b91;border-radius:18px 13px;pointer-events:none}
article[data-mode="1"]{--ink:#89461b}
article[data-mode="2"]{--ink:#216153}
#cast{display:flex;justify-content:center;margin:0 0 17px}
#cast img{width:20%;max-width:76px;height:auto;aspect-ratio:1;object-fit:cover;border:3px solid #fff8e6;box-shadow:0 3px 8px #56280b40;border-radius:50%;transform:rotate(-7deg)}
#cast img+img{margin-left:-9px}
#cast img:nth-child(even){transform:rotate(7deg) translateY(5px)}
@media(prefers-reduced-motion:no-preference){#cast img{transition:transform .2s}.active #cast img:nth-child(even){transform:rotate(10deg)}.active #cast img:nth-child(odd){transform:translateY(-4px) rotate(-10deg)}}
#step{font-size:14px;color:#8c4c31;letter-spacing:.12em}
h2{font-size:clamp(23px,3.1vw,30px);line-height:1.35;margin:3px 0 13px}
#marks{display:flex;gap:7px}
#marks button{flex:1;display:grid;place-items:center;gap:5px;border:1px solid #b99874;color:#5d372b;background:#f8e4c3;font-size:17px;min-height:70px;border-radius:14px;line-height:1.25;padding:8px 0}
#marks svg{width:23px;height:21px;fill:currentColor}
#marks [aria-pressed=true]{background:var(--ink);color:#fff6e1;border-color:var(--ink)}
#marks button:hover{outline:2px solid #bc916f;outline-offset:1px}
#tip{font-size:14px;color:#715043;margin:11px 0 6px}
#seek{position:relative;width:100%;height:46px;cursor:pointer}
#seek input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;touch-action:pan-y}
#seek:focus-within{outline:2px solid #4086a9;border-radius:6px}
canvas{width:100%;height:100%;display:block}
#timing{display:flex;justify-content:space-between;align-items:center;color:#674957;font:600 13px system-ui;font-variant-numeric:tabular-nums}
#status{font:14px hun,system-ui;color:var(--ink)}
.controls{display:flex;align-items:center;justify-content:center;gap:19px;margin-top:6px}
.controls button{display:grid;place-items:center;border-radius:50%;width:48px;height:48px;color:#342545}
.controls svg{width:25px;height:25px;fill:currentColor}
.controls button:hover{background:#f2d9b7}
#play{background:#352946;width:61px;height:61px;color:#fff0d3;box-shadow:0 4px #20162b}
#play:hover{background:#524064}
#play svg{width:29px;height:29px}
#actions{display:flex;align-items:center;justify-content:space-evenly;flex-wrap:wrap;gap:6px;margin-top:19px}
#sequence,#game{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #b89478;border-radius:12px;color:#6a392a;padding:7px 12px;font-size:16px;min-height:44px}
#game{border:0;color:#99402d;text-decoration:none;padding:6px}
#game:hover{text-decoration:underline}
#game[hidden]{display:none}
#sequence[aria-pressed=true]{background:#493456;color:#fff6e2;border-color:#493456}
#sequence svg{width:20px;height:20px;fill:currentColor}
#error{font-size:14px;color:#98231b;margin:0}
#error:not(:empty){margin-top:10px}
nav{display:grid;gap:8px;min-width:0}
nav button{display:flex;align-items:center;gap:17px;min-height:74px;text-align:left;padding:9px 16px;color:#fdf1d8;border:1px solid transparent;border-radius:15px}
nav button[aria-pressed=true]{background:#4b476b;color:#ffde8a;border-color:#e9c38d}
nav button:not([aria-pressed=true]):hover{background:#ffffff0d}
nav small{color:#c4c4e3;display:inline-block;width:3.25em;flex:none;font-size:15px}
nav [aria-pressed=true] small{color:inherit}
nav b{display:block;font-weight:500;font-size:20px;letter-spacing:.03em}
nav i{display:block;color:#d0cfe9;font:normal 14px/1.45 hun,system-ui}
nav [aria-pressed=true] i{color:#fff1d9}
nav svg{width:17px;flex:none;fill:currentColor;margin-left:auto}
aside p{display:flex;align-items:center;gap:14px;border-top:1px solid #9c94b671;margin:14px 8px 0;padding:19px 9px 0;color:#e8e6f9;font-size:15px;line-height:1.7}
aside strong{color:#8aecd9;font-weight:500}
aside p svg{width:39px;flex:none}
footer{text-align:center;margin:25px 8px 0;color:#c7c6df;font-size:14px;line-height:1.7;text-wrap:balance}
@media(max-width:820px){
 body{padding:15px 16px 24px}
 main{max-width:480px}
 header{gap:14px;margin-bottom:16px}
 header img{width:23%;max-width:90px}
 header p{font-size:14px;line-height:1.45}
 h1{font-size:clamp(19px,5.2vw,24px);letter-spacing:0}
 .columns{display:block}
 article{padding:21px 23px 16px}
 #cast{margin-bottom:11px}#cast img{max-width:61px}
 h2{margin:2px 0 10px}
 #marks button{min-height:58px;padding:6px 0;font-size:16px;gap:2px}
 #marks svg{height:19px}
 #tip{margin:7px 0 1px}
 #seek{height:44px}
 .controls{margin-top:1px}
 #play{width:52px;height:52px}
 #actions{margin-top:14px}
 #sequence,#game{font-size:15px}
 nav{margin-top:23px;gap:2px}
 nav button{min-height:60px;padding:7px 13px;gap:9px}
 nav b{font-size:18px}
 aside p{margin:10px 5px 0;padding:16px 4px 0}
 footer{margin-top:14px;font-size:13px}footer span{display:block}
}
@media(max-width:370px){body{padding:12px 10px 24px}header{gap:10px}header p{font-size:13px}#marks button{font-size:14px}article{padding:19px 19px 15px}#sequence,#game{font-size:14px}#sequence{padding:6px 9px}#tip{font-size:13px}nav button{gap:6px;padding:6px 8px}nav i{font-size:13px}nav small{font-size:14px}}
</style>
<main>
<header><img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團"><div><h1>第四樂章・全家變奏曲</h1><p>聽一家人用五種方式打呼，<wbr>合奏〈拉德茨基進行曲〉。</p></div></header>
<div class="columns">
<article data-mode="0">
<div id="cast"><img src="data:image/webp;base64,@@BA@@" alt="爸爸"><img src="data:image/webp;base64,@@MA@@" alt="媽媽"><img src="data:image/webp;base64,@@JIE@@" alt="姊姊"><img src="data:image/webp;base64,@@DOG@@" alt="狗狗"></div>
<p id="step"></p><h2 aria-live="polite"></h2>
<div id="marks" role="group" aria-label="選擇聲部">
<button aria-pressed="true"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M2 7h2v8H2zm4-5h2v18H6zm4 3h2v12h-2zm4-4h2v20h-2zm4 5h2v10h-2z"/></svg>一起聽</button>
<button aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c6 0 4 5 9 7v3c-3 0-5-2-7-4v10c0 5-10 7-10 2 0-4 5-5 8-4z"/></svg>主旋律</button>
<button aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l13-2v15c0 4-8 6-8 2 0-3 4-4 6-4V7l-9 1.5V19c0 4-8 6-8 2 0-3 4-4 6-4z"/></svg>低音與和弦</button>
</div>
<p id="tip">播放中切換聲部，會從同一拍接著聽。</p>
<div id="seek"><canvas width="860" height="92" aria-hidden="true"></canvas><input type="range" min="0" step="0.01" value="0" aria-label="這一段的播放位置"></div>
<div id="timing"><span></span><span id="status" role="status"></span><span></span></div>
<div class="controls">
<button id="prev" aria-label="上一段"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h3v16H4zM20 3v18L7 12Z"/></svg></button>
<button id="play" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>
<button id="next" aria-label="下一段"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 4h3v16h-3zM4 3v18l13-9Z"/></svg></button>
</div>
<div id="actions">
<button id="sequence" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h19v2H2zM2 10h12v2H2zM2 16h9v2H2zM16 13l7 4-7 4z"/></svg><span>連聽五段</span></button>
<a id="game" href="./?v=finale-1#play-4" hidden>試玩第四關<svg viewBox="0 0 18 16" width="18" height="16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 8h13M9 2l6 6-6 6"/></svg></a>
</div>
<p id="error" role="alert"></p>
</article>
<aside>
<nav aria-label="選擇樂段">
<button><small>主題</small><span><b>低鼾踏拍</b><i>聽低沉的呼嚕聲踩著重拍</i></span></button>
<button><small>變奏一</small><span><b>和弦接力</b><i>和弦接在主旋律的空隙裡</i></span></button>
<button><small>變奏二</small><span><b>低音跳進</b><i>低音一高一低，跳著往前走</i></span></button>
<button><small>變奏三</small><span><b>反拍</b><i>聽兩個重拍之間的短鼾聲</i></span></button>
<button><small>終曲</small><span><b>全家合奏</b><i>把旋律、低鼾與和弦疊起來</i></span></button>
</nav>
<p><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#82e6d1"/><path fill="#203449" d="M18 11l14-2v17c0 5-10 7-10 2 0-4 5-5 7-5v-8l-9 1.5V29c0 5-10 7-10 2 0-4 5-5 8-5z"/></svg><span>玩到第四關時，跟著<strong>青色小羊</strong>點鼻子，打出低音或和弦。兩隻一起到就同時點。</span></p>
</aside>
</div>
<footer>節錄自「熟睡」單人譜的模擬演奏。<span>「一起聽」含節拍、電視快報和莫哭的回應。分開聽時只留打呼聲。</span></footer>
</main>
<script>
const {tracks,lengths}=@@DATA@@;
const $=q=>document.querySelector(q);
const article=$('article'),statusEl=$('#status'),seq=$('#sequence'),play=$('#play'),seek=$('#seek input');
const marks=[...$('#marks').children],sections=[...$('nav').children];
const offsets=[0];
lengths.forEach(d=>offsets.push(offsets.at(-1)+d));
const clock=t=>'0:'+t.toFixed(1).padStart(4,'0');
const pen=$('canvas').getContext('2d');
const modeColors=['#354878','#89461b','#216153'];
let idx=0,mode=0,elapsed=0,queue=false,context,decoded,audio=null,busy=false,token=0,raf;
$('#game').hidden=!/^https?:$/.test(location.protocol);

function draw(){
 const t=Math.min(lengths[idx],Math.max(0,elapsed));
 const fraction=t/lengths[idx];
 seek.value=t;
 seek.setAttribute('aria-valuetext',clock(t)+' / '+clock(lengths[idx]));
 $('#timing span').textContent=clock(t);
 pen.clearRect(0,0,860,92);
 const wave=tracks[mode].shapes[idx];
 wave.forEach((h,i)=>{
  pen.fillStyle=i<fraction*wave.length?modeColors[mode]:'#b99571';
  pen.beginPath();
  if(pen.roundRect)pen.roundRect(i*10,46-h,6,2*h,3);
  else pen.rect(i*10,46-h,6,2*h);
  pen.fill();
 });
 pen.fillStyle='#692d25';pen.fillRect(856*fraction,3,4,86);
}
function refresh(){
 const on=!!audio||busy;
 article.classList.toggle('active',on);
 article.dataset.mode=mode;
 play.setAttribute('aria-label',on?'暫停':'播放');
 $('#play path').setAttribute('d',on?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2 22 12 5 22Z');
 seq.setAttribute('aria-pressed',queue);
 seq.querySelector('span').textContent=queue?'取消連播':'連聽五段';
 marks.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
 sections.forEach((b,i)=>b.setAttribute('aria-pressed',idx===i));
 const current=sections[idx];
 $('#step').textContent=current.querySelector('small').textContent+'　'+(idx+1)+' / 5';
 $('h2').textContent=current.querySelector('b').textContent;
 $('#timing span:last-child').textContent=clock(lengths[idx]);
 seek.max=lengths[idx];
 statusEl.textContent=busy?'準備中':on?(queue?'連播中':'播放中'):elapsed>=lengths[idx]-.001?'已播完':elapsed?'已暫停':'準備試聽';
 draw();
}
function tick(){
 if(!audio)return;
 const t=context.currentTime-audio.zero;
 if(queue&&idx<4&&t>=offsets[idx+1]){
  while(idx<4&&t>=offsets[idx+1])idx++;
  elapsed=t-offsets[idx];refresh();
 }else{elapsed=t-offsets[idx];draw()}
 raf=requestAnimationFrame(tick);
}
function silence(){
 ++token;busy=false;
 cancelAnimationFrame(raf);
 if(!audio)return;
 const take=audio;
 audio=null;
 for(const {src,g} of take.nodes){
  src.onended=null;
  g.gain.cancelScheduledValues(context.currentTime);
  g.gain.setTargetAtTime(0,context.currentTime,.004);
  src.stop(context.currentTime+.022);
 }
}
async function start(){
 silence();
 if(elapsed>=lengths[idx]-.01)elapsed=0;
 const epoch=token;
 busy=true;$('#error').textContent='';refresh();
 try{
  context??=new (window.AudioContext||window.webkitAudioContext)();
  await context.resume();
  decoded??=Promise.all(tracks.map(({mp3})=>{
   const raw=atob(mp3),bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   return context.decodeAudioData(bytes.buffer);
  }));
  const buffers=await decoded;
  if(epoch!==token)return;
  const from=offsets[idx]+elapsed,to=offsets[queue?5:idx+1],when=context.currentTime+.015;
  const nodes=buffers.map((buffer,i)=>{
   const src=context.createBufferSource(),g=context.createGain();
   src.buffer=buffer;g.gain.value=mode===i?1:0;
   src.connect(g);g.connect(context.destination);
   src.start(when,from,to-from);
   return {src,g};
  });
  audio={zero:when-from,nodes};busy=false;
  nodes[0].src.onended=()=>{
   if(epoch!==token)return;
   cancelAnimationFrame(raf);audio=null;
   if(queue)idx=4;
   queue=false;elapsed=lengths[idx];refresh();
  };
  refresh();tick();
 }catch(e){
  if(epoch!==token)return;
  decoded=null;silence();queue=false;
  $('#error').textContent='請用近期版本的 Safari 或 Chrome 再試一次。';refresh();
 }
}
function choose(i){
 silence();queue=false;idx=(i+5)%5;elapsed=0;start();
}
marks.forEach((btn,i)=>{
 btn.onclick=()=>{
  if(mode===i&&audio){elapsed=0;start();return}
  mode=i;
  if(!audio){if(!busy)start();else refresh();return}
  for(const [k,{g}] of audio.nodes.entries()){
   g.gain.cancelScheduledValues(context.currentTime);
   g.gain.setTargetAtTime(k===i?1:0,context.currentTime,.007);
  }
  refresh();
 };
});
sections.forEach((btn,i)=>{
 btn.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2 22 12 5 22Z"/></svg>');
 btn.onclick=()=>{choose(i);if(matchMedia('(max-width:820px)').matches)article.scrollIntoView({block:'nearest'})};
});
seek.oninput=()=>{
 const on=audio||busy;
 elapsed=Number(seek.value);if(on)start();else refresh();
};
play.onclick=()=>{if(audio||busy){silence();refresh()}else start()};
seq.onclick=()=>{if(queue){queue=false;silence();refresh()}else{idx=0;elapsed=0;queue=true;start()}};
$('#next').onclick=()=>choose(idx+1);
$('#prev').onclick=()=>choose(idx-1);
refresh();
</script></html>
