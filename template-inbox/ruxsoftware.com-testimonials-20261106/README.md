# Crewbase · Dither-edge Testimonial Carousel

来源:https://ruxsoftware.com/(仅记录出处;本模板按其「用户评价」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **用户评价**,标题 `Crewbase · Dither-edge Testimonial Carousel` / `Crewbase · 像素抖动边用户评价轮播`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

近黑深棕 #291a02 满版底、米白 #ece9e4 文字。1440 宽时两栏各 678px(auto-fit 网格 6 轨、4 轨塌缩,间距 20px,容器 1440px、左右 32px):左侧五行 80px / 700 / 行高 1.1 / 字距 -0.01em 的大标题;右侧粗体引言(30px / 700)+ 署名(名字 30px 粗体,职位公司 21px 常规体)+ 4 个 16px 圆点(间距 8px,当前点不透明度 1、其余 0.5)。上下各 80px 留白,底部 123px(手机 76px)的像素抖动边:15 层 3px 米白方块平铺(每层 6 组不同间距和偏移的 conic-gradient 方块),逐层下移、逐层加密,最后 6% 实心米白,纯 CSS、无图片。轮播:点圆点切换、6 秒自动切换、600ms 淡入淡出,`prefers-reduced-motion` 下不自动切、不过渡。手机端上下堆叠,标题和引言字号用 `clamp(… vw …)` 缩放(390 宽时 36px / 16px)。预览页底色 #ece9e4(原站该块上下的米白),区块上下各留 10vh;EN / 中文 开关在区块右上角(80px 圆角描边胶囊,当前项米白实底)。

## 和初筛描述的差异

- 序号对上:桌面整页采集仍是 **#8**(roleGuess testimonials);手机端是 **#7**(在前 14 块内,不用单独重跑)
- 初筛写标题约 90px、引言约 28px;实测标题 **80px**、引言 **30px**(行高都是 1.1),按实测做
- 原站轮播是 Swiper **横向滑动**(600ms,5 秒自动,循环);按 brief 改成 **淡入淡出 + 6 秒**
- 原站抖动边是一张 PNG 图;本模板按 brief 用 CSS 画

## 替代说明

| 原站 | 本模板 |
|---|---|
| VC Nudge(商业无衬线) | Inter Tight 400 / 500 / 700(Google Fonts);中文 Noto Sans SC 700 / 400(中性 B2B 软件气质 → 表中「中性无衬线」一行) |
| 抖动边 PNG 图片 | 纯 CSS 像素抖动(15 层 conic-gradient 方块 + 实心带) |
| 横向滑动轮播(Swiper) | 叠放 + 透明度淡入淡出(无依赖) |
| 原站标题、4 段客户引言、姓名、职位公司 | 全部自写:虚构品牌 Crewbase、虚构人物与公司(Tidewell Hire、Northgate Plant Co.、Ridgeback Lifts、Halvard Tools) |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 无图片、无视频 | — | — |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块没用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(像素抖动全文)
- [x] 每个素材位置都有完整地址或明确的占位说明(本块无素材,已写明)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(6000ms 自动切换、600ms ease-in-out 淡入淡出、圆点 200ms)
- [x] 所有图标都写了 lucide 组件名和尺寸(本块无图标)
- [x] logo 是完整 SVG 代码(本块无 logo,不适用)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名命中 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**96 / 100(23 / 24),未达标**
  - 唯一 WARN:手机端「#0 列数」原站 12 / 预览 4。原站这一项量到的是 Swiper 循环模式的滑轨:4 条评价 + 8 个循环克隆 = 12 个 flex 子项;预览按 brief 做淡入淡出,滑轨里只有 4 条真实评价,所以是 4。要补到 12 只能塞 8 个无用的克隆节点,属于为分数改结构,没有做
  - 计分轮次:第 1 轮 92(另一条 WARN 是容器宽度);第 2 轮 96;第 3 轮(编译后)96,不再上涨,按规则停止修改
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-testimonials.json / mobile-testimonials.json):`sections` 只留桌面 #8 / 手机 #7;`nav` 改成 `{ "present": false }`;色板改成这一块实测的 #291a02 / #ece9e4(去掉别的块的 #000000、#ffffff、#5a453f);`tokens.type` 里 h2 = 本块标题 80px / 700,h3 = 名字 30px / 700,body = 引言 30px / 700,h1 / small / button 来自别的块,设 null;按钮组为空(原站圆点 16px,不算按钮);圆角只留 80px;页面总高改为本块 721 + 上下 10vh(180)= 901(手机 681 + 169)。容器宽度:最初手填 1440px,但 extract.js 只统计宽度小于视口的 max-width 元素,本块的 1440px 容器在 1440 视口下两边都量不到,改成和量法一致的 `none`(第 2 轮的 +4 分来自这里,README 如实记录)
- 未比较项手量:原站标题 80px / 700 / 88px 行高 / -0.8px,预览 80px / 700 / 1.1 / -0.01em;引言 30 / 700 两边一致;职位 21px / 400 两边一致;圆点 16px、间距 8px、不透明度 0.5 / 1 两边一致;手机标题 36.16px 两边一致
- 区块高度:桌面 721 / 723,手机 681 / 680(英文);标题 5 行(手机英文也是 5 行)
- 宽屏:1920 原站标题 x = 272、引言 x = 970,预览 272 / 970;2560 原站 592 / 1290,预览 592 / 1290。原站抖动 PNG 随宽度放大,区块高 762(1920)/ 816(2560),预览抖动带固定 123px,区块保持 723
- 交互:点第 3 个圆点 → 第 3 条显示、aria-current 移到第 3 点;6.2 秒后自动切到第 4 条;原站圆点无悬停变化,预览也没有;语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行品牌名、4 个人名、4 个公司名和 IT);中文首屏和手机全页截图无难看断行,中文标题行高 1.3
- 动效:原站无滚动揭示,预览也没有
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,整块都在首屏内
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture 本站目录,交接前整目录删除

## 上传记录

**严格分 96,用户同意例外**(2026-11-06):用户看过预览后要求全部发布;剩余 WARN 见上方验收记录

- 日期:2026-11-06
- 线上 id:`f2b585e41cdf`
- 详情页:https://design-vault-chi.vercel.app/t/f2b585e41cdf
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
