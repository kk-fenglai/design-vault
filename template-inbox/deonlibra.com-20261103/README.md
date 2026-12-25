# Noon Ritual · Red & Cream Candle Shop

来源:https://deonlibra.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **电商**,标题 `Noon Ritual · Red & Cream Candle Shop` / `Noon Ritual · 红米白香氛蜡烛商店`,标签 `Red / black / cream, Anton condensed display, Marquee slogan bars, Full-bleed hero photo, Striped pattern, CSS product renders, Bilingual EN/ZH` / `正红黑米白, Anton 窄粗体, 走马灯口号条, 满宽首屏照片, 黑白条纹图案, CSS 画的产品, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

黑 / 米白 / 正红三色满宽区块交替,内容左右 50px(手机 15px),卡片 20px 圆角、按钮 24px 胶囊、无阴影:56px 黑底走马灯口号条 → 吸顶 84px 米白头部(Anton 红色字标包在 `<h1>` 里、6 个 Anton 链接、搜索 / 账户 / 购物袋图标、EN / 中文 胶囊开关;手机端菜单按钮 + 30px 字标 + 2 个图标)→ 650px 满宽首屏照片 + 60px Anton 标题 + 红色胶囊按钮(照片加载时 zoom-fade)→ 82px 红底走马灯(黑色字标 + Inter 800 口号)→ 62px 分类标签行 → 黑底两列 775px 米白产品卡(CSS 画的黑纸盒 + 米白蜡烛罐,Anton 品名,$ 价格,Quick add 胶囊;手机端变 3 张 80% 宽横向滑轨)→ 100px 黑色留白 → 120px 红底 60px 口号 → 黑底「选择你的暂停」三栏(文字 + 440px 方图 + 3 项手风琴,展开项米白底)→ 米白底评论滑轨(Inter 700 标题、4.9★ | 128 条、16 张 275px 黑卡、左右箭头)→ 132px 红底「FEATURED IN」→ 140px 虚构刊物字标走马灯(3 份轨道,手机 2 份)→ 黑底「ACCOLADES」4 格 0.8:1 条纹瓦片(横条纹 ×3 + 斜条纹 ×1,CSS 罐子 + 红色圆钮,28px Anton 说明)→ 黑底 py-100 故事面板(红色左栏 48px 标题 + 黑色胶囊,右侧 1.22:1 照片 zoom-fade)→ 323px 竖条纹图案带(两个黑色椭圆切入,揭示时右下椭圆滑入)→ 黑色页脚(40px Anton 三栏标题、红色邮箱胶囊、6 条快速链接、5 个社交图标、版权行)。滚动揭示统一 opacity 0→1 + translateY 25px→0,0.5s cubic-bezier(.3,1,.3,1);首屏不做入场;无视差、无平滑滚动、无弹窗。

平板(2026-12-25 改):顶栏并排要约 830px 加左右留白,所以电脑排法从 1024 开始,768 到 1023 用手机的上下排,首屏高度、奖项四列和罐子大小照旧。手机和平板的菜单按钮能打开:面板从顶栏底边往下排,点链接、再点按钮、Escape 都能关。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Anton + Inter(原站就是这两款,都在 Google Fonts) | Anton 400 + Inter 400 / 700 / 800(同款);中文标题 **Noto Sans SC 900**、正文 Noto Sans SC 400 / 700(粗体展示 / 海报式窄长大写字 → 映射表第三行;先试了窄长字 ZCOOL QingKe HuangYou,它的笔画缺口在 48px 叠在首屏照片上发虚、不好认,改用 Noto Sans SC 900,`html[lang="zh-CN"] .font-display { font-weight: 900; line-height: 1.3; letter-spacing: 0 }`) |
| 红色字标图片(`<h1>` 里的 logo 图) | 自绘 SVG 圆环 + 竖条 + Anton 文字「NOON RITUAL」,同样包在 `<h1>`(40px,手机 30px) |
| 产品照片(黑纸盒 + 黑蜡烛罐) | CSS:`.carton` 190px 黑方盒 + 米白标签,`.jar` 150×210 米白罐体 + 2px 黑描边 + 20px 圆角 + 黑色标签框,品名用 Anton;按 brief 要求的「米白罐体 + 黑色标签框 + 展示字品名」画,盒子不设圆角(避免被 extract.js 当成卡片) |
| 获奖格里的红色瓶罐照片、条纹底图 | `repeating-linear-gradient` 横 / 斜条纹 + 同一个 CSS 罐子加红色圆钮 |
| 媒体 logo 墙(图片) | 8 个虚构刊物名的文字字标(Anton / Inter 不同字重和字距) |
| 页脚上方的条纹 + 曲线图片 | `repeating-linear-gradient(90deg)` 竖条纹 + 两个黑色椭圆 `rounded-full` 切入(左上楔、右下大弧) |
| 首屏 / 蜡烛 / 人物照片 | Lorem Picsum(见下表) |
| 评论组件(第三方 Junip)、订阅弹窗、无障碍浮标、购物车抽屉 | 评论自己写成横向滑轨;其余不做 |
| 商店链接、搜索、账户、购物袋 | 全部 `href="#"` / 无动作按钮 |
| 文案 | 全部重写:虚构品牌 Noon Ritual(波特兰香氛蜡烛与身心仪式品牌),产品 Slow Sunday / Loud Quiet / Low Tide / Late Light,16 条虚构评论、虚构刊物名,中文另写;品牌名、产品名、评论人名、平台名保持英文 |

