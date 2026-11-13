# Clipnest · Hanging Tab Navbar

来源:https://www.supaste.com/(仅记录出处;本模板按其顶部导航的视觉语言重建,不含对方的代码、文案、图标或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定只做 `nav`;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **导航栏**,标题 `Clipnest · Hanging Tab Navbar` / `Clipnest · 悬挂标签式导航栏`,简介和标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,确认预览、提示词、源码正常再发布

## 这一块是什么

一条从页顶垂下来的黑色标签(原站初筛描述对得上:高 53px、内层 nav `position: relative`、黑底、8 个链接含 Logo 和 CTA):宽 710px、内边距 10px,顶边平直,底部两角 18px 圆角,两侧上角外面各一块 20×20 的反向圆弧(`::before` / `::after` + radial-gradient)过渡到页顶。行内:30px 渐变 App 图标(8px 圆角)+ 16px/600 字标 → 40px → 六个 14px/500 链接(整组 60% 不透明,间距 20px)→ 40px → 33px 高白色 CTA(8px 圆角、下载图标 + 12px/600 文案)。

- 定位(采集时核对):原站外层包裹是 `position: fixed`(710px、水平居中、top 0),内层 `<nav>` 是 relative;滚动后导航一直贴顶,样式不变。预览照做:外层 `.nav-dock` fixed,首屏时用 `translateY(max(0, 50vh − 26.5px − scrollY))` 放在舞台正中,往下滚随页面上移、到顶后停住
- 悬停(实测):链接颜色 #fff → rgba(255,255,255,.8),在 60% 不透明的整组里看起来是变暗,250ms;CTA 底色 #fff → #e3e3e3
- 手机端(< 810px):宽 calc(100% − 40px),高 50px,右边 40×40 汉堡(三条 20×2 #757575),点开后导航原地向下长到约 505px:24px/400 大字链接(60%)、底部整宽白色 CTA,汉堡变 X;菜单打开时导航先回到页顶
- 舞台(`data-s2t-ignore`):原站 Hero 的竖向蓝色渐变(实测取色 #1a33b8 → #0670ef → #3aa8ff → #8cd9ff → #a2dffc,顶部深、往下变浅,和 brief 写的「#1a3cff → #0a1fb3」方向相反,照截图取)+ 两团模糊光斑;下接 80vh 白色填充区(原站 Hero 之后是白底)
- 语言开关在舞台右上角:半透明白描边胶囊,内部两段平齐,当前语言白底蓝字

## 替代说明

| 原站 | 本模板 |
|---|---|
| Inter Display(Framer 托管的展示切) | Inter 400 / 500 / 600(Google Fonts);中文 Noto Sans SC 500 / 600(中性无衬线工具站) |
| 原站品牌、App 图标(图片)、6 个链接、苹果 logo + 原 CTA 文案 | 虚构品牌 Clipnest(剪贴板工具);图标是 CSS 渐变方块 + 自绘 SVG 剪贴卡片;链接 Features / Shelf / Changelog / Recorder / Help / Pricing;CTA「Get the app」配 lucide Download 图标 |
| 上角反圆弧是两张 SVG 背景小图 | 用伪元素 + radial-gradient 重写 |
| 汉堡是 div | 换成 `<button aria-label aria-expanded>`,可键盘操作 |
| 原站无语言开关 | 按规则加 EN / 中文,放舞台右上角 |
| brief 写图标 24px、底角约 22px | 实测图标 30px、底角 18px,照实测 |

## 素材来源

没有照片、视频;图标是 CSS 渐变 + 内联 SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;motion 实际没用到,导航无入场 / 滚动动画)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(舞台渐变、固定 dock、反圆弧、链接 / CTA 悬停、汉堡、语言胶囊)
- [x] 每个素材位置都有完整地址或明确占位说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(悬停 250ms、汉堡 250ms、菜单淡入 250ms、dock 缓动 300ms;入场和滚动揭示写明「无」)
- [x] 所有图标都写了来源和尺寸(lucide Download 13px)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(20 / 20 项 PASS:页面背景、背景色 #000 / #fff、文字色、强调色、页面总高、导航高度 53 / 定位 relative / 链接数 8 / 无模糊、区块数 0、primary 按钮高 33 / 圆角 8px / 白底、最常用圆角 8px、无阴影、有渐变、手机端菜单按钮)
- 原站数据按 verify.md「功能区模式」裁成导航(另存 desktop-nav.json / mobile-nav.json):`sections` 清空;`tokens.type` 全部设 null(h1 20px 是 Hero 小标题,其余来自正文);`buttons` 只留导航 CTA(原 secondary 105×33、8px、白底 → primary),原 primary 52px 黑按钮来自 Hero,去掉;色板只留导航里看得见的 #000 / #fff(#e3e3e3 等来自页面其他位置);圆角改成导航实测的 8px(图标 3 层 + CTA)和底角 18px;阴影清空(来自 Hero 玻璃按钮);容器宽度设 null;渐变只留 Hero 底色那条(舞台就是它);页面总高改成舞台 + 填充区的 1620 / 1519
- 手机端修正:原站汉堡是 `<div>`,extract.js 只认 `<button>`,读成 `hasMenuButton: false`;截图和点击实测确有汉堡菜单,裁剪时按实测写 true
- 测量方式:舞台把导航放在首屏中央(top ≈ 423px),extract.js 只认 top < 200 的导航,所以预览在导航已吸顶的状态(滚到底)采集,对应原站导航的常态
- 未比较项手量:字标两边 16px / 600 / −0.32px;链接 14px / 500 / −0.28px、整组 opacity .6、间距 20px;CTA 12px / 600、33px 高、内边距 8×16、图标与文字间距 6px;导航 710×53、内边距 10px、底角 18px;手机 350×50、内边距 5×10,菜单链接 24px / 400、行距 59px
- 交互实测:悬停链接颜色变 rgba(255,255,255,.8);CTA 悬停底色 #e3e3e3(compare 读到);手机点汉堡展开、变 X,再点收起;点中文全部切换、再点 EN 还原;滚动 700px 后导航停在 (365, 0)
- 宽屏:1920 → 预览导航 (605, 0, 710×53),原站同为 (605, 0, 710×53);2560 → 两边都是 (925, 0, 710×53)(吸顶态)
- i18n-check(`--allow "Clipnest,EN"`):1440 / 390 × en / zh 全部通过;看了中文桌面首屏和手机截图,无断行、无溢出
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- App.tsx:本仓库没装 node_modules,tsc 只报 react / lucide-react 找不到模块及其连带的 JSX 类型错误,无其他语法错误
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,导航居中,未截吸顶态
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 2026-11-13 用户看过预览后要求发布(内容未改)。Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published),id `d31015c3f045`,https://design-vault-chi.vercel.app/t/d31015c3f045 ;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 19936 字节、封面 10278 字节,与本地一致;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 108 个条目
