# Nodewell Labs · Pixel-Grid Web3 Accelerator Site

来源:https://labs.chaingpt.org/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、i18n-extract、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **Web3**,标题 `Nodewell Labs · Pixel-Grid Web3 Accelerator Site` / `Nodewell Labs · 像素网格 Web3 加速器官网`,标签 `Light grey hairline grid, Pixel display type, Orange notched buttons, Card sliders, Monospace body, Bilingual EN/ZH` / `浅灰细线网格, 像素展示字, 橙色切角按钮, 卡片滑动, 等宽正文, 中英双语`,简介见 meta.json(中英两版);封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

81px 静态顶栏(logo、8 个链接、闪烁四点 + Network、EN / 中文、橙色切角 Apply now;手机端折叠为 Site links 按钮)→ 首屏(62px 空网格带 → 258px 网格行里 198px 像素字走马灯「Funding the frontier」50s 循环、四角 12px 橙色小方块、FUNDING / FRONTIER 小标签 → 285px 行:左侧 18px 等宽简介 + 橙色按钮 / 中间自绘几何装置向上压住大标题并漂浮 / 右侧 180px 黑框旋转十字件 + 合作伙伴栏 → 107px 合作伙伴走马灯)→ Founder fuel(像素标题框 + 气泡格;勾选清单 4 项 + 橙色按钮 / 吸顶玻璃管 / 两张编号卡片)→ The program 标题条 → 孵化流程(11 张编号卡片滑动 + 箭头 / 旋转的橙色圆角方块 / 段落 + 橙色按钮 + 细线框按钮)→ Portfolio(120px 两行像素标题 + 网络连线插画 + All projects 14 计数 + 14 张项目卡片,每张 2×2 数据格)→ In the press(9 张媒体卡片,4 张可见,淡入)→ Founder notes(7 张头像引文卡片,淡入)→ Our crew(6 张人物卡片,BIO + 展开简介)→ FAQ(7 行,橙色加号块旋转 45°,答案展开)→ Field notes(3 篇文章卡片)→ 页脚(订阅表单、四列链接、版权条、392px 网格大字块)。

