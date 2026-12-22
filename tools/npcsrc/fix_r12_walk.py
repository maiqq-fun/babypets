# 12/22 島主：木木叔（r12）走路忽大忽小。第 1 格頭大兩成、身體矮 → 不用，改跟第 3 格共用（js/visual-assets.js NPC_SAME）；
# 第 3 格頭大 4% → 縮成跟第 2、4 格一樣大，腳踩同一條線、頭的左右位置對齊。只跑一次（來源是 v9.84 的 r12_walk3）。
from PIL import Image
F='assets/npc/r12_walk3.webp';i=Image.open(F).convert('RGBA');assert i.size==(206,358),'已經改過了'
s=.96;t=i.resize((round(206*s),round(358*s)),Image.LANCZOS)
c=Image.new('RGBA',(t.width+7,358));c.paste(t,(7,358-t.height));c.save(F,quality=90,method=6);print(c.size)
