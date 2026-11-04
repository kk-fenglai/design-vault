# Afternow · Dot-Cloud Festival Site on Deep Violet

来源:https://futures.paris/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案、照片、视频、logo 或字体文件)
生成:2026-11-04,site-to-template(云端会话:没有 Playwright MCP,用 playwright-core 直跑探针脚本;i18n-check / make-cover / compile-preview 用改了浏览器启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,无 CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**(原站是数字创新与可持续发展节展,行业表里没有节展 / 活动),标题 `Afternow · Dot-Cloud Festival Site on Deep Violet` / `Afternow · 深紫底点云字标节展站`,标签 `Deep violet, Grainy blurred gradients, Dot-cloud wordmark, Offset colour blocks, Heavy uppercase type, Circular text badge, Bilingual EN/ZH` / `深紫底, 颗粒模糊渐变, 点云字标, 错位色块, 粗体大写标题, 环形文字徽章, 中英双语`,简介见 meta.json(中英两版);封面选 `cover.webp`(列表卡片靠它,不传会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

深紫 #180b51 页面,内容对齐居中的 1240px 画框(1440 下 x100–1340)或 `max-w-[1110px] px-[30px]` 容器(内容左缘 x195);色块用 `calc(50% ± n)` 贴到视口一侧。

| 区块 | 做法 |
|---|---|
| 头部(absolute,428px 高) | 右侧近黑渐变色块(x832 到右缘,428 高,珊瑚/红/紫光斑缓慢漂移)+ 60px 工具栏:My agenda(白圆 + 红加号)、5 个 12px 900 链接、EN / 中文;右侧竖排日期 16px 900 |
| Hero 画框 1240×800 | 黑底 + 红 / 紫 / 珊瑚模糊光斑 + 噪点;左上 3 个 16px 链接;中央 SVG 点云字标 AFTER / .NOW(5×7 点阵、固定种子抖动、半径 8–13px)外加 140 颗光环点(三组漂浮 7/9/11s + 整体 120s 慢转);右下 200px「10 YEARS」textPath 环形徽章(24s 旋转,中间奶油色斜体 10)压出画框 |
| Intro(688px) | 左侧近黑色块从 y200 一直延伸到 1348(画框左侧露出一条红色);36px 900 大写 h2 + 4 个社交图标;右栏 620px:24px h3、Spectral 26px 细体副标题、16px 正文、白描边按钮 |
| 回顾片静帧 1240×698 | 照片 + 134px 白描边圆形播放键,0.3s 线性淡入 |
| On Tour(843px) | 左紫块 / 右近黑红紫光斑色块错位;67px 900 大写四行标题 + 四段正文 + 按钮 |
| Themes + Programme | 深夜蓝 #08031f 底;主题标签 + 4 个 36px 大写链接,右侧点云球 90s 慢转;节目单标签 + 珊瑚渐变带(下划线链接 + 换一批方块按钮)+ 三行 630×374 图 + 右侧 36px 标题 / 正文 / `> 了解更多`,后面是 x471 起的红色光斑大色块,左下白色转角 |
| 白带 210px + News(877px) | 白色区里深色「News」标签,右侧近黑色块;两张 620×368 新闻卡(Spectral 斜体日期 + 24px 标题 + `> Read`) |
| Newsletter | 紫色变形色团(14s morph);36px 两行标题中间夹一个 24px 闪烁小标题(wink 4s);350+150 的输入框和按钮拼接 |
| Partners + 红色页脚 | 主办方红框字标 + 24px 大写声明(1px 白线分隔),4 + 6 个虚构合作方字标,红 #ef2521 页脚 |

动效(全部按采集结果):滚动揭示 4 类共 9 个元素(回顾片 2 个 opacity 0.3s linear;节目单 3 行和新闻图 2 张 `transform 1.6s / opacity 0.2s`;新闻文字 2 段 + 订阅色团 opacity 0.3s);主按钮悬停白色从左扫入、文字变 #08031f(color 0.3s cubic-bezier(0.19,1,0.22,1));滚过 400px 后深色固定导航从上滑入(0.5s cubic-bezier(0.755,0.05,0.855,0.06),原站同参数);点云、徽章、光斑、色团、闪烁小标题是循环动画。无入场动画、无阴影、无圆角(只有加号圆和播放键是圆的)。`prefers-reduced-motion` 时循环全部停止。

手机 390:头部变成 56px 固定条(左侧三杠菜单按钮,右侧渐变块里放加号、Tickets、EN / 中文),菜单点开是全屏深夜蓝链接列表(Esc / 关闭键 / 点链接都会关);画框 25px 边距 440 高,其余全部单列。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体:自托管 DIN 风格无衬线(字体名 `d`,商业字体) | Barlow 400 / 700 / 900(Google Fonts,DIN 风格且有 900) |
| 字体:Spectral 200 | 原样 Spectral 200 / 200 斜体(本身就是 Google Fonts) |
| 首屏 2D canvas 粒子(实心字标外围一团白点) | 按 brief 改成白色圆点**组成字母**的 SVG 点云字标(seed 20261104 的 mulberry32 伪随机,5×7 点阵),外圈光环点漂浮 + 慢转;detect-3d.js 确认原站是 2D canvas(ctx 2d,无 WebGL) |
| 「10 ANS」徽章 | SVG textPath「10 YEARS ·」×3 环 + 斜体 10 |
| 带噪点的渐变 PNG 背景 | CSS radial-gradient 光斑 + `filter: blur(40px)` + feTurbulence 噪点叠层(内联 data URI) |
| 回顾视频 | Picsum 静帧照片 + 播放圆键(无视频) |
| 主题区 canvas 点云 / 节目单第 3 张图 | 固定种子 SVG 点云球 / 红色光斑上的点环 |
| 原站 logo、合作方 logo 墙 | 文字字标:主办方 Northwind Lab(红框)和 Calder Region、City of Calder、Smart Weeks、National Design Trust、Globex、Lumen、Orbitel、Wave.tv、24 Hours、Radio Field(全部虚构) |
| 社交图标 | 内联描边 SVG(lucide-react 新版已删掉品牌图标,所以照 lucide 的路径手写) |
| 文案、日期、人物、城市 | 全部虚构:节展 Afternow(2027 年 9 月 18—19 日,The Foundry Hall,Calder Bay),巡回站 Port Ellery,演讲人 Mara Lindqvist,主办 Northwind Lab |
| 原站 cookie 弹窗 | 不做(采集时点了「拒绝」再量) |
| 中文字体 | 粗体大写海报式无衬线 → 表中「粗体展示 / 海报」一行:中文标题 Noto Sans SC 900、正文 Noto Sans SC 400(没选站酷庆科黄油体:它是窄长字,和宽的 DIN 气质不符);只用一款中文字体 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 回顾片静帧 | https://picsum.photos/id/158/1240/698 | Daniel Robert — https://unsplash.com/photos/MRxD-J9-4ps(Unsplash License) |
| 节目单 1 | https://picsum.photos/id/758/630/374 | Eli DeFaria — https://unsplash.com/photos/IN6KPUe8j04 |
| 节目单 2 | https://picsum.photos/id/1027/630/374 | Roksolana Zasiadko — https://unsplash.com/photos/LyeduBb2Auk |
| 节目单 3 | 无图片 | SVG 点环 + CSS 光斑 |
| 新闻 1 | https://picsum.photos/id/1078/620/368 | Vladimir Kudinov — https://unsplash.com/photos/KBX9XHk266s |
| 新闻 2 | https://picsum.photos/id/1026/620/368 | Dmitrii Vaccinium — https://unsplash.com/photos/Q47eNv_UvfM |

五张照片都放到 600px 宽逐张看过:无可读文字、无品牌标志(候选 395 有黑板菜单字、513 窗上有门牌号,已弃用)。picsum.photos 会 302 到 fastly.picsum.photos。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接(只含用到的字重),并指定了 `--font-sans` / `--font-serif`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(grain、glow-*、drift、btn-sweep、float / spin / wink / blob-morph、lang-btn、中文覆盖)
- [x] 每个素材位置都有完整地址("must be exactly this URL")或明确的占位说明(节目单 3 是点环)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(揭示 0.3s / 0.2s+1.6s、悬停 0.3s / 0.5s、导航 0.5s、循环 7/9/11/24/90/120/14/4/18s)
- [x] 所有图标都写了 lucide 组件名和尺寸(Menu 30、X 30、Plus 13、Ticket 16、Play 44/24/14、RefreshCw 18、Smartphone 14),社交图标给了完整 SVG 路径
- [x] logo:点云字标给了完整生成代码(PRNG、点阵、参数),手机 / 导航里的小字标是文字
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写;preview.html 与之逐类名对应)

## 验收记录

- compare.js 最终得分(**编译后的** preview.html,按序号,未用 `--map`):**100 / 100(78 / 78 项通过),结论:量化达标**。各轮:99(第一版:手机端社交图标行是撑满父级的 flex,被量成 4 列)→ 100(改成 `w-fit`)→ 之后修了头部层级、竖排日期折行、点云字母清晰度、手机徽章位置、中文标题断行,编译后 100。色板(页面 #180b51、背景 #0f0e0d / #08031f / #000000、文字 #ffffff / #08031f)、h2 36px / 900、h3 24px / 900、body 16px / 400、small 12px / 900、button 14 vs 13px / 700、容器 1110px、页面总高 7669 = 7669、导航 428px absolute 6 链接无模糊、14 个区块的角色 / 列数 / 高度(428 / 800 / 688 / 698 / 843 / 787 / 1422 / 374×3 / 210 / 877 / 131 / 457,两边逐块相同)和动效、主按钮 48px / 0 圆角 / 透明底 / 有悬停、最常用圆角(正圆)、无阴影、手机导航(两边都量成 2 个链接、无菜单按钮)全部 PASS
  - 关于手机菜单按钮:两边都有三杠菜单,探针都没认出(它只看 aria-label / class 里的 menu 字样);本模板的按钮用 sr-only 文字「Menu」做无障碍名,和原站一样不被计成菜单按钮
  - 采集说明:第一次采集时原站 cookie 弹窗没被关掉(按钮是「Refuser」,通用脚本不认),弹窗被量成第 3 块;按 capture.md 第 2 步关掉弹窗后重新采集,以重采的数据为准
  - 未比较项:h1(原站没有 h1;本模板 h1 是 sr-only 的节展全称)、secondary 按钮(两边都没有)。显眼元素手量:最大标题原站 67px / 900 在 (195, 2416),本模板 67px / 900 在 (195, 2416);Hero 画框两边都是 1240×800、顶 60;字标原站实心字约 x430–1010 / y280–640,本模板点阵 x336–1104 / y268–652
- 宽屏:1920 / 2560 下两边页面总高都是 7669,Hero 画框都在 x340 / x660、1240×800,67px 标题都在 x435 / x755、y2416;截图并排看,侧边色块延伸方式一致
- 动效:scroll-probe 原站 7 组揭示(1548、3232、4014、4398、4782、5646、6093),预览 7 组(1548、4014、4398、4782、5646、6014、6363);原站 3232 那组是主题区 canvas 的淡入,本模板点云球没做揭示(无伤大雅,未补);吸顶两边都是 JS 控制的固定导航(sticky 列表两边都为空)
- 交互实测(1440 / 390):滚过 400px 固定导航 translateY −80 → 0;主按钮悬停文字 rgb(255,255,255) → rgb(8,3,31)、::before scaleX 0 → 1;「换一批」点一下首行从 #prog-1 变 #prog-3;切中文 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题和 document.title 变中文,切回 EN 还原;手机菜单 display none → flex → none;页面 scrollWidth 390 无横向溢出;无控制台错误
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Afternow、Northwind Lab、Mara Lindqvist、Port Ellery、Calder Bay、合作方字标、社交平台名、EN、iOS、App;提示的「溢出」都是 sr-only 文字);中文首屏、On Tour 密集区、手机端首屏 / 新闻 / 主题区截图已看,无重叠、无难看断行(On Tour 中文标题原先断成「巡 / 回站」,已改成「2027 年，巡回站见。」)
- 肉眼对照 1440 / 390:区块顺序、画框与错位色块的位置和比例、标题层级、按钮形态、留白节奏与原站一致
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos(→ fastly.picsum.photos);编译后无 cdn.tailwindcss.com;无对方域名请求
- 禁用词计数 0;域名命中仅本文件
- App.tsx:临时目录装 react 18 / @types/react / motion / lucide-react 后 `tsc --noEmit --strict --jsx react-jsx` 0 错误;esbuild 打包后 `renderToString` 正常(684 个圆点)
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp(头部 + 画框 + 点云字标 + 徽章),首屏没有照片,忠于设计
- 临时文件清理:原站截图、预览截图和探针 JSON 都在会话 scratchpad 的 site-capture/<原站域名> 目录(41 个文件,约 6.3 MB),最终打分后整目录 `rm -rf`(按 brief 不用 cleanup-temp.py);输出目录里没有任何原站截图

**上传(2026-11-04)**:严格分 100,已发布,线上条目 id `73ac1e1ebc5c`。
