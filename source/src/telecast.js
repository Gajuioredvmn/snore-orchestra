// 老家電視只在換畫面時更新貼圖。平常的音量表由背景著色器繪製。
import {T} from './gl.js';

export const tCRT={value:null},signal={value:new T.Vector2()};
let screen,last;

function caption(ctx,line,x,y,size,ink,font){
  ctx.font=size+'px '+font+', Huninn, sans-serif';
  const m=ctx.measureText(line);
  ctx.fillStyle=ink;
  ctx.fillText(line,x+(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,
               y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
}

function count(ctx,value){
  const cream='#fff6c9',mint='#62ffd8',blue='#142759';
  const bg=ctx.createRadialGradient(144,80,12,144,80,156);
  bg.addColorStop(0,'#126a79');bg.addColorStop(1,blue);
  ctx.fillStyle=bg;ctx.fillRect(0,0,288,192);
  ctx.strokeStyle='#58c5cf';
  for(const r of [70,76]){
    ctx.lineWidth=r===70?4:1.5;
    ctx.beginPath();ctx.arc(144,80,r,0,Math.PI*2);ctx.stroke();
  }
  // 放映倒數的十字刻度。
  for(const side of [-1,1]){
    for(let i=-1;i<=1;i++){
      ctx.fillStyle=i?'#57a5b8':cream;
      ctx.fillRect(144+side*111-(i?9:22),77+i*16,i?18:44,6);
    }
  }
  caption(ctx,String(value),144,85,152,blue,'DelaGothicOne');
  caption(ctx,String(value),144,79,152,cream,'DelaGothicOne');
  for(let i=0;i<4;i++){
    ctx.fillStyle=i<value?mint:'#55739f';
    ctx.beginPath();ctx.arc(96+i*32,171,9,0,Math.PI*2);ctx.fill();
  }
}

function news(ctx,encore){
  // 兩行各四字，避開映像管邊緣。新聞帶只佔畫面下半部。
  ctx.fillStyle='#101f4d';ctx.fillRect(0,0,288,192);
  ctx.fillStyle='#85142e';ctx.fillRect(0,96,288,96);
  ctx.fillStyle='#fbd267';ctx.fillRect(0,93,288,4);
  caption(ctx,encore?'全場站著':'全場睡著',144,49,65,'#fff9e8','Huninn');
  caption(ctx,encore?'指揮睡著':'指揮站著',144,141,65,'#ffe587','Huninn');
}

// 特別報導的三張字卡沿用客廳真正的電視螢幕，不蓋住任何一張臉。
function alertCard(ctx,value){
  const [title,body]=value==='army'?['教召連線','全寢打呼']:value==='boss'?['帶頭打呼','竟是班長']:value==='sleep'?['連線中斷','鼾聲正常']:value===20?['鼾聲警報','老家巨響']:value===28?['找到震央','客廳沙發']:['專家證實','狗也打呼'];
  ctx.fillStyle='#102245';ctx.fillRect(0,0,288,192);
  ctx.fillStyle='#c21931';ctx.fillRect(0,0,288,94);
  ctx.fillStyle='#fff0a6';ctx.fillRect(0,94,288,5);
  caption(ctx,title,144,50,65,'#fff9e8','Huninn');
  caption(ctx,body,144,141,65,'#ffdf6f','Huninn');
}

export function telecast(g,bt){
  const b=g?.run&&!g.dead&&bt>=50.25&&bt<60?{start:50.25,end:60,kind:'alert',value:'sleep'}:g?.broadcast;
  const live=b&&bt>=b.start&&bt<b.end;
  const frame=live?(b.value??b.kind):null;
  signal.value.set(live?1:0,Math.min(1,(g?.combo||0)/12));
  if(!live||frame===last)return;
  if(!screen){
    const canvas=document.createElement('canvas');
    canvas.width=288;canvas.height=192;
    screen=canvas.getContext('2d',{alpha:false});
    const t=tCRT.value=new T.CanvasTexture(canvas);
    t.flipY=false;
    t.colorSpace=T.NoColorSpace;
  }
  if(b.kind==='count')count(screen,b.value);
  else if(b.kind==='alert')alertCard(screen,b.value);
  else news(screen,b.kind==='encore');
  tCRT.value.needsUpdate=true;
  last=frame;
}
