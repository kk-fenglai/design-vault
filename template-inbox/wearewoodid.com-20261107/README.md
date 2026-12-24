# Burlwood · Cream & Orange Engraved Trophy Shop

来源:https://wearewoodid.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、i18n-extract、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **电商**,标题 `Burlwood · Cream & Orange Engraved Trophy Shop` / `Burlwood · 米白橙色木质奖杯定制网店`,标签 `Cream & orange, Colour-block sections, Rounded photo hero, Price starburst stickers, Product grid & carousels, Bilingual EN/ZH` / `米白配橙, 色块轮换, 圆角大图首屏, 爆炸贴价格标, 商品网格与轮播, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

深棕 30px 促销条 → 100px 顶栏(24 栏网格:橙色「Make a trophy」+ 两个链接 / 居中字标 / 问答、搜索、深棕购物车按钮、EN / 中文;绝对定位,不吸顶)→ 首屏:左右留 45px 的圆角大图(高 `max(650px, 100vh − 250px)`,深棕 30% 遮罩)+ 底部居中 30px 标题、段落、橙色 / 白色两个按钮 + 右上橙色爆炸贴价格标(49 € / 划掉的 59 €)→ 69px 橙色走马灯(20s 线性)→ 57px 深棕倒计时条(两个橙色数字块 + 两个半透明小标签)→ 送礼指南:6 张 10px 圆角卡片三列(第三张深棕 + 「Best seller」爆炸贴,悬停上移 5px)→ 商品:10 张商品卡四列(0.93 比例图框铺满对应赛事的场景照片、悬停出现「Personalise」按钮、深棕 / 橙色胶囊标签、划线价、四色圆点)+ 橙色按钮 → 满宽深棕四步流程(01–04 + 圆角照片)→ 满宽橙色行动区(两张 198px 深棕链接卡,悬停变深橙)→ 为什么定制:三张 0.86 比例照片卡 + 居中白字 → 评价标题 → 11 张评价卡轮播(第三张橙色汇总卡,星级为方块★)→ 13 张照片轮播 → FAQ(825px 白色面板、7 行折叠)→ 85% 宽白色品牌故事块(文字 + 1.13 比例照片)→ 页脚(4 个保障图标、橙色走马灯、深棕面板:字标、4 个橙色圆形社交按钮、5 列链接、法务行、支付小徽章)。

手机 390:顶栏只留字标、橙色分类按钮(打开下拉面板)、搜索、图标购物车、EN / 中文;首屏文字移到图片上方(深棕字),按钮竖排,图片 380px;所有 24 栏子元素变单列;倒计时条标题在上、标签在下;轮播保持固定卡宽,用箭头切换。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 正文字体 General Sans(商业字体) | Manrope 400 / 500 / 700(映射表 General Sans → Manrope,几何感) |
| 标题字体 Melun High(商业展示字,表里没有) | Plus Jakarta Sans 800(按「圆润几何展示」挑最接近、有 800 字重的 Google 字体);原站 700,本模板 800 以接近其粗壮感 |
| 中文 | 气质表「粗体展示、运动」行:标题 Noto Sans SC 900,正文 Noto Sans SC 400 / 500 / 700;中文标题行高 1.3,h1 `word-break: keep-all` 避免单字断行 |
| 首屏开箱实拍照(带品牌包装) | Unsplash 橙色晨光里的山脊徒步者(取照片下半部,人物在标题上方)+ 深棕 30% 遮罩 + 自绘橙色爆炸贴价格标 |
| 木质奖杯 / 地图刻纹商品图(原站产品) | 每款赛事配一张对应场景的 Unsplash 照片(海滨步道、山脊、河岸、峡谷、火山坡、老城夜巷……),铺满图框。免费图库里找不到成套、不带文字和品牌的木质奖杯商品照,所以没有用奖杯照片 |
| 四步流程的产品动图 | 4 张 Unsplash 照片:茶园里的弯路、看运动手表、铅笔在木板上画线、三抹颜料 |
| 原站 logo | 自绘橙色圆角方块 + 白色折线标 + 小写字标 burlwood |
| 第三方评价平台评分、运动 App 兼容徽标、支付品牌标 | 方块星级(纯文字★)、「Works with any GPX file」、通用 lucide 图标徽章 |
| 原站 emoji 图标(分类卡、倒计时、标签) | lucide 图标(Footprints、Mountain、Sparkles、Bike、Backpack、Gift、Package) |
| 原站法语文案、真实赛事名、价格 | 全部重写:虚构赛事(Harbour City、Ridgeback、Canyon Rim……)、49 € / 39 € 价格、虚构评价人;英文为主,另写中文 |
| interaction-probe 报的「反向鼠标视差」 | 只是保障走马灯自己在动(factor 恒定、作用于走马灯列表),不是视差,未做 |
| 原站轮播(评价、照片)的拖拽 | 箭头 + 底部短横点切换,0.5s easeOut 平移 |

