"""第四關的低音與和弦。先分好單人和雙人的旋律，最後才放伴奏羊。"""
import json
from pathlib import Path

HARMONY = Path(__file__).resolve().parents[1] / 'music/breaths/h4.json'

# 每句的重音。首次只在句頭加低音，重奏時改為弱拍的和弦接話。
# 熟睡的第 15 拍左手負責起句，第一顆低音延至第 18 拍再交給爸爸。
BASS = {
    'E': (18,24,32,40, 48,64, 80,88,96,104, 144,148,
          160,176, 280,288,296, 304,312,320,328, 344),
    'H': (16,20,24,28,32,40, 48,56,64,72, 80,84,88,96,104, 120,136,
          152,156, 160,168,176,184, 264,
          272,276,280,284,288,296, 304,312,320,328, 344,348),
    'D': (20,24,28,32,36, 48,56,64,72, 84,88,96,100,104, 120,124,136,140,
          148,152,156, 160,168,176,184, 264,
          274,276,280,284,288,292, 304,312,320,328, 344),
    'X': (20,24,28,32,36,40, 48,52,56,60,64,68,72, 84,88,92,96,100,104,
          120,124,136,140, 152,156, 160,164,168,172,176,180,184,
          264,268, 272,276,280,284,288,292,296, 304,308,312,316,320,324,328, 344),
}
# 同時有主旋律的和弦用另一隻手按。快二拍的第 2 小拍交給玩家時，保留原來的快音。
CHORD = {
    'E': (54,62,70, 166,174,182, 310,318,326,334),
    'H': (21,29,33,37,41, 53,61,69, 81,85,101,109, 125,141, 165,173,181,
          277,285,289,293,297, 309,317,325),
    'D': (22,30,38, 54,62,70, 94,102,110, 154, 166,174,182,
          278,286,294, 310,318,326),
    'X': (21,29,33,37,41, 53,61,69, 85,91,101, 125,141, 165,173,181,
          277,285,289,293,297, 309,317,325),
}
# 由原來的譜取出短音，讓家人輪流起唱。左右相隔一小拍，同一隻手隔兩拍。
# 加在旋律中間的白羊必須接過後面的連音，才不會因前一顆收音而消失。
QUICK = (
    (1, (1,9,17,27,57,93,99,107,121,137,155,169,265,273,283,315)),
    (2, (3,5,11,23,31,47,51,59,67,95,103,111,123,127,139,143,159,163,171,179,
         191,279,287,303,307,319,323)),
)
FILL = {
    'E': ((1, (27,43,75,107,121,137,187,283,299,331)),
          (2, (21,51,57,93,111,127,163,169,191,277,307,315,349)),
          (0, (29,123,285)), (3, (59,115,131,171))),
    'D': ((0, (76,188,332)), (2, (59,127,171,191,267,315))),
    'H': QUICK + ((1, (349,)),),
    'X': QUICK,
}


