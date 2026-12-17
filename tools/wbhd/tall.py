# v8.57 太矮的護牆板加高：找中間「上下都一樣」的一段（每排跟下一排差最少），只把那段拉長，花樣不會變形
# 用法：python3 tools/wbhd/tall.py <原圖> <輸出> <目標高>
import sys,numpy as np;from PIL import Image
def tall(im,T):
  a=np.asarray(im.convert('RGB')).astype(float);h=a.shape[0];d=np.abs(np.diff(a,axis=0)).mean((1,2));L=max(6,h//10)
  best=min(range(int(h*.2),int(h*.85)-L),key=lambda i:d[i:i+L].sum())
  band=im.crop((0,best,im.width,best+L)).resize((im.width,L+T-h),Image.BILINEAR)
  o=Image.new(im.mode,(im.width,T));o.paste(im.crop((0,0,im.width,best)),(0,0));o.paste(band,(0,best));o.paste(im.crop((0,best+L,im.width,h)),(0,best+L+T-h));return o,best,L
if __name__=='__main__':
  o,b,L=tall(Image.open(sys.argv[1]),int(sys.argv[3]));o.save(sys.argv[2]);print(sys.argv[2],'band',b,L)
