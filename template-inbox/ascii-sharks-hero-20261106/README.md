# Undertow · Monochrome Pixel Shark Hero / Undertow · 黑白像素鲨鱼首屏

来源:https://github.com/stackedlol/ascii-sharks(MIT,Copyright (c) 2026 drewdi,commit a0074c1)
生成:2026-11-06,手动制作(不是 site-to-template 的视觉重建:用户确认直接使用 MIT 源码,并要求白底、无字符、无彩色)

## 和原项目、普通模板的区别

- 引擎五个文件合并进 App.tsx,只删了文件之间的 import 行。**模拟部分(math / species / world / engine)原样不动**,只改了 renderer 的画法:
  - 背景白色,格子线 rgba(0,0,0,0.05)
  - 鲨鱼只画中性浅灰方块(#9a9a9a–#ececec),眼睛 #4a4a4a;**不画字符**,去掉彩色点缀和各品种的色调
  - 鱼群画成灰色短横(fillRect),不用 "-" 字符
  - 去掉尾迹小点和吃鱼闪点
  - 画布上已没有任何 fillText 调用
- MIT 版权与许可全文保留在 App.tsx 和 preview.html 的引擎代码上方,注释里写明了 renderer 被修改;prompt.md 第 3 节逐条列出改动,第 10 节和简介写明出处
- 外层 UI(左下角标题、两颗按钮、实时小标签、白色渐隐、右下角操作提示)、文案、中英切换是本次原创,同样只用黑白灰
- 没有原站可对照,所以不跑 compare.js 的 98 分;验收改为下面的实测记录

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 Hero 首屏,标题 / 简介 / 标签中英两版都填;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;直接发布

## 字体

Geist(标题、正文)+ Geist Mono(小标签;画布仍按它算格子尺寸,但不画字);中文 Noto Sans SC

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 海洋动画 | ascii-sharks 引擎(renderer 已修改),canvas 2D 代码绘制 | drewdi / MIT |
| 其余图形 | 代码绘制(CSS 渐变、内联 SVG 箭头) | 原创 |

## 验收记录(2026-11-06,浅色版)

- `tsc --noEmit --strict` 通过
- i18n-check:1440 / 390 两种语言全部通过
- 1440 / 1920 / 2560 / 390 × 中英文共 8 张截图:无横向溢出、无 JS 报错,**彩色像素 0**(RGB 通道差 > 6 即算彩色)
- 单独测引擎:8 种鲨鱼各 4 帧(含点击溅水花后),彩色像素 0
- 之前修过的问题保留:中文标题用 text-wrap: balance 避免单字成行;2xl 断点标题放大到 96px

## 上传记录

- 2026-11-06 上传到线上 https://design-vault-chi.vercel.app ,直接发布,条目 id `2e37f662155e`(详情页 /t/2e37f662155e,不登录 200)
