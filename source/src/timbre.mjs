import {fill,TOUR,LAST,isTour} from './tour.js';
// 每首共用一種鼻腔共鳴，換人唱時保留原本的喉音和呼吸。
// 倍音強度（第二、第三、第五）、顫音幅度、短音佔時、殘響比例。
export const colors = [
  null,
  [.32, .28, .12, .0039, .91, .56], // 小夜曲，輕弓
  [.22, .38, .08, .0052, .98, .72], // 丟丟銅仔，鼻音
  [.29, .45, .15, .0021, .85, .46], // 山大王，短促的喉音
  [.45, .34, .17, .0016, .80, .44], // 進行曲，亮而短
  [.31, .21, .06, .0045, 1.00, .84], // 快樂頌，連唱
  [.24, .32, .09, .0012, .96, .64], // 糖梅仙子，輕而清脆
  [.44, .26, .12, .0018, .98, .22], // 威廉・泰爾，快速運舌
  [.38, .42, .18, .0028, .95, .52], // 命運，重音
];
fill(colors,'color',[.31,.28,.10,.0035,.95,.6]);
export const space = n => colors[n]?.[5] ?? 1;

// 音長以秒計。讓極快的連音在下一顆起音時交叉淡出，抒情長音留一點氣尾。
export function phrasing(n, dur, gap = Infinity) {
  const gate = colors[n]?.[4] ?? 1;
  const fast = Math.max(0, Math.min(1, (.16 - dur) / .055));
  const length = dur * (dur < .34 ? gate : 1) + Math.min(.048, dur * .09);
  const end = Math.max(.055, Math.min(gap + .018 * fast, length + .042 * fast));
  return { end, fade: Math.min(.064, end * (n === 7 ? .18 : .28)), accent: 1 + .12 * fast };
}
