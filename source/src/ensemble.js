// 每個應答都屬於這次操作。只讀當前和聲的低音、和弦與玩家唱出的音，
// 同一口裡分左右位置，不從節拍軌啟動其他聲部。
export function chorus(song,bank,lane,q,span,accent,answer){
  const h=bank.harmony.findLast(x=>x[0]<=q.b+.001);
  if(!h||q.b>=h[0]+h[1]||span<.057)return;
  const [start,,root,chord]=h,b=q.b,down=Math.abs(b-start)<.001;
  const side=(Math.floor(b*2)%4<2?-1:1);
  const leader=q.T,odd=b%2>=1,half=b%1!==0;
  const seats=Object.keys(bank.s).length;
  // 各顆打呼有自己的起音，先讓出主唱的位置。相同音高輪流換人的喉音。
  const play=(pitch,delay,g,d,pan,seat)=>{
    const len=Math.min(span-delay,d);
    if(len<.04||pitch==null||pitch===leader)return;
    const source=seat==null?null:bank.s[seat%seats].find(x=>x[0]===pitch);
    const clip=source?[source[1],source[2]]:bank.res[pitch];
    if(clip)answer(clip,delay,len,accent*g,pan)
  };
  const bass=(gain,d=.31,delay=.014)=>{
    play(root,delay,gain,d,-.26);
    if(root<46)play(root+12,delay+.017,gain*.55,d*.79,.26,lane+1)
  };
  const stack=(gain,d,delay=.029,strum=.013)=>{
    const order=odd?[...chord].reverse():chord;
    order.forEach((p,k)=>play(p,delay+strum*k,gain*(k===1?.86:1),d,k%2?.86:-.85,lane+k+1))
  };
  const octave=(gain,d=.44,delay=.018)=>{
    const low=leader>=62;
    play(leader+(low?-12:12),delay,gain,d,side*.68,lane+1)
  };
  const reply=(strength,delay=span*.49)=>{
    play(chord.at(odd?0:-1)??root,delay,strength,.20,-side*.92,lane+2)
  };

  if(q.ty==='hold'&&span>.8){
    // 手指壓著才聽得到長音中間的低聲部。長拍切成三次換氣，保住主唱。
    const beats=song===8?5:song===7?3:2;
    for(let k=1;k<beats;k++){
      const t=span*k/beats;
      if(k%2===0)bass(.47,.29,t);
      else{
        play(root,t,.43,.22,-side*.77);
        play(leader-12,t+.027,.39,.22,side*.72,lane+1)
      }
    }
  }
  if(song===3){
    // 巡房開始時兩床輪答，越唱越多，尾聲齊吼。被手電筒照著時不加鍵。
    const gang=b>=84,sprint=b>=148;
    if(down||!half&&gang)bass(down?(sprint?.83:.72):.48,sprint?.25:.31);
    if(!down&&!half&&!gang)reply(.43,.032);
    if(half&&!gang)play(chord.at(-1),.024,.47,.15,side*.82,lane+1);
    if(gang||odd)stack(sprint?.42:gang?.36:.28,sprint?.19:.15,.031,half?.006:.016);
    octave(sprint?.55:gang?.47:.32,.29);
    if(span>.33){
      if(odd||gang)bass(.47,.16,span*.54);
      reply(.57,span*.61)
    }
    // 兩下重音之後才是全寢噤聲。高聲部下面用低吼回一聲，避免尖聲獨響。
    if(sprint&&leader>=80&&!half){
      play(leader-24,.032,.67,.23,side*.72,lane+2);
      bass(.72,.15,.107);
      if(b%8===1)play(leader-12,.14,.51,.12,-side*.9,lane+1)
    }
    if(b>=188&&down)stack(.31,.12,span*.56,.009);
  }else if(song===1){
    // 弱拍一左一右，長音用兩聲短鼾接起來。
    if(down||!half&&!odd)bass(.64,.32);
    if(!down||b>=104)stack(half?.32:.35,.17,.024,.017);
    octave(.29,.29);
    if(span>.36)reply(.56);
    if(span>.67)stack(.30,.18,span*.73,.011)
  }else if(song===2){
    // 車輪的前後兩下從走道兩側交錯進來。
    if(!half)bass(.64,.27);
    stack(half?.33:.27,.18,.025,.023);
    octave(.28,.32);
    if(span>.21)reply(.47,span*.56);
    if(span>.52)bass(.46,.17,span*.72)
  }else if(song===5){
    // 音樂廳的四個聲部依序進場，長音有前後排接力。
    bass(down?.63:.41,.39);
    octave(odd?.44:.34,.54);
    stack(b>=132?.43:.35,.39,.038,b<132?.046:.018);
    if(span>.44)reply(.43,span*.54);
    if(span>.70){bass(.46,.31,span*.53);stack(.26,.26,span*.68,.034)}
  }else if(song===6){
    // 翻書時快速分解和弦，第四個八拍改由高到低。
    if(down)bass(.55,.24);
    octave(.28,.15);
    const order=b%8>=4?[...chord].reverse():chord;
    order.forEach((m,i)=>play(m,.026+i*Math.min(.12,span*.21),.46,.154,
      (i-1)*.84,lane+i+1));
    if(span>.42)reply(.49,span*.73)
  }else if(song===7){
    const gallop=b>=114;
    if(down||!half)bass(gallop?.69:.57,gallop?.17:.33);
    octave(.38,gallop?.15:.31);
    if(!half||!down)stack(.32,gallop?.128:.24,.023,.009);
    if(span>.16)reply(gallop?.52:.40,span*(gallop?.59:.48));
    if(span>.48)bass(.54,.19,span*.73)
  }else if(song===8){
    // 短動機由低音加重，長拍留下回音，保住原譜的停頓。
    bass(down?.74:.48,.32);
    octave(.43,.42);
    stack(odd?.42:.32,.26,.026,.011);
    if(span>.27)reply(.47,span*.62);
    if(span>.61)stack(.36,.26,span*.72,.021)
  }
}
