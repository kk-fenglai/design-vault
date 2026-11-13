# Now & Often · Retro Poster Wine Shop

来源:https://sometimesalways.com.au/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或「粘贴代码」把 preview.html 内容贴进去)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **电商**,标题 `Now & Often · Retro Poster Wine Shop` / `Now & Often · 复古海报风葡萄酒网店`,标签 `Cream & tomato red, Retro poster lettering, Starburst stickers, Real bottle photos, Ruled product grid, Bilingual EN/ZH` / `奶黄配番茄红, 复古海报字, 爆炸贴, 实拍酒瓶, 线框商品网格, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

全页纸张颗粒层 → 60px 顶栏(不吸顶:左字标 / 居中 10 个链接,两个红色高亮 / 右侧竖线分隔的搜索、心愿单、橙色四角星购物车计数、EN / 中文)→ 42px 金黄促销条(衬线字,0.6s 淡入)→ 番茄红 20px 圆角首屏(1440 宽 580px,随宽度增高、上限 724px;两行 Bowlby 叠影海报字 + 倾斜手写体 + 黑色爆炸贴 + 金黄胶囊按钮)→ 红色走马灯 A(★,30s)→ 四格分类卡(整幅实拍酒瓶照片 + 黄色海报字 + 爆炸贴;h3 标题 + → → →)→ 两行四张橙色灯芯绒沙发大卡(沙发上立一幅拱形黑框的实拍酒瓶照片,带 8px 硬投影;绿 / 紫 / 黄 / 绿海报标题)→ 红色走马灯 B(✦,32s,字距 0.08em)→ 100px「Best Sellers This Week」→ 36 款商品线框网格(4 × 9,每格 651px:名称、划线价 + 现价、标签胶囊、心愿、爆炸贴、3:4 圆角黑框的实拍酒瓶照片、「Add to Cart」下划线按钮,悬停填蜂蜜黄)→ 订阅区(左照片右表单)→ 6 行蜂蜜黄 FAQ → 页脚(11 个链接、版权、4 行法务)。另有侧滑购物车(橄榄色半透明遮罩、进度条、5 个搭配推荐、橙色结账按钮)和右下角橙色客服按钮。

