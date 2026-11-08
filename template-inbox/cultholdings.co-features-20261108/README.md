# Larkspur Holdings · Four Outlined Glyph Principles

来源:https://cultholdings.co/(仅记录出处;本模板按其「WE BELIEVE IN」功能介绍区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **功能介绍**,标题 `Larkspur Holdings · Four Outlined Glyph Principles` / `Larkspur Holdings · 四格细线图形原则`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

纯黑底,1440 下区块高 900px、内容垂直居中。12 列网格(10px 槽、左右 10px),内容占第 3–10 列(943px)。顶部一行 12px / 400 / 行高 24px / 字距 0.6px 的窄体大写标签居中,下方 20px 是四个等宽正方形(1440 下 228px),1px #ebffff 描边、无圆角、无底色,内边距 32px(底 40px),里面是自绘的 1px 细线 SVG:点阵圆环 + 垂线 + 实心圆、螺旋线 + 垂线 + 实心圆、树状分叉 + 五个空心圆、同心圆 + 点线 + 五个小圆(中间实心)。每格下方 12px 处一行同样样式的大写小标题,左对齐。
手机(<1024px):四格改两行两列(列距 10px、行距 40px),左右 10px,标题可折成两行。预览页底色黑(原站该块上下都是黑),上下各留 10vh;背景层是固定的 #0a0e14 + 50% 黑 + 自下而上的黑色线性渐变(`data-s2t-ignore`)。EN / 中文 开关在区块右上角(`absolute`,桌面距边 24px、手机 12px),1px 浅色描边胶囊、系统等宽字 10px 大写,当前语言 #ebffff 实底黑字。

## 和初筛描述的差异

- 序号:桌面采集序号仍是 **#4**,但 extract.js 的 #4 区块元素(3150–4051px)把上面的「子公司 logo 三格」和「WE BELIEVE IN」四格包在同一个 div 里(h2 2 个、h3 7 个、图 7 张);本模板只做「WE BELIEVE IN」四格,不含 logo 行。手机端也是 **#4**(在前 14 块内,只含四格,2 列),不用单独重跑。截图核对:黑底、居中小标签、四个白色描边方格、四种几何线图、格下大写小标,和描述一致
- 字体:brief 写「等宽大写小字」,实测原站标签是 **窄体无衬线**(PragmaticaCondensed,不是等宽),本模板按实测用 Roboto Condensed;语言开关按 brief 用系统等宽字
- 动效:**原站这一块的图形是静态 SVG 图片**,没有描画或闪动动画(该块没有 reveal;页面上唯一的循环动画是别处一个 `blink 2.5s ease infinite` 的小光标)。本模板按 brief 加了:滚动进入时线条描出(2.4s,缓动 cubic-bezier(0.16,1,0.3,1),四格错开 0.15s)、圆点/实心圆淡入(0.65s,延后 0.9s)、小点阵借用原站 2.5s 的 blink 节奏闪动;`prefers-reduced-motion` 时全部静止
- 原站描边色是纯白(lab 100),全站文字色 token 是 #ebffff,本模板描边和文字统一用 #ebffff

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 PragmaticaCondensed(商业字体) | Roboto Condensed 400(Google Fonts) |
| 中文 | Noto Sans SC 400(中性无衬线、控股公司气质 → 表中「中性无衬线」一行) |
| 四幅几何线图(对方的 SVG 图片) | 自绘的内联 SVG(160×160 viewBox,坐标全部自写,螺旋线用参数方程生成) |
| 标签与四条原则文案 | 全部自写:What We Hold True / Signal Over Noise / Slow, Then Sudden / One Idea, Many Hands / Focus by Exclusion |
| 页面背景的暗灰光晕 | 固定背景层 #0a0e14 + 50% 黑 + 自下而上的黑色渐变 |

## 素材来源

本块没有照片或视频,全部是内联 SVG。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块不用 lucide 图标,提示词写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-condensed`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(lang-switch、twinkle)
- [x] 素材:无外部素材,背景层和 SVG 坐标逐项给出
- [x] 区块有容器类名、布局类名、内容原文
- [x] 动画写明:入场 none、滚动描线 / 淡入参数、闪动循环、悬停 none
- [x] 图标:无
- [x] logo:本块没有 logo,品牌名只出现在 aria-label / 标题
- [x] 无形容词式描述、无相对引用、无二选一(禁用词计数 0,域名命中 0)
- [x] 仅凭文字可还原(App.tsx / preview.html 按 prompt.md 写,四幅 SVG 的坐标都在提示词里)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(按序号,25 / 25),结论:量化达标**,未用 `--map`
  - 原站数据裁剪:desktop.json / mobile.json 都只留 #4,`nav` → `{ "present": false }`;h1 / body / small 设 null(来自 Hero 的大字和小字,不在本块);button 保留(10px,预览的语言按钮对应);`pageHeight` 改为块高 + 上下 10vh(桌面 901 + 180,手机 826 + 169)。色板没有删项(块内看得见的就是黑、#0a0e14 灰黑、#ebffff / #d6e8ff)
  - 修改轮次:第 1 轮内容区占 10 列(方格 273px)与原站 228px 不符,改成第 3–10 列;第 2 轮手机左右内边距 20px → 10px 对齐原站;之后 100 分
  - 未比较项(手量):h1 / body / small / 主次按钮本块都没有;最显眼的标签和小标题 12px / 400 / 0.6px,与原站一致;方格 1440 下 228px,与原站一致
- 肉眼对照 1440×900:标签位置、方格比例、图形位置与格下小标与原站一致;390×844:两行两列、列距 10 / 行距 40,与原站一致
- 宽屏:原站内容区不封顶,随宽度放大(方格 1920 下 308px、2560 下 415px);本模板内容区封顶 1124px(方格 1920 / 2560 下都是 274px),有意保留封顶,避免细线图形被放得过大
- i18n-check(`--allow Larkspur Holdings,Larkspur`):全部通过(1440 / 390 的 en / zh);中文首屏和四格看过,小标题都是一行,无难看断行
- 字体生效:Roboto Condensed 400;切到中文后 Noto Sans SC 已加载;`<html lang>` 切到 zh-CN、标题切换正常
- 交互:语言开关来回切换(aria-pressed、`<html lang>`、localStorage)正常;滚动描线和点阵闪动截图确认
- 图片:无照片
- preview.html 外部请求:仅 fonts.googleapis.com、fonts.gstatic.com
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只删除了本次会话的 site-capture 临时目录(未使用 cleanup-temp.py)
