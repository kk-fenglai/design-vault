# Now & Often · Retro Poster Wine Shop

来源:https://sometimesalways.com.au/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或「粘贴代码」把 preview.html 内容贴进去)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **电商**,标题 `Now & Often · Retro Poster Wine Shop` / `Now & Often · 复古海报风葡萄酒网店`,标签 `Cream & tomato red, Retro poster lettering, Starburst stickers, Drawn bottles, Ruled product grid, Bilingual EN/ZH` / `奶黄配番茄红, 复古海报字, 爆炸贴, 手绘酒瓶, 线框商品网格, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

全页纸张颗粒层 → 60px 顶栏(不吸顶:左字标 / 居中 10 个链接,两个红色高亮 / 右侧竖线分隔的搜索、心愿单、橙色四角星购物车计数、EN / 中文)→ 42px 金黄促销条(衬线字,0.6s 淡入)→ 番茄红 20px 圆角首屏(1440 宽 580px,随宽度增高、上限 724px;两行 Bowlby 叠影海报字 + 倾斜手写体 + 黑色爆炸贴 + 金黄胶囊按钮)→ 红色走马灯 A(★,30s)→ 四格分类卡(木墙照片 + 黄桌面 + 手绘酒瓶 + 黄色海报字 + 爆炸贴;h3 标题 + → → →)→ 两行四张橙色灯芯绒沙发大卡(绿 / 紫 / 黄 / 绿海报标题)→ 红色走马灯 B(✦,32s,字距 0.08em)→ 100px「Best Sellers This Week」→ 36 款商品线框网格(4 × 9,每格 651px:名称、划线价 + 现价、标签胶囊、心愿、爆炸贴、手绘酒瓶 / 四连罐、「Add to Cart」下划线按钮,悬停填蜂蜜黄)→ 订阅区(左照片右表单)→ 6 行蜂蜜黄 FAQ → 页脚(11 个链接、版权、4 行法务)。另有侧滑购物车(橄榄色半透明遮罩、进度条、5 个搭配推荐、橙色结账按钮)和右下角橙色客服按钮。

