# Nodewell Labs · Serif Hairline-Grid Web3 Accelerator Site

来源:https://labs.chaingpt.org/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、i18n-extract、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **Web3**,标题 `Nodewell Labs · Serif Hairline-Grid Web3 Accelerator Site` / `Nodewell Labs · 衬线细线网格 Web3 加速器官网`,标签 `Light grey hairline grid, Pixel display type, Orange notched buttons, Card sliders, Monospace body, Bilingual EN/ZH` / `浅灰细线网格, 像素展示字, 橙色切角按钮, 卡片滑动, 等宽正文, 中英双语`,简介见 meta.json(中英两版);封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

81px 静态顶栏(logo、8 个链接、闪烁四点 + Network、EN / 中文、橙色切角 Apply now;手机端折叠为 Site links 按钮)→ 首屏(62px 空网格带 → 258px 网格行里 198px 像素字走马灯「Funding the frontier」50s 循环、四角 12px 橙色小方块、FUNDING / FRONTIER 小标签 → 285px 行:左侧 18px 等宽简介 + 橙色按钮 / 中间自绘几何装置向上压住大标题并漂浮 / 右侧 180px 黑框旋转十字件 + 合作伙伴栏 → 107px 合作伙伴走马灯)→ Founder fuel(像素标题框 + 气泡格;勾选清单 4 项 + 橙色按钮 / 吸顶玻璃管 / 两张编号卡片)→ The program 标题条 → 孵化流程(11 张编号卡片滑动 + 箭头 / 旋转的橙色圆角方块 / 段落 + 橙色按钮 + 细线框按钮)→ Portfolio(120px 两行像素标题 + 网络连线插画 + All projects 14 计数 + 14 张项目卡片,每张 2×2 数据格)→ In the press(9 张媒体卡片,4 张可见,淡入)→ Founder notes(7 张头像引文卡片,淡入)→ Our crew(6 张人物卡片,BIO + 展开简介)→ FAQ(7 行,橙色加号块旋转 45°,答案展开)→ Field notes(3 篇文章卡片)→ 页脚(订阅表单、四列链接、版权条、392px 网格大字块)。

