# Office of Fine Signals · Staggered Work Wall Studio Site

来源:https://bureau-va.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / i18n-extract / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:量化达标(最终得分 100 / 100,按序号,编译后版本),第 7 节人工检查已做完。** 没有用 `--map`,原站不是钉屏站(sticky 为空)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Office of Fine Signals · Staggered Work Wall Studio Site` / `Office of Fine Signals · 错落作品墙设计工作室官网`,标签 `Pale yellow header, Staggered square grid, CSS mock-ups, Neon highlight labels, Hiring ticker, Bilingual EN/ZH` / `浅黄标题区, 错落方格网格, CSS 仿制界面, 荧光高亮标签, 招聘走马灯, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

页面底色 #dbdbdb,整页 1px 内边距,所有块之间 1px 缝:

浅黄标题区 #f9ffc6(4px 圆角;两行 138.5px / 560 工作室名「Office of / Fine Signals」+ 两栏 27px 简介,简介盒 max-w 1080px)→ 右上角固定控件(白色 EN / 中文 胶囊 + 48px 白色圆形菜单按钮;点开后按钮变黑显示 ×,左侧出现 Home / Work / Jobs / About Us 四个白色胶囊,Esc、再点一次或点链接关闭)→ 作品墙:1280px 以上 7 列正方形单元网格(行高 = (100vw − 8px) / 7),17 个 #f2f2f2 格子按原站同样的跨度和位置排布(2×3、4×3、4×4、3×2、3×4……),空单元露出灰底形成阶梯;格内是 CSS 仿制的网站 / 手机界面 / 地产致意卡 / 艺术基金会页面 / 音乐厅座位图、Picsum 照片(含卵石沙滩)、黑底字母标志、台灯线稿、紫底橙色花形;三个标签格是荧光绿 #dbfe71 高亮小字 + 黑色 48px 胶囊按钮 → 满宽薄荷绿 #28ffc0 走马灯(100px「Motion designers wanted」+ 黑胶囊「Apply here」,100s 线性循环)→ 页脚两块:客户名单行(18px h2 + 名单)、联系 / 地址 / 96px 字标「FineSignals」+ 订阅输入框 / 链接两列 / 版权行。

动效:照片进入视口时 0.3s 淡入(原站同参数);标签的荧光绿高亮进入视口时从左扫入(background-size 0 → 100%,0.3s ease-out,原站同参数);走马灯 100s 线性;格 1 的字形 ±8° 摆动、格 17 的花形 24s 自转(代替原站循环视频)。悬停:没有(原站按钮、格子、图片悬停前后样式相同,已实测)。

