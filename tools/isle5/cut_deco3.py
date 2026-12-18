# 12/17 島主給的植物、小路素材表（4×4）→ assets/isle5/p_00..15、r_00..15（植物表雜點多：每格只留最大一塊＋縮小再長回來去掉黏在邊上的雜點）
from restore_sources import ensure_sources
ensure_sources()
import numpy as np;from PIL import Image;from scipy import ndimage as nd
def cut(src,pre,er,thr):
    a=np.array(Image.open(src).convert('RGBA'));H,W=a.shape[:2];out=[]
    m=a[:,:,3]>thr
    for r in range(4):
        for c in range(4):
            y0,y1,x0,x1=r*H//4,(r+1)*H//4,c*W//4,(c+1)*W//4;sm=m[y0:y1,x0:x1]
            core=nd.binary_erosion(sm,iterations=er) if er else sm
            lab,n=nd.label(core)
            if not n:continue
            sz=nd.sum(core,lab,range(1,n+1));keep=np.isin(lab,[i+1 for i,v in enumerate(sz) if v>=sz.max()*(.2 if pre=='r' else 1)])
            if er:keep=nd.binary_dilation(keep,iterations=er+1)&sm
            keep=nd.binary_fill_holes(keep) if pre=='p' else keep
            ys,xs=np.where(keep);cell=a[y0:y1,x0:x1].copy();cell[:,:,3]=np.where(keep,cell[:,:,3],0)
            cell=cell[ys.min():ys.max()+1,xs.min():xs.max()+1]
            im=Image.fromarray(cell);
            if im.width>300:im=im.resize((300,round(im.height*300/im.width)),Image.LANCZOS)
            n2=f'{pre}_{r*4+c:02d}';im.save(f'../../assets/isle5/{n2}.webp',quality=88,method=6);out.append((n2,im.size))
    return out
print(cut('src/deco_plant.png','p',4,200));print(cut('src/deco_path.png','r',0,60))
