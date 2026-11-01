#!/usr/bin/env python
"""把素材整理成可以放进模板的尺寸:图片转 webp、限制最长边、可按比例居中裁切;视频只复制并报告大小。

用法: python prep-assets.py <输出目录> <文件>[=槽位名[@比例]] ...  [--max 1920] [--q 80]
例:   python prep-assets.py out/assets "D:/photos/a.jpg=hero@16:9" "D:/photos/b.png=card-1@4:3" "D:/v/loop.mp4=hero-video"
输出: <输出目录>/<槽位名>.webp(或原扩展名的视频),并打印 JSON:[{slot, file, w, h, kb, from}]
只依赖 Pillow。不改动原文件。
"""
import json
import os
import shutil
import sys

from PIL import Image, ImageOps

VIDEO = {'.mp4', '.webm', '.mov'}


def parse(item):
    # Windows 路径带盘符冒号,所以用 = 和 @ 分隔
    path, slot, ratio = item, None, None
    if '=' in item:
        path, rest = item.rsplit('=', 1)
        slot, _, ratio = rest.partition('@')
    slot = slot or os.path.splitext(os.path.basename(path))[0]
    return path, slot, ratio or None


def crop_to(im, ratio):
    a, b = (float(x) for x in ratio.split(':'))
    target = a / b
    w, h = im.size
    if w / h > target:
        nw = round(h * target)
        return im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    nh = round(w / target)
    return im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))


def main():
    args = sys.argv[1:]
    opts = {'--max': 1920, '--q': 80}
    for k in list(opts):
        if k in args:
            i = args.index(k)
            opts[k] = int(args[i + 1])
            del args[i:i + 2]
    if len(args) < 2:
        sys.exit(__doc__)
    out, items = args[0], args[1:]
    os.makedirs(out, exist_ok=True)

    report = []
    for it in items:
        path, slot, ratio = parse(it)
        ext = os.path.splitext(path)[1].lower()
        if ext in VIDEO:
            dst = os.path.join(out, slot + ext)
            shutil.copyfile(path, dst)
            kb = os.path.getsize(dst) // 1024
            report.append({'slot': slot, 'file': os.path.basename(dst), 'kb': kb, 'from': path,
                           'warn': '视频超过 15MB,建议先压缩' if kb > 15 * 1024 else None})
            continue
        im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
        if ratio:
            im = crop_to(im, ratio)
        im.thumbnail((opts['--max'], opts['--max']))
        dst = os.path.join(out, slot + '.webp')
        im.save(dst, 'WEBP', quality=opts['--q'], method=6)
        report.append({'slot': slot, 'file': os.path.basename(dst), 'w': im.width, 'h': im.height,
                       'kb': os.path.getsize(dst) // 1024, 'from': path})
    print(json.dumps(report, ensure_ascii=False))


if __name__ == '__main__':
    main()
