# Sablegate · Blueprint-framed Stats Ledger

来源:https://www.speakeasy.com/(仅记录出处;本模板按其首页「数据展示」区块的视觉语言重建,不含对方的代码、文案、logo 或素材)
生成:2026-11-08,site-to-template 批量功能区模式(只做这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

> **状态:量化达标,最终得分 100 / 100(按序号,编译后的 preview.html,未用 `--map`)**,verify.md 第 7 节人工检查已做完(见「验收记录」)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **数据展示**,标题 `Sablegate · Blueprint-framed Stats Ledger` / `Sablegate · 图纸框数据台账`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

深棕黑 #0f0a07 底、骨白 #fafafa 字的两栏数据区(上下 96px / 左右 48px 内边距,两栏间距 96px;≥1920 时区块最宽 1920px 居中):

- **左栏**:两行细衬线大标题(clamp(36px, 4.6vw, 72px),1440 下 66.24px,字重 200,字距 -0.035em,行高 1.05);20px / 1.35 的 70% 骨白正文(最宽 560px,3 行);40px 下方一个 14px 等宽大写、0.08em 字距、带下划线的链接「READ THE BRISA STORY」
- **右栏**(左内边距为栏宽 4.8%:1440 下 30px、1920 下 41px):「图纸框」——顶边和每行底边都是 1px 25% 骨白的发丝线,线两端各一个 7px 方块角点(首尾行角点描边 25% 骨白、填底色;中间两行角点描边 #242424、填 #000000),桌面端角点上下长出 40px 渐隐竖刻度,横线左右各再延伸 40px 渐隐。三行每行高 190px:细衬线数字(clamp(48px, 4vw, 68px),1440 下 57.6px)+ 16px 下方等宽大写 50% 骨白说明 + 一行「客户字标 + 一句 16px 70% 骨白的话」
- 手机 390:上下排列,标题 36px,数据行左内边距 24px;刻度和延伸线隐藏,只留横线和角点(和原站手机端一致)
- 语言开关(EN / 中文):块右上角,灰白描边的小胶囊(1px 30% 骨白描边,内含两个 11px 等宽按钮,激活项 12% 骨白底)
- 预览页:页面背景同为 #0f0a07(背景层 `data-s2t-ignore`),区块上下各留 10vh

## 动效(按原站实测)

- **数字计数**:原站数字首屏渲染为终值,滚进视口时从 0 计数;实测 0% → 63% → 91% → 99% → 100%,反推为 1.6s easeOutQuart。本模板相同:50% 可见时触发一次,`cubic-bezier(0.25,1,0.5,1)` / `1-(1-t)^4`,1.6s;`prefers-reduced-motion` 时不计数
- 其他元素没有入场 / 滚动揭示 / 视差(scroll-probe 在本块高度没有 reveal;interaction-probe 无指针视差、无平滑滚动库)
- 悬停:链接透明度 1 → 0.7(200ms);语言按钮文字 60% → 100%

## 和初筛描述的差异

- 采集后这一块在 1440 整页 extract.js 里仍是 **#12**(role=stats,top 6659,高 767,2 列,gap 96px),对上了
- 手机 390 整页 extract.js 只取前 14 个区块,到不了这一块;另跑一次(把它之前的兄弟节点标 `data-s2t-ignore`)得到这一块被拆成两段:#0 文案(content,328)+ #1 数据(stats,612)。这是 extract.js 对高于 1.1 屏的块往下拆的规则,预览手机端同样拆成 329 + 612 两段
- 初筛写「带轻微渐变」:整块逐像素取样是纯色 #0f0a07,渐变只出现在刻度线和延伸线上(25% 骨白 → 透明),按实测做成纯色底 + 渐隐线
- 初筛写横线 #2a2420:实测是 1px rgba(250,250,250,0.25)(压在底色上约 #4a4644),按实测做
- 初筛写大标题约 72px、数字约 64px:那是宽屏上限;原站用 clamp,1440 下实测 66.24px / 57.6px,按 clamp 原样做
- 初筛写说明 13px、字距 0.1em:实测 14px、1.12px(0.08em),按实测做
- 原站在 ≥1920 时区块限宽 1920px 居中,两侧露出浅色页面底;本模板按任务要求页面背景统一用深棕黑,所以宽屏上看不出区块边缘

## 替代说明

| 原站 | 本模板 |
|---|---|
| Tobias(商业衬线,字重 100) | Cormorant Garamond 300(Google Fonts,带书法感的细衬线;标题第二行用它的 Light Italic,HALCYNE 字标用 500)。2026-11-13 用户要求换成有艺术感的英文字体,替换了原来的 Newsreader 200,这一项从此有意偏离原站。这款字的 x 高度小,标题从 66px 放大到约 78px(1440 下)、数字从 57.6px 放大到 66px,字距 -0.035em → -0.02em |
| ABC Diatype 300(商业无衬线) | Inter 300 |
| ABC Diatype Mono 300 | IBM Plex Mono 300 |
| 中文 | 编辑感衬线标题 + 无衬线正文 → 标题 Noto Serif SC 300(英文 ≤200,中文加到 300),正文 / 说明 Noto Sans SC 300;中文标题行高 1.3、字距归零,段落 `text-wrap: pretty` 防止单字成行 |
| 三个真实客户 logo(图片) | 虚构客户字标:HALCYNE(纯文字衬线大写)、Brisa(两个圆点 SVG + 文字)、Kelpie(斜切圆 SVG + 文字) |
| 原站标题、正文、链接、数字、说明、客户句子 | 全部重写(数据治理 / 数据目录题材,虚构品牌 Sablegate):100% / 48K / 300% 均为虚构 |
| 原站 sticky 导航、cookie 弹窗、右下角悬浮按钮、首屏 WebGL(three r187) | 不属于本块,不做(detect-3d 报 is3d 指的是首屏 Hero,与本块无关,未走 3D 分支) |
| 无语言开关 | 加 EN / 中文 开关(块右上角,`data-s2t-ignore`) |

## 素材

无照片、无视频、无外部图片;客户字标全是内联 SVG / 文字。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 实际未用)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-display` / `--font-sans` / `--font-mono`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(等宽说明、发丝线框、延伸线、角点、刻度、开关激活态)
- [x] 没有图片位置;字标给了完整 SVG
- [x] 区块有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(计数 1.6s easeOutQuart、触发 50% 可见一次、两处悬停 200ms);明确写了无入场 / 揭示 / 视差
- [x] 图标:无 lucide 图标;logo:本块无站点 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- **2026-11-13 换字体后**:下面的 compare.js 分数和手量数字是换字体之前(Newsreader 200)的,之后没有重跑。换后实测:1440 标题 77.8px / 字重 300、数字 66.2px;390 标题 40px、数字 52px;中英 × 1440 / 390 四种情况都没有横向溢出,Cormorant Garamond 的正体和斜体都已加载;中文标题不倾斜

- **compare.js 最终得分(编译后的 preview.html,按序号):100 / 100,量化达标**(16 / 16 项 PASS,未用 `--map`)。分数轨迹:94(延伸线写在伪元素上,extract.js 读不到渐变 → 渐变 WARN)→ 100(延伸线改成真实的 `sg-ext` 元素)→ 100(编译后复测;之后改了宽屏限宽、手机端隐藏刻度,每次都重新编译复测,仍 100)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-stats.json / mobile-stats.json):做法是在原站页面里把这一块以外的兄弟节点全部 `display:none` 后再跑 extract.js,让 tokens 只来自这一块;然后 `nav` 改成 `{ "present": false }`;页面背景改为本块底色 #0f0a07(原 body 底 #fafafa 是整页浅色底,不在这块周围);背景色去掉 body 的 #fafafa,留本块的 #0f0a07 / #000000(中间角点);`tokens.type` 只剩 h2(66.24px / 100)和 body(20px / 300),h1、h3、small、button 本来就读不到(null);本块无按钮(buttons、interactions.targets 为空)、无圆角、无阴影;页面总高改为 767 + 上下 10vh = 947(手机 1116 + 169 = 1285)
- 未比较项手量:本块没有 h1 / h3 / 按钮。显眼元素手量(1440):数字 原站 57.6px / 100 / -2.016px / 行高 1,预览 57.6px / 200 / -0.035em(= -2.016px) / 1;等宽说明 原站 14px / 1.12px / 大写 / 50% 骨白,预览一致;链接 14px 等宽大写下划线,x=48,一致;数据框 x 798、宽 594、每行 190px,两边一致;块高 767,两边一致
- 宽屏:1920 原站块高 798、标题 72px、数字 68px、框 x 1049 宽 823;预览完全一致。2560 原站区块限宽 1920 居中,框 x 1369 宽 823;预览加了 `max-w-[1920px] mx-auto` 后一致。两边截图都看过
- 手机 390:和原站并排看,标题 36px 两行、正文 5 行、链接、三行数据(数字 48px、客户句子在字标右侧折两行),无刻度和延伸线(同原站);语言开关在块右上角可见,不压标题
- 中文:看了 1440 和 390 的中文截图,标题两行不重叠,段落和客户句子无单字成行(第一行客户句改短为「为每位分析师开放了数仓。」,并加 `text-wrap: pretty`)
- 交互:EN ↔ 中文 来回切换正常,`<html lang>` 同步、`localStorage.lang` 记住选择;计数实测 60% / 29K / 180% → 87% / 42K / 262% → 99% / 47K / 296% → 100% / 48K / 300%;链接悬停透明度 0.7
- 动效对照:原站本块无 reveal、无 sticky、无视差;预览 scroll-probe 也是 0 reveal / 0 sticky
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Sablegate、HALCYNE、Brisa、Kelpie、48K)
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名;已加载字体 Cormorant Garamond 300/500/300 斜体、Inter 300/600、IBM Plex Mono 300、Noto Sans SC 300(中文时另加载 Noto Serif SC)
- App.tsx:tsc 只报找不到 react / motion 类型(仓库未装依赖)及由此带来的 JSX 隐式 any,无语法错误
- 封面:make-cover.mjs 截首屏 1440×900(2 倍像素 → 1200×750 webp),数字已是终值,标题、数据框和语言开关都在画面里
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 2026-11-13:换字体后用户验收通过,同意发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `7bda8dc0d9bf`;上传前按品牌名查重,没有重复。线上地址 https://design-vault-chi.vercel.app/t/7bda8dc0d9bf
