# 測試用瀏覽器：固定時間一格一格走
import shutil
from pathlib import Path
import http.server,threading,functools,os,sys
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
    def end_headers(s): s.send_header('Cache-Control','no-store'); super().end_headers()
root=Path(__file__).resolve().parents[1]
def serve(port=8123,d=root/'dist' if (root/'dist/g.js').exists() else root.parent):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(H,directory=d)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s
class B:
    def __init__(s,w=int(os.environ.get('VW',390)),h=int(os.environ.get('VH',844)),dpr=1,port=8123,dev=True,url='index.html'):
        s.sv=serve(port); s.p=sync_playwright().start(); s.b=s.p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required','--no-sandbox','--mute-audio']); s.c=s.b.new_context(viewport=dict(width=w,height=h),device_scale_factor=dpr,has_touch=True,is_mobile=True); s.pg=s.c.new_page(); s.err=[]
        s.pg.on('console',lambda m: s.err.append(m.text[:300]) if m.type in('error','warning') else None); s.pg.on('pageerror',lambda e: s.err.append('PAGE '+str(e)[:500]))
        s.pg.add_init_script('window.__nq=1')
        if dev: s.pg.add_init_script('window.__dev=1')
        s.pg.goto(f'http://127.0.0.1:{port}/{url}')
    def js(s,c,a=None): return s.pg.evaluate(c,a)
    def shot(s,f): s.pg.screenshot(path=f,timeout=170000)
    def end(s): s.b.close(); s.p.stop(); s.sv.shutdown(); s.sv.server_close()
