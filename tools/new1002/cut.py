# 12/22 島主給的居民點播家居 24 件（GPT 透明單圖）→ assets/mh/：裁掉透明邊；百葉窗另做 _wm 遮罩（下面空的地方看得到窗外）
# 原圖在 git 歷史 commit 1e891ab7 的 交接區/居民點播質感家居/追加01/完成圖；用法：python3 tools/new1002/cut.py <原圖資料夾>
import sys,glob,os,json,numpy as np
from PIL import Image,ImageDraw,ImageFilter
AR={}
for f in sorted(glob.glob(sys.argv[1]+'/*.png')):
  n=int(os.path.basename(f)[:2]);k='wn_x57' if n==3 else f'hr_{n:02d}'
  a=np.array(Image.open(f).convert('RGBA'));al=a[...,3].astype(int);al[al<16]=0;a[...,3]=al
  ys,xs=np.where(al>0);a=a[ys.min():ys.max()+1,xs.min():xs.max()+1];im=Image.fromarray(a);im.save(f'assets/mh/{k}.webp',quality=92,method=6);AR[k]=round(im.width/im.height,4)
  if n==3:   # 從下面空格的中間往外填
    h=Image.fromarray(((a[...,3]<128)*255).astype(np.uint8)).copy();ImageDraw.floodfill(h,(im.width//2,round(im.height*.8)),128)
    m=h.point(lambda v:255 if v==128 else 0).filter(ImageFilter.MaxFilter(7));o=Image.new('RGBA',im.size,(255,255,255,0));o.putalpha(m);o.save(f'assets/mh/{k}_wm.png')
print(json.dumps(AR))
