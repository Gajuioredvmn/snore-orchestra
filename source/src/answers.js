import {fill,TOUR,LAST,isTour} from './tour.js';
// 每一組角色的喉音都來自遊戲的鼾聲圖鑑。所有應答都在本次操作的緩衝區裡合成，
// 只用當下的主音、低音或和弦，從不排程下一鍵。低音、鼻哨、吸氣依序輪流出現。
const cast = [
  null,
  ['fan', 'xia', 'zhen'],
  ['lai', 'ke', 'cai', 'du'],
  ['fang', 'yan', 'hu', 'meng'],
  ['ba', 'jie', 'ma', 'dog', 'cai', 'baby'],
  ['meng', 'ke', 'ba', 'xia', 'dog', 'ma', 'hu'],
  ['bao', 'tong', 'jing', 'lun'],
  ['yu', 'lei', 'mi'],
  ['gan', 'liu', 'mian', 'fan', 'cai', 'meng', 'jie', 'tong', 'mi'],
];
export const finish = [0, 160, 132, 148, 304, 276, 83, 171, 223];
fill(cast, 'cast', ['gan','ke','lai','du']);
fill(finish, 'finish', (s) => s.last);

export async function responseBank(song, load) {
  const roles = cast[song] ?? [];
  await Promise.all(roles.map((k) => load([k]).catch(() => {})));
}

// 在角色的響亮音域取同名音，原始片段相隔兩個半音，偏差至多一個半音。
// 延遲、換氣和尾端的起伏都只動音量，旋律取樣本身維持等速。
export function inflection(au, key, target, high, burst = false) {
  const bank = au['i_' + key],
    list = au.I?.[key]?.s;
  if (!list?.length || !bank || !Number.isFinite(target)) return null;
  const low = list[0][0],
    top = list.at(-1)[0];
  while (target > top) target -= 12;
  while (target < low) target += 12;
  if (high && target + 12 <= top && target < 70) target += 12;
  // 爆發鼾的採樣音距很寬。只在有同音或相差一個半音的取樣時才換用。
  const hit = burst && au.I[key].b?.find(([m]) => Math.abs(m - target) <= 1);
  const [pitch, pos, len] = hit || list.reduce((a, b) => (Math.abs(a[0] - target) < Math.abs(b[0] - target) ? a : b));
  if (Math.abs(pitch - target) > 1) return null;
  return { bank, pos, len, speed: 2 ** ((target - pitch) / 12) };
}

export function mixer(sr, begin, span, strength, left, right) {
  return (source, amount, delay, seconds, pan) => {
    if (!source || delay >= span - 0.032) return;
    const { bank, pos, len, speed } = source;
    const pcm = bank.b.getChannelData(0),
      src = (bank.o + pos) * sr,
      dst = Math.round((begin + delay) * sr);
    const count = Math.min(
      left.length - dst,
      Math.floor((pcm.length - src - 1) / speed),
      Math.floor(sr * Math.min(seconds, span - delay, len / speed)),
    );
    const rise = Math.min(sr * 0.012, count * 0.2),
      fade = Math.min(sr * 0.046, count * 0.38);
    const a = amount * strength,
      l = right ? a * Math.sqrt(0.5 * (1 - pan)) : a,
      r = a * Math.sqrt(0.5 * (1 + pan));
    for (let i = 0; i < count; i++) {
      const f = src + i * speed,
        k = Math.floor(f);
      const x = (pcm[k] + (pcm[k + 1] - pcm[k]) * (f - k)) * Math.min(1, i / rise, (count - i) / fade);
      left[dst + i] += x * l;
      if (right) right[dst + i] += x * r;
    }
  };
}

