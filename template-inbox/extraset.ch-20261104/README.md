# Halbfett · Specimen Grid Type Foundry Site

来源:https://extraset.ch/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案、字体文件或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,无 CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**(原站是瑞士独立字体厂牌,行业表里没有字体 / 设计资源),标题 `Halbfett · Specimen Grid Type Foundry Site` / `Halbfett · 字样网格字体厂牌站`,标签 `Cream & black, Type specimen grid, Oversized display type, Red NEW badges, Vertical tab logo, Cycling specimens, Bilingual EN/ZH` / `米色黑字, 字样卡网格, 超大展示字, 红色 NEW 角标, 竖排标签 logo, 轮换字样, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片靠它,不传会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

米色 #f9eadc 满宽页面,14px 外边距、14px 栏距,无容器。左上角固定一枚竖排黑底「Halbfett」标签(h1,19.6px)→ 57px 吸顶头部(三列 120px 的 14px 链接堆叠两行 + 右侧 EN / 中文 胶囊开关和购物袋文字;滚动后出现 1px 黑底线;手机端头部隐藏,右上角固定开关 + 三杠菜单,点开是全屏链接列表)→ 14 行字样卡:

| 行 | 左 | 右 |
|---|---|---|
| 0 | 满宽:Courier Prime 粗体 /L/o/f/t/ /M/o/n/o/(竖线隔字),右上红色 NEW 圆角标 | — |
| 1 | 6px 黑描边框「HF Social」+ 自绘四箭头汇聚图标 | Verbund(Archivo 800) |
| 2 | Bloc(Archivo 900 宽 125%;2026-12-24 起完整放进卡片,不再被框裁切) | Akte Cond / Std / Wide(Archivo 宽 62 / 100 / 125%) |
| 3 | Muse(Fraunces 600 斜体) | 50% 黑描边正圆 + Schools 黑底米字胶囊 |
| 4 | 黑底「HF」方块 + 描边框里自绘礼盒和「Gifts」 | Ruhig / Grotesk(Inter Tight 500) |
| 5 | Ruhig / Тихо / Ήσυχα / Grotesk / Polyglot 多语种错位排 | 两张叠放:Ruhig Grotesk Mono、Ruhig Kurrent Mono(Space Mono) |
| 6 | Halt(Archivo 900 宽 62%,纵向拉伸 2.3 倍,816px 高行) | 两张叠放:Ruhig Kurrent(Space Grotesk 500)、Ruhig Plakat(700) |
| 7 | Kamm / Rounded(Nunito) | Hain(Fraunces 700)+ 自绘停在字上的小鸟 |
| 8 | Kamm(Outfit 700,裁切) | Opal(Fraunces 900 斜体)+ 自绘花式笔画 |
| 9 | Weite / Grotesque(Archivo 900) | Weite / Alte(Archivo 100) |
| 10 | Weite / Volato(Archivo 200) | Weite / Revista(Archivo 900 宽 88%) |
| 11 | 黑底「HF / Licensing」块 | Raster / Variable(Archivo 700 斜体)+ 30% 黑细线网格 |
| 12 | 满宽:Zwischenraum ×2 × 4 行(两端对齐,2、4 行斜体),右上红色 NEW | — |
| 13 | 描边框「Feature / Field / Guide」+ 右栏衬线 g 和基线 | 圆角描边「Back / to top」+ lucide Pointer 手指框 |

每张卡下面 20px 是 14px / 1.1 的三栏说明(名称 + 款数、Single / Family 价格、Full family + 下划线 Explore);行 12 的说明是单独的一条窄带。白色页脚:FAQ / Bag / Licences / Imprint 四栏 + 上箭头,Newsletter 表单(35.6px 标题、黑描边输入框、黑底 Sign up、30% 黑圆形勾选框),右侧链接与版权,底部 35.6px 走马灯 8s 匀速左移。

