# 桌椅第二批（島主 12/14，3 張透明 PNG，b、c 有 3 件重複，挑畫質好的；做法同 tools/tbl2/cut.py）：python3 tools/tbl3/cut.py [試切資料夾]
# 玻璃（透明泡泡桌、彩虹玻璃桌）alpha 只有 150～200：跟主體相連、alpha≥90 的都保留原本透明度；光暈 alpha<20 丟掉
# 主體＝alpha>200 的大塊（小碎塊併到最近的大塊），外擴 1px 保留邊緣，光暈全部丟掉；照原本檔名直接覆蓋，寬度跟原本差不多
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
import sys
A=['fc_01','fm_01','fr_01','fc_03','fm_03','fr_03','fc_04','fm_04','fr_04','fc_05','fm_05','fr_05','fc_07','fm_07','fr_07']
B=['bp_08',None,None,None]   # 這 3 件 sheet_c 比較大、比較清楚，用 c 的
C=['mp_02','bf_06','bp_06','mp_08']
TRY=sys.argv[1] if len(sys.argv)>1 else ''
AR={}
def sheet(path,names):
  im=np.asarray(Image.open(path).convert('RGBA')).copy();a=im[...,3]
  core=a>200;lab,n=nd.label(core);sz=np.bincount(lab.ravel());sz[0]=0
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
  for i,nm in zip(order,names):
    if nm is None:continue
    m=own==i;l2,_=nd.label(a>=90);ext=np.isin(l2,np.unique(l2[m]))&(l2>0);keep=nd.binary_dilation(nd.binary_fill_holes(m|ext),iterations=1)  # 洞（例如柱子和平台中間的縫）照原本透明度，不硬填
    al=np.where(m,np.maximum(a,250),np.where(keep,a,0)).astype(np.uint8);al[(~m)&(al<90)]=0
    ys,xs=np.where(al>0);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=f'assets/mh/{nm}.webp' if os.path.exists(f'assets/mh/{nm}.webp') else f'assets/item/{nm}.webp'
    w=max(Image.open(p).width,320) if os.path.exists(p) and '/item/' in p else 320 if '/item/' in p else 400
    o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(TRY+'/'+nm+'.webp' if TRY else p,quality=90)
    if 'mh/' in p:AR[nm]=round(o.width/o.height,4)
    print(nm,p,o.size)
if TRY:
  sheet('tools/tbl3/sheet_b.png',B);import shutil,glob
  for f in glob.glob(TRY+'/*.webp'):shutil.move(f,f.replace('.webp','_b.webp'))
  sheet('tools/tbl3/sheet_c.png',C)
else:
  sheet('tools/tbl3/sheet_a.png',A);sheet('tools/tbl3/sheet_b.png',B);sheet('tools/tbl3/sheet_c.png',C)
  json.dump(AR,open('tools/tbl3/ar.json','w'))
