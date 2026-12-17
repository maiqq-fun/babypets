# v8.45：現有家具換色做變化款（島主 12/17 選：先用現有圖換色）
# 只換「主色」那一段色相（離主色 ±HW 度以內、有彩度的像素），奶油白、木頭、黃花、綠葉都不動
# 用法：python3 tools/recolor/var.py [輸出資料夾]   → 照 VARS 產生 assets/mh/<新代號>.webp
import sys,json,numpy as np
from PIL import Image
def hsv(rgb):
    mx=rgb.max(-1);mn=rgb.min(-1);d=mx-mn;h=np.zeros_like(mx)
    r,g,b=rgb[...,0],rgb[...,1],rgb[...,2];m=d>1e-6
    i=m&(mx==r);h[i]=((g-b)[i]/d[i])%6
    i=m&(mx==g)&~(mx==r);h[i]=(b-r)[i]/d[i]+2
    i=m&(mx==b)&~(mx==r)&~(mx==g);h[i]=(r-g)[i]/d[i]+4
    return h*60,np.where(mx>0,d/np.maximum(mx,1e-6),0),mx
def rgbof(h,s,v):
    h=(h%360)/60;i=np.floor(h);f=h-i;p=v*(1-s);q=v*(1-s*f);t=v*(1-s*(1-f));i=i.astype(int)%6
    out=np.stack([np.choose(i,[v,q,p,p,t,v]),np.choose(i,[t,v,v,q,p,p]),np.choose(i,[p,p,t,v,v,q])],-1);return out
def domhue(h,s,a):
    m=(s>.18)&(a>.5);hist,_=np.histogram(h[m],bins=72,range=(0,360),weights=s[m]);k=np.convolve(np.r_[hist[-2:],hist,hist[:2]],np.ones(5),'valid');return (np.argmax(k)+.5)*5
def recolor(src,hue,sm=1,vm=1,HW=38,base=None):
    im=np.asarray(Image.open(src).convert('RGBA')).astype(np.float32)/255;rgb=im[...,:3];a=im[...,3]
    h,s,v=hsv(rgb);h0=base if base is not None else domhue(h,s,a)
    dh=((h-h0+180)%360)-180;w=np.clip((HW-abs(dh))/12,0,1)*np.clip((s-.06)/.1,0,1);w=w*w*(3-2*w)
    H2=hue+dh*.7;S2=np.clip(s*sm,0,1);V2=np.clip(v*vm,0,1);new=rgbof(H2,S2,V2)
    out=rgb*(1-w[...,None])+new*w[...,None]
    return Image.fromarray((np.concatenate([out,a[...,None]],-1)*255).round().astype(np.uint8),'RGBA'),h0
C={'m':(158,.85,1.0,'薄荷'),'b':(208,.9,1.0,'天空藍'),'l':(268,.8,1.0,'薰衣草'),'c':(30,.75,.96,'焦糖'),'k':(22,.9,.55,'巧克力')}
# [原本代號, 名字裡要換掉的顏色字, 這次要的顏色]
BASE=[('bn_04',None,'mblc'),('bd_19',None,'mbl'),('pbd_01',340,'mblk'),('lt_01',None,'mblc'),('bf_01',None,'mbl'),('fc_06',None,'mb'),('rug_05',None,'mblc')]   # 第二欄＝主色色相（None＝自動找）
NM={'bn_04':'熊熊懶骨頭','bd_19':'貓咪床','pbd_01':'甜甜圈睡窩','lt_01':'貓耳貓砂屋','bf_01':'貓掌大沙發','fc_06':'單人沙發','rug_05':'小花地毯'}
if __name__=='__main__':
    d=sys.argv[1] if len(sys.argv)>1 else 'assets/mh';L=[]
    for b,bh,cs in BASE:
        for c in cs:
            hue,sm,vm,cn=C[c];im,h0=recolor(f'assets/mh/{b}.webp',hue,sm,vm,HW=30 if bh else 38,base=bh);nid=f'{b}{c}';im.save(f'{d}/{nid}.webp',quality=90,method=6);L.append([nid,b,cn+NM[b]])
        print(b,'主色',h0)
    json.dump(L,open('tools/recolor/vars.json','w'),ensure_ascii=False);print(len(L))
