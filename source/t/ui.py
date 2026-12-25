import sys,time,json; sys.path.insert(0,'/home/claude/snore/t'); from h import B; from PIL import Image
W=int(sys.argv[1]) if len(sys.argv)>1 else 390; H=int(sys.argv[2]) if len(sys.argv)>2 else 844
b=B(w=W,h=H,dev=False); b.pg.evaluate("localStorage.setItem('snore1',JSON.stringify({seen:1,u:5,t1:1,t2:1,t3:1,t4:1,r:{'1e':{s:944},'2e':{s:801},'3h':{s:612}}}))"); b.pg.reload(); t0=time.time()
b.pg.wait_for_selector('#load.off',state='attached',timeout=90000); print('開場',round(time.time()-t0,1)); time.sleep(2.5); S=[]
def sh(n): f=f'/tmp/u_{n}.png'; b.shot(f); S.append(f)
sh('title'); b.pg.click('#b-cont'); b.pg.wait_for_selector('#desk.on',timeout=60000); time.sleep(1.2); sh('desk'); b.pg.click('.i3'); time.sleep(.8); sh('pick'); b.pg.click('#p-x'); time.sleep(.5); b.pg.click('#dk [data-go=gal]'); time.sleep(1.5); sh('gal'); b.pg.click('#g-x'); time.sleep(.5); b.pg.click('#dk [data-go=set]'); time.sleep(.8); sh('set')
print([e for e in b.err if 'stall' not in e][:12]); b.end(); a=[Image.open(f).convert('RGB') for f in S]; im=Image.new('RGB',(sum(x.width for x in a),H)); x=0
for q in a: im.paste(q,(x,0)); x+=q.width
im.save('/tmp/ui.png'); print(im.size)
