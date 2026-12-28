// 安可過後，整座城市睡著了。莫眠的鏡頭仍由本來的角色骨架表演。
import { G,camSet,step } from './main.js';
import { shot } from './story.js';
import { T,V } from './gl.js';
import { plate } from './fx.js';
import { $,black,hide } from './ui.js';
import * as A from './audio.js';

const quiet=matchMedia('(prefers-reduced-motion: reduce)');
const tau=Math.PI*2,cl=x=>Math.max(0,Math.min(1,x));
const ease=(a,b,x)=>{const u=cl((x-a)/(b-a));return u*u*(3-2*u)};
const rnd=i=>Math.sin(783.82*i+41.3)*229.32%1*.5+.5;
const clouds=['M-95 30Q-72 13 -34 24Q-31 28 -49 29Q-74 29 -95 30','M10 -52Q51 -70 84 -43Q61 -53 10 -52','M-63 57Q-23 41 15 55Q-27 50 -63 57'];
const land=['M-96 -31L-82 -79L-49 -89L-38 -76L-61 -54L-53 -45L-22 -46L-36 -25L-57 -16L-65 -4L-81 6L-77 23L-66 36L-77 37L-94 18Z',
 'M-76 37L-60 30L-37 36L-11 55L-25 77L-47 90L-52 69L-72 56Z',
 'M-20 -81L-7 -99L54 -96L102 -36L91 18L70 13L62 1L73 -13L64 -22L47 -8L35 -26L42 -45L20 -44L11 -62Z',
 'M28 33L56 23L81 43L54 72L47 66L40 49L22 49Z',
 'M-44 91L-21 81L8 78L37 90L17 103Z','M-35 -62L-8 -75L-3 -61L-26 -54Z'];
