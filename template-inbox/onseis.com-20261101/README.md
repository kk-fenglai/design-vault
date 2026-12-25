# Fieldnote · Editorial Creative Studio Portfolio

来源:https://onseis.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-01,site-to-template(云端会话,Playwright 库直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Fieldnote · Editorial Creative Studio Portfolio` / `Fieldnote · 编辑感创意工作室作品集`,标签 `Light, Editorial, Monospace, Script accents, Image reel, Card stack, Bilingual EN/ZH` / `浅色, 编辑感, 等宽字体, 手写体点缀, 图片走带, 卡片堆叠, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

预约滚动条 + 固定透明导航 → 三栏文字首屏 + 手写体 CTA + 随指针漂移的图片走带 → 一句话引言 → 12 张作品的三栏网格(说明文字带 1px 墨线)→ 服务(左文 / 中图 / 右四组清单)→ 工作室(两侧文字 + 图章,中间 16:9 媒体)→ 可拖拽的客户评价卡片堆 → 案例(左文 / 右方图)→ 联系 CTA + 手绘插画走带 → 深色纹理页脚。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Plus Jakarta Sans / Lekton / Pinyon Script | 同名(都在 Google Fonts);中文标题 Noto Serif SC 500(编辑感),中文正文 Noto Sans SC 400,中文下等宽感用 0.08em 字距模拟 |
| 全站随视口缩放(Bricks 的 vw 单位:1920 宽时标题 23.04px、2560 宽时 30.72px) | 1440 及以下按像素值;1440 以上用 `zoom: var(--page-zoom)` 整页等比放大(1920 → 1.33×,2560 → 1.78×),页面高度 10212 / 13611 对原站 9590 / 12436 |
| 手机端保留三栏文字首屏并把标题缩到 9.75px | 手机端首屏改为单栏居中、标题 19.5px(可读性优先),其余区块跟原站一样折叠;页脚手机上改成上下一列(2026-12-25,原来三栏太窄,邮箱被切、压住「Services」) |
| 工作室视频(静音循环) | 16:9 静态图 + 55% 黑色静音角标 |
| GSAP + Lenis + Cuberto Mouse Follower | Lenis 保留(默认参数);走带、磁吸、光标跟随图、卡片堆用 motion/react + requestAnimationFrame 重写 |
| 9 张手绘小插画 | 9 个自己画的内联 SVG 线稿(叶子、瓶子、杯子、太阳、房子、仙人掌、邮票、窗、手) |
| 页脚蚀刻底纹 | 灰度草地照片 + rgba(33,33,33,.82) 叠加 |
| 两枚圆形图章 logo | 两个内联 SVG 圆章 |
| Font Awesome 社交图标 | Instagram / Pinterest / LinkedIn / Dribbble 内联 SVG + lucide Globe |
| 文案 | 全部重写(虚构工作室 Fieldnote、虚构客户与项目名),中文另写 |

## 素材来源

Unsplash 拦截了云端浏览器,图片改从 Lorem Picsum(同为 Unsplash 来源、可直接外链)挑选:

| 槽位 | 地址 | 作者 / 原图 |
|---|---|---|
| work-1 | https://picsum.photos/id/403/900/1200 | Sergey Zolkin — https://unsplash.com/photos/E0Spm6XXn2Y |
| work-2 | https://picsum.photos/id/26/1200/900 | Vadim Sherbakov — https://unsplash.com/photos/tCICLJ5ktBE |
| work-3 | https://picsum.photos/id/78/960/1200 | Paul Evans — https://unsplash.com/photos/CtkDsu4w-Rs |
| work-4 | https://picsum.photos/id/63/1360/800 | Justin Leibow — https://unsplash.com/photos/ZJsseAxEcqM |
| work-5 | https://picsum.photos/id/370/1200/1050 | Aleksi Tappura — https://unsplash.com/photos/PjH_BkzjxTA |
| work-6 | https://picsum.photos/id/195/1360/800 | Matthew Skinner — https://unsplash.com/photos/t05kfHeygbE |
| work-7 | https://picsum.photos/id/239/960/1360 | Coley Christine — https://unsplash.com/photos/GyvMk5pPDXI |
| work-8 | https://picsum.photos/id/326/900/1350 | Dominik Martin — https://unsplash.com/photos/JYFmYif4n70 |
| work-9 | https://picsum.photos/id/146/1200/1000 | Florian Klauer — https://unsplash.com/photos/GG0jOrmwqtw |
| work-10 | https://picsum.photos/id/123/960/1200 | Mark Doda — https://unsplash.com/photos/tS9hJOnmKK8 |
| work-11 | https://picsum.photos/id/73/900/1350 | Jon Eckert — https://unsplash.com/photos/umLpP7uCZs0 |
| work-12 | https://picsum.photos/id/384/1200/1200 | Griffin Keller — https://unsplash.com/photos/-mNvCsNlsSE |
| service | https://picsum.photos/id/209/640/800?grayscale | Martin Wessely — https://unsplash.com/photos/-FgZlbzZ0R8 |
| case | https://picsum.photos/id/295/1300/1300 | Olivia Henry — https://unsplash.com/photos/-_rYK0egLWE |
| studio(代替视频) | https://picsum.photos/id/202/1200/675 | Glen Carrie — https://unsplash.com/photos/xlAmGyZE7Zg |
| footer-texture | https://picsum.photos/id/72/1920/480?grayscale | Tyler Finck — https://unsplash.com/photos/Cs4QZdHrHt4 |
| 插画 ×9、图章 ×2 | 内联 SVG | 自绘 |

