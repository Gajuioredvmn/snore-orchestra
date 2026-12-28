// 下載：算位元組讓等待有進度，斷線自動重試
export const LD={n:0,d:0,k:0,m:0};const SZ=typeof __SZ==='undefined'?{}:__SZ;let tm=0;
function show(){const p=LD.n?Math.min(99,Math.round(LD.d/LD.n*100)):0;LD.m=Math.max(LD.m,p);const t=LD.m>0?LD.m+'%':'';for(const q of['#load u','#blk u']){const e=document.querySelector(q);if(e&&e.textContent!==t)e.textContent=t}}
function fin(){LD.k--;show();clearTimeout(tm);if(!LD.k)tm=setTimeout(()=>{if(!LD.k){LD.n=LD.d=LD.m=0}},400)}
// 趁過場時先在背景把下一場的檔案抓好，正式載入時直接拿
const revision=u=>/^a\/pulse[1-8]\.mp3$/.test(u)?u+'?v=patrol1':/^a\/live[1-8]\.(mp3|json)$/.test(u)?u+'?v=march3':u;
const PF={};export const prefetch=u=>{if(PF[u])return PF[u].p;const o=PF[u]={got:0,on:null};o.p=(async()=>{const r=await fetch(revision(u));if(!r.ok)return null;if(!r.body)return r.blob();const rd=r.body.getReader(),c=[];for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);o.got+=value.length;o.on&&o.on(value.length)}return new Blob(c,{type:r.headers.get('content-type')||''})})().catch(()=>null);return o.p};
export async function pull(url,quiet){const f=PF[url];if(f){const tt=quiet?0:SZ[url.replace(/^a\//,'')]||0;let sn=0;if(tt){LD.k++;LD.n+=tt;sn=f.got;LD.d+=sn;show();f.on=n=>{sn+=n;LD.d+=n;show()}}const b=await f.p;f.on=null;delete PF[url];if(b){if(tt){LD.d+=tt-sn;fin()}return b}if(tt){LD.d-=sn;LD.n-=tt;fin()}}const tot=quiet?0:SZ[url.replace(/^a\//,'')]||0;let got=0;if(!quiet){LD.k++;LD.n+=tot}
  for(let i=0;;i++){try{const r=await fetch(revision(url));if(!r.ok)throw Error(url+' '+r.status);let b;if(tot&&r.body){const rd=r.body.getReader(),c=[];for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);got+=value.length;LD.d+=value.length;show()}b=new Blob(c,{type:r.headers.get('content-type')||''})}else b=await r.blob();if(!quiet){LD.d+=tot-got;fin()}return b}
    catch(e){LD.d-=got;got=0;if(i>1||/ 40[34]$/.test(e.message)){if(!quiet){LD.n-=tot;fin()}throw e}await new Promise(r=>setTimeout(r,600*(i+1)))}}}
export const pullJ=async(u,q)=>JSON.parse(await(await pull(u,q)).text());
