# 店員／工讀生 6 格素材表切圖。畫圖指令＝js/admin-upload.js 的 PROMPT_NPC6（島主後台「看畫圖指令」同一份）
# 排法 2 排×3：上排 走1 走2 走3／下排 走4 站 坐（揮手）。店員在遊戲裡只用這 6 張（站、坐、走路），不要生成其他動作
# 用法：python3 tools/shopnpc/cut.py 原圖.png 輸出前綴（例：assets/shop2/npc_mgr）→ 前綴_stand／_sitc／_walk1～4.webp
# 站姿縮成 360 高，其他照同一比例；走路 4 張照頭中心對齊
import sys,os,numpy as np
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../npcsrc/')
from key import load,comps
P=['walk1','walk2','walk3','walk4','stand','sitc']
def trim(c):ys,xs=np.where(c[...,3]>8);return c[ys.min():ys.max()+1,xs.min():xs.max()+1]
SRC,PREF=sys.argv[1],sys.argv[2]
o=load(SRC);H0,W0=o.shape[:2]
y0=H0//2;yb=min(range(y0-90,y0+90),key=lambda y:(o[y,:,3]>80).sum());o[yb-7:yb+8,:,3]=0   # 上下兩排黏在一起時切開
cells={}
for cy,cx,c in comps(o,15000,6):
  i=min(1,int(cy/(H0/2)))*3+min(2,int(cx/(W0/3)))
  if i in cells and (c[...,3]>80).sum()<(cells[i][...,3]>80).sum():continue
  cells[i]=c
assert len(cells)==6,sorted(cells)
im={P[i]:trim(cells[i]) for i in range(6)}
s=360/im['stand'].shape[0]
fr=[]
for n in P[:4]:
  c=im[n];a=c[...,3]>80;fr.append((n,c,np.where(a[:int(a.shape[0]*.4)])[1].mean()))
L=max(hx for _,_,hx in fr);Rr=max(c.shape[1]-hx for _,c,hx in fr);HH=max(c.shape[0] for _,c,_ in fr);W=int(L+Rr)+2
for n,c,hx in fr:
  can=np.zeros((HH,W,4),np.uint8);ox=int(round(L-hx));can[HH-c.shape[0]:,ox:ox+c.shape[1]]=c;im[n]=can
for n,c in im.items():
  Image.fromarray(c).resize((round(c.shape[1]*s),round(c.shape[0]*s)),Image.LANCZOS).save(PREF+'_'+n+'.webp',quality=82,method=6)
print(PREF,'ok',P)