手机 390:一列,每格满宽、高度随内容;标题 48px,控件固定在右上角、标题区留 92px 顶距;走马灯 56px;页脚堆叠。768–1279px:5 列方格 + dense 自动排布。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Saans / Saans Medium(Displaay 商业字体),h1 570、正文 380 | Inter 400 / 560(映射表「中性无衬线」行;Saans 是中性几何无衬线)。先试过 Work Sans,字面太宽、560 显得过粗,改用 Inter;h1 加 −0.01em 字距让两行宽度接近原站(1440 时 840px vs 原站 850px) |
| 中文 | 英文是中性无衬线、作品集版面 → 气质表「中性无衬线」行:标题和正文都用 Noto Sans SC 400 / 500;走马灯中文行高 1.3 |
| 原站工作室名 | 虚构 **Office of Fine Signals**(字标 FineSignals),与库里的 Keel、Lanternloop、Cook Forward、Vistareel、Fieldnote、Tagfall、Fernglass、Sotto Records、Noon Ritual、Galeward、Grillfolk、Perigee、Helm North、Orsa 都不重复;品牌名中文界面保持英文 |
| 5 个循环视频(logo 动画、眼睛特写、手机界面录屏等) | 不用视频:眼睛特写 → Picsum 猫鼻特写照片;logo 动画 → 自绘半圆 + 横条 + 圆点字形(CSS 摆动);手机录屏 → CSS 仿制手机界面;品牌心形动画 → 紫底橙色花形 SVG(CSS 自转) |
| 网站截图卡、手机界面卡 | 全部用 CSS 仿制:浏览器框 / 卡片 + 色块 + 文字 + 小图标,文字用 `cqw` 单位随卡片缩放 |
| 白色鸽子雕塑照片 | Picsum 796 卵石沙滩照片(用户觉得原来的 SVG 叠石太丑,2026-11-04 换成真实照片) |
| 地产致意卡、艺术基金会页、座位图、电商字母标志、家具线稿 | 自写 CSS / SVG:木门照片 + 衬线名 + 文字条;三个同心圆的画作;19 × 24 座位网格(公式生成);白色抽象 F 字母;台灯线稿 |
| 骑行运动照片(三连图) | Picsum 182 风车公路照片(单张铺满,不再平铺三次)+ 橙色「OKTO」小标 |
| 客户名、文案、地址、电话 | 全部虚构重写(Halden Knit Co.、Ostra Kiln、Bristol 地址、+44 20 7946 示例号段) |
| 宽屏(≥1800px 原站切到 9 列) | 本模板 1280px 以上一直是 7 列(9 列需要另一套格子坐标,没做);h1 和简介字号在 1800px 以上同原站放大到 200px / 35px |
| 768–1279px 原站 5 列(固定坐标) | 5 列 + `grid-auto-flow: dense` 按跨度自动排,排布和原站不完全一样 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 格 2 宽幅照片 | `https://picsum.photos/id/40/1642/936` | Ryan Mcguire — https://unsplash.com/photos/N-1XGL54pQg |
| 格 5 网站仿制界面里的照片 | `https://picsum.photos/id/192/808/600` | Adam Przewoski — https://unsplash.com/photos/umchkHwkdyM |
| 格 6 手机界面里的照片 | `https://picsum.photos/id/64/440/400` | Alexander Shustov — https://unsplash.com/photos/AHBiSKaENwc |
| 格 7 致意卡照片 | `https://picsum.photos/id/78/520/440` | Paul Evans — https://unsplash.com/photos/CtkDsu4w-Rs |
| 格 9 骑行公路 | `https://picsum.photos/id/182/1518/644` | Andrea Boldizsar — https://unsplash.com/photos/BwgKUh9tN84 |
| 格 3 卵石 | `https://picsum.photos/id/796/720/720` | Colton Brown — https://unsplash.com/photos/aQoOdWdYpis |
| 格 15 手机界面里的照片 | `https://picsum.photos/id/312/440/460` | Sonja Langford — https://unsplash.com/photos/RQHzRELE2Ss |
| 字形、雕塑、字母标志、台灯、花形、同心圆画、座位图 | 内联 SVG / CSS(自绘) | — |
| 图标 | lucide `Search`、`Menu`、`ChevronRight`、`X` | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。先把约 990 张 Picsum 缩略图拼成对照表挑候选,再逐张按 600px 宽看过:上表 6 张没有品牌标志和可读文字(78 右边缘有一块看不清字的小牌子,192 是逆光剪影)。看过后弃用的:30(马克杯上有「CUBA」等可读文字);42、225 没用上。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.wall`、`.media`、`.mock`、`.mark`、`.fade`、`.ticker`、`.sway`、`.spin-slow`、`.lang-btn`、`.skip`)
- [x] 每个素材位置都有完整地址("must be exactly this URL");所有 SVG 给出完整代码,座位图给出生成公式
- [x] 每个区块都有容器类名、布局类名、内容原文(17 个格子逐个写了位置、尺寸、文案)
- [x] 所有动画都有具体参数(淡入 0.3s ease、高亮 0.3s ease-out、走马灯 100s linear、摆动 4s、自转 24s;每段写明悬停 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码 / 文字字标(字标是 Inter 560 文字「FineSignals」,与原站文字字标一致)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段落 12 个)
- [x] App.tsx 按 prompt.md 写;preview.html 先调试、prompt.md 按最终预览逐项写全后,App.tsx 只依据 prompt.md 完成;三处中文字典逐条一致(67 条)

## 验收记录

- **2026-11-04 换图后复核,已发布到线上 https://design-vault-chi.vercel.app/t/cbd2f0089c35**:格 3 换成 Picsum 796、格 9 换成单张 Picsum 182 之后重新采集原站和 preview.html,compare.js **按序号 100 / 100(49 / 49),量化达标**,没用 `--map`;i18n-check 放行品牌 / 客户名后只剩客户名单两行(都是名字);两张新图按 700–1000px 看过,无品牌标志和可读文字;封面只含首屏,未受影响;简介里「上釉雕塑」已删

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(49 / 49 项通过),结论:量化达标**。没用 `--map` / `--pinned`
  - 各轮:92(第一次:header 带了 `relative` → 定位不一致;黑按钮 `rounded-full` 被判成胶囊而原站是 24px;手机端固定控件和网站仿制界面顶栏被当成两列)→ 100(header 改 static、按钮改 `rounded-[24px]`、控件改成行内元素、顶栏去掉 flex)→ 100(编译后)→ 100(改中文简介断行后重打)
  - 通过项摘要:色板(页面 #dbdbdb、背景 #dbdbdb / #f2f2f2 / #f9ffc6、文字 #33353a / #333333 / #ffffff、强调 #000000 / #ffffff)、h1 138.5px / 560(原站 570)、h2 18px、正文 27px、按钮 16px、容器 1080px、页高 6698 vs 6657、导航 478 vs 461 / static / 0 链接 / 无模糊、4 个区块的角色 / 列数 / 高度 / 动效(标题区 478 vs 461、宽幅格 410 vs 410、走马灯 153 vs 153、页脚 719 vs 694)、主按钮 48px / 24px / 黑、次按钮(跳转链接)32px / 0 / 白、最常用圆角 4px、无阴影、有渐变(高亮)、手机菜单按钮折叠、手机 h1 48px vs 54.2px
  - 滚动揭示:原站 6 组(全是图片 opacity 0.3s),预览 5 组(同参数);走马灯两边都有;两边都没有吸顶
- 未比较项(原站没有 h3 / small):手量——作品说明两边都是 16px / 24px;标签 18px;走马灯原站 100px,本模板 100px(手机 56px);页脚字标原站是文字字标(字号未量,估计约 90px),本模板 96px
- 交互实测(编译后):菜单按钮打开 → `aria-expanded=true`、导航显示(465px 宽四个胶囊)、按钮变黑;Esc 关闭;再开后点「Work」关闭;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题和正文变中文、刷新后仍中文、切回 EN 还原
- i18n-check:1440 / 390 × en / zh **全部通过**(放行品牌名、客户名、Ines Marlow、邮箱、邮编、Ropewalk Yard、Instagram、LinkedIn、EN、L)。提示「可能溢出」的只有两个跳转链接,它们本来就停在屏幕左外侧、获得焦点才滑入(原站同样做法)。中文首屏、页脚、手机首屏截图都看过;简介原来「设 / 计」「独 / 立」被拆开,改写成「Office of Fine Signals 是独立的设计与技术工作室。」后断在「与」之后
- 字体实测:document.fonts 里 Inter 400 / 560、Noto Sans SC 400 / 500 都是 loaded
- 手机 390:首屏、作品墙中段、页脚和原站手机截图并排看过,结构一致(浅黄标题区 + 一列满宽格子 + 薄荷走马灯 + 页脚);无横向溢出(scrollWidth 390);按钮文字不折行
- 宽屏:原站 1920 → h1 200px、标题区 650、格子 425 宽(9 列)、页高 6720;2560 → 200px、650、568、8397。本模板 1920 → 200px、583、547(7 列)、8561;2560 → 200px、583、730、10913。宽屏格子更大、页面更高,原因是没做 9 列布局(见替代说明),截图看过,没有错位或溢出
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(浅黄标题区 + EN / 中文 + 菜单按钮 + 第一行作品格:字形方块和猫鼻特写)
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON,19 个文件约 1.3MB)、预览检查截图目录(28 个文件约 2.7MB)和 Picsum 挑图缩略图(约 24MB);输出目录里没有任何原站截图
