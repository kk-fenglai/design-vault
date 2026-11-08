# Cogwright Labs · Pixel-Type Portfolio Card Slider

来源:https://labs.chaingpt.org/(仅记录出处;本模板按其「产品/作品网格」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(brief 指定两块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **产品/作品网格**,标题 `Cogwright Labs · Pixel-Type Portfolio Card Slider` / `Cogwright Labs · 像素标题项目卡片滑动网格`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#e4e4e4 格纸底,1320px 容器上有 5 条 1px #bebebe 竖线(25% 一格)。顶部 1px #9e9e9e 横线下留 120px,左上一张 528×351 的 #f6f6f6 描边直角卡:8px 黑方块 + 22px 等宽眉题「Our Hardware Bets」,下面两行 120px 像素字「WORK / BENCH」(行高 0.91、字距 -0.06em)。右上 157×114 的计数卡「All Ventures / 14」(52px 像素数字)紧贴一个 44px #1b1b1b 箭头方块。右半是 SVG 管线节点插画(浅灰圆角管线、圆节点、方接头、三颗橙点、两个橙色方形中枢)。头部下 72px 是项目卡滑轨:左侧两枚 42×88 描边箭头按钮伸出容器 41px,14 张 383×345 直角卡、间距 26px,一直排到视口右缘;每张卡左上「Incubated / Backed」小标签,上半白底居中放灰色几何字标 + 项目名,下半 151px:2×2 数据格(20px 数字 + 12px #636363 说明,1px 灰缝)+ 88px 箭头格,悬停时箭头向右滑走、另一枚从左滑入。7 个部件滚动到视口 92% 时依次淡入(只变透明度,0.6s,间隔 0.08s)。EN / 中文 开关在区块右上角。手机端标题一行 40px,计数卡只留文字,卡片 235×300、数据三行。

## 和初筛描述的差异

- 序号对上:桌面整页采集仍是 **#5**(roleGuess pricing,误判原因是卡片里有 ≥2 个「$数字」);手机端是 **#3**
- 原站卡片标签有「Investment / Incubation」两种,这里写成「Backed / Incubated」;数据说明换成硬件孵化题材(融资额、出货量、试点场地、现场在线率),数字全部自编
- 原站右侧是 3D 渲染的管道 + 机器人图片,按 brief 换成自画 SVG 管线节点(两个橙色方形中枢里只放暗色网格屏,不画表情);左下原站还有一个小的插头 / 支架渲染图,没做
- 原站整页有 Lenis 平滑滚动,功能区模板不带(只是一块)

## 替代说明

| 原站 | 本模板 |
|---|---|
| LabsAmiga 像素 / 方格显示字(自托管) | Pixelify Sans 500(Google Fonts),字距 -0.06em;中文标题 ZCOOL QingKe HuangYou(字体表「粗体展示、海报」行,方块窄字接近像素感),中文下 1440 标题改 96px / 行高 1.15 防止撑破卡片 |
| RobotoMono(自托管) | Roboto Mono 400 / 600(Google Fonts,同一开源字体);中文正文 Noto Sans SC |
| 3D 渲染管道 / 机器人插画 | 内联 SVG 管线节点(只用 #f6f6f6 / #bebebe / #e4e4e4 / #ff7120 / #1b1b1b / #636363) |
| 真实项目 logo | 虚构项目名 + 4 种自画几何字标(方框点、三角、三横、六边形)循环 |
| 像素箭头图片 | 自画阶梯像素箭头 SVG |
| Swiper 滑动 | 自写 translateX 滑轨(0.5s ease-out),左右按钮每次移一张 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 无图片、无视频 | — | 插画、字标、箭头都是自画内联 SVG |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)(这一块没有用到 lucide 图标,依赖照规范列出)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(slide arrow、track clip、reveal、管线 SVG 全文)
- [x] 每个素材位置都有完整地址或明确的占位说明(本块无外部图片 / 视频,插画和字标都是内联 SVG / CSS,已写明)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(淡入 0.6s / 间隔 0.08s / 触发点 92%;滑轨 0.5s ease-out;箭头互换 0.3s ease)
- [x] 所有图标都写了 lucide 组件名和尺寸(本块不用 lucide;像素箭头和字标给了完整 SVG)
- [x] logo 是完整 SVG 代码(4 个项目字标和像素箭头的 path 全文)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名命中 0,编号段落 8 个)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**100 / 100(22 / 22),量化达标**
  - 计分轮次:第 1 轮 95(手机端列数 2 ≠ 14:滑动按钮组是块级 flex,被当成第一个多列行 → 改成 `inline-flex`);第 2 轮 100;编译后 100;加宽屏 track-clip 后重打 100
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-grid.json / mobile-grid.json):`sections` 只留桌面 #5 / 手机 #3;`nav` 改成 `{ "present": false }`;色板、文字色、强调色、圆角、阴影、渐变改成用 extract.js 同一算法只在这一块里量的结果(底色 #f6f6f6 / #9e9e9e / #1b1b1b / #000000,文字 #636363 / #0e0e0e,强调 #f6f6f6,无圆角、无阴影、无渐变);`tokens.type` 里 h2 = 本块标题 120px / 400,h3 = 眉题 22px / 400,h1 / h4 / body / small / button 本块没有,设 null;按钮组为空(本块没有 28–72px 高的实底按钮);页面总高改为本块 926 + 上下 10vh = 1106。容器宽度保留整页的 1320px(这一块的内容宽也是 1320)
- 未比较项手量:本块没有 h1、正文段落和标准按钮;计数数字原站 52px / 预览 52px;标签 12px 两边一致;数据数字 20px、说明 12px 两边一致;卡片 383×345、间距 26px、首卡 x = 126 两边一致;滑动按钮 42×88、x = 19 两边一致;区块高 926 / 889(预览少了原站卡片下方约 37px 留白)
- 宽屏(只量不改):原站按视口等比放大,1920 标题 150px、卡片 500×430,2560 标题 190px、卡片 632×544;预览 1920 / 2560 保持 1320 容器居中、标题 120px、卡片 383×345,卡片滑轨用 track-clip 一直排到视口右缘。属于已知差异
- 交互:Next / Previous 滑轨 translateX -409px ↔ 0 正常;悬停卡片箭头由 0 → 25.2px 滑走、第二枚由 -25.2px → 0 滑入;语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 14 个虚构项目名);中文桌面和手机截图看过,标题两行不撑破卡片,无难看断行
- 动效:原站这一块 7 个元素滚动时从透明到可见(无位移,GSAP ScrollTrigger start「top 92%」);预览照做
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- 封面:1440×900、2 倍像素截图(页面下移 84px,让整块落在首屏)→ 1200×750 webp;脚本 make-cover.mjs 依赖本机 Chrome,云端会话里改用同参数的 playwright-core 截图
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture 本站目录,交接前整目录删除
