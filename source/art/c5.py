# 指揮台：莫眠閉著眼指揮，背後觀眾全部睡死
import c0,s2; from c0 import *
CAM=dict(at=(0,0,1.50),el=3,dist=4.3,fov=26.4); GROUPS=['N','L']; dream=None
def build():
    import sleepers as sl
    c0.OFF=1.7; c0.build(); sl.conductor(1.30,.26); print('\n'.join(sl.LOG),flush=True)
def camera():
    o=s1.camera(CAM); o.data.dof.use_dof=True; o.data.dof.focus_distance=4.3; o.data.dof.aperture_fstop=.42; return o
def lights(g):
    c0.lights(g)
    if g=='N': bl.area((-1.2,-3.4,3.6),(0,0,1.2),.5,60,(.6,.72,1.))
    if g=='L': bl.area((-1.3,-3.2,3.2),(0,0,1.3),.4,95,(1,.86,.66)); bl.area((1.7,1.4,3.6),(0,0,1.3),.4,170,(1,.70,.40))
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c5_{g}.png')
