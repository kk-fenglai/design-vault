# Hotta Lotta · Badge-Grid Hot Sauce Brand Page

来源:https://peppasauce.love/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check 用改了启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

> **状态:未达标(严格分 98 / 100,按序号)**。唯一的 WARN 是色板「文字色 2」:原站读到 `#0000ee`,这是它一个视觉隐藏(`u-vhide`)的「CHECK OUT」链接没写样式时的浏览器默认蓝,页面上看不见;本模板不为凑分加一个蓝色隐藏文字,所以这一项保留 WARN。色板属于关键项,compare.js 结论为「未达标」,上传前需要你决定是否按例外处理。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **zip**,选 `preview.zip`(index.html + assets/bottle.webp,后台自动解压;单传 preview.html 会缺酱瓶图)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **餐饮**,标题 `Hotta Lotta · Badge-Grid Hot Sauce Brand Page` / `Hotta Lotta · 徽章格子拼贴的辣酱品牌单页`,标签 `Navy & cream two-color, Outlined 72px-radius badges, 576px condensed display type, Scroll-linked marquee strips, Sticky 3D-rendered bottle, Bilingual EN/ZH` / `藏青米白双色, 72px 圆角描边徽章, 576px 窄体粗大写, 随滚动走马灯条, 钉住的 3D 渲染酱瓶, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

全页只有深藏青 #141329 / #151329 和米白 #feeee2 两种 CSS 颜色(插画多一个灰 #8b8ca6,酱红 #c9542a 只在酱瓶标签图里),所有尺寸都写成 vw(1440 下 1vw = 14.4px),和原站一样整页随窗口等比缩放。顺序:

「SHOP NOW ✦」走马灯条(5vw 高,Anton 3.5vw,全站 10 条,方向交替)→ 首屏三联(22vw 文字卡:h1 3.5vw + 2.5vw 大写正文 / 47vw 环形徽章:双椭圆 + textPath 环字「HOTTA LOTTA」「BLAZING ISLAND PEPPER SAUCE」+ 六个圆形印章 / 22vw 分栏卡:「ISLAND HOT SAUCE」+ 火焰 + 「3,100 SHU」)→ 走马灯 → 「A TASTE OF CALDERA」描边框(外框 5vw 圆角 + 内方框,四边滚动边条「WHERE IS CALDERA ✦」,四角六芒星印章,17vw 标题压在灰色虚构岛屿剪影上,下接 2.5vw 正文)→ 三行好搭配(EGGS / WINGS / BRISKET,17vw 大字 + 2vw 三行小字 + 12vw lucide 图标,左右交替滑动)→ 三联(「PASSED DOWN BY HAND」/ 太阳 + 辣椒装饰徽章 / 「STONE GROUND」+ 石臼)→ 40vw「FEARLESS」双行 + 4vw「ONLY FOR THE」→ 「SWEET MEETS FIRE」描边框(火焰印章、灰辣椒剪影)→ 三行坏搭配(CANDY / POPCORN / SORBET)→ 三联(「JUST GRAB A BOTTLE」/ 环形徽章,酱瓶最终落在这里 / 「FAIR WARNING」+ 蛇 + 「IT BITES BACK」)→ 圆角描边页脚(Titan One 字标 + 三个链接)→ 走马灯。

动效全部跟着滚动走,没有淡入揭示、没有悬停:走马灯和边条按 `scrollY × 0.085`(边条 0.06)取模横移;食材行在穿过视口时从 −25vw 滑到 −5vw / −45vw;末尾环形徽章进入时 scale 0.9 → 1;酱瓶 `sticky top-[1vw]`(60vw 高),随页面进度在 0 / 34 / −30 / 26 / −34 / 0vw 之间摆动,最后落进末尾徽章。另有 1.4s 火焰加载页(0.6s 淡出)和 7.6vw 圆盘光标(lerp 0.18 跟随,内部五行「SHOP NOW ✦」循环)。EN / 中文 开关固定在右下角。手机端三联拆成「95vw 徽章 + 两列卡片」,酱瓶改为静态放在首尾两个徽章里,边框加宽到 8vw。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Obviously(自托管商业窄体粗大写,标题 50.4 / 64.8 / 187.2 / 244.8 / 576px) | **Anton**(Google Fonts 里宽度最接近的窄体粗大写:244.8px 下「EGG」原站约 355px,Anton 约 330px;Bebas Neue 偏细偏窄,Big Shoulders 偏几何,Oswald 偏宽)。Anton 只有一个字重,声明 700 并加 `font-synthesis: none`,不会被伪加粗 |
| 字体 Vulf Sans(正文 36px / 28.8px,全大写) | **Archivo** 400 / 700,`text-transform: uppercase`;Archivo 比 Vulf 宽,两张文字卡的正文缩短到约 100–115 个字符才放得下 |
| logo 图片(圆胖衬线字标,环形字和页脚长字标都是 SVG 图) | **Titan One** 排出来的 SVG textPath 环字和页脚字标 |
| 中文字体 | 标题 **ZCOOL QingKe HuangYou**(粗体展示 / 海报气质 → 映射表第三行「窄长字可用」,和 Anton 一样瘦高),正文 **Noto Sans SC**;两行大标题中文改 10.5vw / 行高 1.3,40vw 巨字中文 30vw。`CSS.getPlatformFontsForNode` 实测中文标题用 ZCOOL QingKe HuangYou、正文用 Noto Sans SC,英文用 Anton / Archivo / Titan One |
| 产品瓶照片(sticky,全程跟随) | 自己用 three.js 渲染的写实酱瓶(透明背景 WebP 640×2400,和原 SVG 同样 160:600 画框):透明玻璃、深红酱汁、瓶颈留一截空气、柔光箱长条高光、藏青螺纹瓶盖印米白圆圈水滴、绕瓶身的米白纸标签(Titan One「HOTTA LOTTA」、Anton「PEPPER SAUCE」);同样 sticky 并左右摆动、落进末尾徽章,加 CSS 投影 |
| 人物肖像线描 | 不画人:太阳光芒 + 辣椒的装饰 SVG |
| 圭亚那地图剪影 / 辣椒剪影 | 虚构岛国「Caldera」的岛屿剪影、自绘辣椒剪影 |
| 鸡蛋 / 鸡 / 牛 / 薄荷 / 覆盆子 / 麦片插画,手摇磨、蛇插画 | lucide `Egg`、`Drumstick`、`Beef`、`Candy`、`Popcorn`、`IceCreamCone`(描边 + 灰填充);石臼、蛇自绘 SVG |
| 徽章角落的星 / 火焰 / 水滴 / 月亮 | lucide `Sparkle`、`Star`、`Flame`、`Droplet`、`Moon` 的路径填充;边框四角用自绘六芒星 / 火焰印章 |
| 加载页(火焰 + 温度 + 两行字,约 4–5 秒) | 同结构,缩短为 1.4s + 0.6s 淡出(预览和封面不至于停在加载页) |
| 圆形光标(内含滚动的 BUY NOW 行) | 7.6vw 藏青圆盘 + 米白描边 + 五行循环「SHOP NOW ✦」,只在精细指针设备上出现 |
| 文案 | 全部重写:虚构品牌 Hotta Lotta、虚构产地 Caldera、虚构工作室 Northwind Studio;食材词、标签、正文、页脚都换掉,中文另写;品牌名保持英文 |

本模板的判断(选最接近原站的做法):原站没有导航栏,语言开关放在右下角固定的描边胶囊里(样式跟随站内描边语言);原站购买弹窗、购物车不做,走马灯条整条是 `href="#"` 的链接。

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| 酱瓶(`assets/bottle.webp`) | three.js r169 渲染(自建模型、贴图和灯光,标签是虚构品牌) | 自制 |
| 环形徽章、太阳辣椒徽章、火焰、岛屿、辣椒、石臼、蛇、六芒星 | 内联 SVG(自绘) | — |
| 图标 | lucide(Sparkle、Star、Flame、Droplet、Moon、Egg、Drumstick、Beef、Candy、Popcorn、IceCreamCone) | ISC |

页面没有任何照片或外部图片。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / display / ring`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(frame 伪元素外框、边条 / 印章定位、光标循环、加载页火焰、语言按钮)
- [x] 每个素材位置都有明确说明(全部是给出完整代码的内联 SVG 或 lucide 图标,无外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(走马灯系数 0.085 / 0.06、食材行 −25vw → −5 / −45vw、徽章 0.9 → 1、酱瓶七段路径、加载页 1.4s + 0.6s、光标 lerp 0.18 / spring 400·40、光标行 3s)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(环形徽章;酱瓶标签在渲染图里,prompt.md 写明了标签文字和字体)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- **2026-11-05 加平滑滚轮(用户觉得鼠标下滑太快):** 原站没有平滑滚动,按用户要求加了自写的滚轮缓动:每格滚动距离 ×0.55,lerp 0.09 缓到位;键盘、拖滚动条、触屏保持原生,开启「减少动态效果」时不启用。实测滚 5 格 deltaY 100:原生 500px,现在共 275px,约 1 秒缓停;PageDown 仍是原生(一次约 790px);键盘后再滚轮从当前位置接着走,不回跳;页底不越界;无脚本错误。只改了运行时行为,compare.js 和 i18n-check 量的是静态布局和文字,不受影响

- **2026-11-04 复核:100 / 100(61 / 61,按序号),量化达标。** 第一次验收的唯一 WARN(原站文字色 #0000ee)查明是采集脚本的 bug:extract.js 把一个视觉隐藏的无障碍链接(1px、clip 成 0、未设样式所以显示浏览器默认蓝)也算进了文字色。已修 extract.js(跳过 sr-only / visually-hidden 元素),用修过的脚本重新采集原站和预览,其余项目不变,色板全部 PASS。下面是第一次验收的原始记录。
- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**98 / 100(61 / 62 项通过),结论:未达标**——唯一 WARN 是色板「文字色 2」(原站 `#0000ee`,见文首说明;它是关键项,所以即使总分 ≥ 98 也判未达标)。各轮:64(第一版:Caldera 框的两个块没带 `*-section` 类名,桌面端区块整体错位;手机端徽章因 `order-2` 在 `contents` 下跑到页尾)→ 97(补类名、手机端 `max-md:order-none`;剩手机端 Flavor 框边条被读成 16 列)→ 98(边条改成 block + line-height 居中的 inline-flex)→ 98(手机端 Caldera 边框高度修正、岛屿缩小后,编译后最终)。连续两轮不再涨,剩下的那一项是测量假象,停止修改
  - PASS 项:页面背景 #141329、背景色 #151329 / #feeee2、文字色 1 #feeee2、h1 50.4px / 700、h2 36px / 700、body 36px / 400、容器 1354 vs 1396.8px、页面总高 7774 vs 7858、区块 14 vs 14,角色(hero、other ×5、content、other ×2、content、other ×3、content)、列数、高度(778/482/367/266×3/778/490/461/806/266×3/778 对 778/461/518/259/283/260/778/490/461/864/277/283/267/778)全部 PASS,最常用圆角 72px、无阴影、无渐变,手机端导航(都没有)和 #1 / #7 两列 PASS
  - 未比较项:h3 / small / button 字号、主次按钮(原站都没读到,页面上也没有按钮)。显眼元素手量:最大字原站「EVERYTHING」576px / 行高 288px / 字距 −7.2px,本模板「FEARLESS」576px(40vw)/ 288px / −7.2px;框内标题 244.8px 与 187.2px 两边一致;食材大字 244.8px / 201.6px / −7.2px 两边一致;走马灯字 50.4px、框边条字 28.8px、行旁小字 28.8px 与 57.6px 两边一致;卡片 317×778、徽章 677×778、描边 3px、圆角 72px 两边一致
- 动效:scroll-probe 原站 sticky 1 个(top 14.4px,高 895)/ 预览 1 个(top 14.4px,高 864);原站末尾徽章 scale 0.9 → 1 一组 / 预览同样一组;原站食材行的横移在预览里同样是随滚动的 transform。interaction-probe:原站无动效库、无平滑滚动、无 clip-path、无磁吸,鼠标跟随的只有光标层;本模板同样只有光标
- 交互实测:光标移动后 opacity 1、`translate3d(759.97px, 539.98px)` 跟到指针;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、`aria-pressed` 正确,切回 EN 还原;加载页 2s 后 display none
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Hotta Lotta / HOTTA LOTTA / HOTTA / LOTTA / Northwind Studio);中文首屏、Caldera 框、食材行、页脚和手机首屏截图看过,无重叠、无难看断行(手机中文 h1「HOTTA LOTTA 的 / 火候」一处换行可接受)
- 肉眼对照 1440×900 / 390×844:区块顺序、三联比例、描边框、食材行、巨字双行、走马灯节奏与原站一致;手机端「徽章 + 两列卡」与原站一致
- 宽屏:原站 1920 / 2560 下 h1 67.2 / 89.6px、左卡 422×1037 / 563×1382、框标题 326.4 / 435.2px、总高 10360 / 13810;本模板 67.2 / 89.6px、422×1037 / 563×1382、326.4 / 435.2px、10477 / 13970
- 图片:无照片;酱瓶是自己用 three.js 渲染的 `assets/bottle.webp`,其余全部 SVG 自绘,600px 宽下看过,不含任何品牌标志或原站元素
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;无对方域名请求;无脚本错误(file:// 下只有 Chromium 对 `href="#"` 的同源提示)
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:用 react / motion / lucide 的类型 shim 跑 `tsc --strict --jsx react-jsx`,0 错误;ZH 字典与 prompt.md 的 48 条完全一致
- 封面:1440×900 @2x 等加载页消失后截首屏,缩到 1200×750 webp(make-cover.mjs 写死 channel chrome,这里用同参数的 playwright-core 小脚本);首屏是三联 + 酱瓶,无人物
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接删除整个 site-capture/<域名> 目录(原站截图、区块截图、预览截图、探针 JSON);输出目录里没有任何原站截图

**上传(2026-11-05)**:严格分 100,已发布,线上条目 id `b10d09e5ad02`(https://design-vault-chi.vercel.app/t/b10d09e5ad02)。Chrome 扩展连不上,用户选了直接写库:preview.zip 的 index.html + assets/bottle.webp 写进 R2 `site-<时间>/`,zip 和封面一并上传,Neon 插入一行(kind site),没有发 Discord 通知。
