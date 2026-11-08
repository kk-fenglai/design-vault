# Umbra House · Dark Salon Patron CTA

来源:https://layer.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,site-scout brief 指定的单块)

## 区块对应

- brief 初筛 #6(role=cta,top≈5244,高≈314)。本次桌面采集仍是 #6:div,top 5244,868×314,h2 ×1、按钮 ×1、链接 ×1;手机端整页采集是 #11(top 7907,350×286)。描述和截图一致,按序号对上
- 实测与 brief 估计不同的地方:标题 / 正文字号 34px、行高 41px(brief 估 1.15);字重 500(按 brief 用 400,Newsreader 400 和 Signifier 500 的笔画粗细更接近,compare 字重差在 ±100 内);按钮 95×48、DM Mono 14px(brief 估 100×44、12px,按实测做);手机端字号 24px / 31.2px(brief 估 22px,按实测做)
- 原站的影像是父级区块(高约 1125px)的满铺背景视频,DOM 上不在这块里,文字叠在视频左上;本模板按 brief 把影像收进横幅本身(object-cover 满铺 + 压暗),右半边只有影像。原站 fixed 导航不属于这块(nav present:false)
- 原站正文是 h2 里 `<br>` 后的 span,opacity 0.7;本模板照做

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 CTA 横幅,标题(中英)、标签(中英)、简介(中英);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| Signifier(商业衬线) | Newsreader 400(Google Fonts) |
| AtHaussMono(商业等宽) | DM Mono 400 |
| 中文 | Noto Serif SC 400(画廊 / 编辑感衬线站 → 中文宋体;英文正文也是衬线,正文同用) |
| 复古沙龙背景视频 | Picsum 暗调拱廊照片 + CSS 压暗(brightness 0.62、黑色渐变)+ 24s 缓慢推拉代替视频 |
| 全站 Lenis 平滑滚动 | 不加:预览是单屏、不滚动 |
| 文案、品牌 | 全部自写,虚构品牌 Umbra House(数字艺术画廊创始赞助人招募) |

## 素材来源

- 横幅照片:`https://picsum.photos/id/546/1440/320`,摄影 Hartmut Tobies(Unsplash:https://unsplash.com/photos/O9TEKuI1Icw),经 Picsum 提供
- 未用 Mixkit 视频:mixkit.co 搜索页在本环境返回 429,无法检索合适题材,按 brief 退回 Picsum 暗调室内照(在 Picsum 全部约 990 张里按缩略图挑选)。这张是暖光斜照的石拱长廊,不是 brief 设想的丝绒沙发客厅,但同为昏暗、暖光、复古室内
- 已按 600px 宽逐张看过:无可读文字、无品牌标志、无人脸

## 检查清单(spec 第五节)

- [x] 开场 ≤ 25 词并列出全部依赖(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 编号段落,全局 CSS / 字体链接原样给出
- [x] 每个元素类名写全,文案逐字给出
- [x] 动画写明:入场无、滚动揭示无、悬停(按钮 #ffffff → #d4d4d4)、环境动效(照片缓慢推拉)
- [x] 颜色全部 hex
- [x] 响应式说明(390 / md / 1920 / 2560)
- [x] 素材地址写全("must be exactly this URL")
- [x] Design Constraints 写成禁令
- [x] 形容词计数 0、域名命中 0
- [x] 双语段落 + 完整中文字典

## 验收记录

- compare.js 最终得分(编译后的 preview.html):**100 / 100**(22/22,按序号,未用 --map),结论:量化达标,无 WARN
- 比较基准:原站 desktop / mobile 的 tokens 来自「隐藏这块以外全部元素后重跑 extract.js」;`sections` 裁成这一块(桌面 #6、手机 #11 原样搬入,序号改 0),`nav` 设 `{ "present": false }`;type 里 h1 / h3 / body / small 原站本来就读不到(null)。原站色板只剩 #000000 / #ffffff
- 页面总高:原站隔离后 1125(父级视频区块的高度),预览 900:预览页是 min-height 100vh 的黑色舞台,横幅上下居中(上下至少 10vh)
- 未比较项手量(原站 vs 预览):1440 块 868×314 vs 868×314;标题 + 正文 34px / 41px,6 行 246px vs 同;按钮 x=块左缘、距 h2 20px、95×48 vs 95×48;390 块 350×286 vs 350×286,字号 24px / 31.2px vs 同
- 宽屏:原站 1920 时块 1348 宽、字号 40px,2560 时 1988 宽、40px(随视口放大);预览 1920 / 2560 都固定 868 宽、34px 居中。这是已知差异,横幅作为独立组件保持固定宽度,未改
- 动效:原站该块无滚动揭示,预览也无(scroll-probe reveals 为空);悬停实测 rgb(255,255,255) → rgb(212,212,212)
- 交互:语言开关 EN ↔ 中文 实测,`<html lang>` 和 `localStorage.lang` 同步
- i18n-check:全部通过(1440 / 390,中英);中文 1440 和 390 截图看过,无难看断行,开关在右上角不压字
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos / fastly.picsum.photos(编译后无 Tailwind CDN,无对方域名)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只在会话 scratchpad 的 site-capture/layer.com/ 临时目录下,交接前已整目录删除
