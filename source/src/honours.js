// 稱號只在正式結算時計算。每列的識別碼長期保留在本機存檔。
import {$,el,show,hide} from './ui.js';
const titles=[
 ['breath','鼻腔指揮家','任一場連鼾 20 次',(_,r)=>r.x>=20],
 ['bass','人形低音砲','一場唱中 12 個低鼾',(_,r)=>r.bass>=12],
 ['train','末班車甩尾王','第二關滑完 16 顆粉紅羊',(n,r)=>n===2&&r.sw>=16],
 ['dorm','全寢室公敵','第三關被班長抓到還能過關',(n,r)=>n===3&&r.c>0],
 ['home','客廳總譜師','第四關連鼾 50 次',(n,r)=>n===4&&r.x>=50],
 ['baton','睡衣指揮官','第五關撥中 16 次指揮',(n,r)=>n===5&&r.fl+r.ges>=16],
 ['books','無聲翻頁王','圖書館撥中 16 顆紫羊',(n,r)=>n===6&&r.fl>=16],
 ['snack','爆米花富翁','電影院完成 3 段連打',(n,r)=>n===7&&r.mash===3],
 ['night','全院唯一清醒','在安眠診所數滿 780 隻羊',(n,r)=>n===8&&r.s>=780],
 ['choir','百鼾大合唱','任一場連鼾 100 次',(_,r)=>r.x>=100],
 ['twin','雙人枕頭戰','雙人各數到 400 隻羊',(_,r)=>r.D?.every(d=>d.s>=400)]
];
export function details(g){
  const hits=g.N.filter(n=>n.s===1);
  const count=ty=>hits.filter(n=>n.ty===ty&&n.gs==null).length;
  return {sw:count('sw'),ges:count('ges'),fl:count('fl'),mash:count('mash'),
    bass:hits.filter(n=>n.voice==='bass').length,feedback:g.feedback}
}
export function report({early=0,late=0,wrong=0}={}){
  return '太早 '+early+'　太晚 '+late+'　點錯人 '+wrong
}
export function award(n,r,sv){
  const owned=sv.titles??={},fresh=[];
  for(const [key,name,,check] of titles){
    if(!owned[key]&&check(n,r)){owned[key]=1;fresh.push(name)}
  }
  const count=titles.filter(([key])=>owned[key]).length;
  const label=titleCount(count);
  $('#open-titles').textContent=label;
  $('#r-titles').textContent=fresh.length?'新稱號　'+fresh[0]+(fresh.length>1?' 等 '+fresh.length+' 個':'')+'　›':label;
  $('#r-timing').textContent=report(r.feedback);
  return fresh
}
const titleCount=count=>'稱號收藏 '+count+'/'+titles.length+' ›';
export function initTitles(sv){
  const open=()=>{
    const list=$('#title-list');
    list.replaceChildren();
    for(const [key,name,hint] of titles){
      const unlocked=sv.titles?.[key];
      const row=el('li',unlocked?'earned':'');
      row.append(el('b','',unlocked?'★ '+name:'☆ ？？？'),el('small','',hint));
      list.append(row)
    }
    show('#titles');$('#titles .sheet').scrollTop=0
  };
  $('#r-titles').onclick=$('#open-titles').onclick=open;
  $('#close-titles').onclick=()=>hide('#titles');
  $('#open-titles').textContent=titleCount(titles.filter(([k])=>sv.titles?.[k]).length)
}
