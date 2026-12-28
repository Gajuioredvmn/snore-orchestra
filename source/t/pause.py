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


if __name__ == '__main__':
    check()