手机 390:顶栏只留字标、心愿单、购物车、EN / 中文、「Menu」文字按钮(展开 10 个链接);促销条 12px 不折行;首屏 480px;分类 2 × 2;大卡与订阅区单列;商品 2 列 400px;按钮 47px / 30px 圆角 / 15px 字。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 品牌名、logo | 虚构品牌 Now & Often,Leckerli One 两行 SVG 字标 |
| 正文字体 Founders Grotesk(商业) | Schibsted Grotesk 400 / 500 |
| 促销条衬线 Sunset Serial(商业) | Young Serif 400 |
| 首屏、分类卡、大卡里的手绘海报字(都是图片) | Bowlby One + 2–3px 描边 + 4–8 层叠影 text-shadow;手写体用 Leckerli One |
| 中文 | 气质表「粗体展示、潮流、海报」行:标题 Noto Sans SC 900,正文 Noto Sans SC 400 / 500;海报字行高 1.15,手写词改用 Noto Sans SC 900 并缩到 64 / 108px |
| 酒瓶、商品实拍图 | Unsplash 实拍照片,36 款商品每款一张不重复(按酒的类型配:红、白、桃红、橙酒、起泡、易拉罐),商品格里是 3:4 圆角黑框照片卡;分类卡整幅铺照片;大卡是沙发上的拱形相框;购物车推荐是 40×48 缩略图(2026-11-13 用户要求把自绘 SVG 酒瓶全部换成真实酒瓶) |
| 分类卡的木墙 + 黄桌面实拍 | 每类一张整幅实拍(红、白各一张砧板上的酒瓶加酒杯,桃红在花丛间,起泡配两只高脚杯);原来的木板照片、正片叠底和黄色桌面色块已去掉 |
| 大卡的橙色灯芯绒沙发实拍 | 纯 CSS 灯芯绒(竖条纹 + 两个纽扣凹点 + 坐垫缝线)+ 全页噪点颗粒 |
| 「25% OFF STOREWIDE」爆炸贴图片 | 自绘 20 角 SVG 星形「25% / OFF / ANY SIX」 |
| Black Friday 促销文案、真实酒名、价格 | 全部重写:春季新酒、任选六瓶七五折;36 款虚构酒名和价格(现价 = 原价 × 0.75) |
| 订阅区的电话 + 酒瓶静物照 | Unsplash 静物:午后阳光下的酒瓶、葡萄和柠檬 |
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
| 分类卡 RED(购物车「House Red 1L」缩略图同一张) | https://unsplash.com/photos/j47vFfT_6TM | Unsplash License |
| 分类卡 WHITE | https://unsplash.com/photos/RBZJ7LBbrcA | Unsplash License |
| 分类卡 ROSÉ | https://unsplash.com/photos/Qj8Czw3lEuw | Unsplash License |
| 分类卡 BUBBLY | https://unsplash.com/photos/bnZen7mnKtU | Unsplash License |
| 大卡 CULT PICKS | https://unsplash.com/photos/xTmIOJCd23U | Unsplash License |
| 大卡 UNDER $50 | https://unsplash.com/photos/SFMY0O0EcoU | Unsplash License |
| 大卡 UNDER $30 | https://unsplash.com/photos/sYllqGDl_mY | Unsplash License |
| 大卡 ORGANIC | https://unsplash.com/photos/vmOHnyy8H0s | Unsplash License |
| 订阅区静物 | https://unsplash.com/photos/Ab23zn9_dJ0 | Unsplash License |
| 购物车 Picnic Rosé Can | https://unsplash.com/photos/oIrz3N9o_7M | Unsplash License |
| 购物车 Ginger Fizz Soda | https://unsplash.com/photos/5YSHY5jBojY | Unsplash License |
| 购物车 Olive Oil Crisps | https://unsplash.com/photos/YYDeTuqUHAs | Unsplash License |
| 购物车 Tinned Sardines | https://unsplash.com/photos/DUM7Xk2zaKM | Unsplash License |
| 商品 Paddock Lane Skin-Contact Riesling | https://unsplash.com/photos/GcAjQcxEta4 | Unsplash License |
| 商品 Copperhill Chardonnay | https://unsplash.com/photos/_YX4qFzkNtY | Unsplash License |
| 商品 Little Comet Sparkling Brut | https://unsplash.com/photos/t2Z5SMwIOyQ | Unsplash License |
| 商品 Tidewater Pinot Noir | https://unsplash.com/photos/8t2DI4hKS4o | Unsplash License |
| 商品 Juniper Row Grenache Rosé | https://unsplash.com/photos/pXyNqLpNqAU | Unsplash License |
| 商品 Mossgate Field Blend | https://unsplash.com/photos/WFgbCAkGOeM | Unsplash License |
| 商品 Sundial Fiano | https://unsplash.com/photos/IebNVvFSY84 | Unsplash License |
| 商品 Hollow Oak Shiraz | https://unsplash.com/photos/Zi4NmoGSnNs | Unsplash License |
| 商品 Bluebell Pét-Nat Rosé | https://unsplash.com/photos/YNGHKHqPdTs | Unsplash License |
| 商品 Stonefruit Club Sauvignon Blanc | https://unsplash.com/photos/GLOZKBTJiaM | Unsplash License |
| 商品 Marigold Orange Pinot Gris | https://unsplash.com/photos/kmCo7g8xxac | Unsplash License |
| 商品 Night Heron Nebbiolo | https://unsplash.com/photos/12MlCD5KlYw | Unsplash License |
| 商品 Ferris Wheel Lambrusco | https://unsplash.com/photos/Dc_9783dht8 | Unsplash License |
| 商品 Saltbush Vermentino | https://unsplash.com/photos/5r5xRCAxpbk | Unsplash License |
| 商品 Red Kite Cabernet Sauvignon | https://unsplash.com/photos/V27db_3Lvmo | Unsplash License |
| 商品 Lemon Grove Spritz Can | https://unsplash.com/photos/7gCVNMvpr3E | Unsplash License |
| 商品 Quarry Road Chenin Blanc | https://unsplash.com/photos/MpHT305MPcg | Unsplash License |
| 商品 Velvet Hour Gamay | https://unsplash.com/photos/BRqCVHO35lU | Unsplash License |
| 商品 Wild Fennel Blanc de Blancs | https://unsplash.com/photos/bTLY5vK7Xis | Unsplash License |
| 商品 Dusty Boots Tempranillo | https://unsplash.com/photos/XAy7KtDYSKw | Unsplash License |
| 商品 Seaglass Albariño | https://unsplash.com/photos/RIuOQnwvovA | Unsplash License |
| 商品 Moth & Lantern Syrah | https://unsplash.com/photos/Up3m-lh1sr0 | Unsplash License |
| 商品 Coral Bay Rosé | https://unsplash.com/photos/OfxhNifjvUU | Unsplash License |
| 商品 High Meadow Grüner Veltliner | https://unsplash.com/photos/R9tV3-8RqSA | Unsplash License |
| 商品 Tin Roof Montepulciano | https://unsplash.com/photos/1LYGf6htfPg | Unsplash License |
| 商品 Honeycomb Late Harvest Semillon | https://unsplash.com/photos/PDjxSvN3KV0 | Unsplash License |
| 商品 Pepperberry Sangiovese | https://unsplash.com/photos/MNOh4Ifa9N0 | Unsplash License |
| 商品 Blood Orange Soda | https://unsplash.com/photos/MK3zjQm9Ymw | Unsplash License |
| 商品 Bright Side Prosecco | https://unsplash.com/photos/7La5Eg9iVSc | Unsplash License |
| 商品 Cinder Cone Mencía | https://unsplash.com/photos/uStPpZQgyqw | Unsplash License |
| 商品 Pale Moon Pinot Blanc | https://unsplash.com/photos/j6UEnn0ryUY | Unsplash License |
| 商品 Old Fence Mataro | https://unsplash.com/photos/XHr4ax263bc | Unsplash License |
| 商品 Cloudline Riesling | https://unsplash.com/photos/8ZWzBqtBw2k | Unsplash License |
| 商品 Kingfisher Chilled Red | https://unsplash.com/photos/vSoBXfd23ds | Unsplash License |
| 商品 Lighthouse Crémant Rosé | https://unsplash.com/photos/HyuF331jqBc | Unsplash License |
| 商品 Field Day Zero-Alc Sparkling | https://unsplash.com/photos/fDP0zTuWqJo | Unsplash License |
| 爆炸贴、灯芯绒沙发、四角星、logo | 内联 SVG / CSS(自绘几何图形) | — |
| 图标 | lucide(Search、Heart、X、ChevronDown、MessageCircle) | ISC |

