# 算好的三層伴奏放進遊戲（旋律表 m{n}.json 由 build.mjs 複製）
import shutil,sys
R='/home/claude/snore/'
for n in ([int(a) for a in sys.argv[1:]] or range(1,9)):
    for k in'ABC': shutil.copy(R+f'music/out/s{n}_{k}.mp3',R+f'dist/a/s{n}_{k}.mp3')
    print(n,'放好了',end=' ')
print()
