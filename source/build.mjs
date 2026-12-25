import {build} from 'esbuild';import fs from 'fs';
const dev=process.argv.includes('dev');
const SZ={};for(const f of fs.readdirSync('dist/a'))SZ[f]=fs.statSync('dist/a/'+f).size;
await build({entryPoints:['src/main.js'],bundle:true,minify:!dev,format:'iife',target:['es2021','safari16'],outfile:'dist/g.js',supported:{'dynamic-import':true},logLevel:'warning',define:{__SZ:JSON.stringify(SZ)},external:[]});
let h=fs.readFileSync('src/index.html','utf8');const inc=(k,f)=>{h=h.replace(k,fs.existsSync(f)?fs.readFileSync(f,'utf8'):'')};inc('/*FONTS*/','src/fonts.css');inc('/*MORE*/','src/more.css');inc('<!--SCREENS-->','src/screens.html');fs.writeFileSync('dist/index.html',h);
fs.copyFileSync('chart/ch.json','dist/a/ch.json');for(let i=1;i<9;i++)if(fs.existsSync(`music/out/s${i}_mel.json`))fs.copyFileSync(`music/out/s${i}_mel.json`,`dist/a/m${i}.json`);
console.log('g.js',fs.statSync('dist/g.js').size);
