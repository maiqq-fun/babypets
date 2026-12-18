# 12/17 島主給的公園零件表 pk_deco_b（6 欄×7 排＝42 塊）→ assets/isle5/k_00..41；整組公園 pk_gate → k_set
from restore_sources import ensure_sources
ensure_sources()
import numpy as np,json;from PIL import Image;from scipy import ndimage as nd
a=np.array(Image.open('src/pk_deco_b.png').convert('RGBA'));H,W=a.shape[:2];AR={}
m=a[:,:,3]>60
for r in range(7):
    for c in range(6):
        y0,y1,x0,x1=r*H//7,(r+1)*H//7,c*W//6,(c+1)*W//6;sm=m[y0:y1,x0:x1]
        lab,n=nd.label(sm)
        if not n:continue
        sz=nd.sum(sm,lab,range(1,n+1));keep=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>=max(sz.max()*.05,60)])
        ys,xs=np.where(keep);cell=a[y0:y1,x0:x1].copy();cell[:,:,3]=np.where(keep,cell[:,:,3],0)
        cell=cell[ys.min():ys.max()+1,xs.min():xs.max()+1];im=Image.fromarray(cell)
        if im.width>300:im=im.resize((300,round(im.height*300/im.width)),Image.LANCZOS)
        k=f'k_{r*6+c:02d}';im.save(f'../../assets/isle5/{k}.webp',quality=88,method=6);AR[k]=round(im.height/im.width,3)
g=Image.open('src/pk_gate.png').convert('RGBA');bb=g.getbbox();g=g.crop(bb);g=g.resize((560,round(g.height*560/g.width)),Image.LANCZOS)
g.save('../../assets/isle5/k_set.webp',quality=88,method=6);AR['k_set']=round(g.height/g.width,3)
print(json.dumps(AR))
