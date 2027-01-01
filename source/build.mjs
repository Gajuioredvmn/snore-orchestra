import {build} from 'esbuild';import fs from 'fs';
const dev=process.argv.includes('dev');
// 原始素材工作目錄有 dist/a，GitHub Pages 版本則直接使用根目錄的 a。
const out=fs.existsSync('dist/a')?'dist':'..';
// 還沒上線的關卡，素材不列進離線清單
const LIVE=new Set([1,2,3,4,5,6,7,8,...[...fs.readFileSync('src/tour.js','utf8').matchAll(/(\d+): s\d+,?/g)].map(m=>+m[1])]),stageOf=k=>{const m=k.match(/^(?:s|m|v_|live|choir|curtain|pulse|breath|card|tune)(\d+)(?:_|\.)/);return m?+m[1]:0};
const runtimeAsset=k=>(!stageOf(k)||LIVE.has(stageOf(k)))&&/\.(json|mp3|png|webp|woff2)$/.test(k)&&!/^((lead|breath|choir)\d\.|s\d_[ABC]\.mp3)/.test(k);
const SZ={};for(const f of fs.readdirSync(out+'/a').filter(runtimeAsset))SZ[f]=fs.statSync(out+'/a/'+f).size;
await build({entryPoints:['src/main.js'],bundle:true,minify:!dev,format:'iife',target:['es2021','safari16'],outfile:out+'/g.js',supported:{'dynamic-import':true},logLevel:'warning',define:{__SZ:JSON.stringify(SZ)},external:[]});
let h=fs.readFileSync('src/index.html','utf8');const inc=(k,f)=>{h=h.replace(k,fs.existsSync(f)?fs.readFileSync(f,'utf8'):'')};inc('/*FONTS*/','src/fonts.css');inc('/*MORE*/','src/more.css');inc('<!--SCREENS-->','src/screens.html');fs.writeFileSync(out+'/index.html',h);
fs.copyFileSync('chart/ch.json',out+'/a/ch.json');for(let i=1;i<9;i++)if(fs.existsSync(`music/out/s${i}_mel.json`))fs.copyFileSync(`music/out/s${i}_mel.json`,`${out}/a/m${i}.json`);
console.log('g.js',fs.statSync(out+'/g.js').size);

// 離線版只需節拍、定音鼾聲和場景，不發佈舊的整曲分軌。檔案雜湊也供斷點續傳用。
const {createHash}=await import('node:crypto');
const digest=b=>createHash('sha256').update(b).digest('hex');
const inventory={};
for(const f of ['index.html','g.js','manifest.webmanifest','moon-192.png','moon-512.png',
 ...fs.readdirSync(out+'/a').filter(runtimeAsset).map(k=>'a/'+k)]){
 if(out!=='..'&&!['g.js','index.html'].includes(f)&&!f.startsWith('a/'))fs.copyFileSync('../'+f,out+'/'+f);
 const bytes=fs.readFileSync(out+'/'+f);
 inventory[f]=[bytes.length,digest(bytes)];
}
const list=JSON.stringify(inventory);
fs.writeFileSync(out+'/sw.js','const version="'+digest(list).slice(0,16)+'", files='+list+';\n'+fs.readFileSync('src/worker.js','utf8'));