所有标题(h2)滚入视口时按 10 步阶梯从左擦入(对应原站 GSAP ScrollTrigger 在 h2 上的 `top 92%` 触发);媒体、评价、团队、FAQ、文章五组卡片做 opacity 0→1 0.6s 淡入(原站 5 组揭示动画,只有透明度、无位移);Lenis 平滑滚动(原站有 Lenis,读不到参数,用默认 lerp 0.1)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 LabsAmiga(自制 / 商业像素切角字) | Fraunces 600(opsz 9..144)。最初用 Silkscreen 像素字;2026-11-13 用户要求换成英文艺术字体,并排比过 Syne、Instrument Serif、Bricolage Grotesque、Unbounded、Bodoni Moda,选笔画最重、最撑得住 198px 大字的 Fraunces。衬线有下伸部分,所以区块标题加了 `padding-bottom / margin-bottom ±0.16em` 防止擦入动画裁掉 g、p,英文首屏大标题上提 0.15em 避开左下角小标签;字距 -0.06em 的标题放宽到 -0.03em |
| 正文 RobotoMono | Roboto Mono 400 / 700(Google Fonts 同名) |
| 中文 | 展示字换成衬线后,中文标题配 Noto Serif SC 600(放在 `font-pixel` 字体栈里),正文 Noto Sans SC 400/700;中文标题行高 1.3,中文首屏大标题 156px(手机 72px) |
| 白色机器人 3D 渲染、橙色方块装置、硬币、玻璃管里的机器人(含 3 个视频) | 不复制:换成真实素材,统一黑白(`.ph` = grayscale + 轻微对比度)放进灰橙配色里。首屏是 Mixkit 电路板特写视频(收在自己那一格里,不压标题),Founder Fuel 吸顶列是 Mixkit 机房通道视频,The Program 列是白板前的创始人照片,投资组合是机柜网线照片(2026-11-13 用户嫌自绘几何装置太假后替换) |
| 原站玻璃气泡(div.bubble 的 move 动画) | 带角标的小方格里放一张真实小照片(晶圆、键盘、配线架、屏幕代码、处理器、电路板),不再画气泡 |
| 合作伙伴 / 媒体 / 项目 logo | 文字 wordmark + 8 种自绘小几何图标,名称全部虚构(Hexmint、Arcvault、Hashline、Mempool Times、Driftnet、Lumapay 等) |
| 新闻缩略图(机器人场景插画) | Unsplash 真实照片:共享工作室、火箭尾迹、白板讨论 |
| 头像 / 团队照片 | Unsplash 真人照片,黑白显示(见素材来源) |
| 原站 logo | 自绘橙色圆角方块 + 两个黑方块 + 折线的 SVG,字标「Nodewell / LABS」 |
| 文案、项目名、人名、数据 | 全部重写:品牌 Nodewell Labs(不在已有品牌名单内),中文另写 |
| cookie 条 | 不做(按要求) |
| 原站宽屏用 rem 流式放大 | `.page-zoom` 在 1600 / 1800 / 1920 / 2200 / 2560px 分档整体放大 1.1–1.6 倍 |
| 手机端 Apply now | 原站手机顶栏有 Apply now;本模板手机端要放 EN / 中文 开关,宽度不够,按 skill 规定把重复的 CTA 在 sm 以下藏掉(菜单里仍有) |
| interaction-probe 报的「鼠标视差」 | 只是首屏走马灯本身在动(factor 恒为 -0.23,作用于 hero-marquee),不是视差,未做 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏视频 | `https://assets.mixkit.co/videos/47051/47051-720.mp4` | Mixkit 47051「High tech circuit board with processor」— Mixkit Stock Video Free License |
| Founder Fuel 吸顶视频 | `https://assets.mixkit.co/videos/23282/23282-720.mp4` | Mixkit 23282「Bluish data center hallway」— Mixkit Stock Video Free License |
| 首屏右侧小格 | `https://images.unsplash.com/photo-1494083306499-e22e4a457632` | Brian Kostiuk — https://unsplash.com/photos/S4jSvcHYcOs |
| Founder Fuel 小格 | `https://images.unsplash.com/photo-1587845323226-bad89242c735` | Laura Ockel — https://unsplash.com/photos/qOx9KsvpqcM |
| The Program 小格 | `https://images.unsplash.com/photo-1597265936344-ab3da42c24fe` | Laurenz Heymann — https://unsplash.com/photos/uJsGVb6taZo |
| The Program 竖图 | `https://images.unsplash.com/photo-1642957325322-10f21662f462` | Chase Chappell — https://unsplash.com/photos/-kVD3jtpumo |
| 投资组合大图 | `https://images.unsplash.com/photo-1558494949-ef010cbdcc31` | Taylor Vick — https://unsplash.com/photos/M5tzZtFCOfs |
| In the press 小格 | `https://images.unsplash.com/photo-1544197150-b99a580bb7a8` | Jordan Harrison — https://unsplash.com/photos/40XgDxBfYXM |
| Founder notes 黑格 | `https://images.unsplash.com/photo-1765256931300-ceeaed648d21` | Albert Stoynov — https://unsplash.com/photos/zccImCjNd2s |
| FAQ 小格 | `https://images.unsplash.com/photo-1555066931-4365d14bab8c` | Arnold Francisca — https://unsplash.com/photos/f77Bh3inUpE |
| 文章封面 1 | `https://images.unsplash.com/photo-1563461660947-507ef49e9c47` | Product School — https://unsplash.com/photos/XZkk5xT8Xrk |
| 文章封面 2 | `https://images.unsplash.com/photo-1457364887197-9150188c107b` | SpaceX — https://unsplash.com/photos/-p-KCm6xB9I |
| 文章封面 3 | `https://images.unsplash.com/photo-1580842455689-d11052308c25` | Sandra Seitamaa — https://unsplash.com/photos/J0e_7viXFWA |
| 评价头像 Mara Lindqvist | `https://images.unsplash.com/photo-1699899657680-421c2c2d5064` | Giorgio Trovato — https://unsplash.com/photos/VzusBjHlKM8 |
| 评价头像 Tomas Achebe | `https://images.unsplash.com/photo-1605980776566-0486c3ac7617` | Veroll Sterling — https://unsplash.com/photos/AGlO2jlVE4c |
| 评价头像 Ines Varga | `https://images.unsplash.com/photo-1589729132389-8f0e0b55b91e` | Zoran Borojevic — https://unsplash.com/photos/4BG2yKyCaWg |
| 评价头像 Leah Okafor | `https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15` | Good Faces — https://unsplash.com/photos/xmSWVeGEnJw |
| 评价头像 Jonah Reyes | `https://images.unsplash.com/photo-1596075780750-81249df16d19` | Mark Farías — https://unsplash.com/photos/dt60oksDTx8 |
| 评价头像 Priya Raman | `https://images.unsplash.com/photo-1609436132311-e4b0c9370469` | Andre Styles — https://unsplash.com/photos/pq9npYMirk8 |
| 评价头像 Daniel Kowal | `https://images.unsplash.com/photo-1558730234-d8b2281b0d00` | Payton Tuttle — https://unsplash.com/photos/RFFR1JjkJx8 |
| 团队 Sana Ortiz | `https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e` | Christina @ wocintechchat.com — https://unsplash.com/photos/SJvDxw0azqw |
| 团队 Mei Tanaka | `https://images.unsplash.com/photo-1600481176431-47ad2ab2745d` | panitan punpuang — https://unsplash.com/photos/OuxJHYeUYpk |
| 团队 Clara Voss(也用作文章作者头像) | `https://images.unsplash.com/photo-1685760259914-ee8d2c92d2e0` | DarceyStone Photography — https://unsplash.com/photos/KmRM8RkL2ZI |
| 团队 Owen Fairley | `https://images.unsplash.com/photo-1661859425965-0dc4dd6fb907` | pratik prasad — https://unsplash.com/photos/ZSlk8APMWGw |
| 团队 Hanna Berg | `https://images.unsplash.com/photo-1701096374092-bb70915fdc5c` | Troy Spoelma — https://unsplash.com/photos/EV8PPQG6zxY |
| 团队 Rafael Duarte | `https://images.unsplash.com/photo-1522529599102-193c0d76b5b6` | Elizeu Dias — https://unsplash.com/photos/2EGNqazbAMk |
| 十字件、卡片图标、wordmark 图标、logo | 内联 SVG(自绘,只有几何图形) | — |
| 图标 | lucide(Menu、ChevronLeft/Right、ArrowRight、ArrowUpRight、Plus、Check、CircleDot、Send、Twitter、Linkedin、PenLine) | ISC |

