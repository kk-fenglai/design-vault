# 第 2 步 · 抽象成视觉语言

输入:`domData`、`mobileData`、`scrollData`、悬停探针结果、整页截图和逐区块截图。输出:`design-map.json`,写到输出目录。
这一步做完之后,后面写提示词和源码**只看 design-map.json**,不再回看 domData 和截图(第 5 步验收除外)。

## 先定区块(看图,不信规则)

逐个打开 `section-<index>.jpeg`,给每块定角色。`roleGuess` 只是线索,`confidence: low` 的当没有。判断标准:

| 角色 | 图上看到的 |
|---|---|
| nav | 顶部一条:logo + 几个链接 + 一个按钮 |
| hero | 首屏最大的标题 + 一两句话 + 1–2 个按钮,常有一张大图或界面图 |
| logos | 一排灰色客户 logo |
| features | 3–6 个等宽小块,每块图标 + 小标题 + 一两句 |
| grid | 多张带图的卡片,图占大头 |
| showcase | 一张大图 / 界面图配一段文字,左右交替 |
| stats | 2–4 个大数字 |
| testimonials | 引号、头像、人名 |
| pricing | 2–4 列带价格和勾选列表 |
| faq | 一列可展开的问题 |
| cta | 一句话 + 一个按钮,常带输入框 |
| footer | 多列链接 + 版权行 |

`tooTall` 的块按图上的分界拆成几块,每块各自定角色;两块在图上明显是一体的(标题 + 它下面的网格)合并成一块。拆合之后的清单才是 design-map 的 `sections[]`,`domData.sections` 的数值(高度、列数、计数)按对应关系搬过去。

## 再找模式(来自 taste 的 Pattern 步骤)

写 map 之前先列 5–8 条贯穿全站的重复规律,每条要有证据(出现在哪几个区块):

- 「所有卡片:1px `rgba(255,255,255,.08)` 描边 + 16px 圆角 + 无阴影」(features、pricing、testimonials 都是)
- 「只有一种强调色 #5b5bff,只用在主按钮和链接悬停」
- 「标题只用 600 字重,正文 400,没有 500」
- 「区块上下内边距固定 96px,区块之间没有分隔线」
- 「所有入场动画都是 opacity 0→1 + y 24→0,0.6s easeOut」

写进 `patterns[]`。提示词里每个区块的类名都要和这些模式一致,不能这个区块 16px 圆角那个 12px。

## 再写取舍(来自 taste 的 Taste DNA)

3–4 条,格式固定:**触发 → 决策 → 理由 → 证据**。至少一条是**克制项**——这个站刻意不做的事:

- 「卡片需要层次 → 用 1px 描边不用阴影 → 暗色背景上阴影看不见,描边更轻 → 全站 0 处 box-shadow」
- 「只有一种强调色 → 其余全是黑白灰 → 让唯一的按钮成为视觉终点 → 强调色只占 2% 面积」
- 「不用渐变文字、不用发光 → 标题纯白 → 克制」

写进 `principles[]`,每条带 `restraint: true/false`。克制项在第 3 步会变成提示词末尾的禁令(`Do not add box-shadows anywhere`),这是防止 AI 重建时自作主张加装饰的关键。

## 保留什么、丢什么

