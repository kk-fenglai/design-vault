# Bramblecup · Hairline Accordion FAQ with Photo

来源:https://dirtyvine.com(仅记录出处;本模板按其首页「FAQ」区块的视觉语言重建,不含对方的代码、文案、logo 或素材)
生成:2026-11-08,site-to-template 批量功能区模式(本站做两块:FAQ + CTA 横幅,共用虚构品牌 Bramblecup;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

> **状态:量化达标,最终得分 100 / 100(按序号,编译后的 preview.html,未用 `--map`)**,verify.md 第 7 节人工检查已做完(见「验收记录」)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **FAQ**,标题 `Bramblecup · Hairline Accordion FAQ with Photo` / `Bramblecup · 细线手风琴 FAQ 配满高照片`,简介和标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

米白 #f9f5ee 页面上的两栏 FAQ(块左右各留 24px,1440 下宽 1392px;≥1920 最宽 1872px 居中):

- **左栏 60%**(左右内边距 116px,内容垂直居中):等宽 13.92px 大写眉题(h2)→ 16px → 两行 64px 衬线大标题(行高 0.89、字距 -0.02em)→ 24px → 四行问题:每行上下 24px 内边距 + 1px 深绿底线(第一行没有顶线),32px 衬线问题 + 右侧 36px 1px 描边圆钮(两条 1px 线画成「+」)→ 24px → 192×80 描边椭圆按钮(border-radius 100%)
- **右栏 40%**:圆角 20px 的葡萄照片,比例 557:702,决定整块高度(1440 下 702px、1920 下 944px,同原站),贴块的上、下、右边
- 手机 390:单栏,块内无左右内边距,标题 44px,答案 16px,按钮 160×70;**照片隐藏**(原站手机端就是隐藏的)
- 语言开关(EN / 中文):块右上角,深绿 1px 描边小胶囊(米白底,桌面端压在照片右上角上也看得清),激活项深绿底米白字
- 预览页:背景层 #f9f5ee(`data-s2t-ignore`),上下各留 10vh

## 动效(按原站实测)

- 照片:加载后 opacity 0 → 1,0.3s ease-in-out(原站 scroll-probe 在本块只测到这一个 reveal)
- 手风琴:答案 `grid-template-rows` 0fr → 1fr,0.3s ease-in-out(与原站的过渡属性一致);圆钮旋转 45°,「+」变「×」;收起时答案 `visibility: hidden`;各项独立开合,默认全部收起
- 悬停:描边按钮 → 底色和描边变亮绿 #29a45a、字变米白,0.3s ease-in-out(原站样式表读到的同一组变化)
- 文字没有入场 / 滚动揭示 / 视差;interaction-probe 无指针效果、无平滑滚动库

## 和初筛描述的差异

- 序号对上:采集后这一块在 1440 和 390 都是 **#6**(role=faq,1440 下 top 3345、高 702)
- 页面底色:brief 写 #faf1ea,原站实测 body / `--color-cloud` 是 **#f9f5ee**,按实测做
- 眉题和标题的标签:原站眉题是 `<h2>`、大标题是 `<p class="h1">`,本模板沿用同样的结构(不是为了凑分改的,一开始就照原站骨架写)
- 照片不是满高贴边到页面右缘:原站块左右各留 24px,照片是 20px 圆角、贴块的右边;本模板相同
- 手机端:brief 说「照片在下或在上按原站」——原站手机端照片是 `hidden`,所以本模板手机端也不显示照片

## 替代说明

| 原站 | 本模板 |
|---|---|
| swear-display / swear-text 500(Adobe Fonts 商业衬线) | Fraunces 400(opsz 9..144,`WONK 0`,Google Fonts);字重 ±100 内 |
| DM Mono 500 | DM Mono 500(Google Fonts 开源字体,同名替用) |
| 中文 | 衬线编辑感 + 英文正文也是衬线 → Noto Serif SC 400(标题和正文);等宽小标签回退 Noto Sans SC 500;中文标题行高 1.3、`word-break: keep-all` 让断行落在逗号后 |
| 原站照片(无花果、奶酪、葡萄酒) | Unsplash 葡萄照片(见下) |
| 原站眉题、标题、四个问题和答案、按钮文案 | 全部重写(自然酒订阅,虚构品牌 Bramblecup) |
| 原站年龄确认弹窗、购物车抽屉、导航 | 不属于本块,不做(导航被 extract.js 误判为整页高,本块数据里设 `nav: {present:false}`) |
| 无语言开关 | 加 EN / 中文 开关(块右上角,`data-s2t-ignore`) |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 右栏照片 `https://images.unsplash.com/photo-1423483641154-5411ec9c0ddf?w=1114&h=1404&fit=crop&q=75&auto=format` | images.unsplash.com 直连(2026-11-13 从 Lorem Picsum 换过来,同一张照片:picsum.photos 在本机和用户的 Chrome 里都加载超时) | Maja Petric / Unsplash(https://unsplash.com/photos/vGQ49l9I4EE),Unsplash License |

照片按 600px 宽逐张看过:一双手捧着一串深色葡萄,背景是浅蓝衬衫,没有可读文字、品牌标志或店招。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 实际未用,「+」用两条 1px 线画)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-display` / `--font-mono`
- [x] 每个特殊效果都有可直接粘贴的 CSS(圆钮、手风琴、照片淡入、开关激活态)
- [x] 图片位置给了完整地址("must be exactly this URL")和作者
- [x] 区块有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(0.3s ease-in-out ×3);明确写了文字无入场 / 揭示 / 视差
- [x] 图标:无 lucide 图标;本块无站点 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,按序号):100 / 100,量化达标**(21 / 21 项 PASS,未用 `--map`)。分数轨迹:100(Play CDN 版)→ 100(把开关圆角从 9999px 改为 20px 后,两边视觉一样都是胶囊)→ 100(加 ≥1920 限宽和照片 557:702 比例后重新编译复测)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-faq.json / mobile-faq.json):在原站页面里先把年龄确认弹窗和购物车抽屉(fixed、覆盖 >30%)`display:none`,再把这一块以外的兄弟节点逐层 `display:none` 后重跑 extract.js,让 tokens 只来自这一块;然后 `nav` 改成 `{ "present": false }`;背景色去掉 #f4ebde(它是照片 figure 的底色,被照片完全盖住,截图里看不见);页面总高改为 702 + 上下 10vh = 882(手机 588 + 169 = 757)。`tokens.type` 里 h1 / h3 / small 本来就读不到(null);h2 = 眉题 13.92px,body = 大标题 64px(答案收起时不可见),button = 问题按钮 32px
- 未比较项手量:原站按钮 80px 高,超出 extract.js 的按钮范围(28–72),所以 primary / secondary 没读到。手量(1440):按钮 原站 192×80 / 1px #3a6443 描边 / radius 100% / DM Mono 13.92px 500 大写,预览 192×80、其余一致;手机 原站 160×70,预览 160×70。大标题 原站 64px / 行高 56.96px / x=116,预览 64px / 56.96px / x=116。问题 32px、圆钮 36×36、行高 85px、分隔线 1px,两边一致
- 宽屏:1920 原站块 x 24 宽 1872 高 944、照片 749×944;预览完全一致。2560 原站块 x 344 宽 1872(限宽居中)、照片 749×944;预览一致。两边截图都看过
- 手机 390:和原站并排看,眉题 → 标题 → 四行问题 → 椭圆按钮,无照片(同原站);问题文字不折行,按钮文字不折行;开关在块右上角,不压标题
- 中文:看了 1440 和 390 的中文截图,标题「慢慢地种，/用心地斟。」在逗号处断行,不重叠;问题和按钮无难看断行
- 交互:点开第一题 → aria-expanded=true、圆钮 rotate(45°)、答案高 125px;再点收起 → 高 0;按钮悬停 rgb(249,245,238) → rgb(41,164,90)、字色变米白;EN ↔ 中文 来回切换正常,`<html lang>`、`document.title` 同步,`localStorage.lang` 刷新后仍保持中文
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Bramblecup)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 前是 picsum.photos);编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:tsc 只报找不到 react / motion 类型(仓库根目录未装 react 类型)及由此带来的 JSX 隐式 any、`key` 属性报错,无语法错误
- 封面:make-cover.mjs 截首屏 1440×900(2 倍像素 → 1200×750 webp),照片已淡入,标题、四行问题、按钮、语言开关都在画面里
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(按任务要求未用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后要求上传。上传前发现右栏照片走 picsum.photos,在本机和用户的 Chrome 里都加载超时,改成 images.unsplash.com 上的同一张照片(Maja Petric),封面重新生成后再传
- Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `dcdae74633ae`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 22048 字节、封面 43834 字节,与本地一致;`GET /api/items` 里 status=published,提示词和源码都有;线上共 96 个条目

