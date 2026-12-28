"""Check each seat, the masks used for closeups, and the story cast before building."""
import json
from pathlib import Path
import sys

SOURCE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(SOURCE))
from tools.audience import DONORS, measure


def check():
    seats = json.loads((SOURCE / 'src' / 'seats.json').read_text())
    for n in range(1, 9):
        rows = measure(n)
        assert rows == seats[str(n)], f'Run python tools/audience.py for stage {n}'
        actors = [item for row in rows for item in row]
        by_id = {o[0]: o for o in actors}
        assert len(by_id) == len(actors) and 0 not in by_id
        for key, x, y, width, height, kind, cropped in actors:
            assert 0 <= x - width / 2 + 1e-6 and x + width / 2 <= 1.000001, (n, key)
            assert 0 <= y - height / 2 + 1e-6 and y + height / 2 <= 1.000001, (n, key)
            assert width > 0 and height > 0 and kind in range(4) and cropped in (0, 1)
        assert DONORS[n] == seats['donors'][str(n)] and len(DONORS[n]) == 4
        for role, key in enumerate(DONORS[n]):
            actor = by_id[key]
            assert actor[5] == role and not actor[6], (n, key, role)
        print(n, len(actors), 'seats and four closeups OK')


if __name__ == '__main__':
    check()
