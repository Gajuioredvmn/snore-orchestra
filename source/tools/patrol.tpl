<!doctype html>
<html lang="zh-Hant-TW">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>打呼交響樂團・第三樂章｜班長巡房</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@);font-display:swap}
*{box-sizing:border-box}
:root{font:16px/1.45 hun,system-ui,sans-serif;background:#17192d;color:#fff0d3}
body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100svh;padding:32px 20px;background:radial-gradient(ellipse at 12% 5%,#40426c,transparent 60%),radial-gradient(ellipse at 85% 90%,#1d4857,transparent 63%)}
h1,p{margin:0}button,a,input{font:inherit;cursor:pointer;touch-action:manipulation;color:inherit;min-height:44px;-webkit-tap-highlight-color:transparent}
button{padding:0;border:none;background:none}
svg{display:block;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #39aad5;outline-offset:2px}
main{display:grid;width:min(952px,100%);grid-template-columns:max(272px,30%) 1fr;grid-template-rows:auto auto auto;column-gap:36px;row-gap:22px;min-width:0}
header,nav,.controls,.controls button,#timing,.track,.track span,#detail,footer,#cast,a,.zoom{display:flex;align-items:center}
header{gap:16px;grid-column:2}
header img{width:86px;transform:rotate(-6deg);filter:drop-shadow(0 5px 4px #09092055)}
h1{font-size:clamp(26px,3.25vw,34px);letter-spacing:.03em}
header p{color:#c3d3ec;margin-top:2px}
#cast{margin-left:auto;padding-right:3px}
#cast img{margin-left:-7px;object-fit:cover;width:45px;aspect-ratio:1;border:2px solid #ffe9ba;border-radius:50%;box-shadow:0 4px 10px #0d0d2477;transform:rotate(8deg)}
#cast img:nth-child(odd){transform:rotate(-8deg) translateY(-5px)}
#shot{grid-column:1;grid-row:1/4;position:relative;overflow:hidden;border-radius:24px;border:4px solid #ffe9b0;box-shadow:0 5px #ba8f64,0 17px 40px #08072055}
#shot img{width:100%;height:100%;display:block;object-fit:cover;object-position:center bottom;position:absolute;inset:0}
.zoom{position:absolute;top:14px;left:50%;transform:translateX(-50%);gap:5px;font-size:14px;padding:4px 9px;color:#fff1d8;border:1px solid #ffe8b3b0;border-radius:24px;background:#10142cbb}
.zoom svg{width:16px}
#shot:hover .zoom{color:#28203a;background:#ffe6aa}
article{grid-column:2;position:relative;min-width:0;color:#382740;background:#fff0d3;padding:26px 28px 20px;border-radius:26px 20px;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a}
article:before{content:"";position:absolute;inset:9px;border:2px dashed #c78b6b91;border-radius:18px 13px;pointer-events:none}
nav{gap:8px}
nav button{flex:1;background:#fae6c6;border:1px solid #c3a27f;border-radius:14px;padding:9px 1px;line-height:1.35}
nav b{font-size:18px;letter-spacing:.025em}
nav small{display:block;font-size:14px;margin-top:2px}
nav [aria-pressed=true]{background:#354878;color:#fff5dc;border-color:#354878}
nav button:hover{outline:2px solid #cb9e77;outline-offset:1px}
#detail{gap:9px;justify-content:center;margin:14px 0;line-height:1.35;text-wrap:balance}
#detail img{width:36px;height:36px;border:1px solid #ac8e78;border-radius:50%}
[hidden]{display:none!important}
#board{background:#24243f;color:#e8e2f9;padding:14px 14px 4px;border-radius:16px;box-shadow:inset 0 0 0 2px #19162c}
.track{width:100%;color:var(--ink);gap:12px;padding:7px 11px 7px 6px;border-radius:10px;border:1px solid transparent}
.track+.track{margin-top:6px}
.track[aria-pressed=true]{background:#393c5c;border-color:var(--ink)}
.track:hover{background:#343454}
.track span{width:92px;padding:9px 0;flex:none;border-radius:8px;justify-content:center;gap:4px}
.track[aria-pressed=true] span{background:var(--ink);color:#201b35;font-weight:bold}
.track svg{width:17px;fill:currentColor;stroke:none;display:none}
.track[aria-pressed=true] svg{display:block}
canvas{flex:1;min-width:0;width:100%;height:54px}
#timing{gap:10px;padding:0 7px;font:14px/1.3 system-ui,sans-serif;font-variant-numeric:tabular-nums}
input{width:100%;min-width:0;margin:0;accent-color:#ffe2a2;touch-action:pan-y}
.controls{justify-content:center;gap:20px;margin:18px 0 12px}
.controls button{width:130px;justify-content:center;gap:6px;border-radius:12px;color:#55364a}
.controls svg{width:22px}
.controls button:hover,.controls [aria-pressed=true]{background:#f0d9b6}
.controls [aria-pressed=true]{color:#1b574f;box-shadow:inset 0 0 0 1px #317c70}
#play{width:56px;height:56px;flex:none;background:#382940;color:#fff0d3;border-radius:50%;box-shadow:0 4px #20162b}
#play:hover{background:#574161}
#play svg{width:29px;fill:currentColor;stroke:none}
#hint,#error{text-align:center;color:#775041;font-size:15px;text-wrap:balance}
#error{color:#9b3022}
footer{grid-column:2;justify-content:space-between;gap:14px;font-size:15px;color:#dedeee}
footer span{text-wrap:balance}
a{flex:none;text-decoration:none;justify-content:center;gap:7px;color:#31233a;background:#ffda86;border-radius:14px;box-shadow:0 4px #c69655;padding:10px 22px;font-size:18px;font-weight:bold}
a svg{width:19px}
a:hover{background:#ffe8af}
dialog{border:none;padding:0;max-width:95vw;max-height:96vh;border-radius:18px;overflow:hidden;background:#201b35;color:#fff0d3}
dialog::backdrop{background:#080921d9}
dialog img{display:block;max-width:94vw;max-height:93vh;max-height:93svh}
dialog button{position:absolute;right:8px;top:8px;background:#171831cb;border:1px solid #ffe9ba99;border-radius:50%;width:44px}
dialog svg{width:25px;margin:auto}
@media(max-width:925px){#cast{display:none}main{column-gap:22px}header img{width:76px}}
@media(min-width:741px) and (max-width:850px){article{padding:22px 21px 18px}footer{font-size:14px}a{padding:8px 12px;font-size:16px}.track span{width:76px}.controls{gap:8px}}
@media(max-width:740px){
 body{padding:11px 14px}
 main{display:flex;flex-direction:column;gap:10px;max-width:454px}
 header{gap:14px}header img{width:60px}header p{font-size:14px}h1{font-size:clamp(22px,5.8vw,26px)}
 #shot{width:100%;aspect-ratio:1.36;border:2px solid #ffe6aa;border-radius:18px;box-shadow:0 3px #ad855d}
 #shot img{object-position:center 96%}
 .zoom{top:5px;left:auto;right:7px;transform:none;padding:2px 8px;font-size:13px}
 article{padding:17px 18px 14px}article:before{inset:7px}
 nav{gap:5px}nav button{padding:6px 1px}nav b{font-size:16px}nav small{font-size:13px}
 #detail{font-size:15px;gap:8px;margin:8px 1px;min-height:41px}#detail img{width:34px;height:34px}
 #board{padding:8px 8px 1px}.track{gap:6px;padding:5px 6px 5px 3px}
 .track span{width:69px;font-size:15px;gap:2px}.track svg{width:14px}canvas{height:41px}
 #timing{gap:6px;font-size:13px;padding:0 3px}
 .controls{gap:8px;margin:10px 0 7px}.controls button{width:100px;font-size:15px;gap:4px}.controls svg{width:18px}
 #play{width:48px;height:48px}
 #hint,footer{font-size:14px}footer{margin:4px 1px 0;gap:8px}
 a{font-size:16px;padding:9px 14px}
}
@media(max-width:365px){
 body{padding:12px 8px}header{gap:8px}header img{width:54px}header p,nav small,#hint,footer{font-size:13px}
 article{padding:17px 14px 14px}nav b,.controls button,#detail{font-size:14px}
 .controls{gap:3px}.track span{width:62px;font-size:14px}a{padding:8px 10px;gap:4px}
}
</style>
<main>
<header>
 <img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團">
 <div><h1>第三樂章・班長巡房</h1><p>教召寢室　〈山大王的宮殿〉</p></div>
 <div id="cast" aria-hidden="true"><img src="data:image/webp;base64,@@HU@@" alt=""><img src="data:image/webp;base64,@@MENG@@" alt=""><img src="data:image/webp;base64,@@FANG@@" alt=""><img src="data:image/webp;base64,@@YAO@@" alt=""></div>
</header>
<button id="shot" aria-label="放大巡房畫面" aria-haspopup="dialog">
 <img src="data:image/png;base64,@@SHOT@@" alt="班長拿著手電筒照向床上的阿兵哥">
 <span class="zoom"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>放大</span>
</button>
<article>
<nav aria-label="選擇試聽樂段">
 <button><b>班長喊話</b><small></small></button>
 <button><b>姚亞磨牙</b><small></small></button>
 <button><b>全寢合奏</b><small></small></button>
</nav>
<div id="detail"><img src="data:image/webp;base64,@@YAN@@" alt=""><img src="data:image/webp;base64,@@YAO@@" alt="" hidden><img src="data:image/webp;base64,@@HU@@" alt="" hidden><p aria-live="polite"></p></div>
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
<p id="hint">點任一條波形，就能在同一拍切換版本。</p>
<p id="error" role="alert"></p>
</article>
<footer>
 <span>熟睡單人譜　模擬全中</span>
 <a href="./?v=finale-1#play-3">試玩第三關<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M2 8h13M9 2l6 6-6 6"/></svg></a>
</footer>
</main>
<dialog aria-label="第三關巡房畫面"><img alt="班長拿著手電筒照向床上的阿兵哥"><button aria-label="關閉大圖"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></dialog>
<script>
const {tracks,sections}=@@DATA@@;
const $=selector=>document.querySelector(selector);
const buttons=[...document.querySelectorAll('.track')],choices=[...$('nav').children];
const seek=$('input'),play=$('#play'),loop=$('#loop'),clock=t=>'0:'+t.toFixed(1).padStart(4,'0');
const dialog=$('dialog');
const portraits=[...document.querySelectorAll('#detail img')];
const still=matchMedia('(prefers-reduced-motion: reduce)');
$('#shot').onclick=()=>{
 $('dialog img').src=$('#shot img').src;
 dialog.showModal();
};
dialog.onclick=()=>dialog.close();
const tips=[
 '聽班長喊「我聽到了喔」，再聽床上的鼾聲怎麼接。',
 '聽姚亞來回磨牙，第 40 拍磨得長，第 48 拍磨得短。',
 '聽士兵們接力，低沉的呼嚕聲跟著高音一起跑。'
];
const hashes=['#call','#grind','#chorus'];
const currentSection=()=>Math.max(0,hashes.indexOf(location.hash));
let index=currentSection(),version=1,elapsed=0,repeat=true,context,buffers,audio=null,busy=false,token=0,raf;
let offset=0;
sections.forEach((s,i)=>{
 s.offset=offset;offset+=s.length;
 choices[i].querySelector('small').textContent=s.first+'–'+s.last+' 拍';
 choices[i].onclick=()=>{
  try{history.replaceState(null,'',hashes[i])}catch{}
  index=i;elapsed=0;start()
 };
});
function draw(){
 const {length,beats}=sections[index],ratio=elapsed/length;
 // The guide portrait responds to the selected take's actual loudness.
 if(!still.matches){
  const levels=tracks[version].levels[index];
  const level=levels[Math.min(levels.length-1,Math.floor(levels.length*ratio))]/100;
  portraits[index].style.boxShadow=audio?'0 0 0 '+(2+level*4)+'px #e2af66ac':'none';
 }
 seek.value=elapsed;
 $('#timing span').textContent=clock(elapsed);
 buttons.forEach((button,i)=>{
  const canvas=button.querySelector('canvas'),pen=canvas.getContext('2d');
  const {width:w,height:h}=canvas,levels=tracks[i].levels[index];
  pen.clearRect(0,0,w,h);
  pen.fillStyle='#fffcfa24';
  beats.forEach((t,j)=>pen.fillRect(w*t/length,0,j%4?1:3,h));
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
 if($('#detail p').textContent!==tips[index])$('#detail p').textContent=tips[index];
 portraits.forEach((img,i)=>img.hidden=i!==index);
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
addEventListener('hashchange',()=>{
 if(index===currentSection())return;
 index=currentSection();elapsed=0;
 if(audio||busy)start();else refresh()
});
addEventListener('keydown',e=>{
 if(e.code==='Space'&&e.target===document.body&&!dialog.open){
  e.preventDefault();play.click()
 }
});
resize();refresh();
</script>
</html>
