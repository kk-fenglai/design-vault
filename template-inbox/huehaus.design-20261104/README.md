# Popkern · Pixel-Block Pinned Studio Site

来源:https://huehaus.design/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / i18n-extract / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上,用完已删)

**状态:已发布(2026-11-05,id c66a5b62ceba)。量化达标(最终得分 100 / 100,钉屏模式 `--pinned` 按幕计分,编译后版本),第 7 节人工检查已做完。** 没有用 `--map`。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Popkern · Pixel-Block Pinned Studio Site` / `Popkern · 像素方块钉屏设计工作室官网`,标签 `Pixel block wordmark, Cobalt blue & cream, Pinned scroll scenes, Pixel serif headings, Stacked colour strips, Bilingual EN/ZH` / `像素方块字标, 钴蓝配米白, 钉屏滚动叙事, 像素衬线标题, 层叠彩色色带, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构(1440 宽,页高 18514,原站 18522)

原站是钉屏站(探针报出 8 个 sticky,其中 4 条整屏轨道),本模板按同样的 4 幕搭:

- **第 0 幕 · 开场**(轨道 2610px,里面一块 100vh 的 sticky,三个画面跟着滚轮依次从下往上滑入盖住上一个):① 首屏:浅石色舞台(14px 内缩、点阵底、右上角斜切)里 15 根斜切顶的绿 #13a37f / 黑竖条 + 6 个 176px 高的彩色胶囊词(开场从上方带旋转落下,之后缓慢浮动)+ 两个随鼠标 0.04 倍视差的小方块;下面一行 4 个等宽小字标签,底部是撑满全宽的 7 字母像素字标 POPKERN(自绘 5×5 网格字形,字母高 = (100vw − 148px) / 7)。② 比例 0.35–0.6 之间滑入:米白底,左上像素「POP」三色轮换,中间 732×340 黄色框(黑底黄字等宽标签 + 24px 文案),周围 46 个闪烁的黄色方块。③ 比例 0.68–0.93 之间滑入:整屏钴蓝,居中米白标签 + 两行文案,右下像素「KERN」从右侧滑入
- **声明区**(钴蓝底):米白大框右上斜切,100px 三行标语;下方关于框左移 148px、带斜楔,32px 段落;底边是 24 列 × 3 行的像素阶梯
- **服务区**:Website(蓝底米白细线)和 Branding(米白底蓝细线)两张 868px 线框卡,左上 80px 斜切角,240px 像素衬线服务名,下排三格(lucide 线条图标 + 等宽编号标签 + 32px 文字;Branding 第一格是两行反向滚动字条);两卡之间像素阶梯,之后 12 × 6 的蓝色马赛克过渡
- **第 1 幕 · 作品墙**(轨道 8476 = 5236 的 sticky 黑色面板 `top: calc(100vh − 5236px)` + 3240 的色带轨道):像素衬线标题两词随滚动从两侧滑入 214px;4 张 1035px 高的照片卡(图片 −0.12 视差),左下米白底蓝字标签和 56px 标题;最后是带斜切角的线框链接
- **第 2 幕 · 色带**(轨道 3240):四条 810px 色带(黄 / 黑 / 红 #bd0000 / 蓝),前三条依次 sticky 在 0 / 40 / 80px 层叠;每条顶部是 30 列像素缺口带,130px Work Sans 标题、24px 段落、右上一个像素小图标(SVG data URI 图片)
- **第 3 幕 · 结尾**(轨道 1800):米白 sticky 屏上 100px 标语逐词变亮;钴蓝「Say hello」屏从下面盖上来,背后是 5 层渐浅的同心方框和一组像素阶梯
- **页脚**:蓝色带 + 像素阶梯 → 米白区右上蓝色斜楔 → 彩色像素字标(黄 / 红一对每 700ms 往右走一格)→ 左侧竖排小字蓝条 + 斜顶米白面板(社交、邮箱、版权)+ 右侧 4 × 2 导航格(Studio 格蓝底)

固定在右上角的是 EN / 中文 开关和带缺口的蓝色 MENU 标签(原站没有导航条,只有 MENU);点开是全屏 7 格菜单(Esc / 再点 / 点链接关闭)。16px 米白方块光标(difference 混合,跟随系数 1,同原站),Lenis 平滑滚动(duration 1、lerp 0.1,原站读到的参数)。悬停效果:无(原站没有)。

手机 390:同样 4 幕,轨道缩短(开场 2200、作品面板 2648、色带 2560、结尾 200vh);胶囊词隐藏;服务格竖排;h1 84px(原站 96px,见下;390 以下随窗口缩小,「Branding」不出卡片);页脚导航 2 列。

平板和小电脑(2026-12-25 改):1280 以下服务卡的标签放到服务名上面,服务名和胶囊词按窗口宽度缩放;1024 以下色带段落放到标题下面,页脚上下排,菜单 2 列。「Recent / Work」一行的字号是 `min(240px, 18.3vw − 33px)`,手机 `min(13vw, 18.3vw − 21px)`,左右都留出 16px 页边距(1440 宽约 231px);滑入在标题升到屏幕中间前结束。

首屏胶囊(2026-12-30 改):「Go Brighter」原来被右上斜角和语言按钮挡住,六颗的位置和角度重新摆过。按 768 到 1920 宽、中英文算过,每颗的字都露在外面,胶囊之间仍有叠放。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 首屏循环视频(彩色胶囊词 + 圆点动画、作品录屏、绿白黑斜切竖条) | 不用视频:浅石色舞台里的绿黑斜切竖条(clip-path)+ 6 个 CSS 动画胶囊词,胶囊尺寸照视频里的比例(176px 高、88px 圆角,正好是原站最常用圆角) |
| 工作室名 / 像素字标 HUEHAUS | 虚构 **Popkern**(7 个字母,与库里 Keel、Lanternloop、Cook Forward、Vistareel、Fieldnote、Tagfall、Fernglass、Sotto Records、Noon Ritual、Galeward、Grillfolk、Perigee、Helm North、Orsa、Office of Fine Signals、Ember Reach、Hotta Lotta、Halbfett、Saga Ivenholm、Afternow、Rooms of Rouge 都不重复);字形自绘 5×5 SVG 网格(O 的圆孔是自己的设计,不照抄原站字形)。两段式概念改成 Pop(火花)/ Kern(系统) |
| 字体 PP Mondwest(像素衬线,商业字体) | **Jacquarda Bastarda 9**:按截图比较了 Jacquard 12 / 24、Pixelify Sans、Silkscreen、Micro 5、Tiny5、VT323、Sixtyfour、Handjet、Jersey 10、DotGothic16、Workbench、Bitcount,只有它是带衬线的像素字(笔画有装饰性起笔,比原站花一些) |
| 字体 Inter Display | Inter 400 / 500(映射表) |
| 字体 PP Neue Montreal Medium(色带标题) | Work Sans 500(映射表) |
| 字体 Geist Mono | Geist Mono(本身在 Google Fonts) |
| 中文 | 英文是中性无衬线 + 海报感像素标题 → 正文和普通标题 Noto Sans SC 400 / 500;像素衬线标题(Website / Branding / 作品墙标题)中文用 ZCOOL QingKe HuangYou(气质表「粗体展示、海报」行),中文行高 1.3 |
| 作品照片(越南建筑、酒店、品牌物料) | Lorem Picsum 的建筑类照片(下表) |
| 色带里的图片 | 自绘 8×8 像素小图标(箭头、星、标签、闪电),SVG data URI |
| 「Have a seat」的像素同心框 | 改成「Say hello」,5 层米白透明度递增的同心方框 + 阶梯方块 |
| 文案、客户名、城市、价格 | 全部虚构重写(Kestrelmouth、Port Orla、Orchard Lane、Tidewell、Saltbox Hotel、Northfield Cycle Co.、3.6K / 2.4K 起) |
| 手机 h1 96px | 84px:Jacquarda Bastarda 9 比 PP Mondwest 宽,96px 时「Branding」在 390 宽溢出;84px 在 compare 的 ±15% 内 |
| 宽屏(原站 1920 页高 21928、2560 页高 27751,区块随宽度放大) | 本模板字标和像素格随宽度放大,其余固定 px,1920 页高 18942、2560 页高 19414 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 作品卡 1 Orchard Lane | `https://picsum.photos/id/134/1600/1300` | Charlie Foster — https://unsplash.com/photos/Osl4I3IS9Cw |
| 作品卡 2 Tidewell | `https://picsum.photos/id/164/1600/1300` | Linh Nguyen — https://unsplash.com/photos/agkblvPff5U |
| 作品卡 3 Saltbox Hotel | `https://picsum.photos/id/240/1600/1300` | Elisabetta Foco — https://unsplash.com/photos/dFkCXUMB4r4 |
| 作品卡 4 Northfield Cycle Co. | `https://picsum.photos/id/221/1600/1300` | Todd Quackenbush — https://unsplash.com/photos/7UzYfAXUgI8 |
| 字标、竖条、胶囊、阶梯、马赛克、色带缺口、像素图标、同心框 | 代码绘制 | — |
| 图标 | lucide `AppWindow`、`Hourglass`、`Tag`、`PenTool`、`ArrowUpRight` | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。从约 300 张 Picsum 缩略图对照表里挑候选,再按 700px 宽逐张看:134(桥梁钢架和砖拱)、164(运河边房屋,无招牌文字)、240(石阶,右上角只有一个看不清的小门牌号)、221(防火梯楼群)都没有品牌标志和可读文字;276(雾中台阶)有「Pizzeria」招牌,弃用;308 没用上。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / mono / pixel / grotesk`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(glyph、stage、hero-box、pill、twinkle、marquee、各种斜切 clip-path、cursor、menu-panel)
- [x] 每个素材位置都有完整地址("must be exactly these URLs");字形、竖条、阶梯、马赛克、色带缺口、像素图标都给了完整数据数组和生成规则
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(胶囊 1.1s cubic-bezier(.3,1.4,.5,1) + 6s 浮动、阶段滑入区间 0.35–0.6 / 0.68–0.93、KERN 滑入 .9s、标题滑入 214px、视差 −0.12、指针 0.04 + lerp 0.1、闪烁 2.4s steps(3)、字条 30s、颜色轮换 700ms、逐词显现公式;每段写明悬停 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整代码(5×5 字形数组 + SVG 绘制规则)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段落 15 个)
- [x] preview.html 先调试、prompt.md 按最终预览逐项写全后,App.tsx 只依据 prompt.md 完成;三处中文字典一致(76 条)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**钉屏模式 `--pinned` 按幕计分**):**100 / 100(46 / 46 项通过),结论:量化达标**。没用 `--map`
  - 原站 pinned-probe:`pinned: true`,4 幕(轨道 2610 / 8476 / 3240 / 1800,均无擦除多边形);预览同样 4 幕、轨道高度完全相同
  - 各轮:第一轮 98(97.8,唯一 WARN「#0 底色 米白 vs 黑」:首屏采样点落在三根黑竖条上)→ 把位于 10% / 50% / 90% 宽处的三根黑竖条降到 26–28% 高 → 100 → 加中文后 100 → 编译后 100 → 修宽屏字标遮挡标签后 100
  - 通过项摘要:色板(页面 #f6f1eb、背景 #f6f1eb / #0443b5 / #000000、强调 #e6e2dc / #0443b5)、h1 240px / 400、h2 100px / 500、h3 56px / 500、body 24px / 500、容器 970 vs 1000、页高 18514 vs 18522、四幕的轨道 / 底色 / 文字色 / 标题字号字重 / 列数(首幕 7 列 = 7 个字母)/ 滚动驱动 / 图片、最常用圆角 88px、无阴影、无渐变、手机导航(都没有导航条)、手机 h1 84 vs 96
- 未比较项(原站没读到 small、button、主次按钮):原站本来就没有按钮,只有文字链接和 MENU 标签;手量 MENU 标签 80×40 两边一致;等宽小字两边都是 14px;页脚社交 / 导航 24px 两边一致
- 交互实测(编译后):MENU → `aria-expanded=true`、菜单 grid 显示,Esc 关闭;语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,刷新仍是中文,切回 EN 还原;interaction-probe:Lenis、16px 光标(系数 1)、两个 0.04 倍视差方块都和原站一致(预览多一组胶囊浮动的轻微位移)
- 滚动揭示:原站 17 组「opacity 0 → 1、过渡 0s」都是钉屏里的阶段切换,预览改成跟随滚轮的上滑切阶段(2026-11-05 按用户要求,原来是 `visibility` 瞬间切换)、作品标题滑入、结尾逐词显现对应
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Popkern、四个客户名、X / Behance / Instagram、邮箱、EN、编号、Pop、Kern)。中文首屏、关于段落、服务卡、色带、页脚截图都看过,没有重叠和难看断行
- 字体实测:document.fonts 里 Geist Mono 400、Inter 400 / 500、Jacquarda Bastarda 9、Work Sans 500、Noto Sans SC 400 / 500 都是 loaded(ZCOOL QingKe HuangYou 切到中文时才加载)
- 手机 390:首屏、服务卡、作品卡、色带、页脚和原站手机截图对照过;无横向溢出;按钮和标签不折行
- 宽屏:原站 1920 页高 21928、2560 页高 27751(整站按宽度放大);本模板 1920 页高 18942(字标高 253px)、2560 页高 19414(字标高 345px);第一次 1920 截图发现字标盖住标签行,改成标签和舞台底边按字标高度 `calc((100vw − 148px) / 7 + 35px / 69px)` 计算后重截,无遮挡
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos、cdn.jsdelivr.net(仅 lenis@1.1.13);编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide-react / lenis 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(胶囊词 + 绿黑竖条 + 标签行 + POPKERN 字标)
- 禁用词计数 0;对方域名只出现在本文件来源行
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON,50 个文件约 3.3MB)、预览检查截图(60 个文件约 4.6MB)、Picsum 挑图缩略图(13 个文件约 2.9MB)、字体对照页和临时类型检查目录;输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`c66a5b62ceba`
- 详情页:https://design-vault-chi.vercel.app/t/c66a5b62ceba
- 状态:published
- 上传方式:在用户的 Chrome 里走后台 /admin/upload(站长已登录):HTML 文件选 preview.html,封面 cover.webp,提示词和源码从 prompt.md / App.tsx 读入后点 Publish(发布会触发 Discord 通知)
- 上传前重新打分:开场改成跟随滚轮上滑后,compare.js --pinned 100 / 100(46 / 46,量化达标,没用 --map;原站钉屏探针要等完整加载,否则会漏掉 8476px 那一幕);i18n-check 1440 / 390 × en / zh 全部通过(放行名单同上);自定义光标按用户要求保留
- 验证(不登录):详情页 200,封面 200,预览 200;线上预览已包含上滑和动画修复的代码;`GET /api/items` 查到 status=published
