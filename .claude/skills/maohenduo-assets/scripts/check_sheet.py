#!/usr/bin/env python3
"""檢查 GPT 畫好的素材圖能不能用：背景、有幾個、有沒有切到、有沒有綠邊，並存一張疊在深紫／白底的預覽。

用法：python3 check_sheet.py 圖.png [更多圖…] [--expect 12] [--ratio 寬÷高] [--out 預覽資料夾]
需要 numpy、pillow、scipy。「要重畫」＝這張不能用（結束代碼 1）；「看一下」＝用眼睛確認，不一定有問題。
"""
import argparse, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage


def background(a):
    """回傳 (背景種類, 去背後的透明度 0~1)"""
    h, w = a.shape[:2]
    pts = [(1, 1), (1, w - 2), (h - 2, 1), (h - 2, w - 2), (1, w // 2), (h - 2, w // 2), (h // 2, 1), (h // 2, w - 2)]
    px = np.array([a[y, x] for y, x in pts]).astype(int)
    al = a[..., 3] / 255
    if (px[:, 3] < 30).sum() >= 5:
        return '透明', al
    r, g, b = (a[..., i].astype(int) for i in range(3))
    if ((px[:, 1] - np.maximum(px[:, 0], px[:, 2])) > 70).sum() >= 5:
        return '綠底', np.clip((150 - (g - np.maximum(r, b))) / 90, 0, 1)
    if ((np.minimum(px[:, 0], px[:, 2]) - px[:, 1]) > 70).sum() >= 5:
        return '洋紅底', np.clip((150 - (np.minimum(r, b) - g)) / 90, 0, 1)
    return '實色底', None


def check(path, expect, ratio, out):
    im = Image.open(path).convert('RGBA')
    a = np.array(im)
    h, w = a.shape[:2]
    bad, warn = [], []
    kind, al = background(a)
    print(f'\n== {os.path.basename(path)}  {w}×{h}  背景：{kind}')
    if al is None:
        print('  [要重畫] 背景不是透明、綠底或洋紅底（可能是白底或畫上去的假棋盤格）')
        return False
    m = al > .5
    if not m.any():
        print('  [要重畫] 整張是空的')
        return False
    lab, n = ndimage.label(m)
    size = ndimage.sum(m, lab, range(1, n + 1))
    big = [i for i in range(n) if size[i] >= size.max() * .2]
    boxes = ndimage.find_objects(lab)
    print(f'  主體 {len(big)} 個，零星小塊 {n - len(big)} 個')
    if expect and len(big) != expect:
        warn.append(f'應該有 {expect} 個，數到 {len(big)} 個：看預覽有沒有少畫。只是靠太近的話，切圖工具通常切得開，切不開才重畫')
    if kind == '透明':
        cut = [i for i in big if boxes[i][0].start <= 3 or boxes[i][1].start <= 3 or boxes[i][0].stop >= h - 3 or boxes[i][1].stop >= w - 3]
        if cut and len(big) > 1:
            warn.append(f'{len(cut)} 個碰到圖的邊緣，看預覽有沒有被切到，真的切到才重畫')
        elif cut:
            warn.append('貼到圖的邊緣，看預覽確認沒被切到')
        haze = ((al > .02) & (al < .3) & ~ndimage.binary_dilation(m, iterations=6)).mean()
        if haze > .003:
            warn.append(f'背景有淡淡的髒霧（{haze:.1%}）：切圖時把透明度低的丟掉（參考 tools/bb49/cut.py 的 TH）')
    if expect and len(big) == expect and len(big) > 1:
        hs = sorted(boxes[i][0].stop - boxes[i][0].start for i in big)
        print(f'  主體高度 {hs[0]}～{hs[-1]} 像素')
    # 綠邊：只看輪廓最外圈
    edge = m & ~ndimage.binary_erosion(m, iterations=3)
    c = a[..., :3].astype(int)
    green = (c[..., 1] - np.maximum(c[..., 0], c[..., 2]))[edge] > 45
    if kind == '透明' and green.mean() > .03:
        warn.append(f'輪廓有 {green.mean():.0%} 偏綠：如果東西本來不是綠色，就是綠邊沒去乾淨')
    ys, xs = np.where(m)
    ar = (xs.max() - xs.min() + 1) / (ys.max() - ys.min() + 1)
    if len(big) == 1:
        print(f'  寬÷高 = {ar:.4f}')
        if ratio and abs(ar / ratio - 1) > .02:
            bad.append(f'比例跑掉：應該 {ratio}，差 {abs(ar / ratio - 1):.1%}')
        if max(xs.max() - xs.min(), ys.max() - ys.min()) < 700:
            warn.append('東西不到 700 像素，可能會糊')
    if out:
        os.makedirs(out, exist_ok=True)
        rgb = c.copy()
        if kind == '綠底':
            rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]) + 8)
        q = Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA')
        k = min(1, 900 / max(w, h))
        q = q.resize((max(1, round(w * k)), max(1, round(h * k))), Image.LANCZOS)
        p = Image.new('RGB', (q.width * 2, q.height), '#ffffff')
        p.paste('#3c2a55', (0, 0, q.width, q.height))
        p.paste(q, (0, 0), q)
        p.paste(q, (q.width, 0), q)
        f = os.path.join(out, os.path.splitext(os.path.basename(path))[0] + '_預覽.png')
        p.save(f)
        print('  預覽：' + f)
    for t in bad:
        print('  [要重畫] ' + t)
    for t in warn:
        print('  [看一下] ' + t)
    if not bad and not warn:
        print('  自動檢查沒問題（畫風、手腳、姿勢還是要用眼睛看預覽）')
    return not bad


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('files', nargs='+')
    p.add_argument('--expect', type=int, help='應該有幾個主體')
    p.add_argument('--ratio', type=float, help='重畫時原圖的寬÷高（誤差 2%% 以內）')
    p.add_argument('--out', help='預覽圖存放資料夾')
    o = p.parse_args()
    sys.exit(0 if all([check(f, o.expect, o.ratio, o.out) for f in o.files]) else 1)
