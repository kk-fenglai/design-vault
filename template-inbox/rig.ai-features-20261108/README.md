# Vettrail · Scanline Problem Grid with Wireframe Flow

来源:https://rig.ai/(仅记录出处;本模板按其「问题」功能介绍区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **功能介绍**,标题 `Vettrail · Scanline Problem Grid with Wireframe Flow` / `Vettrail · 扫描线问题网格与线框流程图`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

近黑底 #151e1d,全页叠一层 2px / 4px 的横向扫描线(`repeating-linear-gradient`,`position: fixed`)。区块宽 1200px、左右 1px 竖线。顶部内边距 48 / 48 / 40px:居中等宽徽章(1px 描边、rgba(10,10,10,.88) 底、蓝色 12px 大写 + lucide X),下 32px 是左对齐 72px / 700 / 行高 0.92 / 字距 -0.03em 的标题;一条 1px 通栏线;下面三列 400px、两行 210px 的网格:左列跨两行放线框流程图(SVG 400×420 自绘:四角标记、PRs、两列各三个 `</>` 小方块循环亮起、虚线中轴流动、两条蓝色审阅带 + REVIEW、合并块、红色虚线返工回路 + 箭头 + 竖排 REWORK、蓝色 chevron + SHIP),右两列是 2×2 四格,1px 线分格,内边距 32px:蓝色 10.4px 等宽标签 + 右上 9.6px 灰色序号 001–004、21.6px / 700 小标题、12.8px / 1.6 的 75% 米白说明。
手机(<1024px):标题 48px、顶部 24 / 20px;单列,流程图在上(最宽 350px),四格竖排,每格上方 1px 线、内边距 24px。预览页底色就是 #151e1d,区块居中,上下各留 10vh。EN / 中文 开关在区块右上角:米白 60% 描边小胶囊,当前语言米白实底深色字。

## 和初筛描述的差异

- 序号:桌面采集里就是 **#1**(roleGuess features,3 列,top 713,高 642),和初筛一致。手机端被 extract.js 切成 **#1–#6**(标题区 / 流程图 / 四个条目各一块),裁剪时六块都保留
- 底色实测是 #151e1d(oklch(.225 .013 188),初筛估 #141816)
- 说明文字实测 12.8px(初筛估约 15px),小标题 21.6px,照实测写
- 原站 REWORK 标注和返工箭头是**红色**(oklch(.633 .208 31.5) ≈ #ed462d),不是蓝色;本模板照截图用红色,只出现在返工回路这一处(克制项写进 Design Constraints)
- 原站没有滚动揭示(scroll-probe reveals 为空)、块内没有悬停;流程图本身有 12s 循环动画(queue-build / rework / risk),本模板用自写的 `queue` 透明度循环 + 虚线 `stroke-dashoffset` 流动代替

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字 Chalet(商业字体) | Inter Tight 700(Google Fonts);Chalet 字面更宽,同样字号下标题行更短 |
| 正文 Instrument Sans、等宽 Chivo Mono | 同名 Google Fonts(400) |
| 中文 | Noto Sans SC 700 / 400(开发工具 / 安全 SaaS → 字体表「中性无衬线」一行);中文标题行高 1.3、`word-break: keep-all`(手机端只在逗号处断行);竖排的「返工」去掉旋转、改 `writing-mode: vertical-rl` 直立排 |
| 流程图 SVG | 全部自绘(坐标、方块数量、审阅带斜线、回路走向都自己定),只保留「排队 → 审阅 → 返工 / 上线」的图示语言 |
| 标题、徽章、四个条目文案 | 全部自写(代码审查题材),长度与原文相近;流程图上的 PRs / REVIEW / REWORK / SHIP 按 brief 保留为通用图示词 |
| 页面纸纹 | 只保留扫描线,不做纸纹 |

## 素材来源

无图片、无视频;扫描线是 CSS 渐变,流程图是内联 SVG,徽章图标是 lucide `X`。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块没有 motion 动画,提示词写明 none)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(--font-sans / --font-display / --font-mono)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(scanlines、diagram、queue / flow 关键帧、lang-switch)
- [x] 素材位置:无外部素材,流程图给出完整 SVG("must be exactly this")
- [x] 区块有容器类名、布局类名、内容原文
- [x] 动画有具体参数(queue 12s ease-in-out infinite + 错开延迟,flow 1.6s linear;入场 / 滚动揭示 / 悬停写明 none)
- [x] 图标:lucide `X` size 14 strokeWidth 1.5
- [x] logo:本块没有 logo,品牌名只出现在标题里
- [x] 无形容词式描述、无相对引用、无二选一(禁用词计数 0,域名命中 0)
- [x] 仅凭文字可还原(App.tsx / preview.html 只按 prompt.md 写)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(按序号,24 / 24),结论:量化达标**;无 WARN
  - 原站数据裁剪:desktop.json 只留 #1、mobile.json 只留 #1–#6,`nav` → `{ "present": false }`;色板只留块内可见的颜色(背景 #151e1d、徽章 #0a0a0a @88%;文字 #e0dcd1 @75% / #e0dcd1 / #2981e0 / 序号 #f0ede6 @20%),去掉 Hero 的 #2981e0 底色和其他块的 #101214 / #15181b / #171a1e;本块没有按钮,`buttons`、`accentColors`(来自按钮底色)清空;h1(Hero 112px)、body(Hero 段落 24px)、small(页脚)、button 设 null;块内无圆角、无阴影,`radii`、`shadows` 清空;渐变只留全站扫描线;`pageHeight` 设为 642 + 2×90(上下 10vh)= 822(预览实际 900,是 `min-h-screen` 撑满视口)
  - 未比较项(手量):h1 / small / button / 主次按钮本块都没有;说明文字原站 12.8px / 400 / 行高 20.48px,预览 12.8px / 400 / 1.6,一致;条目标签 10.4px、序号 9.6px、徽章 12px 一致
  - 第 1 轮按原始 pageHeight 642 算是 96 分(只差页面总高一项),改为「块高 + 上下 10vh」的裁剪口径后 100 分,没有改结构
- 动效:原站滚动揭示 0 组 / 预览 0 组(预览的 scroll-probe 报出 1 条,是流程图 `queue` 循环动画,不是揭示);悬停原站无 / 预览无(只有语言开关有颜色过渡)
- 肉眼对照 1440×900:徽章、标题位置、通栏线、左 1/3 流程图 + 右 2/3 的 2×2 分格比例与原站一致;390×844:原站和预览都是标题 → 流程图 → 四格竖排,手机分块高度 202/366/142–184 对 200/365/152
- 宽屏 1920 / 2560:原站区块 1200 × 642,预览 1200 × 639,两边都是 1200px 封顶居中
- i18n-check(`--allow Vettrail,PRs,EN`):全部通过(1440 / 390 的 en / zh);中文首屏和四格看过,桌面标题一行;手机标题在逗号后断成两行;竖排「返工」修过一次(原来跟着英文旋转,字是躺着的),修后重跑 compare 和 i18n-check 仍为 100 / 全部通过
- 字体生效:Inter Tight 700、Instrument Sans 400、Chivo Mono 400 用 `document.fonts.check` 确认已加载;中文 Noto Sans SC 看截图生效
- 交互:语言开关来回切换(aria-pressed、`<html lang>`、localStorage)正常
- 图片:本块没有图片
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只删除了本次会话的 `site-capture/rig.ai/`(未使用 cleanup-temp.py)
