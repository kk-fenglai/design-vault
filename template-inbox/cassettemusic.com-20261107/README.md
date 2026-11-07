# Spindle · Black & Neon-Yellow Music Curation Studio Site

来源:https://www.cassettemusic.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑,截图 / i18n-check / i18n-extract / make-cover 用改了启动参数(自带 Chromium、--no-sandbox)的临时副本跑)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**,标题 `Spindle · Black & Neon-Yellow Music Curation Studio Site` / `Spindle · 黑底荧光黄音乐策划工作室官网`,标签 `Black & neon yellow, Giant wordmark, Pinned pill menu, Paper collage, Colour-band services, Bilingual EN/ZH` / `黑底荧光黄, 巨型字标, 固定胶囊菜单, 撕纸拼贴, 彩色色带服务列表, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

首屏(100vh,1440×900 时 900px):满宽黄色超宽字标 SPINDLE + 四个城市小字(Chicago / Miami / Berlin / Tokyo)+ 左侧星标与 6 个黄色胶囊菜单 + EN / 中文 + 右侧 60.48px 标语 + 底部 8 列跳动均衡器 → 关于(左 37% 拼贴:蓝色天空 + 自绘磁带、绿色小块、黄色竖条「SIDE A」、撕边粉色演出照 + 黑色圆片「B」、红线纸片;右侧 51% 起排两行标签 + 37px 标题 + 五段等宽大写正文 + 「Why we listen」)→ 客户(标签 + 标题 + 4×4 虚构客户字标网格,#272727 细线)→ 团队(左 41% 吸顶方形人像拼贴:灰度网点人像 + 黄色叠印块 + 蓝色竖条「MARA」+ 蓝线纸条 + 白色笔刷;右侧创始人简介 + 7 名成员 + 4 名董事)→ 服务(介绍标题 + 黄 / 蓝 / 粉 / 橙 / 绿五条满宽色带,左 32px 图标、51% 处标题 + 小字)→ 联系页脚(唱片纹背景、居中 56px 标题、5 个黄描边胶囊、底部巨型字标、版权行)。

星标 + 胶囊菜单从首屏标语位置起 `sticky top-24px` 一直钉在左上角(原站用 GSAP pin,这里用纯 CSS sticky 实现同样效果);区块标签和团队人像也吸顶。

手机 390:固定菜单隐藏,首屏换成「星标 + EN/中文 + MENU 胶囊」一行,点 MENU 展开 6 个胶囊;h1 46.8px / 行高 0.9、左对齐;拼贴移到文字上方(660px);客户网格单列 126px;团队人像在文字上方;色带图标在标题上方;页脚版权行居中堆叠。

宽屏:首屏和页脚为 100vh(最低 760px),均衡器高度 `min(17vw, 100vh − 134px − 21.4vw)`,菜单位置与标语间距按 vw 缩放,1440 时与原站数值一致。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字 Apercu Pro(商业字体) | DM Sans 400 |
| 正文 Apercu Mono Pro(商业字体) | DM Mono 400 |
| 首屏 / 页脚超宽黑体字标(SVG 图形) | Archivo 900 + wdth 125,用 SVG `<text textLength>` 拉满 1402px |
| 中文 | 版面是海报式粗体字标 + 细标题 → 气质表「粗体展示、运动、潮流、海报」行;标题和正文都用 Noto Sans SC 400(英文标题本来就是 400,中文同为 400),中文 h1/h2 行高 1.3;字标和拼贴字母保持英文 |
| 手拿磁带照片 | Picsum 天空照片灰度后叠在 #2896f3 上(multiply)+ 自绘半透明磁带 SVG(没有手) |
| 「STEREO」黄绿竖条、粉色撕纸 + 黑色唱片字母 | 黄色竖条「SIDE A」+ 绿色小块;粉底演出照(灰度 multiply)+ 网点 + 撕边 clip-path + 黑色圆片「B」+ 红线纸片 |
| 创始人人像拼贴(人名竖条、黄色叠印、纸条、白色笔刷) | Picsum 人像灰度 + 网点 + 5 块黄色 multiply 叠印 + 蓝色竖条「MARA」+ 蓝线撕纸条 + 自绘白色笔刷 SVG |
| 16 个真实客户 logo | 16 个虚构文字字标(Harbor & Pine、The Saltmarsh、VELARO、Otis Lane Kitchens、Northgate、Bellwether Hotels Group、Floor 41、Copperleaf、Driftwood Camps、Atlas Lodging、Greyfield、bramble made、Linden Tower、Corso Swim Club、TDW、Ridgeway),只用页面已有的三款字体 |
| 原站 3 个视频 | 去掉(按任务要求) |
| 页脚的放射纹背景 | `repeating-radial-gradient` 同心圆(唱片纹) |
| 服务图标(实心字形) | lucide Disc3 / Copyright / AudioLines / Zap / Hand,32px,描边 2.5 |
| 原站星标 logo | 自绘三根圆头条交叉的六角星 SVG,8s 逆时针旋转(同原站 rotate-left 8s linear) |
| 均衡器(SVG g 元素的位移动画) | 每列 6 根条,用 `clip-path: inset()` + `steps(1)` 在 1–6 根之间跳动,三组节奏 |
| GSAP ScrollTrigger 固定菜单 | CSS `position: sticky`,不引入 GSAP |
| 文案、人名、电话、邮箱 | 全部虚构重写(Spindle、Mara Ellison 等;邮箱用 `.example` 域名,电话用 555 号段) |
| 颜色 | 原站实测 #f0e226(任务描述里写的 #ffe600 为估计,按实测采用 #f0e226) |

其他选择(按「最接近原站」定):导航第 6 项原站是「WHY」,这里写「Ethos」;页脚右下原站是制作方署名,这里写「Built in-house in Chicago」。App.tsx 没有用到 motion/react(原站没有入场或滚动揭示动画,唯一的动效是 CSS 循环),提示词开场仍按规范列出依赖。

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 关于区天空块 | `https://picsum.photos/id/38/1100/880` | Allyson Souza — https://unsplash.com/photos/JabLtzJl8bc |
| 关于区粉色块(演出现场) | `https://picsum.photos/id/158/600/600` | Daniel Robert — https://unsplash.com/photos/MRxD-J9-4ps |
| 团队人像 | `https://picsum.photos/id/1027/1200/1200` | Roksolana Zasiadko — https://unsplash.com/photos/LyeduBb2Auk |
| 磁带、星标、笔刷、字标 | 内联 SVG(自绘) | — |
| 图标 | lucide(Disc3、Copyright、AudioLines、Zap、Hand、ArrowDown、ArrowRight、ArrowUpRight) | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。三张都按 600px 宽逐张看过:没有品牌标志、店招或可读文字。看过后弃用的:39(唱头上有品牌字)、91(相机品牌)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / --font-mono / --font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(颗粒、灰尘、网点、撕边、横线纸、唱片纹、竖排、星标旋转、均衡器、语言按钮、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly this URL"),自绘图形给出完整 SVG
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(星标 8s linear 逆时针、均衡器 2.4 / 2 / 2.8s steps(1) + 各列延迟、胶囊 200ms 颜色过渡;每个区块写明无入场 / 无滚动揭示 / 悬停内容)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(星标、字标)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 仅凭文字就能还原页面(App.tsx 按 prompt.md 写;中文字典 61 条,prompt / App / preview 三处一致)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(65 / 65 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站 sticky 只有菜单,没有整屏钉住的幕)
  - 各轮:77(区块数 6 vs 9、胶囊圆角 9999px vs 900px、次按钮底色)→ 100(圆角改 100vh、次按钮 `bg-yellow/0`、客户区补足底部留白)→ 100(编译后)→ 100(宽屏改 100vh / vw 缩放后重新编译重打)
  - 区块(原站 → 预览,高度):hero 900 → 900、关于拼贴 993 → 993、客户底层 1053 → 1054、标签行 130 → 130、标题 99 → 99、网格 600(4 列)→ 601(4 列)、团队 1488 → 1452、服务 929 → 918、页脚 900 → 900;页面总高 6263 vs 6216
  - 对比项:色板(页面 / 背景 #19181a、#000000、#fac4f0;文字 #f5f4f0 / #000000 / #d9d7ce;强调 #f0e226)、字号(h1 60.48 / h2 37.12 / body 12.5 / small 12.5 / button 12.5,全部 400)、容器 1402px、主按钮 32px 黄色胶囊 + 悬停、次按钮 37px 黄描边胶囊 + 悬停、最常用圆角 900px、无阴影、手机 #0 4 列 / #2 2 列 / #10 23 列、手机 h1 46.8px
- 未比较项:h3(两边都没有 h3)。手量最大元素:首屏 / 页脚字标两边都是满宽 1402px、约 125px 高的超宽黑体;首屏 h1 两边都是 60.48px / 400、右对齐、顶部约 360px;页脚 h2 两边 56px / 400 居中
- 滚动揭示:原站 2 组都是均衡器柱的显隐 / 位移,预览用循环跳动的均衡器对应;其余区块两边都没有入场动画
- 交互实测:菜单滚到 3000px 时仍钉在 top 24px;黄胶囊悬停 #f0e226 → #272727;描边胶囊悬停变实心黄、黑字;手机 MENU 打开 / 关闭(`aria-expanded` 同步,面板显隐);语言开关 → `html[lang=zh-CN]`、`<title>` 变中文、`localStorage.lang=zh`、刷新后仍是中文
- i18n-check:1440 / 390 × en / zh **全部通过**(放行品牌名、人名、邮箱、虚构客户字标、社交平台名、拼贴字母)。中文首屏、关于正文、团队区、服务色带、页脚截图都看过,无重叠、无单字断行
- 字体实测:document.fonts 里 Archivo 900 / 125%、DM Mono 400、DM Sans 400 / 700、Noto Sans SC 400 / 700 均为 loaded
- 手机 390:首屏(字标 + 城市 + 星标 / MENU + 标语 + 均衡器)、关于区、客户网格、页脚和原站并排看过,结构一致;按钮文字不折行;页面宽度 390,无横向溢出
- 宽屏:原站 1920 / 2560 时首屏 = 视口高(1080),页面 6864 / 7317px;本模板首屏 1080 / 1080,页面 6446 / 6397px(原站拼贴随宽度放大,本模板拼贴尺寸固定,差异记录在此);2560×1080 时均衡器顶部与标语底部相距约 4px
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(字标 + 菜单 + 标语 + 均衡器;首屏只有文字和图形,没有照片)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图
