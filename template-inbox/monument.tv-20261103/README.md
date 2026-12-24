# Vistareel · Pinned-Scene Production Company Site

来源:https://monument.tv/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,Playwright 库直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Vistareel · Pinned-Scene Production Company Site` / `Vistareel · 钉屏叙事式影视制作公司官网`,标签见 meta.json,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构(桌面端每一幕钉在视口里,滚动驱动切角擦除;手机端按普通区块堆叠)

左侧 66px 红色竖栏(字标 / 汉堡 / 语言开关 / 竖排「Scroll for more」)→ 首屏:全屏视频 + 酒红、橙两块斜切色板 + 三色拼接的 180px 标题(随滚动以 0.3 倍速上移)+ 衬线引言 → 客户:斜边从右擦入到整幅的酒红幕 + 193.5px 标题 + 随滚动平移的标志带 → 关于:锯齿顶边升起(顶点同时向内收)的荒漠照片幕(照片带轻微视差)+ 竖排标题 → 团队:酒红幕从中线同时向上下打开 + 黑字标题 + 从底部滚入的 6 人名单(悬停出人像)→ 新闻:顶边是五点折线的米色幕升起 + 眼睛标记 + 横向卡片列 → 联系:三条堆叠色带,悬停展开;页脚升起时整块内容向中心缩小并上移 → 页脚:黑底细条纹 + 180px 字标 + 三栏信息,顶边四点折线升起,内容跟着边缘升到位。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Obviously Narrow / Larken / Neue Haas Grotesk Text(商业字体) | Anton / Fraunces / Inter(Google Fonts);中文标题 Noto Sans SC 900,正文 Noto Sans SC 400,衬线引言 Noto Serif SC 500 |
| 首屏 15 秒工作室 sizzle 视频 | Mixkit 免费视频 2385「man enjoying the wind」720p(7MB;1080p 有 78MB,太重),海报图取其 1080 缩略图 |
| 犹他州风景照 | Picsum #247(Georgia Dixon,Unsplash)红色岩壁 |
| 团队成员人像 | Picsum #91 灰度(Jennifer Trovato,Unsplash),六个人共用一张 |
| 四张新闻图 | Picsum #319 / #355 / #342 / #367 |
| 13 个电视网标志(图片) | 8 个虚构电视网字标,用展示字排成 382px 方格 |
| 斜条纹(canvas 绘制) | CSS repeating-linear-gradient |
| GSAP + Lenis + Swiper + Locomotive | requestAnimationFrame 读滚动进度写 clip-path;菜单、色带、人像用 motion/react(preview 用 CSS 过渡);卡片列是原生横向滚动 |
| 箭头、© 标、眼睛、字标等 SVG | 自绘内联 SVG / 文字字标 |
| 时区栏「2:19 AM MT」 | 浏览器本地时间 + 时区缩写,每分钟刷新 |
| 文案 | 全部重写(虚构公司 Vistareel、虚构人名和节目名),中文另写 |

注意:原站手机端在云端浏览器里时常返回「We couldn't verify the security of your connection」的拦截页,手机版版式是用真实手机 UA 的上下文二次采集到的(首屏橙色块 + 黑字标题、视频带播放钮、后续区块堆叠),模板照此做。

## 素材来源

| 槽位 | 地址 | 作者 / 许可 |
|---|---|---|
| hero-video | https://assets.mixkit.co/videos/2385/2385-720.mp4 (poster …/2385-thumb-1080-0.jpg) | Mixkit 免费许可(可商用、无需署名)— https://mixkit.co/free-stock-video/man-enjoying-the-wind-2385/ |
| about-bg | https://picsum.photos/id/247/1600/1200 | Georgia Dixon — https://unsplash.com/photos/wuHPFRWtDLI |
| team-portrait | https://picsum.photos/id/91/480/600?grayscale | Jennifer Trovato — https://unsplash.com/photos/baRYCsjO6z4 |
| story-1 | https://picsum.photos/id/319/878/600 | Kristian Karlsson — https://unsplash.com/photos/3V6ZTpZS-ag |
| story-2 | https://picsum.photos/id/355/878/600 | Mario Calvo — https://unsplash.com/photos/YOT6kS8YtEA |
| story-3 | https://picsum.photos/id/342/878/600 | Steven Lewis — https://unsplash.com/photos/r4He4Btlsro |
| story-4 | https://picsum.photos/id/367/878/600 | James Tarbotton — https://unsplash.com/photos/gm18kqu9TxQ |
| 标志、箭头、© 标、眼睛、字标 | 内联 SVG / 文字 | 自绘 |