需要选择时按「最接近原站」定:标题字重 800(原站视觉更粗)、首屏高度跟随视口(原站 1920 宽时 830px)、价格写成「49 €」欧式写法(原站卖欧洲)。

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏(橙色晨光里的山脊徒步者) | `https://images.unsplash.com/photo-1682686578615-39549501dd08?w=1600&h=800&q=80&auto=format&fit=crop&crop=bottom` | NEOM — https://unsplash.com/photos/a-person-standing-on-top-of-a-mountain-nMzbnMzMjYU |
| 商品 1 自定义路线(俯瞰林间弯路) | `https://images.unsplash.com/photo-1670876639828-7658ec6257ab?w=700&h=752&q=80&auto=format&fit=crop` | Felipe Dias — https://unsplash.com/photos/a-winding-road-in-the-middle-of-a-lush-green-forest-R6_-kCLOWdI |
| 商品 2 Harbour City(海滨步道跑者) | `https://images.unsplash.com/photo-1721448288613-7ae076ab03d7?w=700&h=752&q=80&auto=format&fit=crop` | Kate Trysh — https://unsplash.com/photos/a-man-walking-down-a-sidewalk-next-to-palm-trees-gEzeai8Rq_g |
| 商品 3 Ridgeback(金色山脊) | `https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?w=700&h=752&q=80&auto=format&fit=crop` | Kalen Emsley — https://unsplash.com/photos/woman-walking-on-pathway-on-top-of-hill-at-golden-hour-7bwQXzbF6KE |
| 商品 4 River Loop(石桥与河岸) | `https://images.unsplash.com/photo-1724839257410-2bcb69f0c54f?w=700&h=752&q=80&auto=format&fit=crop` | Gabriella Clare Marino — https://unsplash.com/photos/people-are-walking-along-a-path-next-to-a-river-ACZ6QlgdUVs |
| 商品 5 Northgate(林荫大道上的马拉松) | `https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=700&h=752&q=80&auto=format&fit=crop` | Mārtiņš Zemlickis — https://unsplash.com/photos/people-running-on-road-during-daytime-NPFu4GfFZ7E |
| 商品 6 Canyon Rim(红色峡谷) | `https://images.unsplash.com/photo-1511389571644-a2550b195566?w=700&h=752&q=80&auto=format&fit=crop` | Brian Erickson — https://unsplash.com/photos/two-person-running-through-the-field-FjgQIivGkzo |
| 商品 7 Lakeshore(水边跑者) | `https://images.unsplash.com/photo-1639137063075-8cb2411a98d1?w=700&h=752&q=80&auto=format&fit=crop` | Freguesia de Estrela — https://unsplash.com/photos/a-bridge-over-a-body-of-water-YjkJyMf3O5k |
| 商品 8 Volcano Island(火山坡小路) | `https://images.unsplash.com/photo-1673219498597-45ae8b13cc9a?w=700&h=752&q=80&auto=format&fit=crop` | Phil Mono — https://unsplash.com/photos/a-view-of-a-mountain-from-a-distance-3PW-GSg0OHk |
| 商品 9 Old Town Night(老城夜巷) | `https://images.unsplash.com/photo-1617703007251-41a597e1a711?w=700&h=752&q=80&auto=format&fit=crop` | Parastoo Maleki — https://unsplash.com/photos/person-in-black-coat-walking-on-hallway-HAx2Dk5WuIY |
| 商品 10 Capital(街头跑者,动态模糊) | `https://images.unsplash.com/photo-1759674915081-b38844dbb613?w=700&h=752&q=80&auto=format&fit=crop` | Pierre-Antoine FRANCK — https://unsplash.com/photos/runners-race-on-a-street-with-buildings-behind-u7-4f6NlGtw |
| 步骤 01(茶园里的弯路) | `https://images.unsplash.com/photo-1628918098760-471c0fad230c?w=500&h=550&q=80&auto=format&fit=crop` | Navi — https://unsplash.com/photos/aerial-view-of-green-trees-and-river-vL0F-1-pruk |
| 步骤 02(看运动手表) | `https://images.unsplash.com/photo-1692261080237-f09795811d7c?w=500&h=550&q=80&auto=format&fit=crop` | Audrey Langlois — https://unsplash.com/photos/a-man-in-a-yellow-jacket-holding-a-compass-Li5pdWsfpyY |
| 步骤 03(铅笔在木板上画线) | `https://images.unsplash.com/photo-1659930087003-2d64e33181f7?w=500&h=550&q=80&auto=format&fit=crop` | Craft Kitties — https://unsplash.com/photos/person-marking-wooden-board-with-pencil-GfYA6q5ESLI |
| 步骤 04(三抹颜料) | `https://images.unsplash.com/photo-1554757388-29a2a86ef02f?w=500&h=550&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.5` | Ashley West Edwards — https://unsplash.com/photos/four-green-blue-and-pink-paints-usUA4BT_JiU |
| 为什么定制 01(山脊小路) | `https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=800&h=930&q=80&auto=format&fit=crop` | Joel & Jasmin Førestbird — https://unsplash.com/photos/person-hiking-above-mountain-overlooking-river-znoL1m6MD_k |
| 为什么定制 02(木搁板摆件) | `https://images.unsplash.com/photo-1612152661182-8d6c5e568c94?w=800&h=930&q=80&auto=format&fit=crop` | Fig & Rosewood — https://unsplash.com/photos/brown-wooden-table-decor-on-white-wooden-shelf-CIHvutNMN1M |
| 为什么定制 03(牛皮纸礼盒) | `https://images.unsplash.com/photo-1764764138818-0b22ab4d4023?w=800&h=930&q=80&auto=format&fit=crop` | Raymond Petrik — https://unsplash.com/photos/gift-box-wrapped-with-twine-and-festive-greenery-l6A1CggyaS4 |
| 照片轮播 1 雪山越野跑 | `https://images.unsplash.com/photo-1498581444814-7e44d2fbe0e2?w=840&h=830&q=80&auto=format&fit=crop` | Brian Metzler — https://unsplash.com/photos/man-in-white-shirt-and-blue-shorts-running-on-brown-ground-between-green-grass-during-daytime-nmWQ2SKvj5M |
| 照片轮播 2 雨后山路骑行 | `https://images.unsplash.com/photo-1687860910109-fb6c7a6c8a6b?w=840&h=830&q=80&auto=format&fit=crop` | CLEMENT Ader — https://unsplash.com/photos/a-man-riding-a-bike-down-a-rain-soaked-road-d2MQU7RcckY |
| 照片轮播 3 雾谷徒步 | `https://images.unsplash.com/photo-1573072738379-7c640e17ac4e?w=840&h=830&q=80&auto=format&fit=crop` | Nina Luong — https://unsplash.com/photos/two-men-standing-near-cliff-during-daytime-dy4QG5c5xWQ |
| 照片轮播 4 逆光山顶 | `https://images.unsplash.com/photo-1578592391689-0e3d1a1b52b9?w=840&h=830&q=80&auto=format&fit=crop` | Kristjan Kotar — https://unsplash.com/photos/four-person-on-mountain-during-daytime--h15p84GY5k |
| 照片轮播 5 荒漠跑者 | `https://images.unsplash.com/photo-1665502089396-0f5b9864bf1d?w=840&h=830&q=80&auto=format&fit=crop` | Mario Verduzco — https://unsplash.com/photos/a-man-running-in-the-desert-JzU-76CjAaQ |
| 照片轮播 6 日出骑行 | `https://images.unsplash.com/photo-1710170600984-54bedde3bd04?w=840&h=830&q=80&auto=format&fit=crop` | Kirsten Frank — https://unsplash.com/photos/a-person-riding-a-bike-down-a-road-GEFJy-Jqtj4 |
| 照片轮播 7 岩脊攀登 | `https://images.unsplash.com/photo-1605548109944-9040d0972bf5?w=840&h=830&q=80&auto=format&fit=crop` | Sylvain Mauroux — https://unsplash.com/photos/2-men-hiking-on-mountain-during-daytime-WI8phMvAEMI |
| 照片轮播 8 花草甸跑者 | `https://images.unsplash.com/photo-1560354892-75d8f5d0b5e9?w=840&h=830&q=80&auto=format&fit=crop` | Brian Erickson — https://unsplash.com/photos/man-running-in-a-grassy-field-ukqBUIYk6zM |
| 照片轮播 9 松林碎石路 | `https://images.unsplash.com/photo-1632050592122-6b730e1ac63f?w=840&h=830&q=80&auto=format&fit=crop` | Axel Brunst — https://unsplash.com/photos/a-man-riding-a-bike-down-a-dirt-road-zYMXTb-KoSA |
| 照片轮播 10 岩石上的徒步者 | `https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=840&h=830&q=80&auto=format&fit=crop` | Lucas Clara — https://unsplash.com/photos/man-with-red-backpack-standing-on-cliff-facing-mountains-under-white-sky-during-daytime-hvPB-UCAmmU |
| 照片轮播 11 草坡山脊跑者 | `https://images.unsplash.com/photo-1530143311094-34d807799e8f?w=840&h=830&q=80&auto=format&fit=crop` | Alessio Soggetti — https://unsplash.com/photos/man-running-on-the-mountain-GYr9A2CPMhY |
| 照片轮播 12 过弯的骑行者 | `https://images.unsplash.com/photo-1615845522846-02f89af04c2e?w=840&h=830&q=80&auto=format&fit=crop` | Jack Delulio — https://unsplash.com/photos/man-in-black-jacket-riding-bicycle-on-road-during-daytime-oro0KHgeQ_g |
| 照片轮播 13 面朝雪山 | `https://images.unsplash.com/photo-1504025468847-0e438279542c?w=840&h=830&q=80&auto=format&fit=crop` | Brian Erickson — https://unsplash.com/photos/man-running-on-edge-near-mountain-XFneC_rHR48 |
| 品牌故事(窗边的木工台) | `https://images.unsplash.com/photo-1788296817269-8df0458ab799?w=1210&h=1070&q=80&auto=format&fit=crop` | HENG YIN — https://unsplash.com/photos/woodworking-tools-on-workshop-workbench-KKY0GrQPqVo |
| 价格爆炸贴、Best seller 贴、logo | 内联 SVG(自绘,只有几何图形) | — |
| 图标 | lucide | ISC |

