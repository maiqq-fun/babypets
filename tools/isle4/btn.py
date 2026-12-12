# 按鈕底圖（洋紅底 2 顆：左＝去外島 船、右＝回主島 房子）→ assets/isle4/btn_out.webp、btn_home.webp
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a = np.array(Image.open('src/btn.png').convert('RGB'), float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
mg = np.clip((np.minimum(r, b) - g - 40) / 120, 0, 1)   # 洋紅程度
al = 1 - mg; al = nd.gaussian_filter(al, .6)
rgb = a.copy()
# 邊緣去洋紅：半透明處把 r、b 拉回跟 g 差不多
k = (al < .98)[..., None]; rgb = np.where(k, np.stack([np.minimum(r, g + 40), g, np.minimum(b, g + 40)], -1), rgb)
lab, n = nd.label(al > .5); objs = sorted([s for s in nd.find_objects(lab)], key=lambda s: s[1].start)
for s, nm in zip(objs, ['btn_out', 'btn_home']):
  y0, y1, x0, x1 = s[0].start-3, s[0].stop+3, s[1].start-3, s[1].stop+3
  im = Image.fromarray(np.dstack([rgb[y0:y1, x0:x1], al[y0:y1, x0:x1]*255]).clip(0, 255).astype(np.uint8), 'RGBA')
  im = im.resize((480, round(480 * (y1-y0) / (x1-x0))), Image.LANCZOS); im.save('../../assets/isle4/' + nm + '.webp', quality=90); print(nm, im.size)
