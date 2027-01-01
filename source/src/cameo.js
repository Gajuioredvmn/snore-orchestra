import {fill,TOUR,LAST,isTour} from './tour.js';
// 只在那一拍真的出聲後亮起，所有道具共用同一塊無觸控的小畫布。
import {T,V} from './gl.js';
import {SP} from './fx.js';
const box=document.createElement('canvas');
box.width=344;box.height=100;
// 放在飛羊的後面。道具用螢幕座標，換邊、鏡頭和落點都不會飄。
let screen,tex;
function prepare(){
  const geom=new T.PlaneGeometry(2,2);
  tex=new T.CanvasTexture(box);tex.generateMipmaps=false;tex.minFilter=T.LinearFilter;
  const mat=new T.MeshBasicMaterial({map:tex,transparent:true,depthTest:false,depthWrite:false});
  screen=new T.Mesh(geom,mat);screen.frustumCulled=false;
  mat.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',
      'gl_Position=modelMatrix*vec4(position,1.);')
  };
  screen.renderOrder=-2;SP.s.add(screen)
}
const subs=document.getElementById('sub'),tip=document.getElementById('tip');
let inset;
addEventListener('resize',()=>inset=null);
const c=box.getContext('2d');
const art={},quiet=matchMedia('(prefers-reduced-motion:reduce)');
const captions=[null,
 ['山屋外的低音','熊也跟著打呼','熊的低音獨奏','隔壁山頭抗議','#ffc469'],
 ['末班車廣播','終點站到了','廣播跳針中','到、到、到了','#a9eeff'],
 ['士兵的手機','來電・班長','自訂鈴聲','班長的鼾聲','#80ffd0'],
 ['快訊　教召寢室','全寢同步打呼','本台獨家','班長也睡著了','#ffbb91'],
 ['第一小提琴','我練了二十年…','第一小提琴','輸給一個鼻孔？','#ffd674'],
 ['圖書館員','噓、噓、噗次','全館請安靜','噓、噓、噗次噓','#dab1ff'],
 ['打呼！打呼！','交響樂團','全院熟睡','即將上映','#ffac83'],
 ['心電圖','跟著鼾聲跳','安眠醫師','忍不住打拍子','#7dffcc']
];
fill(captions,'cameo',['','','','','#ffd674']);
const path=(str,col,w)=>{
  const p=new Path2D(str);
  if(w){c.strokeStyle=col;c.lineWidth=w;c.stroke(p)}
  else{c.fillStyle=col;c.fill(p)}
};
const dot=(x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
const rect=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
function portrait(k){
  const pic=art[k]??=new Image();
  if(!pic.src){pic.onload=()=>{frame=-1};pic.src=`a/f_${k}.webp`}
  if(pic.naturalWidth)c.drawImage(pic,-18,-18,36,36)
}
function icon(n,p,z){
  const ink='#1e1832',white='#fff3cb';
  switch(n){
    case 1:
      for(const x of [-11,11]){dot(x,-11,6,'#bf7449');dot(x,-11,3,'#883f35')}
      dot(0,0,15,'#c7824c');dot(0,5,9,'#ffe1a0');
      path('M-11 -3q3 3 6 0M5 -3q3 3 6 0',ink,1.8);
      dot(0,1,3,ink);dot(0,8,2+3*p,ink);break;
    case 2:
      rect(-18,-6,11,12,3,z);path('M-9 -5L4 -14V14L-9 5Z',z);
      path('M9 -6Q15 0 9 6M13 -10Q23 0 13 10',white,1.5+1.2*p);break;
    case 3:
      rect(-12,-20,24,40,5,z);rect(-10,-18,20,35,4,ink);
      dot(0,-15,1,z);portrait('yan');rect(-4,14,8,1.6,.8,z);
      path('M-16 -5q-4 5 0 10M16 -5q4 5 0 10',z,1.7);break;
    case 4:
      rect(-18,-12,36,25,4,z);rect(-16,-10,32,20,3,ink);portrait('yan');
      path('M-6 -17L0 -12L7 -17M-8 16H8',white,2);break;
    case 5:
      c.rotate(.64);dot(0,-3,7,'#ce784c');dot(0,8,10,'#e49e59');
      path('M0 -18V13',ink,4);path('M0 -16V13',white,1);
      for(const x of [-5,5])dot(x,4,1.5,ink);
      c.translate(p*5,0);path('M-16 0H16',white,1.7);break;
    case 6:
      portrait('jing');c.rotate(.5);rect(9,3,5,15,2,z);dot(11,0,6,ink);dot(11,0,5,z);
      path('M8 -2h6M8 1h6',ink,1);break;
    case 7:
      dot(-2,0,16,z);c.save();c.rotate(.3*p);
      for(let i=0;i<5;i++){c.rotate(Math.PI*.4);dot(-2,-10,4,ink)}
      c.restore();dot(-2,0,1.7,ink);path('M-2 15H19',z,2);break;
    case 8:
      portrait('mian');
      dot(13,13-7*p,5,'#ffcf93');path('M6 19L13 13',white,2);break
  }
}
let last,frame;
export function cameo(g){
  if(g)g.signBottom=0;
  const q=g?.run&&!g.dead&&g.guest,age=q?g.t-q.t:-1;
  if(!q||g.bt>=q.until||subs.matches(".up.on")||tip.classList.contains("on")||age<0||age>q.d||g.ovation?.finale){
    if(last){last=null;screen.visible=false}
    return
  }
  const f=quiet.matches||g.lightFX?0:Math.min(10,Math.floor(age*28));
  if(!screen)prepare();
  if(inset==null)inset=(parseFloat(getComputedStyle(document.getElementById('shp')).top)||10)-10;
  const w=Math.min(185,Math.max(148,.46*V.w)),h=w*50/172;
  screen.position.set(0,1-2*(66+inset+h/2)/V.h,0);
  screen.scale.set(w/V.w,h/V.h,1);
  screen.visible=true;
  g.signBottom=(69+inset+h)/V.h;
  if(q===last&&frame===f)return;
  frame=f;last=q;tex.needsUpdate=true;
  const p=quiet.matches?0:(1-f*.1)**2,n=q.song,words=captions[n],i=q.second?2:0,z=words[4];
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,172,50);
  c.lineJoin=c.lineCap='round';rect(1,1,170,48,11,'#191429e8');
  rect(4,4,44,42,9,'#fff4c91a');
  c.save();c.translate(26,25-2*p);c.rotate((q.b%2?1:-1)*p*.14);icon(n,p,z);c.restore();
  c.textBaseline='middle';c.font='12px Huninn,sans-serif';c.fillStyle=z;
  c.fillText(words[i],54,15,n===8?62:109);
  c.font='16px Huninn,sans-serif';c.fillStyle='#fff6de';c.fillText(words[i+1],54,34,110);
  if(n===8){
    c.save();c.translate(113,15);c.scale(1,.2+.8*p);
    path('M0 0H7L11 -3L14 0L19 -10L23 7L26 -4L29 0H48',z,1.5);c.restore()
  }else for(let j=0;j<4;j++){
    const h=2+Math.abs(Math.sin(j+q.b))*(4+7*p);rect(144+5*j,14-h/2,2,h,1,z)
  }
}