function paint(c,flock,t,H){
  const cx=210,cy=H*.5;
  const box=(x,y,w,h,f,r=0)=>{c.fillStyle=f;if(r){c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}else c.fillRect(x,y,w,h)};
  const dot=(x,y,r,f,h=r)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill()};
  const path=(d,f)=>{c.fillStyle=f;c.fill(new Path2D(d))};
  const line=(d,f,w)=>{c.lineWidth=w;c.lineCap='round';c.strokeStyle=f;c.stroke(new Path2D(d))};
  const soft=(x,y,r,f)=>{const s=c.createRadialGradient(x,y,0,x,y,r);s.addColorStop(0,f);s.addColorStop(1,'#00000000');dot(x,y,r,s)};
  const words=(s,x,y,size,f,font='Huninn')=>{c.fillStyle=f;c.font=size+'px '+font+',Huninn,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,402)};
  const star=(x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);path('M0 -1Q.04 -.05 .76 0Q.06 .07 0 1Q-.05 .04 -.76 0Q-.07 -.04 0 -1','#ffedaf');c.restore()};
  function snooze(x,y,u,dir=1){
    for(let i=0;i<3;i++){
      const f=(u-i*.37)/1.68;
      if(f<0||f>1)continue;
      c.save();c.globalAlpha*=ease(0,.14,f)*ease(1,.72,f);
      c.translate(x+dir*(22+Math.sin(5*f)*12+f*20),y-f*82);c.rotate(dir*(f-.25)*.65);
      words('Z',0,0,13+f*25,'#fff6cd','DelaGothicOne');c.restore()
    }
  }
  function town(y,u){
    c.save();c.translate(cx,y);c.scale(1.36-u*.6,1.36-u*.6);
    for(let l=0;l<3;l++){
      for(let i=-10;i<=10;i++){
        const x=i*38+l*15,seed=i*14+l*51;
        const h=62+rnd(seed)*130-l*58;
        const f=['#474876','#373563','#22203f'][l];
        box(x,-h,37,700,f,2);box(x+6,-h-8,23,9,f);
        for(let j=0;j<18;j++)for(let k=0;k<3;k++){
          const lit=rnd(seed*55+j*9+k)>.25+t*.24;
          box(x+4+k*11,-h+7+j*13,6,7,lit?['#efad7d','#ffe5af','#c399a3'][l]:'#17163375',1)
        }
      }
      if(!l){
        const x=102;
        box(x-2,-354,4,95,'#40416a');dot(x,-355,2,'#ff7972');
        box(x-8,-324,16,55,'#33385a');box(x-19,-193,38,240,'#2e3151');
        for(let j=0;j<8;j++){
          c.save();c.translate(x,-298+21*j);
          path('M-22 0H22L16 21H-16Z','#24355e');
          box(-21,0,42,2,j>t*2.7?'#94e5d4':'#445377');
          box(-13,4,6,16,'#afbaff31');c.restore()
        }
      }
    }
    box(-129,-112,192,341,'#241936',5);box(-122,-105,178,308,'#73506a',4);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)box(-113+i*41,-58+42*j,34,34,i===2&&j===0&&t<2.5?'#ffeea5':'#342d52',3);
    box(-134,-126,202,54,'#251c40',9);box(-130,-122,194,46,'#9e3d56',8);
    box(-111,-103,23,8,'#ffecbe',1);box(-104,-110,8,23,'#ffecbe',1);
    words('安 眠 診 所',-15,-98,24,'#fff2ca');
    if(t<2.5)soft(-13,-42,54,'#ffcb5dbb');
    snooze(-48,-150,t-.65,-1);snooze(107,-325,t-1.6);
    c.restore()
  }
  function world(x,y,r,moon,u){
    const breath=ease(0,.52,u)*ease(1.45,.88,u);
    c.save();c.translate(x,y);c.rotate(moon?.22:-.115);
    c.scale(r*.01,r*.01*(1+.034*breath));
    soft(0,0,152,moon?'#ffcd6d99':'#7bc0ffa0');
    const g=c.createRadialGradient(-36,-43,9,-19,-22,134);
    (moon?['#fff4b4','#ffd681','#dc7965']:['#75d6ec','#4d95db','#3f336e']).forEach((f,i)=>g.addColorStop(i*.5,f));
    dot(0,0,102,moon?'#ffecaa':'#a4e7ef');dot(0,0,100,g);
    c.save();c.clip();
    if(!moon){
      c.translate((u-1)*-3,0);for(const d of land)path(d,'#57bb9e');
      c.translate(0,-5);for(const d of land)path(d,'#9fd681');
      for(const d of clouds)path(d,'#fffffec2')
    }else for(const [a,b,d]of [[-38,-61,15],[-56,-40,9],[48,-57,10],[61,36,16],[38,48,6],[-41,62,8]]){
      dot(a,b+3,d,'#ffed9b');dot(a,b,d,'#d08c5870')
    }
    c.restore();
    dot(-40,5,15,'#fa838399',8);dot(40,5,15,'#fa838399',8);
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      if(moon&&t<5.74){dot(30,-15,8,'#452443',12);dot(32,-18,3,'#fff')}
      else line('M16 -17Q28 -5 43 -18','#392044',5);
      c.restore()
    }
    dot(0,13,6+7*breath,'#592444',4+14*breath);
    if(breath>.4)dot(0,15+9*breath,6*breath,'#ff908d',3*breath);
    if(!moon){
      c.save();c.translate(-49,-74);c.rotate(-.5);
      path('M-46 0Q-20 -93 77 -38L99 -12Q61 -39 53 4Z','#d65267');
      line('M-24 -18Q5 -54 29 -49M6 -5Q27 -29 50 -32','#ffba85',7);
      box(-55,-11,118,22,'#ffefd4',11);dot(99,-10,15,'#fff2df');c.restore()
    }
    c.restore();
    snooze(x+r*.58,y-r*.4,u+.08,moon?-1:1)
  }
  // 最後一隻來收拾安可撒下的彩紙，掃兩下，自己也睡著了。
  function cleaner(u,y){
    const nap=ease(1.09,1.47,u),enter=ease(-.02,.64,u);
    const move=quiet.matches?0:1,sweep=Math.sin(u*10)*move*(1-nap);
    const x=282+(1-enter)*move*105;
    c.save();c.globalAlpha*=ease(-.03,.16,u);c.translate(x,y);
    dot(-24,53,92,'#130d2866',11);
    for(let i=0;i<12;i++){
      const pile=ease(.03+.05*i,1+.02*i,u);
      c.save();c.translate(-95+rnd(i)*19+(1-pile)*rnd(i+47)*88,51+rnd(15+i)*12);
      c.rotate(i);box(-4,-2,9,5,['#ff617b','#ffd784','#6fdecf','#e7ccff'][i%4],1);c.restore()
    }
    c.save();c.translate(-14*nap,nap*17+3*sweep);c.rotate(-.53*nap);
    c.drawImage(flock,(nap>.36?2:3)*220,0,220,220,-61,-61,122,122);
    path('M-23 15L24 15L33 38Q4 49 -33 38Z','#157a89');
    box(-23,15,47,5,'#ffdf86',2);box(-12,23,24,13,'#7fe3dc',3);
    path('M-32 -45Q-24 -72 12 -60Q32 -56 31 -40Z','#117283');
    box(-41,-47,72,10,'#40c5be',5);box(-10,-57,16,11,'#fff0bc',4);
    c.restore();
    c.save();c.translate(-41,-2+nap*10);c.rotate(.42+.29*sweep-.22*nap);
    box(-5,-69,10,109,'#84432b',5);box(-3,-68,4,98,'#f9b253',2);
    path('M-13 26L13 26L25 61Q0 67 -25 61Z','#e79537');
    for(let i=-2;i<=2;i++)line('M'+(i*5)+' 35L'+(i*9)+' 60','#ffe387',3);
    box(-15,24,30,11,'#ba3547',4);dot(1,3,10,'#392742',8);
    c.restore();
    if(nap>.45)snooze(-32,-22,u-1.18,-1);
    c.restore()
  }
  // 左右兩排一隻隻睡倒。謝幕還想喊安可，最後又剩莫眠一個人醒著。
  function seats(start,final){
    if(!flock.naturalWidth)return;
    const u=t-start,reduce=quiet.matches;
    const y0=H*.83+34,dy=Math.max(42,(H-y0)*.41);
    for(let j=0;j<3;j++){
      const z=95+j*16;
      for(let i=-1;i<=6;i++){
        const id=j*8+i,x=(i+.5)*80+(j%2?35:0),d=x<210?-1:1;
        const lag=.16*j+.13*(i+1);
        const rest=ease(lag,lag+.36,u);
        const lift=reduce?0:(1-ease(-.4+j*.13,.09+j*.13,u))*z*2;
        const breath=reduce?0:Math.sin(id+3*u)*rest;
        const y=y0+dy*j+lift+rest*8+breath*1.6;
        if(y-z/2>H)continue;
        c.save();c.translate(x,y);c.rotate(d*(.05+.38*rest));
        c.scale(1,1+.016*breath);
        const f=rest>.28?2:3;
        c.drawImage(flock,f*220,0,220,220,-z/2,-z/2,z,z);
        c.restore();
        if(j===0&&i%2===0&&rest>.8){
          const x1=x+d*19,y1=y-z*.43;
          c.save();c.globalAlpha*=rest;
          c.font='bold 19px Huninn,sans-serif';c.textAlign='center';c.textBaseline='middle';
          c.strokeStyle='#341e45';c.lineWidth=4;c.strokeText('Z',x1,y1);
          words('Z',x1,y1,19,'#ffe392');
          c.restore();
        }
      }
    }
    if(final){
      cleaner(u,H-86);
      const awake=u<1.32;
      box(awake?44:72,H*.686-28,awake?332:276,53,'#21172cf2',19);
      words(awake?'清醒人數　２ ／ 莫眠、清潔羊':'清醒人數　１ ／ 莫眠',210,H*.686,21,'#ffebbb')
    }
  }
  // 上市那天。銅鐘落在指揮的右側，鏡頭中央留給原來的莫眠。
  function listing(u){
    const move=quiet.matches?0:1,h=cy+Math.min(115,H*.148);
    const rise=ease(2.72,3.50,u),strike=ease(3.56,3.92,u),back=ease(3.92,4.32,u);
    const g=c.createLinearGradient(0,0,0,H*.42);
    g.addColorStop(0,'#150c27');g.addColorStop(1,'#170d2800');box(0,0,420,H*.42,g);
    const sign=H*.193;
    box(34,sign-65,352,115,'#221634',18);box(38,sign-61,344,107,'#fcce79',15);
    box(41,sign-58,338,101,'#2d203c',14);
    words('夢 境 羊 娛 樂',cx,sign-30,26,'#fff1be','DelaGothicOne');
    box(56,sign-5,308,34,'#104044',7);
    const prices=u<1.55?'羊市開盤　｜　掛牌典禮':u<3.92?'出席  88 羊　　清醒  0 羊':'成交  0 張　　睡倒  88 羊';
    words(prices,cx,sign+13,19,'#abf4cd');
    for(const d of [-1,1])for(let i=0;i<3;i++){
      const z=80-6*i,x=cx+d*(126+32*i);
      const sleep=ease(.46+i*.23+d*.09,1.1+i*.23+d*.09,u);
      const y=h-108+37*i+sleep*15;
      c.save();c.translate(x,y);
      c.rotate(d*(.05+.39*sleep)+Math.sin(u*3+i)*.05*move);
      if(flock.naturalWidth)c.drawImage(flock,(sleep>.53?2:3)*220,0,220,220,-z/2,-z/2,z,z);
      path('M-25 16 L25 16 L29 35 L-29 35Z','#281d34');
      path('M-12 16 L12 16 L0 35Z','#ffefd2');path('M-11 14 L11 23 L11 14 L-11 23Z','#e55755');
      c.restore();
      if(i===0&&sleep>.5)snooze(x,y-13,(u-.88)%2.2,d)
    }
    box(0,h+40,420,H-h,'#231635');
    for(let i=0;i<17;i++)box(i*26,h+40,12,H-h,'#442245');
    box(0,h+34,420,19,'#b94e49');box(0,h+34,420,5,'#ffde86');
    const swing=move*strike*Math.sin((u-3.92)*24)*Math.exp(-5*Math.abs(u-3.92));
    c.save();c.translate(307,h-15);c.rotate(swing*.14);
    dot(0,49,52,'#30173877',8);
    box(-52,36,104,11,'#8e4134',4);box(-46,32,92,8,'#fead36',4);
    dot(0,-27,10,'#d57c2c');dot(0,-30,7,'#ffdd70');
    path('M-39 23 Q-29 14 -29 2 Q-28 -23 0 -24 Q28 -23 29 2 Q29 14 39 23Z','#c96b21');
    path('M-35 19 Q-27 11 -27 0 Q-22 -26 5 -21 Q17 -16 17 -2 Q18 14 26 19Z','#ffbc32');
    dot(-15,-4,6,'#ffef9c',13);
    box(-42,17,84,12,'#f18424',6);box(-42,15,84,8,'#ffdd5f',4);
    c.restore();
    // 手腕帶動槌頭，落點與原本的短鈴音共用同一個時間。
    const a=-.34-.91*rise+1.28*strike-.59*back;
    const x=196+12*strike,y=h+23-39*rise+8*strike;
    line('M136 '+(h+22)+' Q162 '+(h+55)+' '+x+' '+y,'#331933',34);
    line('M136 '+(h+22)+' Q162 '+(h+55)+' '+x+' '+y,'#5585a1',27);
    c.save();c.translate(x,y);c.rotate(a);
    box(-21,-5,96,10,'#73352d',5);box(-17,-4,87,4,'#e89853',2);
    box(51,-20,25,40,'#773136',6);box(54,-16,19,33,'#da5135',4);
    box(50,-18,27,5,'#ffbd76',2);box(50,12,27,5,'#ffbd76',2);
    dot(-1,0,16,'#472534');dot(-2,-2,14,'#f7bb8b');dot(4,-8,9,'#ffcf9e',6);
    c.restore();
    if(u>=3.92&&u<4.6){
      const spread=(u-3.92)/.68;
      for(let i=0;i<11;i++){
        const angle=Math.PI+i*.54;
        star(304+Math.cos(angle)*(50+50*spread),h-15+Math.sin(angle)*(50+50*spread),13*(1-spread))
      }
    }
    const joke=u<1.65?'請董事長敲鐘！':u<3.92?'……還是我來吧。':'莫眠，加班第一天。';
    box(62,h+65,296,52,'#190f26',13);
    words(joke,cx,h+91,22,'#ffe6b6');
    seats(22.6,false);
    if(u<.38||u>6.35)box(0,0,420,H,'rgba(8,6,17,'+Math.max(1-ease(0,.38,u),ease(6.35,6.86,u))+')')
  }
  // 羊群直播留下八首錄音。評論是劇情的一部分，沒有真的發布評分或註冊通知。
  function album(u){
    const moving=!quiet.matches,plum='#251731',paper='#fff3db',mint='#89f1cc',gold='#ffcc66';
    const face=(x,y,r,k)=>{
      dot(x,y,r,'#5a405e');
      if(flock.naturalWidth)c.drawImage(flock,k*220,0,220,220,x-r,y-r,2*r,2*r)
    };
    const rating=(x,y,count,r=9)=>{
      for(let j=0;j<5;j++){
        c.beginPath();
        for(let i=0;i<10;i++){
          const v=r*(i%2?.48:1),a=i*Math.PI/5-1.57;
          c[i?'lineTo':'moveTo'](x+2.55*r*j+Math.cos(a)*v,y+Math.sin(a)*v)
        }
        c.closePath();c.fillStyle=j<count?'#ffb039':'#d4c8bd';c.fill();
        c.lineWidth=1.2;c.strokeStyle=j<count?'#a36024':'#9d8c85';c.stroke()
      }
    };
    const page=ease(9.9,10.5,u);
    if(page<1){
      c.save();c.globalAlpha*=1-page;
      const d=c.createLinearGradient(0,0,0,H);
      d.addColorStop(0,'#0c0c26');d.addColorStop(.57,'#412547');d.addColorStop(1,'#170f28');
      box(0,0,420,H,d);
      // 手機上也讓三則評論和署名同時留在畫面中，最後才向上捲動。
      const h=Math.min(670,H-87),y=(H-h)/2+18;
      c.translate(210,y);c.scale(Math.min(1,h/650),Math.min(1,h/650));c.translate(-210,0);
      const scroll=114*ease(6.75,7.5,u);
      c.translate(0,-scroll);
      words('夢 境 羊 娛 樂　・　新 碟 發 行',cx,26,15,mint);
      const turn=ease(.1,1.07,u);
      c.save();c.translate(166+86*turn,136);c.rotate(moving?u*1.62:0);
      for(let i=0;i<15;i++)dot(0,0,89-4*i,i%2?'#282942':'#151629');
      for(let j=0;j<2;j++){
        c.rotate(Math.PI);c.fillStyle='#aeb9ef36';c.beginPath();c.moveTo(0,0);c.arc(0,0,88,.12,.55);c.fill()
      }
      dot(0,0,32,'#fc9466');dot(0,0,6,plum);c.restore();
      c.save();c.translate(163,135);c.rotate(-.057);
      box(-94,-94,188,188,gold,7);box(-89,-89,178,178,'#422962',4);
      dot(-13,-20,53,gold);dot(6,-35,47,'#422962');
      for(let i=0;i<11;i++)star(rnd(i+43)*155-76,rnd(i+300)*110-77,3+i%5);
      face(5,-1,45,2);words('Z',37,-51,20,mint,'DelaGothicOne');
      words('打呼交響樂團',0,59,25,paper,'DelaGothicOne');c.restore();
      words('全球最強助眠專輯',210,270,30,paper,'DelaGothicOne');
      words('全 8 首　・　觀眾席現場錄音',210,305,17,mint);
      const list=[
        [1.26,'睡前再一首','太有效了，第一首就睡著。',''],
        [3.04,'羊咩咩','買了半年，還不知道','第二首是什麼。'],
        [4.96,'退費中','本來想退貨，結果每次','申請都睡著。'],
        [7.38,'莫眠','八首我都聽完了。','']
      ];
      for(const [i,[start,name,a,b]] of list.entries()){
        const k=ease(start,start+.28,u);if(!k)continue;
        c.save();c.globalAlpha*=k;c.translate(0,333+i*106+(moving?19*(1-k):0));
        box(22,4,376,96,'#190f24',17);
        box(22,0,376,96,i===3?'#ffd7bf':paper,17);
        if(i===3){
          dot(62,47,25,'#602846');words('莫',62,47,27,paper,'Huninn')
        }else face(62,47,25,[2,1,3][i]);
        words(name,132,21,15,'#793b36');
        rating(267,21,i===3?1:5,10);
        words(a,i===3?228:237,b?49:59,i===3?27:20,plum,i===3?'DelaGothicOne':'Huninn');
        if(b)words(b,237,75,20,plum);
        c.restore()
      }
      c.restore()
    }
    if(page>0){
      c.save();c.globalAlpha*=page;
      const shift=ease(10.1,10.9,u),nudge=moving?Math.sin(59*u)*ease(11.94,12,u)*ease(12.48,12.15,u):0;
      // 遮住診所的牆和其他人，枕頭中央留給莫眠的 3D 臉與眼神。
      const y=H*.405;
      const room=c.createLinearGradient(0,0,0,H);
      room.addColorStop(0,'#18112b');room.addColorStop(1,'#54416a');
      c.save();c.beginPath();c.rect(0,0,420,H);c.save();c.translate(212,y);
      c.moveTo(-126,-39);c.bezierCurveTo(-160,-102,-76,-153,0,-152);
      c.bezierCurveTo(80,-153,157,-95,126,-39);
      c.bezierCurveTo(127,-2,112,44,83,75);
      c.quadraticCurveTo(89,99,80,125);c.lineTo(-80,125);
      c.quadraticCurveTo(-91,103,-84,75);c.bezierCurveTo(-116,44,-127,-2,-126,-39);
      c.closePath();c.restore();c.clip('evenodd');
      box(0,0,420,H,room);
      for(let i=0;i<38;i++)star(rnd(i+31)*420,rnd(i+98)*H*.35,2+(i%4));
      const top=y-162;
      box(5,top,410,350,'#462539',42);
      box(11,top+7,398,356,'#905356',38);
      box(14,top+19,392,310,'#f2bc8e',36);
      box(24,top+32,372,325,'#ffe3b7',45);
      for(const side of [-1,1]){
        const x=210+side*150;
        for(let j=0;j<4;j++)line('M'+(x+side*23)+' '+(y-58+j*38)+'l'+(-side*17)+' 11','#e5b38e',4)
      }
      c.restore();
      const a=y+120;
      box(18,a-6,384,290,'#ede0b7',21);box(21,a+3,378,320,'#42507a',20);
      box(32,a+21,356,310,'#30395b',19);
      const h=H*.655+30*(1-shift);
      c.save();c.translate(210+nudge*4,h);c.rotate(.078+nudge*.035);
      box(-61,-40,122,201,'#211628',18);box(-57,-37,114,192,'#647192',16);
      box(-52,-32,104,186,'#28314c',13);box(-42,-20,47,26,'#111a30',13);
      for(const x of [-30,-11]){dot(x,-7,8,'#68658b');dot(x,-7,6,'#111322');dot(x+2,-9,2,'#b8f2ff')}
      box(-35,32,70,49,'#edd8a8',6);words('失眠中',0,56,19,'#422747');
      dot(66,52,24,'#d7907c',43);dot(64,45,22,'#ffc6a1',40);
      c.restore();
      const quilt=H*.754;
      box(-20,quilt,460,H,'#254356',40);box(-20,quilt+6,460,H,'#478895',40);
      for(let i=-1;i<5;i++)for(let j=0;j<4;j++){
        const x=i*94+(j%2?55:22),v=quilt+50+j*67;
        dot(x,v,14,'#f4d498');dot(x+6,v-4,12,'#478895');star(x+34,v-8,6)
      }
      words('凌 晨　0 4 : 0 8',210,Math.max(62,y-181),18,'#ffe4bc','Huninn');
      const pop=ease(12,12.35,u);
      if(pop){
        c.save();c.translate(0,H*.754-22+(moving?56*(1-pop):0));c.globalAlpha*=pop;
        box(17,5,386,120,'#100e22bf',22);box(17,0,386,120,'#fff5de',22);
        face(52,29,18,3);words('夢境羊音樂　・　剛剛',170,29,16,'#764240');
        words('恭喜您成為本專輯',210,62,22,plum);
        words('全球唯一完整收聽者！',210,93,26,'#a23a37','DelaGothicOne');c.restore()
      }
      c.restore();
      if(u>15.8)box(0,0,420,H,'rgba(9,5,19,'+ease(15.8,16.48,u)+')')
    }
  }
  c.clearRect(0,0,420,H);
  if(t<8){
    const k=ease(2.35,4.3,t),y=cy+H*(.165+.74*k);
    const sky=c.createLinearGradient(0,0,0,H);
    sky.addColorStop(0,'#0e102b');sky.addColorStop(.36,'#212356');sky.addColorStop(1,'#602c59');
    box(0,0,420,H,sky);soft(cx,y-138,490,'#ff989fc0');soft(54,cy+24,390,'#655ae080');
    for(let i=0;i<175;i++){
      const x=rnd(i*9)*420,Y=(rnd(i*4+1)*H+H*.54*k+t*.8)%H;
      if(i%11===0)star(x,Y,4+2*Math.sin(i+t*4));else dot(x,Y,.3+rnd(i*3),i%2?'#ceccfd90':'#fff0c3b0')
    }
    const p=ease(2.72,4.4,t);
    if(t<4.4){
      c.save();c.globalAlpha=1-p;
      town(y,cl(t*.24));c.restore()
    }
    if(p>0){
      c.save();c.globalAlpha=p;
      world(169,cy+59+504*(1-p)+4*Math.sin(t*3),121+230*(1-p),false,t-4.05);
      c.restore()
    }
    world(305+5*k,cy-144-64*(1-k)+5*Math.sin(2.3*t),47+12*k,true,t-5.94);
    if(t<.45||t>7.65)box(0,0,420,H,'rgba(7,4,16,'+Math.max(1-ease(0,.45,t),ease(7.65,8,t))+')')
  }else if(t<14.52){
    const g=c.createLinearGradient(0,H*.55,0,H);g.addColorStop(0,'#1c112600');g.addColorStop(1,'#1c112681');box(0,0,420,H,g);
    seats(8.65,false);
    if(t>=11){
      const y=H*.745;
      box(27,y-40,366,104,'#21172cf2',16);box(48,y-55,80,31,'#ffd68b',13);
      words('莫 眠',88,y-39,18,'#451c35');
      words(t<11.08?'……':t<11.94?'……所以，':t<12.72?'……所以，到底':'……所以，到底誰要哄我睡覺？',210,y+14,24,'#fff4d2')
    }
  }else if(t<19.02){
    box(0,0,420,H,'#080611');
    if(t>15.12){
      const u=t-16.65,b=ease(-.35,.32,u);
      soft(cx,cy+170,360,'rgba(165,54,93,'+(.6*b)+')');
      words('要不要再來一首？',210,cy-65*b,32,'#ffe8ae','YujiBoku');
      if(u>0){
        if(flock.naturalWidth)for(let j=0;j<4;j++)for(let i=0;i<=6;i++){
          const id=i+7*j,z=83+12*j,w=z*.85,q=Math.max(0,Math.sin(u*9+id*2));
          const f=q>.57?4:q>.12?3:2;
          c.drawImage(flock,f*220,0,220,220,cx+(i-3+j%2*.5)*w-z/2,cy+94+j*76-q*25+(1-ease(0,.4+j*.14,u))*H,z,z)
        }
        for(let i=0;i<104;i++){
          const x=rnd(2*i)*420+14*Math.sin(t*4+i),y=(u*190*(.8+rnd(4*i))-rnd(5*i)*H)%(H+30);
          c.save();c.translate(x,y);c.rotate(t*4+i);box(-2,-4,5,9,['#df5271','#ffd784','#6fdecf','#e7ccff'][i%4],1);c.restore()
        }
        if(u>.42){words('夢 境 羊 娛 樂 股 份 有 限 公 司',cx,cy-134,14,'#edb488');words('安 可　完',cx,cy+23,27,'#fff1d8');star(123,cy+20,9);star(297,cy+20,9)}
      }
    }
  }else if(t<21.61){
    seats(19.06,true);
    if(t>21.15)box(0,0,420,H,'rgba(8,6,17,'+ease(21.15,21.6,t)+')')
  }else if(t<28.5)listing(t-21.61);else album(t-28.5)
}
const cues=[
  [.63,'mian',41,.32,-.39,.93],[1.58,'ao',67,.31,.42,1.02],
  [2.54,'swish',.38,.82],[4.05,'mian',37,.79,-.27,1.61],
  [5.94,'ao',75,.58,.42,1.39],
  [15.13,'baa1',.54,1.03],[15.94,'baa0',.36,1.17],
  [16.65,'clap1',.86,1.04],[16.72,'clap1',.58,1.16,-.36],
  [16.81,'baa3',.32,1.23,-.71],[17.09,'baa2',.36,.89,.58],
  [17.57,'baa0',.22,1.17,-.4],[18.56,'baa3',.28,.87,.39],
  [22.05,'clap1',.54,1.13],[22.45,'baa1',.32,1.07,-.46],
  [23.2,'mian',41,.34,.31,1.02],[25.53,'bell2',.75,1,.36],
  [28.91,'paper',.57,.87],[29.8,'pop0',.59,1],[31.57,'pop1',.55,1],[33.49,'pop2',.6,1],
  [35.34,'swish',.33,.86],[35.94,'stamp',.7,.86],[38.63,'down',.32,1],
  [40.5,'ui2',.67,1],[40.69,'tick2',.51,1.12],[42.49,'baa1',.35,.94]
];
export async function epilogue(){
  A.stop(.08);A.bgm(false);A.amb(null);G.g=null;G.on.length=0;G.stop=false;
  await black(true,.22);
  const box=$('#coda'),skip=$('#coda button'),cv=$('#coda canvas'),c=cv.getContext('2d');
  const flock=new Image();flock.src='a/flock.webp';
  const [st,question]=await Promise.all([shot('cb',[.64,.87,.18],{black:0,cam:{}}),A.get('mo-encore.mp3').catch(()=>null),A.loadBase(),A.loadInst(['mian','ao']),flock.decode().catch(()=>{})]);
  const mo=st.by.mo;
  Object.assign(mo,{lidT:1.04,wake:1,wT:.08,mood:.04,look:[0,0],blink:30});
  // 先更新一次世界座標，再讓鏡頭對準指揮的臉。
  const nd=G.nd;G.nd=1;step(performance.now());G.nd=nd;
  const a=plate(mo.nose(new T.Vector3()),{});
  camSet({z:2.05,x:a.x-V.cx,y:a.y-V.cy-.055});
  box.hidden=false;hide('#blk');skip.focus({preventScroll:true});
  const sound=[],mouth=[];
  const sample=question?.b.getChannelData(0);
  const hop=question?Math.round(question.b.sampleRate/25):1;
  const length=question?.b.duration??3.35;
  // 每秒 25 格，跟原本的角色使用相同的雙參數嘴形。停頓時自然閉嘴。
  for(let i=0;i<=Math.ceil(length*25);i++){
    let energy=0;
    if(sample)for(let j=i*hop;j<(i+1)*hop&&j<sample.length;j++)energy+=sample[j]**2;
    const z=i/25,open=sample?cl(Math.sqrt(energy/hop)*6.1):z>.6&&z<1||z>3?0:.2+.55*Math.sin(z*13)**2;
    mouth.push(open,(1+Math.cos(z*7))*.45*open)
  }
  function draw(t){
    const w=Math.round(Math.min(1080,cv.clientWidth*Math.min(2,devicePixelRatio))),h=Math.round(w*cv.clientHeight/cv.clientWidth);
    if(!w||!h)return;
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    c.setTransform(w/420,0,0,w/420,0,0);
    paint(c,flock,t,420*h/w);
    mo.lidT=1.04-ease(10.25,10.34,t)*ease(10.51,10.34,t);
    const last=ease(18.72,19.26,t);
    mo.look[0]=.42*ease(8.35,8.65,t)-.84*ease(9.1,9.32,t)+.42*ease(10,10.28,t);
    mo.look[1]=-.28*ease(8,8.3,t)*ease(10.5,10,t)+.22*last;
    mo.mood=.04+.29*ease(10.65,11.4,t)+.49*last;
    mo.lidT-=.33*last;
    if(t>=21.61){
      const look=ease(23.17,23.58,t)-ease(25.74,26.25,t);
      mo.look[0]=.65*look;mo.look[1]=-.31*look;
      mo.lidT=.81-.59*ease(25.4,25.53,t)*ease(25.72,25.56,t);
      mo.mood=.22+.69*ease(25.7,26.42,t)
    }
    if(t>=28.5){
      const u=t-28.5,surprise=ease(11.99,12.24,u);
      // 讓莫眠先看手機，再慢慢抬眼看向玩家。
      camSet({z:1.83,x:a.x-V.cx,y:a.y-V.cy-.095/V.s});
      mo.lidT=.84+.44*surprise;
      mo.look=[.08*(1-surprise),.62*(1-ease(12.88,13.75,u))];
      mo.mood=.64+.34*surprise;mo.wT=.15+.25*surprise;mo.blink=30
    }
    if(t>=11&&t<14.49)mo.say({d:length,t0:A.AU.ctx.currentTime-(t-11),v:{m:mouth}});
  }
  let raf;
  try{
    await new Promise(resolve=>{
      skip.onclick=resolve;
      const start=A.AU.ctx.currentTime;
      if(question&&A.AU.vol.vo&&!A.AU.mute){
        const {ctx,vo,vol}=A.AU;
        const s=ctx.createBufferSource(),n=ctx.createGain();
        s.buffer=question.b;n.gain.value=.95*vol.vo;
        s.connect(n);n.connect(vo);s.start(start+11);
        sound.push({s,n});
      }
      for(const [t,k,a,b,p,d] of cues){
        const when=start+t;
        sound.push(d?A.snore(k,a,{q:'l',g:b,pan:p,dur:d,when}):A.sfx(k,a,b,p,when))
      }
      const loop=()=>{
        const t=A.AU.ctx.currentTime-start;
        draw(t);
        if(t>=45)resolve();else raf=requestAnimationFrame(loop)
      };
      if(window.__dev&&G.still){G.codaFrame=draw;draw(0)}
      else loop();
    });
  }finally{
    cancelAnimationFrame(raf);skip.onclick=null;G.codaFrame=null;
    sound.forEach(q=>A.cut(q,.085));mo.talk=null;
    await black(true,0);box.hidden=true;
    cv.width=cv.height=1;
  }
}
