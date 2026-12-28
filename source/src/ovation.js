import {layout} from './relay.js';
import {noteEvent} from './program.js';
// 每次演奏有自己的觀眾。沿用原判定，回饋完全由這一局已判定的音符決定。
import { AU, songT } from './audio.js';
import { V } from './gl.js';
import { SP } from './fx.js';

export function reactions(g) {
  g.roll = Math.random;
  g.ovation = {
    event: '',
    age: Infinity,
    run: 0,
    away: false,
    finale: false,
    fc: false,
    elapsed: 0,
    misses: 0,
    back: 0,
    lastBad: 0,
    lastMissed: 0,
    lastP: 0,
    lastG: 0,
    stand: 0,
    at: -Infinity,
    seen: false,
  };
  return g;
}
function announce(o, event, time) {
  o.event = event;
  o.at = time;
  o.age = 0;
}
// 接回來就放鬆嘴角，別讓額外的字卡壓住正在唱的鼾字。
function relax(g) {
  for (const p of g.st.P) p.relief = g.t;
}
export function respond(g) {
  const o = g.ovation;
  if (!o || g.mini || g.firstBeat!=null || o.finale) return;
  const t = g.t;
  const lost = Math.max(g.cM, g.D ? g.D[0].M + g.D[1].M : 0);
  const missed = lost > o.lastMissed;
  o.lastMissed = lost;
  const errors = g.caught + g.cW + lost;
  const bad = errors - o.lastBad,
    perfect = g.cP - o.lastP,
    good = g.cG - o.lastG;
  o.age = Math.max(0, t - o.at);
  o.lastBad = errors;
  o.lastP = g.cP;
  o.lastG = g.cG;
  if (bad > 0) {
    o.run = 0;
    // 漏拍只留鼾聲與觀眾反應。連續失手的紀錄留到結算才顯示。
    if (missed) o.series = (o.series || 0) + 1;
    if (missed && o.series === 2) noteEvent(g, 'doubleMiss', 5);
    else if (missed && o.series === 3) noteEvent(g, 'tripleMiss', 10);
    else noteEvent(g, 'miss', 3);
    o.back = 0;
    // 雙人合奏漏同一拍只算一次離席訊號。
    if (!o.away) {
      if (++o.misses >= 3) {
        o.away = true;
        announce(o, 'leave', t);
      } else announce(o, 'miss', t);
    }
  } else if (perfect + good > 0) {
    if (o.series >= 2 && !o.away) relax(g);
    o.series = 0;
    o.run = good ? 0 : o.run + perfect;
    o.misses = 0;
    if (o.away) {
      o.back += perfect + good;
      if (o.back >= 3) {
        o.leaveAge = o.age;
        o.away = false;
        o.back = 0;
        announce(o, 'return', t);
        relax(g);
        noteEvent(g,'return',9);
      }
    } else {
      // 多音和弦可能直接跨過門檻。
      if (g.combo >= 60 && Math.floor(g.combo / 60) > Math.floor(o.stand / 60)) announce(o, 'chairs', t);
      else if (
        o.run >= 12 &&
        Math.floor((o.run - 12) / 24) > Math.floor((o.run - 12 - perfect) / 24) &&
        o.age > 2.1
      )
        announce(o, 'perfect', t);
    }
  }
  if(o.event==='chairs' && o.age===0)noteEvent(g,'chairs',5);
  o.stand = g.combo;
  if (o.age > 2.45 && !o.away) o.event = '';
}
export function depth(g, d) {
  const o = g?.ovation;
  if (!o) return d;
  if (o.finale) return 1;
  if (d > 0.53) o.seen = true;
  if (!o.seen || g.dead || !o.event) return d;
  const linger = o.away ? 4 : 2.3;
  const hold = Math.max(0, Math.min(1, (linger - o.age) * 2));
  return Math.max(d, hold * 0.73 * (g.st.dreamRamp?.(g.bt) ?? 1));
}
export function startCurtain(g) {
  const o = g.ovation;
  const fc =
    !g.caught &&
    !g.cM &&
    !g.cW &&
    g.cP + g.cG > 0 &&
    !g.D?.some((p) => p.M || p.W) &&
    !g.N.some((n) => n.s !== 1);
  if(fc)noteEvent(g,'full',2,g.end);
  g.run = false;
  g.bt = g.bm.B(g.end);
  g.t = g.end;
  g.hide = 0;
  g.kick = 0;
  Object.assign(o, { elapsed: 0, fc, away: false, finale: true, event: fc ? 'full' : '', age: 0 });
  return o;
}

