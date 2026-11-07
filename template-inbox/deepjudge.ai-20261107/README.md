# Clearfold · Barcode-Line Serif AI Platform Site

来源:https://www.deepjudge.ai/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、i18n-extract、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **AI**,标题 `Clearfold · Barcode-Line Serif AI Platform Site` / `Clearfold · 条码竖线衬线字 AI 平台官网`,标签 `Warm beige, Serif headlines, Barcode line graphics, Lavender accent, Scroll story, Bilingual EN/ZH` / `米白底, 衬线大标题, 条码竖线图形, 淡紫强调, 滚动叙事, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

预约演示抽屉(绝对定位在页面上方 931px,平时只露出底部 40px 淡紫公告条;点 Book demo 整块滑下,13 个字段的表单 + 黑 70% 遮罩,Esc / 点遮罩 / Close 关闭)→ 吸顶导航 120px(居中 800px 墨黑胶囊、6 个链接其中 3 个带下拉、EN / 中文、白色 Book demo)→ 首屏(96px 衬线两行标题 + 17px 简介 + 两排各 41 格条码竖线,线宽按正弦变化 1–6px,3 根淡紫、2 根倾斜 ±14°,滚动时两排反向平移最多 30px)→ 平台介绍(64px 标题 / 右侧 mono 眉标 + 段落;3.66:1 条纹带 3×96 根淡紫 / 紫 / 沙色竖线,中间白色搜索胶囊自动打字 + 0.5s 闪烁光标)→ 3083px 滚动叙事轨道(标题幕 865 / 七个散落文档芯片 + 虚线曲线 900,随滚动向中心漂移 / 虚线连接段 450×4 / 「怎么想就怎么问」搜索幕 900 / 带引用的答案卡 630)→ Build 区(虚线 + 短句 + 64px 标题 + 横轨 + 5 张白色工作流卡)→ Automate 双栏(标题 + 淡化的 2×3 工作流卡,其中一张淡紫高亮)→ 平台架构图(三层:使用者 / 淡紫核心 + 紫色模块 / 数据源 14 个图标,右侧灰色说明)→ 数据(40px 衬线一句 + 5 张石色数据卡)→ 7 个虚构文字 logo → 深色 #242422 区:客户评价(3 张 416px 竖排卡)、博客(3 张卡:石色 / 淡紫 / 白)、CTA(96px 衬线 + 黑 / 米色两个按钮)、内嵌石色页脚卡。

手机 390:导航只留 logo、EN / 中文、Menu 按钮(展开面板);抽屉的说明和表单上下排;首屏 h1 42px,条码行 110px 高、改为绝对定位的 41 格;叙事各幕改为正常文档流(两段侧边虚线隐藏、连接段 100px);所有网格单列。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字体 Suisse Works(商业衬线) | Fraunces 400(映射表「Tiempos / Canela / Editorial → Fraunces」),`opsz` 固定 36、`SOFT 0`、`WONK 0`,避免大字号时过高的对比和花体;字距照原站 -0.05em / -0.04em |
| 正文 Suisse Intl(商业字体) | Inter 400 |
| 等宽 Suisse Intl Mono(商业字体) | JetBrains Mono 400 |
| 中文 | 衬线编辑感 → 气质表第 1 行:标题 Noto Serif SC 400,正文 Noto Sans SC 400;中文 h1 / h2 行高 1.3,`word-break: keep-all` + `overflow-wrap: anywhere`,让标题在逗号处断行 |
| 法律行业企业搜索的业务和文案 | 换成会计 / 审计 / 税务事务所的知识 AI 平台,虚构品牌 Clearfold,全部文案、数字、人名、客户名重写 |
| 原站条码图形、文档图标(图片) | CSS 竖线(公式生成)+ 自绘 data URI SVG 文档缩略图 + 内联 SVG 虚线 |
| 原站滚动叙事里的 Lottie / GSAP 动画 | 文档芯片随滚动向中心漂移(motion useScroll)、各块 opacity 0 → 1 + y 20 → 0 的揭示;没有照搬原站的多幕钉屏 |
| 原站平台图里的第三方集成 logo | 14 个 lucide 通用图标 |
| 客户 logo 墙 | 7 个虚构文字 wordmark(Northwind & Co、LEDGERA、Harrow Bell、OAKMONT LLP、Fairhaven、KITE & MASON、Strand) |
| 评价人头像照片 | 淡紫底首字母方块 |
| 博客封面 | 纯色块 + 衬线标题 |
| 原站 logo | 自绘四根竖条 SVG(最后一根紫色) |
| 导航胶囊 740px | 800px:多了 EN / 中文开关,740px 放不下 |
| 原站 Book Demo 下拉表单 | 同样做成从页面上方滑下的抽屉,字段自写 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏条码、条纹搜索带 | CSS(公式生成的竖线) | 自绘 |
| 文档缩略图 | 内联 data URI SVG | 自绘 |
| 叙事虚线、连接线 | 内联 SVG / CSS 虚线边框 | 自绘 |
| 图标 | lucide(Users、LayoutGrid、Code2、ArrowRight、ChevronDown、Database、FileText、Mail、Cloud、Folder、Sheet、Calendar、MessageSquare、HardDrive、Server、Archive、BookOpen、Receipt、Table) | ISC |