Unsplash 和 Pexels、Pixabay 都拦截云端浏览器,Coverr 的 CDN 不允许外链;Mixkit 的视频页面有频率限制,但 assets.mixkit.co 的直链可用。所有图片都在约 600px 宽下逐张看过:没有品牌标志和可读文字(story-2 的老相机镜头上有细小铭文,不构成品牌)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-display` / `--font-serif` / `--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(斜条纹、钉屏轨道、竖排标题)并给出每一幕擦除多边形的起止值和进度区间
- [x] 每个素材位置都有完整地址("must be exactly this URL")或明确的占位说明(标志为文字方格)
- [x] 每个区块都有容器类名、布局(像素坐标)、内容原文
- [x] 所有动画都有具体参数(每幕的 clip-path 进度区间、标志带位移范围、菜单 0.5s cubic-bezier、色带 300→773px、人像 0.25s)
- [x] 所有图标都写了 lucide 组件名和尺寸(Play 28);其余标记给完整 SVG
- [x] logo 是完整 SVG 代码 / 文字字标(字标用展示字两行)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**钉屏模式 `--pinned`,按幕比**):**99 / 100(92 / 93 项通过),结论:量化达标**。唯一 WARN 是客户幕「图片 / 视频 有 vs 无」:原站的电视网标志是 13 张图片,模板按素材规则改成文字字标(见替代说明),属已知替代。钉屏模式是这次新加进 skill 的(`references/pinned-probe.js` + `compare.js --pinned`,见 `references/verify.md`),按幕量「钉住后视口里看得见的东西」和擦除多边形的顶点数 / 方向 / 擦完进度;第一轮按幕打分 65,逐项对照原站改了 7 处后到 99:
  1. 客户幕擦完后是整幅矩形(原来留着 22% 的斜边),0.3 擦完
  2. 关于幕的顶边顶点在升起时同时向内收(27.7% → 10%、92.7% → 75%),0.3 擦完;照片随滚动上移 225px
  3. 团队幕补上原站的擦除:从 50.7% 高度的一条横线同时向上下打开,0.3 擦完
  4. 新闻幕的顶边从「四块竖板」改成原站实测的五点折线(7 顶点),0.5 擦完
  5. 页脚的顶边改成四点折线(6 顶点),0.4–1 升起,内容块跟着边缘升到位;页脚层级原来被 `nth-of-type` 漏算(`<footer>` 不是 `<section>`),一直压在联系幕下面,现已加 `.track + footer.track { z-index: 6 }`
  6. 联系幕在页脚升起时内容向中心缩到 0.85 倍并上移 360px(原站实测,二次缓动)
  7. 首屏标题随滚动以 0.3 倍速上移;页脚四个栏目标签改成 `<h3>`(原站如此)
- 按区块(旧方式)的历史记录:四轮 53 → 68 → 68 → 71:第二轮把轨道改成和原站一样的重叠式(每一幕钉住时下一幕从上面擦入)、团队名单改成流式滚入,区块数从 7 对齐到 8;第四轮重新采了去掉 cookie 弹窗的原站数据,确认 12px「小字」是页脚容器的基础字号、808.5px「容器」是客户幕标题的 max-width,两处照原站改了。色板、全部字号字重、区块数量、圆角 / 阴影 / 渐变克制项、手机折叠都通过。剩余 16 项都是脚本在钉屏布局上的判定假象,不改结构去凑:
  1. 各幕「列数」(桌面 6 项、手机 7 项):脚本取「DOM 里前 400 个后代中第一个等宽多列容器」,原站取到的是 Swiper / 背景图层的隐藏结构(首屏 2、关于 4、手机团队 6),模板取到的是标志带(8)、新闻卡(4)、名单(3);两边版式一致
  2. 区块 #5 / #6 角色 content vs features:h3 计数造成(新闻卡标题、色带副标题都是 h3;原站只渲染第一张卡)
  3. 区块 #3 高度 5472 vs 900:脚本把模板的团队轨道拆成钉住的场景(900)和名单两块,原站同一处判成整条轨道
  4. 区块 #5 动效 有 vs 无:原站卡片带 hover 过渡,模板按「按钮和卡片无悬停变化」的克制项不加
  - 未比较项手量:按钮 18px 展示字大写 / 50px 高两边一致;原站没有带底色的「主次按钮」概念,所有按钮都是实色矩形
