# 真時間流程測試： python3 flow.py out.png '<save json>' 步驟… ；步驟： w秒 / s（截圖） / c選擇器（點） / x,y（點畫面） / j:程式 / bot（自動演奏） / W文字（等字幕含某字）  環境變數 VW VH SC
import sys,time,json,os,re; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
out,sv,st=sys.argv[1],sys.argv[2],sys.argv[3:]; W,H,sc=int(os.environ.get('VW',390)),int(os.environ.get('VH',844)),float(os.environ.get('SC',.6))
b=B(w=W,h=H,dev=False,dpr=float(os.environ.get('DPR',1))); b.pg.evaluate("s=>localStorage.setItem('snore1',s)",sv); b.pg.reload(); b.pg.wait_for_selector('#load.off',state='attached',timeout=120000); b.js(f"()=>{{window.__nd={os.environ.get('ND','6')}}}")
S=[]; bot=re.search(r"b\.js\('''\(\)=>\{const g=__g;let id=9000.*?'''\)",open('/home/claude/snore/t/e2e.py').read(),re.S).group(0)
for q in st:
    t0=time.time()
    try:
        if q=='s': f=f'/tmp/_f{len(S)}.png'; b.shot(f); S.append(f)
        elif q=='bot': exec(bot)
        elif q[0]=='w': time.sleep(float(q[1:]))
        elif q[0]=='c': b.pg.click(q[1:],timeout=15000)
        elif q[0]=='W': b.pg.wait_for_function("t=>document.body.innerText.includes(t)",arg=q[1:],timeout=60000)
        elif q[0]=='V': b.pg.wait_for_selector(q[1:]+'.on',state='attached',timeout=180000)
        elif q[:2]=='j:': print(b.js('()=>{const g=__g;return('+q[2:]+')}'))
        else: x,y=q.split(','); b.pg.touchscreen.tap(float(x),float(y))
    except Exception as e: print('✗',q,str(e)[:160]); f=f'/tmp/_f{len(S)}.png'; b.shot(f); S.append(f); break
print(b.js('()=>{const g=__g.G.g;return{g:g?[g.t,g.score,g.cP,g.cG,g.cM,g.cW,g.g]:null,st:__g.G.st&&__g.G.st.name,on:[...document.querySelectorAll(".on")].map(e=>e.id||e.className).join(" "),sv:localStorage.getItem("snore1")}}')); print([e for e in b.err if 'stall' not in e and '404' not in e][-6:]); b.end()
a=[Image.open(f).convert('RGB') for f in S]
if a:
    w,h=int(a[0].width*sc),int(a[0].height*sc); n=len(a); c=min(n,max(1,int(1950/w))); r=(n+c-1)//c; im=Image.new('RGB',(w*c,h*r))
    for k,q in enumerate(a): im.paste(q.resize((w,h),Image.LANCZOS),((k%c)*w,(k//c)*h))
    im.save(out); print(im.size,n)
