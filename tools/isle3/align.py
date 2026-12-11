# 新小島（v6）：把 12 張 GPT 圖對齊到「一般住宅・白天」母圖（n_day）
# 用法：python3 tools/isle3/align.py  → 輸出到 tools/isle3/al/（不進 git）
# 方法：在整張圖上每 70px 取一塊邊緣圖，找最像的位移，內插＋平滑成位移場，再重取樣。
#   一般／熄燈版：直接對 n_day（房子形狀一樣）
#   豪宅白天：只用房子以外的地方量（房子不一樣），用多項式位移
#   豪宅其他天色：對已對齊的豪宅白天
import numpy as np, os, sys
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy.interpolate import griddata
D = os.path.dirname(os.path.abspath(__file__)); S = D + '/src/'; O = D + '/al/'; os.makedirs(O, exist_ok=True)
H, W = 1672, 941
def E(im): return np.array(im.convert('L').filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(2)), float)
def meas(Ea, Eb, pts, R, bw=120, bh=100):
  out = []
  for (x, y) in pts:
    a = Ea[y:y+bh, x:x+bw]
    if a.shape != (bh, bw) or a.std() < 3: continue
    best = None
    for dx in range(-R, R+1):
      for dy in range(-R, R+1):
        b = Eb[y+dy:y+dy+bh, x+dx:x+dx+bw]
        if b.shape != a.shape: continue
        c = np.corrcoef(a.ravel(), b.ravel())[0, 1]
        if best is None or c > best[0]: best = (c, dx, dy)
    if best and best[0] > .55: out.append((x+bw/2, y+bh/2, best[1], best[2]))
  return np.array(out)
yy, xx = np.mgrid[0:H, 0:W].astype(float)
def warp(B, DX, DY):
  b = np.array(B, float)
  return Image.fromarray(np.stack([map_coordinates(b[..., k], [yy+DY, xx+DX], order=1, mode='nearest') for k in range(3)], -1).clip(0, 255).astype(np.uint8))
def dense(A, B, R=30):
  m = meas(E(A), E(B), [(x, y) for y in range(330, 1500, 70) for x in range(20, 820, 70)], R)
  P = m[:, :2]
  def f(v):
    g = griddata(P, v, (xx, yy), method='linear'); n = griddata(P, v, (xx, yy), method='nearest')
    return gaussian_filter(np.where(np.isnan(g), n, g), 25)
  return warp(B, f(m[:, 2]), f(m[:, 3])), len(m)
def poly(A, B, R=30):
  pts = [(x, y) for y in (360, 1020, 1120, 1220, 1320, 1420) for x in (60, 250, 440, 630, 780)] + [(600, 380), (780, 420), (40, 750), (800, 780), (40, 950)]
  m = meas(E(A), E(B), pts, R, 160, 120)
  X = np.array([[1, r[0], r[1], r[1]**2, r[0]*r[1]] for r in m])
  cx = np.linalg.lstsq(X, m[:, 2], rcond=None)[0]; cy = np.linalg.lstsq(X, m[:, 3], rcond=None)[0]
  F = lambda c: c[0] + c[1]*xx + c[2]*yy + c[3]*yy**2 + c[4]*xx*yy
  return warp(B, F(cx), F(cy)), len(m)
def check(A, B):
  r = meas(E(A), E(B), [(x, y) for y in (420, 700, 900, 1050, 1250, 1400) for x in (100, 400, 700)], 8)
  return int(np.abs(r[:, 2:]).max()) if len(r) else -1
L = lambda k: Image.open(S + k + '.webp').convert('RGB')
ND = L('n_day'); ND.save(O + 'n_day.png')
for k in ['n_dawn', 'n_sunset', 'n_night', 'off_day', 'off_dawn', 'off_sunset', 'off_night']:
  o, n = dense(ND, L(k)); o.save(O + k + '.png'); print(k, n, 'max err', check(ND, o))
MD, n = poly(ND, L('mh_day')); MD.save(O + 'mh_day.png'); print('mh_day', n, 'max err(non-house)', check(ND, MD))
for k in ['mh_dawn', 'mh_sunset', 'mh_night']:
  o, n = dense(MD, L(k), 40); o.save(O + k + '.png'); print(k, n, 'max err', check(MD, o))