首屏走带复用 work-1 到 work-12。所有图片都在约 600px 宽下逐张看过:没有品牌标志、店招和可读文字(work-9 门牌上的数字「45」、work-1 打字机键帽上的字母不构成品牌)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-heading` / `--font-mono` / `--font-script`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(走带关键帧、墨线、两端对齐、淡入)
- [x] 每个素材位置都有完整地址("must be exactly this URL")或明确的占位说明(插画、图章、半隐藏的圆形标记都是完整 SVG)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(走带 72px/s + 视差 −0.15、磁吸 0.45 / 56px、光标跟随 lerp 0.15、卡片堆 spring 260/26、淡入 1s、滚动条 28s / 40s)
- [x] 所有图标都写了 lucide 组件名和尺寸(ChevronDown 12、Menu 20、VolumeX 16、Globe 20);品牌图标给完整 SVG
- [x] logo 是完整 SVG 代码(两枚图章、页脚圆形标记;字标是文字 wordmark)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

平板(2026-12-25 改):电脑排法从 1024 开始,768 到 1023 用手机的上下排,作品网格仍是 3 列。手机和平板的菜单按钮能打开:面板从顶栏底边往下排,点链接、再点按钮、Escape 都能关。案例区图片让出宽度,文字不压到图上。

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**85 / 100(55 / 65 项通过),结论:未达标(严格分)**。三轮分别为 75 → 83 → 85,第三轮后剩余项都是不该改的:
  1. 区块 #1(引言)列数 1 vs 2、手机端 #1 列数 2 vs 1:原站桌面和手机的判定互相矛盾(桌面判 1 列、手机判 2 列),两边版式一样(标题左、段落右),不按脚本改结构
  2. 区块 #4(工作室)角色 cta vs content、动效 有 vs 无:原站的 `<video>` 自带一个隐藏 input 和带过渡的控件,脚本因此判成 cta 且「有动效」;模板用静态图代替视频,不伪造 input
  3. 区块 #7(CTA)列数 2 vs 18:脚本取「第一个多列 flex」,原站先碰到一个 2 子元素的包裹层,模板先碰到 18 张插画的走带;版式一致
  4. 手机端 #0 列数 3 vs 24、h1 字号 9.75px vs 19.5px:原站手机端把三栏文字首屏整体缩到 9.75px,模板改成单栏 19.5px(原站手机端 h2 也是 19.5px),可读性优先
  5. 手机端 #11–#13:原站手机端拆成 14 个区块、模板的 extract 在手机端把作品网格拆成了 12 个单项(上限 14),后面的案例 / CTA / 页脚没被比到;真错位但无法用 `--mobile-map` 对上(模板那边没有采到对应区块)
  - 已修的:色板(黑色来自视频容器和 55% 静音角标,已对齐)、button 字号(下拉开关 9px)、作品网格 12 项(flex-wrap)、工作室三栏不等宽、页眉结构(固定条本身是 header)、页脚手机端三栏
  - 未比较项手量:标题 17.28px / 500、h3 15.84px、正文 16px、导航 14px、说明 12px 两边一致;主次按钮两边都没有带底色的按钮(手写体链接 20px / 18px 两边一致)
- 动效:原站滚动揭示 8 组(全是 opacity 0→1 fadeIn 1s)/ 预览 9 组 fade-in;悬停:导航 无 / 无;作品卡 400×400 光标跟随图 有 / 有(实测跟随到指针右下 24px,离开后隐藏);磁吸 CTA 原站 56px / 预览实测 35.6px(0.45 系数,120px 内);走带漂移原站 ≈72px/s / 预览 72–73px/s;卡片堆拖拽 实测拖过 120px 换到下一张
- i18n-check:1440 / 390 × en / zh 全部通过(品牌名、人名、邮箱放行);中文首屏、工作室区块、手机首屏截图无难看断行;手机端隐藏导航里的 CTA(首屏有同一个),避免挤压语言开关
- 肉眼对照 1440×900 / 390×844:区块顺序、留白节奏、三栏首屏、走带高度、网格列宽一致;1920 / 2560:整页等比放大后页面高度与原站差 6–9%
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos(+ fastly.picsum.photos 跳转)、cdn.jsdelivr.net(仅 lenis);编译后已无 cdn.tailwindcss.com;无控制台错误
- 禁用词计数:0;域名命中:仅本文件
- 临时文件清理:cleanup-temp.py 删除 8 张图片 + site-capture 目录,约 8.0 MB;挑图用的 Picsum 目录与对照表一并删除
- 封面:make-cover.mjs 的 1.5s 等待不够图片和字体加载,改用同规格(1440×900、2 倍、1200×750 webp)等 5s 后重截

**严格分 85,用户同意例外**(2026-11-02 看过在线预览后决定直接上传发布;剩余 WARN 为脚本判定假象或有意保留的可读性差异)。
