import {T,V,toScreen} from './gl.js';

const q=new T.Vector3(),point={},rings=[];
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// 光暈跟著角色的頭，和音符、手指的判定區分開。相同位置連打時重用同一個元素。
export function halo(stage,lane,grade){
  const p=stage.P?.[lane];
  if(!p?.h.mesh.visible)return;
  let ring=rings[lane];
  if(!ring){
    ring=rings[lane]=document.createElement('i');
    ring.className='hit-halo';
    document.querySelector('#hud').append(ring)
  }
  toScreen(p.h.pt(0,0,0,q),point);
  const diameter=Math.min(V.w/stage.lanes.length*1.14,150);
  const x=point.x-diameter/2,y=point.y-diameter/2;
  ring.style.cssText='left:'+x+'px;top:'+y+'px;width:'+diameter+'px;height:'+diameter+'px;color:'+(grade==='P'?'#ffe493':'#8effe2');
  ring.effect?.cancel();
  ring.effect=ring.animate([{opacity:.86,transform:calm.matches?'none':'scale(.82)'},
    {opacity:0,transform:calm.matches?'none':'scale(1.15)'}],{duration:calm.matches?105:205,easing:'ease-out'})
}
