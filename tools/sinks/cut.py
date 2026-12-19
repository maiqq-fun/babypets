# 島主的 15 座洗手台（3 欄 × 5 列，彩色光暈背景）→ assets/mh/sk_10～sk_24.webp：python3 tools/sinks/cut.py
# rembg 去背 → 補回被挖掉的鏡面（框裡的洞填滿）→ 只留格子中間那座（旁邊格子跑進來的切掉）
import numpy as np
from PIL import Image
from rembg import remove, new_session
from scipy import ndimage
S=new_session('isnet-general-use');im=Image.open('tools/sinks/src_sheet.png').convert('RGB');W,H=im.size;out={};P=60
for r in range(5):
  for c in range(3):
    n=10+r*3+c;x0,y0=max(0,c*W//3-P),max(0,r*H//5-P);x1,y1=min(W,(c+1)*W//3+P),min(H,(r+1)*H//5+P)
    cell=im.crop((x0,y0,x1,y1));al=np.array(remove(cell,session=S))[...,3].astype(float)
    m=ndimage.binary_closing(al>40,iterations=4);lab,k=ndimage.label(ndimage.binary_dilation(m,iterations=5))
    cx,cy=(c*W//3+W//6)-x0,(r*H//5+H//10)-y0;best=max(range(1,k+1),key=lambda i:((lab==i)&m).sum()/(1+0.002*min(np.hypot(*(np.array(ndimage.center_of_mass(lab==i))-[cy,cx])),400)**2))
    body=m&(lab==best);holes,hk=ndimage.label(ndimage.binary_fill_holes(body)&~body);px=np.array(cell).astype(float);keep=body.copy()
    for i in range(1,hk+1):
      h=holes==i;r_,g_,b_=px[h].mean(0);mir=(r_+g_+b_)/3>165 and b_>r_+12 and abs(int(g_)-int(b_))<45
      if mir or h.sum()<500:keep|=h
    al[~keep]=0;al[keep&(al<250)&ndimage.binary_erosion(keep,iterations=3)]=255
    a=np.dstack([np.array(cell),al.astype(np.uint8)]);ys,xs=np.where(al>20);t=Image.fromarray(a,'RGBA').crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1))
    t.save(f'assets/mh/sk_{n}.webp',quality=90);out[f'sk_{n}']=round(t.width/t.height,4);print(n,t.size)
print(out)
