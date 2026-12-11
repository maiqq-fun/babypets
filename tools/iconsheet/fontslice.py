import sys, collections, os
from fontTools.ttLib import TTFont
from fontTools import subset
src_dir, out_dir, game_files = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out_dir, exist_ok=True)
cnt = collections.Counter()
for f in game_files:
    cnt.update(open(f, encoding='utf8').read())
cmap = set(TTFont(f'{src_dir}/GenSenRounded2TW-M.otf').getBestCmap())
def ok(c):
    return (0x20 <= c <= 0x7E or 0xA0 <= c <= 0x24F or 0x2000 <= c <= 0x206F or 0x2190 <= c <= 0x22FF or 0x2460 <= c <= 0x27BF and c < 0x2600 or
            0x3000 <= c <= 0x30FF or 0x3100 <= c <= 0x312F or 0x31A0 <= c <= 0x31BF or 0x4E00 <= c <= 0x9FFF or 0xFF00 <= c <= 0xFFEF or 0x2E80 <= c <= 0x2FDF)
base = [c for c in range(0x20, 0x7F)] + [c for c in range(0x3000, 0x3040)] + [c for c in range(0xFF00, 0xFF66)] + [c for c in range(0x2000, 0x2070)]
base = [c for c in base if c in cmap]
game = [ord(ch) for ch, _ in cnt.most_common() if ord(ch) in cmap and ok(ord(ch)) and ord(ch) not in set(base)]
rest = sorted(c for c in cmap if ok(c) and c not in set(base) and c not in set(game))
slices = [base]
for i in range(0, len(game), 300): slices.append(game[i:i+300])
for i in range(0, len(rest), 400): slices.append(rest[i:i+400])
def rng(cs):
    cs = sorted(cs); out = []; s = p = cs[0]
    for c in cs[1:]:
        if c == p + 1: p = c; continue
        out.append((s, p)); s = p = c
    out.append((s, p))
    return ','.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in out)
css = []
for w, nm, wt in [('M', 'm', 500), ('B', 'b', 700)]:
    font_path = f'{src_dir}/GenSenRounded2TW-{w}.otf'
    for i, cs in enumerate(slices):
        fn = f'{nm}{i:03d}.woff2'
        opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['kern', 'palt', 'halt', 'liga']; opt.hinting = False; opt.desubroutinize = True; opt.name_IDs = [0,1,2,3,4,5,6]; opt.notdef_outline = False
        f = subset.load_font(font_path, opt); s = subset.Subsetter(opt); s.populate(unicodes=cs); s.subset(f); subset.save_font(f, f'{out_dir}/{fn}', opt)
        css.append(f"@font-face{{font-family:'MH Round';font-style:normal;font-weight:{wt};font-display:swap;src:url(assets/fonts/{fn}) format('woff2');unicode-range:{rng(cs)}}}")
open(f'{out_dir}/mhround.css', 'w').write('\n'.join(css) + '\n')
print('slices', len(slices), 'game chars', len(game), 'rest', len(rest))