照片均为 Unsplash License,直接用 `images.unsplash.com` 外链,每张按槽位比例带 `w`、`h`、`fit=crop` 参数(首屏另加 `crop=bottom`,步骤 04 加焦点参数,让三抹颜料完整入画)。2026-11-13 全部重选:每张都按 600px 宽逐张看过,没有品牌标志、店招或可读文字。看过后弃用的:终点线和奖牌类照片(赞助商横幅、号码布、奖牌上的赛事名)、木质奖杯 / 刻字木牌类(几乎都带文字或品牌)、一张短裤上有字的跑者腿部特写、一张骑行服背后有品牌字的、一组油漆罐(罐身有残字)、一张跑者被裁到画面边缘的。首屏照片的作者是 Unsplash 上的机构账号 NEOM,同样是 Unsplash License。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react),并提到 EN / 中文 切换
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(走马灯、语言按钮、中文排版规则、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly this URL");自绘图只剩 logo 和 `starburst()`,规则在第 4 段
- [x] 每个区块都有容器类名、布局类名、内容原文(共用类名串在第 3 段定义一次,各段按名引用)
- [x] 所有动画都有具体参数(图片淡入 0.1s easeOut、走马灯 20s linear、卡片上移 5px 300ms、按钮 150ms、轮播 0.5s easeOut、FAQ 图标旋转 200ms;每段写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0;一条评价原文含 beautiful,已改写)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 prompt.md 一一对应;中文字典 238 条,prompt / App / preview 三处一致)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(101 / 101 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站无吸顶、无钉屏)
  - 各轮:98(容器宽度读成 1350、商品区被划线价文本误判为 pricing)→ 100(网格外层改成内边距包裹 + 1680px 容器;划线价与现价之间加读屏用「now」)→ 100(编译后)→ 100(首屏改为跟随视口高度后重新编译重打)
  - 对比项:色板(页面 #fff5e9,背景 #ffffff / #201100 / #ff6500,文字 #201100 / #ffffff,强调 #d9d9d9 / #ff6500)、字号阶梯(h1 30 / h2 30 / h3 24 / body 12 / small 10 / button 14)、容器 1680px、页面总高 9465 vs 9033、导航 130px absolute 7 个链接无模糊、13 个区块的角色(nav、hero、features、grid、features、content×4、other、faq、content、footer)/ 列数(24、2、24、24、24、24、24、24、11、13、24、2、24)/ 高度 / 卡片数 / 动效、主次按钮 40px / 5px / #201100 与 #ff6500 / 有悬停、最常用圆角 10px、阴影(原站与预览都只有透明的 inset 阴影)、无渐变、手机端导航不报菜单按钮、手机 #0 #2 #6 #7 #8 #10 #11 #12 #13 列数、手机 h1 30px
- 未比较项:无(按钮、h1 都在计分里)。手量补充:首屏标题 30px / 36px,两边都在照片底部居中两行
- 滚动揭示:原站 10 组,全是图片 opacity 0 → 1、0.1s;预览所有图片同参数淡入,没有加位移类入场动画
- 交互实测:EN / 中文 → `html[lang=zh-CN]`、`<title>` 变中文、`localStorage.lang=zh`、刷新后仍是中文、切回 EN 还原;手机分类按钮打开 / 关闭下拉面板;FAQ 展开 / 收起;评价轮播点「下一条」从 -88px 移到 -413px;商品卡悬停出现「Personalise」;按钮悬停变色(样式表读到 hover 规则)
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 burlwood / Burlwood、GPX、3D Secure、TA、评价人名);剩下的「now / 现价 超出」提示是读屏专用的 sr-only 文字,属正常。中文首屏、送礼指南 + 商品密集区、页脚截图都看过:h1 加 keep-all 后在逗号处换行,页脚保障文案缩短后不再单字断行
- 字体实测:document.fonts 里 Manrope 400/500/700、Plus Jakarta Sans 800、Noto Sans SC 400/500/700/900 均为 loaded,h1 计算字体是 Plus Jakarta Sans
- 手机 390 并排:原站和预览首屏都是「字标 + 三个方形按钮 → 大标题 → 段落 → 竖排按钮 → 圆角照片 + 价格贴 → 橙色走马灯」;中段(分类卡单列、商品单列)和页脚看过,无横向溢出(scrollWidth 390),按钮文字不折行
- 宽屏:原站 1920 / 2560 首屏图 1590×830、页面约 9.9k px;本模板首屏 1680×830(容器上限 1680px)、页面 9591px。首屏高度两边一致,宽度差 90px 记录在此
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 换图后;此前是 picsum.photos);编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 圆角照片首屏 + 价格贴 + 走马灯)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图

