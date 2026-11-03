# Sotto Records · Marquee Release Board Label Site

来源:https://gass.zone/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / i18n-extract / make-cover 用改了启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**(原站是独立唱片厂牌,行业表里没有音乐),标题 `Sotto Records · Marquee Release Board Label Site` / `Sotto Records · 走马灯发行榜厂牌站`,标签 `Red & forest green, Full-bleed marquee rows, Oversized uppercase type, Script wordmark, Op-art pattern, Checkerboard bands, Bilingual EN/ZH` / `正红墨绿, 满宽走马灯行, 超大大写字, 花体字标, 光栅圆图案, 棋盘格饰带, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

全页无容器、满宽到边,区块之间只有 1px 实线。头部 528px(36.67vw,随视口变宽):左半红色面板放 Instrument Serif 斜体字标「Sotto」(SVG `<text>`,textLength 锁定宽度)+ 下方 80px 墨绿口号条(46.7px / 600 淡紫字),右边 600px 墨绿底 CSS 光栅圆(横条纹 + 圆内相位错开的条纹),最右 120px 白→黑渐变面板放一枚白 / 橙胶囊 → 吸顶 78px 淡紫链接条(线稿 logo + 两列 11.6px / 600 链接 + 棋盘格饰带 + 右侧 EN / 中文 胶囊开关;手机端链接换成 51px「MENU」胶囊,点开是淡紫下拉列表)→ 11 行 150px 走马灯(墨绿底粉蓝字 / 正红底墨绿字交替,135px Inter 大写、行高 0.9、字距 −0.05em,桃色徽章只圆上面两角 32px,左上角 11.6px「LINK | 艺人 — 标题」标签;匀速 190px/s 无限循环,悬停暂停并把行底边变墨绿)→ 粉蓝页脚(20px 棋盘格带 + 66px 大写邮箱 + 11.6px / 600 两行说明)。无入场、无滚动揭示、无视差、无阴影。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Neue Haas Grotesk Display(Adobe Fonts 商业字体) | Inter 400 / 600(Google Fonts,映射表 Helvetica Now 一行);中文 Noto Sans SC 400 / 600 / 700(粗体展示 / 海报式大写字 → 映射表第三行;走马灯英文 400 → 中文 400,标签 600 → 600,徽章中文 700) |
| 手绘花体字标(Millionaire 字体,SVG 路径) | Instrument Serif 斜体「Sotto」排成 SVG `<text>`(brief 给的候选里气质最接近花体的一款;原站是字标图形,因此本模板也不包 `<h1>`,页面无 h1 与原站一致) |
| 走马灯徽章里的变形展示字(hwt-bulletin / Koobz / Perfetto) | LINK → Instrument Serif 斜体 + 字距 −0.04em;RELEASE → Anton + `transform: scaleX(1.2)`。徽章是单个元素(不嵌内层 span),所以 LINK 不再额外做 skew(内层元素会被 extract.js 当成「卡片」计数,且 skew 会把徽章盒子一起斜掉) |
| 粉色光栅圆图片 | CSS:`repeating-linear-gradient` 横条纹(6/12px)+ 圆内 `mask: radial-gradient` 换成相位错开的 5/10px 条纹,叠在墨绿底上(第一版加了 `perspective rotateX` 透视层,出现月牙状暗块,已去掉) |
| 香烟照片(白→黑渐变面板) | 同样的白→黑渐变面板 + CSS 胶囊(26×330,上 68% 白、下 32% 橙 #ff5500,1px 墨绿描边);没有用 Picsum 照片 |
| 棋盘格 SVG 贴图 | `repeating-conic-gradient` 12px 方格 |
| 走马灯时长(原站每行 9.7–20s 不等) | 按轨道宽度 ÷ 190px/s 现算(`--marquee-dur`),速度恒定,效果同原站;`prefers-reduced-motion` 时暂停 |
| 文案 | 全部重写:虚构厂牌 Sotto Records、虚构艺人 / 发行(Mara Veil、Lowtide、Perrin Oak、Soft Machinist、Dreamline、Blanca Starr),中文另写;品牌名、人名、平台名保持英文 |
| 原站 Bandcamp / Instagram 等真实外链 | 全部 `href="#"`,只保留平台名作占位 |

宽屏:原站走马灯字号到 178px 封顶(1920 下行高 190,2560 下仍 190),头部随宽度放大(1920 下 686px、2560 下 880px);本模板同样 `--row-fs: min(9.375vw, 178px)`(1440 → 135、1920 → 178、2560 → 178)、行高 = 字号 + 15px(193px),头部 36.67vw(1920 → 704、2560 → 939)。页面总高 1440 / 1920 / 2560:本模板 2350 / 2999 / 3234,原站 2395 / 3133 / 3350。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 字标、徽章展示字 | Google Fonts 文字(Instrument Serif、Anton) | OFL |
| 光栅圆、胶囊、棋盘格 | CSS(自绘) | — |
| 导航 logo 线稿 | 内联 SVG(自绘) | — |
| 图标 | lucide(Menu、X,仅手机端菜单按钮) | ISC |

没有用任何照片或视频(Picsum 未用到)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react 的 `useReducedMotion`、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-script`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(marquee、checker、opart、object / capsule、badge、lang-group、`--row-fs` / `--row-h` 变量)
- [x] 每个素材位置都有明确的占位说明(全部是 CSS / 内联 SVG / 文字,没有外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文(11 行的类型词和标题逐条列出)
- [x] 所有动画都有具体参数(走马灯 translateX 0 → −100%、190px/s、linear infinite、悬停 paused + 边框 200ms;入场 / 滚动揭示明确写 none)
- [x] 所有图标都写了 lucide 组件名和尺寸(Menu / X size 16)
- [x] logo 是完整 SVG 代码(导航线稿 logo 和字标 SVG 都给了原文)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(82 / 82 项通过),结论:量化达标**。各轮:87(第一版:字标包了 `<h1>` 被猜成 hero、徽章内层 span 被当成卡片 ×11)→ 100(去掉 h1 包裹、徽章改单元素)→ 100(修光栅层、手机页脚溢出、中文行高、宽屏缩放后重打)→ 100(编译后最终)。色板(页面背景 #00220b、背景色 #ff0000 / #00220b / #ffbb90、文字色 #00220b / #afcdda / #000000)、small 字号 11.6px / 600、容器 none、页面总高 2395 vs 2350、导航(header)528px static / 0 链接 / 无模糊、13 个区块的角色(other ×12 + footer)、列数(1 / 2×11 / 2)、高度(528 / 145–151 vs 149 / 93 vs 87)、11 行动效、最常用圆角 `32px 32px 0 0`、无阴影、有渐变、手机端 0 链接 + 各行 2 列全部 PASS;没有 WARN
  - 未比较项:h1 / h2 / h3 / body / button 字号、主次按钮(原站都没读到:原站没有标题标签和段落,桌面端没有按钮)。显眼元素手量:走马灯标题原站 134.689px / 400 / 字距 −9.43px / 行高 121.5px,本模板 135px / 400 / −6.75px / 121.5px(原站字距是 lg 下的 −0.07em,本模板按 design-map 的 −0.05em,肉眼宽度差在一个字母以内);徽章原站 137px 高 / 252 宽,本模板 137 / 291(Instrument Serif 的 LINK 比木活字宽);口号 46.67px / 600 两边一致;页脚邮箱 66.36px vs 66px,说明 11.62px / 600 vs 11.6px / 600;手机端 MENU 胶囊 51px / 16px / 600 / #afcdda 与原站 mobile primary 按钮一致
- 动效:原站滚动揭示 0 组(scroll-probe 只记到走马灯自身的 translateX)/ 预览 0 组;吸顶:两边都是 78px `nav` top 0;走马灯两边都是 22 条(11 行 × 2 份);悬停:原站样式表只有「边框 → forrestGreen + 走马灯 `animation-play-state` 随 `--pause-on-hover`」,本模板实测悬停后 border `rgb(0,34,11)`、track `paused`。interactions.json 里的 `magnetic` 4 条是走马灯移动造成的误报(没有 pointermove 监听、无动效库),本模板没有做磁吸
- 交互实测:语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、口号变「小而响亮的唱片厂牌」、走马灯中文字号 103.95px(0.77 × 135,行高 1,避免 CJK 字形被 0.9 行高裁掉)、`aria-pressed` 正确,切回 EN 还原;手机端 MENU 开 → `aria-expanded=true`、面板 `display:block`、图标变 X,关 → `false` / `none`;页面 scrollWidth 390(无横向溢出)
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Sotto Records、Sotto、七个平台名、六个艺人名、Static Garden、Studio Pale、Instrument Serif、Indian Type Foundry、邮箱、EN);390 en 报的「Mara Veil — Radio Hour — Sundown Festiva 超出 36px」是标签行 `truncate` 的省略号截断(原站同样截断),已看截图确认不是溢出;中文首屏、走马灯两行、手机端整页截图无难看断行
- 肉眼对照 1440×900 / 390×844:区块顺序、红绿交替、徽章形态、标签行位置、留白节奏与原站一致;手机端头部同样两栏、链接条变 MENU 胶囊、行高 96(原站 83–87)、页脚两栏;1920 / 2560 见「替代说明」末段
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求。字体实测加载:Inter 400 / 600、Instrument Serif 400 italic、Anton 400、Noto Sans SC 400 / 600
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict --jsx react-jsx`,0 错误
- 封面:make-cover.mjs 按 1440×900 → 1200×750 webp 截首屏(字标 + 光栅圆 + 胶囊 + 链接条 + 前两行走马灯),首屏没有照片,忠于设计
- 临时文件清理:cleanup-temp.py 删除整个 site-capture/gass.zone 目录(原站截图、预览截图、探针 JSON),约 4.5 MB,新建图片 0 张;输出目录里没有任何原站截图
