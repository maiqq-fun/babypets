# 新小島：找出 17 棟房子的範圍（看「豪宅版 vs 一般版」和「亮燈 vs 熄燈」哪裡不一樣）
# 用法：python3 tools/isle3/masks.py → tools/isle3/al/mask_dbg.png、tools/isle3/al/houses.json
import numpy as np, os, json
from PIL import Image
from scipy import ndimage as nd
D = os.path.dirname(os.path.abspath(__file__)); O = D + '/al/'
L = lambda k: np.array(Image.open(O + k + '.png').convert('RGB'), float)
def df(a, b):
  return nd.gaussian_filter(np.abs(L(a) - L(b)).sum(-1), 3)
m1 = df('mh_day', 'n_day') > 60
m2 = df('n_night', 'off_night') > 45
m = nd.binary_opening(m1 | m2, iterations=2)
m = nd.binary_closing(m, iterations=12)
lab, n = nd.label(m)
sz = nd.sum(m, lab, range(1, n + 1))
keep = [i + 1 for i in np.argsort(-sz) if sz[i] > 1500]
print('components', n, 'big', len(keep), sorted([int(sz[k - 1]) for k in keep], reverse=True)[:25])
dbg = (L('n_day') * .5).astype(np.uint8)
out = []
for j, k in enumerate(keep):
  ys, xs = np.where(lab == k)
  out.append(dict(i=j, x0=int(xs.min()), y0=int(ys.min()), x1=int(xs.max()), y1=int(ys.max()), a=int(sz[k - 1])))
  c = np.array([(j * 97) % 255, (j * 57 + 80) % 255, (j * 151 + 40) % 255])
  dbg[lab == k] = (dbg[lab == k] * .3 + c * .7).astype(np.uint8)
Image.fromarray(dbg).save(O + 'mask_dbg.png')
np.save(O + 'lab.npy', lab)
json.dump(out, open(O + 'houses_raw.json', 'w'))
for r in sorted(out, key=lambda r: (r['y0'], r['x0'])): print(r)