照片均为 Unsplash License(下载跳转都是 302,不是 Unsplash+),视频为 Mixkit 免费许可;全部用 `.ph` 黑白显示(对应原站黑白人像)。地址统一 `images.unsplash.com/photo-<id>?w=<2×宽>&h=<2×高>&q=80&auto=format&fit=crop`,头像加 `crop=faces`。2026-11-13 换图时每张都按约 600px 宽看过:没有店招和可读文字;原定的第 3 张文章封面(会议演示)笔记本上有苹果标志,换成了白板讨论照片。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-pixel`、`--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(第 2 段:gridlines、brackets、btn-orange、notch、ph 照片框、marquee、blink、flicker、语言按钮、中文覆盖、宽屏缩放、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly these URLs"),照片 / 视频地址写在第 19 段和各区块里,自绘图在第 19 段给出完整 SVG(A0、A4、A5、A8 + MARK / serviceArt)
- [x] 每个区块都有容器类名、布局类名、内容原文(第 5–16 段)
- [x] 所有动画都有具体参数(走马灯 50s / 40s linear、标题擦入 0.6s 10 阶、卡片淡入 0.6s easeOut 错开 0.08s、FAQ 400ms、加号旋转 300ms;每段写明入场 / 滚动揭示 / 悬停有无)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(A0 / A8)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看截图仅凭文字可还原(App.tsx 与 prompt.md 的类名、文案、数据、SVG 一一对应;`tsc --strict` 通过)

## 验收记录

- **2026-11-13 换字体(用户要求「英文艺术字体」)**:展示字 Silkscreen → Fraunces 600,中文标题 ZCOOL QingKe HuangYou → Noto Serif SC 600,正文 Roboto Mono 不变。1440 / 390、中英文截图看过:字体加载成功,区块标题的下伸部分不再被裁,首屏大标题滚过左下角小标签时不再相压,无横向溢出、无脚本报错
- **2026-11-13 换素材(用户要求「换成真实的图片和视频」)**:自绘装置、玻璃管、网络图、气泡、十字件和文章插画全部换成真实素材(2 段 Mixkit 视频 + 24 张 Unsplash 照片,黑白显示),首屏视频收进自己那一格不再压住大标题。App.tsx、preview.html、prompt.md 同步改;`tsc --strict` 只剩本机没装 `lenis` 的老报错。1440 / 390 截图看过:视频都能播放(readyState 4),没加载的图只有滑块屏幕外和手机端隐藏的懒加载图,无脚本报错、无横向溢出;中文模式下新加的替代文字都有翻译。compare.js 没重跑(原站探针数据早已删除),下面的分数是换图前的
- compare.js 最终得分(编译后的 preview.html,按序号,两边都是 14 块,无 `--map`):**99 / 100**(101 / 102 项通过),结论「量化达标」。色板、字号、区块数量全部 PASS
- 剩余 WARN 1 条:手机端 #8(Journal 区块)列数 原站 22 / 预览 3。原站这一块是一条装了 22 张文章幻灯片的 Swiper 轨道(其中只有 2–3 张可见),本模板只写了 3 篇文章,轨道就是 3 列;为了凑数加 19 篇假文章没有意义,保留
- 未比较:small 字号(原站没读到)。手量:小标签 12–14px `#636363`,与原站的 12/14px 灰色说明文字一致。首屏最大标题(h1 198px,换字体前为 Silkscreen 400,现为 Fraunces 600 / 原站 198px)、主按钮(原站橙色切角按钮 42px 高 14px 大写,预览同)都手量过
- 动效:原站滚动揭示 5 组(媒体 / 评价 / 团队 / FAQ / 文章),预览 7 组(同样 5 个区块,文章轨道和 FAQ 行分批进入多出 2 组);吸顶:原站吸顶图 top 80px,预览吸顶玻璃管 top 80px;走马灯 2 条对 2 条;悬停:主按钮(#f6f6f6 → #0e0e0e)、次按钮、橙色按钮(→ #0e0e0e + #f6f6f6 字)、项目卡片箭头格都有
- 肉眼对照 1440×900 / 390×844:区块顺序、细线网格节奏、标题框 + 装饰小格、橙色只在按钮和小方块,与原站一致;手机首屏按钮不折行
- 宽屏(两边都量):1920 — 原站 h1 250px、h2 80px、内容宽 1863px、页高 10702;预览视觉 h1 ≈257px、h2 ≈83px、内容宽 1818px、页高 11541。2560 — 原站 h1 250px、h2 101px、内容宽 2488px、页高 12991;预览视觉 h1 ≈317px、h2 ≈102px、内容宽 2336px、页高 14199(原站 h1 封顶 250px,预览随整体缩放略大)
- 交互实测:手机菜单开 / 关、FAQ 展开(答案 143px)/ 收起(0)、BIO 简介开 / 关、项目滑块前进 409px / 后退回 0、橙色按钮悬停变黑底浅字、EN ↔ 中文(`<html lang>` 切到 zh-CN,订阅按钮变「订阅」)都正常
- 双语:`i18n-check.mjs` 1440 / 390 的 en、zh 四项全部通过(放行项:品牌名、项目名、媒体名、人名、Telegram / LinkedIn / Discord、web3、CEO、COO、Cookie);中文首屏、密集区块(投资组合、媒体)、页脚截图看过,无重叠和难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(lenis@1.1.13)、images.unsplash.com(照片)、assets.mixkit.co(两段视频),没有请求对方域名
- 禁用词计数:0;对方域名:只出现在本文件来源行
- 临时文件:原站截图、区块截图、预览截图、探针 JSON、挑图缩略图全部在会话 scratchpad 的 `site-capture/<域名>/` 里,交付后整目录删除(按要求不用 cleanup-temp.py)

## 上传记录

- 2026-11-13:换成真实照片 / 视频和 Fraunces 艺术字体后,用户要求上传发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `aab7acce8509`;上传前按品牌名查重,线上没有 Nodewell
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览 107696 字节、封面 32874 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 111 个条目
- 说明:compare.js 没有在换素材和字体后重跑(原站探针数据早已删除),台账里的 99 分是换之前的