| 原站的 | 做法 |
|---|---|
| 颜色 | 保留。全部写成 hex 或 rgba;按用途命名(background / surface / text / muted / accent / border)。占页面面积 < 5% 的颜色是装饰色,只在用到它的区块里出现 |
| 字体 | 保留「字体气质」,替换「字体文件」。按下面的映射表换成 Google Fonts;字重、字距照原值,字号、行高换完字体要重新量(见「换完字体重新量」) |
| 字号阶梯 | 保留层级。h1/h2/h3/body/small/button 的 size / weight / lineHeight / letterSpacing,换过字体的写重新量之后的值 |
| 间距 | 保留。容器 max-width、左右内边距、区块上下内边距、网格 gap。换算成最接近的 Tailwind 类(`py-24`、`gap-6`、`max-w-7xl`),算不出整数的用任意值 `py-[88px]` |
| 圆角、阴影、边框 | 保留。写成 Tailwind 类或任意值 |
| 区块顺序与骨架 | 保留。每块的角色、布局(几列、对齐)、元素种类和数量 |
| 动效 | 保留参数(时长、延迟、缓动、位移量),重写成 motion/react 的 props 或自己的 `@keyframes`。三类分开记:**入场**(首屏加载时)、**滚动揭示**(`scrollData.reveals`,按 `top` 落到哪个区块就归哪个区块)、**悬停**(`interactions.targets` 和各区块的 `cardHover`,或悬停探针的前后差异)。没采到的类别写 `none`,不要编 |
| 特殊效果(玻璃、渐变描边、发光、噪点) | 保留参数,**自己重写 CSS**,类名自己起 |
| 按钮形态 | 保留高度、内边距、圆角、主次按钮的颜色关系 |
| 响应式 | 保留行为:导航折叠方式、网格列数变化、标题缩放 |
| 文案 | **全部丢掉**,换成自己写的原创文案,长度 ±30% |
| 图片 / 视频 / 插画 | **原图全部丢掉**,记比例、位置和氛围,作为素材槽位写进 design-map 的 `assets[]`;新素材来源按 `references/assets.md` 问用户 |
| logo | **丢掉**,自己画一个:圆角方块 + 字母,或两个几何形的组合,完整 SVG |
| 类名、HTML 结构、CSS 原文 | **丢掉**,不进 design-map |
| 第三方品牌名、客户 logo 墙 | **丢掉**,换成「Acme / Northwind / Globex」这类虚构名 |

## 交互效果怎么记(来自 interactions.json)

- **鼠标视差**:每个深度组写一层,记 `factor`(元素位移 ÷ 鼠标位移,负数 = 反向)和最大位移。原站一张图拆成几层叠在一起的,重建时也要拆层(素材是透明 PNG 时按主体 / 飞溅 / 小水滴这类结构拆;拆不出来就整张图一层,README 写明)
- **自定义光标 / 磁吸 / tilt**:记尺寸、跟随系数、吸附距离、最大旋转角
- **平滑滚动**:记库名和读到的参数;读不到参数写库的默认值并注明「默认值」
- **clip-path 揭示**:from / to / 时长 / 延迟原样记,作用在哪类元素(按钮、整块区块)
- 没有探到的交互一律不写,和滚动揭示同一规矩

## 字体映射表(原站 → Google Fonts)

| 原站字体 | 用这个 | 备注 |
|---|---|---|
| Inter、Inter Display、SF Pro、-apple-system | Inter(大标题可用 Inter Tight) | 原站就是 Inter 时照用 |
| Geist | Geist | 本身就在 Google Fonts |
| Söhne、Suisse、Helvetica Now、Haas、GT America、Aeonik、Neue Montreal | Geist | 中性 grotesk 首选;备选 Schibsted Grotesk、Hanken Grotesk、Instrument Sans。**不要用 Work Sans**(用户 2026-11-13 嫌廉价) |
| Satoshi、General Sans | Manrope | 几何感 |
| Graphik、Circular、Gilroy、Proxima Nova、Avenir | Plus Jakarta Sans | 圆润几何 |
| Roboto、Open Sans、Segoe UI | Roboto / Open Sans | 本身就在 Google Fonts |
| Space Grotesk、Space Mono、JetBrains Mono、IBM Plex | 同名 | 本身就在 Google Fonts |
| Tiempos、Canela、GT Super、Editorial New、Reckless、PP Editorial | Instrument Serif、Fraunces 或 Playfair Display | 编辑感衬线 |
| Playfair、Cormorant、Libre Baskerville、Newsreader | 同名 | 本身就在 Google Fonts |
| Clash Display、Cabinet Grotesk、Monument Extended、PP Mori | Bricolage Grotesque、Syne 或 Unbounded | 宽体展示字 |
| 思源黑体、PingFang、苹方、微软雅黑 | Noto Sans SC | 中文站 |
| 等宽(SF Mono、Menlo、Berkeley Mono、Söhne Mono) | Geist Mono 或 JetBrains Mono | |

禁用字体、排版规则和拿不准时怎么比,见 `taste.md` 第 1 节。表里没有的:看截图判断是「中性无衬线 / 几何无衬线 / 人文无衬线 / 衬线 / 展示字」,从上面挑最接近的一类。无论换成什么,design-map 里都记 `{"original": "Söhne", "replacement": "Inter", "reason": "商业字体"}`,README 里也要写。

