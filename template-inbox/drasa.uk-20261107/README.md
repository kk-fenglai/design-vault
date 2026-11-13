# Tondo · Magenta Geometric-Wordmark Studio & Collective Site

来源:https://drasa.uk/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover、compile-preview 用改了启动参数(本机 Chromium + --no-sandbox)的临时副本跑)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Tondo · Magenta Geometric-Wordmark Studio & Collective Site` / `Tondo · 品红几何字标设计工作室与创意集体官网`,标签 `Full-bleed magenta hero, Geometric wordmark, Curtain scroll, Floating pill nav, Colour-block cards, Bilingual EN/ZH` / `满版品红首屏, 几何拼字标, 幕布式滚动, 底部浮动胶囊导航, 色块卡片, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

满版品红首屏(sticky 钉住,高 min(100vw−50px,100vh)+24px:自绘 TONDO 几何字标 + 「STUDIO + FIELDWORK」标语,下面是一张满宽圆角工作室实拍图)→ 米白内容层带 24px 圆角上缘和向上的阴影,像幕布一样盖上来 → 理念(108px 两行大字,第二行灰 + 右侧段落和文字链接)→ 创始人(0.8 比例人像卡 + 胶囊标签 + 两行名字 + 段落)→ 淡蓝紫收藏区(三行标题,最后一词品红;4/4/4/3 四行成员卡,彩色几何字母图标,悬停换成员色、图标反色、右下圆钮弹出)→ 两张白底实验室卡 → 近期作品(两栏错落 5 张色块作品卡,悬停反色 + 圆钮)→ 深色引言轮播(5 张 730px 卡,前后圆钮,scrollLeft 平滑滚动)→ 打字机行动区(6 句循环,底色跟着句子在 6 种颜色间 1.2s 过渡)→ 固定在底层的深色页脚(白色字标 + 简介 + 三列链接 + 等宽版权行),内容滚完后露出。导航是屏幕底部居中的白色浮动胶囊(当前项深色滑块 + EN / 中文),右下角回顶按钮在页脚露出时出现。

