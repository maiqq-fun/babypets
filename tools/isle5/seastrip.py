# 縮小時島下面延伸的海（12/18 島主：要有水光，不要一片平的）：取每張土地最下面 180 列海，上下鏡射接成一段可以一直往下重複的海
# 輸出 assets/isle5/sea_<A|B|C>_<時段>.webp（887×360），程式用 background repeat-y
import numpy as np
from PIL import Image
D='assets/isle5/';H=180
# 晚上土地圖有 CSS filter brightness(1.3) saturate(1.05)（isle5.js .p-night .i5l），延伸的圖直接做亮，不用即時濾鏡（省記憶體）
def night(a):
    a=a.astype(float)/255;M=np.array([[.2126+.7874*1.05,.7152-.7152*1.05,.0722-.0722*1.05],[.2126-.2126*1.05,.7152+.2848*1.05,.0722-.0722*1.05],[.2126-.2126*1.05,.7152-.7152*1.05,.0722+.9278*1.05]])
    a=np.clip(a*1.3,0,1)@M.T
    return (np.clip(a,0,1)*255+.5).astype(np.uint8)
for t in 'ABC':
    for p in ['day','dawn','sunset','night']:
        a=np.asarray(Image.open(D+'%s_%s.webp'%(t,p)).convert('RGB'))
        band=a[-H:];s=np.concatenate([band[::-1],band],0)
        if p=='night':s=night(s)
        Image.fromarray(s).save(D+'sea_%s_%s.webp'%(t,p),quality=82)
print('ok')
