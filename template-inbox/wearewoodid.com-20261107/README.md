# Burlwood · Cream & Orange Engraved Trophy Shop

来源:https://wearewoodid.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、i18n-extract、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **电商**,标题 `Burlwood · Cream & Orange Engraved Trophy Shop` / `Burlwood · 米白橙色木质奖杯定制网店`,标签 `Cream & orange, Colour-block sections, Rounded photo hero, Price starburst stickers, Product grid & carousels, Bilingual EN/ZH` / `米白配橙, 色块轮换, 圆角大图首屏, 爆炸贴价格标, 商品网格与轮播, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

深棕 30px 促销条 → 100px 顶栏(24 栏网格:橙色「Make a trophy」+ 两个链接 / 居中字标 / 问答、搜索、深棕购物车按钮、EN / 中文;绝对定位,不吸顶)→ 首屏:左右留 45px 的圆角大图(高 `max(650px, 100vh − 250px)`,深棕 30% 遮罩)+ 底部居中 30px 标题、段落、橙色 / 白色两个按钮 + 右上橙色爆炸贴价格标(49 € / 划掉的 59 €)→ 69px 橙色走马灯(20s 线性)→ 57px 深棕倒计时条(两个橙色数字块 + 两个半透明小标签)→ 送礼指南:6 张 10px 圆角卡片三列(第三张深棕 + 「Best seller」爆炸贴,悬停上移 5px)→ 商品:10 张商品卡四列(白底 0.93 比例图框 + 自绘木块奖杯、悬停出现「Personalise」按钮、深棕 / 橙色胶囊标签、划线价、四色圆点)+ 橙色按钮 → 满宽深棕四步流程(01–04 + 自绘插画)→ 满宽橙色行动区(两张 198px 深棕链接卡,悬停变深橙)→ 为什么定制:三张 0.86 比例照片卡 + 居中白字 → 评价标题 → 11 张评价卡轮播(第三张橙色汇总卡,星级为方块★)→ 13 张照片轮播 → FAQ(825px 白色面板、7 行折叠)→ 85% 宽白色品牌故事块(文字 + 1.13 比例照片)→ 页脚(4 个保障图标、橙色走马灯、深棕面板:字标、4 个橙色圆形社交按钮、5 列链接、法务行、支付小徽章)。

