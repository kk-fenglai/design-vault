# Midrange · Grain Wordmark VU-Meter Hero

来源:https://www.cassettemusic.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Midrange · Grain Wordmark VU-Meter Hero` / `Midrange · 颗粒字标电平表首屏`,标签 `Dark, Yellow accent, Extended wordmark, Film grain, VU meter, Bilingual EN/ZH` / `暗色, 亮黄强调色, 超宽字标, 颗粒噪点, 电平表动画, 中英双语`,简介见 meta.json;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

近黑 `#19181a` 满屏(100vh),整页叠一层白色细颗粒。顶部是撑满 1402px 的黄色 `#f0e226` 超宽字标 MIDRANGE(带黑色颗粒),下面一行四个等宽小字城市名两端分布;中段左边是逆时针旋转(8s)的六臂齿轮 Logo + 2×3 黄色胶囊链接(悬停变 `#272727` 底黄字,200ms),右边一行白色 60px 标语;底部是 8 列 × 8 格的电平表,每 160ms 按正弦波刷新亮格数。原站导航和首屏是一体的(nav 为 null),胶囊链接按任务要求做在首屏里。EN / 中文 开关在城市行下方右侧(黄色描边小胶囊)。

区块对应:初筛 #0,采集后仍是 #0(`section`,roleGuess hero,900px 高)。

**与任务描述的出入(按采集结果做,写明):**
- 任务说均衡器是「两列各 5 根 + 左右各一根短条」。实际采集(三个时刻截图)是一个 **8 列 × 8 格的电平表动画**(Lottie,每列亮格数随时间变化,画面会出现中间高、两边高、右高等形态),所以按 8 列做,不是两列
- 任务说手机端「均衡器缩成一列、胶囊换行」。原站手机端是右侧 6 列小电平表 + 一个黄色 MENU 胶囊(胶囊链接收起)。本模板照原站:手机端 6 列(右 72% 宽,6px 格),胶囊收进 MENU,点开后胶囊换行排列
- 标语原站 60.48px(任务写约 54px);语言开关因为字标占满顶边,放在右上角城市行下方,而不是贴顶

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字标是图片(超宽黑体) | Archivo 900 + `wdth 125`(Google Fonts),JS 按容器宽度 `scaleX` 拉满;颗粒用 SVG feTurbulence 做 background-clip:text |
| 标语字体 Apercu Pro(商业) | DM Sans 400 |
| 等宽字 Apercu Mono Pro(商业) | JetBrains Mono 400 |
| 中文 | Noto Sans SC 400(粗体海报气质 → 表第三行;中文只出现在标语、城市、胶囊,字重跟英文 400) |
| Lottie 电平表 | 64 个 div 横条 + setInterval(160ms)正弦电平,透明度 80ms 过渡;减少动态效果时静止在 0,1,6,8,8,8,6,1 |
| 位图颗粒纹理 | 三层 SVG feTurbulence data-URI(背景白点、横条黑点、字标黑点) |
| 星形 Logo | 自绘六臂齿轮 SVG(三根圆角条 + 圆心 + 中心孔) |
| 文案 / 城市 / 链接名 | 全部重写:虚构声音品牌工作室 Midrange |

## 素材来源

无图片、视频;Logo、字标、横条、颗粒全部是 CSS / SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块不用图标,提示词写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-mono` / `--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(grain、wordmark、spin-left、meter-bar)
- [x] 每个素材位置都有完整地址或明确的占位说明(无外部素材,写明)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(Logo 8s linear;电平表 160ms 间隔 + 公式 + 80ms 过渡;悬停 200ms)
- [x] 所有图标都写了 lucide 组件名和尺寸(无图标)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(27 / 27),结论:量化达标**,无 WARN
- 原站数据按功能区模式裁剪(desktop-hero / mobile-hero):`sections` 只留 #0;`nav` 本来就是 `{present:false}`;页面总高改为该块高度 900 / 844;页面背景取该块底色 `#19181a`(原站 body 是 `#ffffff`,但每个区块都自带底色,首屏里看不见白色);背景色只留首屏里出现的 `#19181a`、`#f0e226`,文字色只留 `#f5f4f0`、`#000000`(粉、橙、蓝、绿、`#f5f4f0` 底色来自下面的区块);h2 / body / small 设 null(首屏没有);按钮只留首屏胶囊(原站 secondary 黄描边按钮在页脚),手机端 primary 换成首屏的 MENU 胶囊
- 中途第一轮 93 分:胶囊圆角写成 9999px,原站是 `100vh`(=900px,脚本不认作胶囊);改成 `rounded-[100vh]` 同原站后 100
- 未比较项手量:城市名 / 胶囊字号两边都是 12.5px / 400;胶囊高 32、左右内边距 13px;字标两边都撑满 1402px、字面高约 125px;电平横条 156×26、列距 22、行距 11 两边一致
- 宽屏 1920 / 2560:原站标语 80.64 / 107.52px(4.2vw),预览改成 `md:text-[4.2vw]` 后一致;横条随宽度放大(1.806vw),胶囊、城市、Logo 固定像素,和原站一致;1920 下标语顶边原站约 410px、预览 403px
- 动效:原站 scroll-probe 的「揭示」是电平表隐藏格(opacity 0),不是滚动入场,预览同样没有滚动揭示;Logo 旋转、电平表循环有;胶囊悬停实测 `rgb(39,39,39)` 底 + `rgb(240,226,38)` 字
- 交互:MENU 开 / 关实测(aria-expanded true/false,面板 display none 复原);语言开关开 / 关实测,`<html lang>` 跟着变
- i18n-check(编译后):1440 / 390 × en / zh 全部通过(--allow "MIDRANGE,Midrange,EN");中文首屏、手机端菜单展开截图无难看断行,手机无横向滚动(scrollWidth 390)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com
- 封面:make-cover.mjs 截到电平表过渡中途(半透明格),改用 Playwright `reducedMotion: reduce` 截 1440×900(2 倍)→ 1200×750 webp,电平表停在初始形态
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:本站的 site-capture 临时目录已整个删除(按任务要求不用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后同意发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `6c4143a1797f`;上传前按品牌名查重,没有重复。线上地址 https://design-vault-chi.vercel.app/t/6c4143a1797f
