"""手機對拍。注入點擊時間，模擬延遲與單次手滑，不修改裝置的音訊延遲。"""
from h import B
b=B(360,780,port=8908)
p=b.pg
try:
    b.js('''async()=>{
      const e=__g;e.G.nd=1;await e.A.unlock();await(await __story()).boot();
      const raw=AudioBufferSourceNode.prototype.start;
      window.beats=[];
      AudioBufferSourceNode.prototype.start=function(at,...args){
        if(this.buffer===e.AU.S?.b)beats.push(at);
        return raw.call(this,at,...args)
      }
    }''')
    p.locator('#title [data-go=set]').tap()
    p.locator('#open-sync').tap()
    p.locator('#sync-tap').tap()
    p.wait_for_function('beats.length>=6')
    def play(offsets):
        return b.js('''values=>{
          const {A}=__g,box=document.querySelector('#sync-tap');
          let i=0;
          for(const beat of beats.slice(-4)){
            const ev=new PointerEvent('pointerdown',{pointerType:'touch',button:0,isPrimary:true});
            const timeStamp=performance.now()-1000*A.tapDelay(performance.now(),beat)+values[i++];
            Object.defineProperty(ev,'timeStamp',{value:timeStamp});
            box.dispatchEvent(ev)
          }
          return [document.querySelector('#sync-save').disabled,document.querySelector('#sync-msg').textContent,
            document.querySelectorAll('#sync-steps .on').length]
        }''',offsets)
    assert play([130,300,-100,-30])[0]
    p.locator('#sync-tap').tap()
    p.wait_for_function('beats.length>=12')
    ok=play([115,350,120,120])
    assert not ok[0] and '+120 ms' in ok[1] and ok[2]==4,ok
    p.locator('#sync-save').tap()
    p.wait_for_selector('#set.on')
    value='''()=>[__g.AU.off,JSON.parse(localStorage.snore1).off,JSON.parse(localStorage.snore1).man,+document.querySelector('#s-l [aria-label=對拍]').value]'''
    assert b.js(value)==[.12,.12,1,120],b.js(value)
    p.locator('#open-sync').tap()
    p.locator('#sync-tap').tap()
    p.wait_for_function('beats.length>=18')
    assert '-50 ms' in play([-50]*4)[1]
    p.locator('#sync-back').tap()
    assert b.js(value)==[.12,.12,1,120]
    assert not [e for e in b.err if e.startswith('PAGE')],b.err
    print('四拍校準、離群值、儲存與取消通過')
finally:b.end()
