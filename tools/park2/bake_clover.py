# 新公園：把一叢一叢的幸運草合成兩張大圖（左上、右上），當地面一層（樹會畫在上面）
# 位置來源：tools/park2/clover_src.json；用法 python3 tools/park2/bake_clover.py
import re, json
from PIL import Image
A='assets/park2/'
cl=json.load(open('tools/park2/clover_src.json'))  # 一叢一叢的位置 [名字,x,y,寬,翻面]（島主 12/19 擺的＋右上地毯）
K=2  # 畫成底圖 2 倍（跟高清底圖一樣細）
out={}
for nm,sel in (('clover_tl',lambda o:o[1]<500),('clover_tr',lambda o:o[1]>=500)):
    L=sorted([o for o in cl if sel(o)],key=lambda o:o[2]);boxes=[]
    for o in L:
        im=Image.open(A+o[0]+'.webp');w=o[3]*K;h=round(im.height*w/im.width);x0=o[1]*K-w/2;y0=o[2]*K-h;boxes.append((o,im,w,h,x0,y0))
    X0=min(b[4] for b in boxes);Y0=min(b[5] for b in boxes);X1=max(b[4]+b[2] for b in boxes);Y1=max(b[5]+b[3] for b in boxes)
    cv=Image.new('RGBA',(round(X1-X0),round(Y1-Y0)))
    for o,im,w,h,x0,y0 in boxes:
        t=im.convert('RGBA').resize((round(w),h),Image.LANCZOS)
        if len(o)>4 and o[4]:t=t.transpose(Image.FLIP_LEFT_RIGHT)
        cv.alpha_composite(t,(round(x0-X0),round(y0-Y0)))
    cv.save(A+nm+'.webp',quality=88,method=6)
    out[nm]=[round((X0+X1)/2/K),round(Y1/K),round((X1-X0)/K)];print(nm,len(L),'叢',cv.size,out[nm])
json.dump(out,open('tools/park2/clover.json','w'))
