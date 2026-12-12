# 外島（12/12 島主 GPT 8 張：f_＝10 間房子、e_＝空島，各 4 種天色）對齊到 e_day
# 用法：python3 tools/isle4/align.py → tools/isle4/al/（不進 git）
# 方法同 tools/isle3/align.py：每 70px 一塊邊緣圖找位移，內插＋平滑成位移場再重取樣
import numpy as np, os
from PIL import Image, ImageFilter
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy.interpolate import griddata
D = os.path.dirname(os.path.abspath(__file__)); S = D + '/src/'; O = D + '/al/'; os.makedirs(O, exist_ok=True)
H, W = 1586, 992
def E(im): return np.array(im.convert('L').filter(ImageFilter.FIND_EDGES).filter(ImageFilter.GaussianBlur(2)), float)
def meas(Ea, Eb, pts, R, bw=120, bh=100, step=1):
  out = []
  for (x, y) in pts:
    a = Ea[y:y+bh, x:x+bw]
    if a.shape != (bh, bw) or a.std() < 3: continue
    best = None
    for dx in range(-R, R+1, step):
      for dy in range(-R, R+1, step):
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
def dense(A, B, R=45, pts=None):
  # 先找整體位移（粗），再細找
  m0 = meas(E(A), E(B), [(x, y) for y in (500, 900, 1200) for x in (100, 430, 760)], R, step=3)
  gx, gy = int(np.median(m0[:, 2])), int(np.median(m0[:, 3]))
  Bs = warp(B, np.full((H, W), gx, float), np.full((H, W), gy, float))
  m = meas(E(A), E(Bs), pts or [(x, y) for y in range(330, 1460, 70) for x in range(20, 880, 70)], 14)
  P = m[:, :2]
  def f(v):
    g = griddata(P, v, (xx, yy), method='linear'); n = griddata(P, v, (xx, yy), method='nearest')
    return gaussian_filter(np.where(np.isnan(g), n, g), 30)
  return warp(B, f(m[:, 2]) + gx, f(m[:, 3]) + gy), len(m), (gx, gy)
def check(A, B):
  r = meas(E(A), E(B), [(x, y) for y in (420, 700, 900, 1050, 1250) for x in (100, 430, 760)], 8)
  return int(np.abs(r[:, 2:]).max()) if len(r) else -1
L = lambda k: Image.open(S + k + '.webp').convert('RGB')
ED = L('e_day'); ED.save(O + 'e_day.png')
for k in ['e_dawn', 'e_sunset', 'e_night']:
  o, n, g = dense(ED, L(k)); o.save(O + k + '.png'); print(k, n, g, 'max err', check(ED, o))
# 有房子的白天：只用房子以外的地方量（島邊、海、碼頭、步道）
NH = [(x, y) for y in range(330, 1460, 70) for x in range(20, 880, 70) if not (y < 1150 and 60 < x < 900 and (y-330) % 140 == 70)]
FD, n, g = dense(ED, L('f_day')); FD.save(O + 'f_day.png'); print('f_day', n, g, 'max err', check(ED, FD))
for k in ['f_dawn', 'f_sunset', 'f_night']:
  o, n, g = dense(FD, L(k)); o.save(O + k + '.png'); print(k, n, g, 'max err', check(FD, o))
