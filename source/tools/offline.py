"""在 source 執行 python tools/offline.py 輸出檔名.html，產生離線單檔。"""
from pathlib import Path
from base64 import b64encode
import gzip,json,re,sys

root=Path(__file__).resolve().parents[2]
out=Path(sys.argv[1]) if len(sys.argv)>1 else root/'snore-finale.html'
types={'.woff2':'font/woff2','.mp3':'audio/mpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'}
def encode(data):return b64encode(data).decode('ascii')
def uri(path):
    p=root/path
    return 'data:'+types[p.suffix]+';base64,'+encode(p.read_bytes())
html=(root/'index.html').read_text()
html=re.sub(r'<link rel="(?:manifest|apple-touch-icon)"[^>]*>',"",html)
js=(root/'g.js').read_text()
loader=r"""
(()=>{
const blocks=document.querySelectorAll('script[data-asset]');
const table=new Map();
blocks.forEach(el=>table.set(el.dataset.asset,el));
const nativeFetch=window.fetch.bind(window);
window.fetch=async function(url,options){
  if(typeof url!=='string'||!url.startsWith('a/'))return nativeFetch(url,options);
  const key=url.split('?')[0],el=table.get(key);
  if(!el)throw Error('離線包缺少 '+key);
  const raw=atob(el.textContent);
  const bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  const body=el.dataset.zip?new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip')):bytes;
  return new Response(body,{headers:{'Content-Type':el.dataset.mime}});
};
window.faceImage=key=>'data:image/webp;base64,'+table.get('a/f_'+key+'.webp').textContent;
})();
"""
# 不透過 fetch 取得的字型、圖像直接內嵌。圖鑑的人像依次載入。
html=re.sub(r'a/[\w.]+\.(?:woff2|webp)',lambda m:uri(m[0]),html)
js=re.sub(r'a/(?:logo|news[12])\.webp',lambda m:uri(m[0]),js)
js=re.sub(r'a/f_\$\{([^}]+)\}\.webp',lambda m:'${window.faceImage('+m[1]+')}',js)
assert 'a/f_${' not in js
js=js.replace('.src="a/flock.webp"','.src="'+uri('a/flock.webp')+'"')
start,end=re.split(r'<script src="g\.js[^"]*"></script>',html)
selector="""
<div id="launch" style="position:fixed;inset:0;display:grid;place-content:center;z-index:3000;background:#18172f;color:#fff1d5;text-align:center">
 <img style="width:min(31vh,50vw);margin:0 auto 22px" alt="打呼交響樂團" src="LOGO">
 <button id="full" style="font:20px Huninn;color:#332541;background:#ffd477;border:0;border-radius:17px;padding:13px">進入遊戲</button>
 <p style="font:15px Huninn;margin:25px auto 12px">或選一關試玩，成績不存檔</p>
 <div id="levels" style="display:grid;grid-template-columns:1fr 1fr;gap:8px"></div>
 <button id="cinema" style="background:#513147;color:#ffdda1;padding:12px 18px;margin-top:14px;border:1px solid #f4c88a88;border-radius:20px;font:16px Huninn">▶　八關放映室與片尾彩蛋</button>
</div>
""".replace('LOGO',uri('a/logo.webp'))
choose="""
function openGame(){
const launch=document.getElementById('launch');
const begin=n=>{
 if(n)location.hash='play-'+n;
 launch.remove();
 startOrchestra();
};
document.getElementById('full').onclick=()=>begin(0);
document.getElementById('cinema').onclick=()=>{location.hash='theatre';begin(0)};
['山屋通鋪','末班區間車','教召寢室','老家客廳','音樂廳','圖書館','電影院','安眠診所'].forEach((name,i)=>{
 const b=document.createElement('button');
 b.style='font:16px Huninn;color:#ffeecd;border:1px solid #99839e;background:#423654;border-radius:11px;padding:11px 9px';
 b.textContent=(i+1)+'　'+name;
 b.onclick=()=>begin(i+1);
 document.getElementById('levels').append(b);
});
if(/^#(play-[1-8]|family|relay|theatre|finale)$/.test(location.hash))begin(0);
}
openGame();
"""
with out.open('w',encoding='utf8') as f:
    f.write(start+selector)
    for a in sorted((root/'a').iterdir()):
        # 不含整曲管弦分軌與舊版自動伴奏。
        if re.fullmatch(r'(?:(?:lead|breath|choir)\d\..*|s\d_[ABC]\.mp3|family\.wav)',a.name):continue
        if a.suffix not in types or a.suffix=='.woff2':continue
        data=a.read_bytes()
        opt=''
        if a.suffix=='.json':
            data=gzip.compress(data,compresslevel=5,mtime=0)
            opt=' data-zip="gzip"'
        f.write(f'<script type="application/octet-stream" data-asset="a/{a.name}" data-mime="{types[a.suffix]}"{opt}>{encode(data)}</script>\n')
    f.write('<script>'+loader+'\nfunction startOrchestra(){\n'+js.replace('</script','<\\/script')+'\n}\n'+choose+'</script>'+end)
print(out,out.stat().st_size)
