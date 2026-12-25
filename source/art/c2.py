# 車廂近景：莫眠睜眼坐著，旁邊是蔡籃阿嬤
import s2; from s2 import *
CAM=dict(at=(0,-.10,1.02),el=6,dist=5.5,fov=26.4); GROUPS=['N','L','M']; dream=None
NOSH=lambda n: n.startswith('leek')
def who():
    import sleepers as sl,toybody as tb
    m=sl.mo2(-.31,SEAT,HS*1.02); c=sl.cai_(.31,SEAT,HS*.97,hold=False)
    for nm,b,p,d in(('leek0',c,c.lap(.015,-.235,.215),(.52,-.05,1.)),('leek1',m,m.lap(.0,-.345,.200),(.16,-.12,1.))): S_=S('#ffffff'); sl.leek(b,S_,p,d); q=np.array(p); tb.sdact(nm,S_,tuple(q-.26),tuple(q+np.array((.34,.22,.52))),.0072,3400,mt='tacc')
    print('\n'.join(sl.LOG),flush=True)
def build(): s2.WHO=who; s2.build()
def camera(): s2.camera(CAM)
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c2_{g}.png')
