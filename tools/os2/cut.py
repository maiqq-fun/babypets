# 溫泉 os_ 換新圖（島主 12/14）：sheet.png 19 件；sheet_b.png 取木桶凳、毛巾架、兩個茶盤：python3 tools/os2/cut.py
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
AR={}
def sheet(path,names,th=200):
  im=np.asarray(Image.open(path).convert('RGBA')).copy();a=im[...,3]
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
sheet('tools/os2/sheet.png','os_pine_b os_maple_b os_milk_a os_milk_b os_bench_a os_bench_b os_noren_a os_step_a os_sign_a os_sign_b os_tbl_1 os_tbl_2 os_tbl_3 os_scr_1 os_scr_2 os_scr_3 os_sau_1 os_sau_2 os_sau_3'.split())
sheet('tools/os2/sheet_b.png',[None]*9+['os_stool_b','os_towel_b','os_tea_a','os_tea_b',None,None])   # 島主：這 4 件用這張
json.dump(AR,open('tools/os2/ar.json','w'))
