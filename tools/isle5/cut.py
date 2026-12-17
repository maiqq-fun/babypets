# 切透明底素材表：alpha>60＋膨脹 6 格找連通塊，照閱讀順序存成 out/<名字>_NN.png
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
def cut(path,name,out,minarea=400):
    im=Image.open(path).convert('RGBA');a=np.array(im)
    m=a[:,:,3]>60;lab,n=nd.label(nd.binary_dilation(m,iterations=6))
    boxes=[]
    for i,s in enumerate(nd.find_objects(lab)):
        if (s[0].stop-s[0].start)*(s[1].stop-s[1].start)<minarea:continue
        boxes.append(s)
    # 閱讀順序：先照列（中心 y 分群）再照 x
    boxes.sort(key=lambda s:(s[0].start+s[0].stop)/2)
    rows=[];
    for s in boxes:
        cy=(s[0].start+s[0].stop)/2
        if rows and abs(cy-rows[-1][0])<(s[0].stop-s[0].start)*.5:rows[-1][1].append(s)
        else:rows.append([cy,[s]])
    os.makedirs(out,exist_ok=True);k=0;L=[]
    for _,r in rows:
        for s in sorted(r,key=lambda s:s[1].start):
            c=im.crop((s[1].start,s[0].start,s[1].stop,s[0].stop))
            c.save(f'{out}/{name}_{k:02d}.png');L.append((k,c.size));k+=1
    return L
if __name__=='__main__':
    print(cut(sys.argv[1],sys.argv[2],sys.argv[3]))