所有标题(h2)滚入视口时按 10 步阶梯从左擦入(对应原站 GSAP ScrollTrigger 在 h2 上的 `top 92%` 触发);媒体、评价、团队、FAQ、文章五组卡片做 opacity 0→1 0.6s 淡入(原站 5 组揭示动画,只有透明度、无位移);Lenis 平滑滚动(原站有 Lenis,读不到参数,用默认 lerp 0.1)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 LabsAmiga(自制 / 商业像素切角字) | Silkscreen 400(用户指定在 Silkscreen / Pixelify Sans / VT323 里选最接近的:原站是全大写方块切口字,Silkscreen 同样全大写方块,Pixelify Sans 偏圆、VT323 偏终端细字) |
| 正文 RobotoMono | Roboto Mono 400 / 700(Google Fonts 同名) |
| 中文 | 版面是等宽科技正文 + 海报式像素大字 → 气质表「粗体展示、潮流、海报」行:像素标题用窄长的 ZCOOL QingKe HuangYou(放在 `font-pixel` 字体栈里),正文 Noto Sans SC 400/700;中文像素标题行高 1.3,中文首屏大标题缩到 156px(手机 72px)并改写成更长的「资助前沿，押注明天」,保证走马灯两份文字铺满一屏 |
| 白色机器人 3D 渲染、橙色方块装置、硬币、玻璃管里的机器人(含 3 个视频) | 不复制:全部换成自绘几何 SVG(圆角方块、圆、连线、橙色小方块),首屏装置 + 两根玻璃管 + 网络连线图 + 黑框十字件,用 CSS 循环动画(漂浮 6–8s、旋转 18–24s、核心呼吸 2.4s、四点闪烁、大字闪烁)代替视频 |
| 原站玻璃气泡(div.bubble 的 move 动画) | 自己写的 `.bubble`:不规则圆角 + 径向渐变 + 9s 漂移,参数自定 |
| 合作伙伴 / 媒体 / 项目 logo | 文字 wordmark + 8 种自绘小几何图标,名称全部虚构(Hexmint、Arcvault、Hashline、Mempool Times、Driftnet、Lumapay 等) |
| 新闻缩略图(机器人场景插画) | 自绘 SVG 场景(圆角方块、降落伞弧、文档卡片) |
| 头像 / 团队照片 | Lorem Picsum 灰度照片(见素材来源) |
| 原站 logo | 自绘橙色圆角方块 + 两个黑方块 + 折线的 SVG,字标「Nodewell / LABS」 |
| 文案、项目名、人名、数据 | 全部重写:品牌 Nodewell Labs(不在已有品牌名单内),中文另写 |
| cookie 条 | 不做(按要求) |
| 原站宽屏用 rem 流式放大 | `.page-zoom` 在 1600 / 1800 / 1920 / 2200 / 2560px 分档整体放大 1.1–1.6 倍 |
| 手机端 Apply now | 原站手机顶栏有 Apply now;本模板手机端要放 EN / 中文 开关,宽度不够,按 skill 规定把重复的 CTA 在 sm 以下藏掉(菜单里仍有) |
| interaction-probe 报的「鼠标视差」 | 只是首屏走马灯本身在动(factor 恒为 -0.23,作用于 hero-marquee),不是视差,未做 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 评价头像 Mara Lindqvist | `https://picsum.photos/id/64/120/120` | Alexander Shustov — https://unsplash.com/photos/AHBiSKaENwc |
| 评价头像 Tomas Achebe | `https://picsum.photos/id/1005/120/120` | Matthew Wiebe — https://unsplash.com/photos/tBtuxtLvAZs |
| 评价头像 Ines Varga | `https://picsum.photos/id/1027/120/120` | Roksolana Zasiadko — https://unsplash.com/photos/LyeduBb2Auk |
| 评价头像 Leah Okafor | `https://picsum.photos/id/996/120/120` | Léa Dubedout — https://unsplash.com/photos/N6STB5KbRUU |
| 评价头像 Jonah Reyes | `https://picsum.photos/id/177/120/120` | Danka & Peter — https://unsplash.com/photos/tvicgTdh7Fg |
| 评价头像 Priya Raman | `https://picsum.photos/id/669/120/120` | Luke Pamer — https://unsplash.com/photos/oUhr-qMTJoc |
| 评价头像 Daniel Kowal | `https://picsum.photos/id/338/120/120` | Patryk Sobczak — https://unsplash.com/photos/9VPtNW84vGI |
| 团队 Sana Ortiz | `https://picsum.photos/id/65/430/366` | Alexander Shustov — https://unsplash.com/photos/2FrX56QL7P8 |
| 团队 Mei Tanaka | `https://picsum.photos/id/832/430/366` | hieu le — https://unsplash.com/photos/SrkuyPb3aUk |
| 团队 Clara Voss(也用作文章作者头像 `/id/978/120/120`) | `https://picsum.photos/id/978/430/366` | María Victoria Heredia Reyes — https://unsplash.com/photos/0Hvh69RZjXs |
| 团队 Owen Fairley | `https://picsum.photos/id/1012/430/366` | Scott Webb — https://unsplash.com/photos/uAgLGG1WBd4 |
| 团队 Hanna Berg | `https://picsum.photos/id/1011/430/366` | Roberto Nickson — https://unsplash.com/photos/7BjmDICVloE |
| 团队 Rafael Duarte | `https://picsum.photos/id/1006/430/366` | Vladimir Kudinov — https://unsplash.com/photos/-wWRHIUklxM |
| 装置、玻璃管、网络图、十字件、卡片图标、wordmark 图标、文章插画、logo | 内联 SVG(自绘,只有几何图形) | — |
| 图标 | lucide(Menu、ChevronLeft/Right、ArrowRight、ArrowUpRight、Plus、Check、CircleDot、Send、Twitter、Linkedin、PenLine) | ISC |

