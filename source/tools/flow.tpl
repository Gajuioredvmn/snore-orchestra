<!doctype html>
<html lang="zh-Hant-TW">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>打呼交響樂團・第四樂章｜連音試聽</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@);font-display:swap}
*{box-sizing:border-box}
:root{font:16px/1.45 hun,system-ui,sans-serif;background:#191832;color:#fff0d3}
body{display:grid;place-items:center;min-height:100vh;min-height:100svh;margin:0;padding:26px 16px;background:radial-gradient(ellipse at 16% 0,#3d3668,transparent 65%),radial-gradient(ellipse at 95% 95%,#24455d,transparent 66%)}
main{width:min(704px,100%);min-width:0}
p,h1{margin:0}
button,input,a{font:inherit;cursor:pointer;touch-action:manipulation;color:inherit;min-height:44px;-webkit-tap-highlight-color:transparent}
button{padding:0;border:none;background:none}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #45b9cc;outline-offset:2px}
header,footer,nav,.controls,#timing,#cast,.controls button,footer a{display:flex;align-items:center}
header{gap:18px;margin-bottom:20px}
header>img{width:min(22%,104px);transform:rotate(-5deg);filter:drop-shadow(0 6px 4px #08081f66)}
h1{font-size:clamp(21px,4.6vw,32px);letter-spacing:.03em}
header p{color:#dbd8f0;margin-top:3px;text-wrap:balance}
#cast{margin-left:auto;padding-right:6px}
#cast img{width:50px;aspect-ratio:1;border:2px solid #ffe9ba;border-radius:50%;object-fit:cover;margin-left:-8px;box-shadow:0 4px 10px #0d0d2477}
#cast img:nth-child(odd){transform:translateY(-5px) rotate(-8deg)}
article{position:relative;color:#382740;background:#fff0d3;padding:28px 30px 20px;border-radius:26px 20px;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a}
article:before{content:"";position:absolute;inset:9px;border:2px dashed #c78b6b91;border-radius:18px 13px;pointer-events:none}
nav{gap:8px}
nav button{flex:1;background:#fae6c6;border:1px solid #c3a27f;border-radius:14px;padding:8px 1px;line-height:1.4}
nav b{font-size:18px;letter-spacing:.025em}
nav small{display:block;font-size:14px;margin-top:2px}
nav [aria-pressed=true]{background:#354878;color:#fff5dc;border-color:#354878}
nav button:hover{outline:2px solid #cb9e77;outline-offset:1px}
#detail{text-align:center;line-height:1.38;text-wrap:balance;margin:16px 0}
#board{background:#24223f;color:#e8e2f9;padding:14px 14px 4px;border-radius:16px;box-shadow:inset 0 0 0 2px #19162c}
.track{width:100%;display:flex;align-items:center;color:var(--ink);gap:12px;padding:7px 11px 7px 6px;border-radius:10px;border:1px solid transparent}
.track+.track{margin-top:6px}
.track[aria-pressed=true]{background:#393757;border-color:var(--ink)}
.track:hover{background:#343253}
.track span{width:92px;padding:9px 0;flex:none;border-radius:8px;display:flex;justify-content:center;align-items:center;gap:4px}
.track[aria-pressed=true] span{background:var(--ink);color:#201b35;font-weight:bold}
.track svg{width:17px;fill:currentColor;display:none}
.track[aria-pressed=true] svg{display:block}
canvas{flex:1;min-width:0;height:60px;width:100%}
#timing{gap:10px;padding:0 7px;font:14px/1.3 system-ui,sans-serif;font-variant-numeric:tabular-nums}
input{width:100%;min-width:0;margin:0;accent-color:#ffe2a2;touch-action:pan-y}
.controls{justify-content:center;gap:20px;margin:16px 0 12px}
.controls button{width:130px;justify-content:center;gap:6px;border-radius:12px;color:#55364a}
.controls svg{fill:none;width:22px;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.controls button:hover,.controls [aria-pressed=true]{background:#f0d9b6}
.controls [aria-pressed=true]{color:#1b574f;box-shadow:inset 0 0 0 1px #317c70}
#play{width:58px;height:58px;flex:none;background:#382940;color:#fff0d3;border-radius:50%;box-shadow:0 4px #20162b}
#play:hover{background:#574161}
#play svg{width:29px;fill:currentColor;stroke:none}
#hint,#error{text-align:center;color:#775041;font-size:15px;text-wrap:balance}
#error{color:#9b3022}
footer{justify-content:space-between;margin:18px 5px 0}
footer a{text-decoration:none;gap:5px;color:#ddd9f1}
footer a:last-child{color:#ffe18d}
footer a:hover{text-decoration:underline}
footer svg{width:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
@media(max-width:630px){
 body{padding:16px 12px 12px}
 header{gap:12px;margin-bottom:15px}header p{font-size:14px}#cast{display:none}
 article{padding:19px 18px 16px}article:before{inset:7px}
 nav{gap:5px}nav b{font-size:16px}nav small{font-size:13px}
 #detail{font-size:15px;margin:12px 2px}
 #board{padding:9px 8px 1px}.track{gap:6px;padding:6px 6px 6px 3px}
 .track span{width:69px;font-size:15px;gap:2px}.track svg{width:14px}canvas{height:52px}
 #timing{gap:6px;font-size:13px;padding:0 3px}
 .controls{gap:8px;margin:13px 0}.controls button{width:100px;font-size:15px;gap:4px}.controls svg{width:18px}
 #play{width:50px;height:50px}
 #hint,footer{font-size:14px}footer{margin:14px 2px 0}
}
@media(max-width:360px){
 body{padding:12px 8px}header{gap:7px}header p,nav small,#hint{font-size:13px}
 article{padding:17px 14px 14px}nav b,.controls button{font-size:14px}
 .controls{gap:3px}.track span{width:62px;font-size:14px}
}
</style>
<main>
<header>
 <img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團">
 <div><h1>第四樂章・連音試聽</h1><p>〈拉德茨基進行曲〉熟睡單人譜<br>兩版都按對每一拍，聽聽鼾聲怎麼接。</p></div>
 <div id="cast" aria-hidden="true"><img src="data:image/webp;base64,@@BA@@" alt=""><img src="data:image/webp;base64,@@MA@@" alt=""><img src="data:image/webp;base64,@@JIE@@" alt=""><img src="data:image/webp;base64,@@DOG@@" alt=""></div>
</header>
<article>
<nav aria-label="選擇試聽樂段">
 <button><b>短音接力</b><small></small></button>
 <button><b>長短交替</b><small></small></button>
 <button><b>低音接唱</b><small></small></button>
</nav>
<p id="detail" aria-live="polite"></p>
<div id="board" role="group" aria-label="點選一列試聽，波形顯示兩版音量起伏">
 <button class="track" style="--ink:#ffcf8c"><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 8h3v5H1zm5-5h3v14H6zm5 2h3v10h-3zm5 3h3v5h-3z"/></svg>上一版</span><canvas aria-hidden="true"></canvas></button>
 <button class="track" style="--ink:#82ebd4"><span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 8h3v5H1zm5-5h3v14H6zm5 2h3v10h-3zm5 3h3v5h-3z"/></svg>新版</span><canvas aria-hidden="true"></canvas></button>
 <div id="timing"><span></span><input type="range" min="0" step=".01" value="0" aria-label="樂段播放位置"><span></span></div>
</div>
<div class="controls">
 <button id="again"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5v6h6M4 11a8.5 8.5 0 1 1 2 7"/></svg>從頭聽</button>
 <button id="play" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>
 <button id="loop" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 2l4 4-4 4m4-4H8a5 5 0 0 0-5 5m5 11-4-4 4-4m-4 4h12a5 5 0 0 0 5-5"/></svg>重複播放</button>
</div>
<p id="hint">點「上一版」或「新版」，就能從同一拍切換試聽。</p>
<p id="error" role="alert"></p>
</article>
<footer>
 <a href="./?v=finale-1#relay">練習這段接唱</a>
 <a href="./?v=finale-1#play-4">試玩第四關<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M2 8h13M9 2l6 6-6 6"/></svg></a>
</footer>
</main>
<script>
const {tracks,sections}=@@DATA@@;
const $=selector=>document.querySelector(selector);
const buttons=[...document.querySelectorAll('.track')],choices=[...$('nav').children];
const seek=$('input'),play=$('#play'),loop=$('#loop'),clock=t=>'0:'+t.toFixed(1).padStart(4,'0');
const tips=[
 '聽姊姊連打兩個短音，再把旋律交給媽媽。',
 '爸爸和媽媽各拉一個長音，聽短短的和弦怎麼接進來。',
 '聽姊姊拉長的鼾聲，還有爸爸接進來的低音。'
];
let index=0,version=1,elapsed=0,repeat=true,context,buffers,audio=null,busy=false,token=0,raf;
let offset=0;
sections.forEach((s,i)=>{
 s.offset=offset;offset+=s.length;
 choices[i].querySelector('small').textContent=s.label;
 choices[i].onclick=()=>{index=i;elapsed=0;start()};
});
function draw(){
 const {length,grid}=sections[index],ratio=elapsed/length;
 seek.value=elapsed;
 $('#timing span').textContent=clock(elapsed);
 buttons.forEach((button,i)=>{
  const canvas=button.querySelector('canvas'),pen=canvas.getContext('2d');
  const {width:w,height:h}=canvas,levels=tracks[i].levels[index];
  pen.clearRect(0,0,w,h);
  pen.fillStyle='#fffcfa24';
  for(const t of grid)pen.fillRect(w*t/length,0,1,h);
  pen.fillStyle=button.style.getPropertyValue('--ink');
  const step=w/levels.length;
  levels.forEach((level,j)=>{
   pen.globalAlpha=(i===version?1:.64)*(j/levels.length<ratio?.65:1);
   const size=Math.max(1,h*level/100);
   pen.fillRect(step*j,(h-size)/2,Math.max(1,step*.78),size);
  });
  pen.globalAlpha=1;
  pen.fillStyle='#fff';
  pen.fillRect(Math.min(w-4,w*ratio),0,4,h);
 });
}
function refresh(){
 const on=!!audio||busy;
 play.setAttribute('aria-label',on?'暫停':'播放');
 $('#play path').setAttribute('d',on?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2 22 12 5 22Z');
 loop.setAttribute('aria-pressed',repeat);
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===version));
 choices.forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 $('#detail').textContent=tips[index];
 seek.max=sections[index].length;
 $('#timing span:last-child').textContent=clock(sections[index].length);
 draw();
}
function tick(){
 if(!audio)return;
 const {length}=sections[index],t=Math.max(0,context.currentTime-audio.zero);
 elapsed=repeat?t%length:Math.min(t,length);
 draw();raf=requestAnimationFrame(tick);
}
function silence(){
 token++;busy=false;cancelAnimationFrame(raf);
 if(!audio)return;
 const now=context.currentTime;
 for(const {src,gain} of audio.nodes){
  src.onended=null;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setTargetAtTime(0,now,.003);
  src.stop(now+.016);
 }
 audio=null;
}
async function start(){
 silence();
 const ticket=token,{offset,length}=sections[index];
 if(elapsed>=length-.005)elapsed=0;
 busy=true;$('#error').textContent='';refresh();
 try{
  context??=new (window.AudioContext||window.webkitAudioContext)();
  await context.resume();
  buffers??=Promise.all(tracks.map(({mp3})=>{
   const raw=atob(mp3),bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   return context.decodeAudioData(bytes.buffer);
  }));
  const decoded=await buffers;
  if(ticket!==token)return;
  // Keep both versions on a common sample clock, including across repeats.
  const when=context.currentTime+.016;
  const nodes=decoded.map((buffer,i)=>{
   const src=context.createBufferSource(),gain=context.createGain();
   src.buffer=buffer;src.loopStart=offset;src.loopEnd=offset+length;src.loop=repeat;
   src.connect(gain);gain.connect(context.destination);
   gain.gain.setValueAtTime(0,when);
   gain.gain.linearRampToValueAtTime(i===version?1:0,when+.005);
   src.start(when,offset+elapsed);
   if(!repeat)src.stop(when+length-elapsed);
   return {src,gain};
  });
  audio={nodes,zero:when-elapsed};busy=false;
  nodes[0].src.onended=()=>{
   if(ticket!==token)return;
   cancelAnimationFrame(raf);audio=null;elapsed=length;refresh();
  };
  refresh();tick();
 }catch(error){
  if(ticket!==token)return;
  buffers=null;silence();refresh();
  $('#error').textContent='無法播放，請用新版 Safari 或 Chrome 再試一次。';
 }
}
buttons.forEach((button,i)=>button.onclick=()=>{
 version=i;
 if(!audio){if(busy)refresh();else start();return}
 const now=context.currentTime;
 audio.nodes.forEach(({gain},k)=>{
  const value=gain.gain.value;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(value,now);
  gain.gain.linearRampToValueAtTime(i===k?1:0,now+.022);
 });
 refresh();
});
play.onclick=()=>{if(audio||busy){silence();refresh()}else start()};
$('#again').onclick=()=>{elapsed=0;start()};
loop.onclick=()=>{repeat=!repeat;if(audio)start();else refresh()};
let resume=false;
seek.oninput=()=>{
 if(audio||busy){resume=true;silence()}
 elapsed=Number(seek.value);refresh();
};
seek.onchange=()=>{if(resume){resume=false;start()}};
function resize(){
 for(const canvas of document.querySelectorAll('canvas')){
  canvas.width=canvas.clientWidth*2;canvas.height=canvas.clientHeight*2;
 }
 draw();
}
addEventListener('resize',resize);
resize();refresh();
</script>
</html>
