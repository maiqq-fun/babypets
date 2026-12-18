# v8.55 地板重做（島主 12/17 兩張無縫地板表）：sheet_a 6×7、sheet_b 6×6，每格往內 1px 切（格線有 1px 糊到隔壁）
# 用法：python3 tools/floorfix/seam2.py   → 直接覆蓋 assets/mh/<代號>.webp（384×384）
import os, sys
from pathlib import Path
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from source_archive import ensure_sources
ensure_sources("floorfix")
# v8.83 B45 已下架，勿覆寫 A44 或重新產出舊圖。
R=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(R,'../../assets/mh')
MAP={  # 格子(表 列 欄) → 代號（舊代號＝直接覆蓋，f2_67 起＝新款）
 'A11':'f_oak','A12':'f2_49','A13':'f_walnut','A14':'f2_67','A15':'f2_68','A16':'f2_69',
 'A21':'f2_01','A22':'f2_06','A23':'f2_70','A24':'f2_03','A25':'f2_71','A26':'f2_12',
 'A31':'f_pink','A32':'f2_15','A33':'f2_26','A34':'f2_72','A35':'f2_73','A36':'f2_74',
 'A41':'f2_53','A42':'f2_18','A43':'f2_59','A44':'f2_17','A45':'f2_25',
 'A51':'f2_14','A52':'f2_60','A53':'f2_23','A54':'f2_16','A55':'f2_22','A56':'f2_75',
 'A61':'f2_38','A62':'f2_37','A63':'f2_39','A64':'f2_40','A65':'f2_41','A66':'f2_47',
 'A71':'f2_52','A72':'f2_76','A73':'f2_50','A74':'f2_77','A75':'f2_62',   # A76 寬木板 5 排上下接不起來，島主 12/17：有問題的直接刪，不要硬修
 
 'B41':'f2_31','B43':'f_marble','B44':'f2_27','B51':'f2_42','B56':'f2_43','B66':'f2_21',
}
# 特例：A76 寬木板一張有 5 排（單數），上下接起來會有兩排接縫對齊 → 只取 4 排（y 1～228），寬高不是正方形
CUT={}
S={'A':('sheet_a.jpg',6,7),'B':('sheet_b.jpg',6,6)}
sheets={key:Image.open(os.path.join(R,"src",name)).convert("RGB") for key,(name,_,_) in S.items()}
for k,v in MAP.items():
  _,n,m=S[k[0]];im=sheets[k[0]];r,c=int(k[1])-1,int(k[2])-1;W=im.width/n;H=im.height/m
  x0,y0=round(c*W),round(r*H)
  if k in CUT:a=CUT[k];t=im.crop((x0+a[0],y0+a[1],x0+a[2],y0+a[3]));t=t.resize((384,round(384*t.height/t.width)),Image.LANCZOS)
  else:t=im.crop((x0+1,y0+1,round((c+1)*W)-1,round((r+1)*H)-1)).resize((384,384),Image.LANCZOS)
  t.save(os.path.join(OUT,v+'.webp'),quality=90,method=6);print(k,'→',v)