动效(全部按采集结果):字样卡每 2 秒硬切一次款式(原站是 20 组 slick 轮播,2s 一张、0s 过渡;本模板用 CSS 类切换:Loft Mono 黑→红→红斜体斜竖线、角标红→黑,Bloc、Akte、Muse、Ruhig Grotesk、Kamm Rounded、Raster 各 2–3 态);第 9–10 行四个字样随鼠标水平视差(系数 −0.024 / 0.029 / 0.0245 / −0.0189,lerp 0.1,原站实测);头部链接悬停变红 150ms;页脚走马灯 8s linear。无入场动画、无滚动揭示、无阴影、无渐变。`prefers-reduced-motion` 时停掉轮换、视差和走马灯。

页脚(2026-12-25 改):表单、链接、版权并排要约 1070px,所以从 1280 开始才并排;768 到 1279 表单在上,链接和版权在下面一行左右分开。输入框提示换成 `you@example.com`。「Halt」大字顶部被框切掉是有意的,主人 2026-12-25 同意保留,写在 `gate/finish-allow.json`。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 界面字 Davidoff(商业字体) | Inter Tight 400(映射表中性无衬线一行) |
| 字样卡是商业字体的 PNG / SVG 图片 | 全部改成实时文字,用 8 款 Google Fonts:Courier Prime(打字机等宽 ← Park Mono)、Archivo 可变宽度(Allianz / Build / Dokument / Nein / Rebond / Replan)、Inter Tight(Klarheit Grotesk / Paneuro / Schwarzweiss / 界面框)、Fraunces(Face / Park / Quarz)、Space Mono(Klarheit Mono 系列)、Space Grotesk(Kurrent / Plakat)、Nunito(Peak Rounded)、Outfit(Peak);加中文 Noto Sans SC 共 9 款 |
| Nein 的超窄黑体 | Archivo 900 + `font-stretch: 62%` + `scaleY(2.3)`(Google Fonts 里没有同等窄高的黑体,这是最接近的做法) |
| Schwarzweiss 的替换字形 w | 2、4 行改用 Inter Tight 斜体做交替 |
| 原站图标(四箭头、礼盒、小鸟、花式笔画、手指) | 自绘 SVG;手指用 lucide `Pointer` |
| Davidoff 字标竖排标签 | 同样是文字 h1(Inter Tight 19.6px,`writing-mode: vertical-rl` + 旋转 180°),无 SVG logo |
| 文案、字体名、价格 | 全部重写:虚构厂牌 Halbfett(HF),虚构字体 Loft Mono、Verbund、Bloc、Akte、Muse、Ruhig(Grotesk / Polyglot / Mono / Kurrent / Plakat)、Halt、Kamm、Hain、Opal、Weite(Grotesque / Alte / Volato / Revista)、Raster Variable、Zwischenraum;Students → Schools、Shop → Gifts、Licences → Licensing、Stylistic Sets Guide → Feature Field Guide |
| 原站 cookie 横幅 | 不做 |
| 中文字体 | 版面是瑞士无衬线 / 海报式字样 → 表中「中性无衬线」与「粗体展示」两行都给 Noto Sans SC:标题 500、正文 400。字样卡里的字体名是样本,中文界面照样显示英文;Gifts、Feature / Field / Guide、Back / to top 在中文下行高 1.12(1.3 会让三行超出框) |

宽屏:字样尺寸全部用 cqw(随卡片宽度缩放),与原站图片随宽度缩放一致。1920 / 2560 下页面总高原站 7343 / 9329、本模板 7357 / 9278;首张字样卡高原站 320 / 428、本模板 325 / 436;首行位置两边都是 132px。

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| 所有字样 | Google Fonts 文字 | OFL |
| 四箭头、礼盒、小鸟、花式笔画 | 内联 SVG(自绘) | — |
| 手指、上箭头、关闭 | lucide `Pointer` / `ArrowUp` / `X` | ISC |

没有任何照片、视频或外部图片。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react 的 `useReducedMotion`、lucide-react)
- [x] 字体有 Google Fonts 链接(只含用到的字重),并指定了 `--font-sans` 和 8 个 `.ff-*` 字体类
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(card 容器、spec、bar / slant、parallax、follow 走马灯、lang-group、中文覆盖)
- [x] 每个素材位置都有明确说明(全部是文字 / 内联 SVG / lucide,没有外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文(14 行逐卡给出完整类名和说明三栏文字)
- [x] 所有动画都有具体参数(2000ms 硬切、各卡的 steps;视差系数和 lerp 0.1;走马灯 8s linear −25%;悬停 150ms;入场 / 滚动揭示写明 none)
- [x] 所有图标都写了 lucide 组件名和尺寸(X 30、ArrowUp 14、Pointer 30cqw)
- [x] logo:原站 logo 是文字标签,本模板同样是文字 h1,提示词给出完整标记(不是 SVG)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写;preview.html 由按 prompt.md 写的生成脚本产出)

