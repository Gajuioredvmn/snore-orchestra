# 尾聲：凌晨三點的超商，莫眠穿著背心站大夜班，客人是睡不著的安眠醫師
import c7; from c7 import *
import sl3
def who(): sl3.mo_v(-.30,.250); sl3.mian_b(.30,.248,y=.135,seat=.44,sleep=False); print('\n'.join(sl.LOG),flush=True)
def build(): c7.WHO=who; c7.build()
if __name__=='__main__': g=sys.argv[1]; bl.reset(8,(390,844)); build(); lights(g); camera(); bl.render(f'/tmp/cc_{g}.png')