照片全部直接引用 images.unsplash.com(免费授权的照片,不含 Unsplash+),图片地址在 App.tsx 里按照片 id 拼出来,每张都在页面里按实际大小看过。

**注意酒标**:实拍酒瓶大多带真实酒庄的酒标,部分在商品格里能看清字(如 Chardonnay、Prosecco、Chianti 产区名和小酒庄名),和模板里虚构的酒名对不上。挑图时避开了大众熟知的大牌,没有酒标或看不清的优先;用这个模板做真实项目时请换成自己的产品图。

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

## 2026-11-13 换成实拍酒瓶

- 用户要求:预览里的酒瓶全部换成真实的酒瓶,并且要好看。49 个自绘 SVG(4 分类 + 4 大卡 + 36 商品 + 5 购物车推荐)全部换成 Unsplash 照片;订阅区的 Picsum 咖啡杯也换成酒瓶静物(本机当时连不上 picsum.photos,图是裂的)。现在页面不再请求 picsum
- 选图:在 Unsplash 上按 31 组关键词看了约 670 张竖图,初选 93 张放大看,最后用 49 张;偏亮色、暖色、彩色背景,和奶黄 + 番茄红的底色搭,黑底的基本没用
- 样式:新增 `.bottle-shot`(商品照片卡)、`.bottle-frame`(大卡拱形相框,8px 硬投影)、`.cart-thumb`(购物车缩略图)三个类,写在 App.tsx 顶部的 CSS 和 prompt.md 第 2 节;没有新增 Tailwind 类,preview.html 不用重新编译
- 顺带修的:preview.html 里 `.fade.in` 原来带 `transform: none`,会把大卡酒瓶的 `-translate-x-1/2` 冲掉(酒瓶其实偏右),现在只改透明度
- 验证:1440 宽 50 张图全部加载、0 个酒瓶 SVG 残留、无脚本报错、无横向溢出;390 宽商品 2 列正常;加入购物车打开抽屉、5 张缩略图正常;切中文后商品图的 alt 变中文;App.tsx 用 react 19 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict --noUnusedLocals` 通过;封面重新生成
- 没做:compare.js 没有重跑(原站的探针数据在首次交付后已删除)。区块数、列数、卡片高度都没变,页面总高 10369 → 10308;大卡相框多了一处 box-shadow,上面「验收记录」里的 100 分是换图之前的结果

## 上传记录

- 2026-11-13:换成实拍酒瓶后用户验收预览,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `e5b1a62e4852`。上传前查重无 Now & Often 条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 161508 字节、封面 61140 字节,与本地一致;`GET /api/items` 里 status=published,中文标题在,提示词和源码都有;线上共 94 个条目
