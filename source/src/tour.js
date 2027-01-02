// 巡迴關（第九關以後）的資料總表。各模組原有的分關表格用 fill() 接上，沒寫的欄位給預設。
import s9 from './tour/data9.js';
import s10 from './tour/data10.js';
import s11 from './tour/data11.js';
import s12 from './tour/data12.js';
import s13 from './tour/data13.js';
import s14 from './tour/data14.js';
import s15 from './tour/data15.js';
import s16 from './tour/data16.js';
import s17 from './tour/data17.js';
import s18 from './tour/data18.js';
import s19 from './tour/data19.js';
import s20 from './tour/data20.js';
import s21 from './tour/data21.js';
import s22 from './tour/data22.js';
import s23 from './tour/data23.js';
import s24 from './tour/data24.js';
import s25 from './tour/data25.js';
import s26 from './tour/data26.js';
import s27 from './tour/data27.js';
import s28 from './tour/data28.js';
import s29 from './tour/data29.js';
import s30 from './tour/data30.js';
import s31 from './tour/data31.js';
import s32 from './tour/data32.js';
import s33 from './tour/data33.js';
import s34 from './tour/data34.js';
import s35 from './tour/data35.js';
import s36 from './tour/data36.js';
import s37 from './tour/data37.js';
import s38 from './tour/data38.js';
import s39 from './tour/data39.js';
import s40 from './tour/data40.js';
import s41 from './tour/data41.js';
import s42 from './tour/data42.js';
import s43 from './tour/data43.js';
import s44 from './tour/data44.js';
import s45 from './tour/data45.js';
import s46 from './tour/data46.js';
import s47 from './tour/data47.js';
import s48 from './tour/data48.js';
export const TOUR = { 9: s9, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36, 37: s37, 38: s38, 39: s39, 40: s40, 42: s42, 43: s43, 44: s44, 45: s45, 46: s46, 47: s47, 48: s48, 41: s41 };
export const LAST = Math.max(8, ...Object.keys(TOUR).map(Number));
// 目前做好的關，中間還沒做的先跳過
export const STAGES = [1, 2, 3, 4, 5, 6, 7, 8, ...Object.keys(TOUR).map(Number)].sort((a, b) => a - b);
export const isTour = (n) => n > 8;
export function fill(table, name, base) {
  for (const k in TOUR) {
    const n = Number(k), v = TOUR[n][name];
    table[n] = v !== undefined ? v : typeof base === 'function' ? base(TOUR[n], n) : base;
  }
  return table;
}