// 收藏以操作紀錄重現演奏。每幀記下音訊時間，所以下次換成另一種螢幕更新率，
// 搓動、合奏、提早鬆手和自動漏拍仍在原先的判定順序發生。相簿只保存照片。
function choices(g, tape, playback) {
  let key = 0;
  g.roll = playback
    ? () => tape.choices[key++] ?? 0.5
    : () => {
        const r = Math.random();
        tape.choices.push(r);
        return r;
      };
  if(playback)g.resetChoice=i=>{if(i!=null)key=i};
  for (const lane of g.lanes) {
    const voice = AU.strays?.[lane.k];
    if (!voice) continue;
    if (playback) voice.last = tape.previous[lane.k];
    else tape.previous[lane.k] = voice.last;
  }
}
const actions = ['update', 'down', 'move', 'up'];
export function record(g) {
  const tape = { layout, hand:g.hand||0, stream: [], choices: [], previous: {}, off: AU.off };
  choices(g, tape, false);
  const pick = g.laneAt.bind(g);
  let entry;
  g.laneAt = (x, y, t) => {
    const lane = pick(x, y, t);
    if (entry) entry[6] = lane;
    return lane;
  };
  const tick = g.update.bind(g);
  g.update = (dt) => {
    if (g.run && !g.dead) tape.stream.push([songT(), 0, dt, tape.choices.length]);
    tick(dt);
    respond(g);
  };
  for (let j = 1; j < 4; j++) {
    const act = g[actions[j]].bind(g);
    g[actions[j]] = (id, x, y, ts) => {
      if (!g.run || g.dead || (j !== 1 && !g.ptr.has(id))) return;
      const time = g.judgeTime ?? songT(j === 3 ? x : ts);
      entry = j === 3 ? [songT(), j, id, time] : [songT(), j, id, time, x / V.w, y / V.h];
      if(j===3&&y)entry[4]=true; // 暫停中放開，重播時也保留長音。
      tape.stream.push(entry);
      try {
        return act(id, x, y, ts);
      } finally {
        entry = null;
      }
    };
  }
  g.recorded = true;
  return tape;
}
export function playback(g, tape) {
  // 讓舊收藏沿用錄製時的時間判定，避免原來漏掉的拍子被重算為命中。
  g.legacyHold=!(tape.layout>=5);
  g.legacyInput=!(tape.layout>=4);
  if(!(tape.layout>=3))g.hitWindow=g.W.g+.02;
  choices(g, tape, true);
  const tick = g.update.bind(g),
    pick = g.laneAt.bind(g);
  g.recorded = g.watch = true;
  g.ui.man = true;
  let cursor = 0,
    entry,
    prev = -Infinity;
  g.laneAt = (x, y) => entry?.[6] ?? pick(x, y);
  g.update = () => {
    const time = songT(),
      before = AU.fake,
      stream = tape.stream;
    // 以音訊時間為準，掉幀時依序補完中間的動作。
    try {
      while (cursor < stream.length && time >= stream[cursor][0]) {
        entry = stream[cursor++];
        AU.fake = entry[0] + AU.off;
        if (entry[1] === 0) {
          g.resetChoice(entry[3]);
          SP.im.length = 0;
          tick(entry[2]);
          respond(g);
          prev = g.t;
        } else {
          const [, kind, id, at, x, y] = entry;
          g.judgeTime = at;
          if (kind === 3) g.up(id,at,x===true);
          else g[actions[kind]](id, x * V.w, y * V.h);
        }
        entry = null;
        g.judgeTime = null;
      }
      if (cursor === stream.length && time > Math.max(prev, g.end) + 0.15) g.ui.done();
    } finally {
      AU.fake = before;
      entry = null;
      g.judgeTime = null;
    }
  };
}
