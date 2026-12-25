# 寢室近景：莫眠把軍毯拉到下巴，隔壁是蹺腳的姚亞
import s3b as s3; from s3b import *
CAM=dict(at=(-.34,-.50,.45),el=52,dist=5.6,fov=26.4); GROUPS=['N','L','M']; dream=None
def build(): s3.build(False); person('hu',-BX,2.0); person('meng',BX,2.0); person('mo3',-BX,-.42); person('yao',BX,-.42)
def camera(): s3.camera(CAM)
if __name__=='__main__':
    g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/c3_{g}.png')
