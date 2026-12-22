"""旅客走路圖上架：一張橫排 5 格（站著、走1、走2、走3、走4）→ 切圖、縮放、對齊、檢查、蓋掉舊圖、改程式。在專案根目錄執行。
  檢查（不動遊戲）：python3 tools/npcsrc/walk_sheet.py r12
  上架（可一次多位）：python3 tools/npcsrc/walk_sheet.py --apply r12 r13
圖放 交接區/旅客走路重畫/完成圖/r12.png（透明背景，或純綠 #00FF00）。縮放只看第 1 格站姿（＝遊戲裡 360 點高），站姿本身不會上架。
需要：pip install pillow numpy scipy"""
import sys,re,os
import numpy as np
from PIL import Image
from scipy import ndimage as N
IN='交接區/旅客走路重畫/完成圖/';OUT='assets/npc/';ALL='r01 r12 r13 r24 r28 r33 r37 r44 r45 r56 r58 r65 r69'.split()

def key(p):
  a=np.array(Image.open(p).convert('RGBA')).astype(float)
  if (a[...,3]<20).mean()<.1:   # 不透明 → 當綠幕去背
    g=a[...,1]-np.maximum(a[...,0],a[...,2]);a[...,3]=np.clip(255-(g-30)*3.2,0,255);a[...,1]=np.minimum(a[...,1],np.maximum(a[...,0],a[...,2])+8)
  a[...,3]=np.where(a[...,3]<60,0,np.where(a[...,3]>225,255,a[...,3]));return a.astype(np.uint8)
def cells(a):
  lab,n=N.label(a[...,3]>80,structure=np.ones((3,3)));sz=N.sum(np.ones(lab.shape),lab,range(1,n+1));big=[i+1 for i in range(n) if sz[i]>sz.max()*.25]
  if len(big)!=5:raise SystemExit(f'要剛好 5 個人、彼此不相連，現在找到 {len(big)} 個')
  o=N.find_objects(lab);big.sort(key=lambda i:o[i-1][1].start);r=[]
  for i in big:
    s=o[i-1];c=a[s].copy();m=N.binary_dilation(lab[s]==i,iterations=2);c[~m]=0;r.append(Image.fromarray(c))
  return r
def fit(I,B):   # 只比頭：I 要縮放幾倍才跟 B 的頭一樣大；回傳 (倍數, 左右差)
  B=np.array(B).astype(np.float32);P=np.zeros((B.shape[0]+160,B.shape[1]+320,4),np.float32);P[60:60+B.shape[0],160:160+B.shape[1]]=B;best=(1e9,1,0,0)
  def go(ss,ys,xs,st):
    nonlocal best
    for s in ss:
      a=np.array(I.resize((round(I.width*s),round(I.height*s)),3)).astype(np.float32);t=int(8*s);a=a[t:int(150*s)][::st,::st];c=a[...,3]>200;v=a[c]
      for dy in ys:
        for dx in xs:
          b=P[60+dy+t:60+dy+t+st*a.shape[0]:st,160+dx:160+dx+st*a.shape[1]:st]
          if b.shape!=a.shape:continue
          e=float(np.abs(v-b[c]).mean())
          if e<best[0]:best=(e,s,dx,dy)
  go([.8,.84,.88,.92,.96,1,1.04,1.08,1.12],range(-24,41,8),range(-80,81,8),6)
  _,s,x,y=best;best=(1e9,1,0,0);go([s+d/100 for d in range(-3,4)],range(y-6,y+7,3),range(x-6,x+7,3),4)
  return best[1],best[2]
def make(r):
  p=next((IN+r+e for e in('.png','.webp') if os.path.exists(IN+r+e)),None)
  if not p:raise SystemExit('找不到 '+IN+r+'.png')
  C=cells(key(p));s=360/C[0].height
  if C[0].height<360:raise SystemExit(f'{r} 圖太小：站姿只有 {C[0].height} 點高，至少要 360（建議 600 以上）')
  W=[c.resize((round(c.width*s),round(c.height*s)),Image.LANCZOS) for c in C[1:]];bad=[];mid=W[1];X=[]
  st=np.array(Image.open(f'{OUT}{r}_stand.webp').convert('RGBA'));sr=C[0].width/C[0].height;br=Image.fromarray(st).getbbox();br=(br[2]-br[0])/(br[3]-br[1])
  if abs(sr/br-1)>.08:bad.append(f'第 1 格站姿的胖瘦跟遊戲現在的不一樣（{sr:.2f}，應該 {br:.2f}）')
  for i,w in enumerate(W):
    k,dx=(1,0) if i==1 else fit(w,mid);X.append(dx)
    if not .97<=k<=1.03:bad.append(f'走{i+1} 的頭跟走2 不一樣大（要乘 {k:.2f} 才一樣）')
    if not .9<=w.height/360<=1.12:bad.append(f'走{i+1} 身高是站姿的 {w.height/360:.2f} 倍（應該 0.9～1.12）')
  H=max(w.height for w in W);cx=mid.width/2;hf=int(max(max(cx-x,x+w.width-cx) for x,w in zip(X,W)))+2;R=[]
  for x,w in zip(X,W):
    c=Image.new('RGBA',(hf*2,H));c.paste(w,(round(hf-cx+x),H-w.height));R.append(c)
  return p,R,round(H/360,3),bad