// 在點中之後才把角色的鼻哨、喉音或急促吸氣混入這一口。
// 兩手一起按時，讓出另一手的聲部。原音先進來，個人音色再冒出來。
export function shade(au, tune, q, lane, begin, span, strength, left, right) {
  const { n, b: base, j } = tune;
  const b = q.b,
    line = j.harmony?.findLast((x) => x[0] <= b + 0.001);
  if (!line || b >= line[0] + line[1] || span < 0.083) return;
  const [start, , root, chord] = line;
  const [deep, whistle] = cast[n];
  const sr = base.b.sampleRate,
    last = b >= finish[n],
    down = Math.abs(b - start) < 0.001;
  const side = lane % 2 ? 1 : -1,
    phase = Math.floor(b * 2) % 8;
  const high = (g, t = 0.05, d = 0.22, pitch = q.T) =>
    mix(inflection(au, whistle, pitch, true), g, t, d, side * 0.76);
  const low = (g, t = 0.03, d = 0.27, pitch = root) =>
    mix(inflection(au, deep, pitch, false), g, t, d, -side * 0.46);
  const breath = (g, t, d, idx = lane) => {
    const clip = j.air?.[idx];
    if (clip) mix({ bank: base, pos: clip[0], len: clip[1], speed: 1 }, g, t, d, side * 0.69);
  };
  const mix = mixer(sr, begin, span, strength, left, right);

  // 客串者的聲音也在這個音符內，每個人都只唱當下的和弦或主音。
  // 主播、館員和醫師的動作分別在這三段出現。雙音時只留一個位置。
  if (n === 4 && [50, 52, 56, 58].includes(b)) {
    mix(inflection(au, 'cai', q.T, false), b === 56 ? .95 : .71, .038, .27, -.75);
  } else if (n === 6 && b >= 88.5 && b <= 94) {
    const voice = inflection(au, 'jing', q.T, false);
    mix(voice, b % 1 ? 1.08 : .73, .037, .34, -.14);
    if (span > .31) mix(voice, .64, .22, .22, .17);
  } else if (n === 8 && b >= 252 && b <= 262 && (!q.pair || lane === (b === 252 ? 2 : b === 258 ? 0 : 1))) {
    const doctor = inflection(au, 'mian', root, false);
    mix(doctor, 1.07, .032, .38, -.39);
    if (span > .3) mix(doctor, .78, .24, .32, .31);
  }
  // 班長睡著以後，用他自己的鼾聲收尾。
  if (n === 3 && [190, 192, 196, 198].includes(b)) {
    mix(inflection(au, 'yan', b === 190 || b === 196 ? root + 12 : root, false), 0.96, 0.01, 0.42, 0);
  }
  // 鬥鼾：示範、模仿、搶唱，換另一個人在同一拍唱同一個音。
  const bout = roundAt(n, b);
  if (bout >= 0 && !q.voice && Math.abs(b % 1) < .02) {
    const role = bouts[n][2 + bout % 3];
    mix(inflection(au, role, q.T, bout % 3 > 0), .55, 0, Math.min(span, .5), bout % 2 ? .6 : -.6);
  }
}

// 一句的低聲、高聲、鼻音裝飾、重音和答句間隔。合唱仍只佔這一鍵。
// 教召的答數由胡嚕和孟華唱，嚴班長維持原來四拍，姚亞仍負責磨牙。
const duets = [
  null,
  ['fan', 'xia', 'zhen', 'fan', .36],
  ['lai', 'ke', 'du', 'cai', .48],
  ['hu', 'meng', 'meng', 'hu', .25],
  ['ba', 'jie', 'ma', 'dog', .41],
  ['hu', 'xia', 'ma', 'ba', .53],
  ['bao', 'tong', 'lun', 'bao', .29],
  ['yu', 'lei', 'mi', 'mi', .34],
  ['gan', 'liu', 'cai', 'fan', .46],
];

// 先示範、再模仿、最後搶同一個尾音。每組四小句，長短由該關速度決定。
const bouts=[null,
  [66,4,'fan','xia','zhen'],[56,4,'lai','ke','du'],
  [86,4,'hu','meng','fang'],[152,8,'ba','ma','dog'],
  [168,6,'hu','xia','ba'],[30,3,'bao','tong','jing'],
  [112,5,'yu','lei','mi'],[146,6,'gan','liu','mian']
];
fill(duets,'duets',['gan','ke','lai','du',.36]);
fill(bouts,'bouts',[1e6,4,'gan','lai','ke']);
export function roundAt(n,b){
  const [start,beats]=bouts[n];
  const turn=Math.floor((b-start)/beats);
  return turn<0||turn>3?-1:turn
}
