# Lanternloop · Scanline Terminal AI Security Landing Page

来源:https://rig.ai/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **AI**,标题 `Lanternloop · Scanline Terminal AI Security Landing Page` / `Lanternloop · 扫描线终端风 AI 安全落地页`,标签 `Dark, Electric blue hero, Scanline overlay, Chamfered buttons, Mono labels, CSS mock UI, Bilingual EN/ZH` / `深色, 电光蓝首屏, 扫描线叠层, 切角按钮, 等宽小标, CSS 仿界面, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

电光蓝首屏 648px(顶栏 94px:自绘嵌套括号标记 + Lanternloop 字标、EN / 中文、切角深色按钮;112px 两行大标题、24px 副标题、切角按钮,右侧 8% 透明的大标记,底部 52px 等宽大写新闻走马灯)→ 问题区(居中小标签 + 72px 标题,3 列细线格:动画漏斗图 + 2×2 卡片)→ 介绍 + 演示(72px 标题 + 说明,纯 CSS 仿制的「编辑器 + Agent 对话」窗口,4 个步骤标签 + 上一步 / 下一步 / 暂停,「循环 / 01」说明)→ 区别(57.6px 标题,静态分析 vs 运行时测试两块面板,3 列说明)→ 工作原理(56px 标题,左 3 步手风琴、右代码路径图,虚线流动动画)→ 收益(漏斗图 + 56px 标题,3 列细线格)→ 接入(64px 标题,3 列步骤、提示行、「适配你的技术栈」11 个 lucide 图标)→ FAQ(56px 标题,6 条手风琴)→ CTA(线框波浪 SVG 漂移 + 径向遮罩,112px 标题,89px 高切角蓝按钮)→ 近黑页脚(品牌 + 两列链接 + 版权行 + 闪烁的「一切都在本地」)。整页罩 2px 扫描线,容器两侧 1px 竖线贯穿所有深色区块。

注:初筛报的「4 个整屏 sticky 幕」在正式采集里没有出现(scroll-probe `sticky: []`,pinned-probe `pinned: false, scenes: []`,桌面和手机都是普通纵向堆叠),所以本模板按普通区块做、compare.js **按序号**计分,没有用 `--pinned`。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字 Chalet(商业字体) | Plus Jakarta Sans 700(Google Fonts,映射表「圆润几何」一行);中文标题 Noto Sans SC 700、正文 Noto Sans SC 400 / 500(中性无衬线、科技 / 安全 SaaS → 映射表第二行;中文大标题行高 1.3,手机端中文 h1 48px 免得「进」字孤行) |
| 正文 Instrument Sans、等宽 Chivo Mono | 同名(本身在 Google Fonts) |
| Logo 用的像素字 Geist Pixel Square | 自绘嵌套括号 SVG 标记 + Plus Jakarta Sans 字标 |
| 首屏右侧的大 logo 纹样 | 同一枚自绘标记放大到 520px、8% 透明 |
| 漏斗图、编辑器 + Agent 对话演示、静态 vs 运行时面板、代码路径图、线框波浪(原站是 SVG / JS 画的产品界面) | 全部用自己写的内联 SVG / CSS 重画,线条纸白 60%、高亮蓝、告警红、待定琥珀;循环动画参数照原站(queue-build 12s、thinking-dot 1.1s、walk 3s、ticker 40s) |
| 技术栈 logo 墙(真实品牌) | lucide 图标 + 虚构 / 通用名称(Pilot、Muse、Shell、Editor、Terminal、TypeScript、Python、Rust、Git、Pipelines、Containers) |
| 按钮悬停(glitch 抖动 + 4px 实色偏移阴影) | `.btn-dark:hover` 同样做了 box-shadow 4px 4px 0 蓝 + 双色 text-shadow + 0.3s btn-glitch 抖动;大蓝按钮悬停 6px 纸白偏移阴影 |
| 切角按钮(原站 `--chamfer: 14px`) | `clip-path: polygon(...)` 切左上、右下角,14px / 22px 两档 |
| 扫描线纹理 | `body::after` 固定层 `repeating-linear-gradient` 2px 线 |
| 文案 | 全部重写(虚构产品 Lanternloop / Lanternloop Labs,Agent 安全检查;原站是 Rig),中文另写,不逐词直译;FAQ 第 5 条原用词「clean」因禁用词检查改成「passing」 |

宽屏:原站首屏 1920 下 648px、2560 下 720px(内容按 vh 撑开),本模板两档都是 648px;h1 两边都是 112px / 700(原站 1920 下 h1 宽 934px,本模板 980px);问题卡片 1920 下两边都是 368px 宽;页面总高 8344 vs 原站 8583 / 8654——容器 1200px 居中,宽屏下两边一致。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏标记、CTA 标记、字标 | 内联 SVG(自绘) | — |
| 漏斗图 ×2、演示窗口、静态 / 运行时面板、代码路径图、线框波浪 | 内联 SVG / CSS(自绘) | — |
| 图标 | lucide(X、Terminal、ScanSearch、Cpu、ShieldCheck、CornerDownRight、HelpCircle、ChevronDown、ArrowUp、ArrowLeft、ArrowRight、Pause、Diamond、MoveRight、Bot、Sparkles、Code2、SquareTerminal、Braces、FileCode、Cog、GitBranch、Workflow、Boxes、CornerDownLeft) | ISC |