def relay(groups, mode, score, cue):
    def sing(b, lane):
        assert b not in groups, (mode, b, groups.get(b))
        pitch, vol = score[b]
        groups[b] = [[b, 'tap', lane, 0, pitch, vol, 0, 0, 1]]

    def answer(b, lane, voice):
        assert b not in groups, (mode, b)
        groups[b] = [cue(b, lane, voice)]

    for lane, beats in FILL[mode]:
        for b in beats:
            sing(b, lane)

    # 前半段的四組長音。先放開第一隻手，再交給另一個鼻子唱短音。
    for b in (112,116,128,132):
        groups[b][0][3] = 1.5
        if b+2 not in groups:
            sing(b+2, 1 if b%8==0 else 0)

    if mode != 'E':
        for b in (72,184,328):
            sing(b+2,1)
            sing(b+6,0)
    if mode in 'ED':
        for b in (6,178,346):
            lead, = groups[b]
            groups[b].append(cue(b, 3 if lead[2]<2 else 0, 'bass'))
        # 放慢處把原來一起按的兩聲分開，變成右、左、右輪流接唱。
        groups[182] = [n for n in groups[182] if n[8]]
        groups[182][0][2] = 1
        sing(181,3)
        sing(183,2)
        if mode=='D':
            groups[184] = [n for n in groups[184] if n[8]]
    answer(270,2,'chord')
    if mode=='E':
        sing(271,1)
    if mode=='X':
        sing(349,1)

    # 中段不再重按正在持續的舊音。每個兩拍長音都有自己的起點，
    # 中間插入爸爸的重拍，下一拍交給狗狗接回主旋律。
    for b in (192,224):
        for offset in (0,4):
            t = b+offset
            sing(t,1)
            sing(t+1,2)
            if offset==0 or mode!='E':
                # 姊姊按到末半拍前放開，右手有時間移到狗狗。
                groups[t+1][0][1:4]=['hold',2,1.5]
            answer(t+2,0,'bass')
            sing(t+3,3)
        for off, lane in ((8,1),(10,2),(11,1),(12,3),(15,2),
                          (16,0),(17,2),(19,3),(20,1),(22,1),(23,2)):
            if b+off not in groups and not (mode=='D' and b+off==203):
                sing(b+off,lane)
        sing(b+21,3)
        if mode in 'HX':
            sing(b+9,3)
            answer(b+13,1,'chord')
        for off in (14,18):
            answer(b+off,0,'bass')
    for b,lane in ((216,1),(218,2),(219,1),(220,3),(223,2),
                   (248,0),(249,2),(251,3),(252,1),(254,2)):
        if b not in groups and not (mode=='D' and b==219):
            sing(b,lane)
    for b in (222,250):
        answer(b,0,'bass')
    if mode in 'HX':
        sing(217,3)
        answer(221,1,'chord')
        answer(255,3,'chord')
        for b in (192,196,200,208,212,216,224,228,232,240,244,248):
            groups[b].append(cue(b,3,'bass'))

    # 最後一個三拍長音由玩家按住，另一手在尾奏補和弦。
    if mode in 'ED':
        for b in (350,352):
            groups[b] = [n for n in groups[b] if n[8]]
            groups[b][0][2] = 1 if b==350 else 0
        sing(353,2)
    answer(351,3,'chord')
    last, = [n for n in groups[354] if n[8]]
    last[1:4] = ['hold',1,3]
    groups[354] = [last]
    answer(355,3,'chord')


REPLIES = ((14,3),(113,2),(117,3),(129,2),(133,3))


def add_family(charts, melody):
    score = {}
    for beat, _, pitch, volume in melody:
        score.setdefault(beat, (pitch, round(volume, 2)))
    harmony = {b:(bass, chord) for b,bass,chord in json.loads(HARMONY.read_text())}

    def cue(b, lane, role):
        root, chord = harmony[b if b in harmony else b-1]
        m = root if role == 'bass' else max(chord)
        return [b, 'tap', lane, 0, m, .85, 0, 0, 0, role]

    for mode in 'EHDX':
        groups = {}
        for note in charts[mode]:
            if 192 <= note[0] < 256 and note[1] != 'co':
                continue  # 下方依原譜分配中段的長音和接句
            groups.setdefault(note[0], []).append(note)
        # 原本同音齊唱的兩隻羊拆成獨立聲部，保留原按鍵。姊姊和狗都在右側的段落
        # 把低音移到爸爸，讓雙人各有一聲部，也讓單人不必用同一隻手按兩個鼻子。
        for b, pair in groups.items():
            if len(pair) == 2:
                left, right = pair
                assert left[1] == right[1] == 'tap' and left[4] == right[4]
                if left[2] == 2:
                    lead, lane = pair[(b//2)%2], 0
                elif left[2] == 1 and right[2] == 3:
                    lead, lane = left, 3
                else:
                    lead, lane = right, left[2]
                groups[b] = [lead, cue(b, lane, 'bass')]

        for role, beats in [('bass', BASS[mode]), ('chord', CHORD[mode])]:
            for b in beats:
                lead, = groups[b]
                assert lead[1] == 'tap' and lead[8], (mode, b)
                # 低音給兩側外圈，和弦給內圈。
                lane = (3 if lead[2] < 2 else 0) if role == 'bass' else (2 if lead[2] < 2 else 1)
                groups[b].append(cue(b, lane, role))
        for b,lane in REPLIES:
            assert b not in groups, (mode, b)
            groups[b] = [cue(b, lane, 'chord')]
        relay(groups, mode, score, cue)
        notes = sorted((n for group in groups.values() for n in group), key=lambda n:(n[0], n[2]))
        charts[mode] = notes
        print(4, mode, len(notes), '音符，低音', sum(n[-1]=='bass' for n in notes),
              '和弦', sum(n[-1]=='chord' for n in notes))
