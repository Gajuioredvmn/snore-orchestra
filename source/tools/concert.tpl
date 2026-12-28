<!doctype html><html lang="zh-Hant"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>打呼交響樂團 · 深夜音樂會</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@)}
*{box-sizing:border-box}
:root{font-family:hun,system-ui,sans-serif;color:#ffefd1;background:#16152e;font-size:16px;line-height:1.5}
body{margin:0;min-height:100vh;padding:clamp(16px,5vh,65px) 18px 36px;background:radial-gradient(ellipse at 14% 20%,#353058 0%,transparent 60%),radial-gradient(ellipse at 88% 96%,#28395b,transparent 58%);display:grid;place-items:center}
button,input{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}button{border:none;background:transparent;padding:0;-webkit-tap-highlight-color:transparent}button:focus-visible,input:focus-visible{outline:3px solid #53c6ee;outline-offset:3px}
main{width:min(875px,100%);min-width:0}
header{display:flex;align-items:center;gap:25px;margin:0 0 24px}
header img{width:130px;transform:rotate(-5deg);filter:drop-shadow(0 5px 3px #08081f66)}
h1,h2,p{margin:0}
h1{font-size:clamp(23px,4vw,32px);font-weight:600;letter-spacing:.05em}
header p{font-size:15px;color:#d7d6ec;margin-top:4px}
.columns{display:grid;grid-template-columns:1.15fr 1fr;gap:32px;align-items:center}
article{position:relative;text-align:center;background:#fff0d3;color:#32233b;padding:24px 30px 22px;border-radius:26px 20px 26px 19px;box-shadow:0 6px #bf976e,0 15px 45px #0d0c244a;min-width:0}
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
footer{margin:27px 0 0;text-align:center;color:#c2c2d9;font-size:14px}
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
#marks{margin-top:21px;gap:8px}
#marks button{border-radius:12px;background:#eed8b5;flex:1;font-size:16px;line-height:1.3;padding:8px 0;color:#633929}
#marks button:hover{background:#e7ca9e}
#marks button[aria-pressed=true]{background:#453452;color:#ffedbf}
#marks button:last-child[aria-pressed=true]{background:#a84630;color:white}
#cast img{transition:transform .15s,box-shadow .15s}
#cast img.loose{transform:scale(1.16) rotate(10deg);box-shadow:0 0 0 4px #c84c24;z-index:2}
#state[data-step="3"]{background:#ffc7aa;color:#872610}
#marks time{display:block;font-weight:500;font-size:12px;margin-top:3px}
#spot{margin-top:13px;display:inline-flex;align-items:center;justify-content:center;gap:6px;
 color:#64322b;background:transparent;border:1px solid #c8a586;padding:7px 14px;border-radius:24px;font-size:15px}
#spot:hover{background:#f5dbb1}
#spot svg{fill:currentColor;width:14px;height:14px}
#game{display:inline-flex;align-items:center;gap:6px;margin:15px 0 0;padding:4px 8px;color:#99402d;font-size:16px;text-decoration:none}
#game:hover{text-decoration:underline}
nav time{color:#cac9e6;font-weight:400}
nav button[aria-pressed=true] time{color:#ffde8a}
nav img{object-fit:cover}
nav span i{display:block}
nav button{min-height:62px}
footer a{color:#ffd88c;text-underline-offset:.22em}footer{line-height:1.7;text-wrap:balance}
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
</style>
<main>
<header><img src="data:image/webp;base64,@@LOGO@@" alt="打呼交響樂團"><div><h1>深夜音樂會</h1><p>誰漏了拍，誰就會忍不住亂打呼。</p></div></header>
<div class="columns">
<article>
<div id="cast"></div>
<div id="artist"></div><h2 aria-live="polite"></h2>
<div id="state" role="status"></div>
<div id="seek"><canvas width="840" height="90" id="wave"></canvas><input type="range" min="0" step="0.01" value="0" aria-label="播放位置"></div>
<div id="timing"><span>0:00</span><span></span></div>
<div class="controls">
<button id="prev" aria-label="上一首"><svg viewBox="0 0 24 24"><path d="M4 4h3v16H4zM20 3v18L7 12Z"/></svg></button>
<button id="play" aria-label="播放"><svg viewBox="0 0 24 24"><path/></svg></button>
<button id="next" aria-label="下一首"><svg viewBox="0 0 24 24"><path d="M17 4h3v16h-3zM4 3v18l13-9Z"/></svg></button>
</div>
<div id="marks" role="group" aria-label="播放版本"><button>全部按準<time></time></button><button>只聽節拍<time></time></button><button><span>漏一拍</span><time></time></button></div>
<div><button id="spot"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 3l9 7-9 7zm9 0 9 7-9 7z"/></svg><span></span></button></div>
<p id="error" role="alert"></p>
<a id="game" hidden>試玩這一關 <svg viewBox="0 0 18 16" width="18" height="16" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M2 8h13M9 2l6 6-6 6"/></svg></a>
</article>
<nav aria-label="選曲"></nav>
</div>
<footer>這是「熟睡」單人譜的模擬演奏，略過了標題前奏。<br class="mobile">選漏拍試聽，留意亮起橘圈的角色。 <a id="compare" hidden>跟原曲對照</a> <a hidden id="patrol" href="./patrol.html?v=finale-1#chorus">聽第三關新舊版</a> <a hidden id="march" href="./march.html?v=finale-1" style="color:#ffdc96;text-underline-offset:.22em">分開聽第四關聲部</a></footer>
</main>
<script>
const songs=@@SONGS@@;
const $=q=>document.querySelector(q),nav=$('nav'),play=$('#play'),seek=$('#seek input'),pen=$('#wave').getContext('2d'),state=$('#state'),game=$('#game');
const audio=new Audio();
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const face=k=>'<img src="data:image/webp;base64,'+k+'" alt="">';
const selected=()=>/^#[1-8]$/.test(location.hash)?Number(location.hash[1])-1:3;
const marks=[...document.querySelectorAll('#marks button')];
let idx=-1,url,raf,epoch=0,mode=0;
function draw(){
 const s=songs[idx],song=s.tracks[mode],t=audio.currentTime,frac=Math.min(1,t/song.seconds);
 const escaped=mode===2&&t>=s.when&&t<s.when+.82;
 const k=escaped?3:[2,0,1][mode];
 if(state.dataset.step!==String(k)){
   state.dataset.step=k;
   state.textContent=['單獨播放節拍音軌','留意第 '+Math.ceil(s.when)+' 秒的亂鼾','按準了，鼾聲跟著旋律走',idx===3?'狗狗失控啦！':'呼嚕嚕，跑調啦！'][k];
   [...$('#cast').children].forEach((el,i)=>el.classList.toggle('loose',escaped&&i===s.lane));
 }
 seek.value=t;
 seek.setAttribute('aria-valuetext',clock(t)+' / '+clock(song.seconds));
 $('#timing span').textContent=clock(Math.min(t,song.seconds));
 pen.clearRect(0,0,840,90);
 song.wave.forEach((h,i)=>{
  pen.fillStyle=i<frac*song.wave.length?['#38497e','#ad6124','#28745e','#bc4521'][k]:'#b18b71';
  pen.beginPath();pen.roundRect(i*10,45-h,6,2*h,3);pen.fill();
 });
 pen.fillStyle='#692d25';pen.fillRect(frac*834,2,5,86);
}
function refresh(){
 cancelAnimationFrame(raf);
 const on=!audio.paused;
 play.setAttribute('aria-label',on?'暫停':'播放');
 $('#play path').setAttribute('d',on?'M5 3h5v18H5zM14 3h5v18h-5z':'M5 2 22 12 5 22Z');
 function frame(){draw();if(!audio.paused)raf=requestAnimationFrame(frame)}
 frame();
}
function start(){
 const request=++epoch;
 $('#error').textContent='';
 audio.play().catch(e=>{if(request===epoch&&e.name!=='AbortError')$('#error').textContent='無法播放，請用 Safari 或 Chrome 開啟。';refresh()});
}
function select(i,run,version=0){
 mode=version;state.dataset.step='';
 ++epoch;audio.pause();idx=(i+songs.length)%songs.length;
 const s=songs[idx];
 if(url)URL.revokeObjectURL(url);
 const take=s.tracks[mode],raw=atob(take.mp3),bytes=new Uint8Array(raw.length);
 for(let k=0;k<raw.length;k++)bytes[k]=raw.charCodeAt(k);
 url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
 audio.src=url;audio.load();
 seek.max=take.seconds;
 $('#artist').textContent=s.author+'　·　'+s.place;
 $('h2').textContent=s.title;
 $('#cast').innerHTML=s.cast.map(face).join('');
 $('#timing span:last-child').textContent=clock(take.seconds);
 $('#error').textContent='';
 game.hidden=!/^https?:$/.test(location.protocol);
 game.href='./?v=finale-1#play-'+(idx+1);
 $('#march').hidden=game.hidden||idx!==3;
 $('#patrol').hidden=game.hidden||idx!==2;
 $('#spot span').textContent='跳到'+s.label+'　'+clock(s.spot);
 $('#spot').onclick=()=>{
   if(mode!==0)select(idx,false,0);
   audio.currentTime=Math.max(0,s.spot-.12);
   start();
 };
 $('#compare').hidden=game.hidden;
 $('#compare').href='./compare.html?v=finale-1#'+(idx+1);
 marks.forEach((b,j)=>{
   b.setAttribute('aria-pressed',mode===j);
   if(j===2)b.querySelector('span').textContent=idx===3?'漏按狗狗':'漏一拍';
   b.querySelector('time').textContent=clock(s.tracks[j].seconds);
   b.onclick=()=>select(idx,true,j);
 });
 [...nav.children].forEach((b,k)=>b.setAttribute('aria-pressed',idx===k));
 if(location.hash!=='#'+(idx+1))history.replaceState(null,'','#'+(idx+1));
 refresh();if(run)start();
}
songs.forEach((s,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<small>0'+(i+1)+'</small>'+face(s.cast[0])+'<span>'+s.title+'<i>'+s.place+'</i></span><time>'+clock(s.seconds)+'</time>';
 b.onclick=()=>{select(i,true);if(matchMedia('(max-width:760px)').matches)$('article').scrollIntoView({block:'nearest'})};
 nav.append(b);
});
audio.onplay=audio.onpause=refresh;
audio.onseeked=audio.onloadedmetadata=draw;
audio.onended=()=>{if(!mode&&idx+1<songs.length)select(idx+1,true);else refresh()};
seek.oninput=()=>{audio.currentTime=Number(seek.value);draw()};
play.onclick=()=>audio.paused?start():audio.pause();
$('#next').onclick=()=>select(idx+1,true);
$('#prev').onclick=()=>select(idx-1,true);
addEventListener('hashchange',()=>{if(selected()!==idx)select(selected(),!audio.paused)});
select(selected(),false);
</script></html>
