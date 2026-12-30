# Fernglass · Cream & Forest-Green Natural Wine Club Site

来源：https://dirtyvine.com/（仅记录出处；本模板为按其视觉语言重建的原创实现，不含对方的代码、文案、图片、视频或插画）
生成：2026-11-03，site-to-template（云端会话，无 Playwright MCP，探针用 `site-scout/scripts/run-probe.mjs` + playwright-core 跑）

## 上传步骤（Design Vault 后台 /admin/upload → 单个模板）

1. 第 1 步「网站来源」选 **HTML 文件**，选 `preview.html`（已预编译 Tailwind，没有 Play CDN）
2. 第 2 步「基本信息」按 `meta.json` 填：类型 **行业整站模板**，分类 **餐饮**，标题 / 简介 / 标签中英两版都在 `meta.json` 里；封面选 `cover.webp`（1200×750，16:10，首屏整屏，年龄弹窗关闭后截的）
3. 第 3 步「提示词与源码」：把 `prompt.md` 贴进「设计提示词」，`App.tsx` 贴进「源码」，语言选 tsx；点 **存为草稿**
4. 到 /admin/templates 打开草稿，看预览、提示词、源码三个标签页都正常再发布

## 做了哪些决定（用户要求不提问、按最接近原站的选）

- 范围：整站 → 行业整站模板；分类：餐饮（用户指定；也可归电商）
- 品牌名：**Fernglass**（虚构，不与库里 Keel / Lanternloop / Cook Forward / Vistareel / Fieldnote / Tagfall 重复）
- **不是钉屏站**：初筛说 4 幕 sticky，正式采集 scroll-probe 只报出 1 个 sticky（80px 顶栏），`parallaxHint` 只是提示，interaction-probe 没有任何动效库、视差、clip-path。所以没跑 pinned-probe，按 9 个普通区块做，compare.js 不加 `--pinned`
- 原站的 h1 是顶栏里的字标（24px），首屏大标题是 h2；本模板照搬这个结构（字标 `<h1>` 26px，各区块标题都是 `<h2>`），字号阶梯因此一一对上
- 年龄确认弹窗按 `role="dialog"` + `aria-modal` 做：白卡 400px、翠绿方块里放 logo、两个 157×40 直角描边按钮，点 Yes 关闭并恢复滚动，点 No 留在弹窗并显示一行提示；App.tsx 里是 React state，preview.html 里是原生 JS
- 顶栏：桌面端在首屏上透明、米白字，滚过 40px 变米白底深绿字（`.site-header.is-scrolled`）；手机端始终米白底，首屏视频块缩进 14px 边沟并带 20px 圆角（原站手机端就是这样）
- 原站的产品区和场合区在 DOM 里都是 8 / 6 张卡片横向滚动、桌面只露 4 张，本模板照做（8 个产品、6 个场合），右上角两个圆形箭头是 SVG 里画的圆（原站也不是 CSS 描边）
- 原站标准区的照片在手机端隐藏，本模板 `hidden lg:block`

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 swear-display（Adobe Fonts 商业字体，高反差编辑衬线） | **Fraunces** 500（Google Fonts） |
| 字体 swear-text（商业正文衬线） | **Newsreader** 500 / 600（Google Fonts） |
| 字体 DM Mono | DM Mono 500（Google Fonts，同名） |
| 中文字体 | **LXGW WenKai**（jsDelivr），标题正文共用一款：餐饮 / 生活方式、手作感的自然酒品牌 → 映射表第四行；中文大标题行高 1.3，`tracking-*` 字距归零 |
| 首屏野餐桌视频 + 绿色遮罩 | Mixkit 8292「Drone flying across a vineyard」720p（7.6MB）+ 自己写的 `.hero-tint`（rgba(58,100,67,.35) multiply） |
| 酒瓶照片 + 桃色 / 翠绿有机色块 | Unsplash 真实酒瓶照片（产品卡 2–8，见素材来源；2026-11-04 用户指出「没有图片」后把原来的 SVG 色块 + 酒瓶剪影换掉） |
| 植物 / 酒瓶 / 鸟形剪影插画（酒友会面板） | 自己写的三个翠绿 SVG 形状（嫩芽 / 瓶 / 叶鸟），同样位置、同样 180px 高 |
| 星芒 logo + 手写体字标 | 自己画的 12 瓣椭圆星芒 SVG + Fraunces 斜体字标 |
| 场合卡片、标准区、手记的照片 | Lorem Picsum（见素材来源） |
| 顶栏右侧 | 加了 EN / 中文 开关（两个 `data-lang` 椭圆按钮，`aria-pressed` 标记当前语言） |

