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
# 第 10 批（12/20）：新顏色蘑菇＋籃子＋打開的寶箱（mu_j0～11，第 11 格 GPT 畫錯成關著的寶箱不用）、爛掉的籃子（島主另外給，清過紅邊 mush_rotten.png）
print(cut('PARK_ASSETS/mushroom/mush_items2.png',4,3,'mu_j',180))
t=Image.open('PARK_ASSETS/mushroom/mush_rotten.png').convert('RGBA');t=t.crop(t.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox());t.thumbnail((240,240),Image.LANCZOS);t.save(O+'mu_rot.webp',quality=86,method=6)
os.remove(O+'mu_j10.webp')
# 失物 16 樣（lo_0～15）、失物招領櫃背景
print(cut('PARK_ASSETS/lost/lost_items.png',4,4,'lo_',150))
# v9.72 補充失物 16 樣（GPT lost_items2.png）→ lo_16～31
for i,s in enumerate(cut('PARK_ASSETS/lost/lost_items2.png',4,4,'lx_',150)):os.replace(O+'lx_'+str(i)+'.webp',O+'lo_'+str(16+i)+'.webp')
Image.open('PARK_ASSETS/lost/lost_bg.png').convert('RGB').resize((720,1280),Image.LANCZOS).save(O+'lo_bg.webp',quality=80,method=6)
# 草地設施：大的 lw_b0～5、小的 lw_s0～15 放 assets/park2/（公園地圖上用）
O2='assets/park2/'
def cut2(src,cols,rows,pre,w):
    im=Image.open(src).convert('RGBA');cw,ch=im.width//cols,im.height//rows;sz=[]
    for r in range(rows):
        for c in range(cols):
            t=im.crop((c*cw,r*ch,(c+1)*cw,(r+1)*ch));t=t.crop(t.getchannel('A').point(lambda a:255 if a>8 else 0).getbbox())
            if t.width>w:t=t.resize((w,round(t.height*w/t.width)),Image.LANCZOS)
            t.save(O2+pre+str(r*cols+c)+'.webp',quality=86,method=6);sz.append(t.size)
    return sz
print(cut2('PARK_ASSETS/lawn/lawn_big.png',3,2,'lw_b',440))
print(cut2('PARK_ASSETS/lawn/lawn_small.png',4,4,'lw_s',220))