悬停:原站样式表读到的 `:hover` 规则为空(主次按钮、导航链接都只有 transition),本模板只做导航链接 / 页脚链接变红、Shop 下拉箭头翻转、按钮 transition-colors,不编别的。

宽屏:原站首屏照片随视口等比放大;本模板首屏固定 650px、照片 object-cover,1920 / 2560 下两边 h2 都是 60px / 400,页面总高 1920:原站 6088 vs 本模板 5756,2560:6232 vs 6018。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏照片 2.22:1(`https://picsum.photos/id/1060/1440/650`) | Lorem Picsum id 1060 | Karl Fredrickson on Unsplash — https://unsplash.com/photos/TYIzeCiZ_60(Unsplash License)。第一版用的 id 225 在 600px 下能认出壶身上的品牌字,已换掉 |
| 「选择你的暂停」方图 1:1(`https://picsum.photos/id/835/880/880`) | Lorem Picsum id 835 | Olenka Kotyk on Unsplash — https://unsplash.com/photos/eqsEZNCm4-c |
| 故事面板人物照 1.22:1(`https://picsum.photos/id/823/1340/1100`) | Lorem Picsum id 823 | Benjamin Combs on Unsplash — https://unsplash.com/photos/hiAdjnXZxl8 |
| 产品、获奖罐子、条纹、椭圆、字标 | CSS / 内联 SVG(自绘) | — |
| 图标 | lucide(Menu、ChevronDown、Search、User、ShoppingBag、Flame、Coffee、Hand、Plus、Minus、Star、ChevronLeft / Right、Facebook、Twitter、Instagram、Youtube、Music2) | ISC |

