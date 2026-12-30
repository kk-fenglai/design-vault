# Bloomtack · Colour-Block Studio Site

来源:https://www.waxyweb.agency/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑,截图 / 交互用 playwright-core 小脚本;i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上,用完已删)

**状态:量化达标(最终得分 99 / 100,按序号计分,编译后版本),第 7 节人工检查已做完。** 没有用 `--map`。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Bloomtack · Colour-Block Studio Site` / `Bloomtack · 糖果色块设计工作室官网`,标签 `Colour-block marquees, Mixed serif & sans headline, White panels on black, Scalloped review cards, Zigzag badges, Bilingual EN/ZH` / `色块跑马灯, 衬线无衬线混排标题, 黑底白色圆角面板, 波浪边评价卡, 锯齿圆章, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构(1440 宽,页高 7604,原站 7731)

黑色页面上一块块白色圆角面板(32px),面板之间露出 3px 黑缝;顶部固定 80px 白色导航条(底角圆):

1. **导航**:左侧四瓣花 logo + 粗体大写字标 BLOOMTACK;正中 `Menu` 灰胶囊(点开下拉 5 个链接,Esc / 点链接关闭);右侧 EN / 中文 开关 + 「Book a call」描边胶囊和箭头圆(悬停填 #0088cc)
2. **Hero(900)**:顶部 21 张 481×360、40px 圆角的糖果色作品卡跑马灯(70s),每张中间一台 SVG 笔记本;卡片悬停浮出「View case study」描边胶囊;中间浮着黑色「Say hi」胶囊 + 锯齿圆章头像(5s 上下摆动);右半边 24px 灰色段落;左下 120px 大标题,「Sites」「shades.」用压缩衬线
3. **Clients(432)**:标签 + 15 个 160px 高彩色胶囊客户名跑马灯(40s)
4. **Story**:`///` + 右半边 48px 灰色长段落 + Book a call(496);手绘双椭圆圈着「Since 2019」,下沿弧形小字;555px 圆形工作室照片跑马灯(20s),照片上压黄色便签方块和粉色三角
5. **Services(848)**:4 条 534×144 色条(左直角、右 72px 圆角),80px 服务名;悬停时右侧滑出同色箭头圆(300ms)
6. **Work(632)**:标签 + 说明,反向作品卡跑马灯
7. **Reviews(860)**:5 张 480px 波浪边评价卡(CSS mask),-12° / 0° / -12° / 8° / -6° 歪摆,排成一行 2642px 宽(第 2、3 张和第 4、5 张之间多留了空,歪着的卡角不压前一张的字),可以左右滑(触摸、滚轮、滚动条、方向键)。2026-12-25 前卡片位置写死、滑不过去,底边和「Founder」这类职位被面板裁掉
8. **CTA(英文 482,中文随行高变高)**:左锯齿圆章(箭头)| 800 宽、至少 418 高的橙色胶囊(80px 三行标题 + 小字 + Book a call)| 右锯齿圆章(人像)
9. **Links & Contact**:两列 48px 灰色链接(360)→ 464px 社交圆跑马灯(464)→ 120px「Email / Phone」+ 点击复制(弹出带阴影的 toast)+ 右下线描小人(645)
10. **页脚**:88px 版权跑马灯面板 + 269px 巨型字标面板

手机 390:导航变成 logo + 圆形图标按钮 + 语言开关(Book a call 隐藏;字标随窗口缩到 13–26px,320 宽也放得下);卡片 330×250;h1 64px 四行;服务条 85% 宽并露出说明文字;评价卡纵向叠放;CTA 三块纵向;社交圆 2 列网格;Email / Phone 64px,小人在下方。Lenis 平滑滚动(duration 1.2)。

平板(2026-12-25 改):电脑排法从 1024 开始,768 到 1023 用手机的上下排,社交圆 3 列。1024 到 1279 首屏说明只占右半边、首屏按标题行数变高,联系区小人缩到地址右边剩下的宽度。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 工作室名与字标 | 虚构 **Bloomtack**(不与库里 Keel、Cook Forward、Lanternloop、Fernglass、Sotto Records、Noon Ritual、Galeward、Grillfolk、Perigee、Helm North、Orsa、Office of Fine Signals、Ember Reach、Hotta Lotta、Halbfett、Saga Ivenholm、Afternow、Rooms of Rouge、Popkern、Tagfall、Fieldnote、Vistareel、Veilcast 重复);logo 是自画的四瓣花(四个洋红圆 + 黄心),不用原站的放射状标志 |
| 字体 HelveticaNeue(自托管,实际渲染为 Medium) | Inter 400 / 500 / 700 / 900(映射表);h1 元素 400、无衬线词 500,和原站「h1 计算值 300、渲染偏中粗」的观感一致 |
| 字体 EditorialLight(PP Editorial New 细体,压缩衬线) | **Instrument Serif**。映射表给的是 Fraunces / Playfair Display,但两者都偏宽,原站的点睛词靠的是窄长高反差衬线,Instrument Serif 是 Google Fonts 里最接近的;这一条偏离映射表,按「选最接近原站的」处理 |
| 中文 | 英文是中性无衬线 + 编辑感衬线点睛 → 衬线点睛词用 Noto Serif SC,其余标题和正文用 Noto Sans SC;中文大标题行高 1.3,桌面中文 h1 降到 96px 保持一行;中文下字距归零 |
| 作品卡里的笔记本电脑渲染图(客户网站截图) | 自绘 SVG 笔记本 + 抽象界面色块(7 种配色),无文字 |
| 团队合影(圆形照片) | Lorem Picsum 的工作台 / 长椅照片(下表) |
| 评价卡上的抠图人脸 | 圆形 Picsum 人像 |
| 挥手小人插画 | 自绘线描 SVG(戴帽子、挥手、拿杯子) |
| 打开时的数字倒计时加载层 | 不做(只是加载层,不是设计内容) |
| 服务名、客户名、评价、邮箱电话、版权行 | 全部虚构重写(Web Design / Branding / Low-Code / Development;Tidewell、Northbeam 等 15 个客户;5 条评价) |
| 「Free Consultation」+ 箭头圆 | 「Book a call」+ 箭头圆,同样是两个相邻的描边元素 |
| 宽屏随视口放大(原站 1920 页高 8070、h1 159px,2560 页高 10642、h1 212px) | 本模板固定 px,1920 / 2560 页高都是 7604,h1 120px(在 1920 / 2560 下一行排完,无溢出);底部字标按 12.6vw 随宽度放大 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| Hero 徽章头像、评价 1 / 5 头像 | `https://picsum.photos/id/64/200/200` | Alexander Shustov — https://unsplash.com/photos/AHBiSKaENwc |
| 工作室圆形照片 1 | `https://picsum.photos/id/1/1110/1110` | Alejandro Escamilla — https://unsplash.com/photos/LNRyGwIJr5c |
| 工作室圆形照片 2 | `https://picsum.photos/id/4/1110/1110` | Alejandro Escamilla — https://unsplash.com/photos/y83Je1OC6Wc |
| 工作室圆形照片 3 | `https://picsum.photos/id/129/1110/1110` | Charlie Foster — https://unsplash.com/photos/A88emaZe7d8 |
| 评价 2 头像 | `https://picsum.photos/id/1005/200/200` | Matthew Wiebe — https://unsplash.com/photos/tBtuxtLvAZs |
| 评价 3 头像 | `https://picsum.photos/id/996/200/200` | Léa Dubedout — https://unsplash.com/photos/N6STB5KbRUU |
| 评价 4 头像、CTA 人像 | `https://picsum.photos/id/1027/200/200`、`/600/600` | Roksolana Zasiadko — https://unsplash.com/photos/LyeduBb2Auk |
| 笔记本、插画、logo、锯齿圆章、椭圆、便签、三角 | 代码绘制 | — |
| 图标 | lucide `ArrowUpRight`、`ArrowDownRight`、`ArrowRight`、`ArrowDown` | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。先看了 id 0–199 和 987–1084 的缩略图对照表,再把候选逐张放到 600px 看:1(敲笔记本,屏幕边框上的型号字小到不可读)、4(手写笔记,字迹虚化不可读)、129(长椅背影,远处大桥无文字)、64、1005、996、1027 都没有品牌标志和可读文字;91 相机上有品牌字「argoflex」,弃用;180 键盘和笔记本有可读字,弃用。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、lucide-react、lenis;全部动效是 CSS,没有动画库,开场写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`,衬线用 `.font-serif-d`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(marquee、float-badge、scallop、toast、语言开关、中文规则)
- [x] 每个素材位置都有完整地址("must be exactly these URLs");笔记本 SVG、插画 SVG、logo、锯齿圆章的生成规则都写全了
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(跑马灯 70s / 40s / 20s / 70s 反向 / 40s / 30s,浮动 5s,悬停 200ms / 300ms,Lenis duration 1.2;入场和滚动揭示写明 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段落 17 个)
- [x] preview.html 先调试、prompt.md 按最终预览写全后,App.tsx 只依据 prompt.md 完成;三处中文字典一致(55 条,同一份 JSON)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**99 / 100(79 / 80 项通过),结论:量化达标**。没用 `--map`
  - 原站有约 10 秒的数字倒计时加载层,加载层的 5173px 大圆会被 extract.js 当成 14 个区块。按 capture.md「关遮挡物」的做法,原站采集前等 14 秒、并在测量前移除这个加载层节点(只为量尺寸),得到 11 个真实区块
  - 各轮:90(容器宽度 800px、照片条和社交条「无动效」、社交圆被算成卡片、手机 3 处列数错位)→ 96(CTA 包一层全宽行;跑马灯改成每组各自滚动;社交圆文字不再包子元素)→ 99(服务区在手机上拆成 4 行,和原站手机端区块序号对齐)→ 加中文 99 → 编译后 99
  - 剩余 WARN(1 条):**#10 角色 原站 other / 预览 content**。原站这一块量到的是插画容器(只有 1 张图,没有标题),「Email / Whatsapp」两个 h2 在它外面的窄列里;预览的联系块把两个 h2 和插画放在同一个容器,规则看到 h2 就判 content。看图是同一块(大号 Email / Phone + 右下插画),属于规则判定假象;为凑分把标题挪出容器只会让结构更别扭,没有改
  - 通过项摘要:色板(页面 #000、背景 #ffade4 / #0088cc / #25a750、文字 #000 / 64% / 48%、强调 #fff / #000)、h1 120px、h2 80px / 500、body 24px / 500、容器 none、页高 7604 vs 7731、导航 80px fixed、11 块的角色 / 列数 / 高度(逐块相同:900 / 432 / 496 / 555 / 848 / 632 / 752 / 482 / 360 / 464 / 645)/ 卡片数(42 / 42 / 2)/ 动效、主按钮 52 vs 57 / 200px / 透明 / 悬停、次按钮 48 / 200px、最常用圆角 200px、阴影有(只有 toast)、无渐变、手机列数和 h1 64px
- 未比较项手量:原站 small / button / h3 都没读到。原站按钮文字 24px / 500,预览 24px / 500;原站评价人名 h4 32px,预览 h3 32px;原站版权小字 24px,预览 24px
- 区块数:预览 12 块(多出页脚的版权 + 字标面板,原站这两块没被选择器选中),数量差 1,PASS
- 交互实测(编译后):Menu → `aria-expanded=true`、下拉显示,Esc 关闭;卡片悬停浮出「View case study」;服务行悬停箭头圆 opacity 1;Book a call 悬停底色 rgb(0,136,204);点邮箱 → toast 显示;语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,刷新仍是中文,切回 EN 还原。原站 interaction-probe:Lenis、跑马灯、无指针视差 / 光标 / 磁吸 / clip-path,预览一致
- 滚动揭示:原站唯一一组「opacity 0 → 1、过渡 0s」是图片懒加载,不是动画,预览不做滚动揭示
- i18n-check:1440 / 390 × en / zh **全部通过**(放行品牌名、客户名、人名、平台名、邮箱、EN、Logo、Webflow、Framer)。390 宽两条「可能溢出」提示是 `sr-only` 的「Menu / 菜单」文字(1px 视觉隐藏,供读屏用),不是真溢出。中文首屏、服务区、评价区、CTA、页脚截图都看过,没有重叠;一开始中文大标题 120px 会断成两行且被面板裁掉,已改成桌面 96px 一行,并去掉英文词间距
- 字体实测:document.fonts 里 Inter 400 / 500 / 700 / 900、Instrument Serif 400、Noto Sans SC 500、Noto Serif SC 400 都是 loaded
- 手机 390:首屏、服务区、评价区、页脚和原站手机截图对照过;评价卡第一次叠得太多把人名盖住,改成 -mt-6 + 底部留白后可见;底部字标第一次 13.5vw 溢出,改 10.5vw;无横向溢出;按钮文字不折行
- 宽屏:原站 1920 页高 8070 / Hero 930 / 卡片 463 / h1 159px,2560 页高 10642 / Hero 1241 / 卡片 617 / h1 212px(整站随宽度放大);预览 1920 和 2560 都是页高 7604 / Hero 900 / 卡片 481 / h1 120px,截图看过,无溢出,字标右端 1698 / 2177 在视口内
- 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos、cdn.jsdelivr.net(仅 lenis@1.1.13);编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / lucide-react / lenis 的真实类型跑 `tsc --noEmit --strict`,0 错误;esbuild 打包后 `renderToString` 正常输出 8 个 section
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(导航 + 作品卡跑马灯 + Say hi 徽章 + 段落 + 大标题),首屏只有卡片和文字,没有人物照片
- 禁用词计数 0;对方域名只出现在本文件来源行
- 临时文件清理:没有用 cleanup-temp.py(按要求),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览检查截图);另删了本次挑图的缩略图对照表、600px 检查图,以及 skill 目录里的两个临时脚本副本;输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`25b9b7f9a6a3`
- 详情页:https://design-vault-chi.vercel.app/t/25b9b7f9a6a3
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3cfvvm.html` 和 `cover-mw3cfvvm.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
