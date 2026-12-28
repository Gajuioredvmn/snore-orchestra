"""Serve the Pages subpath, interrupt a download, retry and launch all stages offline."""
from pathlib import Path
import tempfile,threading,http.server,functools,shutil
from playwright.sync_api import sync_playwright

class Server(http.server.SimpleHTTPRequestHandler):
    reject=True
    def do_GET(self):
        if type(self).reject and '/a/vo.json?pack=' in self.path:
            self.send_error(503)
            return
        super().do_GET()
    def log_message(self,*args):pass

def check():
    with tempfile.TemporaryDirectory() as tmp,sync_playwright() as p:
        (Path(tmp)/'snore-orchestra').symlink_to(Path(__file__).resolve().parents[2],target_is_directory=True)
        server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Server,directory=tmp))
        threading.Thread(target=server.serve_forever,daemon=True).start()
        url=f'http://127.0.0.1:{server.server_port}/snore-orchestra/'
        b=p.chromium.launch(executable_path=shutil.which('chromium') or shutil.which('google-chrome'),args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required','--no-sandbox','--mute-audio'])
        pg=b.new_page(viewport=dict(width=360,height=780),is_mobile=True,has_touch=True)
        errors=[]
        pg.on('pageerror',lambda e:errors.append(str(e)))
        pg.set_default_timeout(120000)
        pg.add_init_script("window.__dev=1;window.__nq=1")
        try:
            pg.goto(url)
            boot="""async()=>{const e=__g;e.G.nd=1;await e.A.unlock();await(await __story()).boot()}"""
            pg.evaluate(boot)
            pg.locator('#title [data-go=set]').tap()
            pg.locator('#open-pack').tap()
            pg.locator('#download-pack:enabled').tap()
            pg.wait_for_function("document.querySelector('#download-pack').textContent==='繼續下載'")
            print('incomplete download correctly rejected')
            Server.reject=False
            pg.locator('#download-pack').tap()
            pg.wait_for_function("document.querySelector('#pack-progress').value===100 && document.querySelector('#pack-status').textContent.includes('已存好')")
            print('verified',pg.evaluate('async()=>await caches.keys()'))
            pg.context.set_offline(True)
            pg.goto('about:blank')
            response=pg.goto(url+'?fresh=1#play-8')
            assert response.from_service_worker and response.ok
            pg.evaluate(boot)
            pg.wait_for_selector('#pick.on')
            for n in range(1,9):
                value=pg.evaluate("""async n=>{
                  const e=__g;
                  await Promise.all([e.ready(n),e.A.loadVoice('0'),e.A.loadVoice(''+n)]);
                  await e.enter(n);
                  const g=e.newGame(n,false,{man:true});
                  return [n,g.N.length,e.A.TU.n,!!e.AU.v_0,!!e.AU['v_'+n]]
                }""",n)
                print(value)
                assert value[1]>100 and value[2:]==[n,True,True],value
            assert not errors,errors
        finally:
            b.close()
            server.shutdown()
            server.server_close()
if __name__=='__main__':check()
