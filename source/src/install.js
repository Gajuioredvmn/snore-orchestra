import {$,show,hide} from './ui.js';
let prompt;
const app=()=>!!navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const iOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function instructions(){
  $('#install-game').hidden=!prompt||app();
  $('#install-hint').textContent=app()?'已從主畫面啟動。':iOS()?
    '先在 Safari 點「分享」再選「加入主畫面」。請從新圖示開啟遊戲，再下載離線檔。':
    prompt?'可將遊戲安裝在主畫面，也能直接在瀏覽器遊玩。':'在瀏覽器選單選「加入主畫面」或「安裝應用程式」。'
}
// 先接住瀏覽器送來的安裝選項，不在演奏中跳出對話框。
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;instructions()});
addEventListener('appinstalled',()=>{prompt=null;instructions()});
export function initPack(){
  const download=$('#download-pack'),status=$('#pack-status'),bar=$('#pack-progress');
  if(document.querySelector('script[data-asset]')||location.protocol==='file:'){
    $('#open-pack').hidden=true;return
  }
  const fail=()=>{download.disabled=false;status.textContent='下載未完成，請確認網路和儲存空間後重試。';download.textContent='繼續下載'};
  let timer,active=false;
  async function contact(action){
    if(active)return;
    active=true;download.disabled=true;
    status.textContent=action==='status'?'檢查離線檔…':'正在準備，請保持本頁開啟。';
    const channel=new MessageChannel();
    const stop=()=>{clearTimeout(timer);active=false;channel.port1.close()};
    const reset=()=>{clearTimeout(timer);timer=setTimeout(()=>{stop();fail()},45000)};
    reset();
    channel.port1.onmessage=({data:{state,bytes,done}})=>{
      const p=Math.floor(100*done/bytes),size=Math.ceil(bytes/1e6)+' MB';
      bar.value=p;
      if(state==='saving'){
        status.textContent='已下載 '+p+'%　請保持本頁開啟。';reset();return
      }
      stop();
      if(state==='ready'){
        status.textContent='全部關卡和配音已存好，可離線遊玩。';
        download.textContent='已下載 ✓';return
      }
      if(state==='error')return fail();
      status.textContent=state==='update'?'有新版，下載完成前仍保留上次的離線檔。':'完整遊戲約 '+size;
      download.disabled=false;
      download.textContent=state==='update'?'更新關卡':'下載關卡'
    };
    try{
      await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
      const reg=await navigator.serviceWorker.ready;
      reg.active.postMessage(action,[channel.port2])
    }catch{stop();fail()}
  }
  const supported='serviceWorker' in navigator&&window.isSecureContext;
  if(supported&&!window.__dev)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
  $('#open-pack').onclick=()=>{
    show('#pack');instructions();
    if(supported)contact('status');
    else status.textContent='此瀏覽器不支援離線儲存，請使用新版 Chrome 或 Safari 開啟遊戲網址。'
  };
  $('#close-pack').onclick=()=>hide('#pack');
  download.onclick=()=>contact('save');
  $('#install-game').onclick=async()=>{
    if(!prompt)return;
    const choice=prompt;prompt=null;instructions();
    await choice.prompt()
  }
}
