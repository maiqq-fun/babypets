"""把首頁主圖和主畫面圖示裡的貓手拿掉（島主 12/22）：python3 tools/cat/nopaw.py <GPT 原圖 cover.png>"""
import sys, cv2, numpy as np
from PIL import Image, ImageFilter
im=cv2.imread(sys.argv[1]); H,W=im.shape[:2]
# 1. 貓手＋被壓到的髮圈 → 蓋上同一張圖下面乾淨的地毯
m=np.zeros((H,W),np.uint8)
cv2.fillPoly(m,[np.array([[1535,0],[1165,0],[1130,60],[1100,100],[1040,150],[1000,170],[995,235],[1015,300],[980,370],[990,450],[1085,480],[1210,450],[1290,465],[1535,465]])],255)
src=im.copy(); src[:H-540]=im[540:]
big=lambda a:cv2.GaussianBlur(a.astype(np.float32),(0,0),60)
src=src-big(src)*.6+big(im[540:].copy()).mean((0,1))*.6   # 光影抹平一點，不要看出是搬過來的
al=cv2.GaussianBlur(cv2.copyMakeBorder(m,60,60,60,60,cv2.BORDER_REPLICATE).astype(np.float32)/255,(0,0),9)[60:-60,60:-60,None]
im=np.clip(im*(1-al)+src*al,0,255).astype(np.uint8)
# 2. 空出來的地方放一個完整的髮圈（左邊那個左右翻面）
sx,sy,sw,sh=436,184,206,160; t=im[sy:sy+sh,sx:sx+sw][:,::-1]; s=im.copy(); dx,dy=1150,190; s[dy:dy+sh,dx:dx+sw]=t
m=np.zeros((H,W),np.uint8); cv2.ellipse(m,(dx+sw//2,dy+sh//2),(sw//2-4,sh//2-4),0,0,360,255,-1)
al=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),5)[...,None]; im=np.clip(im*(1-al)+s*al,0,255).astype(np.uint8)
Image.fromarray(im[:,:,::-1]).save('cat/img/cover.webp',quality=86,method=6)
# 3. 圖示：天空藍底＋純黑髮圈＋小星星
S=1024; ic=Image.new('RGB',(S,S),'#5cc8fb'); tie=Image.open('cat/img/ic_tie.webp').convert('RGBA').resize((700,700),Image.LANCZOS)
star=Image.open('cat/img/bits.webp').convert('RGBA').crop((384,0,512,128))
def put(o,x,y):
    sh=Image.new('RGBA',(S,S)); sh.paste((20,80,130,90),(x+22,y+30),o.getchannel('A')); sh=sh.filter(ImageFilter.GaussianBlur(12)); ic.paste(sh,(0,0),sh); ic.paste(o,(x,y),o)
put(tie,162,162)
for w,x,y in((290,367,360),(190,740,90),(150,120,770)): put(star.resize((w,w),Image.LANCZOS),x,y)
ic.resize((512,512),Image.LANCZOS).save('cat/img/appicon.png',optimize=True)
