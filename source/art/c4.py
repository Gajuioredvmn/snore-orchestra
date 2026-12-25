# 客廳近景：莫眠夾在爸爸和姊姊中間
import s4; from s4 import *
CAM=dict(at=(0,.16,.28),el=50,dist=5.0,fov=26.4); GROUPS=['N','L','M']; dream=None
def build(): s4.WHO3=((-.64,'ba'),(0,'mo'),(.64,'jie')); s4.HS3=.275; s4.build()
def camera(): s4.camera(CAM)
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c4_{g}.png')