照片均为 Unsplash License(经 Lorem Picsum),全部 `grayscale`(对应原站黑白人像)。头像用要求的 `/id/<N>/120/120`;团队卡片照片框 215×183,120px 会糊,所以同一服务改用 `/id/<N>/430/366`(2 倍像素)。每张都按 600px 宽逐张看过:没有品牌标志、店招和可读文字。看过后弃用的:836(背景海报有乐队名)、91(相机机身有品牌字)、823(相机,可能有品牌标)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-pixel`、`--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(第 2 段:gridlines、brackets、btn-orange、notch、bubble、marquee、floaty、spin、pulse、blink、flicker、语言按钮、中文覆盖、宽屏缩放、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly these URLs"),自绘图在第 19 段给出完整 SVG(A0–A8 + MARK / serviceArt / postArt)
- [x] 每个区块都有容器类名、布局类名、内容原文(第 5–16 段)
- [x] 所有动画都有具体参数(走马灯 50s / 40s linear、标题擦入 0.6s 10 阶、卡片淡入 0.6s easeOut 错开 0.08s、FAQ 400ms、加号旋转 300ms、气泡 5–13s、漂浮 6–8s、旋转 18–24s;每段写明入场 / 滚动揭示 / 悬停有无)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(A0 / A8)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看截图仅凭文字可还原(App.tsx 与 prompt.md 的类名、文案、数据、SVG 一一对应;`tsc --strict` 通过)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,两边都是 14 块,无 `--map`):**99 / 100**(101 / 102 项通过),结论「量化达标」。色板、字号、区块数量全部 PASS
- 剩余 WARN 1 条:手机端 #8(Journal 区块)列数 原站 22 / 预览 3。原站这一块是一条装了 22 张文章幻灯片的 Swiper 轨道(其中只有 2–3 张可见),本模板只写了 3 篇文章,轨道就是 3 列;为了凑数加 19 篇假文章没有意义,保留
- 未比较:small 字号(原站没读到)。手量:小标签 12–14px `#636363`,与原站的 12/14px 灰色说明文字一致。首屏最大标题(h1 198px Silkscreen 400 / 原站 198px)、主按钮(原站橙色切角按钮 42px 高 14px 大写,预览同)都手量过
- 动效:原站滚动揭示 5 组(媒体 / 评价 / 团队 / FAQ / 文章),预览 7 组(同样 5 个区块,文章轨道和 FAQ 行分批进入多出 2 组);吸顶:原站吸顶图 top 80px,预览吸顶玻璃管 top 80px;走马灯 2 条对 2 条;悬停:主按钮(#f6f6f6 → #0e0e0e)、次按钮、橙色按钮(→ #0e0e0e + #f6f6f6 字)、项目卡片箭头格都有
- 肉眼对照 1440×900 / 390×844:区块顺序、细线网格节奏、标题框 + 装饰小格、橙色只在按钮和小方块,与原站一致;手机首屏按钮不折行
- 宽屏(两边都量):1920 — 原站 h1 250px、h2 80px、内容宽 1863px、页高 10702;预览视觉 h1 ≈257px、h2 ≈83px、内容宽 1818px、页高 11541。2560 — 原站 h1 250px、h2 101px、内容宽 2488px、页高 12991;预览视觉 h1 ≈317px、h2 ≈102px、内容宽 2336px、页高 14199(原站 h1 封顶 250px,预览随整体缩放略大)
- 交互实测:手机菜单开 / 关、FAQ 展开(答案 143px)/ 收起(0)、BIO 简介开 / 关、项目滑块前进 409px / 后退回 0、橙色按钮悬停变黑底浅字、EN ↔ 中文(`<html lang>` 切到 zh-CN,订阅按钮变「订阅」)都正常
- 双语:`i18n-check.mjs` 1440 / 390 的 en、zh 四项全部通过(放行项:品牌名、项目名、媒体名、人名、Telegram / LinkedIn / Discord、web3、CEO、COO、Cookie);中文首屏、密集区块(投资组合、媒体)、页脚截图看过,无重叠和难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(lenis@1.1.13)、picsum.photos / fastly.picsum.photos(头像),没有请求对方域名
- 禁用词计数:0;对方域名:只出现在本文件来源行
- 临时文件:原站截图、区块截图、预览截图、探针 JSON、挑图缩略图全部在会话 scratchpad 的 `site-capture/<域名>/` 里,交付后整目录删除(按要求不用 cleanup-temp.py)