手机 390:首屏 364px;胶囊只剩「Menu」+ EN / 中文,Menu 打开全屏深色菜单(从上方落下);网格全部单栏,成员卡两列;回顶按钮隐藏。宽于 1440 时内容 1440 居中,标题封顶 112px、区块上下留白封顶 180px(和原站一样不随屏宽无限变高)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Geist / Geist Mono | 同名(原站字体本身就在 Google Fonts) |
| 中文 | 中性无衬线 grotesk 版面 → 气质表第 2 行:标题和正文都用 Noto Sans SC(400 / 500 / 600);首屏字标是图形,不需要展示字。中文 `.display` 行高 1.3、字距 0,`tracking-*` 归零 |
| 首屏 / 页脚的几何字标(原站品牌名) | 自绘 TONDO 字标 SVG:带四分之一圆的 T、方孔圆盘 O、斜带 N、半圆 D、圆孔方块 O(右上阶梯缺口)+ 小圆环标记;只用基本几何,不描对方字形 |
| 成员照片 + 彩色字母图标 | 15 张 Unsplash 圆形头像:默认黑白照正片叠底到成员色(双色调),悬停淡入彩色原图;卡片底色照旧换成成员色(2026-11-13 用户要求换掉字母图标) |
| 作品缩略图 | 5 个色块 + 自绘几何(三角切方块、台阶加圆球、直角括号、柱状加圆点、横条加半圆),悬停反色 |
| 创始人照片 | Unsplash 明亮工作室人像(2026-11-13 换图) |
| 右侧固定的第三方奖项徽章 | 删除(第三方品牌) |
| 文案、人名、项目名、客户名 | 全部虚构重写(Tondo、Margit Olander、15 位成员、Saltmarsh Gallery 等),中文另写 |
| 首屏字标入场 hero-mark-in 0.9s cubic-bezier(.22,1,.36,1) | 同时长同缓动;关键帧读不到,写成 opacity 0→1 + 上移 40px(位移为估计) |
| CTA 按钮悬停(原站只读到 background + transform 过渡) | bg #1b1700 → #121212 + 上移 2px(位移为估计) |
| 页脚链接悬停(原站只读到 color 0.15s) | 变为白 55%(颜色为估计) |
| interaction-probe 报的「视差」 | 其实是卡片悬停圆钮的弹出位移(card-cta translateY 72→0),不是鼠标视差,按悬停做了 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏工作室图 | `https://images.unsplash.com/photo-1753164597532-43e1e15950bb` | https://unsplash.com/photos/VLNBBV6lG3g(Unsplash License) |
| 创始人人像 | `https://images.unsplash.com/photo-1748015879337-ef95556c3749` | Polina Kuzovkova — https://unsplash.com/photos/bu_boI0bycw(Unsplash License) |
| 作品 1 Saltmarsh Gallery | `https://images.unsplash.com/photo-1782879306468-8f41f4675205` | Declan Sun — https://unsplash.com/photos/CSQzl0eB5Tw(Unsplash License) |
| 作品 2 Northbound Ferries | `https://images.unsplash.com/photo-1750882901109-98d2db0404f6` | Dmitry Romanoff — https://unsplash.com/photos/eYgJmysbbrU(Unsplash License) |
| 作品 3 Lowtide FM | `https://images.unsplash.com/photo-1627667050025-be23c83837e9` | Jacob Hodgson — https://unsplash.com/photos/XiZBXyRVesE(Unsplash License) |
| 作品 4 Paperweight Press | `https://images.unsplash.com/photo-1670836037273-1da88ca47acd` | https://unsplash.com/photos/HuMCLXl-qeg(Unsplash License) |
| 作品 5 Atlas Night School | `https://images.unsplash.com/photo-1757085242652-f8cd4d3de889` | Anya Richter — https://unsplash.com/photos/H-O7gUaKMow(Unsplash License) |
| 成员头像 ×15 | 见下方「成员头像」表 | Unsplash License |
| 字标、引号 | 内联 SVG / SVG data URI(自绘,只有几何图形) | — |
| 图标 | lucide(ArrowUpRight、ArrowUp、ChevronLeft、ChevronRight、X) | ISC |

2026-11-13 用户要求换掉首屏素材和下面的图片:原来的 Picsum 人像(picsum.photos 当时 522/503 打不开)和 5 张几何色块作品图换成上面 7 张 Unsplash 实拍,直接用 images.unsplash.com 地址;作品图悬停改为照片放大 1.04 + 卡片色正片叠底 55%。同日又把 15 个成员字母图标换成 Unsplash 圆形头像(8 女 7 男,大致对应名字)。全部图片都按 500px / 400px 宽看过:无可读文字、无品牌标志。

### 成员头像

