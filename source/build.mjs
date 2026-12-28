import {build} from 'esbuild';import fs from 'fs';
const dev=process.argv.includes('dev');
// 原始素材工作目錄有 dist/a，GitHub Pages 版本則直接使用根目錄的 a。
const out=fs.existsSync('dist/a')?'dist':'..';
const SZ={};for(const f of fs.readdirSync(out+'/a'))SZ[f]=fs.statSync(out+'/a/'+f).size;
await build({entryPoints:['src/main.js'],bundle:true,minify:!dev,format:'iife',target:['es2021','safari16'],outfile:out+'/g.js',supported:{'dynamic-import':true},logLevel:'warning',define:{__SZ:JSON.stringify(SZ)},external:[]});
let h=fs.readFileSync('src/index.html','utf8');const inc=(k,f)=>{h=h.replace(k,fs.existsSync(f)?fs.readFileSync(f,'utf8'):'')};inc('/*FONTS*/','src/fonts.css');inc('/*MORE*/','src/more.css');inc('<!--SCREENS-->','src/screens.html');fs.writeFileSync(out+'/index.html',h);
fs.copyFileSync('chart/ch.json',out+'/a/ch.json');for(let i=1;i<9;i++)if(fs.existsSync(`music/out/s${i}_mel.json`))fs.copyFileSync(`music/out/s${i}_mel.json`,`${out}/a/m${i}.json`);
console.log('g.js',fs.statSync(out+'/g.js').size);
