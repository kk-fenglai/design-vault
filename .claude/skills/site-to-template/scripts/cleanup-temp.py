"""清理本次运行留下的临时图片。什么时候跑见 SKILL.md「质量关卡」第 5 条。

只删两处、只删本次运行之后新建的图片:
  1. 会话 scratchpad(含 site-capture/、assets-pick/、3d-capture/ 和根目录散图)
  2. front_end/.playwright-mcp/(Playwright 工具自动存的截图)
另外整个删除 scratchpad/site-capture/{domain}/(原站截图和 JSON)。
不碰:输出目录 template-inbox、design-vault、用户自己的文件夹、浏览器配置(chrome-profile)、测试样本(fixtures)、
      本次运行开始之前就存在的文件。

用法:
  python cleanup-temp.py <scratchpad> <domain>            # 删除
  python cleanup-temp.py <scratchpad> <domain> --dry-run  # 只列出,不删
起点标记 <scratchpad>/.s2t-run-<domain> 在第 1 步开始时创建;没有标记就只删 site-capture/{domain}/,其他不动。
"""
import os
import shutil
import sys

IMAGE_EXT = {'.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'}
SKIP_DIRS = {'chrome-profile', 'fixtures'}
PLAYWRIGHT_DIR = 'C:/Users/davin/OneDrive/Desktop/front_end/.playwright-mcp'


def new_images(root, since):
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in filenames:
            path = os.path.join(dirpath, name)
            if os.path.splitext(name)[1].lower() in IMAGE_EXT and os.path.getmtime(path) >= since:
                yield path


def main():
    # Windows 控制台默认 cp1252/gbk,打印中文路径会报错
    sys.stdout.reconfigure(encoding='utf-8')
    args =[a for a in sys.argv[1:] if not a.startswith('--')]
    dry = '--dry-run' in sys.argv
    if len(args) != 2:
        print(__doc__)
        sys.exit(1)
    scratchpad, domain = args
    marker = os.path.join(scratchpad, f'.s2t-run-{domain}')
    capture = os.path.join(scratchpad, 'site-capture', domain)

    targets = []
    if os.path.exists(marker):
        since = os.path.getmtime(marker)
        for root in (scratchpad, PLAYWRIGHT_DIR):
            if os.path.isdir(root):
                targets += [p for p in new_images(root, since) if not p.startswith(capture)]
    else:
        print(f'没有起点标记 {marker},只清理 site-capture/{domain}/')

    size = sum(os.path.getsize(p) for p in targets)
    if os.path.isdir(capture):
        for dp, _, fs in os.walk(capture):
            size += sum(os.path.getsize(os.path.join(dp, f)) for f in fs)

    for p in targets:
        print(('将删除 ' if dry else '删除 ') + p)
    if os.path.isdir(capture):
        print(('将删除目录 ' if dry else '删除目录 ') + capture)
    if not dry:
        for p in targets:
            os.remove(p)
        if os.path.isdir(capture):
            shutil.rmtree(capture)
        if os.path.exists(marker):
            os.remove(marker)
    print(f'{"预计" if dry else "已"}清理图片 {len(targets)} 张 + site-capture 目录,约 {size / 1048576:.1f} MB')


main()
