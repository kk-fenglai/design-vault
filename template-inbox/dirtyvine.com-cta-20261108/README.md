# Bramblecup · Sand Panel CTA with Arched Photo Trio

来源:https://dirtyvine.com(仅记录出处;本模板按其首页「CTA 横幅」区块的视觉语言重建,不含对方的代码、文案、logo 或素材)
生成:2026-11-08,site-to-template 批量功能区模式(本站做两块:FAQ + CTA 横幅,共用虚构品牌 Bramblecup;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

> **状态:量化达标,最终得分 100 / 100(按序号,编译后的 preview.html,未用 `--map`)**,verify.md 第 7 节人工检查已做完(见「验收记录」)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **CTA 横幅**,标题 `Bramblecup · Sand Panel CTA with Arched Photo Trio` / `Bramblecup · 米色面板拱形照片 CTA`,简介和标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

米白 #f9f5ee 页面上一块米色 #f4ebde 大面板(左右各留 24px,1440 下 1392×812,圆角 20px;≥1920 最宽 1872px 居中),内容全部居中:

- 等宽 13.92px 大写眉题(h2)→ 16px → 两行 64px 深绿衬线大标题(640px 宽,行高 0.89)→ 40px → 一排三张拱形实拍照片(藤上的葡萄、绿色酒瓶、一杯白葡萄酒;整排 384×179,间距 18px,顶部半圆、底部 12px 圆角)→ 40px → 24px 衬线正文(最宽 480px,4 行)→ 20px → 192×80 实心亮绿 #29a45a 椭圆按钮(border-radius 100%,等宽 13.92px 米白字)
- 上下内边距 100px,块高 812(同原站)
- 手机 390:面板圆角 8px、内边距 32px / 16px,眉题 → 标题 32px,标题 44px 三行,插画 224px 宽,正文 16px,按钮 160×70;块高 570(原站 571)
- 语言开关(EN / 中文):面板右上角,深绿 1px 描边小胶囊
- 预览页:背景层 #f9f5ee(`data-s2t-ignore`),上下各留 10vh

## 动效(按原站实测)

- 插画:首次进入视口时 opacity 0 → 1,0.3s ease-in-out(原站这里是一张图片的同样淡入)
- 悬停:实心按钮 → 底色透明、描边和字变深绿 #3a6443,0.3s ease-in-out(原站样式表读到的同一组变化)
- 文字没有入场 / 滚动揭示 / 视差;interaction-probe 无指针效果、无平滑滚动库

## 和初筛描述的差异

- 序号对上:采集后这一块在 1440 和 390 都是 **#4**(1440 下 top 1771、高 812;roleGuess=content,因为块高 ≥500 不进 extract.js 的 cta 规则,预览也是 content,两边一致)
- 面板圆角:brief 写约 32px,原站实测 **20px**(手机 8px),按实测做
- 页面底色:brief 写 #faf1ea,原站实测 **#f9f5ee**,按实测做
- 插画:原站是一张 PNG(三枚剪影拼在一起,384×179),本模板按 brief 用 SVG 自绘三枚新剪影,填色用 brief 给的 #2e9a4e
- 眉题和标题的标签:原站眉题是 `<h2>`、大标题是 `<p class="h1">`,本模板沿用同样结构

## 替代说明

| 原站 | 本模板 |
|---|---|
| swear-display / swear-text 500(Adobe Fonts 商业衬线) | Fraunces 400(opsz 9..144,`WONK 0`,Google Fonts);字重 ±100 内 |
| DM Mono 500 | DM Mono 500(Google Fonts 开源字体,同名替用) |
| 中文 | 衬线编辑感 + 英文正文也是衬线 → Noto Serif SC 400(标题和正文);等宽小标签回退 Noto Sans SC 500;中文标题行高 1.3、`word-break: keep-all` 让断行落在逗号后 |
| 原站三枚剪影插画(PNG) | 三张 Unsplash 实拍拱形照片:藤上的葡萄、绿色酒瓶、一杯白葡萄酒(2026-11-13 用户要求把自绘 SVG 剪影换掉) |
| 原站眉题、标题、正文、按钮文案 | 全部重写(自然酒订阅,虚构品牌 Bramblecup) |
| 原站年龄确认弹窗、导航 | 不属于本块,不做(导航被 extract.js 误判为整页高,本块数据里设 `nav: {present:false}`) |
| 无语言开关 | 加 EN / 中文 开关(面板右上角,`data-s2t-ignore`) |

## 素材来源

三张照片直接引用 images.unsplash.com(Unsplash License,免费授权,不含 Unsplash+),都按实际大小看过,没有可读的品牌文字:

| 位置 | 来源 |
|---|---|
| 左:藤上的葡萄 | https://unsplash.com/photos/x2USVab-9No |
| 中:绿色酒瓶 | https://unsplash.com/photos/WFgbCAkGOeM |
| 右:一杯白葡萄酒 | https://unsplash.com/photos/LeKzNXMPOoQ |

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 实际未用)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-display` / `--font-mono`
- [x] 每个特殊效果都有可直接粘贴的 CSS(插画淡入、开关激活态);插画给了完整 SVG
- [x] 没有外部图片位置
- [x] 区块有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(插画淡入 0.3s ease-in-out、按钮悬停 0.3s);明确写了文字无入场 / 揭示 / 视差
- [x] 图标:无 lucide 图标;本块无站点 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,按序号):100 / 100,量化达标**(23 / 23 项 PASS,未用 `--map`)。分数轨迹:96(「最常用圆角」WARN:语言开关用了 `rounded-full` = 9999px,三个元素压过了面板的 20px)→ 100(开关和开关按钮改成 `rounded-[20px]`,23px 高的元素看起来同样是胶囊,外观没变)→ 100(加 ≥1920 限宽后重新编译复测)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-cta.json / mobile-cta.json):在原站页面里先把年龄确认弹窗、购物车抽屉 `display:none`,再把这一块以外的兄弟节点逐层 `display:none` 后重跑 extract.js;然后 `nav` 改成 `{ "present": false }`;页面总高改为 812 + 上下 10vh = 992(手机 571 + 169 = 740)。色板 #f4ebde / #29a45a、文字 #3a6443 / #f9f5ee 都在截图里看得见,没有删;`tokens.type` 里 h1 / h3 / small 本来就读不到(null)
- 未比较项手量:原站桌面按钮 80px 高,超出 extract.js 的按钮范围,primary 没读到(手机端 70px 读到了,两边都是 70 / 100% / #29a45a / 有悬停)。手量(1440):按钮 原站 192×80 / #29a45a / radius 100% / DM Mono 13.92px 500 米白大写,预览一致;大标题 原站 64px / 56.96px / 宽 640,预览 64px / 56.96px / 宽 640;插画 原站 384×179 居中,预览 384×179 居中;正文 原站 24px / 27.36px / 宽 480 / 4 行,预览一致
- 宽屏:1920 原站面板 x 24 宽 1872 高 812、插画 x 768;预览完全一致。2560 原站面板 x 344 宽 1872(限宽居中),预览一致。两边截图都看过
- 手机 390:和原站并排看,眉题 → 三行标题 → 剪影 → 四行正文 → 椭圆按钮,按钮文字不折行;开关在面板右上角,不压眉题
- 中文:看了 1440 和 390 的中文截图,标题桌面一行、手机在逗号后断成两行,正文无单字成行
- 交互:按钮悬停 rgb(41,164,90) → 透明、字色 rgb(58,100,67);EN ↔ 中文 来回切换正常,`<html lang>`、`document.title` 同步,`localStorage.lang` 刷新后仍保持中文
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Bramblecup、CTA)
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:tsc 只报找不到 react / motion 类型(仓库根目录未装 react 类型)及由此带来的 JSX 隐式 any,无语法错误
- 封面:make-cover.mjs 截首屏 1440×900(→ 1200×750 webp),插画已淡入;面板 812px 加上方 90px 留白,面板底边略出画面,标题、插画、正文、按钮、开关都在画面里
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(按任务要求未用 cleanup-temp.py)

## 2026-11-13 换成实拍照片

- 用户要求把预览里的图片换掉:原来的三枚自绘绿色剪影(一个内联 SVG)换成三张拱形 Unsplash 照片,占位仍是 384×179(手机 224 宽),淡入参数不变
- 新增 `.bc-art` 的 flex 排版和 `.bc-art img` 两条 CSS(App.tsx 顶部和 prompt.md 第 2 节),没有新增 Tailwind 类,preview.html 不用重新编译
- 标题、标签、简介里的「剪纸插画」改成「拱形照片」(中英文都改);上文「检查清单」「验收记录」里提到插画 / SVG 的地方是换图之前的记录
- compare.js 没重跑(原站探针数据已删);块高和各间距没变

## 上传记录

- 2026-11-14:用户审核预览后要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `6847bc2828c0`;线上已有的同名 Bramblecup 是另一块 FAQ 模板(dcdae74633ae),不算重复
- 验证(不登录):中英详情页、预览、封面都是 200,线上预览 17184 字节、封面 27442 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 117 个条目
