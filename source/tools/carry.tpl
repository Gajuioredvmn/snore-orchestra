<!doctype html>
<html lang="zh-Hant">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<link rel="icon" href="data:image/png;base64,@@ICON@@">
<title>打呼交響樂團 · 接唱試聽室</title>
<style>
@font-face{font-family:hun;src:url(data:font/woff2;base64,@@FONT@@);font-display:swap}
*{box-sizing:border-box}
:root{background:#16142b;color:#fff2d8;font:17px/1.53 hun,system-ui,sans-serif;--gold:#ffd886;--mint:#86ebd0;--quiet:#c6c2dd}
body{margin:0;min-height:100svh;display:grid;place-items:center;background:radial-gradient(ellipse at 18% 0,#413562,transparent 63%),radial-gradient(ellipse at 98% 100%,#283353,transparent 48%)}
main{width:min(740px,100%);padding:24px clamp(14px,4vw,32px);min-width:0}
h1,h2,p{margin:0}
header,.scene,footer,.bar,.row,.intro,.controls{display:flex;align-items:center;gap:12px}
header img{border-radius:14px;width:47px}
header p{font-size:14px;color:var(--gold);letter-spacing:.12em}
h1{font-size:26px;line-height:1.27}
h2{font-size:24px}
button,a,input{font:inherit;text-decoration:none;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button,a{border:0;background:none;min-height:44px;padding:0 10px;border-radius:13px;display:inline-flex;align-items:center;justify-content:center}
button:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #a8edff;outline-offset:2px}
nav{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:20px 0 15px}
nav button{background:#ffffff0c;color:var(--quiet);font-size:16px;padding:0 2px}
nav button[aria-pressed=true]{background:#fff0d8;color:#35253e}
section{padding:clamp(14px,3vw,24px);border-radius:24px;background:linear-gradient(150deg,#393253,#25233f);border:1px solid #fff1;box-shadow:0 16px 35px #06051342}
.scene{gap:18px}
.scene img{width:100px;height:105px;border-radius:16px;background:#211b36;object-fit:cover;object-position:50% 80%;box-shadow:0 3px 12px #100a2877}
.scene p{color:#e3deef;font-size:16px}
.intro{justify-content:space-between;gap:6px;margin-bottom:6px}
.intro small{font-size:14px;color:var(--gold)}
.controls{gap:8px;margin:20px 0 13px}
#toggle{height:52px;width:52px;background:var(--gold);border-radius:50%;color:#2e2039}
#toggle svg{width:24px;fill:currentColor}
.choice{flex:1;flex-direction:column;gap:0;line-height:1.23;background:#17162f;color:var(--quiet);min-height:61px}
.choice span{font-size:14px;margin-top:4px}
.choice[aria-pressed=true]{color:#102c2a;background:var(--mint)}
#old[aria-pressed=true]{background:#ffd5a2;color:#422537}
#piano{background:#14142a80;padding:10px 12px;border-radius:14px}
#marks{position:relative}
.row{gap:0;height:25px;color:#f3bc98;position:relative}
.row+ .row{color:var(--mint);margin-top:4px}
i{position:absolute;top:20%;height:60%;width:4px;border-radius:5px;background:currentColor;transform:translateX(-1px);opacity:.92}
.row[aria-hidden=true] i{opacity:.38}
#cursor{position:absolute;top:0;bottom:0;left:0;width:2px;background:white;box-shadow:0 0 8px white;border-radius:9px}
.bar{font:14px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;color:var(--quiet);gap:8px}
input{width:0;flex:1;accent-color:var(--mint);height:34px;margin:0}
#guide{color:var(--quiet);font-size:14px;margin-top:8px}
footer{justify-content:space-between;margin-top:12px;flex-wrap:wrap;gap:4px}
footer a{color:var(--gold);font-size:16px}
footer #try{background:#ffffff0d}
.foot{font-size:13px;color:var(--quiet);padding:6px 8px}
@media(max-width:660px){nav{grid-template-columns:repeat(3,1fr);margin:14px 0 12px}main{padding-top:16px}.scene{gap:11px}.scene img{width:74px;height:106px}h2{font-size:21px}.scene p{font-size:15px}.controls{margin-top:15px}}
@media(max-width:374px){main{padding:12px 10px}section{padding:13px}.scene img{width:59px}.scene p{font-size:14px}.intro small{font-size:12px}footer a{font-size:15px}.choice{font-size:16px}}
</style>
<main>
<header><img src="data:image/png;base64,@@ICON@@" alt=""><div><p>打呼交響樂團</p><h1>接唱試聽室</h1></div></header>
<nav aria-label="選擇場景"></nav>
<section>
<div class="scene"><img id="photo" alt=""><div><div class="intro"><h2></h2><small>單人 · 熟睡</small></div><p id="desc"></p></div></div>
<div class="controls">
<button id="toggle" aria-label="播放"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3L21 12L6 21Z"/></svg></button>
<button id="old" class="choice">上一版<span></span></button><button id="new" class="choice">接唱版<span></span></button>
</div>
<div id="piano">
<div id="marks"><div class="row"></div><div class="row"></div><div id="cursor"></div></div>
<div class="bar"><span id="now">0:00</span><input type="range" value="0" step=".01" min="0" aria-label="試聽位置"><span id="end"></span></div>
</div>
<p id="guide" role="status">上排是上一版，下排是接唱版。每一條代表一次出手，播放時可隨時切換。</p>
</section>
<footer><a id="home">回到遊戲</a><a id="try"></a></footer>
<p class="foot">節錄自遊戲按譜演奏的錄音。兩版速度相同，同拍兩指算一次出手。</p>
</main>
<script>
const songs=@@SONGS@@;
const $=s=>document.querySelector(s),choices=[$('#old'),$('#new')],rows=[...document.querySelectorAll('.row')];
const root='https://gajuioredvmn.github.io/snore-orchestra/?v=carry1',guide=$('#guide').textContent;
const nav=$('nav'),toggle=$('#toggle'),seek=$('input');
const clock=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
let ctx,index=0,version=1,active=false,start=0,offset=0,serial=0,raf=0,sources=[],gains=[],buffers;
function position(){
  return sources.length?Math.min(duration(),Math.max(0,ctx.currentTime-start)):offset
}
function duration(){return songs[index].pair[0].length}
function render(t=position()){
  $('#cursor').style.left=100*t/duration()+'%';
  seek.value=t;$('#now').textContent=clock(t)
}
function controls(){
  toggle.setAttribute('aria-label',active?'暫停':'播放');
  $('#toggle path').setAttribute('d',active?'M5 4h5v16H5zM14 4h5v16h-5z':'M6 3L21 12L6 21Z')
}
function halt(at=position()){
  serial++;cancelAnimationFrame(raf);offset=at;active=false;
  for(const s of sources){s.onended=null;s.stop();s.disconnect()}
  for(const g of gains)g.disconnect();
  sources=[];gains=[];controls();render()
}
function draw(){render();if(active)raf=requestAnimationFrame(draw)}
function select(v){
  version=v;
  choices.forEach((el,i)=>{
    el.setAttribute('aria-pressed',i===v);
    rows[i].setAttribute('aria-hidden',i!==v);
    if(gains[i])gains[i].gain.setTargetAtTime(+(i===v),ctx.currentTime,.008)
  })
}
function scene(i){
  restart=false;halt(0);index=i;buffers=null;
  const s=songs[i];
  for(const [k,b] of [...nav.children].entries())b.setAttribute('aria-pressed',k===i);
  $('h2').textContent=s.name;$('#desc').textContent=s.desc;$('#photo').src='data:image/jpeg;base64,'+s.photo;
  const link=$('#try');link.href=root+s.link;link.textContent=(s.link.includes('practice')?'練這一段':'試玩這一關')+'  ↗';
  s.pair.forEach(({points,length},v)=>{
    choices[v].querySelector('span').textContent=points.length+' 次出手';
    rows[v].replaceChildren();
    for(const t of points){const bar=document.createElement('i');bar.style.left=t/length*100+'%';rows[v].append(bar)}
  });
  seek.max=duration();$('#end').textContent=clock(duration());$('#guide').textContent=guide;
  render();select(1)
}
async function play(){
  if(active)return;
  if(offset>=duration()-.02)offset=0;
  const token=++serial;
  active=true;controls();$('#guide').textContent=guide;
  try{
    ctx??=new (window.AudioContext||window.webkitAudioContext)();
    await ctx.resume();
    if(token!==serial)return;
    buffers??=Promise.all(songs[index].pair.map(q=>ctx.decodeAudioData(Uint8Array.from(atob(q.audio),c=>c.charCodeAt(0)).buffer)));
    const pair=await buffers;
    if(token!==serial)return;
    const at=ctx.currentTime+.012;start=at-offset;
    for(const [v,b] of pair.entries()){
      const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=+(v===version);
      s.connect(g);g.connect(ctx.destination);sources.push(s);gains.push(g);
      if(!v)s.onended=()=>{if(serial===token)halt(0)};
      s.start(at,offset,duration()-offset)
    }
    draw()
  }catch{
    if(token===serial){halt();buffers=null;$('#guide').textContent='播放沒有啟動，請再點一次播放鍵。'}
  }
}
songs.forEach((s,i)=>{
  const b=document.createElement('button');b.textContent=s.name;b.onclick=()=>scene(i);nav.append(b)
});
choices.forEach((b,i)=>b.onclick=()=>{select(i);play()});
toggle.onclick=()=>active?halt():play();
let restart=false;
seek.oninput=()=>{restart=restart||active;halt(+seek.value)};
seek.onchange=()=>{if(restart)play();restart=false};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)halt()});
$('#home').href=root;
const key=Number(location.hash.slice(1));
scene(Math.max(0,songs.findIndex(s=>s.id===key)))
</script>
</html>
