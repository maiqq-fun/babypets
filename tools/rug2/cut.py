import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import sheet_source
# 地毯重新去背（島主 12/14，2 張透明 PNG，做法同 tools/tbl2/cut.py）：python3 tools/rug2/cut.py
# 對應照整理商品分類「地毯」的順序（rug_01～36 都叫「地毯」，照圖案對）；綠棋盤格兩款很像（rug_04／rug_12），這次換的是 rug_12（邊比較寬那款）
# 玻璃（透明泡泡桌、彩虹玻璃桌）alpha 只有 150～200：跟主體相連、alpha≥90 的都保留原本透明度；光暈 alpha<20 丟掉
# 主體＝alpha>200 的大塊（小碎塊併到最近的大塊），外擴 1px 保留邊緣，光暈全部丟掉；照原本檔名直接覆蓋，寬度跟原本差不多
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
A=['blanket','g_pawmat','m_pawmat','z4_61','z4_62','z4_63','z4_64','z4_65','z4_66','rug_32','rug_16','rug_33','rug_10','rug_13','rug_07','rug_18','rug_31','rug_01','rug_24','rug_25']
B=['rug_29','rug_19','rug_02','rug_23','rug_05','rug_03','rug_11','rug_08','rug_06','rug_28','rug_35','rug_34','rug_30','rug_15','rug_12','rug_26','rug_21','rug_14','rug_17','rug_22']
AR={}
def sheet(path,names,th=200):
  im=np.asarray(Image.open(sheet_source(path)).convert('RGBA')).copy();a=im[...,3]
  core=a>th;lab,n=nd.label(core);sz=np.bincount(lab.ravel());sz[0]=0
  big=[i for i in range(1,n+1) if sz[i]>8000];objs=nd.find_objects(lab)
  cen={i:((objs[i-1][0].start+objs[i-1][0].stop)/2,(objs[i-1][1].start+objs[i-1][1].stop)/2) for i in big}
  rows=sorted(big,key=lambda i:cen[i][0]);groups=[];
  for i in rows:
    if groups and abs(cen[i][0]-cen[groups[-1][0]][0])<120:groups[-1].append(i)
    else:groups.append([i])
  order=[i for g in groups for i in sorted(g,key=lambda i:cen[i][1])]
  assert len(order)==len(names),(len(order),len(names))
  own=np.zeros_like(lab)
  for i in big:own[lab==i]=i
  for j in range(1,n+1):   # 小碎塊：在某個大塊外框 12px 內就併進去
    if sz[j]>8000 or sz[j]<30:continue
    sl=objs[j-1];cy,cx=(sl[0].start+sl[0].stop)/2,(sl[1].start+sl[1].stop)/2
    for i in big:
      o=objs[i-1]
      if o[0].start-12<=cy<=o[0].stop+12 and o[1].start-12<=cx<=o[1].stop+12:own[lab==j]=i;break
  _,(iy,ix)=nd.distance_transform_edt(own==0,return_indices=True);near=own[iy,ix]   # 每個點最靠近哪一塊（黏在一起的地毯照這個分）
  for i,nm in zip(order,names):
    m=own==i;l2,_=nd.label(a>=90);ext=np.isin(l2,np.unique(l2[m]))&(l2>0)&(near==i);keep=nd.binary_dilation(nd.binary_fill_holes(m|ext),iterations=1)  # 洞（例如柱子和平台中間的縫）照原本透明度，不硬填
    al=np.where(m,np.maximum(a,250),np.where(keep,a,0)).astype(np.uint8);al[(~m)&(al<90)]=0
    op=nd.binary_opening(al>0,iterations=4);lb,_=nd.label(op);mm=lb==np.bincount(lb[m&op]).argmax();al[~nd.binary_dilation(mm,iterations=5)]=0   # 地毯只留主體那一塊（去掉隔壁碎屑）
    ys,xs=np.where(al>0);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=f'assets/mh/{nm}.webp' if os.path.exists(f'assets/mh/{nm}.webp') else f'assets/item/{nm}.webp'
    w=max(Image.open(p).width,320) if os.path.exists(p) and '/item/' in p else 320 if '/item/' in p else 400
    o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(p,quality=90)
    if 'mh/' in p:AR[nm]=round(o.width/o.height,4)
    print(nm,p,o.size)
sheet('tools/rug2/sheet_a.png',A);sheet('tools/rug2/sheet_b.png',B,250)   # b 有兩對地毯邊緣黏在一起，門檻 250 才分得開
json.dump(AR,open('tools/rug2/ar.json','w'))
# 黏在一起的兩對：上面那塊的邊緣顏色殘在下面那塊的頂端，照顏色清掉（只看最上面 8%）
def trim(k,bad):
  p=f'assets/mh/{k}.webp';im=np.asarray(Image.open(p).convert('RGBA')).copy();h=im.shape[0];top=im[:int(h*.08)]
  r,g,b=[top[...,c].astype(int) for c in range(3)];top[...,3][bad(r,g,b)]=0
  lb,n=nd.label(im[...,3]>0);sz=np.bincount(lb.ravel());sz[0]=0;im[...,3][lb!=sz.argmax()]=0
  ys,xs=np.where(im[...,3]>0);Image.fromarray(im[ys.min():ys.max()+1,xs.min():xs.max()+1],'RGBA').save(p,quality=90)
trim('rug_26',lambda r,g,b:(r-b<35))        # 草編（偏橘）上面黏到藍色雲朵
trim('rug_14',lambda r,g,b:(r-g>35)&(r-b>25)&(g<200))  # 黃雲朵上面黏到粉紅橢圓
for k in ('rug_26','rug_14'):
  o=Image.open(f'assets/mh/{k}.webp');AR[k]=round(o.width/o.height,4)
json.dump(AR,open('tools/rug2/ar.json','w'))
