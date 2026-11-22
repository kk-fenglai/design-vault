# VirtualFit · Spatial Try-On Hero

来源:用户粘贴的设计提示词「VirtualFit: Spatial Try-On Arc」。用户确认提示词和素材可免费使用(2026-11-22)。不是 site-to-template 抽取,没有原站可对照打分。
生成:2026-11-22

## 上传

运行 GitHub Actions 的「Upload template」工作流,输入 `virtualfit-tryon-hero-20261122`,会建成草稿,到 /admin/templates 检查后再发布。功能区模板 · Hero 首屏。源码语言 html:`App.html` 和 `preview.html` 是同一个文件。

## 和原提示词的差别(都已写进 prompt.md)

1. 加了 EN / 中文 切换(第 4.11、9、10 节):电脑上放右上角,手机上放分类标签下方;字典 40 条;中文正文用 Noto Sans SC
2. 每帧的平滑系数改成按时间折算(第 5 节开头):`1 − (1 − k)^(Δt/16.67ms)`。60Hz 下和原值完全相同,120Hz 屏幕不会快一倍,卡顿的机器也不会变慢。本机没有显卡,无头浏览器只有 5–7 帧每秒,按原写法换一件衣服要约 10 秒,改后 2 秒内完成
3. 扫描网格用人物图做遮罩(第 4.7 节),横纹只落在人物身上,不会把背后的房间也罩一块方形条纹
4. 删掉了「standalone 版内嵌 base64 字体」那句,统一用 Google Fonts 链接
5. 顶部标签原来是 Tops / Bottoms / Outerwear / Shoes / Accessories,和五件上衣对不上,点了也只是绕一圈回到同一件。改成每件衣服一个标签(T-shirts、Sweaters、Shirts、Hoodies、Ringer Tees),点哪个就转到哪件,用方向键、拖动换衣服时标签也跟着走(第 4.4 节、第 8 节)

## 素材

三张图都外链原作者的地址(`images.higgs.ai` 转 cloudfront),用户决定暂时不转存。原作者删图后,背景、人物和衣服都会消失,只剩 `#e9e4dc` 底色。

| 变量 | 内容 |
|---|---|
| `--room` | 北欧风客厅,16:9 |
| `--model` | 同一男模五套衣服并排,透明底,2688×1520 |
| `--garm` | 六件隐形人台衣服,3×2,透明底(第六件藏青 T 恤不用) |

## 验收记录

- 1440×900、390×844 截图:布局与提示词一致,手机无横向溢出(scrollWidth 390),控制台无报错
- 交互:方向键 ×2 → Linen Shirt;拖动 300px + 甩动 → Grey Hoodie;点「Hoodies」标签 → 转到 Grey Hoodie,依次点五个标签都对上;按方向键后标签跟到「Sweaters」;切中文 → `<html lang="zh-CN">`、标题、卡片、购买卡、光标文字都变中文
- 扫描:暂停在 480ms 截图,线上方已是连帽衫、下方仍是 T 恤,网格只在人物身上
- 减少动态效果:换装立即完成,`document.getAnimations()` 为 0,intro 直接为 1
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp
- 没有 compare.js 分数:不是从网址抽取的,没有原站数据