- 动效:原站 5 处 clip-path 揭示 + 首屏两块色板擦出 → 模板 7 幕全部按原站实测的多边形起止值和滚动区间重建(hero 0–900px、clients 1575–3000、about 5175–7300、stories 10989–13000、contact 13122–14697、footer 14697–16722);标志带 translateX 1338 → −3702 对应 −1800(8 格 × 382);人像悬停 实测出现;色带悬停 实测 300 → 773px;菜单 实测 clip-path inset 展开;语言切换 实测
- i18n-check:1440 / 390 × en / zh 全部通过(品牌名、人名、平台名、地址、邮箱放行)
- 肉眼对照:桌面 28 个滚动位置的拼图与原站逐幕对照,首屏两行标题、客户幕三行标题、关于幕两行竖排标题、团队名单滚入、新闻四板升起、色带、页脚都对上;手机 8 个位置拼图与原站手机版对照一致
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos(+ fastly.picsum.photos 跳转)、assets.mixkit.co;编译后已无 cdn.tailwindcss.com;无控制台错误
- 禁用词计数:0;域名命中:仅本文件
- 封面:原站首屏是视频被色板切开的那一帧,模板同规格(1440×900、2 倍、1200×750 webp)在视频加载 5s 后截取

**钉屏模式 99 ≥ 98,量化达标;唯一 WARN(标志图片 → 文字字标)是已记录的素材替代。** 旧的按区块方式仍是 71,那些 WARN 是区块切分在钉屏布局上量到隐藏层造成的,已由钉屏模式取代。

## 2026-11-05 第 7 节人工检查与宽屏修复

- 宽屏 1920 / 2560 和原站并排看,发现两处问题:左侧竖栏固定 870px 高,到屏幕中间就断了;整页按 1440 绝对像素排版,宽屏不放大(原站标题 1920 时 240px、2560 时 320px,按视口宽度缩放)。修复:宽于 1440 时整页 `zoom = max(1, min(宽/1440, 高/900))`(1920×1080 → 1.2,2560×1440 → 1.6;按高度封顶,16:9 屏底部不会被裁),`.scene` 和竖栏 `.rail-h` 的高度用 `100vh / var(--z)` 抵消缩放,滚动进度改用 `getBoundingClientRect()` 计算。改后页面总高 1920:20066(原站 20095)、2560:26755(原站 26793),每一幕都撑满视口,菜单浮层盖满整屏
- 中文首屏的大标题换成三行,黑色箭头压在「目」字上:中文下 `.hero-arrow` 下移到 top 470px
- preview.html、App.tsx、prompt.md 三处同步改
- 复核:原站当天在自动化浏览器里打不开(等 90 秒仍是空白页),没能重跑 compare.js。改为把改前、改后的 preview.html 逐像素对比(视频隐藏、图片和字体加载完再截):1440 英文 21 个滚动位置、390 英文 21 个位置全部一致,所以 **严格分 99(92 / 93)对 1440 / 390 仍然有效**;改动只影响宽于 1440 的屏幕和中文箭头
- i18n-check:1440 / 390 × en / zh 全部通过(放行品牌名、人名、电视网字标、地址、邮箱、社交平台名;检查用的是去掉视频源的副本,因为视频一直加载、等不到网络空闲)
- 手机 390:中英文首屏、中段、页脚和原站并排看过,按钮文字不折行
- 图片:沿用原记录(每张约 600px 看过);这次没换图

## 上传记录

- 2026-11-05 已发布:id `3fc01148d465`,https://design-vault-chi.vercel.app/t/3fc01148d465 (Chrome 扩展未连上,沿用当天用户同意的直接写库:R2 `items/3fc01148d465/index-mw3c9voa.html` + `cover-mw3c9voa.webp`,Neon 插入 items;没有发 Discord 通知)

