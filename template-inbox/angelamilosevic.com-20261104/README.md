# Saga Ivenholm · Sticky Serif Surname Portfolio

来源:https://angelamilosevic.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / i18n-extract / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:量化达标(最终得分 98 / 100,按序号,编译后版本),第 7 节人工检查已做完。** 没有用 `--map` / `--pinned`(原站 sticky 只有 1 个 h1,不是钉屏多幕站)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Saga Ivenholm · Sticky Serif Surname Portfolio` / `Saga Ivenholm · 钉屏衬线姓氏作品集`,标签 `Oversized serif wordmark, Sticky hero, Staggered project index, Hover image peek, Custom cursor, Bilingual EN/ZH` / `超大衬线字标, 首屏钉住, 错落项目索引, 悬停预览图, 自定义光标, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

底色 #eeede9,文字和色块全是 #000000,所有字号以 vw 计:

首屏(200vh 轨道):第一屏正中一块 47.3vw 的黑色正方形灰度照片(z-2,正常随页滚走),下面压着 sticky 的 h1 字标——第一行 15.2vw 小写「*ĭv–*en」(斜体读音前缀 + 罗马体,字距 −0.11em),第二行 33.75vw 大写「HOLM」(每个字母一个 flex 项,`justify-end` 贴右,行高 0.69);照片滚走后字标在整个 200vh 内钉住 → 5vw 大写自我介绍(逐词 opacity + 20px 上移,1s,每词错开 0.04s)→ 16px 大写获奖段落(斜体小写机构名穿插,10 行,整块揭示,仅桌面)→ 页面正中 10.4vw 宽的窄长灰度照片条,右侧底对齐三行 Syne 小字联系方式 → 11.25vw 两行「SELECTED / PROJECTS」(第二行右对齐)→ 15 行 5.7vw 项目索引,每行「斜体小写分类词 + 大写项目名」,左 / 中 / 右三种对齐循环 → 28.9vw 页脚「20*26*©」。右上角固定 70px 自绘徽章和 EN / 中文 开关。

动效:无首屏入场动画(实测原站 0–2.5s 无变化);滚动揭示 opacity 0→1 + translateY 20px→0,1s cubic-bezier(0.25,0.46,0.45,0.94),参数同原站;自定义光标是 15px 黑圆点,1:1 跟随指针,悬停链接时缩到 0.66(0.3s cubic-bezier(0.075,0.82,0.165,1),同原站),原生光标隐藏(原站同样 `cursor: none`);悬停项目行时该行 0.1s 变透明(同原站),同时出现一张跟随指针的 22vw 4:5 灰度预览图(见替代说明)。

