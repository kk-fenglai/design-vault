# Ferrite · Isometric Wireframe Platform Features

来源:https://modal.com/ 第 6 块「Platform」功能介绍(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,site-scout brief 指定的块)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **功能介绍**,标题 `Ferrite · Isometric Wireframe Platform Features` / `Ferrite · 等轴线框图平台功能区`,标签和简介中英两版照 `meta.json`;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 区块对应

- 初筛序号 #6 = 本次采集的 desktop #6(top 3993,高 1163,24 列),序号没变;手机端 extract.js 把这一块拆成 #6(标题区)+ #7/#8/#9(三栏),compare 时手机 JSON 保留这 4 块
- 相邻的 #7(#10120f 底的「Capacity」块)样式相近,没有做

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 ABC Diatype(商业字体,标题 500) | Inter 400 / 500(Google Fonts);标题按 brief 用 400 |
| 序号 DM Mono | DM Mono(同名,Google Fonts) |
| 中文 | Noto Sans SC 400 / 500(中性无衬线、科技气质 → 表里「SaaS、科技」一行) |
| 三张线框插图 | 自绘的 SVG:① 圆环 + 8 条放射点线 + 中心方框,蓝色菱形节点;② 三层等轴叠板(底层为虚线),橙红圆点节点;③ 大六边形套小立方体,紫色方块节点 |
| 眉题图标 | 自绘六边形镂空小图标 |
| 文案 | 全部重写(虚构云计算平台 Ferrite) |
| 手机端分隔线 | 原站手机端仍是左侧竖线;按 brief 改成每栏顶部横线 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 三张线框图、眉题图标 | 自绘 SVG | 原创 |

无照片、无视频。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(lang-switch、dash-flow、breathe)
- [x] 每个素材位置都有明确说明(全部自绘 SVG,给出完整路径数据)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(2s linear / 2.8s ease-in-out / 节点延迟逐个列出;入场、滚动揭示写明 none)
- [x] 所有图标都写清楚:不用 lucide 图标,眉题图标给出完整 SVG
- [x] logo:功能区没有 logo,品牌名只出现在文案里
- [x] 全文没有形容词式描述、没有相对引用、没有二选一
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(按序号,31 / 31),结论:量化达标**,未用 `--map`
  - 原站数据裁剪(desktop-features / mobile-features):sections 只留这一块(手机端 #6–#9);`nav` → `{ "present": false }`;`type` 的 h1 / h4 / small 设 null(来自 Hero 等别的块);色板只留块内看得见的颜色(背景 #e3e5e1 按钮、#131412 块底;文字 #a8aba6 / #e3e5e1 / #10120f / #7fee64;强调色 #e3e5e1),去掉 #040804(Hero 底)、#10120f 底(下一块)、#daded7(评价卡)等;`radii` 只留块内的 48px,`shadows` / `gradients` 清空(块内没有);`buttons` 原 primary 是导航里的 32px 按钮、secondary 是 5% 白底按钮,都不在这块,换成这块「Learn more」实测值(36px 高、48px 圆角、#e3e5e1 底、#10120f 字、16px / 500),`interactions.targets` 只留 primary;`pageHeight` 改为块高 + 上下 10vh(桌面 1163 + 180,手机 2043 + 169)
  - 修改轮次:第 1 轮 94 分(按钮和最常用圆角 9999px ≠ 48px,原站是 48px 圆角,不算正圆)→ 改成 `rounded-[48px]` 后 100 分;编译后复测 100 分
  - 页面背景:原站 body 是 #181818,但这一块所在 section 的底色是 #131412(截图里看到的就是它),预览页面背景用 #131412,色差 9,PASS
  - 未比较项(手量):h1 / small 本块没有;最显眼的标题 h2 原站 38px / 500 / 44px,预览 38px / 400 / 44px(字重按 brief 用 400);按钮 36px 高、16px 字;眉题原站 13px / 500 绿色,预览一致;序号 DM Mono 14px
- 肉眼对照 1440×900:标题区左对齐、9/24 栏宽三行标题、按钮位置、三栏 424px 宽和竖线从栏顶到栏底、插图约 240px 居中、标题与说明位置都和原站一致;390×844:标题 31px 四行、三栏竖排(块高 212/498/522/498 vs 原站 248/505/505/481)
- 宽屏 1920 / 2560:原站和预览的栏宽都是 459px、标题宽 519px,块高 1130 vs 1119(内容封顶 1418px,与原站 1546px 容器减 2×64 内边距一致)
- i18n-check(`--allow "Ferrite,GPU"`):全部通过(1440 / 390 的 en / zh);中文标题两行、栏标题一行,无难看断行
- 字体生效:Inter 400 / 500、DM Mono 400、Noto Sans SC 都已加载(document.fonts 状态 loaded)
- 交互:「Learn more」悬停底色 #e3e5e1 → #ffffff(实测);语言开关来回切换(aria-pressed、`<html lang>`、localStorage)正常;虚线流动和节点呼吸截图确认,`prefers-reduced-motion` 下停止
- 动效:原站这一块没有滚动揭示(scroll-probe 的两组 reveal 在 1627 和 6794,不在本块),预览也没有;原站插图静止,预览按 brief 加了虚线流动 / 节点呼吸
- 图片:无照片
- preview.html 外部请求:仅 fonts.googleapis.com、fonts.gstatic.com
- 封面:make-cover.mjs 的 1440×900 首屏把三栏插图截掉一半,改用 Playwright 在 1600×1000 视口截整块(语言开关到三栏底部),缩成 1200×750 webp
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只删除了本次的 site-capture 临时目录(未使用 cleanup-temp.py)
