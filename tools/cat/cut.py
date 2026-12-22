"""逗貓網站切圖：python3 tools/cat/cut.py <GPT 原圖資料夾>（原圖在 git 歷史 交接區/逗貓網站/完成圖）"""
import sys, numpy as np
from PIL import Image
S=sys.argv[1]; O='cat/img/'
def key(im):
    a=np.asarray(im.convert('RGB')).astype(float); r,g,b=a[...,0],a[...,1],a[...,2]
    d=g-np.maximum(r,b)
    al=np.clip(1-(d-12)/150,0,1)
    k=np.maximum(al,.02)[...,None]
    c=(a-(1-al[...,None])*np.array([0,255,0]))/k
    c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2]))
    c=np.clip(c,0,255)
    clear=al<.04; al[clear]=0
    c[clear]=c[al>.9].mean(0)
    return Image.fromarray(np.dstack([c,al*255]).astype('uint8'),'RGBA')
def trim(im,p=6):
    bb=im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    return im.crop((max(0,bb[0]-p),max(0,bb[1]-p),min(im.width,bb[2]+p),min(im.height,bb[3]+p)))
def save(im,n,w=None):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+n+'.webp',quality=88,method=6,exact=True); print(n,im.size)
for n in('mouse','fish'): save(trim(key(Image.open(f'{S}/{n}.png'))),n,900)
im=key(Image.open(f'{S}/icons.png'))
for i,n in enumerate(['tie','yarn','ribbon','mouse','fish','mix']):
    c=trim(im.crop((i%3*512,i//3*512,i%3*512+512,i//3*512+512)))
    q=max(c.size); s=Image.new('RGBA',(q,q)); s.paste(c,((q-c.width)//2,(q-c.height)//2)); save(s,'ic_'+n,280)
# 碎片：每格置中縮成 128，排回 4x4 一張
im=key(Image.open(f'{S}/bits.png')); sh=Image.new('RGBA',(512,512))
for i in range(16):
    c=trim(im.crop((i%4*256,i//4*256,i%4*256+256,i//4*256+256)),2); c.thumbnail((116,116),Image.LANCZOS)
    sh.paste(c,(i%4*128+(128-c.width)//2,i//4*128+(128-c.height)//2))
save(sh,'bits')
for n in('bg_rug','bg_pond','cover'): Image.open(f'{S}/{n}.png').convert('RGB').save(O+n+'.webp',quality=86,method=6)
Image.open(f'{S}/appicon.png').convert('RGB').resize((512,512),Image.LANCZOS).save(O+'appicon.png',optimize=True)
