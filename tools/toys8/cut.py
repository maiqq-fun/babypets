import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import sheet_source
# 12/17 島主新素材：便盆 lt_19～24、貓砂盆 lt_25～32（豪宅 assets/mh/）、玩具娃娃 z8_00～24（assets/item_）。畫紅線的不要。python3 tools/toys8/cut.py
import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
AR={}
def sheet(path,rows,grid):
  im=np.asarray(Image.open(sheet_source(path)).convert('RGBA')).copy();H,W=im.shape[:2];R=len(grid);C=len(grid[0])
  r,g,b,a=[im[...,i].astype(int) for i in range(4)]
  red=(r>130)&(g<90)&(b<90)&(r-g>70)&(a>100)
  cz=np.zeros((H,W),bool)
  for ri in range(R):
    for ci in range(C):
      if not grid[ri][ci]:cz[int(rows[ri]):int(rows[ri+1]),int(W*ci/C):int(W*(ci+1)/C)]=True
  red&=cz;a2=np.where(nd.binary_dilation(red,iterations=2),0,a)
  lab,n=nd.label(a2>200);cm=nd.center_of_mass(np.ones_like(lab),lab,range(1,n+1));sz=np.bincount(lab.ravel())
  for ri in range(R):
    for ci in range(C):
      nm=grid[ri][ci]
      if not nm:continue
      y0,y1=rows[ri],rows[ri+1];x0,x1=W*ci/C,W*(ci+1)/C
      ids=[i+1 for i,(cy,cx) in enumerate(cm) if sz[i+1]>30 and y0<=cy<y1 and x0<=cx<x1]
      m=np.isin(lab,ids);keep=nd.binary_dilation(nd.binary_fill_holes(m),iterations=3)
      al=np.where(m,np.maximum(a2,250),np.where(keep,a2,0)).astype(np.uint8)
      l3,n3=nd.label(al>8);s3=np.bincount(l3.ravel());s3[0]=0;al[np.isin(l3,np.where(s3<s3.max()*.02)[0])&(l3>0)]=0   # 小碎點（別格的紅線）不要
      ys,xs=np.where(al>8);out=im[ys.min():ys.max()+1,xs.min():xs.max()+1].copy();out[...,3]=al[ys.min():ys.max()+1,xs.min():xs.max()+1]
      mh=nm.startswith('lt_');p=f'assets/mh/{nm}.webp' if mh else f'assets/item_{nm}.webp';w=400 if mh else 320
      o=Image.fromarray(out,'RGBA');o=o.resize((w,round(w*o.height/o.width)),Image.LANCZOS);o.save(p,quality=90)
      if mh:AR[nm]=round(o.width/o.height,4)
      print(nm,o.size,len(ids))
S='tools/toys8/'
sheet(S+'sheet1.png',[0,200,420,660,887],[[None,'lt_19','lt_20',None,'lt_21'],['lt_22',None,None,None,None],[None]*5,['lt_25','lt_26',None,None,None]])
sheet(S+'sheet2.png',[0,215,420,650,887],[[None,None,None,'lt_23','lt_24'],[None]*5,[None,None,'lt_27','lt_28','lt_29'],['lt_30','lt_31','lt_32',None,None]])
sheet(S+'sheet3.png',[0,290,590,855,1122],[['z8_00',None,None,'z8_01',None],['z8_02',None,None,'z8_03','z8_04'],[None,None,None,'z8_05','z8_06'],[None,None,'z8_07','z8_08',None]])
sheet(S+'sheet4.png',[0,240,460,670,870,1086],[['z8_09','z8_10','z8_11','z8_12',None],[None,'z8_13','z8_14','z8_15',None],['z8_16','z8_17','z8_18','z8_19',None],[None,None,'z8_20','z8_21',None],['z8_22','z8_23',None,'z8_24',None]])
json.dump(AR,open(S+'ar.json','w'))
