// 場地：載入模型、背景、人；每一關自己的規則與演出
import {T,V,scene,over,setCam,fit,cam,post} from './gl.js';
import {unpack,Cloth,L,LC,add,clear} from './people.js';import {Head,Quilt} from './toy.js';
import {BG,Prop,plate,word,atReset,atDone,emit,im,loadFlock} from './fx.js';
import {Person,cl,sm,mix} from './rig.js';
import {AU,sfx,snore,voice,loadInst,loadVoice,amb,at} from './audio.js';
export const bg=new BG();
const hc={};export const headData=k=>hc[k]||(hc[k]=unpack(`a/h_${k}.json`));
let OC=null;let props;export const loadProps=async()=>props||(props=await unpack('a/props.json'));
const F={a:'DelaGothicOne',b:'Huninn',c:'RampartOne',d:'YujiBoku',e:'LXGWMarkerGothic',f:'Iansui'};
// 鼾字：字型、上下漸層、輕聲三款、爆發一款
export const WD={fan:['a','#ffd9a0','#ff8a3c',['呼嚕—','齁——','哼齁—'],'呼嚕嚕嚕—'],zhen:['b','#ffd3ec','#ff6fb4',['吁～','呼嘶～','哼～呼'],'呼嚕嚕～～'],xia:['e','#c9fff1','#3cc9b4',['咻～','噓～','嘶～'],'咻—————'],
 lai:['b','#dfe6f5','#8fa6cf',['呼～','嗯…呼','齁～'],'呼啊啊—'],du:['e','#d6ecff','#58a6ff',['嘶呼','呼呼','哼嗯'],'呼嚕！'],cai:['f','#ffe0c4','#f29a5c',['呵～呼','齁～','唏～'],'呵呵呼～～'],ke:['b','#ffd6e6','#ff7fae',['啾～','咪～','噗咿～'],'啾嗚～～～'],
 hu:['a','#e7f3b0','#9cbf3a',['呼嚕！','轟隆','齁！'],'轟隆隆隆—'],meng:['a','#d9ecff','#6f9fe0',['哈—呼','呼嚕','齁嗯'],'哈啊啊—'],fang:['c','#fff2a8','#d8b52a',['噗','噗～','卜！'],'噗嚕嚕嚕—'],yao:['e','#f3e9d2','#c9a46a',['喀滋','嘰嘎','喀喀'],'嘰嘎嘎嘎'],yan:['a','#e4d9ff','#8f6fe0',['嗡——','隆——','齁——'],'嗡隆隆隆—'],
 ba:['a','#ffd2b8','#e5603a',['吼——','齁齁','呼！'],'吼嚕嚕嚕—'],ma:['b','#ffe1ef','#e8649a',['嗯哼～','呼碎碎','噓呼～'],'呼碎碎碎—'],jie:['e','#e3dcff','#9a83f0',['呼咿～','咻～','嘶～'],'咻咿————'],dog:['b','#f7dcb8','#cf8f4a',['嗚嚕','呼嗚～','噗嚕'],'嗚嚕嚕—'],baby:['f','#fff','#ffc4d4',['噗啾','呼咿','啾'],'噗啾～～'],mo:['f','#fff','#b9c4e8',['Zzz','呼…','…嚕'],'呼——'],
 wen:['e','#dcefff','#4f97e0',['書～','呼書～','嗯…書'],'書書書書—'],bao:['a','#f3ead6','#a58a5c',['呼—報','齁——','噗沙—'],'早報晚報—'],lun:['b','#e9dfff','#9a7be8',['存～','呼存～','嘶～檔'],'存檔存檔～～'],tong:['f','#ffe3ee','#ff86b4',['咪～','呼嘰～','啾'],'從前從前～'],jing:['c','#fff','#c9a8ff',['噓——','噓～','…噓'],'噓————'],
 yu:['a','#ffe9b0','#e8a23c',['即—將','上映～','齁——'],'即將上映—'],mi:['f','#fff3c4','#ffc02e',['啵','啵啵','嗶啵'],'啵啵啵啵—'],lei:['b','#ffd6e4','#ff6f9f',['嗚～','呼～片','嗯～'],'嗚嗚嗚～～'],bian:['e','#d6f0ff','#5fb4e8',['劇—終','呼～終','嘶—'],'劇終————'],
 hou:['c','#dff5ff','#4fb0d8',['候～','等～','呼等～'],'等等等等—'],gan:['a','#dff5c9','#7fbf4a',['哈—啾','咳—嚕','呼咳'],'哈——啾！'],guo:['e','#ffd9d0','#ff7f66',['癢～','呼癢～','抓抓'],'癢癢癢癢—'],liu:['b','#d0f2ff','#46b8e6',['嘶嚕','簌～','嘶嚕嚕'],'嘶嚕嚕嚕—'],mian:['c','#eef3ff','#8fa6e0',['安～','呼安～','眠——'],'安眠安眠—'],ao:['a','#fff3c0','#ff8a3c',['叮咚','歡迎～','叮～咚'],'歡迎光臨—'],yaoB:0};