平板(2026-12-25 改):顶栏并排要约 990px,所以电脑导航从 1024 开始,768 到 1023 用菜单按钮;链接间距 1024 起 60px,1280 起 120px。页脚三栏也从 1024 开始。输入框提示换成 `you@example.com`。

小屏手机(2026-12-30 改):390 以下语言按钮和右侧间距收紧,「中文」「购物车」不折行;「Not sure where to begin?」那条缩到 20px,框随文字变高。手机首屏的文字上下至少留 20px,英文 360 宽原来贴着图边。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| hero-video | https://assets.mixkit.co/videos/8292/8292-720.mp4（poster …/8292-thumb-720-0.jpg） | Mixkit「Drone flying across a vineyard」(id 8292)，Mixkit Stock Video Free License — https://mixkit.co/free-stock-video/drone-flying-across-a-vineyard-8292/ |
| club-card（产品卡 1，0.9:1） | https://picsum.photos/id/674/540/600 | Picsum #674 — Maja Petric（Unsplash，https://unsplash.com/photos/vGQ49l9I4EE） |
| bottle-2 Pét-Nat Rosé（0.9:1） | https://images.unsplash.com/photo-1616186560838-d08a27a023e7?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（棕榈旁混凝土凳上的两瓶桃红酒） |
| bottle-3 Field Blend（0.9:1） | https://images.unsplash.com/photo-1592119748016-a61c40a44320?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（木桌上贴洋红标签的绿色酒瓶） |
| bottle-4 Skin Contact（0.9:1） | https://images.unsplash.com/photo-1592361557595-f5f00f8e0ecb?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（大理石托盘上贴黄色标签的酒瓶） |
| bottle-5 Chilled Red（0.9:1） | https://images.unsplash.com/photo-1676024461918-ecf0b55674c7?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（海边沙石上的一瓶淡红酒） |
| bottle-6 Herbal Tonic（0.9:1） | https://images.unsplash.com/photo-1577996947118-d820138a697e?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（深色酒瓶 + 石杯 + 一杯红酒） |
| bottle-7 Village White（0.9:1） | https://images.unsplash.com/photo-1553703189-2f8ce8a11bcc?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（贴白标签的深色酒瓶特写） |
| bottle-8 Amber Dry（0.9:1） | https://images.unsplash.com/photo-1786282667688-742dd35b3747?w=540&h=600&fit=crop&q=80 | Unsplash，Unsplash License（木格架上的琥珀色大玻璃酒瓶） |
| collection-1（0.72:1） | https://picsum.photos/id/835/520/720 | Picsum #835 — Olenka Kotyk（Unsplash） |
| collection-2 | https://picsum.photos/id/225/520/720 | Picsum #225 — Vee O（Unsplash） |
| collection-3 | https://picsum.photos/id/292/520/720 | Picsum #292 — Webvilla（Unsplash） |
| collection-4 | https://picsum.photos/id/102/520/720 | Picsum #102 — Ben Moore（Unsplash） |
| collection-5 | https://picsum.photos/id/1080/520/720 | Picsum #1080 — veeterzy（Unsplash） |
| collection-6 | https://picsum.photos/id/425/520/720 | Picsum #425 — Daniel Robert（Unsplash） |
| standards（0.79:1） | https://picsum.photos/id/429/560/710 | Picsum #429 — Glen Carrie（Unsplash） |
| journal-1（1.47:1） | https://picsum.photos/id/493/660/450 | Picsum #493 — Jeffrey Deng（Unsplash） |
| journal-2 | https://picsum.photos/id/312/660/450 | Picsum #312 — Sonja Langford（Unsplash） |

