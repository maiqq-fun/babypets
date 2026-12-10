# 溫泉素材切圖：sheetA（舊版，小）、sheetB（新版）、sheetC（桌椅屏風烤箱）→ assets/mh/<key>.webp
import sys,numpy as np
sys.path.insert(0,'../npcsrc')
from key import load,trim
from scipy import ndimage as nd
from PIL import Image
A=load('sheetA.jpg');B=load('sheetB.png');C=load('sheetC.png')
# (圖, key, y0,y1,x0,x1, 只留最大塊, 目標長邊)
L=[
 (A,'drysp',4,172,150,268,1,300),(A,'cake_s',8,168,335,492,1,300),
 (A,'os_lan_a',2,172,538,670,0,360),(A,'os_spout_a',2,172,704,880,0,360),
 (A,'os_tub_a',150,334,118,310,0,400),(A,'os_stool_a',178,332,343,486,0,330),(A,'os_towel_a',180,330,510,694,0,380),(A,'os_tea_a',170,330,702,906,0,360),
 (A,'os_plan_a',332,505,148,275,0,300),(A,'os_pine_a',332,508,323,506,0,380),(A,'os_maple_a',330,508,515,700,0,380),(A,'os_milk_a',330,508,735,888,0,360),
 (A,'os_bench_a',525,660,98,328,0,440),(A,'os_noren_a',510,660,323,514,0,360),(A,'os_step_a',515,650,515,724,0,380),(A,'os_sign_a',503,664,735,908,0,340),
 (A,'os_pool_a',630,808,212,794,0,700),(A,'br_05',800,931,118,906,1,650),(A,'btp_05',931,1088,100,926,0,700),
 (B,'os_lan_b',4,252,214,464,0,400),(B,'os_spout_b',16,252,523,802,0,400),
 (B,'os_tub_b',245,494,12,278,0,440),(B,'os_stool_b',273,474,318,489,0,330),(B,'os_towel_b',281,474,511,753,0,400),(B,'os_tea_b',251,474,754,1019,0,400),
 (B,'os_plan_b',473,696,44,211,0,300),(B,'os_pine_b',473,719,254,498,0,400),(B,'os_maple_b',475,715,493,759,0,400),(B,'os_milk_b',472,719,775,1006,0,380),
 (B,'os_bench_b',721,903,3,294,0,460),(B,'os_noren_b',724,897,291,523,0,380),(B,'os_step_b',732,899,520,760,0,400),(B,'os_sign_b',699,914,757,1018,0,380),
 (B,'os_pool_b',894,1143,117,882,0,760),(B,'br_06',1124,1274,13,1011,1,650),(B,'btp_06',1276,1530,13,1011,0,740),
 (C,'os_tbl_1',5,309,29,503,0,460),(C,'os_tbl_2',6,309,517,1008,0,460),(C,'os_tbl_3',5,309,1020,1518,0,460),
 (C,'os_scr_1',304,600,39,496,0,440),(C,'os_scr_2',304,600,537,983,0,440),(C,'os_scr_3',300,600,1033,1494,0,440),
 (C,'os_sau_1',590,1002,41,490,0,460),(C,'os_sau_2',590,1002,525,993,0,460),(C,'os_sau_3',590,1002,1026,1494,0,460),
]
import json;AR={}
for im,k,y0,y1,x0,x1,big,T in L:
  c=im[y0:y1,x0:x1].copy();m=c[...,3]>60;lab,n=nd.label(nd.binary_dilation(m,iterations=3));sz=nd.sum(m,lab,range(1,n+1))
  if n:
    keep=[i+1 for i in range(n) if (sz[i]==sz.max() if big else sz[i]>=max(120,sz.max()*.01))]
    # 不要碰到框邊的別人的碎片
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))
    keep=[i for i in keep if not (i in edge and sz[i-1]<sz.max()*.2)]
    c[...,3]=np.where(np.isin(lab,keep),c[...,3],0)
  c=trim(c);h,w=c.shape[:2];s=min(3,max(1,T/max(h,w)))
  o=Image.fromarray(c).resize((round(w*s),round(h*s)),Image.LANCZOS)
  o.save(f'../../assets/mh/{k}.webp',quality=90) if not k in('drysp','cake_s') else o.save(f'../../assets/item_{k}.webp',quality=90)
  AR[k]=round(o.width/o.height,4);print(k,o.size)
json.dump(AR,open('ar.json','w'))
