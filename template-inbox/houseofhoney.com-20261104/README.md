# Rooms of Rouge · Blush & Oxblood Interior Studio Site

来源:https://houseofhoney.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:量化达标(最终得分 100 / 100,按序号,75 / 75 项通过)**,verify.md 第 7 节人工检查已做完(见「验收记录」)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **房地产**,标题 `Rooms of Rouge · Blush & Oxblood Interior Studio Site` / `Rooms of Rouge · 粉与酒红室内设计工作室官网`,标签 `Blush and oxblood, Fat display wordmark, Giant pink script marquee, Uppercase serif headlines, Three-column project grid, Bilingual EN/ZH` / `粉色与酒红, 粗体巨型字标, 超大粉色手写体走马灯, 大写衬线标题, 三列项目网格, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

开场酒红幕布(中间浅粉拱门 + 圆环小标志)1.2s 向上滑走 → 固定顶栏(左上圆形标志胶囊 + 五个浅粉方块链接,右上 EN / 中文 + 「Book a Visit」带箭头小方块;顶部和浅粉首屏同色融在一起,往下滚时浮在内容上;悬停时方块变 25px 圆角 + 亮粉)→ 浅粉首屏:满宽粗体字标「ROOMS *of* ROUGE」(Rammetto One 大词 + Pinyon Script 细手写「of」,1440 宽时 1424 × 227),下面两角各两行大写衬线小字 → 满宽室内照片(一屏高,1.07 → 1 缩放入场 + 0.25 倍视差)→ 酒红工作室介绍(居中 45px 大写衬线,后面一行约 455px 的粉色手写「Rooms of Rouge」112 秒无限横移,底部一行小字)→ 合作卡片(12 列网格第 2–11 列的浅粉卡片浮在满宽照片上:小字说明 + 右上缩略图 + 两行标题 + 带箭头的链接行)→ 浅粉项目标题「Rooms with Memory」压在粉色手写走马灯上 → 三列 4:5 项目网格 ×6(标题 + 坐标)→「View All Rooms」链接行 → 酒红专栏标题「Dear Rouge」+ 走马灯 → 专栏大图(901px 高,50% 酒红滤色,编号 + 日期 + 大写标题 + Read more)+「All Letters」行 → 预约卡片(同合作卡片结构)→ 酒红页脚(1424 × 702 的浅粉拱门 + 圆环巨型标志、四列链接、两处地址、版权行 + 隐私政策方块)。

