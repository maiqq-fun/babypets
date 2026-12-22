# 12/22 島主：重畫過的 13 位旅客走路忽大忽小（第 1 格頭大一到兩成、身體矮）→ 第 1 格不用，改跟第 3 格共用（js/visual-assets.js NPC_SAME）；
# 第 3 格縮成頭跟第 2、4 格一樣大，腳踩同一條線、頭左右對齊（畫面上圖是置中擺的）。只跑一次；原圖在 git v9.85（r12 在 v9.84）。
# 表：編號:(縮放, 縮完後左邊對第 2 格左邊差幾點, 原本寬)。r12 已經在 v9.85 改好（.96, 0, 206）
from PIL import Image
T=dict(r01=(1,0,180),r13=(.99,0,206),r24=(.98,0,267),r28=(.98,0,241),r33=(.98,-2,218),r37=(.98,-38,271),r44=(.99,0,232),r45=(1,2,245),r56=(.99,2,239),r58=(.99,2,223),r65=(.98,2,241),r69=(.98,2,220))
D='assets/npc/'
for r in T:assert Image.open(D+r+'_walk3.webp').width==T[r][2],(r,'已經改過了')
for r,(s,dx,w) in T.items():
  i=Image.open(D+r+'_walk3.webp').convert('RGBA');m=Image.open(D+r+'_walk2.webp').width/2
  t=i.resize((round(i.width*s),round(i.height*s)),Image.LANCZOS) if s!=1 else i
  h=max(m-dx,dx+t.width-m);c=Image.new('RGBA',(round(2*h),i.height));c.paste(t,(round(h-m+dx),i.height-t.height));c.save(D+r+'_walk3.webp',quality=90,method=6)
