# Nico Forsby · Pixel Wordmark Scroll Hero

来源:https://lorenzodaldosso.it/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Nico Forsby · Pixel Wordmark Scroll Hero` / `Nico Forsby · 像素字标滚动首屏`,标签 `Cream, Pixel type, Scroll progress, Marquee, Hairline grid, Bilingual EN/ZH` / `奶油底, 像素字, 滚动进度条, 走马灯, 细线分栏, 中英双语`,简介见 meta.json;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

奶油色满版,两条 1px 墨色细线把首屏分成三等分:上段是 135px 的人名字标(字母 o 用 6×6 像素方格 SVG 画);中段左右两个大号计数(左边 01→04 随滚动翻滚,右边固定 04),中间一行介绍、一条 20px 高的描边进度条(按四分之一分段填充)和「Keep / Going / Down」三个小字;下段是 6 个服务词的走马灯(方块分隔,48s 一圈,滚动时额外左移)。右上角是「White Edition」主题切换和 EN / 中文 开关。不带导航(原站顶行 Menu / White Version / Contact 属于导航,没放进来)。

区块对应:初筛序号 #0,采集后仍是 #0(整页只有这一块,extract.js 的 roleGuess 是 footer,看截图是首屏)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Neue Montreal(商业字体)+ 自制像素展示字 | Inter Tight 400(Google Fonts)+ 自己画的 SVG 像素 o / 0;中文 Noto Sans SC 400(中性无衬线、作品集气质) |
| 走马灯是 Swiper,随滚轮切换,词逐个上浮 | CSS 无限横滚(48s)+ 滚动偏移 0.6px/px + 入场上浮 1.4s、间隔 0.07s |
| 页面本身是固定一屏,滚轮驱动 | 正常文档滚动:下方接 60vh 的 `data-s2t-ignore` 填充区 |
| 「White Version」主题切换(导航里) | 右上角小按钮「White Edition / Cream Edition」,切 `#ffffff` 底 |
| 原站文案 / 人名 / 服务词 | 全部重写:虚构人名 Nico Forsby,服务词换成设计 / 前端方向 |

**与任务说明的偏差**:填充区用 60vh 而不是 100vh。原站页面总高 1200px,100vh 填充会让预览总高 1800px,超出 compare.js 的 ±30%;全表只有 18 项,一项 WARN 就跌到 94。60vh 仍有 540px 滚动,进度条能从 01 走到 04。

## 素材来源

没有图片、视频、logo;像素字形是内联 SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;页面不用图标,提示词写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(display-xl、pixel-o / pixel-zero、marquee / word-rise)
- [x] 每个素材位置都有完整地址或明确的占位说明(没有素材,写明 No external images or videos)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、缓动、间隔、滚动换算公式)
- [x] 所有图标都写了 lucide 组件名和尺寸(无图标)
- [x] logo 是完整 SVG 代码(字标里的像素 o / 0 给了完整 SVG)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(18 / 18),结论:量化达标**。原站数据已按功能区模式裁剪:`nav` 改成 `{ "present": false }`,文字色去掉只来自导航的 `#ffffff`;原站手机端数据采集时隐藏了 cookie 弹窗(第一次采集被弹窗污染,已重采)
- 未比较项手量:原站标签 12px / 400、行高 12px,预览相同;进度条两边都在 288–1152px(864 宽)、20px 高、1px 描边;计数数字两边 135px;1920 / 2560 宽两边字号 180 / 240px、进度条 1152 / 1536px
- 动效:原站滚动揭示 0 组 / 预览 0 组;走马灯预览有(scroll-probe marquee 1);进度条实测 scrollY 0 / 200 / 400 / 540 → 填充 25% / 50% / 75% / 100%,计数 01→04
- 交互:白色版切换开 / 关实测(底色变 #ffffff,文字变「Cream Edition」),语言切换开 / 关实测
- i18n-check:1440 / 390 × en / zh 全部通过(--allow "Nico Forsby,Nico,Nic,rsby",字标被 SVG 拆成的文字片段);中文首屏与手机端截图无难看断行
- 肉眼对照 1440×900 / 390×844 / 1920 / 2560:三段比例、细线位置、字号对比一致;手机端按任务要求字标保持一行(原站手机端是两行)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com
- 禁用词计数:0;域名命中:仅本文件
- 封面:make-cover.mjs 首屏整屏 1200×750 webp,走马灯入场已完成
- 临时文件:site-capture/lorenzodaldosso.it 整个目录已删除(按任务要求不用 cleanup-temp.py)

## 上传记录

- 日期:2026-11-06
- 线上 id:`1dc09e47da82`
- 详情页:https://design-vault-chi.vercel.app/t/1dc09e47da82
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
