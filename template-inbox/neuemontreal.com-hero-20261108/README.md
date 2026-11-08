# Port Velmora · Red Poster Type Hero

来源:https://neuemontreal.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout brief 指定 #0 Hero 首屏;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或「粘贴代码」把 preview.html 内容贴进去)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Port Velmora · Red Poster Type Hero` / `Port Velmora · 红色海报字标首屏`,标签 `Poster, Red, Giant wordmark, Paper grain, Rotating stamp, Bilingual EN/ZH` / `海报风, 红色, 超大字标, 纸张颗粒, 旋转印章, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;**存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

原站是 6 幕钉屏站,这里只做第 1 幕(初筛 #0,采集后仍是 #0:role=hero、top 0、高 900、2 列、3 图,与 brief 描述一致)。颗粒纸感的正红底(#d82f2f);左上两行白色粗体标题,右上一个缓慢旋转的黑色锯齿印章;1px 黑线下两行黑色说明;中间留白;再一条黑线,下面是两行超大黑色字标「Port / Velmora」,右下一张暖色街景照片与字标底边对齐;最底一条黑线。原站顶部的胶囊导航(Logo 圆 + 7 个链接 + 黑色按钮)按 brief 不做。语言开关是黑色描边小胶囊,桌面在印章正下方(第一条线下、说明文字同一行的右端),手机在右上角空白处。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 PP Neue Montreal(Text Regular / Bold,商业字体) | Inter Tight 400 / 700(Google Fonts);中文 Noto Sans SC 700(标题)/ 400(说明),按「粗体展示、海报」气质选 |
| 字标是一张 SVG 图片(城市名) | 真实文字「Port / Velmora」(虚构港口城市 / 字体名),Inter Tight 700,14.9vw,行高 0.85;两种语言都保持英文 |
| 印章是一圈 NM 字母组成的旋转图形(Lottie) | 自绘 SVG:14 个锯齿笔触沿 86 单位半径排开,24s 匀速旋转(原站探针在采样期间测到约 82° 旋转);`prefers-reduced-motion` 时不转 |
| 纸纹是一整张纹理图 | SVG feTurbulence 自绘颗粒(sRGB 插值、暖红着色),实测渲染底色约 #ef4c45:原站像素均值 (239,76,69),预览 (239,76,69) |
| 照片是一段复古城市视频 | Lorem Picsum 静态照片(运河边的老房子与小船)+ 轻微暖色滤镜 |
| 语义:原站 h1 是说明句、h2 是标题 | 照原站:说明句用 `<h1>`,白色标题用 `<h2>`,字标用 `<p>` |
| 手机端:原站照片在字标上方 | 按 brief:字标按容器宽度缩放(25.5vw,恰好占满 358px),照片移到字标下方满宽 |
| 文案 | 全部自写(旅人随身手册的口吻),品牌 Port Velmora 为虚构 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 右下照片 | `https://picsum.photos/id/164/836/632`(Lorem Picsum) | Linh Nguyen on Unsplash(Unsplash License) |

照片已按 600px 宽逐张看过:运河、老房子、小船,没有可读文字、店招或品牌标志。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;页面不用图标,提示词写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`paper-grain`、`photo-warm`、`stamp-spin`)
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(印章 24s linear infinite;入场 / 滚动揭示 / 悬停写明 none)
- [x] 所有图标都写了 lucide 组件名和尺寸(无图标)
- [x] logo 是完整 SVG 代码(本块没有 logo;印章 SVG 全文给出)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(**编译后的** preview.html,按序号):**100 / 100(19 / 19),结论:量化达标**,无 WARN。第一次(编译前)也是 100;之后为宽屏和中文断行改过两轮,每轮重新编译、重新采集、重新打分,仍是 100
- 原站数据按 verify.md「功能区模式」裁剪(另存 desktop-hero.json / mobile-hero.json,原文件未改):`sections` 只留 #0;`nav` → `{present:false}`;`pageHeight` → 900(这一块的高度);`pageBackground` 原为 body 的 #1a1a1a(被首屏完全盖住,截图里看不见)→ 这一块周围的底色 #d82f2f;`backgroundColors` 只留 #d82f2f;`textColors` 去掉只来自导航链接的 #000000,补上首屏标题实测色 #ebebeb(页面内探针读到 h2 color rgb(235,235,235));`accentColors`、`buttons`、`interactions.targets` 只来自导航黑色按钮,清空;`radii` 全部来自导航胶囊,清空;`type` 里 h3 / h4 / body / small / button 这一块用不到,设 null
- 未比较项手量:h3 / body / small / button 和主次按钮这一块都没有。最显眼的元素手量对照(1440×900,原站 / 预览):标题 74.08px 700 top 80 / 74.07px 700 top 80;说明 24px 400 top 295 / 24px top 297;字标 869×366 top 494 / 754×365 top 495(字形不同,宽度差 13%);照片 998,544 418×316 / 998,544 418×316;手机 h1 15px / 15px、h2 29.6px / 29.64px
- 宽屏(原站 / 预览):1920 说明 top 340 / 360,照片 1334,615 562×425 / 1339,619 557×421;2560 说明 top 430 / 445,照片 1782,830 754×570 / 1793,838 743×562;两边标题、说明在 1440 以上都固定 74px / 24px,字标和照片随宽度放大(截图并排看过)
- 动效:原站首屏滚动揭示 0 组 / 预览 0 组;原站印章持续旋转 / 预览 24s 一圈(实测 2 秒转约 30°),减少动态效果时停止;无悬停(开关自身有 hover 底色)
- i18n-check(编译版):1440 / 390 × en / zh 全部通过;中文首屏、手机端看过:中文下字标保留负字距不溢出,手机说明分两行在逗号处断开,没有难看的断行;切到中文再切回英文文字和 `<html lang>` 都还原
- 手机 390:标题与印章并排、开关在右上角不压内容、字标占满容器、照片在字标下方满宽,整块高 844 正好一屏,无横向滚动
- 外部请求(编译版):fonts.googleapis.com、fonts.gstatic.com、picsum.photos / fastly.picsum.photos;没有 cdn.tailwindcss.com,没有对方域名
- 禁用词计数:0;域名命中:仅本文件
- 封面:make-cover.mjs 截首屏 1440×900 → 1200×750 webp(51 KB),内容完整
- 临时文件:按 brief 只删除会话的 site-capture/neuemontreal.com 目录(未用 cleanup-temp.py)