没有用任何照片或视频(Lorem Picsum、Mixkit 都未用到;原站本身也没有照片和视频,全是矢量图和产品界面,按规则一律用自己写的 CSS / SVG 仿制)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-display` / `--font-sans` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(scanlines、chamfer、btn-dark / btn-blue 悬停、rails、badge、tab、8 组循环 keyframes、accordion)
- [x] 每个素材位置都有明确的占位说明(全部是逐个给出路径 / 坐标的内联 SVG 和 CSS;没有外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(首屏入场 0.5s stagger 0.06、ticker 40s、queue-build 12s、thinking-dot 1.1s、chat-progress 6s、map-route 3s、wave-drift 14s、blink 2s、accordion 0.4s / 0.3s、悬停 0.2s cubic-bezier(0.25,1,0.5,1) + glitch 0.3s)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(86 / 86 项通过),结论:量化达标**。各轮:77(第一版,介绍区 1042px 被探针拆成 3 块)→ 100(介绍区收紧到 986px)→ 100(大标题改两行)→ 100(编译后)→ 100(加手机中文 h1 规则后重打)。色板(页面背景 #151e1d、背景色 #151e1d / #2981e0 / #0a0a0a、文字色 #e0dcd1@75% / #e0dcd1 / #151e1d、强调色 #151e1d / #2981e0)、字号阶梯(h1 112 / 700、h2 72 / 700、h3 21.6 / 700、body 24 / 600、small 12 / 700、button 12 / 700)、容器 1200px、页面总高 8344 vs 8583、导航 94px static / 2 链接 / 无模糊、10 个区块的角色(hero / features / pricing / features / features / features / features / faq / content / footer,「pricing」是规则看到演示窗口里的 `$0.04` / `$0.12` 费用标签猜的,原站同样被猜成 pricing)、列数(2 / 3 / 2 / 2 / 2 / 2 / 3 / 1 / 1 / 3)、高度、8 个区块的动效、主按钮(步骤标签)41px 透明 + 2px 顶边 / 次按钮(深色 CTA)46px #151e1d,两种悬停都有、最常用圆角都是正圆(状态点)、有阴影(演示窗口)、有渐变、手机端 2 个链接不折叠、手机 7 处列数(2 / 2 / 2 / 2 / 2 / 4 / 2)、h1 56px 全部 PASS;没有 WARN
  - 未比较项:无(h1–button 六档字号、主次按钮都读到了)。显眼元素手量:首屏 h1 112px / 700 两边一致;CTA 大按钮原站 89px 高 #2981e0 直角切角,本模板 89px × 498px 同色切角(高于 72px 不进按钮分组,所以手量)
- 动效:原站没有滚动揭示(scroll-probe 只读到 SVG 循环动画 queue-build / discover),本模板也不加揭示;循环动画两边都是 SVG / CSS keyframes(本模板 ticker、queue-build ×2、thinking-dot、chat-progress、map-route、wave-drift、blink);悬停:主按钮(标签)背景 rgba(41,129,224,.08) 有、次按钮 glitch + 偏移阴影 有(实测 `box-shadow: rgb(41,129,224) 4px 4px 0`)、卡片 无(两边一致)
- 交互实测:语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题变「把安全护栏装进 / Agent 循环」、`<title>` 变中文、刷新后仍是中文、切回 EN 还原;步骤标签点第 3 个 → 只有它 `is-active`,「下一步」→ 第 4 个;工作原理手风琴点第 2 步 → 第 2 步展开(grid-template-rows 67px)其余 0;FAQ 第 1 条点开 → `aria-expanded=true`、答案 opacity 1,再点关闭 → false / 0
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Lanternloop / Lanternloop Labs Inc、Agent、PR、Twitter、LinkedIn、TypeScript、Python、Rust、Git、Pilot、Muse、Shell、图表里的 PRs / REVIEW / REWORK / SHIP / ENTRY / CODE PATHS / SINK、代码行、search-api、CI / CD、EN);中文首屏、问题区、演示区、FAQ、页脚、手机首屏截图看过,无难看断行(手机中文 h1 原本 56px 会把「进」字挤成一行,加了 48px 规则后两行整齐)
- 肉眼对照 1440×900 / 390×844:区块顺序、蓝 / 墨黑的分配、标题层级、切角按钮、细线分格、走马灯、留白节奏与原站一致;手机端两边都保留顶栏 logo + 按钮(原站没有汉堡菜单),卡片单列堆叠;1920 / 2560:首屏 648 / 648(原站 648 / 720)、h1 112px 两边一致、问题卡片 1920 下两边都是 368px(见替代说明)
- 字体实测:document.fonts 里 Plus Jakarta Sans 700、Instrument Sans 400 / 500 / 600、Chivo Mono 400 / 700、Noto Sans SC 400 / 500 / 700 都是 loaded
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求;手机端无横向溢出
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict`,0 错误
- 封面:make-cover(本地 Chromium 副本)按 1440×900 → 1200×750 webp 截首屏(顶栏 + 两行大标题 + 副标题 + 切角按钮 + 标记 + 走马灯),首屏没有照片,忠于设计
- 临时文件清理:cleanup-temp.py 删除整个 site-capture/rig.ai 目录(原站截图、区块截图、预览截图、探针 JSON)和本次运行之后 scratchpad 里新建的图片,共 145 张 + 目录约 43.4 MB(其中包括 site-scout 初筛时放在 scratchpad/scout/pages/ 的候选站缩略图,它们也在起点标记之后,按脚本规则一并删了);输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`1f75aac4648f`
- 详情页:https://design-vault-chi.vercel.app/t/1f75aac4648f
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3bod2a.html` 和 `cover-mw3bod2a.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
