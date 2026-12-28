// 用遊戲相同的音訊時鐘計算「還差多少」，避免把裝置已回報的延遲加兩遍。
import {AU,unlock,bgm,sfx,cut,sync,tapDelay} from './audio.js';
import {$,show,hide} from './ui.js';

export function metronome(commit){
  const pad=$('#sync-tap'),info=$('#sync-msg'),accept=$('#sync-save'),marks=[...$('#sync-steps').children];
  let running=false,version=0,clicks=[],taps=[],target=0,frame,result;
  const period=.64,ms=v=>(v>0?'+':'')+Math.round(v)+' ms';
  function stop(){
    ++version;running=false;cancelAnimationFrame(frame);
    clicks.forEach(s=>cut(s,.006));clicks=[];
    pad.classList.remove('listening');
    pad.textContent='再試一次'
  }
  function finish(reason){
    stop();
    if(reason){info.textContent=reason;return}
    if(taps.length!==4){info.textContent='沒接到四拍，跟著聲音再試一次。';return}
    const sorted=taps.slice().sort((a,b)=>a-b),middle=(sorted[1]+sorted[2])/2;
    if(sorted.filter(x=>Math.abs(x-middle)<.082).length<3||middle<-.15||middle>.42){
      info.textContent='這幾拍差得有點遠，等前兩聲過了再跟拍。';return
    }
    result=Math.round(middle*200)*5;
    info.textContent='目前 '+ms(AU.off*1000)+'　建議 '+ms(result);
    accept.disabled=false
  }
  function tick(){
    if(!running)return;
    if(document.hidden||AU.ctx.state!=='running'){finish('聲音中斷了，請重新對拍。');return}
    sync();
    const elapsed=tapDelay(performance.now(),target);
    if(elapsed>3*period+.48){finish();return}
    const text=elapsed<-period?'先聽兩聲':elapsed<-.21?'準備':'跟著聲音點';
    if(text!==pad.textContent)pad.textContent=text;
    frame=requestAnimationFrame(tick)
  }
  async function start(){
    if(running)return;
    const id=++version;
    taps=[];running=true;accept.disabled=true;
    marks.forEach(e=>e.classList.remove('on'));
    await unlock();
    if(id!==version)return;
    if(!AU.ok||!AU.S||!AU.vol.mus){finish('請先在設定開啟節拍音量。');return}
    sync(true);
    info.textContent='先聽兩聲，從第三聲起連點四拍。';
    pad.classList.add('listening');
    target=AU.ctx.currentTime+.42+2*period;
    for(let i=-2;i<4;i++)clicks.push(sfx('tick',i<0?.76:1,i<0?.78:1,0,target+i*period));
    tick()
  }
  function tap(ts){
    if(!running){start();return}
    if(!clicks.length)return;
    const d=tapDelay(ts,target+taps.length*period);
    if(d<-.195||d>.445)return;
    marks[taps.length].classList.add('on');
    taps.push(d);
    if(taps.length===4)finish()
  }
  function close(){
    stop();hide('#sync');show('#set');
    if($('#desk.on'))bgm(true)
  }
  $('#open-sync').onclick=()=>{
    if($('#desk.on'))bgm(false);
    hide('#set');show('#sync');accept.disabled=true;
    marks.forEach(e=>e.classList.remove('on'));
    info.textContent='先聽兩聲，從第三聲起連點四拍。';
    pad.textContent='開始對拍'
  };
  pad.onpointerdown=e=>{e.preventDefault();if(e.isPrimary&&e.button===0)tap(e.timeStamp)};
  pad.onclick=e=>{if(e.detail===0)tap(e.timeStamp)};
  pad.onkeydown=e=>{
    if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)tap(e.timeStamp)}
  };
  $('#sync-back').onclick=close;
  accept.onclick=()=>{if(!accept.disabled){commit(result/1000);close()}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&running)finish('已中斷，請再對一次拍。')})
}
