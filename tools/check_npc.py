"""Audit built-in resident animation slots without changing any public paths."""
from collections import Counter, defaultdict
from hashlib import sha256
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1] / 'assets' / 'npc'
SLOTS = ('angry trouble bed1 walk1 walk2 walk3 walk4 pet2 f_angry '
         'f_wow stand f_worry f_sad cry sitc worry f_happy').split()
SAME = {'r31_pet2.webp'} | {f'r{i:02}_walk1.webp' for i in (1, 12, 13, 24, 28, 33, 37, 44, 45, 56, 58, 65, 69)}   # 遊戲用 NPC_SAME 指到別張（js/visual-assets.js）


def audit():
    groups = defaultdict(list)
    expected = {f'r{i:02}_{slot}.webp' for i in range(1, 76) for slot in SLOTS} - SAME
    missing = expected - {p.name for p in ROOT.glob('*.webp')}
    if missing:
        raise FileNotFoundError(sorted(missing))
    for name in sorted(expected):
        path = ROOT / name
        with Image.open(path) as image:
            image.load()
            if image.format != 'WEBP' or not image.getbbox():
                raise ValueError(name)
        groups[sha256(path.read_bytes()).digest()].append(path)
    same = [paths for paths in groups.values() if len(paths)>1]
    print('decoded',len(expected),'groups',len(same),'additional bytes',
          sum(p.stat().st_size for paths in same for p in paths[1:]))
    print(Counter(tuple(p.stem.split('_',1)[1] for p in paths) for paths in same))


if __name__ == '__main__':
    audit()
