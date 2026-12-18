# 12/18 島主新增：沙發 sf2_01～14、電視牆 tvw_01～02、茶几 ctb_01～05（打叉的不做）：python3 tools/new8/cut.py
# 底圖透明但四周有很多白／黃雜點 → 每格 alpha>200、縮 5 格只留最大一塊、再長回來（雜點黏不上）
import numpy as np,json;from PIL import Image;from scipy import ndimage as nd
AR={}
def cut(src,cells):
    a=np.array(Image.open(src).convert('RGBA'))
    for nm,(x0,y0,x1,y1) in cells:
        c=a[y0:y1,x0:x1].copy();m=c[:,:,3]>200
        core=nd.binary_erosion(m,iterations=5);lab,n=nd.label(core);sz=nd.sum(core,lab,range(1,n+1))
        keep=nd.binary_dilation(lab==(np.argmax(sz)+1),iterations=6)&(c[:,:,3]>40);keep=nd.binary_fill_holes(keep)
        c[:,:,3]=np.where(keep,np.maximum(c[:,:,3],0),0);ys,xs=np.where(keep);c=c[ys.min():ys.max()+1,xs.min():xs.max()+1]
        o=Image.fromarray(c);o=o.resize((400,round(400*o.height/o.width)),Image.LANCZOS);o.save(f'assets/mh/{nm}.webp',quality=90)
        AR[nm]=round(o.width/o.height,4);print(nm,o.size)
W=307
cut('tools/new8/sheet_a.png',[(f'sf2_{i+1:02d}',(i%5*W,40 if i<5 else 270,(i%5+1)*W,265 if i<5 else 455)) for i in range(10)]+[('tvw_01',(0,470,W,750)),('tvw_02',(3*W,470,4*W,750))])
cut('tools/new8/sheet_b.png',[(f'sf2_{i+10:02d}',(i*W,90,(i+1)*W,335)) for i in range(1,5)]+[(f'ctb_{i+1:02d}',(i*W,730,(i+1)*W,930)) for i in range(5)])
json.dump(AR,open('tools/new8/ar.json','w'))
