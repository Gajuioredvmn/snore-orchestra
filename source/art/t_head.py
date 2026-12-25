import sys; sys.path.insert(0,'/home/claude/snore/art'); import bl,head,numpy as np,math
from sculpt import S
P=dict(BASE:=head.BASE)
s=head.face(); m=s.mesh((-1.3,-1.7,-1.2),(1.3,1.35,1.5),.018,20000)
bl.reset(40,(520,560)); skin=bl.mat('skin',vcol=True,rough=.48,sss=.35,sssc=.12,spec=.45,bump=(9,.12,6))
root=bl.mesh('h',m['v'],m['f'],m['c'],mat=skin)
U,Lw=head.lids(s.P)
for x in(-1,1):
    for q in(U,Lw):
        o=bl.mesh('lid',q['v'],q['f'],q['c'],mat=skin); o.location=(x*s.P['eyew'],s.P['eyey'],.72)
bl.world((.05,.07,.13),1); bl.area((-3,3.5,5),(0,0,0),2.5,420,(1,.82,.62)); bl.area((4,1,2.5),(0,0,0),3,160,(.45,.6,1)); bl.area((0,-3,4),(0,-.3,0),3,60,(1,.6,.5))
bl.cam((0,-.9,8.6),(0,-.12,.2),18); bl.render('/tmp/h0.png')
