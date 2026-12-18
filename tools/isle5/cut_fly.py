# 切天上飛的（fly.png 3 排×4）：透明底有很多彩色雜點 → alpha>200 開運算、只留大塊，照格子歸位
from restore_sources import ensure_sources
ensure_sources()
# 輸出 assets/isle5/fx_gull.webp、fx_blue.webp（4 格橫條，每格同大小、置中）、fx_plane.webp（2 格）、fx_kite.webp（2 格）
import numpy as np,sys
from PIL import Image
from scipy import ndimage as nd
im=Image.open('tools/isle5/src/fly.png').convert('RGBA');a=np.array(im).astype(np.float32)
m=nd.binary_opening(a[...,3]>200,iterations=2)
lab,n=nd.label(nd.binary_dilation(m,iterations=3))
H,W=m.shape;cells={}
for i,s in enumerate(nd.find_objects(lab),1):
    area=(lab[s]==i).sum()
    if area<1500:continue
    cy=(s[0].start+s[0].stop)/2;cx=(s[1].start+s[1].stop)/2
    r=min(2,int(cy/(H/3)));c=min(3,int(cx/(W/4)))
    cells.setdefault((r,c),[]).append(i)
def piece(r,c):
    ids=cells[(r,c)];k=np.isin(lab,ids)
    k=nd.binary_dilation(k&(a[...,3]>30),iterations=1)&(a[...,3]>30)
    ys,xs=np.where(k);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    b=a[y0:y1,x0:x1].copy();b[...,3]*=k[y0:y1,x0:x1]
    al=b[...,3];al[al<40]=0
    return Image.fromarray(b.astype(np.uint8))
def strip(name,cl,sc,left=0,off=None):
    P=[piece(*rc) for rc in cl];off=off or [0]*len(P)
    cw=max(p.size[0]+o for p,o in zip(P,off));ch=max(p.size[1] for p in P)
    out=Image.new('RGBA',(cw*len(P),ch))
    for i,p in enumerate(P):out.paste(p,(i*cw+off[i]+(0 if left else (cw-p.size[0])//2),(ch-p.size[1])//2))
    out=out.resize((int(out.size[0]*sc),int(out.size[1]*sc)),Image.LANCZOS)
    out.save(f'assets/isle5/{name}.webp',quality=88);print(name,out.size,[p.size for p in P])
strip('fx_gull',[(0,i) for i in range(4)],.6)
strip('fx_blue',[(1,i) for i in range(4)],.5)
#strip('fx_plane',[(2,0),(2,1)],.7,1,[36,0])  # 第 2 格布條比較長、飛機比較右邊：第 1 格往右 36 對齊機身
strip('fx_kite',[(2,2),(2,3)],.7)
