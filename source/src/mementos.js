import {fill,LAST,STAGES} from './tour.js';
// 相簿保存的是這局謝幕時的 WebGL 畫面。沒有讀取相機或麥克風。
import { $, el, hide, show } from './ui.js';
import { sfx } from './audio.js';
import { startCurtain } from './ovation.js';
const captions = [
  '',
  '一張椅子，兩隻羊',
  '牽錯手的末班車',
  '班長睡了，牽起來！',
  '親家乾杯',
  '月亮下的求婚',
  '舅舅搶到捧花了',
  '蜜月又回到這一排',
  '全家福大塞車',
];
const names = ['', '山屋通鋪', '末班區間車', '教召寢室', '老家客廳', '音樂廳', '圖書館', '電影院', '安眠診所'];
fill(captions, 'caption', '');
fill(names, 'name', '');
const number = (n) => String(n).padStart(2, '0');
const memory = new Map();
const prefix = 'snore-postcard-v1-';
let captured = false,
  persist = false,
  openNo = 0,
  lastFocus;
function read(n) {
  if (!memory.has(n) && persist) {
    try {
      const item = JSON.parse(localStorage.getItem(prefix + n));
      if (item?.image?.startsWith('data:image/jpeg;base64,')) memory.set(n, item);
    } catch {}
  }
  return memory.get(n);
}
function save(n, image, score, fc) {
  const photo = { image, score, fc };
  memory.set(n, photo);
  if (persist)
    try {
      localStorage.setItem(prefix + n, JSON.stringify(photo));
      photo.local = true;
    } catch {}
  return photo;
}
function print(cv, n, score, fc, duo) {
  const card = document.createElement('canvas');
  card.width = 720;
  card.height = 946;
  const p = card.getContext('2d');
  p.fillStyle = '#fff2d4';
  p.fillRect(0, 0, 720, 946);
  p.strokeStyle = '#d3a676';
  p.lineWidth = 2;
  p.strokeRect(12, 12, 696, 922);
  // 依裝置比例選取整排座椅。畫面特別寬或窄時保留兩邊的觀眾。
  const h = Math.min(748, Math.round((650 * cv.height) / cv.width));
  const cut = (h / 650) * cv.width;
  const sy = Math.max(0, Math.min(cv.height - cut, 0.07 * cv.height));
  p.imageSmoothingQuality = 'high';
  p.drawImage(cv, 0, sy, cv.width, cut, 35, 35, 650, h);
  p.strokeStyle = '#8a5438';
  p.strokeRect(35, 35, 650, h);
  p.textBaseline = 'middle';
  p.fillStyle = '#412238';
  p.font = '41px YujiBoku,Huninn';
  p.fillText(captions[n], 42, 835, 445);
  p.fillStyle = '#825243';
  p.font = '24px Huninn';
  p.fillText(
    '打呼交響樂團　·　' + names[n] + '　／　' + (duo ? '雙人' : '單人') + ' ' + score + ' 隻羊',
    42,
    892,
    470,
  );
  p.translate(599, 850);
  p.rotate(-0.115);
  p.textAlign = 'center';
  p.lineWidth = 4;
  p.strokeStyle = p.fillStyle = fc ? '#bd312a' : '#375c72';
  p.strokeRect(-76, -42, 152, 84);
  p.lineWidth = 1.7;
  p.strokeRect(-70, -36, 140, 72);
  p.font = 'bold 30px Huninn';
  p.fillText(fc ? '全連鼾' : '謝 幕', 0, -10);
  p.font = '18px Huninn';
  p.fillText('夢境羊　' + number(n), 0, 20);
  return card.toDataURL('image/jpeg', 0.88);
}
function display(n) {
  openNo = n;
  const photo = read(n);
  const gallery = $('#dream-album');
  gallery.classList.toggle('enlarged', !!photo);
  $('#album-title').textContent = photo ? captions[n] : '夢境羊相簿';
  $('#album-count').textContent = photo
    ? names[n] + '　·　第 ' + number(n) + ' 張'
    : '已收藏 ' + memory.size + ' / 8';
  if (photo) {
    const img = $('#album-picture');
    img.src = photo.image;
    img.alt = names[n] + '　' + captions[n];
    $('#album-store').href = photo.image;
    $('#album-store').download = '夢境羊-' + number(n) + '-' + names[n] + '.jpg';
    $('#album-hint').textContent =
      photo.local === false || !persist ? '這張照片只留在本次遊戲，記得下載。' : '每關收藏最近一次謝幕。';
    for (const b of gallery.querySelectorAll('[data-step]')) b.disabled = memory.size < 2;
  } else {
    const grid = $('#album-grid');
    grid.replaceChildren();
    for (const i of STAGES) {
      const a = read(i),
        button = el('button');
      button.disabled = !a;
      button.setAttribute('aria-label', names[i] + (a ? '，查看照片' : '，尚未收藏'));
      if (a) {
        const img = el('img');
        img.src = a.image;
        img.alt = '';
        button.append(img);
        button.onclick = () => {
          sfx('paper', 0.5);
          display(i);
        };
      } else button.append(el('span', 'empty-frame', number(i)));
      button.append(el('span', '', names[i]));
      grid.append(button);
    }
    $('#album-hint').textContent = persist
      ? '每關過關後，收藏一張最新的謝幕照。'
      : '試玩的照片只留在本次遊戲，可以下載。';
  }
}
export function album(n = 0) {
  lastFocus = document.activeElement;
  display(n);
  show('#dream-album');
  $('#album-x').focus({ preventScroll: true });
}
export function setupAlbum(preview) {
  persist = !preview;
  for (let n = 1; n <= LAST; n++) read(n);
  const close = () => {
    hide('#dream-album');
    sfx('back', 0.45);
    lastFocus?.focus({ preventScroll: true });
  };
  const turn = (step) => {
    if (!openNo) return;
    for (let i = 1; i <= LAST; i++) {
      const next = ((openNo - 1 + step * i + LAST) % LAST) + 1;
      if (read(next)) {
        display(next);
        sfx('paper', 0.5);
        break;
      }
    }
  };
  $('#album-x').onclick = close;
  $('#album-index').onclick = () => display(0);
  for (const b of document.querySelectorAll('[data-album]'))
    b.onclick = () => {
      sfx('paper', 0.5);
      album();
    };
  for (const b of document.querySelectorAll('[data-step]')) b.onclick = () => turn(Number(b.dataset.step));
  let x;
  const img = $('#album-picture');
  img.ontouchstart = (e) => (x = e.touches[0].clientX);
  img.ontouchend = (e) => {
    const dx = x - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 45) turn(Math.sign(dx));
  };
  document.addEventListener('keydown', (e) => {
    if (!$('#dream-album.on')) return;
    if (e.key === 'Escape') openNo ? display(0) : close();
    else if (e.key === 'ArrowLeft') turn(-1);
    else if (e.key === 'ArrowRight') turn(1);
  });
}
export function curtain(g, repeat = false) {
  if (!repeat) captured = false;
  const n = g.st.song,
    o = startCurtain(g),
    screen = $('#bows');
  const top = $('#bow-label'),
    bar = $('#bow-progress'),
    cap = $('#bow-name');
  top.textContent = g.st.mv + '　·　' + (o.fc ? '全連鼾謝幕' : '夢境羊謝幕');
  cap.textContent = captions[n];
  screen.classList.remove('taken');
  show('#bows');
  sfx('clap1', o.fc ? 0.7 : 0.42);
  let elapsed = 0,
    snapped = false,
    frame = null,
    waiting = false,
    quip = false,
    shorten = false;
  $('#bow-skip').onclick = () => {
    shorten = true;
  };
  return new Promise((resolve) => {
    const next = (ts) => {
      if (document.hidden) {
        frame = null;
        requestAnimationFrame(next);
        return;
      }
      if (frame != null) elapsed += Math.min(0.25, (ts - frame) / 1000);
      frame = ts;
      if (shorten) elapsed = Math.max(elapsed, 3.7);
      o.elapsed = snapped ? Math.min(elapsed, 5) : Math.min(elapsed, 3.7);
      if (!quip && elapsed > 1.48) {
        quip = true;
        sfx('baa' + ((n - 1) % 4), 0.35, 1, 0.31);
        if (o.fc) sfx('baa' + (n % 4), 0.27, 1, -0.44);
      }
      if (!waiting && elapsed >= 3.7) {
        waiting = true;
        g.shot = (cv) => {
          try {
            if (!repeat) {
              const photo = save(n, print(cv, n, g.score, o.fc, !!g.D), g.score, o.fc);
              photo.local = !!photo.local;
              captured = true;
            }
            sfx('snap', 0.95);
            screen.classList.add('taken');
          } catch (e) {
            console.warn('謝幕照無法儲存', e);
          } finally {
            snapped = true;
          }
        };
      }
      bar.style.transform = 'scaleX(' + o.elapsed / 5 + ')';
      // 畫面在拍照前遺失時，仍要讓玩家看到分數。
      if (((shorten || elapsed >= 5) && snapped) || elapsed >= 6.5) {
        g.shot = null;
        hide('#bows');
        o.finale = false;
        return resolve();
      }
      requestAnimationFrame(next);
    };
    requestAnimationFrame(next);
  });
}
export function showPhoto(n) {
  album(captured && read(n) ? n : 0);
}

export function photoReady() {
  return captured;
}
