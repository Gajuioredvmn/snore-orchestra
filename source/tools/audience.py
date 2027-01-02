"""Measure the original dream audience using the object IDs in the tall plates.

Run python tools/audience.py after rebuilding the theatre plates. The red
channel of sN_I.png names each sheep. Its normalized UVs are already in the
same space as sN_D1.webp, including the camera extension E.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image

SOURCE = Path(__file__).resolve().parents[1]
ASSETS = SOURCE.parent / 'a'
BALCONY = (2, 6, 7, 8)
# Four unobstructed faces per cast. In art/kit.py order:
# plain wool, gentleman, spectacles, pink ribbon.
DONORS = {
    1: [113, 232, 17, 125],
    2: [255, 140, 118, 163],
    3: [26, 30, 225, 65],
    4: [90, 30, 220, 165],
    5: [94, 27, 67, 13],
    6: [255, 167, 3, 217],
    7: [255, 140, 118, 163],
    8: [255, 140, 59, 144],
}
# Curtains, balcony rail, clouds or foreground characters clip some sheep.
CLIPPED = {
    1: {28,130,193,85,210,11,244,142,40,51},
    2: {229,70,203,30,4,103,44,15,48,144,59,237,52},
    3: {242,251,48,61,73,17,186},
    4: {110,140,240,250,15,120,105,195,40,180},
    5: set(),
    6: {230,41,220,72,47,138,104,38,173,44,69},
    7: {229,70,203,30,4,103,48,144,59,237,52},
    8: {229,70,203,30,4,103,44,15,237,52},
}


FRONT = {9: 11, 10: 11, 11: 11, 12: 11, 13: 11, 14: 11, 15: 11, 16: 11, 17: 8, 18: 11, 19: 11, 20: 11, 21: 11, 22: 11, 23: 11, 24: 11, 25: 8, 26: 11, 27: 11, 28: 11, 29: 11, 30: 11, 31: 11, 32: 11, 33: 11, 34: 11, 35: 11, 36: 11, 37: 11, 38: 11, 39: 11, 40: 11, 42: 11, 43: 11, 44: 11, 45: 11, 46: 11, 47: 11, 48: 11, 49: 11, 50: 11, 51: 11, 52: 11, 53: 11, 54: 11, 55: 11, 56: 11, 57: 11, 58: 11, 59: 11, 60: 11, 61: 11, 62: 11, 63: 11, 64: 11, 65: 11, 66: 11, 67: 11, 68: 11, 69: 11, 70: 11, 71: 11, 72: 11, 73: 11, 74: 11, 75: 11, 76: 11, 77: 11, 78: 11, 79: 11, 80: 11, 41: 8}   # 巡迴關第一排幾個位子（art/sN.py 的 hall(n=)）


def kinds(stage, rows):
    # Replay the original seeded costume choices. The source places the
    # nearest row first, while the sprite renderer paints it last.
    if stage == 5:
        rng = np.random.default_rng(4)
        clouds = []
        for size in (9, 10):
            rng.random(2 * (size + 1))  # clouds preceding the row in art/s5.py
            clouds.append(cast(rng, size))
        return clouds[::-1]
    rng = np.random.default_rng(3)
    front = FRONT.get(stage, 8 if stage in (3, 4) else 9)
    balcony = [cast(np.random.default_rng(8), 11)] if stage in BALCONY else []
    seats = [cast(rng, front + i) for i in range(rows - len(balcony))]
    return balcony + seats[::-1]


def cast(rng, size):
    result = []
    for _ in range(size):
        rng.random()  # yaw
        result.append(int(rng.integers(0, 4)))
        rng.random()  # scale
    return result


def measure(stage):
    ids = np.asarray(Image.open(ASSETS / f's{stage}_I.png'))[:, :, 0]
    height, width = ids.shape
    y, x = np.nonzero(ids)
    key = ids[y, x]
    bounds = []
    for num in np.unique(key):
        select = key == num
        xx, yy = x[select], y[select]
        x0, x1 = int(xx.min()), int(xx.max()) + 1
        y0, y1 = int(yy.min()), int(yy.max()) + 1
        bounds.append(((x0+x1)/2, (y0+y1)/2, x1-x0, y1-y0, int(num)))
    # The maximum vertical spread within an arc is 42 pixels. All adjacent
    # arcs are separated by more than 48 pixels in the 644-wide ID plates.
    rows = []
    for box in sorted(bounds, key=lambda item:item[1]):
        if not rows or box[1] - rows[-1][0][1] > 0.073 * width:
            rows.append([])
        rows[-1].append(box)

    output = []
    for row, actors in zip(rows, kinds(stage, len(rows)), strict=True):
        row.sort()
        mid = (len(actors)-1)/2
        pitch = np.median(np.diff([item[0] for item in row]))
        result = []
        for cx, cy, w, h, num in row:
            # End seats may not be visible. Count from the optical axis,
            # accounting for the alternating half-seat shifts.
            index = round((cx - width/2) / pitch + mid)
            kind = actors[index]
            cut = int(num in CLIPPED.get(stage, ()) or (stage in BALCONY and not output))
            uv = [round(value,7) for value in (cx/width,cy/height,w/width,h/height)]
            result.append([num, *uv, kind, cut])
        output.append(result)
    visible = {s[0]: s[5] for row in output for s in row if not s[6]}
    if stage not in DONORS:       # 巡迴關：每一種羊挑最大、離邊緣最遠的那隻
        flat = [q for row in output for q in row if not q[6] and .12 < q[1] < .88]
        DONORS[stage] = [max((q for q in flat if q[5] == k), key=lambda q: q[3]*q[4])[0] for k in range(4)]
    assert [visible[i] for i in DONORS[stage]] == [0,1,2,3], stage
    return output


if __name__ == '__main__':
    seats = {str(n):measure(n) for n in [*range(1,9), *[k for k in sorted(FRONT) if (Path(__file__).resolve().parents[2]/f'a/s{k}_I.png').exists()]]}
    seats['donors'] = DONORS
    (SOURCE/'src/seats.json').write_text(json.dumps(seats,separators=(',',':'))+'\n')
