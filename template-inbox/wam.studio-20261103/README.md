# Helm North · Colour-Bar Architecture Studio Site

来源:https://wam.studio/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **房地产**,标题 `Helm North · Colour-Bar Architecture Studio Site` / `Helm North · 彩色竖条建筑事务所官网`,标签 `White, Saturated colour bars, Grotesk display type, Project slider, Overlapping colour blocks, Bilingual EN/ZH` / `白底, 饱和色块, 无衬线大字, 项目轮播, 交叠色块, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

白色固定顶栏 64px(左:自绘 HN 色条小标 + HELM NORTH 字标;右:EN / 中文、搜索、目录按钮 → 全屏目录层)→ 首屏色条字母图形(30 列网格 × 7 行 70px,14 根直角色条拼成 H、N 和两道竖条,1s 自上而下生长、逐根延迟 0.06s)→ 92px 标题 + 同形状的 #ececec 灰色字母图形(随滚动以 -0.12 倍上移,1.4s 缓动跟随)→ 55px 陈述(三个错位短语 + 约 190 字的段落)→ 17 张项目轮播(上方 4 根色条,1370×700 照片,左下项目名、右下箭头和「01 / 17」计数,点照片下一张)→ 两行 55px 标语 + 灰色链接 → 「02 — 实践」标签 → 五根色条阶梯 → 理念区(左侧 17 列网格 L 形色块,右侧 42% 两组 80px 标题 + 30px 正文 + 灰色链接,两层重叠)→ 「03 — 项目」标签 → 色条横楣 → 项目一(色块层与 1270×714 照片 + 55px 标题交叠,蓝 / 黄色块压在标题后)→ 三根短色条 → 项目二、三、四(各自的色块框、刻度条、照片、55px 标题、灰色链接)→ 订阅(55px 一句 + 灰色 Subscribe,点开内嵌邮箱表单,提交不发送、显示感谢)→ 获奖(左下色块框 + 压在上面的 55px 陈述,右上 480px 新闻卡,h3 30px)→ 页脚(浅灰色块 + Follow / Instagram / LinkedIn / Subscribe for updates + 12px 法务行)。