手机 390:顶栏方块隐藏,首屏顶部是 80×40 标志 + EN / 中文 + 菜单按钮(打开浅粉全屏菜单,Esc / 关闭按钮可关);两角小字合成一段 24px;项目网格一列;合作卡片满宽;标题 24px / 40px。字标、「of」和走马灯都按 vw 缩放,1920 / 2560 宽时与原站同比例。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字标(SVG 字形:宽、极粗、小圆形字腔,两词之间夹细斜体小词) | 虚构工作室 **Rooms of Rouge**:「ROOMS」「ROUGE」用 Rammetto One(Google Fonts),中间「of」用 Pinyon Script。用户给的 Alfa Slab One / Abril Fatface / Rozha One / Ultra 都并排渲染比过:原字标几乎没有衬线,板衬线体的衬线和它不像,Rammetto One 的宽度、黑度和小圆字腔最接近,所以选它(按「选最接近原站的」规则)。两个五字母大词正好对应原字标的结构,库里没有同名 |
| 巨型粉色手写体 canora | Pinyon Script(铜版体,粗细对比和原字最接近;Italianno 太细太窄,Great Vibes 太圆,Mrs Saint Delafield 太潦草) |
| 正文衬线 Noe Text(商业字体) | Libre Caslon Text 400。用户建议 Cormorant / EB Garamond 一类,并排比较后两者在大写时都比原字细一截,改用同属旧式文本衬线、黑度最接近的 Libre Caslon Text |
| 无衬线 Neue Haas Grotesk(商业字体) | Inter 400(映射表:Helvetica 系 → Inter) |
| 中文 | 编辑感衬线 + 室内设计 → 映射表第 1 行:标题 Noto Serif SC 400,正文跟英文无衬线走 Noto Sans SC 400;中文下 `.font-serif` 行高 1.3、字距归零 |
| 原站小图标(两个几何形) | 自绘:拱门 + 圆环(暗示「门与窗」),40×20 SVG;页脚巨型标志用同一组图形放大成 1424 × 702 |
| 首屏照片、合作 / 专栏 / 预约背景、项目图 | Lorem Picsum(Unsplash License),见下表;原站所有室内摄影、家具照片一律没拿 |
| 项目卡片悬停播放的视频(mux-player) | 静态 4:5 照片,悬停无变化(原站视频内容不可用;没采到别的悬停样式,不编) |
| 原站 Lenis 平滑滚动 | 同样用 Lenis(默认参数;原站读不到参数) |
| 原站 40px 跟随光标元素 | 不做:探针测到一个跟随鼠标的 40px 画布,但截图里看不到它的样子,按「没采到的不编」省略 |
| 原站极小的鼠标视差(系数 -0.002 ~ -0.05) | 不做(位移不到 1–5px);首屏照片改为滚动视差 0.25 倍 |
| 滚动揭示 | 原站是 JS 驱动(透明度 0.001 → 1、y 16 → 0,时长读不到);这里 0.9s cubic-bezier(0.65,0.05,0.36,1)(原站过渡表里的缓动),时长为估计 |
| 开场动画 siteIntroOut 1.2s cubic-bezier(.7,0,.25,1) | 同参数的酒红幕布上滑(幕布内容自绘) |
| 语言切换(原站没有) | EN / 中文 用顶栏同款浅粉方块;当前语言加下划线(用酒红底色在酒红区块上会看不见,所以不用) |
| 文案、项目名、地址、电话 | 全部虚构重写(Linden Loom、The Lantern Barn、Alder Lane 等),中文另写;三行粉色手写走马灯是装饰(`aria-hidden`),中文下保持英文 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏照片(阳台花瓶) | `https://picsum.photos/id/305/1920/1400` | Dominik Martin — https://unsplash.com/photos/B6uUPYt7wz4 |
| 合作区背景(蓝墙小桌) | `https://picsum.photos/id/1068/1920/990` | Padurariu Alexandru — https://unsplash.com/photos/iNmouRApXYM |
| 合作区缩略图(亚麻床边马克杯) | `https://picsum.photos/id/691/224/280` | David Mao — https://unsplash.com/photos/m0l5J8Lqnzo |
| 项目 1 The Lantern Barn | `https://picsum.photos/id/775/960/1200` | Austin Ban — https://unsplash.com/photos/XaU08x_MKhM |
| 项目 2 Garden Window Loft | `https://picsum.photos/id/208/960/1200` | Martin Wessely — https://unsplash.com/photos/NYxxuBSQzp4 |
| 项目 3 The Glass Stair | `https://picsum.photos/id/954/960/1200` | Todd Quackenbush — https://unsplash.com/photos/JJB_K8aCPU4 |
| 项目 4 The Spiral Atrium | `https://picsum.photos/id/949/960/1200` | Drew Patrick Miller — https://unsplash.com/photos/VLT62-JzddA |
| 项目 5 Linen Curtain Cottage | `https://picsum.photos/id/311/960/1200` | Logan Adermatt — https://unsplash.com/photos/VkF8pVVoFg0 |
| 项目 6 Long Table Hall | `https://picsum.photos/id/153/960/1200` | Charlie Foster — https://unsplash.com/photos/xpkmxDGPz0Y |
| 专栏大图(拱顶石廊) | `https://picsum.photos/id/546/1920/1200` | Hartmut Tobies — https://unsplash.com/photos/O9TEKuI1Icw |
| 预约区背景(手冲咖啡台) | `https://picsum.photos/id/1060/1920/990` | Karl Fredrickson — https://unsplash.com/photos/TYIzeCiZ_60 |
| 预约区缩略图(铁架玻璃顶棚) | `https://picsum.photos/id/616/224/280` | Sylwia Bartyzel — https://unsplash.com/photos/sfO5mHyObtM |
| 标志、页脚巨型标志 | 内联 SVG(自绘) | — |
| 图标 | lucide `ArrowRight`、`ArrowUpRight`、`Menu`、`X`;Instagram 相机图形内联(lucide-react 1.x 已去掉品牌图标) | ISC |