## 素材更新(2026-11-13)

- 原因:19 张 Lorem Picsum 照片在用户的网络下全部打不开(首屏、三张照片卡、照片轮播、品牌故事都是灰块),10 款商品又是同一个自绘木块换底色,用户认为素材不过关,要求全部重换并把图补齐
- 换法:32 个图片位置全部换成 Unsplash 直链——首屏 1、商品 10、步骤 4、为什么定制 3、照片轮播 13、品牌故事 1。商品图框加 `overflow-hidden`,照片 `absolute inset-0 size-full object-cover` 铺满;步骤图加 `rounded-[10px] object-cover`;其余位置只换地址和 alt
- 删掉的代码:`svgUri()`、`trophy()`、`BASES`、`STEP_SVGS` 和商品数据里的 `base` / `route`(App.tsx、prompt.md 第 4 段同步);新增 `U(id, w, h)` 拼地址
- alt:28 条(步骤图 alt 仍为空)全部重写,App.tsx、preview.html、prompt.md 三处中文字典同步
- 验证:1440 宽下 32 张图全部加载(懒加载的强制加载后复查,0 张失败),外部请求只有 fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com,无控制台错误;切到中文后 28 条 alt 没有残留英文;390 宽下同样 32 张加载、无横向溢出(scrollWidth 375);i18n-check 报的只有评价人名(首次验收时放行过)和读屏用的 now / 现价;App.tsx `tsc --strict --noUnusedLocals` 0 错误;封面按新首屏重新生成
- 没重跑的:compare.js(原站采集数据在首次验收后已清理;这次没有动颜色、字号、间距和区块结构)

## 上传记录

- 2026-11-13 用户验收换图后的版本,要求发布。Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published),id `195bc9f927cf`,https://design-vault-chi.vercel.app/t/195bc9f927cf ;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 144056 字节、封面 45634 字节,与本地一致;线上预览里图片都是 images.unsplash.com,没有 picsum;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 95 个条目