三张照片都在约 600px 宽下逐张看过:没有可读文字、店招或品牌标志(id 823 的相机机身只有金属纹理,看不出型号)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(marquee、reveal / zoom、stripes-h / d / v、jar / carton / knob、lang-group)
- [x] 每个素材位置都有完整地址("must be exactly this URL")或明确的占位说明(CSS 产品、文字字标)
- [x] 每个区块都有容器类名、布局类名、内容原文(16 条评论、8 个刊物名、4 个奖项逐条列出)
- [x] 所有动画都有具体参数(走马灯 20s / 20s / 30s linear infinite,揭示 0.5s cubic-bezier(.3,1,.3,1) + 25px,zoom 1.3→1,悬停 150 / 300ms;首屏入场明确写 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写;preview.html 由一个按 prompt 结构生成的脚本产出)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(100 / 100 项通过),结论:量化达标**。各轮:85(第一版:`.reveal` 放在区块元素自身,extract.js 只看后代,7 个区块判成「无动效」;手机端「选择你的暂停」超过 1.1 倍视口高被拆成三块,后面全部错位;`text-cream/33`、`border-ink/8` 不在 Tailwind 透明度刻度里没生效)→ 99(揭示类挪到卡片 / 列 / 内层容器上,手机端压缩该区块到 802px;剩文字色 3 = 米白 33% 没读到)→ 100(改成 `text-cream/[0.33]`、`border-ink/[0.08]`)→ 100(换首屏照片、手机头部改 `auto_1fr_auto`、中文字体换 Noto Sans SC 900 之后,编译后最终)。色板(页面背景 #fff8e7、背景色 #000000 / #fff8e7 / #c00121、文字色 #fff8e7 / #000000 / #fff8e7@33%、强调色 #c00121 / #000000)、h1 40px/400、h2 60px/400、h3 17.92px/700、body 19.2px/400、button 16px/400、容器 1340px、页面总高 5899 vs 5559、导航 84px relative / 8 vs 9 链接 / 无模糊、14 个区块的角色(nav、content、other、pricing、other ×2、faq、features、other ×2、features、content、other、footer)、列数(3 / 1 / 2 / 2 / 1 / 1 / 3 / 16 / 1 / 3 / 4 / 2 / 1 / 1)、高度、卡片数(#6 2、#7 16)、动效、主按钮 48px / 24px / #c00121、次按钮 48px / 24px / #000000、最常用圆角 20px、无阴影、手机端菜单按钮 + 各区块列数(3 / 2 / 3 / 2 / 2 / 2 / 4 / 3)+ h1 32 vs 30px 全部 PASS;没有 WARN
  - 未比较项:small 字号(原站没读到)。显眼元素手量:首屏标题两边都是 60px / 400 / 字距 −2.4px / 行高 72px;红色口号条原站 Inter 800 ≈ 32px,本模板 32px / 800;评论卡原站 8px 圆角 / 1px 8% 黑描边 / 24px 16px 内边距,本模板相同;页脚 h3 原站 40px,本模板 40px;获奖说明原站 28px,本模板 28px
- 动效:原站滚动揭示 7 组(全部 opacity .01 + translateY 25px)/ 预览 8 组(多出页脚一组);吸顶:两边都是 84px div top 0;走马灯:原站 9 条 / 预览 7 条(原站的 3 条走马灯各有多份轨道);悬停:原站样式表 `:hover` 为空,本模板导航链接实测悬停后 `rgb(192, 1, 33)`。interactions.json 里的 parallax 条目全是走马灯自身位移造成的误报(没有动效库、没有磁吸、没有 clip-path),本模板没有做视差
- 交互实测:手风琴点第 2 项 → `aria-expanded` [false, true, false],再点 → 全 false,只开一项;评论「下一组」→ 滑轨 scrollLeft 291;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、首屏标题变「给那些要求太多的日子，一点小小的仪式。」、`aria-pressed` 正确、中文标题 `CSS.getPlatformFontsForNode` 实测用的是 Noto Sans SC(900),切回 EN 还原;手机端中文 scrollWidth 390(无横向溢出),按钮高 48 不折行
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Noon Ritual / NOON RITUAL / NOON、四个产品名、EN、八个刊物名、十六个评论人名、五个平台名);四个视口都报「可能溢出(看截图确认)」,逐条看过:全是产品滑轨 / 评论滑轨 / 获奖格里被 overflow-x-auto 裁掉的卡片(原站同样是横向滑动),不是溢出;中文首屏、「选择你的暂停」、评论、页脚、手机首屏 / 中段 / 页脚截图无难看断行
- 肉眼对照 1440×900 / 390×844:区块顺序、黑米白红交替、口号条位置、产品卡比例、评论黑卡、条纹格、红色故事面板、条纹带、页脚三栏与原站一致;手机端头部一行放下菜单 + 字标 + 2 图标 + 开关(搜索图标在手机端隐藏);1920 / 2560 见「替代说明」末段
- 图片:三张 Picsum 照片各在约 600px 宽看过,无可读文字和品牌标志(首版 id 225 壶身有品牌字,已换成 id 1060 并重新打分)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;单独加载 + 逐个交互测试无控制台错误;无对方域名请求。字体实测加载:Anton 400、Inter 400 / 700 / 800、Noto Sans SC 400 / 700 / 900
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict --jsx react-jsx`(TypeScript 6.0.2),0 错误
- 封面:make-cover.mjs 按 1440×900 → 1200×750 webp 截首屏(走马灯条 + 头部 + 首屏照片 + 标题 + 按钮 + 红色口号条),首屏照片是咖啡吧台静物,没有人物,忠于设计
- 临时文件清理:cleanup-temp.py 删除整个 site-capture/<域名> 目录(原站截图、区块截图、预览截图、探针 JSON)和 assets-pick 里的 51 张候选图,共约 6.3 MB;输出目录里没有任何原站截图

**上传(2026-11-04)**:严格分 100,已发布,线上条目 id `40ed7dfbd462`。
