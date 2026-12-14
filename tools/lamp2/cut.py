# 燈具重新去背（島主 12/14，3 張透明 PNG，做法同 tools/rug2/cut.py）：python3 tools/lamp2/cut.py
# 對應照整理商品分類「燈具」的順序（a、b 各 20 件；c＝z6_12～z7_36 11 件＋豪宅繽紛落地燈 mp_09＋落地燈 lp_01～08）
import numpy as np,json,os
from PIL import Image
from scipy import ndimage as nd
A=['t_lamp','n_pawlamp','n_lava','mushlamp','pumpkin','m_mlamp','k_lantern','v_lantern','z1_15','z1_32','z1_35','z1_36','z1_41','z1_51','z1_52','z1_55','z1_64','z1_65','z2_14','z2_30']
B=['z2_34','z2_35','z2_52','z2_63','z2_64','z3_10','z3_11','z3_12','z3_13','z3_14','z3_15','z4_50','z4_51','z4_52','z4_53','z4_54','z4_55','z4_56','z4_57','z6_10']
C=['z6_12','z6_13','z6_14','z6_15','z7_26','z7_30','z7_31','z7_32','z7_33','z7_34','z7_36','mp_09','lp_01','lp_02','lp_03','lp_04','lp_05','lp_06','lp_07','lp_08']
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
  _,(iy,ix)=nd.distance_transform_edt(own==0,return_indices=True);near=own[iy,ix]   # 每個點最靠近哪一塊（黏在一起的地毯照這個分）
  for i,nm in zip(order,names):
    m=own==i;l2,_=nd.label(a>=90);ext=np.isin(l2,np.unique(l2[m]))&(l2>0)&(near==i);keep=nd.binary_dilation(nd.binary_fill_holes(m|ext),iterations=1)  # 洞（例如柱子和平台中間的縫）照原本透明度，不硬填
    al=np.where(m,np.maximum(a,250),np.where(keep,a,0)).astype(np.uint8);al[(~m)&(al<90)]=0
    ys,xs=np.where(al>0);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
    p=f'assets/mh/{nm}.webp' if os.path.exists(f'assets/mh/{nm}.webp') else f'assets/item_{nm}.webp'
    w=max(Image.open(p).width,320) if os.path.exists(p) and 'item_' in p else 320 if 'item_' in p else 400
    o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(p,quality=90)
    if 'mh/' in p:AR[nm]=round(o.width/o.height,4)
    print(nm,p,o.size)
sheet('tools/rug2/sheet_a.png',A);sheet('tools/rug2/sheet_b.png',B,250)   # b 有兩對地毯邊緣黏在一起，門檻 250 才分得開
json.dump(AR,open('tools/rug2/ar.json','w'))
import sys
D=sys.argv[1] if len(sys.argv)>1 else 'tools/lamp2'
sheet(D+'/sheet_a.png',A);sheet(D+'/sheet_b.png',B);sheet(D+'/sheet_c.png',C)
json.dump(AR,open('tools/lamp2/ar.json','w'))
