// 介面小工具：字幕、夢話、提示、月亮、畫面切換
import {V} from './gl.js';
export const $=q=>document.querySelector(q),el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
export const NM={me:['莫眠','#ffd98a'],film:['銀幕','#c9e4ff'],fan:['范統','#ffb27a'],zhen:['甄會睡','#ff9ccb'],xia:['夏一跳','#7fe3cf'],lai:['賴床','#b8cdf5'],du:['杜估','#8fc7ff'],cai:['蔡籃阿嬤','#ffc18f'],ke:['柯艾','#ff9dbd'],hu:['胡嚕','#cfe680'],hu2:['胡嚕','#cfe680'],meng:['孟華','#9cc2f5'],yao:['姚亞','#e8cf9c'],fang:['方琵','#ffe272'],yan:['嚴肅班長','#c4b0ff'],ba:['莫吵（爸）','#ff9f7a'],ma:['莫念（媽）','#ff9fc4'],jie:['莫煩（姊）','#c4b6ff'],baby:['莫哭','#ffd3df'],dog:['莫吠','#e6b27a'],lin:['隔壁','#ff9a8a'],tel:['音樂廳經理','#d8e2f5'],car:['車廂廣播','#9fe0ff'],hut:['山屋管理員','#ffd98a'],news:['新聞','#e8e2d2'],nar:['','#fff'],ao:['敖葉','#ffb27a'],jing:['安靜','#d9b6e8'],wen:['溫書','#ff9f8f'],bao:['鮑旨','#a9dcc4'],lun:['倫雯','#ffe07a'],tong:['童樺','#ffb3c0'],yu:['余告','#f2a0a0'],mi:['包米華','#ffd27a'],lei:['雷翩','#ff9fd0'],bian:['卞偉','#9fc8f0'],dan:['單昶','#ffc0d8'],hou:['侯珍','#cdb6f5'],gan:['甘茂','#8fdcea'],guo:['郭敏','#ffb4a8'],liu:['劉畢水','#ffe36a'],hao:['郝瑪','#ffb0c4'],mian:['安眠醫師','#b4cdf0']};
let st=0;export function sub(who,t,hold){const s=$('#sub');clearTimeout(st);if(!t){s.classList.remove('on');return}const[n,c]=NM[who]||['','#fff'];s.innerHTML=(n?`<b style="color:${c}">${n}</b>`:'')+t;s.classList.add('on');if(hold)st=setTimeout(()=>s.classList.remove('on'),hold*1000)}
export const clean=t=>t.replace(/，/g,(m,i)=>'，');
export function dream(o,t,life=2.4,r=0,dn){const d=el('div','dz'+(dn?' dn':''),t);d.style.cssText=`left:${Math.max(17,Math.min(83,o.x/V.w*100))}%;top:${Math.max(16,o.y/V.h*100)}%;--r:${r}deg`;$('#dzs').append(d);const b=d.offsetWidth/2+8,x=Math.max(b,Math.min(V.w-b,o.x));d.style.left=x+'px';setTimeout(()=>{d.style.transition='opacity .3s';d.style.opacity=0;setTimeout(()=>d.remove(),320)},life*1000)}
let tt=0;export function tip(h,s){const t=$('#tip');clearTimeout(tt);if(!h){t.classList.remove('on');return}t.innerHTML=h;t.classList.add('on');if(s)tt=setTimeout(()=>t.classList.remove('on'),s*1000)}
export const show=(q,on=true)=>{const e=$(q);e&&e.classList.toggle('on',on)};export const hide=q=>show(q,false);
export const wait=s=>new Promise(r=>setTimeout(r,s*1000));
export async function black(on,s=.35){$('#blk').style.transitionDuration=s+'s';show('#blk',on);await wait(s)}
// 月亮＝大家睡得多深：新月 → 滿月
let mc;export function moon(g,t,warn){const c=mc||(mc=$('#moon').getContext('2d'));const W=148,r=43,x=W/2,y=W/2;c.clearRect(0,0,W,W);const a=g/100,gl=c.createRadialGradient(x,y,r*.8,x,y,r*1.65);gl.addColorStop(0,`rgba(255,226,140,${.15+.5*a})`);gl.addColorStop(1,'rgba(255,226,140,0)');c.fillStyle=gl;c.fillRect(0,0,W,W);
  c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#20284e';c.fill();c.lineWidth=5;c.strokeStyle='#0d1128';c.stroke();c.clip();
  const G=c.createRadialGradient(x-12,y-14,4,x,y,r*1.15);G.addColorStop(0,'#fffbe6');G.addColorStop(.6,'#ffe08a');G.addColorStop(1,'#e8a63a');c.fillStyle=G;const k=1-2*a; // -1 滿 … 1 新
  c.beginPath();c.arc(x,y,r,-Math.PI/2,Math.PI/2);if(k>=0)c.ellipse(x,y,r*k,r,0,Math.PI/2,-Math.PI/2,true);else c.ellipse(x,y,-r*k,r,0,Math.PI/2,Math.PI*1.5,false);c.fill();
  c.globalAlpha=.16;c.fillStyle='#7a4a10';for(const[u,v,s]of[[14,-12,8],[22,12,6],[-8,16,9],[-18,-10,5],[4,-26,5]]){c.beginPath();c.arc(x+u,y+v,s,0,7);c.fill()}c.globalAlpha=1;
  // 睡臉
  c.strokeStyle=a>.5?'#5a3208':'#c9b678';c.lineWidth=3.4;c.lineCap='round';const wk=warn&&a<.28;if(wk){c.strokeStyle='#ffd9c0';for(const s of[-1,1]){c.beginPath();c.arc(x+s*14,y-3,5.5,0,7);c.stroke()}c.beginPath();c.arc(x,y+18,5+Math.sin(t*20),0,7);c.stroke()}else{for(const s of[-1,1]){c.beginPath();c.arc(x+s*14,y-5,7,.25,Math.PI-.25);c.stroke()}c.beginPath();c.arc(x,y+12,5,.2,Math.PI-.2);c.stroke()}c.restore();
  if(warn&&a<.28){c.strokeStyle=`rgba(255,90,70,${.5+.5*Math.sin(t*10)})`;c.lineWidth=5;c.beginPath();c.arc(x,y,r+5,0,7);c.stroke()}}
export const store={get(){try{return JSON.parse(localStorage.getItem('snore1')||'{}')}catch(e){return this.m||{}}},set(o){this.m=o;try{localStorage.setItem('snore1',JSON.stringify(o))}catch(e){}}};
