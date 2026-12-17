# v8.57 護牆板變清楚：EDSR ×2（opencv-contrib 4.10 的 dnn_superres，模型 EDSR_x2.pb 從 github Saafke/EDSR_Tensorflow 下載）＋銳化
# 用法：python3 tools/wbhd/up.py <EDSR_x2.pb> <代號清單.json>  → 直接覆蓋 assets/mh/<代號>.webp（變 2 倍大；遊戲照 D.WBH 原本高度畫）
import cv2,numpy as np,json,sys,os;from PIL import Image,ImageFilter
sr=cv2.dnn_superres.DnnSuperResImpl_create();sr.readModel(sys.argv[1]);sr.setModel('edsr',2)
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../assets/mh/')
for k in json.load(open(sys.argv[2])):
  im=Image.open(A+k+'.webp')
  if max(im.size)>600:print('skip(已經放大過)',k);continue
  rgb=np.ascontiguousarray(np.asarray(im.convert('RGB'))[:,:,::-1])
  E=Image.fromarray(sr.upsample(rgb)[:,:,::-1].copy()).filter(ImageFilter.UnsharpMask(1.6,70,2))
  if im.mode=='RGBA':E.putalpha(im.getchannel('A').resize(E.size,Image.LANCZOS))
  E.save(A+k+'.webp',quality=92,method=6);print(k,im.size,'→',E.size,flush=True)
