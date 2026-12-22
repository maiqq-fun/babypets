# 12/22 居民點播第一批 20 件 → assets/mh/hs_01～20（百葉窗 wn_x58、掛畫 wa_71、吊燈 pend_21、pend_22、鏡子 wdx_89）
# GPT 給的 PNG 透明度那層壞了（只剩邊線），但顏色還在：背景是純黑＋極低透明度的髒點（每個顏色只有 0、85、127、255 這種粗值）→ 照這個重新去背
# 原圖在 git 歷史 commit 1f781e1f 的 交接區/居民點播質感家居/完成圖；用法：python3 tools/new1003/cut.py <原圖資料夾>
import sys,glob,os,json,numpy as np
from PIL import Image,ImageFilter
KEY={2:'wn_x58',4:'wa_71',5:'pend_21',12:'pend_22',18:'wdx_89'}
def comps(m):   # 連在一起的區塊
  H,W=m.shape;seen=np.zeros_like(m);out=[]
  for y,x in zip(*np.where(m)):
    if seen[y,x]:continue
    st=[(y,x)];seen[y,x]=1;c=[]
    while st:
      p,q=st.pop();c.append((p,q))
      for a,b in((p+1,q),(p-1,q),(p,q+1),(p,q-1)):
        if 0<=a<H and 0<=b<W and m[a,b] and not seen[a,b]:seen[a,b]=1;st.append((a,b))
    out.append(np.array(c).T)
  return out
near=lambda m,n=1:sum(np.roll(np.pad(m,1).astype(int),(i,j),(0,1))[1:-1,1:-1] for i in(-1,0,1) for j in(-1,0,1))>=n
AR={}
for f in sorted(glob.glob(sys.argv[1]+'/*.png')):
  n=int(os.path.basename(f)[:2]);k=KEY.get(n,f'hs_{n:02d}');a=np.array(Image.open(f).convert('RGBA'));c=a[...,:3].astype(int)
  coarse=np.isin(c,[0,1,51,63,64,85,102,127,128,153,170,191,204,254,255]).all(-1);fg=~coarse|(a[...,3]>0)
  fine=n in(5,9)
  if not fine:fg=near(fg,5)                       # 拿掉單點；細線的（吊燈、枝葉）不做
  for r in comps(~fg):
    if len(r[0])<(4 if fine else 60):fg[tuple(r)]=1   # 補小洞；大洞（百葉窗下面、把手）留著
  C=comps(fg);big=max(len(r[0]) for r in C)
  for r in C:
    if len(r[0])<big*.02:fg[tuple(r)]=0
  # 邊緣：往內縮一點的實色往外補，再把邊柔化
  core=fg if fine else near(fg,9);col=c.astype(float);ok=core&~coarse
  for _ in range(4):
    s=np.zeros_like(col);w=np.zeros(ok.shape)
    for i in(-1,0,1):
      for j in(-1,0,1):
        o=np.roll(ok,(i,j),(0,1));s+=np.roll(col,(i,j),(0,1))*o[...,None];w+=o
    q=~ok&(w>0);col[q]=s[q]/w[q][:,None];ok|=q
  m=np.array(Image.fromarray((fg*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)));al=m if fine else np.clip((m.astype(int)-70)*255//150,0,255)
  o=np.dstack([col.round().astype(np.uint8),al.astype(np.uint8)]);ys,xs=np.where(al>16);o=o[ys.min():ys.max()+1,xs.min():xs.max()+1].copy()
  im=Image.fromarray(o);im.save(f'assets/mh/{k}.webp',quality=92,method=4);AR[k]=round(im.width/im.height,4)
  if n==2:
    H,W=o.shape[:2];h=o[...,3]<128;r=max((r for r in comps(h) if r[0].min()>0 and r[0].max()<H-1 and r[1].min()>0 and r[1].max()<W-1),key=lambda r:len(r[0]))
    q=np.zeros((H,W),np.uint8);q[tuple(r)]=255;x=Image.new('RGBA',(W,H),(255,255,255,0));x.putalpha(Image.fromarray(q).filter(ImageFilter.MaxFilter(7)));x.save(f'assets/mh/{k}_wm.png')
print(json.dumps(AR))
