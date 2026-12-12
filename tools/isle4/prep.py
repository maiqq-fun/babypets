# 外島：做遊戲用的圖（先跑 align.py）→ assets/isle4/
# base_<天色>＝空島；h<k>_<天色>＝第 k 間房子（從有房子那張剪下來，透明底）；houses.json＝[{b:房子框, h:圖貼的位置}]
# 圖縮成寬 941（跟主島一樣），上面補 TOP px 天空（低頻漸層往上延伸＋鏡射的細節，不會有一條接縫），變成 941×1672
import numpy as np, os, json
from PIL import Image
from scipy import ndimage as nd
D = os.path.dirname(os.path.abspath(__file__)); A = D + '/al/'; OUT = D + '/../../assets/isle4/'; os.makedirs(OUT, exist_ok=True)
H0, W0 = 1586, 992; W = 941; s = W / W0; H1 = round(H0 * s); TOP = 1672 - H1
HB = [(228,450,368,605),(600,430,760,575),(755,530,890,690),(95,630,270,775),(315,605,470,760),(535,650,710,800),(745,740,915,905),(85,885,265,1035),(272,940,490,1135),(635,915,820,1130)]
PER = ['day', 'dawn', 'sunset', 'night']
L = lambda k: np.array(Image.open(A + k + '.png').convert('RGB'), float)
yy, xx = np.mgrid[0:H0, 0:W0]
def owner(boxes):
  best = np.full((H0, W0), 1e9); own = np.full((H0, W0), -1)
  for k, (x0, y0, x1, y1) in enumerate(boxes):
    d = np.hypot((xx-(x0+x1)/2)/(x1-x0), (yy-(y0+y1)/2)/(y1-y0)); inb = (xx >= x0) & (xx <= x1) & (yy >= y0) & (yy <= y1)
    d = np.where(inb, d, d + 10); m = d < best; best[m] = d[m]; own[m] = k
  return own
def boxmask(b, p=0): x0, y0, x1, y1 = b; return (xx >= x0-p) & (xx <= x1+p) & (yy >= y0-p) & (yy <= y1+p)
dd = nd.gaussian_filter(np.abs(L('f_day') - L('e_day')).sum(-1), 2) > 40
own = owner(HB); AL = []
for k, b in enumerate(HB):
  m = (dd & boxmask(b, 10)) | (boxmask(b, -12) & (yy > (b[1]+b[3])//2))
  m = nd.binary_closing(m, iterations=5); m = nd.binary_fill_holes(m); m = nd.binary_opening(m, iterations=2)
  lab, n = nd.label(m); m = lab == lab[(b[1]+b[3])//2, (b[0]+b[2])//2]
  m = nd.binary_dilation(m, iterations=3) & boxmask(b, 12) & (own == k)
  AL.append(np.clip(nd.gaussian_filter(m.astype(float), 2.5) * 1.6 - .3, 0, 1))
def sky(img):   # img 縮好的 H1×W×3 → 上面補 TOP 列
  top = img[:300]; t4 = nd.gaussian_filter(top, (4, 4, 0)); cl = nd.binary_dilation(np.abs(t4 - np.median(t4, 1, keepdims=True)).sum(-1) > 30, iterations=10)
  fill = np.where(cl[..., None], np.median(top, 1, keepdims=True), top)   # 雲換成那一列的天空色再模糊，漸層才不會被雲拉歪
  lo = nd.gaussian_filter(fill, (30, 60, 0)); n = 90
  g = (lo[0] - lo[n]) / n   # 每往上一列的變化
  r = np.arange(TOP, 0, -1)[:, None, None]   # 距離原圖頂端幾列
  ext = lo[0][None] + g[None] * 70 * (1 - np.exp(-r / 70))   # 漸層繼續、慢慢變平
  # 細節（星星、雜點）：鏡射上面那段，但雲的地方不要（只留小亮點）
  mir = img[1:TOP+1][::-1]; mlo = nd.gaussian_filter(mir, (4, 4, 0)); hp = mir - nd.gaussian_filter(mir, (6, 6, 0))
  rowm = np.median(mlo, 1, keepdims=True); cloud = nd.binary_dilation(np.abs(mlo - rowm).sum(-1) > 30, iterations=8)
  hp = np.where(cloud[..., None], 0, hp); fade = np.clip(np.arange(TOP)[::-1] / 25, 0, 1)[:, None, None]   # 接縫附近淡入
  out = np.clip(ext + hp, 0, 255); w = np.clip(1 - np.arange(TOP)[::-1] / 40, 0, 1)[:, None, None]
  out = out * (1 - w) + mir * w   # 最下面 40 列慢慢換成鏡射的原圖＝接縫看不出來
  return np.concatenate([out, img], 0)
def rs(a, ch=3): return np.array(Image.fromarray(a.clip(0, 255).astype(np.uint8)).resize((W, H1), Image.LANCZOS), float)
meta = []
for p in PER:
  e = sky(rs(L('e_' + p))); Image.fromarray(e.astype(np.uint8)).save(OUT + 'base_' + p + '.webp', quality=90, method=6)
  f = L('f_' + p)
  for k in range(len(HB)):
    a = AL[k]; ys, xs = np.where(a > .01); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max()+1, ys.max()+1
    rgba = np.dstack([f[y0:y1, x0:x1], a[y0:y1, x0:x1]*255]).clip(0, 255).astype(np.uint8)
    X0, Y0 = round(x0*s), round(y0*s)+TOP; w, h = max(1, round((x1-x0)*s)), max(1, round((y1-y0)*s))
    Image.fromarray(rgba, 'RGBA').resize((w, h), Image.LANCZOS).save(OUT + 'h%d_%s.webp' % (k, p), quality=92, method=6)
    if p == 'day': meta.append(dict(b=[round(HB[k][0]*s), round(HB[k][1]*s)+TOP, round(HB[k][2]*s), round(HB[k][3]*s)+TOP], h=[X0, Y0, X0+w, Y0+h]))
json.dump(meta, open(OUT + 'houses.json', 'w'))
for p in PER:   # 檢查圖：全部房子貼上去
  im = Image.open(OUT + 'base_' + p + '.webp').convert('RGBA')
  for k, m in enumerate(meta): im.alpha_composite(Image.open(OUT + 'h%d_%s.webp' % (k, p)), (m['h'][0], m['h'][1]))
  im.convert('RGB').save(A + 'chk_' + p + '.png')
print(TOP, json.dumps(meta))
