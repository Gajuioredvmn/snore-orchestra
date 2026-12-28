// 十秒精華挑演奏，連續漏拍的笑點留在圖鑑裡。
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const code=readFileSync(new URL('../src/program.js',import.meta.url),'utf8');
const {highlight}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const N=Array.from({length:87},(_,i)=>({
  t:i/2,l:i%4,ty:'tap',s:i>=25&&i<=28?2:1,precise:true,
  spoken:[56,60,64,68].includes(i)?'reply':null,
}));
const g={N,end:44,moments:{tripleMiss:{weight:10,time:13}}};
const at=highlight(g);
assert.ok(at<=28&&at+10>34);
assert.equal(highlight({N:[],end:8}),0);
assert.equal(highlight({N:[{t:43.9,s:1,l:1,ty:'tap'}],end:44}),34);
console.log('十秒精華',at,at+10);
