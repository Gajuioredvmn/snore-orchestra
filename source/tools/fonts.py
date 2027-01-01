# 只留用到的字 → woff2
import subprocess,re,os,glob,json
S='/home/claude/w80/g/source/src/'; F='/home/claude/dl/fonts/'; O='/home/claude/w80/g/a/'
txt=''.join(open(f,encoding='utf8').read() for f in glob.glob(S+'*.js')+sorted(glob.glob(S+'tour/*.js'))+glob.glob(S+'*.html')+glob.glob(S+'*.css')+[S+'tx.json']); base=''.join(chr(c) for c in range(32,127))+'，。、！？：；「」『』（）《》〈〉・⋯—–～…　０１２３４５６７８９'
al=''.join(sorted(set(c for c in txt if ord(c)>0x2000)|set(base)))
js=open(S+'story.js',encoding='utf8').read(); st=open(S+'stage.js',encoding='utf8').read()+''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(S+'tour/*.js'))); big=''.join(sorted(set(c for c in js+st+open(S+'defs.js',encoding='utf8').read()+open(S+'screens.html',encoding='utf8').read() if ord(c)>0x2000)|set(base)))
news=''.join(sorted(set('全場睡著指揮站晨起日報名莫眠登台兩千觀眾無一倖免打呼交響樂團夕爆紅安可聲不敢太大也還差指揮：「」　')|set(base)))
snr=''.join(sorted(set(c for c in st if ord(c)>0x2000)|set(base)))
hand=''.join(sorted(set(c for c in js+open(S+'index.html',encoding='utf8').read()+open(S+'screens.html',encoding='utf8').read()+open(S+'tx.json',encoding='utf8').read()+st if ord(c)>0x2000)|set(base)))
L=[('Huninn','Huninn-Regular.ttf',al),('DelaGothicOne','DelaGothicOne-Regular.ttf',big),('RampartOne','RampartOne-Regular.ttf',snr),('YujiBoku','YujiBoku-Regular.ttf',''.join(sorted(set('准予失眠過年回家敬邀大家打呼Zz呼…嚕—')|set(base)))),('LXGWMarkerGothic','LXGWMarkerGothic-Regular.ttf',snr),('Iansui','Iansui-Regular.ttf',hand),('NSerif','NSerif900.ttf',news)]
if not os.path.exists(F+'NSerif900.ttf'):
    v=[f for f in os.listdir(F) if 'NotoSerifTC' in f and 'NSerif' not in f][0]; open('/tmp/n.txt','w').write(news); subprocess.run(['pyftsubset',F+v,'--text-file=/tmp/n.txt','--output-file=/tmp/ns.ttf','--drop-tables+=GSUB'],check=True); subprocess.run(['fonttools','varLib.instancer','/tmp/ns.ttf','wght=900','-o',F+'NSerif900.ttf'],check=True)
css=''
if not os.path.exists(F+'TCBlack.ttf'): subprocess.run(['fonttools','varLib.instancer',F+'NotoSansTC[wght].ttf','wght=900','-o',F+'TCBlack.ttf'],check=True,capture_output=True)
MISS={}
from fontTools.ttLib import TTFont
for n,f,t in L:
    p=[x for x in glob.glob(F+'*') if os.path.basename(x).lower().startswith(f.split('-')[0].lower())]; src=F+f if os.path.exists(F+f) else p[0]; open('/tmp/t.txt','w').write(t); subprocess.run(['pyftsubset',src,'--text-file=/tmp/t.txt','--flavor=woff2','--layout-features=',f'--output-file={O}{n}.woff2'],check=True); cm=TTFont(src).getBestCmap(); miss=[c for c in t if ord(c) not in cm and c not in '\n\r\t']; MISS[n]=''.join(sorted(set(miss))); css+=f"@font-face{{font-family:{n};src:url(a/{n}.woff2) format('woff2');font-display:block}}\n"; print(n,os.path.getsize(f'{O}{n}.woff2')//1024,'KB',len(t),'字','缺',''.join(miss)[:40])
al=''.join(sorted(set(MISS['DelaGothicOne']+MISS['RampartOne']+MISS['YujiBoku']))); open('/tmp/t.txt','w').write(al); subprocess.run(['pyftsubset',F+'TCBlack.ttf','--text-file=/tmp/t.txt','--flavor=woff2','--layout-features=',f'--output-file={O}TCBlack.woff2'],check=True)
for n in('DelaGothicOne','RampartOne','YujiBoku'):
    if MISS[n]: css+=f"@font-face{{font-family:{n};src:url(a/TCBlack.woff2) format('woff2');font-display:block;unicode-range:{','.join('U+%X'%ord(c) for c in MISS[n])}}}\n"
print('補字',len(al),os.path.getsize(O+'TCBlack.woff2')//1024,'KB'); open(S+'fonts.css','w').write(css)