| 成员 | Unsplash 页面 |
|---|---|
| Maren | https://unsplash.com/photos/kIdjY_IxDzM |
| Idris | https://unsplash.com/photos/SNvrVyUYyK0 |
| Oona | https://unsplash.com/photos/vb0XtMgY3Rs |
| Teo | https://unsplash.com/photos/4N9KfayUiIc |
| Saskia | https://unsplash.com/photos/nkRvJgdnc5c |
| Ravi | https://unsplash.com/photos/eucPfcmTQig |
| Lumi | https://unsplash.com/photos/u3WmDyKGsrY |
| Benedikt | https://unsplash.com/photos/DvxlgRgX_Fo |
| Kaia | https://unsplash.com/photos/uIJtDZIbSwI |
| Nils | https://unsplash.com/photos/N8lRH2uxih4 |
| Priya | https://unsplash.com/photos/HVbaH3p9B8k |
| Joaquin | https://unsplash.com/photos/Pc0ToyoR5Xo |
| Hedda | https://unsplash.com/photos/XS82bJZ0eRs |
| Femi | https://unsplash.com/photos/2EGNqazbAMk |
| Wren | https://unsplash.com/photos/xHIzZcPj_QQ |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(字标入场、光标闪烁、圆钮弹出、滚动揭示、菜单落下、跳转链接、语言按钮、隐藏滚动条、减少动态)
- [x] 每个素材位置都有完整地址(人像 "must be exactly this URL"),自绘图给出完整 SVG / 模板 + 每项参数表
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 0.9s / 延迟 0.12s、打字 70ms / 停 1.6s / 删 35ms、底色 1.2s、圆钮 0.46s cubic-bezier(.34,1.56,.64,1) + 0.26s、揭示 0.4s scale .92 y12、滑块 0.4s;每个区块写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(第 4 段)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 按 prompt.md 写;中文字典 83 条,prompt / App / preview 三处一致)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(103 / 103 项通过),结论:量化达标**,无 WARN,没用 `--map` / `--pinned`(原站只有首屏一个整屏 sticky,不是钉屏站)
  - 各轮:98(#0 角色:sr-only h1 放在首屏块里被判成 hero;#8 列数:最后一行只有 3 个子元素)→ 100(h1 移到 main 开头,最后一行加 aria-hidden 占位)→ 100(编译后)→ 100(加宽屏封顶后重新生成、编译、重打)
  - 对比项:色板(页面背景 #0e0e0c、背景 #f8f7f3 / #ccd7ff / #0e0e0c、文字 #121212 / #5a5a58 / #1b1700@55%、强调 #f8f7f3 / #121212)、字号阶梯(h1 16 / h2 108 / h3 34.56 / body 18 / small 12 mono / button 16)、容器 726.84px(h2 的 6.73em 上限)、页面总高 10662 vs 10758、14 个区块的角色 / 列数 / 高度 / 卡片数 / 动效、主次按钮(45px 跳转链接 #121212、49px CTA #1b1700 带悬停)、最常用圆角 100px、有阴影、无渐变、手机列数和导航
- 未比较项:导航(原站和预览的导航都在屏幕底部 fixed,extract 读不到,两边都是 present:false)。手量:原站胶囊 478×49、白底、链接 14px/500、深色当前项;本模板同高 49、同字号,宽 ~566(多了 EN / 中文)。最大的视觉元素首屏字标:原站 1420×312(含标语),本模板字标 1420×250 + 62px 标语,总高约 315
- 滚动揭示:原站 1 组(CTA 按钮 opacity 0、scale .92、y12、0.4s cubic-bezier(.22,1,.36,1)),预览同参数(scroll-probe 另记到一组是隐藏的圆钮初始位移)
- 交互实测:语言开关 → `html[lang=zh-CN]`、标题变中文、`localStorage.lang=zh`、刷新后仍是中文、切回 EN 还原;成员卡悬停底色 → #f0daff、圆钮 opacity 1;作品卡悬停反色 + 圆钮;胶囊导航点击后滑块移动(translateX 137px / 宽 95px);引言下一条 → scrollLeft 816、上一条按钮变可用;手机 Menu 打开全屏菜单、关闭后 display none
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Tondo、Tondo Studio、人名、虚构项目名、Instagram、Are.na、EN);只剩 sr-only h1 的「可能溢出」提示,那是视觉隐藏标题本来就 clip 掉,不是真溢出。中文首屏、收藏区、实验室卡、引言区、CTA、页脚(1440 和 390)截图都看过,标题无重叠、无单字断行
- 字体实测:document.fonts 里 Geist 400/500/600、Geist Mono 500、Noto Sans SC 400/500/600 均为 loaded
- 手机 390 并排:原站和预览首屏都是 364px 品红块 + 顶部字标,中段(成员两列、作品单列)和页脚截图看过,无横向溢出,按钮文字不折行
- 宽屏:原站 1920 / 2560 时首屏 1104、h2 112px、成员卡 320px、页面 11193;本模板 1920 / 2560 时首屏 1104、h2 112px、成员卡 320px、页面 11286
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide-react 的类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(品红首屏 + 字标 + 标语 + 底部胶囊导航)。首屏只有字标、没有照片,忠于原站设计
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览截图、生成脚本、临时脚本副本);输出目录里没有任何原站截图

## 上传记录

- 2026-11-13:换完首屏、创始人、作品图和成员头像后用户验收通过,要求发布;简介和标签同步改成实拍 / 双色调头像的说法。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `0f4e4e2dfbf8`
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致;线上共 89 个条目
