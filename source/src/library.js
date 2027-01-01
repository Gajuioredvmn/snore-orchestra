import {STAGES} from './tour.js';
// 影片只記錄譜面動作與時間，沒有錄製螢幕或麥克風。資料留在本機。
import { $, show, hide, el } from './ui.js';
import { episodes, accidents } from './program.js';
import { DEF } from './defs.js';
import { sfx } from './audio.js';

const contents=new Map();
let memoryOnly=false,db,openRequest;
const key='snore-ticket-v1';
function openDB(){
  if (openRequest) return openRequest;
  openRequest=new Promise((resolve,reject)=>{
    const op=indexedDB.open('snore-reels',1);
    op.onupgradeneeded=()=>op.result.createObjectStore('takes',{keyPath:'id'});
    op.onerror=op.onblocked=()=>reject(op.error||Error('blocked'));
    op.onsuccess=()=>{db=op.result;resolve(db)};
  });
  return openRequest;
}
async function use(action){
  const conn=await openDB();
  return new Promise((resolve,reject)=>{
    const t=conn.transaction('takes','readwrite');
    const op=action(t.objectStore('takes'));
    t.oncomplete=()=>resolve(op.result);
    t.onerror=t.onabort=()=>reject(t.error);
  });
}
async function archive(run){
  const id=run.id ||= Date.now()+'-'+Math.random().toString(36).slice(2);
  const {n,hard,duo,R,tape,start}=run;
  const item={id,n,hard,duo,R,tape,start,date:Date.now(),version:1};
  try{await use(s=>s.put(item));return true}
  catch{
    try{
      const saved=JSON.parse(localStorage.getItem(key)||'{}');
      saved[id]=item;localStorage.setItem(key,JSON.stringify(saved));return true;
    }catch{contents.set(id,item);memoryOnly=true;return false}
  }
}
async function list(){
  const out=new Map(contents);
  try{for(const entry of Object.values(JSON.parse(localStorage.getItem(key)||'{}')))out.set(entry.id,entry)}catch{}
  try{for(const entry of await use(s=>s.getAll()))out.set(entry.id,entry)}catch{}
  return [...out.values()].filter(i=>i?.version===1&&DEF[i.n]&&i.tape?.stream).sort((a,b)=>b.date-a.date);
}
async function drop(id) {
  if(contents.delete(id))return;
  const fallback=JSON.parse(localStorage.getItem(key)||'{}');
  if(fallback[id]){delete fallback[id];localStorage.setItem(key,JSON.stringify(fallback))}
  else await use(s=>s.delete(id));
}
export function souvenir(run,view) {
  const btn=$('#r-save');
  btn.disabled=false;btn.textContent='☆ 收藏這場';
  btn.onclick=async()=>{
    btn.disabled=true;btn.textContent='收藏中…';
    const result=await archive(run);
    if(!$('#res.on')||btn.onclick==null)return;
    btn.textContent=result?'★ 已收藏':'★ 僅本次';
    sfx('stamp',.54);
    if(!result)$('#r-note').textContent='空間不足，這場只保留到關閉頁面。';
  };
  $('#r-best').onclick=()=>view(run,true);
  $('#r-note').textContent='已剪好本場精華。收藏的演奏會留在這台裝置。';
}
const num=i=>('0'+i).slice(-2);
export function initLibrary({sv,preview,play,playEnd,save}) {
  const tab=$('#reel-tabs'),panel=$('#reel-list'),note=$('#reel-note');
  let last,section=0,active=false;
  sv.bloopers ||= {};
  // 沿用舊版同樣條件下收集的兩枚紀錄。
  if (sv.bloopers.pillow) sv.bloopers.doubleMiss = true;
  if (sv.bloopers.pinch) sv.bloopers.tripleMiss = true;
  const cleared=n=>preview || ['e','h','de','dh'].some(m=>sv.r[n+m]);
  const enter=async(task)=>{
    if(active)return;
    active=true;
    try{await task()}catch(e){console.warn(e);note.textContent='放映中斷，請再試一次。'}
    finally{active=false}
  };
  const button=(label,fn,off=false,c='')=>{
    const b=el('button',c,label);
    b.disabled=off;b.onclick=fn;
    return b;
  };
  function row(n,head,desc,flag){
    const item=el('div','ticket'+(flag?'':' unsigned'));
    const icon=el('i','');
    if(n){const img=el('img');img.src=window.faceImage?window.faceImage(DEF[n].lanes[0]):'a/f_'+DEF[n].lanes[0]+'.webp';img.alt='';icon.append(img)}
    else icon.textContent=flag?'✦':'？';
    const body=el('div','reel-main');
    const title=el('strong');title.textContent=head;
    const subtitle=el('small');subtitle.textContent=desc;
    body.append(title,subtitle);
    item.append(icon,body);panel.append(item);
    return item;
  }
  let seq=0;
  async function render(k){
    section=k; const pass=++seq;
    [...tab.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
    panel.replaceChildren();panel.scrollTop=0;
    const ending=()=>enter(()=>playEnd());
    if(k===0){
      note.textContent=preview?'試映場開放全部關卡。欣賞模式不計分。':'每關過關後解鎖。可選擇連同劇情一起播放。';
      const opts=el('label','theatre-story','<input type="checkbox"> 同時播放劇情');
      panel.append(opts);
      for(const n of STAGES){
        const unlocked=cleared(n);
        const item=row(n,num(n)+'　'+DEF[n].name,DEF[n].tune,unlocked);
        item.append(button(unlocked?'▶ 放映':'待通關',()=>enter(()=>play({n,story:opts.firstChild.checked},'show')), !unlocked));
      }
      // 片尾留給第八十關，做好以前不放出來
      const ok=STAGES.includes(80)&&cleared(80);
      const endTicket=row(0,'片尾彩蛋','最後一位失眠的人・新碟發行',ok);
      if(!STAGES.includes(80)&&location.hash!=='#finale')endTicket.remove();
      if(location.hash==='#finale')panel.prepend(endTicket);
      endTicket.append(button(ok?'▶ 看結局':'待通關',ending,!ok,'sun'));
    }else if(k===1){
      let count=0;
      for(let n=1;n<=8;n++){
        const ep=episodes[n];
        for(const [name,i,type] of [['觀眾席',0,'episode'],['台上',3,'scene']]){
          const got=!!sv.bloopers[n+type],viewable=got||preview; if(got)count++;
          const item=row(n,num(n)+' '+name+' · '+(viewable?ep[i+1]:'？'),viewable?ep[i+2]:(i?'演到這一幕即可收藏':'讓角色熟睡，留意觀眾席。'),viewable);
          if(viewable)item.append(button(got?'▶ 回看':'▶ 試映',()=>enter(()=>play({n,beat:ep[i]},'moment'))));
        }
      }
      for(const [id,[label,desc]] of Object.entries(accidents)){
        const got=!!sv.bloopers[id];if(got)count++;
        row(0,got?label:'隱藏事件',got?desc:({full:'全程不失手。',doubleMiss:'連續漏拍兩次。',miss:'偶爾也會失手。',return:'離席後接回三次。',tripleMiss:'連續漏拍三次。',chairs:'一口氣連到六十。'})[id],got);
      }
      note.textContent=preview?'試映開放八集短劇與八個台上彩蛋，不寫入圖鑑。':'已收集 '+count+' / 22　·　回看會重演當時的橋段。';
    }else{
      note.textContent='讀取本機收藏…';
      const takes=await list();if(pass!==seq)return;
      if(!takes.length)panel.append(el('p','reel-blank','還沒收藏演奏。<br>過關後，在結算畫面按「☆ 收藏這場」。'));
      for(const take of takes){
        const when=new Date(take.date).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
        const item=row(take.n,DEF[take.n].name+'　'+take.R.s+' 隻羊',when+'　'+(take.duo?'雙人':'單人')+'・'+(take.hard?'淺眠':'熟睡'),true);
        const actions=el('div','film-actions');item.append(actions);
        const erase=button('移除',async()=>{
          if(!confirm('移除這場「'+DEF[take.n].name+'」的收藏？遊戲進度會保留。'))return;
          try{await drop(take.id);render(2)}catch{note.textContent='未能移除，請稍後再試。'}
        });
        actions.append(button('▶ 完整演奏',()=>enter(()=>play(take,'record'))),button('十秒精華',()=>enter(()=>play(take,'clip'))),erase);
      }
      note.textContent=memoryOnly?'儲存空間不足，新收藏只留在本次遊戲。':'收藏只留在這個瀏覽器。清除網站資料會移除收藏。';
    }
  }
  function open(k=0){
    last=document.activeElement;
    render(k);show('#theatre');$('#reel-x').focus({preventScroll:true});
  }
  function close(){if(!active){hide('#theatre');last?.focus({preventScroll:true})}}
  for(const b of document.querySelectorAll('[data-theatre]'))b.onclick=()=>open(Number(b.dataset.theatre));
  $('#reel-x').onclick=close;
  [...tab.children].forEach((b,i)=>b.onclick=()=>render(i));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#theatre.on'))close()});
  return {open, finish(g){
    for(const id in g.moments||{})sv.bloopers[id==='scene'||id==='episode'?g.st.song+id:id]=true;
    save();
  }};
}
