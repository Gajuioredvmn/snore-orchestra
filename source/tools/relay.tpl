<!doctype html><html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>打呼交響樂團・第四樂章　漏拍接唱試聽</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@);font-display:swap}
*{box-sizing:border-box}
:root{color:#ffefd1;background:#18172f;font:16px/1.5 hun,system-ui,sans-serif}
body{margin:0;min-height:100vh;min-height:100svh;display:grid;place-items:center;padding:32px 18px;background:radial-gradient(ellipse at 10% 20%,#393365,transparent 63%),radial-gradient(ellipse at 82% 88%,#24405b,transparent 60%)}
main{width:min(735px,100%);min-width:0}
button,input,a{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation;min-height:44px;-webkit-tap-highlight-color:transparent}
button{background:transparent;border:none;padding:0}
button:focus-visible,a:focus-visible,#roll:focus-within{outline:3px solid #44bbcf;outline-offset:2px}
h1,p{margin:0}
header,footer,.controls,.keys,.labels{display:flex;align-items:center}
header{gap:18px;margin:0 0 20px 3px}
header img{width:min(23%,105px);transform:rotate(-5deg);filter:drop-shadow(0 5px 3px #08081f66)}
h1{font-size:clamp(21px,4.5vw,32px);line-height:1.32;letter-spacing:.04em}
header p{color:#d5d5ed;margin-top:5px;text-wrap:balance}
article{color:#382740;position:relative;padding:28px 32px 25px;border-radius:26px 20px 26px 19px;background:#fff0d3;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a}
article:before{content:"";position:absolute;inset:9px;border:2px dashed #c78b6b91;border-radius:18px 13px;pointer-events:none}
#modes{display:flex;gap:8px}
#modes button{flex:1;border:1px solid #c3a27f;border-radius:15px;background:#fae6c6;color:#5d392b;padding:10px 4px;line-height:1.28}
#modes b{font-size:19px;letter-spacing:.03em}
#modes small{display:block;font-size:14px;margin-top:4px}
#modes button[aria-pressed=true]{background:#354878;color:#fff4d9;border-color:#354878}
#modes button:hover{outline:2px solid #be956e;outline-offset:1px}
#summary{margin:17px 0 14px;display:flex;align-items:center;justify-content:center;gap:15px;text-wrap:balance}
#gap{color:#8b3e29;font-weight:bold;font-size:22px;white-space:nowrap;letter-spacing:.035em}
#detail{padding-left:15px;border-left:1px solid #c6a17d;line-height:1.4}
#board{background:#252441;border-radius:14px;color:#ffebc9;box-shadow:inset 0 0 0 2px #130f2b;padding:13px 17px 12px 12px;--h:54px;--w:84px}
.keys{gap:8px}
#cast{flex:none;width:var(--w)}
#cast div{height:var(--h);display:flex;align-items:center;gap:8px;font-size:15px}
#cast img{width:42px;height:42px;display:block;object-fit:cover;border-radius:50%;border:2px solid #d4cae4a3;opacity:.73}
#cast .hit img{opacity:1;border-color:#ffdc7a;box-shadow:0 0 12px #ffcd5c77}
#cast .bass img{border-color:#76f8d2;box-shadow:0 0 12px #76f8d277}
#cast .miss img{opacity:1;border-color:#ff877b;box-shadow:0 0 12px #ff877b77}
@media(prefers-reduced-motion:no-preference){#cast img{transition:transform .09s}#cast .hit img{transform:translateY(-3px) rotate(-6deg)}}
#roll{position:relative;height:calc(4 * var(--h));flex:1;min-width:0}
canvas{display:block;width:100%;height:100%}
#roll input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;touch-action:pan-y}
.labels{justify-content:space-between;color:#d4cfe8;margin:8px 0 0 calc(var(--w) + 8px);border-top:1px solid #514b70;padding-top:8px;font-size:13px;font-variant-numeric:tabular-nums}
#legend{display:flex;justify-content:center;gap:14px;font-size:14px}
#legend i{display:inline-block;width:9px;height:9px;border-radius:100%;background:#ffda7b;margin-right:4px}
#legend span+span i{background:#74efd5;transform:rotate(45deg);border-radius:2px}
#legend b{color:#ff887e;font:700 17px/1 system-ui}
.controls{justify-content:center;gap:24px;margin:17px 0 11px}
.controls button{display:flex;gap:6px;align-items:center;justify-content:center;border-radius:12px;padding:0 10px;width:138px;line-height:1.3}
.controls svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.controls button:hover,.controls [aria-pressed=true]{background:#f0d9b6}
.controls [aria-pressed=true]{color:#1b574f;box-shadow:inset 0 0 0 1px #317c70}
#play{width:60px;height:60px;color:#fff2d0;box-shadow:0 4px #20162b;background:#362944;border-radius:50%;flex:none}
#play:hover{background:#504565}
#play svg{fill:currentColor;stroke:none;width:30px;height:30px}
#hint,#error{text-align:center;color:#735041;font-size:14px;text-wrap:balance}
#error{color:#9b3022}
footer{gap:10px;margin:18px 6px 0;justify-content:space-between;color:#cccbe6;font-size:14px;text-wrap:balance}
footer a{color:#ffe18d;display:flex;align-items:center;gap:5px;white-space:nowrap;text-decoration:none;font-size:16px}
footer a:hover{text-decoration:underline}
footer a[hidden]{display:none}
footer svg{width:16px;fill:currentColor}
@media(max-width:590px){
 body{padding:16px 12px 20px}
 header{gap:13px;margin-bottom:15px}header p{font-size:14px}
 article{padding:20px 18px 17px}article:before{inset:7px}
 #modes{gap:6px}#modes b{font-size:16px}#modes small{font-size:13px}
 #summary{gap:10px;margin:13px 3px}#detail{font-size:14px;padding-left:10px}
 #gap{font-size:19px}
 #board{padding:10px 9px 8px;--h:45px;--w:36px}
 #cast img{width:34px;height:34px}#cast span{display:none}
 .keys{gap:2px}.labels{margin:5px 2px 1px;padding-top:7px;font-size:12px}
 #legend{font-size:13px;gap:9px}
 .controls{gap:8px;margin:14px 0 11px}.controls button{font-size:14px;padding:0 4px;gap:4px}
 .controls svg{width:19px;height:19px}
 #play{width:52px;height:52px}
 #hint,footer{font-size:13px}footer{margin:16px 3px 0}footer a{font-size:15px}
}
@media(max-width:358px){
 body{padding:12px 8px}h1{font-size:19px}
 article{padding:19px 14px 16px}
 #gap{font-size:17px}#detail,#hint{font-size:13px}
 #modes b{font-size:15px}#modes small{font-size:12px}
 #legend{font-size:12px;gap:5px}
 .controls button{font-size:13px}
}
</style>
<main>
<header><img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團"><div><h1>第四樂章・誰來接唱？</h1><p>漏掉姊姊的長音，<wbr>下一隻羊要等多久？</p></div></header>
<article>
<div id="modes" role="group" aria-label="選擇演奏版本">
<button aria-pressed="false"><b>早期版</b><small>姊姊漏拍</small></button>
<button aria-pressed="true"><b>新版</b><small>姊姊漏拍</small></button>
<button aria-pressed="false"><b>新版</b><small>全家都按中</small></button>
</div>
<div id="summary" aria-live="polite"><span id="gap"></span><p id="detail"></p></div>
<div id="board">
<div class="keys">
<div id="cast">
<div><img src="data:image/webp;base64,@@BA@@" alt="爸爸"><span>爸爸</span></div>
<div><img src="data:image/webp;base64,@@MA@@" alt="媽媽"><span>媽媽</span></div>
<div><img src="data:image/webp;base64,@@JIE@@" alt="姊姊"><span>姊姊</span></div>
<div><img src="data:image/webp;base64,@@DOG@@" alt="狗狗"><span>狗狗</span></div>
</div>
<div id="roll"><canvas aria-hidden="true"></canvas><input type="range" min="0" step="0.001" aria-label="拖曳到要試聽的位置"></div>
</div>
<div class="labels">
<span id="time"></span>
<div id="legend"><span><i></i>旋律</span><span><i></i>伴奏</span><span id="miss"><b>×</b> 漏拍</span></div>
<span id="end"></span>
</div>
</div>
<div class="controls">
<button id="again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 4v6h6M4 10a8.6 8.6 0 1 1 .7 6"/></svg>重聽這拍</button>
<button id="play" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>
<button id="loop" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h14M7 22l-4-4 4-4m14-1v2a3 3 0 0 1-3 3H4"/></svg>循環播放</button>
</div>
<p id="hint">播放中切換版本，會從同一拍接著聽。</p>
<p id="error" role="alert"></p>
</article>
<footer><span>「熟睡」單人譜，模擬演奏約 7.5 秒。</span><a id="game" href="./?v=finale-1#relay" hidden>練習這一段<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 4h7v7h-2V7.4L8.4 17 7 15.6 16.6 6H13zM4 6h6v2H6v10h10v-4h2v6H4z"/></svg></a></footer>
</main>
<script>
const {tracks,old,current,grid,skip,start,duration}=@@DATA@@;
const $=q=>document.querySelector(q);
const marks=[...$('#modes').children],cast=[...$('#cast').children],seek=$('#roll input');
const play=$('#play'),canvas=$('canvas'),pen=canvas.getContext('2d');
const clock=t=>'0:'+t.toFixed(1).padStart(4,'0');
const clamp=t=>Math.max(0,Math.min(t,duration));
let mode=1,context,buffers,audio=null,loading=false,repeat=false,elapsed=0,raf,token=0;
$('#game').hidden=!/^https?:$/.test(location.protocol);
$('#end').textContent=clock(duration);
seek.max=duration;

function draw(){
 const score=mode?current:old;
 const w=canvas.clientWidth,h=canvas.clientHeight;
 const scale=Math.min(3,window.devicePixelRatio||1);
 if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
  canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
 }
 pen.setTransform(scale,0,0,scale,0,0);
 pen.clearRect(0,0,w,h);
 const r=Math.min(6,(w-18)/61),x=t=>9+t/duration*(w-18);
 const cursor=x(elapsed),line=(a,b,c,d,color,l=1)=>{
  pen.strokeStyle=color;pen.lineWidth=l;pen.lineCap='round';
  pen.beginPath();pen.moveTo(a,b);pen.lineTo(c,d);pen.stroke();
 };
 const circle=(x,y,r,color)=>{
  pen.fillStyle=color;pen.beginPath();pen.arc(x,y,r,0,2*Math.PI);pen.fill();
 };
 const focus=mode===2?'#ffdb7c':'#ff8a82';
 pen.fillStyle=focus+'20';pen.fillRect(x(skip)-r-3,0,r*2+6,h);
 for(const [i,t] of grid.entries())line(x(t),0,x(t),h,i%2?'#403c5d':'#544d72');
 for(let j=0;j<4;j++)line(0,h*(j+.5)/4,w,h*(j+.5)/4,'#5e5677');
 const lit=['','','',''];
 for(const [t,l,e,part,target] of score){
  const miss=target&&mode!==2;
  const active=elapsed>=t&&elapsed<Math.max(t+.225,e);
  if(active)lit[l]=miss?'miss':part?'hit bass':'hit';
  const a=x(t),b=h*(l+.5)/4,color=part?'#75ecd1':'#ffda7b';
  if(active)circle(a,b,r*2.35,(miss?focus:color)+'33');
  if(miss){
   const z=r*1.1;line(a-z,b-z,a+z,b+z,focus,2.7);line(a-z,b+z,a+z,b-z,focus,2.7);
  }else if(part){
   pen.save();pen.translate(a,b);pen.rotate(Math.PI/4);pen.fillStyle=color;pen.fillRect(-r*.85,-r*.85,r*1.7,r*1.7);pen.restore();
  }else{
   if(e>t)line(a,b,x(e),b,color,r*1.24);
   circle(a,b,r,color);
  }
 }
 cast.forEach((el,i)=>{if(el.className!==lit[i])el.className=lit[i]});
 line(cursor,1,cursor,h-1,'#fff7e6',1.5);circle(cursor,3,3,'#fff7e6');
 seek.value=elapsed;$('#time').textContent=clock(elapsed);
 seek.setAttribute('aria-valuetext',clock(elapsed)+' / '+clock(duration));
}
function refresh(){
 const playing=!!audio||loading;
 marks.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
 play.setAttribute('aria-label',playing?'暫停':'播放');
 $('#play path').setAttribute('d',playing?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2 22 12 5 22Z');
 $('#loop').setAttribute('aria-pressed',repeat);
 $('#miss').hidden=mode===2;
 const t=(mode?current:old).find(([b])=>b>skip)[0]-skip;
 $('#gap').textContent=mode===2?'全家合奏':t.toFixed(2)+' 秒後';
 $('#detail').textContent=['等媽媽的羊落下，點她接回旋律。','下一拍點爸爸，用低鼾接上。','按住姊姊的長音，另一手點爸爸的低音。'][mode];
 draw();
}
function tick(){
 if(!audio)return;
 elapsed=clamp(context.currentTime-audio.zero);
 draw();raf=requestAnimationFrame(tick);
}
function silence(){
 ++token;loading=false;
 cancelAnimationFrame(raf);
 if(!audio)return;
 for(const {src,g} of audio.nodes){
  src.onended=null;
  g.gain.cancelScheduledValues(context.currentTime);
  g.gain.setTargetAtTime(0,context.currentTime,.004);
  src.stop(context.currentTime+.022);
 }
 audio=null;
}
async function begin(){
 silence();
 if(elapsed>=duration-.01)elapsed=0;
 const stamp=token;
 loading=true;$('#error').textContent='';refresh();
 try{
  context??=new (window.AudioContext||window.webkitAudioContext)();
  await context.resume();
  buffers??=Promise.all(tracks.map(mp3=>{
   const raw=atob(mp3),bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   return context.decodeAudioData(bytes.buffer);
  }));
  const layers=await buffers;
  if(stamp!==token)return;
  const when=context.currentTime+.018;
  const nodes=layers.map((buffer,i)=>{
   const src=context.createBufferSource(),g=context.createGain();
   src.buffer=buffer;g.gain.value=mode===i?1:0;
   src.connect(g);g.connect(context.destination);
   src.start(when,elapsed,duration-elapsed);
   return {src,g};
  });
  audio={zero:when-elapsed,nodes};loading=false;
  nodes[0].src.onended=()=>{
   if(stamp!==token)return;
   cancelAnimationFrame(raf);audio=null;elapsed=duration;
   if(repeat)begin();else refresh();
  };
  refresh();tick();
 }catch(e){
  if(stamp!==token)return;
  buffers=null;silence();
  $('#error').textContent='無法播放，請使用較新版本的 Safari 或 Chrome 再試一次。';
  refresh();
 }
}
marks.forEach((btn,i)=>btn.onclick=()=>{
 mode=i;
 if(!audio){if(!loading)begin();else refresh();return}
 for(const [k,{g}] of audio.nodes.entries()){
  g.gain.cancelScheduledValues(context.currentTime);
  g.gain.setTargetAtTime(k===i?1:0,context.currentTime,.006);
 }
 refresh();
});
play.onclick=()=>{
 if(audio||loading){silence();refresh()}else begin();
};
$('#again').onclick=()=>{elapsed=start;begin()};
$('#loop').onclick=()=>{repeat=!repeat;refresh()};
let scrubbing=false;
seek.oninput=()=>{
 if(audio||loading){scrubbing=true;silence()}
 elapsed=Number(seek.value);draw();
};
seek.onchange=()=>{
 if(scrubbing&&elapsed<duration-.01)begin();else refresh();
 scrubbing=false;
};
window.addEventListener('resize',draw);
window.addEventListener('pagehide',()=>{silence();refresh()});
refresh();
</script>
</html>
