# 電影院近景：莫眠跟敖葉坐在第一排
import s7; from s7 import *
CAM=dict(at=(0,-.10,1.02),el=8,dist=5.2,fov=26.4); GROUPS=['N','L','M']; dream=None
def who(): sl3.mo_s(-.27,SEAT,.250); sl3.ao_s(.275,SEAT,.245); print('\n'.join(sl.LOG),flush=True)
def build(): s7.WHO=who; s7.build(props=False)
def camera(): s7.camera(CAM)
if __name__=='__main__': g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c9_{g}.png')
