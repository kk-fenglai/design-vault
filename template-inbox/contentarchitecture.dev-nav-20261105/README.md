# Quillstack · Ticker Nav

来源:https://www.contentarchitecture.dev/(仅记录出处;本模板按其导航的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template 批量功能区模式(只做导航;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **导航栏**,标题 `Quillstack · Ticker Nav` / `Quillstack · 跑马灯导航`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

一个悬浮的黑色导航组件:黑色外框(4px 白 22% 棋盘纹、8px 圆角、1px 黑描边 + shadow-lg)→ #232323 内板(4px 圆角、1px 白 10% 细线)→ 上排 Logo + 6 个大写等宽菜单 + EN/中文 开关,下排浅灰 #dedede 跑马灯字条(约 40px/s 向左滚)。「Pricing」右上角一个 6px 橙点(#ff9100,1.8s 扩散闪动)。右上角另有一个独立的 16:9 小方块按钮(深色、橙色底线和两角橙点),点它切换舞台明暗。

- 悬停:每个字母竖向滚过 3 个随机字符再落回自己(0.52s `cubic-bezier(.23,1,.32,1)`,逐字 28ms 错开),文字白 55% → 白
- 滚动:原站导航滚动后尺寸 / 颜色不变,只有一个白 10% 高亮块滑到当前区块对应的菜单下;预览按舞台滚动进度模拟这个高亮块,点击菜单也会移过去
- 手机端(< lg):和桌面一样在舞台水平 + 垂直居中(原站手机端是左上对齐,按 2026-11-05 协调要求改成居中;吸顶后在顶部居中,和右上小方块间隔 6px),Logo + 「Menu」+ 语言开关 + 加号方块;点开向下展开竖排菜单(加号变减号),跑马灯留在最下面
- 预览是「舞台」:米白 #f1eee7 + 24px 点阵(`data-s2t-ignore`),导航在首屏正中;下接一屏 #232323 填充区(`data-s2t-ignore`)。导航外层 `<header>` 和原站一样是 `position: fixed`,内层 nav 用 `translateY(max(0, 舞台居中距离 − scrollY))` 从中央随页面上移、到顶后停住,效果等同 `sticky; top: 0`(为什么不用真正的 sticky 见验收记录)

## 替代说明

| 原站 | 本模板 |
|---|---|
| GeistMono / GeistSans(自托管) | Geist Mono / Geist(Google Fonts 同名);中文 Noto Sans SC 400(中性无衬线 + 开发者工具气质) |
| 原站 6 个菜单和跑马灯文案 | 换成虚构品牌 Quillstack(文档站入门套件)的 Toolkit / Source / Gallery / Pricing / Help / Journal 和 "Version 2 ships with docs search" |
| 自家 Logo | 自绘 30×30 白色弧线纹理方块 SVG(部分线段虚线做纹理) |
| 右上角小方块是页面缩略图(canvas,随滚动扫描) | 改成同样外观的静态小方块按钮(三条白色横条 + 橙色底线 + 两角橙点),点击切换舞台明暗;不重建 canvas 缩略图 |
| 滚动高亮块跟随页面真实区块 | 预览没有内容区块,按填充区滚动进度分成 6 段模拟 |
| 手机端导航左上对齐 | 手机端也水平 + 垂直居中(协调要求) |
| 无语言开关 | 按规则加 EN / 中文 开关:选中 #dedede 底 + #232323 字,未选白 55%,4px 圆角;桌面在菜单右侧,手机在 Menu 和加号之间 |

## 素材来源

没有照片、视频;Logo 自绘 SVG,背景是 CSS 点阵。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际没用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-mono`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(棋盘纹外框、点阵舞台、跑马灯、扩散点、字母滚动)
- [x] 每个素材位置都有完整地址或明确占位说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数
- [x] 所有图标都写了来源和尺寸(加号 / 减号用两条 1px 线画,写明尺寸)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(19 / 19 项 PASS:页面背景、背景色 1–3、文字色 1–3、强调色、容器、页面总高、导航高度 108 / 定位 fixed / 链接数 7 / 无模糊、区块数 0、最常用圆角 9999px、阴影、渐变、手机端菜单按钮)
- 原站数据按 verify.md「功能区模式」裁成导航(另存 desktop-nav.json / mobile-nav.json):`sections` 清空;`tokens.type` 的 h1–small 和 button 设 null(原站 button 字号来自 Hero 按钮,导航里没有);`buttons` 清空(导航里没有按钮);色板、圆角改成只在 header 和右上角小方块里实测的值(底色 #000 / #232323 / #dedede / #ff9100 / 白 10%,文字白 55% / #232323 / 白,圆角 9999px×4、8px、4px、2px);容器宽度 1052px 来自 Hero,设 null;页面总高改为舞台 + 填充区的 1800(桌面)/ 1688(手机),原站整页 21262px 和导航无关
- 测量方式说明:舞台把导航放在首屏中央(top ≈ 412px),extract.js 只认 top < 200 的导航、只数 top < 120 的链接,所以预览在**导航已吸顶的状态**(滚到底)采集,这才对应原站导航在页面上的常态;两边都只在这一点上不同,已写明
- 外层 header 用 `fixed` 而不是 `sticky`:原站就是 fixed;实现上 nav 的位移让效果和 sticky 一样(从舞台中央随滚动上移、到顶停住)。用 sticky 时 compare 的「导航定位」会 WARN(原站 fixed)
- 未比较项手量:菜单两边都是等宽字 13.75px / 400 / 大写、链接盒高 30px、左右内边距 12px;跑马灯两边 12px / 400 / 大写、高 18px、约 40px/s;外框两边 76px 高(原站 515px 宽,预览因多了语言开关 597px 宽);手机端外框 6px 内边距
- 交互实测:悬停字母滚动(中途截图看到随机字符,结束落回原字);滚动后高亮块出现并跟随;点小方块舞台明暗切换、再点恢复;手机端加号和 Menu 都能开合(列表高 0 ↔ 171px,aria-expanded 同步);跑马灯动画在跑;无横向溢出(390 宽 scrollWidth 390)
- 手机端居中实测(390×844):初始 nav x=94.4 / 右侧留 94.4、垂直中点 422(= 844/2);展开菜单左右仍各 94.4;吸顶后 y=8、左右各 94.4,中文左右各 96.8;右上小方块左边 303.8,不重叠
- 宽屏:1920 / 2560 导航都水平居中、垂直居中(nav 597×76);原站导航在宽屏同样居中固定宽度
- i18n-check:1440 / 390 × en / zh 全部通过;列出的「可能溢出」都是菜单里 1px 宽的 sr-only 读屏文字,截图确认没有溢出;中文首屏、手机展开菜单截图无断行问题
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,导航居中,未截吸顶态
- 改动后重跑(手机端居中):重新采集原站 desktop/mobile 再裁剪,compile-preview、compare.js 仍 100 / 100,i18n-check 全部通过,cover.webp 已重截(桌面 1440×900 居中态)
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/contentarchitecture.dev/,交接前整目录删除

## 上传记录

- 日期:2026-11-05
- 线上 id:`28de3ccf4cef`
- 详情页:https://design-vault-chi.vercel.app/t/28de3ccf4cef
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3ciaf6.html` 和 `cover-mw3ciaf6.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
