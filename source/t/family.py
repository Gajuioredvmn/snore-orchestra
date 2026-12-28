"""第四樂章的四張譜都要能在鼻子上接唱。執行 python source/t/family.py。"""
import json
import sys
from pathlib import Path

SOURCE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SOURCE))
from chart.duo import clock

ASSETS = SOURCE / 'dist/a' if (SOURCE / 'dist/a').exists() else SOURCE.parent / 'a'
PHRASES = ((48, 80), (152, 192), (264, 272), (304, 336))


def check():
    charts = json.loads((SOURCE / 'chart/ch.json').read_text())['4']
    assert charts == json.loads((ASSETS / 'ch.json').read_text())['4'], '第四樂章譜面尚未同步'
    song = json.loads((ASSETS / 'm4.json').read_text())
    voices = json.loads((ASSETS / 'live4.json').read_text())
    melody = {(b, m): d for b, d, m, _ in song['mel']}
    seconds = clock(song)
    harmony = {b:(root, chord) for b, _, root, chord in voices['harmony']}
    # 一拍雙音仍只有一次接回機會。對獨立拍點而非小羊總數設下限。
    minimum_cues = dict(E=240, H=300, D=225, X=295)

    for mode in 'EHDX':
        notes = charts[mode]
        duo = mode in 'DX'
        split = charts['o'][mode] if duo else []
        assert not duo or split == [[0,2,0]], (mode, '固定左右分工', split)
        assert any(n[1] == 'co' for n in notes) == duo, (mode, '雙人合奏')
        assert all(a[0] <= b[0] for a, b in zip(notes, notes[1:])), (mode, '拍點順序')
        # 單人檢查左右手，雙人檢查兩位玩家。合奏時左右各記一次。
        players = [[], []]
        lead = {n[0]: n for n in notes if n[-1] not in ('bass', 'chord')}
        assert all(n[8] and (b, n[4]) in melody for b, n in lead.items()), (mode, '非原譜起音')
        support = {}
        replies = []
        taps = []
        for n in notes:
            beat, kind, lane, _, pitch = n[:5]
            if kind == 'co':
                assert duo and lane == 9, (mode, n)
                for player in players:
                    player.append(beat)
            else:
                assert kind in ('tap', 'hold') and lane in range(4), (mode, n)
                side = lane // 2
                if duo:
                    _, boundary, swap = next(s for s in reversed(split) if s[0] <= beat)
                    side = int(lane >= boundary) ^ swap
                players[side].append(beat)
            if kind == 'tap' and len(n) == 10:
                role = n[9]
                assert role in ('bass', 'chord') and not n[8] and beat not in support, (mode, n)
                support[beat] = n
                root, chord = harmony[beat if beat in harmony else beat-1]
                pitches = [root] if role == 'bass' else chord
                assert pitch == max(pitches), (mode, '伴奏音高', n)
                assert all(str(m) in voices['family'][lane] for m in pitches), (mode, '伴奏音庫', n)
                assert role != 'bass' or beat in harmony, (mode, '低音必須在重拍', n)
                if beat in lead:
                    other = lead[beat]
                    assert other[1] == 'tap' and other[8] and other[2]//2 != lane//2, (mode, '分手', n)
                else:
                    # 獨立伴奏只能在原譜休止或持續音中接唱。
                    assert not any(t==beat for t,_ in melody), (mode, '伴奏遮住主音', beat)
                    replies.append(beat)
                for hold in lead.values():
                    if hold[1] == 'hold' and hold[0] <= beat < hold[0]+hold[3]:
                        assert hold[2]//2 != lane//2, (mode, '按住時須由另一手點', n)
                continue
            if not any(start <= beat < end for start, end in PHRASES):
                continue
            assert kind == 'tap' and n[8] and (beat, pitch) in melody, (mode, '旋律', n)
            duration = seconds(beat + melody[beat, pitch]) - seconds(beat)
            shift = next(v for b, v in reversed(voices['tr']) if b <= beat)
            assert any(m == pitch + shift and d >= duration + .07
                       for m, _, d in voices['s'][str(lane)]), (mode, '鼾聲取樣', n)
            taps.append(n)

        assert len(notes) == len(lead) + len(support), (mode, '同拍重複分配')
        assert support[0][2] == 0 and support[0][9] == 'bass' and lead[0][2] == 2
        if not duo:
            assert support[4][2] == 3 and support[4][9] == 'bass' and lead[4][2] == 1
        assert {14, 113, 117} <= set(replies) and support[14][9] == 'chord'
        assert any(n[-1] == 'chord' and n[0] in lead for n in support.values())
        assert {n[2] for n in taps} == set(range(4)), (mode, '家人接唱')
        for start, end in PHRASES:
            assert any(start <= n[0] < end for n in taps), (mode, '缺少接唱段落', start)
        beats = sorted({n[0] for n in notes})
        assert len(beats) >= minimum_cues[mode], (mode, '接唱拍點過少')
        for a, b in zip(beats, beats[1:]):
            limit = .79 if a<10 or a>=344 else .65
            assert seconds(b)-seconds(a) <= limit, (mode, '空檔太長', a, b)
        for b in (193,225):
            assert lead[b][1:3]==['hold',2] and support[b+1][2]==0, (mode, '長音接唱')
            assert support[b+1][-1]=='bass' and b-1 in lead and b+2 in lead
            assert seconds(b+1)-seconds(b) < .33, (mode, '漏掉長音後等太久')
        for n in lead.values():
            if n[1] != 'hold':
                continue
            nxt = next((b for b in players[n[2]//2] if b>n[0]), None)
            if nxt is not None:
                assert seconds(nxt)-seconds(n[0]+n[3]) >= .13, (mode, '放手後換指時間不足', n)
        assert lead[354][1]=='hold' and lead[354][3]==3 and 355 in support
        minimum = .56 if mode in 'ED' else .28
        for player in players:
            for a, b in zip(player, player[1:]):
                assert seconds(b) - seconds(a) >= minimum, (mode, '拍點太密', a, b)
        print(mode, '全曲', len(notes), '按鍵時點', len(beats), '主旋律', len(lead), '伴奏', len(support), '其中獨立回應', len(replies))


if __name__ == '__main__':
    check()
