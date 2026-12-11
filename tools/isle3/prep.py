# 新小島：做遊戲用的圖（先跑 align.py）
# base_<天色>.webp＝熄燈版整張；h<k>_<天色>.webp＝第 k 棟亮燈；m<k>_<天色>.webp＝第 k 棟豪宅（透明底，只剪那棟）
# 位置寫在 assets/isle3/houses.json：[{b:[x0,y0,x1,y1] 一般房子框, m:[…] 豪宅圖貼的位置, h:[…] 亮燈圖貼的位置}]（941×1672 座標）
import numpy as np, os, json
from PIL import Image
from scipy import ndimage as nd
D = os.path.dirname(os.path.abspath(__file__)); A = D + '/al/'; OUT = D + '/../../assets/isle3/'; os.makedirs(OUT, exist_ok=True)
H, W = 1672, 941
# 一般房子框、豪宅框（照 n_day／mh_day 量的，由上到下）
HB = [(515,465,620,552),(315,505,430,605),(180,545,280,665),(708,525,808,620),(568,570,678,665),(422,630,533,730),
      (110,725,207,810),(238,700,350,800),(487,745,578,840),(612,720,725,810),(760,685,858,800),(172,805,280,895),
      (298,815,392,905),(558,815,650,895),(708,815,810,915),(82,885,188,990),(762,900,870,995)]
MB = [(505,435,640,555),(305,480,440,605),(165,525,292,665),(698,505,825,625),(565,555,682,670),(420,618,540,735),
      (90,680,215,810),(235,685,352,805),(472,730,588,840),(612,685,738,812),(762,650,880,800),(160,775,278,895),
      (290,795,398,910),(553,808,668,905),(705,795,815,915),(72,850,192,995),(750,880,875,1000)]
PER = ['day', 'dawn', 'sunset', 'night']
L = lambda k: np.array(Image.open(A + k + '.png').convert('RGB'), float)
yy, xx = np.mgrid[0:H, 0:W]
# 每個像素歸最近的房子（框中心距離，框內優先）→ 互相重疊的地方不會剪到隔壁
def owner(boxes):
  best = np.full((H, W), 1e9); own = np.full((H, W), -1)
  for k, (x0, y0, x1, y1) in enumerate(boxes):
    cx, cy = (x0+x1)/2, (y0+y1)/2
    d = np.hypot((xx-cx)/(x1-x0), (yy-cy)/(y1-y0))
    inb = (xx >= x0) & (xx <= x1) & (yy >= y0) & (yy <= y1)
    d = np.where(inb, d, d + 10)
    m = d < best; best[m] = d[m]; own[m] = k
  return own
def feather(m, r=3):
  return np.clip(nd.gaussian_filter(m.astype(float), r) * 1.6 - .3, 0, 1)
def boxmask(b, pad=0):
  x0, y0, x1, y1 = b
  return (xx >= x0-pad) & (xx <= x1+pad) & (yy >= y0-pad) & (yy <= y1+pad)
dm = nd.gaussian_filter(np.abs(L('mh_day') - L('n_day')).sum(-1), 2) > 70
dl = nd.gaussian_filter(np.abs(L('n_night') - L('off_night')).sum(-1), 2) > 40
ownM = owner(MB); ownH = owner(HB)
alM, alH = [], []
for k in range(17):
  # 豪宅：框內「跟一般版不一樣」的地方＋一般房子本體（要整個蓋住），補洞、外擴、羽化
  m = (dm & boxmask(MB[k])) | boxmask(HB[k], -4)
  m = nd.binary_closing(m, iterations=6); m = nd.binary_fill_holes(m); m = nd.binary_opening(m, iterations=2)
  lab, n = nd.label(m); cx, cy = (HB[k][0]+HB[k][2])//2, (HB[k][1]+HB[k][3])//2
  m = lab == lab[cy, cx]
  m = nd.binary_dilation(m, iterations=3) & boxmask(MB[k], 3) & (ownM == k)
  alM.append(feather(m, 2))
  # 亮燈：一般房子框（窗戶光暈多留一點）
  h = (boxmask(HB[k], 2) | (dl & boxmask(HB[k], 14))) & (ownH == k)
  h = nd.binary_closing(h, iterations=4)
  alH.append(feather(h, 3))
meta = []
def crop(img, al, k, name):
  ys, xs = np.where(al > .01); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max()+1, ys.max()+1
  rgba = np.dstack([img[y0:y1, x0:x1], al[y0:y1, x0:x1]*255]).clip(0, 255).astype(np.uint8)
  Image.fromarray(rgba, 'RGBA').save(OUT + name + '.webp', quality=92, method=6)
  return [int(x0), int(y0), int(x1), int(y1)]
for p in PER:
  off = L('off_' + p); Image.fromarray(off.astype(np.uint8)).save(OUT + 'base_' + p + '.webp', quality=90, method=6)
  n = L('n_' + p); mh = L('mh_' + p)
  for k in range(17):
    rh = crop(n, alH[k], k, 'h%d_%s' % (k, p)); rm = crop(mh, alM[k], k, 'm%d_%s' % (k, p))
    if p == 'day': meta.append(dict(b=list(HB[k]), h=rh, m=rm))
json.dump(meta, open(OUT + 'houses.json', 'w'))
# 檢查圖：全部亮燈＋偶數棟豪宅
for p in PER:
  im = Image.open(OUT + 'base_' + p + '.webp').convert('RGBA')
  for k in range(17):
    nm = ('m%d_' if k % 2 == 0 else 'h%d_') % k + p; r = meta[k]['m' if k % 2 == 0 else 'h']
    im.alpha_composite(Image.open(OUT + nm + '.webp'), (r[0], r[1]))
  im.convert('RGB').save(A + 'chk_' + p + '.png')
print('ok', [m['m'] for m in meta][:3])