## 验收记录

- **宽屏补测(2026-11-04,发布前)**:1920 → 页高原站 7343 / 本模板 7357,首张字样卡高 325 / 325,头部 57 / 57,无横向溢出;2560 → 页高 9329 / 9278,首张字样卡 433 / 436,头部 57 / 57。两边首屏截图并排看过,两列网格、描边框、NEW 角标(红黑轮换)比例一致

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(81 / 81 项通过),结论:量化达标**。各轮:96(第一版:行 12 的说明窄带用了内边距,高 108px 被当成第 14 块)→ 100(改成外边距,窄带高 31px)→ 100(修 Loft Mono 字距、礼品卡图标、手机页脚溢出、中文行高后)→ 100(编译后最终)。色板(页面 #f9eadc、背景 #ffffff / #000000 / #000000@30%、文字 #000000 / #f9eadc / #ffffff、强调 #000000)、h1 19.6px / 400、h3 35.6px / 400、body 14px / 400、容器 1398px、页面总高 5855 vs 5915、导航 57px sticky 5 vs 6 链接无模糊、14 行角色 / 列数(3、2×12、1、2)/ 高度(306 / 279 / 353 / 346 / 383 / 448 / 816 / 307 / 351 / 297 / 297 / 377 / 356 / 386,预览各差 ≤ 2px)、最常用圆角 100px、无阴影、无渐变、手机端 0 链接 + 各行列数全部 PASS,没有 WARN
  - 未比较项:h2 / small / button 字号、主次按钮(原站没有 h2、没有按钮)。显眼元素手量:首张字样卡原站 1412×243、本模板 1412×243;NEW 角标原站约 96px 圆、本模板 96px;说明文字原站 14px / 行高 15.4、本模板 14px / 1.1;页脚 Newsletter 和走马灯两边都是 35.6px
- 动效:scroll-probe 原站记到 10 组「揭示」,经核实是 slick 轮播的 opacity 切换(2s 一张、0s 过渡),不是滚动入场;预览记到 1 组,是 Loft Mono 切到斜竖线态的 transform,同属轮换。吸顶两边都是 57px header。交互实测:2s 后 Loft Mono `text-black → text-red`;头部链接悬停 `rgb(255,6,0)`;鼠标移到右侧后四层视差 −16.3 / 19.7 / 16.6 / −12.8px;滚动后头部底线变黑;语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`、导航变「字体」,切回 EN 还原;手机端菜单开 → drawer `display:block`、关 → `none`;页面 scrollWidth 390 无横向溢出
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Halbfett、HF、CHF、PDF、EN、Instagram、Are.na、OpenType 和全部虚构字体名);提示的「Bloc / Kamm 超出」是字样框 `overflow:hidden` 的有意裁切(原站同样裁切);中文首屏、行 2–4 密集区、手机端页脚截图已看,无重叠、无难看断行;Noto Sans SC 实测加载
- 肉眼对照 1440 / 390:区块顺序、两列网格、描边框 / 黑块 / 圆 / 胶囊 / 角标的位置和比例、留白节奏与原站一致;手机端两边都是单列叠放、三栏小字说明、右上三杠菜单
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- 禁用词计数 0;域名命中仅本文件
- App.tsx:在临时目录装 @types/react、motion、lucide-react 后 `tsc --noEmit --strict --jsx react-jsx`,0 错误
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp(竖排 logo + 头部 + Loft Mono 红色斜体态 + NEW + Social / Verbund 行),首屏没有照片,忠于设计
- 临时文件清理:原站截图、预览截图和探针 JSON 都在会话 scratchpad 的 site-capture/extraset.ch,最终打分后整目录 `rm -rf`(约 6.3 MB,按 brief 不用 cleanup-temp.py);输出目录里没有任何原站截图
