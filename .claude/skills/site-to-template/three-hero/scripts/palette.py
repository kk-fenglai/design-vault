#!/usr/bin/env python
"""从截图里取主色:按面积排序的色板 + 背景色(边框最常见的颜色)。

用法: python palette.py <image> [--box x,y,w,h] [--k 8]
输出 JSON:{"background": "#rrggbb", "colors": [{"hex": "#rrggbb", "share": 0.31}, ...]}
share 是去掉背景色后的面积占比。只依赖 Pillow。
"""
import argparse
import json
from collections import Counter

from PIL import Image


def hexof(rgb):
    return '#%02x%02x%02x' % tuple(rgb[:3])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('image')
    ap.add_argument('--box', help='x,y,w,h 裁剪区域(像素)')
    ap.add_argument('--k', type=int, default=8)
    a = ap.parse_args()

    im = Image.open(a.image).convert('RGB')
    if a.box:
        x, y, w, h = map(int, a.box.split(','))
        im = im.crop((x, y, x + w, y + h))
    im.thumbnail((400, 400))
    q = im.quantize(colors=a.k + 4, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()
    W, H = q.size
    px = q.load()

    edge = Counter()
    for x in range(W):
        edge[px[x, 0]] += 1
        edge[px[x, H - 1]] += 1
    for y in range(H):
        edge[px[0, y]] += 1
        edge[px[W - 1, y]] += 1
    bg = edge.most_common(1)[0][0]

    counts = Counter(q.get_flattened_data() if hasattr(q, 'get_flattened_data') else q.getdata())
    total = sum(n for i, n in counts.items() if i != bg) or 1
    colors = [{'hex': hexof(pal[i * 3:i * 3 + 3]), 'share': round(n / total, 3)}
              for i, n in counts.most_common() if i != bg][:a.k]
    print(json.dumps({'background': hexof(pal[bg * 3:bg * 3 + 3]), 'colors': colors}, ensure_ascii=False))


if __name__ == '__main__':
    main()