没有任何照片或视频,不请求图库。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / --font-serif / --font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(条码行、条纹带、光标闪烁、虚线节点、语言按钮、减少动态)
- [x] 每个素材位置都有明确说明:没有外部图片,文档缩略图给出完整 data URI,条码给出公式
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(揭示 0.8s `[0.22,1,0.36,1]` y20 / 数据卡 y40 逐张 0.08s、条码 ±0.03·scrollY 最多 30px、芯片漂移 dx/dy × 进度、打字 55ms/字、光标 0.5s、抽屉 500ms;每个区块写明有无入场 / 揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看截图,仅凭文字就能还原页面(App.tsx 与 preview.html 都按 prompt.md 写;中文字典 141 条,prompt / App / preview 三处同一份)

## 验收记录

- compare.js 最终得分(**编译后**的 preview.html,**按序号**,没用 `--map`):**100 / 100(87 / 87 项通过),结论:量化达标**,无 WARN,无「未比较」项
  - 各轮:97.7(#13 角色 grid → content:原站该块有 3 张图;手机 #10 答案卡出处行被读成 3 列)→ 100(工作流卡加文档缩略图、出处行手机端改纵排)→ 100(编译后)→ 之后改了页脚手机列距、首屏条码最大宽度 1384px,每次都重新编译重打,均 100
  - 对比项:色板(页面背景 #ede9e5;背景 #242422 / #ede9e5 / 黑 70%;文字 #1a1a1a / #808080 / #242422;强调 #ffffff / #ede9e5)、字号阶梯(h1 96 / h2 64 / h3 12 mono / body 16 / small 12 mono / button 16,全部 400)、容器 1328px、页面总高 12203 vs 11547、导航 120px sticky 链接 8 vs 7 无模糊、14 个区块的角色 / 列数(1、2、1、41、2、1×8、5)/ 高度 / 卡片数 / 动效、主按钮 45px 4px 米色、次按钮 45px 4px 黑色,两者都有悬停、最常用圆角 4px、有阴影(仅搜索框 10px 光环)、无渐变、手机导航无菜单按钮匹配、手机 #2 #5 两列、手机 h1 41.6 vs 42px
  - 结构说明:为让区块逐一对应,抽屉、遮罩、叙事轨道的各幕都是真实功能(抽屉能开关、遮罩随抽屉显示、虚线连接段是叙事的连线),不是为凑分加的空块
- 滚动揭示:原站 13 组(opacity 0、y 20 / 40,GSAP),预览 14 组同参数;吸顶只有导航(原站 3 个 900px 的 sticky 层是叙事动画舞台,pinned-probe 报告 0 幕,不是钉屏站)
- 交互实测:Book demo → 抽屉滑下、遮罩出现;Esc 关闭后 transform 回到 `translateY(calc(-100% + 165px))`;手机 Menu 展开面板(`aria-expanded` 同步);View all 悬停文字 #1a1a1a → #9478fc;语言开关切换 `html[lang]`、`<title>`、`localStorage.lang`,打字框按当前语言重打
- i18n-check:1440 / 390 × en / zh **全部通过**(放行品牌名、人名、虚构客户名、文件名、平台名、Inc、Cookie、ROI、String [ ] / URL [ ])。中文首屏、叙事区、平台架构图、深色评价区、页脚截图都看过;改用逗号处断行后标题无单字孤行
- 字体实测:document.fonts 里 Fraunces、Inter、JetBrains Mono、Noto Serif SC、Noto Sans SC 均为 loaded
- 未比较项手量:无(compare 没有打印「未比较」);首屏 h1 两边都是 96px / 400、两行居中
- 手机 390 并排:原站和预览首屏都是黑色导航胶囊 + 三行衬线标题 + 简介 + 条码;中段架构图、页脚看过,按钮文字不折行,无横向溢出(i18n-check 也确认)
- 宽屏:原站 1920 / 2560 页高 12671、h1 宽 980px、条码区封顶约 1376px 居中;预览 1920 / 2560 页高 11547、h1 宽 1100px、条码区封顶 1384px 居中
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:react 19 / motion / lucide-react 真实类型下 `tsc --noEmit --strict` 0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(公告条 + 导航 + 两行标题 + 条码),首屏没有照片,忠于原设计
- 临时文件清理:按协调方要求没有用 cleanup-temp.py,只 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON、预览截图、临时脚本);输出目录里没有原站截图
