import sys; sys.path.insert(0,'/home/claude/snore/art'); import bl,hload,numpy as np,math
who=sys.argv[1].split(','); out=sys.argv[2]
E=[({},0),(dict(open=1,sneer=1,browU=.5),0),(dict(close=1,puff=1.15,pinch=1,browD=.5),0),(dict(open=.55,puck=1.1,browU=.7),0),(dict(close=.4,browU=.9,wide=.3),.95),(dict(close=1,browD=1.1,wide=.5),.5),(dict(close=.9,smile=1,browU=.5),.0),(dict(wob=1,open=.3),0)]
cols=len(E); rows=len(who); bl.reset(16,(200*cols,226*rows)); skin=bl.mat('skin',vcol=True,rough=.48,sss=.3,sssc=.1,spec=.45,bump=(9,.1,6)); hair=bl.mat('hair',vcol=True,rough=.62,spec=.35,bump=(26,.35,5)); eye=bl.mat('eye',(.86,.85,.82),rough=.08,spec=.6)
for j,k in enumerate(who):
    d=hload.load(k)
    for i,(w,l) in enumerate(E):
        v=hload.pose(d,w,l); f=d['f']; x=(i-(cols-1)/2)*2.62; y=((rows-1)/2-j)*2.95
        for m,mt in((0,skin),(1,hair),(2,eye)):
            q=d['m']==m; o=bl.mesh(f'{k}{i}{m}',v,f[q],d['c'],mat=mt); o.location=(x,y,0)
bl.world((.05,.07,.13),1); w=cols*2.75
bl.area((-w*.55,rows*2.2,9),(0,0,0),4,420*cols*rows/2.2,(1,.82,.62)); bl.area((w*.8,1,4),(0,0,0),3,170*cols*rows/2.2,(.45,.6,1))
bl.cam((0,-.9*rows,40),(0,-.02,.2),math.degrees(2*math.atan(1.48*rows/40))); bl.render(out)