Unsplash / Pexels / Pixabay 在这个环境打不开（403），Coverr 不许外链，所以照片全部用 Lorem Picsum、视频用 Mixkit 直链。2026-11-04 在本机用有界面 Chrome 打开 Unsplash 搜索页（无头模式同样 403），补了产品卡 2–8 的七张酒瓶照片：从约 50 张候选里挑出，每张在 540px 宽下看过，没有可读的品牌名（Pét-Nat、Skin Contact 两张只有看不清的极小侧边字）。所有照片都在约 600px 宽下逐张看过（Picsum 目录里挑出 11 张候选拼成对照表再看大图）：没有品牌标志、店招和可读文字；视频首帧也在 720 缩略图下看过，是纯葡萄园航拍。

## 检查清单（spec 第五节）

- [x] 开场列出了全部依赖库（React、Tailwind CSS v4、motion/react、lucide-react）
- [x] 字体有 Google Fonts 链接 + LXGW WenKai 的 jsDelivr 链接，并指定了 `--font-display` / `--font-serif` / `--font-mono`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS（hero-tint、site-header 变色、语言开关、手风琴）
- [x] 每个素材位置都有完整地址（"must be exactly this URL"）或明确的占位说明（SVG 路径逐字给出）
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数（图片 0.3s easeInOut 淡入、按钮 0.3s 颜色互换、手风琴 grid-template-rows 0.3s）
- [x] 所有图标都写了 lucide 组件名和尺寸（Menu 24、X 24、Plus 16、Instagram 18、ArrowRight 18）
- [x] logo 是完整 SVG 代码（12 个旋转椭圆）
- [x] 全文没有形容词式描述、没有相对引用、没有二选一（禁用词计数 0）
- [x] 不看任何截图，仅凭文字就能还原页面（App.tsx 和 preview.html 都只看 prompt.md 写）

## 验收记录

- **compare.js 最终得分（编译后的 preview.html，按序号，不用 `--map`）：85 / 100（70 / 82 项通过），结论：未达标（< 98）。** 连续三轮分数都停在 85，剩余 12 条 WARN 全部是测量假象，逐条如下：
  - 导航 高度 5374 vs 80、导航 定位 absolute vs sticky、区块 #0 高度 5374 vs 80：原站的 `<header>` 元素把整页包在里面（extract.js 读到高 5374px、position absolute），真正的顶栏是它里面一条 80px 的 sticky 条（scroll-probe 报 `sticky: header-bar 80px`）。本模板的顶栏就是 80px sticky，不为凑分把整页塞进 `<header>`
  - 按钮 secondary 圆角 8px vs 100%：原站第二组按钮是某个只出现 1 次的 60px / 8px / 米白描边按钮（页面上看不到是哪一个，可能是隐藏菜单里的）；本模板第二组是「Learn more / Read more」椭圆描边按钮，截图里原站这两个就是椭圆，不改
  - 手机 导航折叠 "2 个链接" vs "菜单按钮"：原站手机端的汉堡是一个 `<span>Navigation</span>`，不是 `<button>`，所以探针判成「没有菜单按钮」；本模板用真正的 `<button aria-label="Open menu">`，为了可访问性不改
  - 手机 #0 / #1 / #2 / #4 / #5 / #7 / #8 列数共 7 条：原站手机端第 0 块仍是那个 4695px 高的 `<header>` 包裹层，本模板的手机顶栏 60px 不到探针的 80px 门槛，所以从第 1 块起整体错位一格。把原站 1–9 对到本模板 0–8（`--mobile-map "1:0,2:1,…,9:8"`，只做核对、不作为报分）后手机端 9 个列数全部一致，只剩导航折叠 1 条 WARN，整体 94 / 100；按规则仍以按序号的 85 报
  - 色板、字号阶梯（h1 / h2 / h3 / body / small / button 的字号和字重）、容器宽度、页面总高、桌面 9 个区块的角色 / 列数 / 高度 / 卡片数 / 动效、primary 按钮四项、最常用圆角、阴影、渐变、手机 h1 全部 PASS
