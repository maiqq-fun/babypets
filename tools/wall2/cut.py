import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import sheet_source
# 掛牆家具重新去背（島主 12/14，4 張透明 PNG）：python3 tools/wall2/cut.py
# b 的銀色沐浴乳機 wdx_39 原圖是三個瓶子分開（'&'＝併進前一個）
# a＝wdx_17～36、b＝wdx_37～56、c＝wdx_57～76（65～76 跟 d 重複，用 d：一排 4 個比較大）、d＝wdx_65～83
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
A=['wdx_17', 'wdx_18', 'wdx_19', 'wdx_20', 'wdx_21', 'wdx_22', 'wdx_23', 'wdx_24', 'wdx_25', 'wdx_26', 'wdx_27', 'wdx_28', 'wdx_29', 'wdx_30', 'wdx_31', 'wdx_32', 'wdx_33', 'wdx_34', 'wdx_35', 'wdx_36']
B=['wdx_37', 'wdx_38', 'wdx_39', '&', '&', 'wdx_40', 'wdx_41', 'wdx_42', 'wdx_43', 'wdx_44', 'wdx_45', 'wdx_46', 'wdx_47', 'wdx_48', 'wdx_49', 'wdx_50', 'wdx_51', 'wdx_52', 'wdx_53', 'wdx_54', 'wdx_55', 'wdx_56']
C=['wdx_57', 'wdx_58', 'wdx_59', 'wdx_60', 'wdx_61', 'wdx_62', 'wdx_63', 'wdx_64', None, None, None, None, None, None, None, None, None, None, None, None]
D=['wdx_65', 'wdx_66', 'wdx_67', 'wdx_68', 'wdx_69', 'wdx_70', 'wdx_71', 'wdx_72', 'wdx_73', 'wdx_74', 'wdx_75', 'wdx_76', 'wdx_77', 'wdx_78', 'wdx_79', 'wdx_80', 'wdx_81', 'wdx_82', '&', '&', 'wdx_83']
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
  tg=None
  for q,nm in enumerate(names):   # '&'＝併進前面最近一個不是 '&' 的
    if nm=='&':own[own==order[q]]=tg
    else:tg=order[q]
  order=[i for i,nm in zip(order,names) if nm!='&'];names=[nm for nm in names if nm!='&']
  _,(iy,ix)=nd.distance_transform_edt(own==0,return_indices=True);near=own[iy,ix]   # 每個點最靠近哪一塊（黏在一起的地毯照這個分）
  for i,nm in zip(order,names):
    if nm is None:continue   # 重複的用別張
    m=own==i;l2,_=nd.label(a>=90);ext=np.isin(l2,np.unique(l2[m]))&(l2>0)&(near==i);keep=nd.binary_dilation(nd.binary_fill_holes(m|ext),iterations=1)  # 洞（例如柱子和平台中間的縫）照原本透明度，不硬填
    al=np.where(m,np.maximum(a,250),np.where(keep,a,0)).astype(np.uint8);al[(~m)&(al<90)]=0
    ys,xs=np.where(al>0);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=f'assets/mh/{nm}.webp' if os.path.exists(f'assets/mh/{nm}.webp') else f'assets/item/{nm}.webp'
    w=max(Image.open(p).width,320) if os.path.exists(p) and '/item/' in p else 320 if '/item/' in p else 400
    o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(p,quality=90)
    if 'mh/' in p:AR[nm]=round(o.width/o.height,4)
    print(nm,p,o.size)
sheet('tools/wall2/sheet_a.png',A);sheet('tools/wall2/sheet_b.png',B);sheet('tools/wall2/sheet_c.png',C);sheet('tools/wall2/sheet_d.png',D)
json.dump(AR,open('tools/wall2/ar.json','w'))
