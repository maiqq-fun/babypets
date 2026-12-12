# v6.38：豪宅門牌換色（同一款 sign_mh，只換金色外框，中間奶油色寫字板不動）
# 用法：python3 tools/signcolor/recolor.py 名字 色相(0~360) 彩度倍數 明度倍數 [輸出資料夾]
import sys,colorsys,numpy as np
from PIL import Image
def recolor(src,hue,sat,val):
    im=np.asarray(Image.open(src).convert('RGBA')).astype(np.float32)/255
    rgb=im[...,:3];mx=rgb.max(-1);mn=rgb.min(-1);s=np.where(mx>0,(mx-mn)/np.maximum(mx,1e-6),0)
    # 外框＝彩度高的金色／橘色；寫字板（淡奶油）彩度低，用 smoothstep 漸變避免邊緣斷層
    w=np.clip((s-.22)/.18,0,1);w=w*w*(3-2*w)
    H,S,V=np.vectorize(colorsys.rgb_to_hsv)(rgb[...,0],rgb[...,1],rgb[...,2])
    # 原圖橘（皇冠裡、陰影）跟黃差約 15°，保留相對色相
    dh=(H-45/360);H2=(hue/360+dh*.8)%1;S2=np.clip(S*sat,0,1);V2=np.clip(V*val,0,1)
    r,g,b=np.vectorize(colorsys.hsv_to_rgb)(H2,S2,V2);new=np.stack([r,g,b],-1)
    out=rgb*(1-w[...,None])+new*w[...,None]
    return Image.fromarray((np.concatenate([out,im[...,3:]],-1)*255).round().astype(np.uint8),'RGBA')
if __name__=='__main__':
    n,h,s,v=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),float(sys.argv[4]);d=sys.argv[5] if len(sys.argv)>5 else 'assets'
    recolor('assets/sign_mh.webp',h,s,v).save(f'{d}/sign_{n}.webp',quality=92);print('ok',n)
