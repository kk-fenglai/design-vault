# Crankside Cycle Club · Green Poster Membership Club Page

来源:https://kyivcc.de/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,无 Playwright MCP,探针用 site-scout 的 run-probe.mjs + playwright-core 跑)

## 主题替换

原站是一家会员制社交俱乐部的官网。按要求**主题整体换掉**:本模板是虚构的城市骑行俱乐部「Crankside Cycle Club」(品牌名不与库内已有名称重复)。标题、段落、会员福利、表单字段(姓名 / 街区 / 邮箱 / 电话或聊天账号 / 骑行节奏)、FAQ 六问六答、页脚链接全部按骑行俱乐部重写,不出现原站的产品和用语。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不再请求 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**,标题中英两版、标签中英两版、简介中英两版照 `meta.json`;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 KTF Concrete(商业字体) | Archivo 800 大写(Google Fonts) |
| 正文 Arial Black 900 | Archivo 900 |
| 主按钮字 KTF Concrete 400 @114px | Archivo Black 400(Google Fonts) |
| 中文字体 | Noto Sans SC 900(标题)/ 700(正文);按「粗体展示、海报」气质选,只用一款 |
| 黑色剪纸贴纸(拳头、叶子、心形人物) | 自绘直边剪纸 SVG:自行车、阔叶树、松树、太阳、多边形心形、粗加号;切口用 `var(--cut)` 取所在区块底色 |
| 语言切换 EN / DE / UA | EN / 中文 两个按钮,样式照原站(白色粗大写,桌面右下、手机右上) |
| 倾斜白条按钮、歪斜输入框 | 自写 CSS:`clip-path` 切角 + `rotate()`;输入框每条不同的旋转角、左偏移和宽度 |
| 原站 cookie 横幅上的阴影 | 原站唯一的阴影来自 cookie 横幅;本模板没有横幅,把同参数阴影 `0 4px 34px rgba(0,0,0,.25)` 放在表单白纸条上(选最接近原站的做法:保留「有一处柔和阴影」) |
| 原站提交按钮平时藏在屏幕外 | 本模板提交按钮是倾斜白条,进入视口时滑入并保持可见 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 全部贴纸、logo 图形 | 自绘 SVG(写在 prompt.md 第 3 段和 App.tsx 的 sprite 里) | 原创 |
| 照片 / 视频 | 无(按要求不用照片) | — |

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 本页没有用到,图形全是 SVG sprite,Design Constraints 里写明不加 lucide 图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-cta`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(第 2 段全文)
- [x] 每个素材位置都有完整代码(5 个贴纸 symbol + 心形 polygon 全文给出),无外部图片
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(贴纸淡入 0.6s、提交条滑入 0.5s、手风琴 0.5s、悬停 0.3s / 0.5s)
- [x] 图标:没有 lucide 图标;加号、下拉三角都是给出全文的 SVG
- [x] logo 是完整 SVG(自行车 symbol)+ 三行文字
- [x] 全文没有形容词式描述、没有相对引用、没有二选一
- [x] 不看截图仅凭文字可还原:App.tsx 按 prompt.md 写,区块顺序、文案、类名与 preview.html 一一对应
- 禁用词计数 0;域名命中 0;编号段落 14 段

## 验收记录

- compare.js 最终得分(**编译后**的 preview.html,1440 + 390,按序号,未用 `--map`):**100 / 100(51 / 51 项通过),结论:量化达标**。各轮:96(button 字号读到外层 `<a>` 的 16px、容器宽度读到 FAQ 答案的 864px)→ 100(字号移到 `<a>` 上、答案改 `max-w-[1088px]`)→ 中文排版修正后 100 → 编译后 100 → 清理一个多余类名后复测 100
  - PASS 项:页面背景 #347e3d、背景色 #347e3d / #7baa27 / #00664e、文字色 #000 / #fff / #b3b3b3;h1 112px(字重 700 vs 800)、h2 96px、body 30px / 900、button 114px / 400;容器 1088px;总高 6274 vs 6156;区块 8 vs 8,角色 hero / content / content / other / other / other / faq / footer 全对,高度 815/941/903/756/95/742/981/630 对 815/865/903/756/95/742/935/630,#1 #5 #6 动效都有;有阴影、无渐变;手机端无导航、#2 两列、#9 四列、h1 43.68px
  - 未比较项手量:h3(原站会员福利标题不是 h 标签,约 88px)本模板 h3 92px(6.4vw);主次按钮原站都没读到(白条按钮高 195px 超出脚本按钮范围),本模板白条 1397×194px、旋转 −6°,与原站约 1400×200、约 −7° 接近
- 动效:scroll-probe 原站 2 组揭示(1119 处贴纸 path 淡入、4323 处倾斜按钮)/ 预览 2 组(1106 处两组贴纸淡入、4300 处 −7° 提交条滑入);两边都无吸顶、无走马灯、无视差;interaction-probe 原站无动效库、无平滑滚动、无 clip-path 揭示、无磁吸,本模板同样没有
- 交互实测:FAQ 第一项点开 → `open`、`aria-expanded=true`、面板 80px,再点 → 收起 0px;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、`aria-pressed` 正确,切回 EN 还原;提交条滚入后 `in`、opacity 1;两组贴纸都加上 `in`
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Crankside / Cycle / Club / 邮箱 / Instagram / Strava / 三个虚构媒体名 / EN)。中文首屏、宣言区、会员福利、FAQ、页脚和手机全页看过:修过三处(桌面 h1「俱乐/部」断行并压到 logo → 中文 h1 限宽 44vw 排成三行;宣言 h2「流/动」孤字 → 中文桌面 5.8vw;福利标题「（16 岁以上）」压到自行车 → 改「（16 岁起）」并下移贴纸),之后无重叠、无难看断行;手机中文「一起骑车，让街 / 道保持流动」一处换行可接受
- 字体实测加载:Archivo 800 / 900、Archivo Black 400、Noto Sans SC 700 / 900
- 宽屏(同一批指标两边都量):1920 下原站 h1 149.3px、首屏 1086px、h2 128px、总高 8365;本模板 149.4px、1087px、128.1px、8357。2560 下原站 199.1px、1448px、170.7px、11154;本模板 199.2px、1449px、170.8px、11127
- 肉眼对照 1440×900 / 390×844:区块顺序、三档绿色轮换、黑白分段大标题、横穿首屏的倾斜白条、右下语言切换、阶梯缩进的福利列表、歪斜输入框、黑色加号 FAQ、贴纸页脚与原站一致;手机端 logo 左上 + 语言右上、白条 −20°、贴纸排布一致
- 图片:无照片;全部 SVG 自绘,放大看过,不含任何品牌标志或原站元素
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com;无对方域名请求;无脚本错误
- App.tsx:装 @types/react + motion 后 `tsc --strict --jsx react-jsx` 0 错误;ZH 字典与 prompt.md、preview.html 是同一份(另含 `(16+)`、`, ` 两个键,preview 里用 `data-zh` 实现)
- 封面:make-cover.mjs(换成本机 chromium 路径的副本)截首屏 1440×900 @2x → 1200×750 webp,首屏是标题 + 白条按钮,无人物
- 临时文件清理:按要求没有用 cleanup-temp.py,做完直接删除整个 site-capture/<域名> 目录(原站截图、预览截图、探针 JSON、临时脚本);输出目录里没有任何原站截图

## 上传记录

- 2026-11-14:用户审核预览后要求发布(自绘剪纸 SVG 保留,没换照片)。Chrome 里已登录的线上后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `c08382160241`;上传前按品牌名查重,线上没有 Crankside
- 验证(不登录):中英详情页、预览、封面都是 200,线上预览 46020 字节、封面 39988 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 6 个中文标签都在;线上共 118 个条目
