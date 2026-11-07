# Cairnfield · Ink-Green Annual Review Long Page

来源:https://www.angellist.com/2023(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑,截图 / i18n-check / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **金融科技**,标题 `Cairnfield · Ink-Green Annual Review Long Page` / `Cairnfield · 墨绿底年度回顾长页`,标签 `Deep ink green, Salmon display type, Dot-grid texture, Odometer counters, Outlined cards, Bilingual EN/ZH` / `深墨绿底, 鲑鱼橙超大标题, 点阵纹理, 翻牌计数动效, 描边卡片, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

50px 固定墨绿顶栏(字标 / 2025 IN REVIEW、5 个均分链接,当前部分加 [ ]、EN / 中文、实心 CAREERS;底部 1px 滚动进度线,强调色跟随当前部分渐变 0.6s)→ 点阵底首屏(16.4vw 两行标题「The Year / Tallied」+ 等宽 [ 2025 ],逐行从遮罩中升起 0.8s)→ 20px 描边大卡(左右两组 h2 + 斜杠 + 自绘等轴测线稿)→ PART [01] 数据:左侧吸顶 h2 + 两段正文,右侧三张 650px 描边卡($138B 翻牌格、拱形 + $21.4B+、立柱 + 5,280,进入视口时每位数字从 0 计到目标值)→ 引言卡(3 条叠放淡入淡出,5 秒进度条自动切换)→ PART [02] 发布(薰衣草紫):h2 + 正文,300px「212」滚轮数字,14 行 96px 清单(悬停时强调色从底边擦满、文字变墨绿)→ 第二张引言卡 → PART [03] 峰会(淡柠檬黄):h2 + 正文 + [ 观看回放 ] 括号按钮、4 行议程(播放图标)、点阵带上的合作伙伴卡(12 个圆)和招聘卡(同心圆)→ PART [04] 产品(鲑鱼橙):3 张描边卡(悬停填色、浮出简介)→ 落款标签 + 19.5vw「[Say hello]」→ 页脚(字标、法务链接、括号社交图标、11px 免责声明)。

手机 390:顶栏只留字标、语言切换、CAREERS(没有菜单按钮,同原站);h1 64px;数据卡单列 346px;清单行改为标题在上、标签 + 图标在下;212 变 110px;产品卡简介常显。宽于 1440px 时内容列居中封顶 1440px、首屏点阵仍铺满(同原站做法)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体:原站自有品牌无衬线(正文 + 展示两款,商业字体) | Inter 可变字体 550 / 400(映射表「中性无衬线」行;原站字体栈本身也回退到 Inter) |
| 等宽标签字(系统等宽栈) | JetBrains Mono 400 / 500 |
| 中文 | 气质表「中性无衬线、金融」行:标题与正文都用 Noto Sans SC(标题 500,550 不是 Noto 的字重档);中文 h1 / h2 行高 1.3,字距归零 |
| 等轴测插画(电脑屏、几何块、柱状图) | 不复制,自绘 SVG:线框立方体、板状体、实心立柱、半圆太阳 + 地平线(A1),点阵半环 + 实心拱(A2),三根点阵侧面立柱(A3),只用当前强调色 + 墨绿 |
| 画布(canvas)点阵纹理 | CSS radial-gradient 16px 点阵,45% 透明度 |
| 翻牌 / 滚轮数字(JS) | CSS:@property 整数计数器(counter() 伪元素)+ 0–9 竖条 translateY 滚轮,2s cubic-bezier(.2,.8,.3,.97) |
| 页面强调色随滚动整体切换 | 每个部分各自固定强调色(墨绿底上鲑鱼橙 → 薰衣草紫 → 淡柠檬黄 → 鲑鱼橙),顶栏强调色和当前链接跟随滚动渐变;这样文字颜色在每个部分是确定的 |
| cookie 条 | 不做 |
| 文案、产品名、人名、嘉宾机构、数字 | 全部虚构重写(Cairnfield、Investor Hub、Ledgerbot、Priya Ramanathan、Northwind VC 等),中文另写 |
| 原站 logo | 自绘三层圆角条「石堆」字标 SVG |

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| 全部插画、logo、圆环 | 内联 SVG / CSS(自绘,只有几何图形) | — |
| 图标 | lucide(ArrowUpRight、Play、Linkedin、Twitter、Instagram) | ISC |

