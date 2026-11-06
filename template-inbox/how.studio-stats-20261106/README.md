# Corvane · Serif Proof Stats

来源:https://how.studio/(仅记录出处;本模板按其「成果数字」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **数据展示**,标题 `Corvane · Serif Proof Stats` / `Corvane · 衬线巨型数字成果`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

米白 #f9f8f2 底;12 列网格(左右 16px,内容最宽 1768px,xl 起占第 2–11 列),上方一行 Azeret Mono 12px / 360 大写小标题,右侧同一行是 EN / 中文 开关;下面三条堆叠的长条卡片:rgba(224,221,210,.5) 半透明底 + 40px 背景模糊、8px 圆角、无描边无阴影,间距 12px,内边距 24px(手机 16px),高约 169px。每条卡片左边 142px Newsreader 300 巨型数字(行高 0.85,字距 -0.07em),第 7–10 列一句 #666 等宽说明,第 11–12 列右对齐等宽客户名。悬停(lg 起)卡片底色变青柠 #ecffb4,150ms。手机端每条改为上下堆叠:客户名(#333)→ 数字(`clamp(48px,16.4vw,112px)`,390 宽时 64px)→ 说明。预览页上下各留 10vh。

## 动效

- **滚动缩放 + 吸底堆叠(原站就有)**:每条外层 `sticky bottom-8`;第 2、3 条随滚动从 `translateY(32px) scale(0.85)` 线性长到原大(进度 = (视口高 − 该条原位置顶边) ÷ (卡片高 + 32)),所以往下滚时下面两条先停在视口底部、缩小叠在一起,再放大归位。原站实测 scroll 2600 → 0.85、2900 → 0.919、3200 → 1,本模板公式按这组数反推
- **滚动计数(原站没有,按需求新增)**:列表 30% 进入视口时,数字 1.6s 从 0 计到目标值(ease-out cubic,三条错开 0.12s),保留前缀、小数位和后缀;`prefers-reduced-motion` 下不计数也不缩放,直接显示终值
- 无入场淡入、无指针效果(原站这一块也没有)

## 和初筛描述的差异

- 采集后这一块在 1440 宽 extract.js 里仍是 **#3**(角色猜成 pricing,因为文本里有 2 个以上 "$数字");手机 390 整页采集共 11 块,这一块是 **#8**(只切到卡片列表,小标题不在块内),在前 14 块内,无需单独重跑
- 初筛写数字约 120px,实测 142px(手机 64px),按实测做

## 替代说明

| 原站 | 本模板 |
|---|---|
| wagram(自定义细衬线) | Newsreader 300(Google Fonts,opsz 自动) |
| Azeret Mono 360 | Azeret Mono 360(同名 Google Fonts 字体,自己的链接加载) |
| 中文 | 本块唯一的中文是等宽小标题和说明,用 Noto Sans SC 400 接在 Azeret Mono 后面;站点气质属「衬线编辑感」,但数字不翻译、没有中文衬线文字,所以不加载 Noto Serif SC(字体栈里保留作回退) |
| 原站标题、三组真实数字 / 客户 / 说明 | 虚构品牌 Corvane 的 "Numbers don't bluff",客户 Nimbra / Holloway Pay / Pico Dumpling,数字 $2.4B / $218M / 512% 全部虚构 |
| 无语言开关 | 加 EN / 中文 开关:半透明奶灰底 8px 圆角容器,按钮 32px 高 6px 圆角,选中项青柠 #ecffb4(跟随原站按钮的青柠色);位于区块右上角、与小标题同一行,手机端同样可见 |
| 结构 | 原站是 `max-w 1800 + px-4` 一层;本模板拆成 `section px-4` + `max-w-[1768px]` 网格,布局等价 |

## 素材来源

本块无图片、视频、图标。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 实际未用,motion 只用 `useReducedMotion`)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-mono` / `--font-serif`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.proof-num`)
- [x] 素材位置:本块没有,提示词写明 "No images, videos or icons"
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(滚动缩放公式、计数时长 / 缓动 / 错开 / 触发阈值、悬停颜色和时长)
- [x] 所有图标都写了来源和尺寸(本块无图标,禁令里写明不加)
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(22 / 22 项 PASS:页面背景、背景色 1–3、文字色 1–2、强调色、h2 12px / 360、body 12px / 360、容器 1768px、页面总高、区块数 1、角色 pricing、列数 12、高度 752 / 752、动效、最常用圆角 8px、阴影无、渐变无、手机导航)。未用 `--map`
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-stats.json / mobile-stats.json):`sections` 只留桌面 #3 / 手机 #8;`nav` 改成 `{ "present": false }`;色板改成这一块实测值(底 #f9f8f2、卡片 #e0ddd2 50%、悬停 #ecffb4;文字 #333 / #666;强调色只留卡片底,原整页的 #ecffb4 强调色来自 Cookie 条 / 顶栏按钮,#edebe3 和 #888888 来自别的块,去掉);`tokens.type` 的 h2 改为本块小标题 12px / 360,h1、small、button 来自别的块,设 null;`buttons`、`interactions.targets` 清空(本块没有按钮);圆角只留 8px;页面总高改为本块 752 + 上下 10vh = 932(手机 572 + 169 = 741)。#ecffb4 在原站这一块里只在悬停时出现,保留在色板里
- 原站页面加载时有一层全屏 `backdrop-blur` 弹层(fixed、覆盖整屏)和 Cookie 条;按 capture.md 第 2 步只为测量把它们 `display:none`,未点「Accept」
- 未比较项手量:数字(页面最大元素)原站 142px / 300 / 行高 120.7px / 字距 -9.94px,预览 142px / 300 / 0.85 / -0.07em(= -9.94px);卡片 1171 × 169、x = 135,两边一致;说明和客户名 12px / 360 / #666,两边一致
- 宽屏:1920 原站首条卡片 x 225、宽 1471、高 169,预览 225 / 1471 / 169;2560 原站 545 / 1471 / 169,预览 545 / 1471 / 169
- 手机 390:和原站并排看,单列堆叠、客户名在上、数字 64px、说明不折行(最长一条中文 "Pico Dumpling 复购订单增幅" 一行放下)
- 交互:悬停实测卡片底 → rgb(236,255,180);视口高 560 时第 3 条吸在底部 scale 0.85、第 2 条 0.985,截图确认堆叠;计数动画 2.5s 后为终值(封面也是终值);语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Corvane、Nimbra、Holloway Pay、Pico Dumpling);中文实测加载 Noto Sans SC 400,桌面和手机中文截图无难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:tsc 只报找不到 react / motion 类型(仓库未装依赖),无语法错误
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,三条卡片完整
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`22b3085f10e4`
- 详情页:https://design-vault-chi.vercel.app/t/22b3085f10e4
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
