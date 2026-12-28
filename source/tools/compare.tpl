<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>打呼交響樂團 · 同一段，三種聲音</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@)}
*{box-sizing:border-box}
:root{font-family:hun,system-ui,sans-serif;color:#ffefd1;background:#16152e;font-size:16px;line-height:1.5}
body{margin:0;min-height:100vh;padding:clamp(16px,5vh,65px) 18px 36px;background:radial-gradient(ellipse at 14% 20%,#353058 0%,transparent 60%),radial-gradient(ellipse at 88% 96%,#28395b,transparent 58%);display:grid;place-items:center}
button,input{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}button{border:none;background:transparent;padding:0;-webkit-tap-highlight-color:transparent}button:focus-visible,input:focus-visible{outline:3px solid #53c6ee;outline-offset:3px}
main{width:min(875px,100%);min-width:0}
header{display:flex;align-items:center;gap:25px;margin:0 0 24px}
header img{width:119px;transform:rotate(-5deg);filter:drop-shadow(0 5px 3px #08081f66)}
h1,h2,p{margin:0}
h1{font-size:clamp(23px,4vw,32px);font-weight:600;letter-spacing:.05em}
header p{font-size:15px;color:#d7d6ec;margin-top:4px}
.columns{display:grid;grid-template-columns:1.15fr 1fr;gap:32px;align-items:center}
article{scroll-margin-top:13px; position:relative;text-align:center;background:#fff0d3;color:#32233b;padding:24px 30px 22px;border-radius:26px 20px 26px 19px;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a;min-width:0}
article:before{content:"";position:absolute;inset:9px;border:2px dashed #c78b6b91;border-radius:18px 13px;pointer-events:none}
#cast{display:flex;justify-content:center;isolation:isolate;margin:4px 0 17px;min-height:58px}
#cast img{width:21%;height:auto;aspect-ratio:1;object-fit:cover;border:3px solid #fff8e6;box-shadow:0 3px 8px #56280b40;border-radius:50%;transform:rotate(-7deg)}
#cast img+img{margin-left:-9px}#cast img:nth-child(even){transform:rotate(7deg) translateY(5px)}
#artist{font-size:15px;color:#8b513b;letter-spacing:.08em}
h2{font-size:clamp(24px,3.4vw,30px);line-height:1.35;margin:5px 0 10px}
nav{display:flex;flex-direction:column;gap:4px;min-width:0}
nav button{display:flex;gap:12px;align-items:center;min-height:57px;padding:8px 13px;text-align:left;border-radius:13px;color:#fdf1d8;border:1px solid transparent}
nav button[aria-pressed=true]{background:#474569;border-color:#e9c38d;color:#ffde8a}
nav button:not([aria-pressed=true]):hover{background:#ffffff0d}
nav button small{font:600 13px system-ui;color:#b7b8d6;font-variant-numeric:tabular-nums;letter-spacing:.04em}
nav button img{width:40px;height:40px;border-radius:50%}
nav button span{flex:auto;font-size:17px}
nav button i{font-size:13px;color:#cccde6;font-style:normal}
nav button[aria-pressed=true] i,nav button[aria-pressed=true] small{color:#ffde8a}
footer{margin:25px 0 0;text-align:center;color:#c2c2d9;font-size:14px}
[hidden]{display:none!important}br.mobile{display:none}
body{padding-top:clamp(16px,4vh,48px)}
#state{display:inline-flex;align-items:center;gap:7px;margin:0 auto 12px;background:#d9e3fc;color:#2d487c;padding:4px 15px;font-size:15px;border-radius:26px}
#state:before{content:"";background:currentColor;border-radius:50%;width:8px;height:8px}
#state[data-step="1"]{background:#ffdb93;color:#79441c}
#state[data-step="2"]{background:#bddfc9;color:#235a48}
#cast img{width:20%;max-width:74px}
#seek{position:relative;height:45px;width:100%}
#seek input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;touch-action:pan-y}
#seek:focus-within{outline:2px solid #4086a9;border-radius:6px}
#wave{width:100%;height:100%;display:block}
#timing,nav time,#marks time{font:600 13px system-ui;font-variant-numeric:tabular-nums}
#timing{display:flex;justify-content:space-between;color:#674957}
.controls,#marks{display:flex;align-items:center;justify-content:center;gap:15px}
.controls button{display:grid;place-items:center;border-radius:50%;width:47px;height:47px;color:#342545}
.controls svg{width:24px;height:24px;fill:currentColor}
.controls button:hover{background:#f2d9b7}
#play{background:#352946;width:60px;height:60px;color:#fff0d3;box-shadow:0 4px #20162b}
#play:hover{background:#524064}
#play svg{width:28px;height:28px}
#game{display:inline-flex;align-items:center;gap:6px;margin:15px 0 0;padding:4px 8px;color:#99402d;font-size:16px;text-decoration:none}
#game:hover{text-decoration:underline}
nav time{color:#cac9e6;font-weight:400}
nav button[aria-pressed=true] time{color:#ffde8a}
nav img{object-fit:cover}
nav span i{display:block}
nav button{min-height:62px}
footer{line-height:1.7;text-wrap:balance}
#error{font-size:14px;color:#98231b}
@media(max-width:760px){
 main{max-width:480px}.columns{display:block}
 nav{margin-top:24px;gap:1px}header{gap:14px;margin-bottom:17px}
 header img{width:24%}header p{font-size:14px}
 article{padding:22px 23px 17px}
 #cast img{width:19%}#cast{margin:0 0 12px;min-height:0}
 footer .mobile{display:block}#artist{font-size:14px;letter-spacing:.03em}
 #marks button{font-size:15px}#marks{margin-top:15px;gap:5px}
 #state{margin-bottom:7px}
 .controls{margin-top:-6px}
 nav button{padding:6px 10px;min-height:52px}
 footer{margin:20px 4px 0}
}
@media(max-width:390px){body{padding:14px 12px 25px}nav button{gap:10px}nav button span{font-size:16px}}
@media(max-width:345px){header p{font-size:13px}article{padding:22px 18px 18px}#marks button{font-size:14px}h2{font-size:22px}}
#marks{gap:8px;margin:17px 0 16px}
#marks button{display:grid;place-items:center;gap:5px;flex:1;min-height:74px;padding:10px 3px;border:1px solid #b99874;color:#5d372b;background:#f8e4c3;font-size:17px;border-radius:14px;line-height:1.28}
#marks button svg{width:19px;height:19px;fill:currentColor}
#marks button[aria-pressed=true]{background:#354878;color:#fff6e1;border-color:#354878}
#marks button:nth-child(2)[aria-pressed=true]{background:#8a471c;border-color:#8a471c}
#marks button:nth-child(3)[aria-pressed=true]{background:#245f52;border-color:#245f52}
#marks button:active,.controls button:active{transform:translateY(2px)}
#marks button:hover{outline:2px solid #bc916f;outline-offset:1px}
#state{margin:0 0 3px;font-size:15px}
#state.idle:before{opacity:.4}
#sequence,#passages button{border:1px solid #b89478;border-radius:12px;color:#6a392a;padding:8px 14px;font-size:15px;min-height:42px}
#sequence{display:inline-flex;align-items:center;gap:8px}
#sequence svg{width:20px;height:20px;fill:currentColor}
#sequence[aria-pressed=true],#passages button[aria-pressed=true]{background:#493456;color:#fff6e2;border-color:#493456}
#sequence:hover,#passages button:hover{box-shadow:0 1px 3px #74432388}
#passages{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 auto 14px}
#passages button{padding:5px 14px}
#passages button[aria-pressed=false]{background:#fff8e7}
#actions{display:flex;align-items:center;justify-content:space-evenly;flex-wrap:wrap;gap:8px;margin-top:20px}
#game{margin:0}
#seek{margin-top:5px}
#timing{margin-bottom:-3px}
#artist{letter-spacing:0}
header p{line-height:1.55}
h2{font-weight:600}
footer span{display:block}
@media(max-width:760px){
 #marks{margin:12px 0 11px;gap:6px}#marks button{min-height:59px;font-size:16px;padding:8px 3px;gap:3px}
 #marks button svg{width:16px;height:16px}
 #cast img{max-width:62px}
 header img{max-width:108px}
 .controls{margin-top:-5px}#play{width:52px;height:52px}
 #actions{margin-top:15px}#sequence,#game{font-size:15px}
 #seek{height:40px}
 header p{font-size:14px}
}
@media(max-width:365px){#actions{gap:3px}#sequence{padding:7px 9px}#game{padding:3px}#marks button{font-size:15px}#artist{font-size:13px}}
@media(prefers-reduced-motion:no-preference){#cast img{transition:transform .13s}.active #cast img:nth-child(even){transform:translateY(1px) rotate(5deg)}.active #cast img:nth-child(odd){transform:translateY(-3px) rotate(-5deg)}}
</style>
<main>
<header><img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團"><div><h1>同一段，三種聲音</h1><p>點選版本，從同一句開頭聽起。<br>也可以讓三個版本依序播放。</p></div></header>
<div class="columns">
<article>
<div id="cast"></div>
<div id="artist"></div><h2 aria-live="polite"></h2>
<div id="passages" role="group" aria-label="選擇樂段" hidden><button>開場・暴風雨</button><button>尾聲・疾馳</button></div>
<div id="marks" role="group" aria-label="從頭播放這個版本">
<button>原曲</button><button>上一版</button><button>新版打呼</button>
</div>
<div id="state" role="status"></div>
<div id="seek"><canvas width="840" height="90" id="wave"></canvas><input type="range" min="0" step="0.01" value="0" aria-label="播放位置"></div>
<div id="timing"><span>0:00</span><span></span></div>
<div class="controls">
<button id="prev" aria-label="上一首"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h3v16H4zM20 3v18L7 12Z"/></svg></button>
<button id="play" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg></button>
<button id="next" aria-label="下一首"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 4h3v16h-3zM4 3v18l13-9Z"/></svg></button>
</div>
<div id="actions">
<button id="sequence" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h19v2H2zM2 10h12v2H2zM2 16h9v2H2zM16 13l7 4-7 4z"/></svg><span>依序聽三版</span></button>
<a id="game" hidden>試玩這一關<svg viewBox="0 0 18 16" width="18" height="16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M2 8h13M9 2l6 6-6 6"/></svg></a>
</div>
<p id="error" role="alert"></p>
</article>
<nav aria-label="選曲"></nav>
</div>
<footer><span id="credit">「原曲」取自遊戲的管弦樂編曲。</span>正式玩時，管弦樂只在標題卡出現，演奏時按準才會唱出旋律。<span>兩版打呼都由模擬玩家演奏「熟睡」單人譜。同一組片段已調整到相近音量。</span> <a hidden id="march" href="./march.html?v=finale-1" style="color:#ffdc96;text-underline-offset:.22em">分開聽第四關聲部</a></footer>
</main>
<script>
const songs=@@SONGS@@;
const $=q=>document.querySelector(q),nav=$('nav'),play=$('#play'),seek=$('#seek input'),pen=$('#wave').getContext('2d'),state=$('#state'),game=$('#game');
const audio=new Audio(),seq=$('#sequence'),passages=$('#passages'),marks=[...$('#marks').children];
const names=marks.map(b=>b.textContent);
const clock=t=>'0:'+t.toFixed(1).padStart(4,'0');
const face=k=>'<img src="data:image/webp;base64,'+k+'" alt="">';
const selected=()=>/^#[1-8]$/.test(location.hash)?Number(location.hash[1])-1:3;
let idx=-1,mode=0,part=0,queue=false,url,raf,epoch=0;
function segment(){return songs[idx].sections[part]}
function draw(){
 const s=segment(),t=Math.min(s.seconds,audio.currentTime),fraction=t/s.seconds;
 seek.value=t;
 seek.setAttribute('aria-valuetext',clock(t)+' / '+clock(s.seconds));
 $('#timing span').textContent=clock(t);
 pen.clearRect(0,0,840,90);
 const wave=s.tracks[mode].wave;
 wave.forEach((h,i)=>{
  pen.fillStyle=i<fraction*wave.length?['#38497e','#944f22','#28745e'][mode]:'#b18b71';
  pen.beginPath();if(pen.roundRect)pen.roundRect(i*10,45-h,6,2*h,3);else pen.rect(i*10,45-h,6,2*h);pen.fill();
 });
 pen.fillStyle='#692d25';pen.fillRect(fraction*834,2,5,86);
}
function refresh(){
 cancelAnimationFrame(raf);
 const on=!audio.paused;
 play.setAttribute('aria-label',on?'暫停':'播放');
 $('#play path').setAttribute('d',on?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2 22 12 5 22Z');
 seq.setAttribute('aria-pressed',queue);
 seq.querySelector('span').textContent=queue?'取消連播':'依序聽三版';
 $('article').classList.toggle('active',on);
 state.classList.toggle('idle',!on);
 state.dataset.step=mode;
 state.textContent=(queue?(mode+1)+' / 3　':'')+names[mode]+'　'+(on?'播放中':audio.ended?'已播完':audio.currentTime>.005?'已暫停':'準備試聽');
 function frame(){draw();if(!audio.paused)raf=requestAnimationFrame(frame)}
 frame();
}
function start(){
 const request=++epoch;
 $('#error').textContent='';
 audio.play().catch(e=>{
  if(request!==epoch)return;
  if(e.name!=='AbortError')$('#error').textContent='請按播放鍵，或改用 Safari 或 Chrome 開啟。';
  refresh();
 });
}
function take(version,run=true,chain=false){
 ++epoch;audio.pause();queue=chain;mode=version;
 const demo=idx===6&&part===1;
 names[0]=demo?'原譜示範':'原曲';
 marks[0].lastChild.textContent=names[0];
 $('#credit').textContent=demo?'「疾馳」依遊戲原譜重奏弦樂，供旋律對照。':'「原曲」取自遊戲的管弦樂編曲。';
 const s=segment(),raw=atob(s.tracks[mode].mp3),bytes=new Uint8Array(raw.length);
 for(let k=0;k<raw.length;k++)bytes[k]=raw.charCodeAt(k);
 if(url) URL.revokeObjectURL(url);
 url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
 audio.src=url;audio.load();
 seek.max=s.seconds;
 nav.children[idx].querySelector('time').textContent=s.seconds.toFixed(1)+' 秒';
 $('#timing span:last-child').textContent=clock(s.seconds);
 $('#error').textContent='';
 marks.forEach((b,j)=>b.setAttribute('aria-pressed',mode===j));
 [...passages.children].forEach((b,j)=>b.setAttribute('aria-pressed',part===j));
 refresh();if(run)start();
}
function select(i,run){
 idx=(i+songs.length)%songs.length;part=0;
 const s=songs[idx];
 $('#artist').textContent=s.author+'　·　'+s.place;
 $('h2').textContent=s.title;
 $('#cast').innerHTML=s.cast.map(face).join('');
 passages.hidden=s.sections.length===1;
 game.hidden=!/^https?:$/.test(location.protocol);
 game.href='./?v=finale-1#play-'+(idx+1);
 $('#march').hidden=game.hidden||idx!==3;
 [...nav.children].forEach((b,k)=>{b.setAttribute('aria-pressed',idx===k);b.querySelector('time').textContent=songs[k].sections[0].seconds.toFixed(1)+' 秒'});
 if(location.hash!=='#'+(idx+1)){
  try{history.replaceState(null,'','#'+(idx+1))}catch(e){location.hash=idx+1}
 }
 take(mode,run);
}
marks.forEach((b,j)=>{
 b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2 22 12 5 22Z"/></svg>');
 b.onclick=()=>take(j);
});
[...passages.children].forEach((b,j)=>b.onclick=()=>{part=j;take(j?2:mode)});
songs.forEach((s,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<small>0'+(i+1)+'</small>'+face(s.cast[0])+'<span>'+s.title+'<i>'+s.place+'</i></span><time>'+s.sections[0].seconds.toFixed(1)+' 秒</time>';
 b.onclick=()=>{select(i,true);if(matchMedia('(max-width:760px)').matches)$('article').scrollIntoView({block:'nearest'})};
 nav.append(b);
});
audio.onplay=audio.onpause=refresh;
audio.onseeked=audio.onloadedmetadata=refresh;
audio.onended=()=>{if(queue&&mode<2)take(mode+1,true,true);else{queue=false;refresh()}};
seek.oninput=()=>{audio.currentTime=Number(seek.value);draw()};
play.onclick=()=>audio.paused?start():audio.pause();
seq.onclick=()=>{if(queue){queue=false;audio.pause();refresh()}else take(0,true,true)};
$('#next').onclick=()=>select(idx+1,true);
$('#prev').onclick=()=>select(idx-1,true);
addEventListener('hashchange',()=>{if(selected()!==idx)select(selected(),!audio.paused)});
select(selected(),false);
</script></html>
