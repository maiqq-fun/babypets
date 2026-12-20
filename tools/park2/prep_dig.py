# 幸運草地、蘑菇林小畫面素材：從 PARK_ASSETS/clover、mushroom 切格子、切掉透明邊、轉 webp → assets/park2/dig/
# 用法：python3 tools/park2/prep_dig.py（在倉庫根目錄跑）
import os
from PIL import Image
O='assets/park2/dig/';os.makedirs(O,exist_ok=True)
def cut(src,cols,rows,pre,w):
    im=Image.open(src).convert('RGBA');cw,ch=im.width//cols,im.height//rows;sz=[]
    for r in range(rows):
        for c in range(cols):
            t=im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch));b=t.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox();t=t.crop(b)
            if t.width>w:t=t.resize((w,round(t.height*w/t.width)),Image.LANCZOS)
            t.save(O+pre+str(r*cols+c)+'.webp',quality=86,method=6);sz.append(t.size)
    return sz
for k,f in (('cl','PARK_ASSETS/clover/clover_bg.png'),('mu','PARK_ASSETS/mushroom/mush_bg.png')):
    Image.open(f).convert('RGB').resize((720,1280),Image.LANCZOS).save(O+k+'_bg.webp',quality=80,method=6)
print(cut('PARK_ASSETS/clover/clover_clumps.png',4,3,'cl_c',260))
print(cut('PARK_ASSETS/clover/clover_items.png',4,2,'cl_i',180))
print(cut('PARK_ASSETS/mushroom/mush_leaves.png',4,3,'mu_l',240))
print(cut('PARK_ASSETS/mushroom/mush_items.png',4,2,'mu_i',180))
