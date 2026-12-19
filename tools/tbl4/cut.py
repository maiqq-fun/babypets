# 桌椅第三批（島主 12/14，2 張透明 PNG，做法同 tools/tbl2/cut.py）：python3 tools/tbl4/cut.py
# 玻璃（透明泡泡桌、彩虹玻璃桌）alpha 只有 150～200：跟主體相連、alpha≥90 的都保留原本透明度；光暈 alpha<20 丟掉
# 主體＝alpha>200 的大塊（小碎塊併到最近的大塊），外擴 1px 保留邊緣，光暈全部丟掉；照原本檔名直接覆蓋，寬度跟原本差不多
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
A=['bn_06','dn_01','dn_02','dn_03','dn_04','dn_05','dn_06','rt_04','ba_01','ba_02','ba_03','ba_04','ba_05','ba_24','dn_07','dn_08']
B=['gd_01','gd_02']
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
    m=own==i;l2,_=nd.label(a>=90);ext=np.isin(l2,np.unique(l2[m]))&(l2>0);keep=nd.binary_dilation(nd.binary_fill_holes(m|ext),iterations=1)  # 洞（例如柱子和平台中間的縫）照原本透明度，不硬填
    al=np.where(m,np.maximum(a,250),np.where(keep,a,0)).astype(np.uint8);al[(~m)&(al<90)]=0
    ys,xs=np.where(al>0);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=f'assets/mh/{nm}.webp' if os.path.exists(f'assets/mh/{nm}.webp') else f'assets/item/{nm}.webp'
    w=max(Image.open(p).width,320) if os.path.exists(p) and '/item/' in p else 320 if '/item/' in p else 400
    o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(p,quality=90)
    if 'mh/' in p:AR[nm]=round(o.width/o.height,4)
    print(nm,p,o.size)
sheet('tools/tbl4/sheet_a.png',A);sheet('tools/tbl4/sheet_b.png',B)
json.dump(AR,open('tools/tbl4/ar.json','w'))