### 换完字体重新量

原站的字号和行高是配原字体的。换了字体,或者中文用了另一款字体,字宽和笔画高度都会变。写 design-map 之前,用新字体、自己写的中英文文案,在 390 和 1440 宽各排一次大标题和卡片里的大字:

- **字比框宽**:按最宽的那个词、最粗最宽的那档字重算,字最多占框宽的 96%。超了就减小字号
- **字顶字尾超出框**:裁切框、渐变字先照 `prompt-template.md`「会切字的框」留空。框高定死、没法留空的,减小字号;两行笔画相碰的,加大行高
- **中文单独定**:中文大字的字号和行高另写一条 `html[lang="zh-CN"]` 规则,不跟着英文走

design-map 的 `type` 记调整后的值,README 写明原值和原因。调完超出 compare.js 的 ±12% 时,照 `verify.md` 第 7 节报给用户,不要为了分数改回去。

## 原创文案怎么写

- 按第 0 步定的行业写,**不能**是原站的业务。原站是 AI 写作工具,你就写「团队协作白板」之类同类但不同的产品;原站是某品牌电商,你就写一个虚构品牌
- 长度参考 `textLengths`:h1 原来 38 个字符,你写 30–50 个字符
- 导航项、页脚链接写通用词:Product / Pricing / Docs / Blog / Changelog / Careers / Privacy
- 按钮:Get started / Start free trial / Book a demo / Learn more / Subscribe
- 版权行:`© 2026 Acme Inc. All rights reserved.`
- 数字类(stats):证明产品好的数字不编,比如客户数、评分、可用率、增长率。原站那个位置是这类大数字时,格数和字号照旧,改放产品能做的具体事情,比如「导出 PDF 和 CSV」「改过的地方能退回」。界面演示里的数据可以编,比如图表、价格、订单数。只管新模板,2026-12-24 以前的模板不用回头改
- 用户评价:虚构人名 + 虚构公司 + 一件具体的事(如「交接备注不用再抄两遍」),不写数字和成绩
- 语言照 `SKILL.md`「双语」一节

## 图片占位怎么写

头像、团队、评价人放真人照片,见 `taste.md` 第 2 节。用户在素材来源里选了「先用渐变占位」的槽位,以及 logo 墙、图标这些本来就不找图的位置,提示词里要写明占位方式,不能留给 AI 猜:

| 原图角色 | 占位 |
|---|---|
| Hero 产品截图 / 大图 | `rounded-2xl` 容器 + 从 `{accent}` 到 `{background}` 的 135° 线性渐变 + 内部 2–3 个半透明白色圆角矩形模拟界面 |
| 头像(只在用户选了「先用渐变占位」时) | `size-10 rounded-full` + 两色渐变 |
| 功能卡图标 | lucide 图标,写出组件名和尺寸(`Sparkles size={20}`) |
| 客户 logo 墙 | 6 个灰色文字 wordmark:`font-semibold text-white/40` |
| 装饰性背景图 / 视频 | 两层径向渐变 + 可选 `@keyframes` 缓慢漂移 |
| 产品网格图 | 固定比例容器(照 `images[].ratio`)+ 单色渐变 + 一个居中的 lucide 图标 |

## design-map.json 结构

