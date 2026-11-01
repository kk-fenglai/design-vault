#!/usr/bin/env python
"""把几张图拼成一行对比图,每张上方标注文字,统一高度。

用法: python sheet.py <out.png> <img>[:标签] <img>[:标签] ... [--height 480]
例:   python sheet.py cmp.png ref.png:原站 az-45.png:重建
只依赖 Pillow。标签用默认字体,中文可能显示为方块,标签尽量用英文或数字。
"""
import sys

from PIL import Image, ImageDraw


def main():
    args = sys.argv[1:]
    height = 480
    if '--height' in args:
        i = args.index('--height')
        height = int(args[i + 1])
        del args[i:i + 2]
    if len(args) < 2:
        sys.exit(__doc__)
    out, items = args[0], args[1:]

    tiles = []
    for it in items:
        # Windows 路径带盘符冒号,只按最后一个冒号拆,且冒号后不能是路径分隔符
        path, label = it, ''
        j = it.rfind(':')
        if j > 1 and '/' not in it[j:] and '\\' not in it[j:]:
            path, label = it[:j], it[j + 1:]
        im = Image.open(path).convert('RGB')
        im = im.resize((round(im.width * height / im.height), height))
        tiles.append((im, label))

    bar, gap = 28, 8
    W = sum(t[0].width for t in tiles) + gap * (len(tiles) + 1)
    sheet = Image.new('RGB', (W, height + bar + gap * 2), (245, 243, 236))
    d = ImageDraw.Draw(sheet)
    x = gap
    for im, label in tiles:
        d.rectangle([x, gap, x + im.width, gap + bar], fill=(38, 42, 46))
        d.text((x + 8, gap + 8), label, fill=(255, 255, 255))
        sheet.paste(im, (x, gap + bar))
        x += im.width + gap
    sheet.save(out)
    print(out)


if __name__ == '__main__':
    main()