def preview(r,R):
  st=Image.open(f'{OUT}{r}_stand.webp').convert('RGBA');w=max(st.width,R[0].width)+20;V=Image.new('RGB',(w*5,440),(225,218,205))
  for k,i in enumerate([st]+R):V.paste(i,(w*k+(w-i.width)//2,430-i.height),i)
  V.save(IN+r+'_檢查.png');F=[]
  for i in R*2+[st]*4:
    f=Image.new('RGB',(w,440),(225,218,205));f.paste(i,((w-i.width)//2,430-i.height),i);F.append(f)
  F[0].save(IN+r+'_動畫.gif',save_all=True,append_images=F[1:],duration=167,loop=0)
def sub(f,pat,rep,n=1):
  s=open(f,encoding='utf-8').read();s,k=re.subn(pat,rep,s)
  if k!=n:raise SystemExit(f'{f} 找不到要改的地方（{pat}），請手動看')
  open(f,'w',encoding='utf-8').write(s)
def apply(L):
  VA='js/visual-assets.js';js=open(VA,encoding='utf-8').read()
  m=re.search(r"(NPC_REDRAW|'([^']*)'\.split\(' '\))\.forEach\(r=>NPC_SAME\[r\+'_walk1'\]=r\+'_walk3'\);[^\n]*\n",js)
  left=[x for x in (ALL if m and m[1]=='NPC_REDRAW' else m[2].split() if m else []) if x not in {r for r,*_ in L}]
  for r,p,R,hw in L:
    for k,i in enumerate(R):i.save(f'{OUT}{r}_walk{k+1}.webp',quality=90,method=6)
    sub('js/park.js',rf"(\['{r}','[^']*',)[\d.]+",rf"\g<1>{hw:g}")
    Image.open(p).convert('RGBA').save(f'tools/npcsrc/{r}_walk.webp',quality=92)
  v=round(float(re.search(r"APP_VER='v([\d.]+)'",open('index.html',encoding='utf-8').read())[1])+.01,2);n=str(round(v*100))
  if m:js=js.replace(m[0],f"'{' '.join(left)}'.split(' ').forEach(r=>NPC_SAME[r+'_walk1']=r+'_walk3');   // 還沒重畫走路的：第 1 格跟第 3 格共用\n" if left else '')
  open(VA,'w',encoding='utf-8').write(js);sub(VA,r"/\^walk(\[13\]\$)?/\.test\(k\)\?'\?v=\d+'",f"/^walk/.test(k)?'?v={n}'")
  sub('tools/check_npc.py',r"SAME = [^#\n]*#",("SAME = {'r31_pet2.webp'}"+(" | {f'r{i:02}_walk1.webp' for i in ("+', '.join(str(int(x[1:])) for x in left)+",)}" if left else '')+'   #').replace('\\',r'\\'))
  sub('index.html',r"APP_VER='v[\d.]+'",f"APP_VER='v{v:.2f}'")
  for f in('visual-assets','park'):sub('index.html',rf'js/{f}\.js\?v=\w+',f'js/{f}.js?v={n}')
  print(f'上架好了：v{v:.2f}，還沒重畫的：',' '.join(left) or '沒有了')
if __name__=='__main__':
  A=sys.argv[1:];go='--apply' in A;L=[];ng=0
  for r in [a for a in A if a!='--apply']:
    if r not in ALL:raise SystemExit(r+' 不在名單裡：'+' '.join(ALL))
    p,R,hw,bad=make(r);preview(r,R);print(r,'過關' if not bad else '不過：'+'；'.join(bad));ng+=bool(bad);L.append((r,p,R,hw))
  if go and ng:raise SystemExit('有沒過關的，先重畫，什麼都沒改')
  if go and L:apply(L)
