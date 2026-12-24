# Novu® London · Scroll-Orbit Fashion Landing

来源:用户粘贴的设计提示词「Novu® London — full recreation brief」。素材和 VirtualFit 是同一位 Higgsfield 作者(`user_38xzZboKViGWJOttwIXH07lWA1P`)。用户 2026-11-22 确认狐狸视频可以使用;图片按该作者素材的决定可免费使用,暂时外链原地址。不是 site-to-template 抽取,没有原站可对照打分。
生成:2026-11-22

## 上传

运行 GitHub Actions 的「Upload template」工作流,输入 `novu-london-fashion-20261122`,会建成草稿,到 /admin/templates 检查后再发布。行业整站模板 · 电商。源码语言 html:`App.html` 和 `preview.html` 是同一个文件(视频地址指向原作者 cloudfront,单独打开也能用)。

预览用 `preview.zip`:`index.html` + `novu-fox-orbit-720p.mp4`(原视频,一字节未改)。`index.html` 就是 `preview.html`,只把 `VIDEO` 改成相对路径 `novu-fox-orbit-720p.mp4`。上传后 zip 存成 `source-<t>.zip`,解锁的访客在详情页点「下载」就拿到页面和视频;解压到 `site-<t>/` 做在线预览,视频走我们自己的存储,不再外链。改了 `preview.html` 后要重新打 zip(见下方「重新打包」)。

## 和原提示词的差别(都已写进 prompt.md)

1. 加了 EN / 中文 切换(第 5、11、13 节):电脑上放在顶栏「VIEW MARKETPLACE」左边,滚动后仍然显示;手机上放在菜单按钮左边;字典 53 条;中文用 Noto Sans SC
2. 字体改用 Google Fonts 链接(Archivo 带宽度轴、Outfit、Noto Sans SC),不自托管、不内嵌 base64
3. NOVUBAR 的停靠点限制在最大滚动距离以内(第 6 节)。原写法里「合作伙伴」停靠点在页面最底之下,按到底后一直停在原地,回不到顶部
4. 视频管线全部失败时(没有 requestVideoFrameCallback、备用视频出错、20 秒还没拿到第一帧),改为显示两张静态图(第 8 节第 8 步),不会一直是空白底色
5. 「PLAY TRAILER」原文没写行为,这里让它在 6 秒内滚完整个环绕镜头(第 5 节)
6. 手机上:面板标题允许换行(「STREETWEAR, BUT」在 390 宽放不下);® 用负边距抵消词间空格;「NVU0023.」标签上移到 bottom 76px,不被 NOVUBAR 挡住
7. 清晰度(第 8 节 Rendering):目标帧取整,播放头停下时总是落在单帧上,不再停在两帧之间、一直叠着两张半透明的画面;画布按 devicePixelRatio 最高 2 绘制并用 `imageSmoothingQuality: "high"`;缓存帧 JPEG 质量 .88 → .95。按屏幕截图在 1440×900、2 倍像素下测拉普拉斯方差(数值越大越清楚):原来停在两帧之间的位置提高 54–62%(38.69 帧 2.4 → 3.9,172.24 帧 4.8 → 7.4),原本就停在整帧的位置基本不变(0–8%),剩下的软是 720p 片源本身
8. 字标适配在 `document.fonts` 的 loadingdone 事件里再跑一次,防止 Archivo 宽度轴晚到时间距算错

## 重新打包

```bash
python3 - <<'EOF'
import re, zipfile
t = "template-inbox/novu-london-fashion-20261122"
html = re.sub(r'const VIDEO="[^"]+";', 'const VIDEO="novu-fox-orbit-720p.mp4";', open(f"{t}/preview.html", encoding="utf8").read())
with zipfile.ZipFile(f"{t}/preview.zip", "w") as z:
    z.writestr("index.html", html, compress_type=zipfile.ZIP_DEFLATED)
    z.write("<视频路径>", "novu-fox-orbit-720p.mp4", compress_type=zipfile.ZIP_STORED)
EOF
```

视频原地址见 prompt.md 第 1 节。

## 素材

视频放在我们自己的存储(preview.zip 里),用户 2026-11-22 要求它作为资源供下载。三张图仍外链 `images.higgs.ai`,原作者删掉后手机版和失败兜底只剩底色。

| 素材 | 用途 |
|---|---|
| 场景视频 mp4(10 秒,241 帧,8.6MB) | 电脑上滚动控制的背景 |
| Hero 静态图、Story 静态图 | 手机、减少动态效果、视频失败时 |
| 合作伙伴拼图(3×2) | 六张卡片用 background-position 裁出 |

## 验收记录(本机 Chromium 无头,按线上 `/files` 的 CSP `sandbox allow-scripts` 起本地服务测)

- 电脑 1440×900:2.4 秒显示第一帧,约 15 秒缓存完 241 帧;没有请求两张静态图;控制台无报错
- 滚动:舞台 25% / 50% / 75% / 100% 时播放头分别在 60 / 120 / 180 / 240 帧;75% 时面板 01 在右侧显示(镜头在侧面走路),100% 时面板 02 在左侧显示(正面全身)
- 字标:Novu 53→515、® 533→603、LONDON 650→1380(包含最后一个字母后的负字距,实际字墨到 1387)
- NOVUBAR:点三次到 918 / 2115 / 3549(底),再按空格回到 0、再按到 918
- 中文:顶栏、正文、面板、菜单都切成中文,字标保持英文
- 手机 390×844:各段竖排,横向无溢出(scrollWidth 390,中英文都测过),只加载静态图、不请求视频
- 减少动态效果:显示静态图,`document.getAnimations()` 为 0
- 封面:make-cover.mjs 截 1440×900 首屏(视频第一帧淡入后)→ 1200×750 webp
- 没有 compare.js 分数:不是从网址抽取的,没有原站数据

