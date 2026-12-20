# 12/20 島主給的 4 張圖（tools/new952/src/s1～s4.png，透明底、打叉的不要）→ assets/mh/：python3 tools/new952/cut.py
# 每件照輪廓切（不是照格子切）：透明度 <30 當背景、邊緣半透明的顏色換成裡面最近的實色（清髒邊），最寬 400
import json, numpy as np
from PIL import Image
from scipy import ndimage
X=None
L={  # 圖：(欄, 列, {(列,欄): (id, 名字, 分類, 價錢, 大小)})
 's1':(5,4,{}),'s2':(5,5,{}),'s3':(5,4,{}),'s4':(5,4,{})}
def put(s,r,c,*v):L[s][2][(r,c)]=v
SK=[(0,0,'天空藍小花洗手台'),(0,1,'草莓粉拱鏡洗手台'),(0,3,'薰衣草雲朵洗手台'),(0,4,'奶油白抽屜洗手台'),(1,0,'湖水藍膠囊洗手台'),(1,1,'蜜桃小花洗手台'),(1,3,'抹茶雲朵洗手台'),
    (2,0,'檸檬黃圓鏡洗手台'),(2,1,'藍紫六角鏡洗手台'),(2,2,'櫻花粉蛋形洗手台'),(2,3,'天空藍層架洗手台'),(2,4,'抹茶麻糬洗手台'),(3,2,'薰衣草雙槽洗手台'),(3,3,'抹茶珠框洗手台'),(3,4,'天空藍水滴洗手台')]
for i,(r,c,n) in enumerate(SK):put('s1',r,c,f'sk_{25+i}',n,'bath',180,1.25)
D=[('啤酒花綠罐啤酒',.5),('小麥白罐啤酒',.5),('富士山罐啤酒',.5),('泡泡藍罐啤酒',.5),('星星藍罐啤酒',.5)]
for c,(n,s) in enumerate(D):put('s2',0,c,f'dr_{c+1:02d}',n,'adrink',30,s)
for c,(n,s) in enumerate([('麋鹿威士忌',.5),('水晶威士忌瓶',.55),('青梅梅酒罐',.6),('櫻花梅子酒',.42),('綠瓶燒酒',.42)]):put('s2',1,c,f'dr_{c+6:02d}',n,'adrink',40,s)
put('s2',2,0,'gl_01','高腳水晶酒杯','cup',30,.42);put('s2',2,1,'gl_02','水晶威士忌杯','cup',30,.5);put('s2',2,2,'gl_03','透明玻璃杯','cup',30,.45)
put('s2',2,3,'dr_11','珍珠奶茶','adrink',40,.5);put('s2',2,4,'dr_12','可樂','adrink',30,.5)
for c,n in enumerate(['藤編雙門矮櫃','檸檬小花抽屜櫃','抹茶玻璃門櫃','草莓粉階梯櫃','復古撞色抽屜櫃']):put('s2',3,c,f'cb3_{c+1:02d}',n,'store',180,1.3)
put('s2',4,0,'pcn_01','貓咪罐頭塔','pet',30,.55);put('s2',4,1,'pcn_02','狗狗罐頭堆','pet',30,.75)
for c,n in enumerate(['抹茶三層推車','奶油三層推車','草莓粉三層推車']):put('s2',4,c+2,f'cart_{c+1:02d}',n,'storage',120,1.0)
for c,n in enumerate(['草莓粉肉球筆電','抹茶肉球筆電','薰衣草肉球筆電','黑色肉球筆電','檸檬黃肉球筆電']):put('s3',0,c,f'lpt_{c+1:02d}',n,'tech',120,.85)
for c,n in enumerate(['原木六抽斗櫃','草莓小花床頭櫃','湖水綠貝殼斗櫃','奶油金邊斗櫃','繽紛九宮格抽屜櫃']):put('s3',3,c,f'dw_{c+1:02d}',n,'store',180,1.2)
for c,n in enumerate(['草莓小花化妝台','藤編原木化妝台','奶油雲朵化妝台','灰藍燈泡化妝台','胡桃木橢圓鏡化妝台']):put('s4',0,c,f'vt_{c+1:02d}',n,'furn',180,1.22)
for c,(n,s) in enumerate([('白蘭地杯',.5),('鬱金香酒杯',.42),('香檳杯',.32),('雞尾酒杯',.55),('啤酒杯',.55)]):put('s4',1,c,f'gl_{c+4:02d}',n,'cup',30,s)
for c,n in enumerate(['紅酒','白酒','香檳','瓶裝啤酒','玫瑰粉紅酒']):put('s4',2,c,f'dr_{c+13:02d}',n,'adrink',40,.42)
for c,n in enumerate(['藤編四抽櫃','草莓蝴蝶結斗櫃','灰藍直紋斗櫃','奶油圓角矮櫃','繽紛收納抽屜櫃']):put('s4',3,c,f'dw_{c+6:02d}',n,'store',180,1.2)
out={}
for s,(nc,nr,M) in L.items():
  im=np.array(Image.open(f'tools/new952/src/{s}.png').convert('RGBA'));H,W=im.shape[:2];a=im[...,3].astype(float)
  m=a>=30;lab,k=ndimage.label(ndimage.binary_dilation(m,iterations=1));obj=ndimage.find_objects(lab)
  cell={}
  for i,sl in enumerate(obj,1):
    sz=(m&(lab==i))[sl].sum()
    if sz<400:continue
    cy,cx=(sl[0].start+sl[0].stop)/2,(sl[1].start+sl[1].stop)/2;key=(int(cy*nr/H),int(cx*nc/W));cell.setdefault(key,[]).append(i)
  solid=a>=250;dist,(iy,ix)=ndimage.distance_transform_edt(~solid,return_indices=True)
  for key,v in M.items():
    sel=np.isin(lab,cell.get(key,[]))&m
    assert sel.sum()>0,(s,key)
    ys,xs=np.where(sel);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    px=im[y0:y1,x0:x1].copy();al=np.where(sel[y0:y1,x0:x1],a[y0:y1,x0:x1],0)
    d=dist[y0:y1,x0:x1];edge=(al<250)&(al>0)&(d<=4)&ndimage.binary_dilation(al==0,iterations=5)
    px[...,:3][edge]=im[iy[y0:y1,x0:x1][edge],ix[y0:y1,x0:x1][edge],:3]
    px[...,3]=al.astype(np.uint8);t=Image.fromarray(px,'RGBA')
    if t.width>400:t=t.resize((400,round(t.height*400/t.width)),Image.LANCZOS)
    t.save(f'assets/mh/{v[0]}.webp',quality=90,method=6);out[v[0]]=[round(t.width/t.height,4)]+list(v[1:])
json.dump(out,open('tools/new952/out.json','w'),ensure_ascii=False);print(len(out))