没有任何照片或视频(原站同样没有照片),所以第 7 节第 2 条「图片逐张看」不适用。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / --font-mono`,颜色 `--color-ink / --color-accent`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(2a 点阵、2b 括号按钮、2c 行填色、2d 标题升起、2e 计数器 / 滚轮、2f 引言进度和减少动态)
- [x] 每个素材位置都有明确说明:无外部图片,插画在第 15 段给出完整 SVG(A0–A3)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(标题 0.8s cubic-bezier(.77,0,.18,1) 第二行 +0.12s;揭示 opacity 0 / y60 → 0.8s cubic-bezier(.2,.8,.3,.97);计数 / 滚轮 2s,滚轮列错开 0.15s;引言 5s linear + 0.4s 淡入淡出;行填色 240ms cubic-bezier(.55,.045,.37,.96);每个区块写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(A0)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 按 prompt.md 写;中文字典 98 条,prompt / App / preview 三处同一份)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(77 / 77 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站 sticky 只有顶栏和一列文字,不是钉屏站)
  - 各轮:97(引言卡里用了 `<footer>` 被判成页脚;文字色只量到鲑鱼橙——子元素继承的是 `<main>` 上已算好的颜色)→ 100(改用 `<cite>`;每个部分容器自己加 `text-accent`)→ 100(编译后)→ 100(加 1440px 宽屏封顶后重新编译重打)
  - 对比项:色板(页面背景 #ffffff、背景 #001d21 / #fb8569 / #f4fcc0、文字 #f4fcc0 / #001d21 / #fb8569)、字号阶梯(h1 236 / 550、h2 45 / 550、body 20、small 13、button 16)、容器 none、页面总高 11777 vs 12274、导航 50px fixed 8 个链接无模糊、14 个区块角色(hero、content、content、testimonials、stats、9 × other 清单行)/ 列数 / 高度 / 卡片数 / 动效、最常用圆角 9999px、无阴影、手机端无菜单按钮、手机 #5 三列(引言进度标签)、手机 h1 64px
- 未比较项手量:原站 primary / secondary 按钮读不到(原站按钮是无边框的括号样式)。手量:原站「WATCH SESSION ON REPLAY」「BECOME A PARTNER」为 13px 大写括号按钮、悬停填强调色;本模板「Watch the replay」「Become a partner」同为 13px 大写括号按钮、悬停填强调色(240ms)。最大标题两边:原站 h1 239px / 550,本模板 236px / 550;h3 两边都没有
- 滚动揭示:原站 5 组(opacity 0 / y60),预览数据卡 3、引言卡 2、212、合作伙伴 / 招聘卡、落款字,同参数
- 交互实测:清单行悬停 → 文字 rgb(0,29,33)、伪元素 clip-path 擦满;产品卡悬停 → 底色 #fb8569、文字墨绿、简介 opacity 1;引言点第 3 个标签 → 第 3 条显示;滚到发布部分时顶栏强调色 #9b99ff、当前链接 Launches;语言开关 → `html[lang=zh-CN]`、标题变中文、`localStorage.lang=zh`、刷新后仍中文、切回 EN 还原
- i18n-check:1440 / 390 × en / zh **全部通过**(放行虚构品牌名、产品名、人名、机构名、CEO / SPV / LP)。中文首屏、发布清单、产品卡和页脚截图都看过,无重叠、无单字断行
- 字体实测:document.fonts 里 Inter、JetBrains Mono、Noto Sans SC 均为 loaded
- 手机 390 并排:两边首屏都是「64px 两行标题 + 描边大卡」,中段数据卡单列、清单行标题在上;页脚和按钮文字不折行,无横向溢出
- 宽屏:原站 1920 / 2560 时 h1 248px、首张卡 1440px 宽居中;本模板 h1 236px、首张卡 1344px 宽居中(1440 列减两侧 48px 内边距),首屏点阵都铺满
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / motion 12 / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 点阵首屏标题 + 描边卡顶部)。首屏只有文字和卡片头部,没有插画,忠于原站首屏
- 临时文件清理:按任务说明没有用 cleanup-temp.py,直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图