- 未比较的项：原站没有 h4，不计分；页面最大的标题（64px / 500 Fraunces，原站 64px / 500 swear-display）和主按钮（60px / 8px / #29a45a，悬停底色文字互换）两边手量一致
- 动效：原站滚动揭示 5 组（都是 img 的 opacity 0→1，0.3s ease-in-out）/ 预览 6 组（图片 + 酒友会插画 + 页脚 logo，同样 opacity 0.3s）；悬停：主按钮有（底色与文字色互换 0.3s）、卡片无（原站也无）；吸顶：两边都是 80px 顶栏
- 肉眼对照 1440×900 / 390×844：区块顺序、米白 + 深绿 + 翠绿的比例、衬线大标题 + 等宽小字的层级、椭圆 / 直角两种按钮、沙色面板的留白节奏都对得上；手机端首屏缩进卡片、横向滚动卡片、标准区去图、手记单列、页脚四行都和原站一致
- 宽屏 1920 / 2560：原站首屏 100vh（1080 / 1440），预览改成 `md:min-h-screen` 后同样 100vh；4 张卡片一排、1 排 14px 边沟两边一致；页面总高 5973 / 6803 vs 原站 6191 / 6551
- 中文：首屏、产品卡、酒友会面板、页脚都看过，没有重叠和难看的断行（「亲手挑选，月月送」特意控制在 7 字避免 64px 下孤行）；`i18n-check` 全部通过（默认英文、开关 1440 / 390 都可见、中文无漏翻、无横向溢出；酒农名、品牌名、邮箱按 `--allow` 放行）；`document.fonts.check` 确认 Fraunces 和 LXGW WenKai 都已生效
- 交互：年龄弹窗 No → 显示提示、Yes → 关闭；手机菜单开 / 关；手风琴开 / 关（一次只开一项，加号转 45°）；产品行「Next」箭头滚动一张卡；语言切换中 / 英往返；滚动后顶栏变色 —— 都实际点过并截图确认，无控制台错误
- preview.html 外部请求：fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net（LXGW WenKai）、assets.mixkit.co、picsum.photos / fastly.picsum.photos；编译后已无 cdn.tailwindcss.com；没有请求对方域名
- App.tsx：这个环境没有安装 react / motion / lucide-react 的类型，只用桩类型过了一遍 `tsc --strict`（语法和 JSX 结构无错；剩下的 4 条是桩类型推断不出 `useContext` 泛型和 `onSubmit` 事件类型造成的，真实类型下不存在）
- 禁用词计数：0；域名命中：仅本文件
- 清理：cleanup-temp.py 删除本次运行的临时图片 21 张 + `site-capture/<域名>/` 目录，约 8.6 MB
- **2026-11-04 换图**：产品卡 2–8 的 SVG 换成 Unsplash 照片（App.tsx、preview.html、prompt.md 同步，删掉不再用的 BottleArt 组件，中文字典加了 7 条 alt）。实测 1440 / 390 / 1920 中文：8 张图全部加载，横向滑到底后都会淡入，无控制台错误。换图后没有重新跑 compare.js（原站采集已清理），严格分仍按 85 记，未达标。

**严格分 85，用户同意例外**（2026-11-04）：用户看过换图后的预览说「可以上传了」，已发布，线上条目 id `de11e9846322`。meta.json 简介同步改成「产品卡配真实酒瓶照片」。