export function words(ks,extra,small){atReset();for(const k of small||[]){const[f,c,c2,w]=WD[k];word(`w_${k}_0`,w[0],{font:F[f],px:50,c,c2,rise:.05,grow:.09})}for(const k of ks){const[f,c,c2,w,b]=WD[k];w.forEach((t,i)=>{word(`w_${k}_${i}`,t,{font:F[f],px:68,c,c2,rise:.05,grow:.09});word(`w_${k}_${i}g`,t,{font:F[f],px:68,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408',rise:.05,grow:.12})});word(`w_${k}_B`,b,{font:F[f],px:80,c,c2,rise:.02,grow:.07});word(`w_${k}_Bg`,b,{font:F[f],px:80,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408',rise:.02,grow:.07})}
  word('x0','唔…',{font:F.b,px:60,c:'#cfd6ea'});word('x1','嗯？',{font:F.b,px:60,c:'#cfd6ea'});word('q','？',{font:F.a,px:70,c:'#fff'});word('goodHit','命中',{font:F.b,px:46,c:'#acfbe2',ol:'#123735'});word('let','放！',{font:F.a,px:76,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408'});word('slide','滑！',{font:F.a,px:76,c:'#ffd3ec',c2:'#ff5fb0'});word('flick','撥一下',{font:F.b,px:46,c:'#e6dcff',ol:'#241a44'});word('shh','噓——',{font:F.c,px:100,c:'#fff',c2:'#c9a8ff',ol:'#2a1848'});word('flip','翻！',{font:F.a,px:76,c:'#f1ebff',c2:'#a78bf0',ol:'#241a44'});word('mash','狂點！',{font:F.a,px:80,c:'#fff',c2:'#ffe08a',ol:'#5a1408',grow:.10});word('full','爆滿！',{font:F.a,px:80,c:'#fff',c2:'#ff9a5a',ol:'#5a1408',grow:.10});word('relay','接力！',{font:F.a,px:72,c:'#ffd3ec',c2:'#ff5fb0'});word('both','一起！',{font:F.a,px:72,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408'});word('bothg','合體！',{font:F.a,px:72,c:'#fff',c2:'#ffd9a0',ol:'#3a1914'});word('team','默契！',{font:F.a,px:76,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408',grow:.05});word('miss0','莫眠呢？',{font:F.a,px:58,c:'#e6f1ff',c2:'#5aa0ff',ol:'#101c40'});word('miss1','敖葉呢？',{font:F.a,px:58,c:'#fff0e0',c2:'#ff8a3c',ol:'#40160a'});word('own0','歸莫眠',{font:F.a,px:62,c:'#e6f1ff',c2:'#5aa0ff',ol:'#101c40'});word('own1','歸敖葉',{font:F.a,px:62,c:'#fff0e0',c2:'#ff8a3c',ol:'#40160a'});word('rub','搓！搓！',{font:F.a,px:64,c:'#e4ffc9',c2:'#7fd04a'});word('no','噓！',{font:F.a,px:70,c:'#e4d9ff',c2:'#9a7cff',ol:'#1c1240'});word('fake','裝睡！',{font:F.a,px:96,c:'#fff6c8',c2:'#ffb21e',ol:'#3a1914'});word('off','放手！',{font:F.a,px:76,c:'#fff',c2:'#ffd24a',ol:'#5a0f08'});for(let i=1;i<4;i++)word('z'+i,'Z',{font:F.b,px:40+i*18,c:'#dfe6ff',ol:'#1b2140'});
  word('cnt3','４',{font:F.a,px:120,c:'#fff'});word('cnt2','３',{font:F.a,px:120,c:'#fff'});word('cnt1','２',{font:F.a,px:120,c:'#fff'});word('cnt0','１',{font:F.a,px:132,c:'#fff6c8',c2:'#ffb21e',ol:'#5a2408'});
  extra&&extra(word);atDone()}
export const unview=(x,y)=>[(x/V.w*2-1)*V.a/V.S+V.X,(1-y/V.h*2)/V.S+V.Y];
// ---- 一個佈景（遊戲用或過場用）----
export class Set{
  constructor(name,o={}){this.name=name;this.o=o;this.P=[];this.by={};this.C={};this.ty=0}
  async load(){const o=this.o,d=await unpack(`a/${this.name}.json`);await Promise.all([loadProps(),loadFlock()]);const m=d.m;this.m=m;this.cam=m.cam;V.E=m.E||0;clear();for(const c of[...over.children])over.remove(c);setCam(m.cam);post.bl.value=o.bl??.9;this.ppu=Math.tan(m.cam.fov*Math.PI/360)*(m.cam.dist||1);
    const s=m.vs;L.sc.value.set(s.N||0,s.L||0,s.D||0,s.M||0);const hd=await Promise.all(m.heads.map(h=>headData(h.k)));
    for(const c of m.cloth){const C=c.m&&c.m.kind==='q'?add(new Quilt(d,c.n,c.q,c.m)):add(new Cloth(d,c.n,c.q,c.L||2.3,(o.fab&&o.fab(c.n))??0,(o.amp&&o.amp[c.n])??o.amp0??.12,o.wid||.3,o.lw||1,c.m&&c.m.sh&&m.sh[c.m.sh]));this.C[c.n]=C;C.m=c.m;C.pv=c.m&&c.m.pv;C.rz=c.m&&c.m.rz;C.mesh.renderOrder=1}
    m.heads.forEach((h,i)=>{const b={};for(const g of'NLDM')b[g]=d.a[`head_${h.id||h.k}_${g}`];const H=add(new Head(hd[i],b,h.M,h.sh&&m.sh[h.sh])),p=new Person(h.k,H,{cl:(o.own?o.own(h.k,this.C):[this.C['bag_'+h.k]]).filter(Boolean),side:(o.side&&o.side[i])||(i%2?-1:1),rm:o.rm});this.P.push(p);this.by[h.id||h.k]=p;if(p.bub){p.bub.u.VP.value=H.u.VP.value;over.add(p.bub.mesh)}p.pg=[0,1].map(()=>null)});
    for(const[x0,x1,y0,y1,z0,z1]of m.occ||[]){const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0),o=new T.Mesh(g,OC||(OC=new T.MeshBasicMaterial({colorWrite:false})));o.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);o.renderOrder=-5;o.updateMatrixWorld(true);scene.add(o)}
    await bg.load('a/'+this.name,m.pl,V.E);bg.cam();const pn=o.pn||[0,0,1,0];L.pn.value.set(...pn);L.spotC.value.w=0;bg.u.win.value=0;bg.u.tv.value=0;bg.u.strobe.value.set(0,0,0,0);bg.u.beam.value.set(0,0,0,0);bg.u.fl.value=0;V.safe=o.safe||[-.44,.44,-.72,.86];fit();return this}
  // 燈光：n 夜 l 燈 m 晨，dream 0..1
  light(n,l,m,d,dI=1){const u=bg.u;u.w.value.set(n,l,m,0);u.mask.value=d;u.wD.value=dI*.86;const e=sm(.25,.8,d);L.wN.value=n*(1-e);L.wL.value=l*(1-e);L.wM.value=m*(1-e);L.wD.value=e*dI*(this.o.dg||.66);
    const S=L.sc.value;Prop.sky.value.set(.10*n+.03*l+.35*m,.14*n+.02*l+.38*m,.30*n+.01*l+.5*m).multiplyScalar(1-e).add(_t.set(.35,.2,.16).multiplyScalar(e));Prop.key.value.set(.35*n+1.1*l+1.6*m,.5*n+.62*l+1.25*m,.9*n+.25*l+.9*m).multiplyScalar(1-e).add(_t.set(2.,1.4,.8).multiplyScalar(e))}
  update(t,dt,bt,vt){for(const p of this.P)p.update(t,dt,bt,vt)}
}
const _t=new T.Vector3();
