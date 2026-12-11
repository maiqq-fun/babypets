# 把 out/ 切好的圖轉成遊戲要用的 webp
from PIL import Image
import json,os
O='tools/ui6/out/';A='assets/'
def sv(src,dst,maxw=None,maxh=None,rot=0):
    im=Image.open(O+src+'.png').convert('RGBA')
    if rot: im=im.rotate(rot,expand=True,resample=Image.BICUBIC)
    w,h=im.size;s=1
    if maxw: s=min(s,maxw/w)
    if maxh: s=min(s,maxh/h)
    if s<1: im=im.resize((round(w*s),round(h*s)),Image.LANCZOS)
    im.save(A+dst+'.webp',quality=90,method=6);return im.size
IC=['sound','mute','music','music_off','bell','ticket','me','camera','reset','rank','tasks','bag','island','home','back','tri_d']
for i,n in enumerate(IC,1):
    sv(f'icons_{i:02d}','icon_'+n,maxw=240 if n=='rank' else 128,maxh=240 if n=='rank' else 128)
sv('icons_16','icon_tri_l',128,128,rot=-90);sv('icons_16','icon_tri_r',128,128,rot=90)
for i,n in enumerate(['sign_shop','sign_shop2','sign_center','sign_arc','sign_deco','sign_park','sign','sign_mh','claim3'],1):
    sv(f'signs_{i:02d}',n,maxw=400)
sv('badge_pack_01','lv_badge',maxh=160);sv('badge_pack_02','pack',maxh=751);sv('badge_pack_03','icon_pack',maxh=128)
for i,n in enumerate(['card_back','card_back_gold','card_back_mh'],1): sv(f'cards_{i:02d}',n,maxh=720)
sv('logo_01','logo',maxw=640)
# 掛牆擺飾 64 件 → assets/mh/wdx_NN
ar={};k=0
for g in ['boards','bath1','bath2','bath3']:
    for i in range(1,17):
        k+=1;w,h=sv(f'wd_{g}_{i:02d}',f'mh/wdx_{k:02d}',maxw=300,maxh=300);ar[f'wdx_{k:02d}']=round(w/h,4)
json.dump(ar,open('tools/ui6/wdx_ar.json','w'))
print('ok',len(ar))