```json
{
  "source": { "url": "https://…", "capturedAt": "2026-10-21", "scope": "site | section", "sectionIndex": null },
  "meta": { "title": "English title", "scope": "site", "category": "SaaS", "tags": ["Dark", "Glassmorphism", "Bilingual EN/ZH"], "description": "One English sentence", "language": "en" },
  "tokens": {
    "colors": { "background": "#0a0a0a", "surface": "#141414", "text": "#f5f5f5", "muted": "#9a9a9a", "accent": "#5b5bff", "border": "rgba(255,255,255,0.08)" },
    "fonts": { "sans": { "original": "Söhne", "replacement": "Inter", "googleUrl": "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" }, "mono": null },
    "type": { "h1": { "size": "64px", "weight": "600", "lineHeight": "1.05", "letterSpacing": "-0.02em", "tw": "text-6xl font-semibold leading-[1.05] tracking-tight" }, "h2": {}, "h3": {}, "body": {}, "small": {}, "button": {} },
    "layout": { "containerMaxWidth": "1200px", "tw": "max-w-6xl", "paddingX": "24px", "sectionPaddingY": "96px" },
    "radius": { "card": "16px", "button": "9999px", "image": "12px" },
    "shadow": { "card": "0 1px 2px rgba(0,0,0,.4)" },
    "buttons": { "primary": { "tw": "h-11 rounded-full bg-white px-5 text-sm font-medium text-black" }, "secondary": { "tw": "h-11 rounded-full border border-white/15 px-5 text-sm text-white" } }
  },
  "effects": [
    { "name": "glass-card", "css": "…你自己写的 CSS…", "usedIn": ["features", "pricing"] }
  ],
  "patterns": [
    { "rule": "所有卡片:1px rgba(255,255,255,.08) 描边 + 16px 圆角 + 无阴影", "evidence": ["features", "pricing", "testimonials"] }
  ],
  "principles": [
    { "trigger": "卡片需要层次", "decision": "1px 描边,不用阴影", "reason": "暗色背景上阴影看不见", "evidence": "全站 0 处 box-shadow", "restraint": true }
  ],
  "motion": {
    "enter": { "initial": { "opacity": 0, "y": 24 }, "animate": { "opacity": 1, "y": 0 }, "transition": { "duration": 0.6, "ease": "easeOut" }, "stagger": 0.08, "appliesTo": ["nav", "hero"] },
    "scrollReveal": { "initial": { "opacity": 0, "y": 32 }, "transition": { "duration": 0.7, "ease": "easeOut" }, "once": true, "appliesTo": ["features", "pricing", "faq"] },
    "hover": {
      "primaryButton": "background → #ffffff/90, 150ms",
      "secondaryButton": "border-color → rgba(255,255,255,.3), 150ms",
      "card": "translateY(-4px) + border-color → rgba(255,255,255,.2), 300ms ease-out",
      "navLink": "color → #ffffff, 150ms"
    },
    "sticky": ["nav"],
    "pointer": [ { "appliesTo": "hero drink layers", "kind": "parallax-opposite", "layers": [ { "factor": -0.02 }, { "factor": -0.0133 }, { "factor": -0.0067 } ], "maxShift": "10px", "ease": "lerp 0.1 per frame" } ],
    "smoothScroll": { "lib": "lenis", "options": { "duration": 1.2 } },
    "clipReveals": [ { "appliesTo": "buttons", "from": "circle(0% at 25% 100%)", "to": "circle(130% at 25% 100%)", "transition": "0.85s 0.4s" } ],
    "marquee": false,
    "parallax": false
  },
  "sections": [
    {
      "role": "hero", "name": "Hero", "layout": "two-column, text left 55% / visual right 45%, items-center",
      "padding": "pt-32 pb-24", "background": "page", "align": "left",
      "elements": [
        { "kind": "eyebrow", "copy": "New · Workflow 2.0", "tw": "…" },
        { "kind": "h1", "copy": "…原创标题…", "tw": "…" },
        { "kind": "p", "copy": "…", "tw": "…" },
        { "kind": "buttons", "items": ["Get started", "Book a demo"] },
        { "kind": "image", "ratio": "1.6:1", "placeholder": "gradient-mock-ui" }
      ],
      "motion": { "enter": true, "scrollReveal": false, "hover": "buttons" }
    }
  ],
  "responsive": { "nav": "collapses to a Menu button below md", "grids": "3 → 1 column below md, 2 at md", "h1": "64px → 40px", "widths": "1366/1280 …;1024 …;768 …;390 …" },
  "substitutions": [ { "what": "font", "original": "Söhne", "replacement": "Inter" }, { "what": "hero video", "replacement": "animated radial gradient" } ]
}
```

功能区模式只填一个 section,`source.scope = "section"`,`meta.scope = "section"`,`meta.category` 取 `SECTION_TYPES` 里的值。

## 截图是真相

- domData 里的 `backgroundColors` 第一项不一定是页面主背景(可能是一个全屏 overlay),对照截图定
- 字号以 domData 为准,但层级(谁最大)以截图为准
- 区块数量以截图为准:domData 漏掉的(比如用 div 堆的)按截图补上,多出来的(隐藏的抽屉、弹窗)删掉
- 动效看不见就不编:`effects.animated` 为 false 的区块只给入场淡入,不要加悬停特效
