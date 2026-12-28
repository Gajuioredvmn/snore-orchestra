"""暫停時誤觸其他地方，瀏覽器不應該恢復遊戲音訊。"""
from h import B


def check():
    b = B(port=8826)
    try:
        b.js("""async()=>{
          const g=__g;
          g.G.nd=1;
          await g.A.unlock();
          await (await __story()).boot();
          g.G.g={watch:true,run:true};
          g.G.paused=true;
          await g.A.pause(true);
        }""")
        b.pg.wait_for_timeout(120)
        clock = '()=>[__g.G.paused,__g.AU.ctx.state,__g.AU.ctx.currentTime]'
        start = b.js(clock)
        b.pg.mouse.click(7, 47)
        b.pg.wait_for_timeout(450)
        stop = b.js(clock)
        assert start[:2] == stop[:2] == [True, 'suspended'], (start,stop)
        assert abs(start[-1]-stop[-1]) < .01, (start, stop)
        b.js('async()=>{__g.G.paused=false;await __g.A.pause(false)}')
        b.pg.wait_for_function('__g.AU.ctx.state==="running" && __g.AU.ctx.currentTime>'+str(start[2]+.1))
        print('Pause, stray press and resume OK')
    finally:
        b.end()


def interruption():
    from touch import RUN
    b = B(port=8828)
    try:
        b.js("""async()=>{const e=__g;e.G.nd=1;await e.A.unlock();await(await __story()).boot()}""")
        b.js(RUN.split(' let total=0;')[0]+"""
          const m=game(),q=m.N.find(n=>n.ty==='hold');
          for(const note of m.N)if(note!==q)note.s=1;
          draw(m,q.t);send('down',...at(m,q),44);
          draw(m,q.t+.06);send('cancel',...at(m,q),44);
          check(q.detached&&e.G.paused&&!m.ptr.size,'did not pause and detach');
          window.finishHold=()=>{
            draw(m,q.t+.12);send('down',...at(m,q),55);
            draw(m,q.e);send('up',...at(m,q),55);
            check(!q.detached&&q.s===1&&!m.cM&&m.got===2,'hold could not resume')
          }
        }""",4)
        b.pg.wait_for_function("__g.AU.ctx.state==='suspended'")
        b.js("""async()=>{
          document.querySelector('[data-p=go]').click();
          await new Promise(r=>setTimeout(r,140));
          Object.defineProperty(document,'hidden',{configurable:true,value:true});
          document.dispatchEvent(new Event('visibilitychange'));
          window.dispatchEvent(new Event('pagehide'));
        }""")
        b.pg.wait_for_timeout(2350)
        assert b.js("()=>__g.G.paused&&__g.AU.ctx.state==='suspended'&&!!document.querySelector('#pause.on')")
        b.js("""()=>{
          delete document.hidden;
          document.dispatchEvent(new Event('visibilitychange'));
          document.querySelector('[data-p=go]').click()
        }""")
        b.pg.wait_for_function("!__g.G.paused&&__g.AU.ctx.state==='running'")
        b.js("()=>finishHold()")
        assert not any(x.startswith('PAGE ') for x in b.err), b.err
        print('cancel, interrupted countdown, new countdown and long-note release OK')
    finally:b.end()


if __name__ == '__main__':
    check()
    interruption()
