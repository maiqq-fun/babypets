# 量每一層「東西站的高度」（比例，從圖的上面算）：python3 tools/shelf3/tiers.py → tools/shelf3/tiers.json
import numpy as np,json
from PIL import Image
T={}
for i in range(1,7):
  k=f'sh6_0{i}';a=np.array(Image.open(f'assets/mh/{k}.webp'))[:,190:210,3].mean(1)>128;H=len(a)
  st=[y for y in range(30,H) if a[y] and not a[y-1]];st=[0]+st   # 每片板子的上緣（中間是空的）
  T[k]=[round((s+20)/H,3) for s in st[:3]]
for i in range(1,7):
  k=f'sh7_0{i}';im=np.array(Image.open(f'assets/mh/{k}.webp').convert('RGB')).astype(float);H=im.shape[0]
  L=im[:,150:250].mean((1,2));y0=int(H*.25);lo=np.median(L[y0:int(H*.33)]);hi=L[y0:].max();th=(lo+hi)/2
  st=[];y=y0
  while y<H and len(st)<3:
    if L[y]>th:st.append(y);y+=40
    else:y+=1
  T[k]=[round((s+8)/H,3) for s in st]
print(T);json.dump(T,open('tools/shelf3/tiers.json','w'))