手机 390:顶栏只留字标、心愿单、购物车、EN / 中文、「Menu」文字按钮(展开 10 个链接);促销条 12px 不折行;首屏 480px;分类 2 × 2;大卡与订阅区单列;商品 2 列 400px;按钮 47px / 30px 圆角 / 15px 字。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 品牌名、logo | 虚构品牌 Now & Often,Leckerli One 两行 SVG 字标 |
| 正文字体 Founders Grotesk(商业) | Schibsted Grotesk 400 / 500 |
| 促销条衬线 Sunset Serial(商业) | Young Serif 400 |
| 首屏、分类卡、大卡里的手绘海报字(都是图片) | Bowlby One + 2–3px 描边 + 4–8 层叠影 text-shadow;手写体用 Leckerli One |
| 中文 | 气质表「粗体展示、潮流、海报」行:标题 Noto Sans SC 900,正文 Noto Sans SC 400 / 500;海报字行高 1.15,手写词改用 Noto Sans SC 900 并缩到 64 / 108px |
| 酒瓶、商品实拍图 | 自绘 SVG 酒瓶(波尔多 / 勃艮第 / 起泡 / 莱茵 4 种瓶型 + 6 种酒标形状,每瓶不同颜色)和四连罐 |
| 分类卡的木墙 + 黄桌面实拍 | Picsum 木板照片 + `#b4581f` 正片叠底 + `#f2d21b` 色块桌面 |
| 大卡的橙色灯芯绒沙发实拍 | 纯 CSS 灯芯绒(竖条纹 + 两个纽扣凹点 + 坐垫缝线)+ 全页噪点颗粒 |
| 「25% OFF STOREWIDE」爆炸贴图片 | 自绘 20 角 SVG 星形「25% / OFF / ANY SIX」 |
| Black Friday 促销文案、真实酒名、价格 | 全部重写:春季新酒、任选六瓶七五折;36 款虚构酒名和价格(现价 = 原价 × 0.75) |
| 订阅区的电话 + 酒瓶静物照 | Picsum 红桌面咖啡杯照片 |
| 原站购物车抽屉(读到 5 个隐藏的黄色方形按钮) | 自建侧滑购物车,5 个搭配推荐用同样的方形黄色「Add」按钮 |
| 第三方客服气泡 | 同色(#eb6e15)圆形按钮,只作装饰入口 |
| interaction-probe 报的「反向鼠标视差」 | 只是走马灯自己在动,不是视差,未做 |

需要选择时按「最接近原站」定:
- 商品网格做 **36 款(4 列 × 9 行)**:初筛写的是 4 × 4,但本次采集时原站是 36 款、9 行、区块高 5860px;做成 4 × 4 会让区块高度、列数(flex 子项数)和页面总高都对不上,所以按原站现状做
- 首屏不用 `<h1>`(原站首屏是图片,没有 h1;页面的 h1 放在顶栏里的 sr-only 标题),首屏高度随视口增高到 724px 封顶(原站 1920 / 2560 宽都是 724px)
- 首屏、分类、大卡的标题用文字而不是图片,便于翻译和修改

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 分类卡木墙 | `https://picsum.photos/id/307/640/640` | Keith Misner — https://unsplash.com/photos/h0Vxgz5tyXA |
| 订阅区咖啡杯 | `https://picsum.photos/id/63/1360/1360` | Justin Leibow — https://unsplash.com/photos/ZJsseAxEcqM |
| 41 个酒瓶 / 罐、爆炸贴、灯芯绒沙发、四角星、logo | 内联 SVG / CSS(自绘几何图形) | — |
| 图标 | lucide(Search、Heart、X、ChevronDown、MessageCircle) | ISC |

照片为 Unsplash License(经 Lorem Picsum),都放到 600px 宽看过:没有品牌标志、店招或可读文字(木板上只有鞋印)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react),并提到 EN / 中文 切换
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / serif / display / script`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(颗粒层、三种叠影海报字、灯芯绒、走马灯、淡入、悬停、语言按钮、中文排版、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly these URLs");自绘图在第 4 段给出瓶型路径、酒标规则、罐、爆炸贴、logo、四角星
- [x] 每个区块都有容器类名、布局类名、内容原文;36 款商品数据以 JSON 给出
- [x] 所有动画都有具体参数(促销 0.6s、首屏 0.4s、图片 0.2s 淡入 / 酒瓶 0.9→1、走马灯 30s / 32s、悬停 300ms、FAQ 箭头 300ms、抽屉 300ms)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段 20 个)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 prompt.md 一一对应;中文字典 139 条,prompt / App / preview 三处逐条比对一致)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(69 / 69 项通过),结论:量化达标**,没用 `--map` / `--pinned`(原站无吸顶、无钉屏)
  - 各轮:99(导航定位 relative,原站 static)→ 100(菜单面板改为相对页面定位,顶栏回到 static)→ 100(编译后)→ 100(首屏改为随宽度增高后重新编译重打)
  - 对比项:色板(页面 #ffecbd,背景 #59611d@50% / #ffecbd / #f8a500,文字 #000000 / #1a1a1a / #e63946,强调 #eba900 / #eb6e15)、字号阶梯(h2 25 / h3 25 / body 20 / button 20,字重 400–500)、容器 1420px、页面总高 10369 vs 10334、导航 60px static 12 个链接无模糊、10 个区块(颗粒层、首屏、分类 4 列、两行 2 列大卡、标题、36 子项商品网格、订阅 2 列、FAQ、页脚)的角色 / 列数 / 高度 / 动效、主按钮 62px / 40px / 透明 / 有悬停、次按钮 31px / 方角 / #eba900、最常用圆角 20px、有阴影(仅客服按钮)、手机端不报菜单按钮、手机列数
- 未比较项:h1(原站没有)、small(原站没有)。手量补充:首屏最大字 Bowlby 110px / 手写 170px,原站首屏是一张 1400×580 图片,标题在图内约 100px 高,位置同为居中
- 滚动揭示:原站 12 组(图片 opacity 0 → 1、商品图 scale 0.9 → 1,0.2s);预览所有照片与酒瓶同参数(12 组)
- 交互实测:EN / 中文 → `html[lang=zh-CN]`、`<title>` 变中文、`localStorage.lang=zh`、刷新后仍是中文、切回 EN 还原;加入购物车 → 计数 +1 并打开抽屉,点遮罩关闭;FAQ 展开 / 收起;「Add to Cart」悬停变 rgb(235,169,0);手机「Menu」展开 / 收起链接面板
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Now & Often、Instagram);「可能溢出」只有收起在屏幕外的购物车抽屉和 sr-only 的 h1,属正常。中文首屏、分类、商品网格、FAQ、页脚截图都看过(首屏手写词的字号问题已修),无重叠、无难看断行
- 字体实测:document.fonts 里 Bowlby One、Leckerli One、Schibsted Grotesk 400/500、Young Serif、Noto Sans SC 400/500/900 均为 loaded
- 手机 390 并排:原站和预览首屏都是「字标 + 方格图标 + Menu → 促销条 → 红色圆角首屏 → 红色走马灯 → 2 × 2 分类」;无横向溢出(scrollWidth 390),按钮文字不折行
- 宽屏:原站 1920 / 2560 首屏 724px、页面 12365 / 15341px、商品格约 439 / 599px;本模板首屏 724 / 724px、页面 11318 / 12438px、商品格 480 / 640px(满宽 4 列)。原站首屏里的字随图片放大,本模板字号固定;宽屏商品格比原站宽约 40px,记录在此
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 18 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict` 0 错误,并用 react-dom/server 渲染通过(36 张商品卡)
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 促销条 + 红色首屏 + 走马灯 + 分类卡顶部)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图
