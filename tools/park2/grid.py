# 新公園：從高清底圖算「狗能跑的草地」和「魚能游的水」→ tools/park2/grid.json（貼進 js/park2.js 的 GRASS／WATER）
# 草地：16px 一格（1160×1355 座標），平的草地才算（避開樹叢、石頭、步道、水）；水：10px 一格
import json, numpy as np
from PIL import Image
from scipy import ndimage
im=Image.open('PARK_ASSETS/map/park-day-hd.png').convert('RGB').resize((1160,1355),Image.LANCZOS)
a=np.asarray(im,dtype=float);r,g,b=a[...,0],a[...,1],a[...,2];L=a.mean(2)
mu=ndimage.uniform_filter(L,7);sd=np.sqrt(np.maximum(ndimage.uniform_filter(L*L,7)-mu*mu,0))
grass=(g>130)&(g>r+30)&(g>b+50)&(sd<14);grass=ndimage.binary_opening(grass,iterations=3);grass=ndimage.binary_erosion(grass,iterations=10)
water=ndimage.binary_closing(ndimage.binary_opening((b>170)&(g>170)&(r<150)&(b>r+60),iterations=2),iterations=6);water=ndimage.binary_erosion(water,iterations=12)
G=16;rows=[]
for y in range(0,1355,G):
    bits=''.join('1' if grass[min(y+G//2,1354),min(x+G//2,1159)] else '0' for x in range(0,1160,G))
    rows.append(format(int(bits,2),'x').rjust((len(bits)+3)//4,'0') if '1' in bits else '0')
wp=[[x,y] for y in range(0,1355,10) for x in range(0,1160,10) if water[y,x]]
json.dump({'G':G,'cols':(1160+G-1)//G,'grass':rows,'water':wp},open('tools/park2/grid.json','w'),separators=(',',':'))
print('grass cells',sum(bin(int(r,16)).count('1') for r in rows),'water pts',len(wp))
