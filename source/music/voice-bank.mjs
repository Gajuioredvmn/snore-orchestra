// 用現有的鼾聲錄音預先做好旋律音色，不佔手機的觸控和動畫時間。
// 在 source/ 執行 node music/voice-bank.mjs [曲號…]，需有 FFmpeg。
import {execFileSync} from 'node:child_process';
import {readFileSync, existsSync} from 'node:fs';
import {colors} from '../src/timbre.mjs';

// 兩個窄頻帶通，分離各人錄音中忽高忽低的基音與八度鼻哨。
// 喉頭的顆粒、起音和高頻氣聲走原音，不把整個取樣移八度。
function partial(w) {
  const a = Math.sin(w) / 9, b = a / (1 + a);
  const c = 2 * Math.cos(w) / (1 + a), d = (1 - a) / (1 + a);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  return x => {
    const y = b * (x - x2) + c * y1 - d * y2;
    x2 = x1; x1 = x; y2 = y1; y1 = y;
    return y;
  };
}

function resonate(input, out, rate, midi, color) {
  const [second, third, fifth, vibrato] = color;
  const f = 440 * 2 ** ((midi - 69) / 12), w = 2 * Math.PI * f / rate;
  const fundamental = partial(w), octave = partial(w * 2);
  const hp = 1 - Math.exp(-2 * Math.PI * Math.min(205, f * .44) / rate);
  const follow = 1 - Math.exp(-1 / (.009 * rate));
  // 手機的小喇叭上，低音的奇數倍音也能幫忙指認音高。
  const low = Math.max(0, Math.min(1, (400 - f) / 210));
  const h2 = second + .10 * low, h3 = third + .17 * low;
  const h5 = fifth * Math.min(1, 820 / f);
  // 糖梅仙子的高音容易被翻頁聲與低音蓋掉。讓鼻腔像鋼片琴，敲下去亮、隨後變柔。
  const bell = color === colors[6];
  const depth = 1.14 / Math.hypot(1, h2, h3, h5);
  let bass = 0, energy = 0, phase = 0, raw = 0, shaped = 0;
  const measure = Math.min(out.length, Math.floor(rate * .17));
  for (let i = 0; i < out.length; ++i) {
    bass += hp * (input[i] - bass);
    const x = input[i] - bass;
    energy += follow * (x * x - energy);
    const breath = x - .72 * fundamental(x) - .70 * octave(x);
    const t = i / rate;
    phase += w * (1 + vibrato * Math.min(1, t * 5) * Math.sin(32 * t));
    const s = Math.sin(phase), s2 = s * s;
    const harmonics = h2 * Math.sin(2 * phase) + h3 * s * (3 - 4 * s2)
                    + h5 * s * (5 - 20 * s2 + 16 * s2 * s2);
    const voice = s + harmonics * (bell ? .68 + .92 * Math.exp(-t/.075) : 1);
    const y = .84 * breath + depth * Math.sqrt(energy) * voice;
    out[i] = y;
    if (i < measure) { raw += x * x; shaped += y * y; }
  }
  // 配平同一口鼾聲的起音音量，尾巴收乾淨，避免樣本邊界的喀聲。
  const gain = Math.min(1.4, Math.sqrt(raw / (shaped + 1e-10))) * (1.07 + .09 * low) * (bell ? 1.18 : 1);
  for (let i = 0; i < out.length; ++i)
    out[i] *= gain * Math.min(1, i / (.002 * rate), (out.length - i - 1) / (.014 * rate));
}


const root = existsSync('dist/a/tune.json') ? 'dist/a' : '../a';
const tunes = JSON.parse(readFileSync(root+'/tune.json', 'utf8'));
const rate = 44100;
function build(n) {
  const raw = execFileSync('ffmpeg', ['-v','error','-i',root+'/t'+n+'.mp3',
    '-ar',String(rate),'-ac','1','-f','f32le','-'], {maxBuffer:64*1024*1024});
  const pcm = new Float32Array(raw.buffer, raw.byteOffset, raw.length/4);
  // 保留 50ms 同步標記和每顆音的時間位置，兩種音色共用同一份 tune.json。
  const out = pcm.slice();
  let count = 0, peak = 0;
  for (const kind of 'smlb') {
    for (const lane of Object.values(tunes[n][kind])) {
      for (const [m, offset, duration] of lane) {
        const start = Math.round(offset * rate), end = start + Math.round(duration * rate);
        if (start < .099 * rate || end > pcm.length) throw Error('取樣位置超出範圍');
        const note = out.subarray(start,end);
        resonate(pcm.subarray(start,end), note, rate, m, colors[n]);
        for (const v of note) peak = Math.max(peak, Math.abs(v));
        count++;
      }
    }
  }
  if (!(peak>0 && peak<1)) throw Error('旋律鼾聲峰值異常 '+peak);
  const file = root+'/lead'+n+'.mp3';
  execFileSync('ffmpeg', ['-v','error','-y','-f','f32le','-ar',String(rate),'-ac','1',
    '-i','-','-codec:a','libmp3lame','-b:a','96k',file], {input:Buffer.from(out.buffer)});
  const check=execFileSync('ffmpeg', ['-v','error','-i',file,'-ar',String(rate),'-ac','1',
    '-f','f32le','-'], {maxBuffer:64*1024*1024});
  const y = new Float32Array(check.buffer,check.byteOffset,check.length/4);
  let marker = 0;
  for(let i=0; i<rate*.3; i++)if(Math.abs(y[i])>Math.abs(y[marker]))marker=i;
  if (y.length!==pcm.length || marker!==Math.round(.05*rate))throw Error('同步標記或長度不符');
  console.log(file, count,'顆音，峰值',peak.toFixed(3));
}
const songs=process.argv.slice(2);
for(const n of songs.length ? songs : Object.keys(tunes)) build(n);