手机 390:顶栏不折叠(同桌面);首屏仍是 30 列色条(行高 40px),h1 30px、h2 40px;5 个装饰条 / 标签区隐藏;理念区和项目一的两层改为上下堆叠(色块 8 列 / 14 列在上,文字在下);获奖色块 8 列。≥1536px 时容器从 1370px 放宽为「整宽减 70px」(原站是流体宽度)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示 / 正文字体 die-grotesk-a / b(Typotheque 商业字体) | Inter Tight 400(字标 600)— 同类中性 grotesk,字宽比 Inter 更接近 |
| 中文 | 英文标题是中性无衬线、瑞士式版面 → 映射表第 2 行,标题和正文都用 Noto Sans SC 400(虽是建筑行业,但版面不是衬线 / 编辑感,所以不用 Noto Serif SC);中文 `.display` 行高 1.3,`h2` 用 `word-break: keep-all` 在逗号处断行 |
| 原站的字母色条图形 | 自绘 HN 色条字母图形(同样的配色与列宽节奏:约 144px 宽色条、约 100px 间隔),不照抄字母形状 |
| 轮播里 3 段视频 + 建筑摄影 | 17 张 Lorem Picsum 静态照片(省略视频) |
| 人物、项目照片 | Lorem Picsum 建筑 / 室内 / 城市照片 |
| 首次打开的 Acknowledgement of Country 全屏开场层 | 不做(地区文化相关的开场声明,不属于可复用的视觉模板) |
| 原站 logo | 自绘 22×16 色条 HN 小标 SVG |
| 文案、项目名、奖项、媒体名 | 全部虚构重写(Helm North、Saltmarsh Commons、Studio Quarterly 等),中文另写 |
| 原站的拖拽轮播(Swiper) | 点击 / 箭头切换,0.9s 缓动平移 |
| 主观初筛里说的「自定义光标、平滑滚动」 | interaction-probe 没探到自定义光标和平滑滚动库(cursor 为空、无 Lenis / Locomotive),按「没采到不编」不做 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 轮播 1 Tidewater Library | `https://picsum.photos/id/1031/1600/820` | Mike Wilson — https://unsplash.com/photos/rM7B4DheQc0 |
| 轮播 2 Meridian Exchange Tower | `https://picsum.photos/id/1048/1600/820` | Anthony DELANOIX — https://unsplash.com/photos/b5POxb2aL9o |
| 轮播 3 Copperline Offices | `https://picsum.photos/id/1076/1600/820` | Samuel Zeller — https://unsplash.com/photos/WlD3vixTVUg |
| 轮播 4 Stepwell Gallery | `https://picsum.photos/id/1081/1600/820` | Julien Moreau — https://unsplash.com/photos/688Fna1pwOQ |
| 轮播 5 Lantern Hall Chapel | `https://picsum.photos/id/508/1600/820` | Jeff Sheldon — https://unsplash.com/photos/u3gES0SUsnI |
| 轮播 6 Fjord Cycle Bridge | `https://picsum.photos/id/620/1600/820` | Matthew Wiebe — https://unsplash.com/photos/HeVd38MWnw4 |
| 轮播 7 Southgate Interchange | `https://picsum.photos/id/621/1600/820` | Calvin Chin — https://unsplash.com/photos/LH9u2Us4T7A |
| 轮播 8 Seabright Residences | `https://picsum.photos/id/622/1600/820` | Rúben dos Santos — https://unsplash.com/photos/DROwSrK20nE |
| 轮播 9 Parkside Housing Block | `https://picsum.photos/id/887/1600/820` | Roman Kraft — https://unsplash.com/photos/7sMHTVJ0OTA |
| 轮播 10 Weave Pavilion | `https://picsum.photos/id/893/1600/820` | Samuel Zeller — https://unsplash.com/photos/j0g8taxHZa0 |
| 轮播 11 Sail Hall | `https://picsum.photos/id/942/1600/820` | Carl Nenzen Loven — https://unsplash.com/photos/busqfOj6i80 |
| 轮播 12 Grid House Tower | `https://picsum.photos/id/948/1600/820` | Mihail Ribkin — https://unsplash.com/photos/VjmlDjePHjE |
| 轮播 13 Rotunda Museum | `https://picsum.photos/id/949/1600/820` | Drew Patrick Miller — https://unsplash.com/photos/VLT62-JzddA |
| 轮播 14 Courtyard Apartments | `https://picsum.photos/id/953/1600/820` | Alexandre Perotto — https://unsplash.com/photos/zCevd81eJDU |
| 轮播 15 Old Granary Refit | `https://picsum.photos/id/546/1600/820` | Hartmut Tobies — https://unsplash.com/photos/O9TEKuI1Icw |
| 轮播 16 Blackline Towers | `https://picsum.photos/id/983/1600/820` | Padurariu Alexandru — https://unsplash.com/photos/ZKBQmgMyf8s |
| 轮播 17 Fogbank Plaza | `https://picsum.photos/id/972/1600/820` | Matthew Wiebe — https://unsplash.com/photos/VviFtDJakYk |
| 项目一(条纹立面) | `https://picsum.photos/id/951/1600/900` | Sérgio Rola — https://unsplash.com/photos/4aQY2CrXsa8 |
| 项目二(木桌餐厅) | `https://picsum.photos/id/625/1600/900` | Breather — https://unsplash.com/photos/DEdM9Vs6s8w |
| 项目三(海边白房子) | `https://picsum.photos/id/947/1600/900` | Anthony DELANOIX — https://unsplash.com/photos/vNAZubsDWMg |
| 项目四(窄窗里的楼梯) | `https://picsum.photos/id/954/1600/900` | Todd Quackenbush — https://unsplash.com/photos/JJB_K8aCPU4 |
| 新闻卡(旧混凝土立面) | `https://picsum.photos/id/1054/960/720` | Sérgio Rola — https://unsplash.com/photos/B1amIgaNkwA |
| 全部色条、灰色字母图形、页脚色块 | 内联 CSS 网格(自绘) | — |
| 图标 | lucide(Search、AlignJustify、X、ArrowLeft、ArrowRight) | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。每张都按 600px 宽逐张看过:没有品牌标志和可读文字。看过后弃用的:618(建筑上有刻字)、952(凯旋门刻名)、444(书脊文字)、1033(指示牌编号)、240(墙上数字)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.bar` 网格变量定位、`.grow` 生长、`.rise` 滚动展开、`.fade` 淡入、`.slider-track`、`.lang-btn`)
- [x] 每个素材位置都有完整地址("must be exactly this URL"),色块逐根给出网格坐标
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(生长 1s cubic-bezier(0.215,0.61,0.355,1) 逐根 0.06s、滚动展开 1s 逐根 0.1s、照片淡入 1s ease、轮播 0.9s、灰色图形 -0.12 倍滚动 + 1.4s 跟随、链接悬停 300ms;每个区块写明有无)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都按 prompt.md 写;两边中文字典逐条一致,70 条)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(82 / 82 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站 sticky 为空,不是钉屏站)
  - 各轮:100(编译前第一次)→ 100(改 N 字形、获奖陈述位置)→ 100(编译后)→ 100(加宽屏流体容器、中文 h2 断行规则后重新编译重打)
  - 对比项:色板(页面背景 #ffffff、背景色 #ececec / #ffffff / #d47182、文字色 #000000 / #bebebe)、字号阶梯(h1 92 / 400、h2 80 / 400、h3 30 / 400、body 55 / 400、small 12 / 400)、容器 1370px、页面总高 13397 vs 12152、导航 64px fixed / 无模糊 / 3 vs 2 个链接、14 个区块的角色 / 列数(30、30、1、17、1、1、1、17、1、1、1、17、1、1)/ 高度 / 动效、最常用圆角 2px、阴影和渐变都没有、手机导航不折叠、手机 6 处列数(30、30、17、8、14、8)、手机 h1 30px,全部 PASS
- 未比较项:原站没有实心按钮(primary / secondary / button 字号都读不到)。手看:原站所有 CTA 都是灰色 #bebebe 文字链接、悬停变黑,本模板同样处理(View all projects / Read more / Subscribe 等),没有加按钮
- 显眼元素手量:首屏大标题 92px / 400 两边一致;理念区 80px 标题、项目标题 55px、正文 30px 与原站一致
- 交互实测:语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、`<title>` 变中文、刷新后仍是中文、切回 EN 还原;轮播「下一张」→ 02 / 17、平移 -100%、项目名同步,从 01 往前到 17;目录按钮打开全屏目录,Esc 关闭;订阅点开表单、提交后显示感谢;灰色链接悬停 rgb(190,190,190) → rgb(0,0,0)
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Helm North、HELM NORTH、Instagram、LinkedIn、Mara Ellis、Theo Brandt、EN)。中文首屏、理念区(80px 标题在逗号处断行)、获奖陈述和页脚、手机理念区截图都看过,无重叠、无难看断行
- 字体实测:document.fonts 里 Inter Tight 400 / 600、Noto Sans SC 400 / 600 都是 loaded
- 手机 390 并排:原站手机模拟下被 Acknowledgement of Country 开场层盖住(本模板不做此层),只能用 extract 数据对比;本模板首屏、中段、页脚截图看过,无横向溢出(scrollWidth 390),文字不折出按钮
- 宽屏:原站是流体宽度(1920 时内容 1850px、h1 110px,页面 16226px;2560 时 2440px、页面 19291px);本模板 ≥1536px 容器改为整宽减 70px(1920 时 1850px、2560 时 2490px,页面 12976 / 14174px),h1 固定 92px 不随宽度放大,记为差异
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + HN 色条字母 + 92px 标题 + 灰色图形顶部);首屏没有照片,忠于设计
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON,约 2.4MB)以及预览截图 / 人工检查截图目录(约 5MB);输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`3df60c2a3367`
- 详情页:https://design-vault-chi.vercel.app/t/3df60c2a3367
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3bp75q.html` 和 `cover-mw3bp75q.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
