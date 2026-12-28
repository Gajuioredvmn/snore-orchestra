// 部署在專案子路徑。下載完成才切換版本，失敗時保留上一套和已驗證的片段。
const make=path=>new URL(path,self.registration.scope).href;
const prefix='snore-pack-'+self.registration.scope+'-',current=prefix+version;
const pointer=make('_installed'),meta=prefix+'metadata',paths=Object.keys(files);
const bytes=paths.reduce((n,f)=>n+files[f][0],0);
async function installed(){
  const reply=await (await caches.open(meta)).match(pointer);
  return reply?reply.json():null
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
  const path=request.url.split('?')[0].slice(self.registration.scope.length)||'index.html';
  if(!Object.hasOwn(files,path))return;
  event.respondWith((async()=>{
    const pack=await installed().catch(()=>null);
    if(!pack)return fetch(request);
    const saved=()=>caches.match(make(path),{cacheName:pack.name}).catch(()=>null);
    // 首頁和程式優先向網路查新版。素材若和目前版本一致，直接使用已驗證的檔案。
    if(path.startsWith('a/')&&pack.hash[path]===files[path][1]){
      const local=await saved();
      if(local)return local
    }
    try{
      const live=await fetch(request);
      return live.ok?live:(await saved())||live
    }catch(e){return (await saved())||Response.error()}
  })())
});
const listeners=new Set();
let job=null;
const info=(state,done=0)=>({state,bytes,done});
function broadcast(status){for(const port of listeners)port.postMessage(status)}
async function download(){
  const pack=await installed(),cache=await caches.open(current);
  let next=0,done=0,failed=false;
  const hash={};
  async function load(path){
    const key=make(path),[size,id]=files[path];
    hash[path]=id;
    if(!await cache.match(key)){
      let r;
      if(pack?.hash[path]===id)r=await caches.match(key,{cacheName:pack.name});
      if(!r){
        for(let attempt=0;attempt<3;attempt++){
          try{
            r=await fetch(key+'?pack='+id.slice(0,12),{cache:'no-store'});
            if(!r.ok)throw Error(path);
            const body=await r.clone().arrayBuffer();
            const actual=await crypto.subtle.digest('SHA-256',body);
            const hex=Array.from(new Uint8Array(actual),v=>v.toString(16).padStart(2,'0')).join('');
            if(body.byteLength!==size||hex!==id)throw Error(path);
            break
          }catch(err){
            if(attempt===2)throw err;
            await new Promise(r=>setTimeout(r,500*(attempt+1)))
          }
        }
      }
      await cache.put(key,r)
    }
    done+=size;
    broadcast(info('saving',done))
  }
  const queue=async()=>{
    while(!failed&&next<paths.length){
      try{await load(paths[next++])}catch{failed=true}
    }
  };
  await Promise.all(Array.from({length:4},queue));
  if(failed||(await cache.keys()).length!==paths.length)throw Error('incomplete');
  await (await caches.open(meta)).put(pointer,new Response(JSON.stringify({name:current,hash})));
  if(pack&&pack.name!==current)await caches.delete(pack.name);
  broadcast(info('ready',bytes))
}
self.addEventListener('message',event=>{
  const port=event.ports[0];
  if(!port||!['save','status'].includes(event.data))return;
  if(!job&&event.data==='status'){
    event.waitUntil((async()=>{
      try{
        const pack=await installed();
        const complete=pack?.name===current&&(await (await caches.open(current)).keys()).length===paths.length;
        port.postMessage(info(complete?'ready':pack?'update':'new',complete?bytes:0))
      }catch{port.postMessage(info('error'))}
    })());
    return
  }
  listeners.add(port);
  if(!job)job=download().catch(()=>broadcast(info('error'))).finally(()=>{listeners.clear();job=null});
  event.waitUntil(job)
});