挑图:按 Picsum 全目录缩略图对照表找室内 / 家具 / 建筑细节,每张按实际裁切尺寸放到约 600px 宽逐张看过,上表各张没有品牌标志和可读文字(775 谷仓左下角有一个看不清脸的坐着的人)。看过后弃用:625(餐桌上的立牌有 Wi-Fi 标志和小字,原定首屏图)、834(墙上海报有字)、1008(人物躺在沙发上,是主体)、1059 / 445 / 885(招牌、屏幕、打字机字键)。1068 原本放首屏,但首屏只露出照片上半部的蓝墙,换成 305(花瓶在上半部),1068 改作合作区背景。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-serif` / `--font-display` / `--font-script`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.chip`、`.marquee`、`.reveal`、`.intro`、`.hero-img`、`.wordmark`、中文与减少动态覆盖)
- [x] 每个素材位置都有完整地址("must be exactly these URLs");标志、页脚巨型标志、Instagram 图形给出完整 SVG
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(幕布 1.2s 延迟 0.4s、首屏 1.6s、走马灯 112 / 122 / 90s、揭示 0.9s / 1.2s 及延迟、悬停 0.4s;每个区块写明有无)
- [x] 所有图标都写了 lucide 组件名和尺寸(ArrowRight / ArrowUpRight 14、Menu / X 22)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都按 prompt.md 写;两边中文字典逐条一致,55 条)

## 验收记录

- compare.js 最终得分(**编译后的** preview.html,**按序号**,没用 `--map` / `--pinned`;原站 sticky 为空,不是钉屏站):**100 / 100(75 / 75 项通过),结论:量化达标**
  - 各轮:97(第一版,WARN:#10 地址行无动效、手机 #0 列数 2 vs 1)→ 100(地址块加淡入、手机顶栏右侧改为绝对定位)→ 100(编译后)→ 100(换首屏 / 合作 / 预约缩略图、调语言按钮当前态与专栏卡片内边距后重新编译重打)
  - 通过项:色板(页面 #0e0e0e、背景 #331917 / #edccbe / #0e0e0e、文字 #331917 / #edccbe / #fc72c4、强调 #edccbe)、h2 45 / 400、h3 17.7 / 400、body 17.7 / 400、容器 1054px、页高 8435 vs 8439、导航 32px / static / 5 链接 / 无模糊、11 个区块的角色 / 列数 / 高度 / 动效全部一致、主按钮 32px / 直角 / #edccbe / 有悬停、最常用圆角 9999px、无阴影无渐变、手机导航(无链接无菜单按钮)与 #0 / #2 / #4 / #11 / #12 / #13 列数
  - 没有 `<h1>`:原站首屏字标是 SVG 链接,也没有 h1,本模板同样把字标做成首页链接(这和原站结构一致,不是为了分数删标签)
- 未比较项(原站读不到 h1 / small / button):手量——字标 1440 宽两边都是 1424 × 227 的盒子,1920 宽两边都是 1904 × 303、2560 宽 2544 × 405 / 2544 × 403;两角小字原站 30.96px 衬线大写,本模板 31px;导航文字原站 15.74px,本模板 15.7px;顶栏按钮高度 32px 两边一致
- 交互实测(编译后):手机菜单按钮 → 面板 display flex、body 锁滚动,Esc 关闭、关闭按钮关闭;顶栏方块悬停 → border-radius 25px、背景 rgb(252,114,196);语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题变中文,刷新后仍中文,切回 EN 还原;interaction-probe:Lenis 生效(`html.lenis`),循环动画 6 条(112 / 122 / 90s 各两条),和原站一致
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 studio@roomsofrouge.example、Dear Rouge(手写走马灯)、Rooms of Rouge、Rooms with memory(手写走马灯)、Linden Loom、Rouge、Instagram、@roomsofrouge、ROOMS / ROUGE / of(字标)、EN、N°012)。中文首屏、工作室介绍、合作卡片、项目标题、页脚和手机首屏 / 介绍 / 预约 / 页脚截图都看过,没有重叠和孤字断行;手机端邮箱原来溢出屏幕,已加 `break-all` 在栏内换行
- 手机 390:首屏(标志 + EN/中文 + 菜单 + 字标 + 一段小字 + 照片)、中段、页脚和原站手机截图并排看过,结构一致;无横向溢出(scrollWidth 390);按钮文字不折行
- 宽屏:原站 1920 页高 9665、项目卡宽 629;2560 页高 10616、卡宽 843。本模板 1920 页高 9511、卡宽 629;2560 页高 10461、卡宽 843;2560 首屏两边截图并排看过,字标、两角小字、照片起点一致
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos、cdn.jsdelivr.net(仅 lenis@1.1.13);编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide-react / lenis 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 满宽字标 + 两角小字 + 阳台花瓶照片上半部),开场幕布已滑走
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下的 site-capture/houseofhoney.com(原站截图、区块截图、探针 JSON、挑图和对照截图,54 个文件约 11MB)和本次的临时脚本目录;输出目录里没有任何原站截图

**上传(2026-11-04)**:严格分 100,已发布,线上条目 id `3928a87d0697`。