手机 390:顶栏只留字标、橙色分类按钮(打开下拉面板)、搜索、图标购物车、EN / 中文;首屏文字移到图片上方(深棕字),按钮竖排,图片 380px;所有 24 栏子元素变单列;倒计时条标题在上、标签在下;轮播保持固定卡宽,用箭头切换。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 正文字体 General Sans(商业字体) | Manrope 400 / 500 / 700(映射表 General Sans → Manrope,几何感) |
| 标题字体 Melun High(商业展示字,表里没有) | Plus Jakarta Sans 800(按「圆润几何展示」挑最接近、有 800 字重的 Google 字体);原站 700,本模板 800 以接近其粗壮感 |
| 中文 | 气质表「粗体展示、运动」行:标题 Noto Sans SC 900,正文 Noto Sans SC 400 / 500 / 700;中文标题行高 1.3,h1 `word-break: keep-all` 避免单字断行 |
| 首屏开箱实拍照(带品牌包装) | Picsum 捆扎包裹照片 + 深棕 30% 遮罩 + 自绘橙色爆炸贴价格标 |
| 木质奖杯 / 地图刻纹商品图(原站产品) | 自绘 SVG 浅木色木块(三面体 + 底座色带 + 线条路线 + 刻字短线),10 条不同路线 × 4 种底座色 |
| 四步流程的产品动图 | 自绘 SVG:路线选择、数据滑杆、刻字木块、底座色板 |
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
| 首屏(捆扎包裹、老照片) | `https://picsum.photos/id/998/1600/800` | Joanna Kosinska — https://unsplash.com/photos/B6yDtYs2IgY |
| 为什么定制 01(山谷徒步者) | `https://picsum.photos/id/177/800/930` | Danka & Peter — https://unsplash.com/photos/tvicgTdh7Fg |
| 为什么定制 02(木板与厨具) | `https://picsum.photos/id/490/800/930` | Todd Quackenbush — https://unsplash.com/photos/x5SRhkFajrA |
| 为什么定制 03(海滩父子) | `https://picsum.photos/id/1001/800/930` | Danielle MacInnes — https://unsplash.com/photos/1DkWWN1dr-s |
| 品牌故事(木工台上的老工具) | `https://picsum.photos/id/491/1210/1070` | Todd Quackenbush — https://unsplash.com/photos/IClZBVw5W5A |
| 照片轮播 1 登山靴 | `https://picsum.photos/id/455/840/830` | Amanda Sandlin — https://unsplash.com/photos/4F1ijaoCTlg |
| 照片轮播 2 独木舟 | `https://picsum.photos/id/1011/840/830` | Roberto Nickson — https://unsplash.com/photos/7BjmDICVloE |
| 照片轮播 3 云海 | `https://picsum.photos/id/685/840/830` | Joshua Earle — https://unsplash.com/photos/Dwheufds6kQ |
| 照片轮播 4 日落跳跃 | `https://picsum.photos/id/770/840/830` | Joshua Earle — https://unsplash.com/photos/s00F6-W_OQ8 |
| 照片轮播 5 公园行走 | `https://picsum.photos/id/858/840/830` | Taylor Jacobs — https://unsplash.com/photos/J1EM-LnV-Eg |
| 照片轮播 6 木地板 | `https://picsum.photos/id/307/840/830` | Keith Misner — https://unsplash.com/photos/h0Vxgz5tyXA |
| 照片轮播 7 田野野花 | `https://picsum.photos/id/64/840/830` | Alexander Shustov — https://unsplash.com/photos/AHBiSKaENwc |
| 照片轮播 8 瀑布 | `https://picsum.photos/id/1035/840/830` | Jared Erondu — https://unsplash.com/photos/j4PaE7E2_Ws |
| 照片轮播 9 山间河流 | `https://picsum.photos/id/1044/840/830` | Steve Carter — https://unsplash.com/photos/Ixp4YhCKZkI |
| 照片轮播 10 草丛与狗 | `https://picsum.photos/id/1012/840/830` | Scott Webb — https://unsplash.com/photos/uAgLGG1WBd4 |
| 照片轮播 11 花岗岩峭壁 | `https://picsum.photos/id/1043/840/830` | Christian Joudrey — https://unsplash.com/photos/mWRR1xj95hg |
| 照片轮播 12 峡湾 | `https://picsum.photos/id/1015/840/830` | Alexey Topolyanskiy — https://unsplash.com/photos/-oWyJoSqBRM |
| 照片轮播 13 草地金光 | `https://picsum.photos/id/65/840/830` | Alexander Shustov — https://unsplash.com/photos/2FrX56QL7P8 |
| 10 款商品木块、4 张步骤插画、价格爆炸贴、Best seller 贴、logo | 内联 SVG(自绘,只有几何图形) | — |
| 图标 | lucide | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。每张都按 600px 宽逐张看过:没有品牌标志、店招或可读文字;491 的圆形卷尺上有极小的标签,600px 下不可读,保留。看过后弃用的:431(小票文字可读)、527(管件法兰上有字)、1059(海报文字可读)、103 / 662(帆布鞋品牌特征)、201(笔记本和鼠标品牌)、839(自行车车架品牌字)、1036(帐篷上有字)、1060(背景有招牌)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react),并提到 EN / 中文 切换
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(走马灯、语言按钮、中文排版规则、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly this URL");自绘图在第 4 段给出完整 SVG 和 `trophy()` / `starburst()` 规则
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
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 圆角照片首屏 + 价格贴 + 走马灯)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图
