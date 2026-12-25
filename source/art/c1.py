# 山屋近景：莫眠睡在范統和甄會睡中間，睜著眼
import s1; from s1 import *
CAM=dict(at=(0,.40,.30),el=50,dist=5.0,fov=26.4); GROUPS=['N','L','M']; dream=None
def build(): s1.build(('fan','mo','zhen'))
def camera(): s1.camera(CAM)
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c1_{g}.png')
