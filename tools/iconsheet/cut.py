# 圖示素材表切圖；輸出資料夾請給 assets/icon（檔名不用加 icon_）
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd

def key(path):
    im = np.asarray(Image.open(path).convert('RGB')).astype(np.float32)
    h, w, _ = im.shape
    cs = np.concatenate([im[:8, :8].reshape(-1, 3), im[:8, -8:].reshape(-1, 3), im[-8:, :8].reshape(-1, 3), im[-8:, -8:].reshape(-1, 3)])
    bg = np.median(cs, 0)
    d = np.sqrt(((im - bg) ** 2).sum(-1))
    a = np.clip((d - 45) / (115 - 45), 0, 1)
    # unmix the background colour out of edge pixels
    aa = np.maximum(a, 1e-3)[..., None]
    rgb = np.clip((im - (1 - aa) * bg) / aa, 0, 255)
    return rgb, a

def cut(path, rows, out_names, outdir, dil=12):
    rgb, a = key(path)
    m = a > 0.5
    lab, n = nd.label(m)
    sizes = nd.sum(m, lab, range(1, n + 1))
    keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > 40])
    # rows: split by horizontal projection gaps
    proj = keep.sum(1) > 0
    bands = []
    y = 0
    H = len(proj)
    while y < H:
        if proj[y]:
            y0 = y
            while y < H and proj[y]:
                y += 1
            bands.append([y0, y])
        y += 1
    # merge thin bands (detached bits like sparkles) into nearest big band
    big = [list(b) for b in bands]
    while True:
        sm = [i for i, b in enumerate(big) if b[1] - b[0] < 40]
        if not sm or len(big) == 1:
            break
        i = sm[0]
        gl = big[i][0] - big[i-1][1] if i > 0 else 1e9
        gr = big[i+1][0] - big[i][1] if i + 1 < len(big) else 1e9
        j = i - 1 if gl <= gr else i + 1
        big[j] = [min(big[j][0], big[i][0]), max(big[j][1], big[i][1])]
        del big[i]
    if len(big) != len(rows):
        print(path, 'rows found', [(b[0], b[1]) for b in big], 'want', rows); sys.exit(1)
    boxes = []
    for (y0, y1), cnt in zip(big, rows):
        sub = keep[y0:y1]
        for r in range(dil, 200, 2):
            lb, k = nd.label(nd.binary_dilation(sub, iterations=r) if r else sub)
            objs = nd.find_objects(lb)
            objs = [o for o in objs if (o[1].stop - o[1].start) > 30]
            if len(objs) <= cnt:
                break
        if len(objs) != cnt:
            print(path, 'row', y0, 'found', len(objs), 'want', cnt); sys.exit(1)
        objs.sort(key=lambda o: o[1].start)
        for o in objs:
            ys, xs = o
            # tighten to actual (undilated) pixels inside region
            reg = np.zeros_like(sub); reg[ys, xs] = sub[ys, xs]
            yy, xx = np.nonzero(reg)
            boxes.append((y0 + yy.min(), y0 + yy.max() + 1, xx.min(), xx.max() + 1))
    assert len(boxes) == len(out_names), (len(boxes), len(out_names))
    for (y0, y1, x0, x1), nm in zip(boxes, out_names):
        if nm == '-':
            continue
        p = 3
        y0, x0 = max(0, y0 - p), max(0, x0 - p)
        y1, x1 = min(rgb.shape[0], y1 + p), min(rgb.shape[1], x1 + p)
        # only keep pixels belonging to this icon's dilated region (drop neighbours' bits)
        A = a[y0:y1, x0:x1].copy()
        C = rgb[y0:y1, x0:x1]
        img = Image.fromarray(np.dstack([C, A * 255]).astype(np.uint8), 'RGBA')
        bb = img.getbbox(); img = img.crop(bb)
        s = 160 / max(img.size)
        if s < 1:
            img = img.resize((max(1, round(img.width * s)), max(1, round(img.height * s))), Image.LANCZOS)
        img.save(f'{outdir}/{nm}.webp', quality=92, method=6)
        print(nm, img.size)

if __name__ == '__main__':
    import json
    cut(sys.argv[1], json.loads(sys.argv[2]), sys.argv[3].split(), sys.argv[4], int(sys.argv[5]) if len(sys.argv) > 5 else 12)
