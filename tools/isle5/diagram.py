# 小島 ABBC 示意圖（12/17）：python3 tools/isle5/diagram.py 輸出路徑
import sys, math
from PIL import Image, ImageDraw, ImageFont
W, H = 300, 600; N = 4; PAD = 70; TOP = 70
F = ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc', 22)
FS = ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc', 16)
img = Image.new('RGB', (W*N + PAD*2 + 120, H + TOP + 90), (255, 251, 242))
d = ImageDraw.Draw(img)
SKY, GR, CL, SEA = .33, .72, .80, 1.0  # 天空到 33%、草地到 72%、山壁到 80%、海到底
def hill(xg):  # 整條島共用的山頂線（左右接得起來）
    return SKY + .025*math.sin(xg/170) + .012*math.sin(xg/57)
TOTAL = W*N
for p, name in enumerate('ABBC'):
    x0 = PAD + p*W
    for x in range(W):
        xg = p*W + x; X = x0 + x
        # 島尾：A 左邊、C 右邊慢慢降成沙灘
        t = 1.0
        if name == 'A': t = min(1, x/(W*.75))
        if name == 'C': t = min(1, (W-x)/(W*.75))
        t = t*t*(3-2*t)
        sea = CL*H
        top = (hill(xg)*t + (CL-.04)*(1-t))*H   # 草地上緣：島尾往下降
        cliffTop = (GR*t + (CL-.02)*(1-t))*H     # 山壁上緣
        for y in range(H):
            Y = TOP + y
            if y < top: c = (150, 205, 245) if y > .2*H else (125, 190, 240)
            elif y < cliffTop: c = (120, 190, 80) if t > .15 else (235, 215, 160)
            elif y < sea: c = (150, 120, 95) if t > .15 else (235, 215, 160)
            else: c = (70, 185, 215)
            d.point((X, Y), c)
        if t > .15:  # 草地中間一點陰影＝丘陵
            pass
    d.rectangle([x0, TOP, x0+W-1, TOP+H-1], outline=(120, 100, 80), width=2)
    d.text((x0+W/2, TOP-40), name, font=F, fill=(90, 60, 40), anchor='mm')
    sub = {'A': '左邊島尾', 'B': '中間（可重複）', 'C': '右邊島尾'}[name]
    d.text((x0+W/2, TOP-14), sub, font=FS, fill=(140, 110, 90), anchor='mm')
    if name == 'A': d.text((x0+60, TOP+CL*H-30), '沙灘', font=FS, fill=(120, 90, 50), anchor='mm')
    if name == 'C': d.text((x0+W-60, TOP+CL*H-30), '沙灘', font=FS, fill=(120, 90, 50), anchor='mm')
# 右邊比例尺
rx = PAD + W*N + 15
for a, b, lab in [(0, SKY, '天空 0～33%\n（山頂起伏 31～35%）'), (SKY, GR, '草地 33～72%\n（房子放這）'),
                  (GR, CL, '山壁 72～80%'), (CL, 1, '海 80～100%')]:
    y0, y1 = TOP + a*H, TOP + b*H
    d.line([rx, y0, rx, y1], fill=(90, 60, 40), width=2); d.line([rx-5, y0, rx+5, y0], fill=(90, 60, 40), width=2)
    d.multiline_text((rx+10, (y0+y1)/2), lab, font=FS, fill=(90, 60, 40), anchor='lm')
d.text((PAD, TOP+H+30), '接縫處（每條虛線）：山頂線、山壁上下緣、海平面都要在同一個高度', font=FS, fill=(160, 60, 60))
for p in range(1, N):
    x = PAD + p*W
    for y in range(TOP, TOP+H, 12): d.line([x, y, x, y+6], fill=(200, 60, 60), width=2)
img.save(sys.argv[1])
