# Farlight · Navy Serif Freedom-Date Planner Landing Page

来源:https://findyourbeacon.app/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP,用 playwright-core 直跑探针脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,单文件,无外部图片)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **金融科技**,标题 `Farlight · Navy Serif Freedom-Date Planner Landing Page` / `Farlight · 海军蓝衬线风财务自由日期规划落地页`,标签 `Navy, Serif italic accents, Grid background, Live calculator, SVG chart, Bilingual EN/ZH` / `海军蓝, 衬线斜体强调, 网格背景, 实时计算器, SVG 折线图, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

固定顶栏(85px,`rgba(13,27,46,.92)` + 12px 模糊;logo、居中三个链接、Sign in + EN / 中文 + 白色 4px 圆角按钮;< 768px 收成菜单按钮,语言开关保留)→ 首屏:海军蓝 + 80px 细网格 + 右上角极淡光晕,eyebrow、96px Playfair 标题(后半句灰色斜体)、正文、52px 白按钮、两行小字、三栏数据行(2 min / 2 paths / 0 figures),右侧是仿制产品界面:慢转星环 + 三张玻璃卡(自由日期主卡带增长曲线和 16% 进度条、浮动的两条路线对比卡、提取率柱状卡;2026-11-13 用户要求首屏元素多一些后加),加载时 fadeUp → 方法区(米白底):「Three numbers. / One honest plan.」+ 三张 145° 渐变卡,卡内是描边小面板(投资 / 储蓄小格、增长曲线 SVG、SEP 2042)→ 计算器(米白底):左 424px 五个滑块(实时重算),右侧三格数字条(中间格深蓝)、目标进度条、SVG 走势图(目标虚线、绿色终点和「FREEDOM · SEP 2042」徽章)、深蓝整宽按钮 → 功能区(#12172f 深底):64px 标题 + 薰衣草色斜体,2×2 渐变卡 + 带阴影的浅色界面面板(假设方案、净资产曲线、提取跑道、收入构成条)、整宽 CTA 横条、免责小字 → FAQ(米白底,左标题右五个原生 details)→ 收尾 CTA(海军蓝 + 同心环,80px 居中标题)→ 页脚。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Playfair Display / Inter | 同名(Google Fonts);原站等宽小字(ui-monospace)用 JetBrains Mono |
| 中文 | 标题 Noto Serif SC 400(编辑感衬线行),正文 Noto Sans SC 300/400/600;英文 400 不需加粗;中文标题行高 1.3、`text-wrap: balance` 防孤字;斜体在中文下改正体 |
| 产品截图(输入面板、折线图、进度条卡) | 全部用 HTML/CSS 仿制界面重画:曲线是内联 SVG path,进度条是 div;数字和曲线全部虚构(310k / 72k / 44k / 6.0% / 3.75% → $1,920,000、SEP 2042、15y 10m) |
| 原站计算器 | 自己写的复利逐月推算(目标 = 年开销 ÷ 提取率,从 2026 年 11 月起算),滑块实时重算;没有复制原站脚本 |
| logo(同心圆) | 自画圆环 + 四角星 SVG,字标 FARLIGHT |
| 收尾区背景 | 自写 repeating-radial-gradient 同心环 + 遮罩(原站为深色同心光晕) |
| 文案 | 全部重写:虚构品牌 Farlight;FAQ、功能卡、免责声明均为自写,不做任何收益承诺 |
| 功能卡第 4 张底色 | 原站为墨绿渐变,这里取最接近的 #1e4a45 → #17303a |
| 顶栏右侧 | 加 EN / 中文 切换(12px 600,白底为选中,双语规则要求);手机端隐藏顶栏 CTA,开关和菜单按钮保留 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 所有界面图、曲线、进度条 | 内联 HTML / CSS / SVG | 自写 |
| logo、图标 | 内联 SVG / lucide(Menu、X、Linkedin) | 自绘 / ISC |

没有任何照片、视频或外部图片(按任务要求)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-serif` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(hero-grid、hero-glow、cta-rings、fi-range、fadeUp)
- [x] 每个素材位置都有明确的占位说明(无外部素材,界面全部 HTML/SVG,SVG path 逐字给出)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(fadeUp 20px,0.8/0.9s,延迟 0/0.1/0.2/0.3/0.4s;悬停 opacity 0.85 / 200ms;FAQ 三角 200ms 旋转;滚动揭示 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0;段落 14 个)
- [x] 不看任何截图,仅凭文字就能还原页面(计算器给出了公式、坐标系、格式和中文格式)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html)**:**100 / 100(75 / 75),计分方式:按序号**,结论「量化达标」;未用 `--map`
  - 各轮:93(small 字号、button 字号、#6 角色 / 动效、手机 #4 列数 5 条 WARN)→ 100 → 编译后 100 → 中文断行修正、按钮字重修正后重新编译重打分仍 100
  - 改过的:收尾区同心环从子 div 改为 section 自身的 `::before`(原来被当成区块);迷你界面 8px 小字加 `ui-caption` 类;语言按钮 12px;方法卡 3 的日期和倒计时改成两列;大按钮字重 500 → 600
- 未比较项:secondary 按钮(原站没有次按钮,本模板也没有)。手量:首屏 h1 原站 top 267 / 宽 900 / 高 196,本模板 265 / 900 / 196;首屏大按钮原站 179×52、16px 600、4px 圆角,本模板 167×52、16px 600、4px(文案长度不同)
- 宽屏:1920 下两边首屏都是 1080 高、h1 96px、页面高原站 6038 / 本模板 6200;2560 下首屏 1080、h1 96px、本模板页面高 6410;截图对照首屏版式一致(标题左对齐不随宽度放大)
- 动效:原站滚动揭示 0 组 / 预览 0 组;原站和预览都只有首屏 fadeUp;顶栏两边都是 fixed + 模糊;悬停实测主按钮 opacity 0.85
- 交互实测:滑块(年储蓄 44k → 80k,日期 SEP 2042 → JUN 2038,再拖回);FAQ 展开;手机菜单开 `aria-expanded=true`、再点关闭;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`,计算器显示「2042 年 9 月」「15 年 10 个月」,切回英文恢复;无控制台错误
- i18n-check:1440 / 390 × en / zh **全部通过**(放行:Farlight、FARLIGHT、LinkedIn)。中文首屏、计算器、功能区、FAQ、收尾区和页脚截图看过;原先「试走你正在权衡的 / 路。」「给自己一 / 个日期。」孤字断行已用 balance 换行和改写文案修好
- 手机 390:首屏、方法卡、计算器、功能卡、FAQ 与原站并排看过,单列堆叠一致,按钮文字不折行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;没有请求原站域名
- 禁用词计数 0;原站域名只出现在本文件来源行
- App.tsx:用 react / motion / lucide 的类型 shim 跑 `tsc --strict --noEmit`,0 错误
- 封面:make-cover.mjs 截首屏 1440×900 → 1200×750 webp(顶栏 + 大标题 + 按钮);首屏只有文字和网格,没有照片(忠于原站)
- 临时文件:按任务要求只删除 scratchpad 下本站的 `site-capture/` 子目录(原站截图、探针 JSON、预览截图、临时脚本),未使用 cleanup-temp.py

## 上传记录

- 2026-11-13:首屏加元素后用户验收通过,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `a71c6e6b437c`
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致;线上共 90 个条目
