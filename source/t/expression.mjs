// 在 source 執行 node t/expression.mjs。用相同的鼾聲輸入隔離角色音色與音量的改變。
import assert from 'node:assert/strict';
import fs from 'node:fs';
const load = async file => import('data:text/javascript;base64,' + fs.readFileSync('src/' + file + '.js').toString('base64'));
const read = file => JSON.parse(fs.readFileSync('../a/' + file + '.json','utf8'));
const {arc, distance, colour} = await load('expression');
const {responseBank, shade} = await load('answers');
const rate = 22050;
const pcm = Float32Array.from({length:rate*32},(_,i)=>.22*Math.sin(i*.076)+.09*Math.cos(i*.53));
const bank = { b:{sampleRate:rate,getChannelData:()=>pcm},o:0 };
const cameos = {
  3:['yan',184,190,0],
  4:['cai',48,56,1],
  6:['jing',86,91,1],
  8:['mian',250,256,1],
};
for (let n=1;n<=8;n++){
  const j = read('live'+n), tune = {n,j,b:bank};
  const {beats} = read('m'+n);
  assert(arc(n,beats) > 1.72*arc(n,0), '強弱落差不足');
  assert(distance(n,beats) > distance(n,0));
  for(let b=0;b<=beats;b+=.25){
    assert(arc(n,b) > .55 && arc(n,b) < 1.36);
    assert(Math.abs(arc(n,b+.25)-arc(n,b)) < .06);
  }
  for (const lane of Object.keys(j.s)){
    const take = focus => colour(n,Number(lane),{b:beats-4},pcm,0,rate/2,rate,focus);
    const loud = take(true),soft = take(false);
    assert(loud.every(Number.isFinite));
    const lead = Math.floor(rate*.023);
    assert.deepEqual(loud.subarray(0,lead),pcm.subarray(0,lead),'起音遭到修改');
    assert(loud.some((x,i)=>Math.abs(x-soft[i])>.015),'輕聲和奔放沒有分別');
  }
  if (cameos[n]) {
    const [role,earlier,beat,lane] = cameos[n],au={I:read('inst')};
    await responseBank(n,async ([k])=>au['i_'+k]=bank);
    assert(au['i_'+role]);
    const compare = b => {
      const q={b,T:j.s[lane][0][0]};
      const out = new Float32Array(rate), dry = out.slice();
      shade(au,tune,q,lane,.1,.4,1,out,null);
      shade({...au,['i_'+role]:null},tune,q,lane,.1,.4,1,dry,null);
      return out.some((v,k)=>v!==dry[k]);
    };
    assert.equal(compare(earlier),false,role+' 提前入場');
    assert.equal(compare(beat),true,role+' 缺少應答');
  }
  console.log('第 '+n+' 關強弱、音色與客串檢查通過');
}
