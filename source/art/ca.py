# 診所近景：莫眠跟敖葉坐在候診椅上，手上拿著八十八號
import s8; from s8 import *
CAM=dict(at=(0,-.10,1.02),el=8,dist=5.2,fov=26.4); GROUPS=['N','L','M']; dream=None; OCC=[]
def who(): sl3.mo_s(-.27,SEAT,.250,hold='slip'); sl3.ao_s(.27,SEAT,.245); print('\n'.join(sl.LOG),flush=True)
def build(): s8.WHO=who; s8.build(props=False)
def camera(): s8.camera(CAM)
if __name__=='__main__': g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/ca_{g}.png')