手机 390:照片方块满宽在上(16px 内边距),字标在下、不钉住;自我介绍 6.9vw;获奖段落和徽章隐藏;照片条 19.2vw 居中,联系方式右对齐在下;标题 16vw,项目行 6.7vw;触屏不显示光标和预览图。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Ogg Roman / Ogg Slant(Sharp Type 商业字体) | Bodoni Moda 400 正体 + 斜体,固定 `opsz 24`。按截图比了 Bodoni Moda / Playfair Display / DM Serif Display / Instrument Serif:Bodoni Moda 的笔画对比和字宽最接近(82px 一行项目名 962px vs 原站 959px,自我介绍首行 1210 vs 1182,「SELECTED」807 vs 830);DM Serif 太粗、Instrument Serif 太窄、Playfair 对比低。opsz 自动(96)时细线几乎消失,固定 24 和 Ogg 的发丝线最像 |
| 字体 Attila Sans Sharp(商业宽体无衬线,联系方式小字) | Syne 400(映射表「宽体展示字」行) |
| 中文 | 英文是高对比衬线、编辑感 → 气质表「衬线、编辑感」行,标题和正文都用 Noto Serif SC 400;中文大字行高 1.3;`font-synthesis: none` 防止中文被斜体伪倾斜 |
| 姓名字标「mē–lo / SEVIC」 | 虚构设计师 **Saga Ivenholm**(姓 8 个字母),同样的拆法:斜体读音前缀「ĭv–」+ 罗马体「en」/ 大写「HOLM」。与库里已有名字都不重复。大写只有 4 个字母,为了撑满宽度把字距从 −0.04em 调到 −0.05em |
| 原站作品图:黑底撕纸长条、竖条照片 | 不用原图:首屏方块 → Picsum 891 灰度(黑底星空中的鹿角与围巾);窄长条 → Picsum 809 灰度(雾中崖壁) |
| 项目行悬停:原站链接变透明,同时在一个全屏 2D canvas 上绘制内容(无头浏览器里 canvas 是空的,读不到画的是什么) | 按「悬停出现预览图」理解:跟随指针的 22vw 4:5 灰度 Picsum 图(679 / 983 / 546 / 828 / 719 循环) |
| 右上角奖杯徽章「20 · 23」 | 自绘 SVG:圆点 + 三道横线 + 底座,两侧「20」「26」 |
| 项目名、客户名、奖项机构、联系账号、自我介绍 | 全部虚构重写(Low Tide Grocery、Halden Orchards、pressfold、kerning club、@sagaivenholm……) |
| 手机端大写行 | 原站 SEVIC 是 5 个 flex 字母,本模板 HOLM 是 4 个(compare.js 手机 #0 列数 5 vs 4 的唯一 WARN 来自这里) |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏黑色方块 | `https://picsum.photos/id/891/1362/1362?grayscale` | Oscar Keys — https://unsplash.com/photos/eW9H6Udi2Cw |
| 联系区窄长条 | `https://picsum.photos/id/809/300/1338?grayscale` | Namphuong Van — https://unsplash.com/photos/sP4UZnpSiN4 |
| 悬停预览 1 | `https://picsum.photos/id/679/640/800?grayscale` | Len dela Cruz — https://unsplash.com/photos/ScEKf8u7y-c |
| 悬停预览 2 | `https://picsum.photos/id/983/640/800?grayscale` | Padurariu Alexandru — https://unsplash.com/photos/ZKBQmgMyf8s |
| 悬停预览 3 | `https://picsum.photos/id/546/640/800?grayscale` | Hartmut Tobies — https://unsplash.com/photos/O9TEKuI1Icw |
| 悬停预览 4 | `https://picsum.photos/id/828/640/800?grayscale` | kazuend — https://unsplash.com/photos/tsMVvBbpyGM |
| 悬停预览 5 | `https://picsum.photos/id/719/640/800?grayscale` | Stefan Ringler — https://unsplash.com/photos/A0U9EMwvkXs |
| 徽章 | 内联 SVG(自绘) | — |

照片均为 Unsplash License(经 Lorem Picsum)。挑图:取 Picsum 目录 993 张缩略图,按暗部占比排序拼对照表,再把候选逐张按 600px 宽看过:上表 7 张没有品牌标志和可读文字。看过后弃用:536(泳池栏杆处疑似有小标牌)、1075(多伦多电视塔,可识别地标)、460(灯笼上有可读汉字)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 未渲染任何图标,Design Constraints 里写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-display`、`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.name-a/.name-b`、`.word`、`.reveal`、`.cursor`、`.proj`、`.peek`、`.lang`、中文与减少动态覆盖)
- [x] 每个素材位置都有完整地址("must be exactly this URL");徽章给出完整 SVG
- [x] 每个区块都有容器类名、布局类名、内容原文(获奖段落 34 条、项目 15 行、自我介绍逐词中英对照都以 JSON 给出)
- [x] 所有动画都有具体参数(揭示 1s 曲线 + 20px + 每词 0.04s、光标 0.3s、行透明 0.1s、预览图 0.3s;每段写明 enter / hover 有无)
- [x] 所有图标都写了 lucide 组件名和尺寸(本模板没有图标)
- [x] logo 是完整 SVG 代码(徽章);字标是文字
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段落 14 个)
- [x] App.tsx 按 prompt.md 写,三处中文字典逐条一致(31 条 + 自我介绍 15 组词块);`tsc --noEmit --strict` 0 错误

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**98 / 100(63 / 64 项通过),结论:量化达标**。没用 `--map`
  - 各轮:97(#12 动效:原站第 8 行项目名较短、行宽 < 864px,提取器停在 li 上读到揭示过渡;预览对应行太长)→ 98(按原站的长短节奏改占位项目名长度:第 1、2 行加长、第 8 行改短;原站量到的每行宽度 909 / 959 / 938 / 957 / 949 / 874 / 962 / 830 / 949,预览 961 / 1075 / 1051 / 928 / 1001 / 941 / 899 / 769 / 956)→ 98(编译后)
  - 剩余 WARN(1 条):手机 #0 列数 5 vs 4。原站手机首屏大写行是 5 个 flex 字母「SEVIC」,本模板是 4 个「HOLM」;只能通过改成 5 个字母的姓来消除,没有为凑分改名
  - 通过项摘要:色板(页面 #eeede9、背景 #000000、文字 #000000)、h1 16px / 400、h2 162px / 400、正文 72px / 400、容器 none、页高 5667 vs 5473、14 个区块的角色 / 列数 / 高度 / 动效(首屏图层 900 / 900、自我介绍 212 / 212、获奖 240 / 240、联系区 669 / 668、标题 259 / 259、项目行 105 / 103)、最常用圆角 50%、无阴影、无渐变、手机无导航
  - 滚动揭示:原站 4 组(1814:15、3202:2、3524:3、3840:3),预览 6 组(1814:16、3201:2、3523:3、3833:3、4143:3、4453:2;预览多出的两组是后面的项目行和页脚,原站同样有,只是探针分组截断);吸顶两边都是 1 个 h1(900px)
  - 交互探针:两边都是 1 个深度组 factor 1(自定义光标 1:1 跟随),无平滑滚动库、无 clip-path 揭示、无磁吸
- 未比较项手量:光标两边 15px / 50% / 黑;联系方式原站 12.96px / 字距 0.03em,本模板 0.9vw = 12.96px / 0.03em;项目行原站 82.08px / 行高 1.26,本模板 5.7vw = 82.08px / 1.26;首屏两行原站 218.88px / 486px,本模板 15.2vw / 33.75vw(同值);原站没有按钮
- 交互实测(编译后):悬停第 5 行 → 链接 opacity 0、预览图 `.on` 且 opacity 1、图片为该行对应的 719、光标 `is-link` 且缩放 0.66;移出到行外 → 预览图收起;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题变「精选」,刷新后仍中文,切回 EN 还原
- i18n-check:1440 / 390 × en / zh **全部通过**(放行姓名、项目名、客户标签、奖项机构、两个账号和字标里的「en」)。提示「可能溢出」的只有给读屏用的 `sr-only` 姓名(本来就裁成 1px)。中文首屏、自我介绍、获奖段落、项目标题、手机首屏截图都看过:词块之间原来有空格,改成用 margin 留词距、中文下归零后不再有空格;「精选 / 项目」两行在 1.3 行高下分得较开,与英文的左右错开一致,没有重叠
- 字体实测:document.fonts 里 Bodoni Moda 正体 / 斜体 400、Noto Serif SC 400、Syne 400 都是 loaded
- 手机 390:首屏、联系区、项目列表与原站手机截图并排看过,结构一致;无横向溢出;项目行都是单行
- 宽屏:原站 1920 → 方块 908px、字标 648px、h2 216px、项目行 109.44px、页高 6907;本模板 908 / 648 / 216 / 109.44 / 6799。2560 → 原站 1211 / 864 / 288 / 145.92 / 8825;本模板 1211 / 864 / 288 / 145.92 / 8824。两边截图看过,比例一致
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(字标 + 黑色照片方块 + 徽章 + 语言开关)
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览检查截图,50 个文件约 3.7MB)、Picsum 挑图缩略图(约 4.4MB)和 5 张字体 / 挑图对照图;输出目录里没有任何原站截图
