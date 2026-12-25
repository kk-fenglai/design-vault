# Orsa · Blue Duotone Interior Studio Site

来源:https://racastudio.pl/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:未达标(严格分 97 / 100,按序号)**,剩下的 2 个 WARN 都是区块「角色」规则猜测,原因见「验收记录」,没有用 `--map` 或删语义标签去凑分。上传前请先决定是否例外。严格分 97,用户同意例外(2026-11-05)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **房地产**,标题 `Orsa · Blue Duotone Interior Studio Site` / `Orsa · 蓝色双色调室内设计工作室官网`,标签 `Pale grey, Blue duotone photos, Giant lowercase wordmark, Two-column project grid, Category filter, Bilingual EN/ZH` / `浅灰底, 蓝色双色调照片, 巨型小写字标, 两列项目网格, 分类筛选, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

右上角固定的蓝色圆形菜单按钮(80px,两条细线)→ 顶栏 208px(左上「SPATIAL / DESIGN」两行小字和 EN / 中文 胶囊开关,右侧 2/3 宽度里 8 条 #b9b9b7 细竖线)→ 满宽小写字标「orsa」(Poppins 600,1440 宽时 1360 × 370)→ 项目轮播(高度 = 视口 − 88px,4 张蓝色双色调照片 1s 交叉淡入、5 秒自动切换,顶部白描边胶囊「Keep scrolling」,底部白色标题胶囊 + 分类,左右半屏点击切换,下方 1–4 计数行)→ 分类标签 Interiors / Architecture / Design(点选只看该类,黑点 + 黑字为当前,右侧 × 清除)→ 两列项目网格 26 张(648 × 488,22 张双色调照片 + 3 张自绘房屋线稿 + 1 张吊灯线稿,悬停恢复原色、图片底部收 16px、标题上移 16px 变黑)→「Back to categories」灰描边胶囊 → 分隔线 +「The studio」→ 蓝色方块里的圆形彩色照片 + 36px 工作室介绍 +「Meet the team」→ 分隔线 + Instagram 一排五张彩色方图 → 蓝色需求区(同样 8 条竖线,48px 居中问句 +「Send us your brief」)→ 蓝色页脚(浅灰字标再出现一次;左下房屋线稿图标 + 地址,中间社交与法务小字,右侧邮箱电话)。滚过轮播顶部后左上角滑入蓝色小字标;菜单是从顶部落下的 720px 蓝色面板(56px / 600 链接 + #6f75b2 分隔线 + 黑色圆形关闭按钮)。

手机 390:菜单按钮 48px;顶栏仍 208px 带 8 条竖线;轮播 480px + 72px 计数;网格一列;工作室区上下堆叠(24px 正文);Instagram 仍五张;需求区标题 28px;页脚堆叠。宽屏:字标随宽度铺满(1920 时 1840px、2560 时 2480px),网格和工作室区在 1536px 封顶,分隔线 / Instagram / 页脚行在 1856px 封顶(与原站一致)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Poppins(Google Fonts) | 同样 Poppins 400 / 600(原站即用 Google Fonts,无需替换) |
| 中文 | 英文是几何无衬线、瑞士式网格版面 → 映射表第 2 行(中性无衬线),标题和正文都用 Noto Sans SC 400 / 600。虽是室内 / 建筑行业,但版面不是衬线 / 编辑感,所以不用 Noto Serif SC;需求区标题中文行高 1.4 |
| 原站的四字母小写字标 | 虚构工作室名 **Orsa**,字标「orsa」:4 个都是 x 高度的小写字母(与原字标一致,没有上伸部),Poppins 600 下宽高比 1360 : 370 和原字标几乎一样,能撑满宽度;库里没有同名 |
| 照片的蓝色双色调(原站是预处理好的图片) | CSS 复刻:照片 `grayscale(1) contrast(1.08)`,上面叠一层 #424b9b、`mix-blend-mode: lighten`。取色:原站照片最暗处 ≈ rgb(64,72,152)(即 #424b9b),亮部为中性灰 ≈ rgb(230,231,226);lighten 让暗部恰好变成 #424b9b、亮部保持灰色,和原站一致。悬停时这层淡出、照片恢复原色(原站悬停换成彩色原图) |
| 原站建筑类项目的房屋渲染图、吊灯线稿 | 自绘等轴测房屋线稿 SVG ×3 + 吊灯线稿 SVG ×1(#424b9b 描边、浅蓝阴影) |
| 页脚 | 加了一个自绘小房子线稿图标(44 × 40 SVG)放在地址左侧 |
| 原站团队合影(圆形,蓝底方块) | Lorem Picsum 建筑仰拍照片放在同样的蓝底方块圆形里(不用人物照) |
| Instagram 五张室内照 | Lorem Picsum 室内 / 建筑彩色方图 |
| 原站项目卡片标题是 `div` | 本模板用 `h2`:页面有 `h1`(字标),卡片标题用 `h2` 让标题层级不跳级(h1 → h2),这会让 compare.js 的规则猜成 content,见验收记录 |
| GSAP ScrollTrigger 揭示 | 同参数的 CSS / motion:卡片 y 20 → 0、透明度 0 → 1、0.5s ease-out,进入视口 5%;标签标题同参数 + 0.1s 延迟、进入 20%;分隔线 scaleX 0 → 1、2.6s power1.inOut、延迟 0.6s |
| 文案、项目名、地址 | 全部虚构重写(Orsa、Alder Street Flat、Fennel Court 14/3 等),中文另写 |
| Instagram 区的悬停 | 原站该区有过渡但没读到具体悬停效果;按原站过渡表里的 `opacity 0.3s cubic-bezier(0.5,0.5,0,1)` 做成透明度 0.8。页脚链接同理用原站 0.6s 过渡、悬停变白(原站悬停结果未采到,属推断) |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 轮播 1 / 卡片 1 Alder Street Flat | `https://picsum.photos/id/625/…` | Breather — https://unsplash.com/photos/DEdM9Vs6s8w |
| 轮播 2 / 卡片 2 Brickwork Loft | `https://picsum.photos/id/1008/…` | Benjamin Combs — https://unsplash.com/photos/5L4XAgMSno0 |
| 轮播 3 / 卡片 3 Birch Balcony Flat | `https://picsum.photos/id/305/…` | Dominik Martin — https://unsplash.com/photos/B6uUPYt7wz4 |
| 轮播 4 / 卡片 4 Spiral Gallery | `https://picsum.photos/id/949/…` | Drew Patrick Miller — https://unsplash.com/photos/VLT62-JzddA |
| 卡片 5 Oak Window House | `https://picsum.photos/id/311/1296/976` | Logan Adermatt — https://unsplash.com/photos/VkF8pVVoFg0 |
| 卡片 6 Tern Desk Studio | `https://picsum.photos/id/201/1296/976` | Craig Garner — https://unsplash.com/photos/YoadQb46v6k |
| 卡片 7 Cloister Wine Bar | `https://picsum.photos/id/546/1296/976` | Hartmut Tobies — https://unsplash.com/photos/O9TEKuI1Icw |
| 卡片 8 Stairwell Clinic | `https://picsum.photos/id/954/1296/976` | Todd Quackenbush — https://unsplash.com/photos/JJB_K8aCPU4 |
| 卡片 9 Greenhouse Office | `https://picsum.photos/id/208/1296/976` | Martin Wessely — https://unsplash.com/photos/NYxxuBSQzp4 |
| 卡片 10 Long Bench Hall | `https://picsum.photos/id/153/1296/976` | Charlie Foster — https://unsplash.com/photos/xpkmxDGPz0Y |
| 卡片 11 Linen Bedroom Flat | `https://picsum.photos/id/691/1296/976` | David Mao — https://unsplash.com/photos/m0l5J8Lqnzo |
| 卡片 12 Clay Kitchen House | `https://picsum.photos/id/635/1296/976` | André Freitas — https://unsplash.com/photos/uu5PfAzu0s4 |
| 卡片 15 Cobalt Café Corner | `https://picsum.photos/id/1068/1296/976` | Padurariu Alexandru — https://unsplash.com/photos/iNmouRApXYM |
| 卡片 16 Nave Concert Hall | `https://picsum.photos/id/508/1296/976` | Jeff Sheldon — https://unsplash.com/photos/u3gES0SUsnI |
| 卡片 17 Balcony Block | `https://picsum.photos/id/887/1296/976` | Roman Kraft — https://unsplash.com/photos/7sMHTVJ0OTA |
| 卡片 18 Whitewash Villa | `https://picsum.photos/id/947/1296/976` | Anthony DELANOIX — https://unsplash.com/photos/vNAZubsDWMg |
| 卡片 20 Pour-Over Coffee Bar | `https://picsum.photos/id/1060/1296/976` | Karl Fredrickson — https://unsplash.com/photos/TYIzeCiZ_60 |
| 卡片 21 Iron Market Hall | `https://picsum.photos/id/616/1296/976` | Sylwia Bartyzel — https://unsplash.com/photos/sfO5mHyObtM |
| 卡片 22 Skyline Lounge | `https://picsum.photos/id/378/1296/976` | Charles Forerunner — https://unsplash.com/photos/3fPXt37X6UQ |
| 卡片 23 Terrace Museum | `https://picsum.photos/id/1081/1296/976` | Julien Moreau — https://unsplash.com/photos/688Fna1pwOQ |
| 卡片 24 Tower Grid Offices | `https://picsum.photos/id/948/1296/976` | Mihail Ribkin — https://unsplash.com/photos/VjmlDjePHjE |
| 卡片 25 Fin Chapel | `https://picsum.photos/id/942/1296/976` | Carl Nenzen Loven — https://unsplash.com/photos/busqfOj6i80 |
| 工作室圆形照片 | `https://picsum.photos/id/1048/900/900` | Anthony DELANOIX — https://unsplash.com/photos/b5POxb2aL9o |
| Instagram 1 玻璃茶壶 | `https://picsum.photos/id/225/440/440` | Vee O — https://unsplash.com/photos/hGO27G5tZJ8 |
| Instagram 2 弧形屋檐 | `https://picsum.photos/id/936/440/440` | LoboStudio Hamburg — https://unsplash.com/photos/awnHOXjsdT4 |
| Instagram 3 玻璃塔楼 | `https://picsum.photos/id/1031/440/440` | Mike Wilson — https://unsplash.com/photos/rM7B4DheQc0 |
| Instagram 4 运河房屋 | `https://picsum.photos/id/164/440/440` | Linh Nguyen — https://unsplash.com/photos/agkblvPff5U |
| Instagram 5 楔形转角建筑 | `https://picsum.photos/id/939/440/440` | Alec Cutter — https://unsplash.com/photos/Sfn8f32ZIj0 |
| 卡片 13 / 14 / 19 房屋线稿、卡片 26 吊灯线稿、页脚房子图标、字标 | 内联 SVG(自绘) | — |
| 图标 | lucide `X`(关闭菜单、清除筛选) | ISC |

轮播用 1920 × 1080,卡片 1296 × 976。照片均为 Unsplash License(经 Lorem Picsum)。先把全部约 990 张 Picsum 缩略图拼成对照表挑出室内 / 建筑候选,再把候选逐张按 600px 宽看过:上表各张没有品牌标志和可读文字。看过后弃用的:48(苹果标志)、445(笔记本屏幕内容)、513(店招和门牌数字)、534(尺子刻度数字)、834(装饰画上的字)、882(杂志文字)、1059(海报文字)、946(门牌「2」)、618(穹顶上的刻字)、365(书页手写字)、1065(墙上小牌子)、42 / 192(背景里模糊的招牌)、782(宗教符号,不适合作商业示例)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.duo` 双色调、`.card` 悬停、`.reveal`、`.line`、`.slide`、`.menu`、`.float-logo`、`.lang-btn`)
- [x] 每个素材位置都有完整地址("must be exactly this URL");4 张线稿给出完整 SVG 代码
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(揭示 0.5s ease-out / y 20、标题延迟 0.1s、分隔线 2.6s 延迟 0.6s、轮播 1s 交叉淡入 + 5s 自动、悬停 0.6s cubic-bezier(0.5,0.5,0,1)、菜单 0.6s;每个区块写明有无)
- [x] 所有图标都写了 lucide 组件名和尺寸(`X` 32 / 18)
- [x] logo 是完整 SVG 代码(字标、菜单按钮两条线、页脚房子)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都按 prompt.md 写;两边中文字典逐条一致,69 条)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**97 / 100(59 / 61 项通过),结论:未达标(96.7 < 98)**,没用 `--map` / `--pinned`(原站 sticky 为空,不是钉屏站)
  - 各轮:95(第一次,按钮字号 16 vs 14 + 两个角色)→ 97(菜单按钮设 14px、需求区宽度 920px)→ 97(编译后)→ 97(宽屏改为与原站一致的 1536 / 1856 两级容器、轮播改成视口高)→ 97(中文介绍末行孤字改写后重新编译、重打)。连续几轮不涨,剩下两项按规则不修,停止修改
  - 剩余 WARN 2 项(都是 extract.js 按标签规则猜的区块角色,截图上两边是同一种区块):
    1. `#1 角色 other → hero`:本模板把字标放在 `<h1>` 里(原站字标是没有标题标签的 SVG 链接),规则见到前 3 块里的 h1 就判成 hero。保留 h1 是页面语义需要,不删
    2. `#3 角色 other → content`:项目卡片标题用 `h2`(原站是 `div`),规则见到 h2 就判成 content。用 h2 是为了标题层级 h1 → h2 不跳级;改回 div 能过这项,但那就是删语义标签凑分,所以不改
  - 通过项:色板(页面 #e7e7e4、背景 #e7e7e4 / #424b9b / #ffffff、文字 #8b8b89 / #000000 / #e7e7e4、强调色 #ffffff)、h2 18px / 400、button 14px / 400、容器 1856px、页面总高 13064 vs 12841、9 个区块的数量 / 列数(8、1、2、26、1、1、5、8、2)/ 高度 / 动效、主次按钮高度 49 / 39 + 圆角 32px + 底色 + 悬停、最常用圆角 32px、无阴影无渐变、手机导航(无链接)、手机 #0 8 列 / #2 2 列
- 未比较项(原站读不到 h1 / h3 / body / small):手量——字标原站 1360 × 369(1440 宽),本模板 1360 × 370;工作室介绍原站 36px / 57.6px,本模板相同;需求区标题原站 48px / 57.6px、宽 880,本模板 48px、最大宽 920(3 行,同原站);卡片标题 18px / 27px、分类 14px / 21px,两边一致
- 交互实测(编译后):菜单按钮打开 → 面板 `open`,Esc 关闭(visibility hidden)、关闭按钮关闭;轮播「下一张」/「上一张」可用,从 1 往前回到 4,计数行同步,5 秒自动切换;滚过轮播顶部后小字标出现;卡片悬停 → 滤镜 none、蓝色层透明度 0、标题 rgb(0,0,0)、图片 `inset(0 0 16px)`;筛选 Architecture → 8 张、出现 ×,清除后回到 26 张;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、标题变中文、刷新后仍中文、切回 EN 还原
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Orsa、orsa、Pinterest、Instagram、@orsa.studio、hello@orsa.example、Poppins、Unsplash、电话、EN)。中文首屏、工作室区、需求区、网格、页脚截图都看过;工作室介绍原来最后一行只剩「间。」,已改写为「…都安静、贴身、经久耐用。」,现在 6 行无孤字
- 字体实测:document.fonts 里 Poppins 400 / 600、Noto Sans SC 400 / 600 都是 loaded
- 手机 390:首屏、网格、工作室区、页脚、菜单截图都看过,和原站手机首屏并排一致(竖线顶栏 + 字标 + 双色调照片 + 白胶囊);无横向溢出(scrollWidth 390);按钮文字不折行。滚动后左上小字标会压在内容上,和原站同样处理
- 宽屏:原站 1920 → 页高 13612、字标 1840、网格卡片 736;2560 → 13961、2480、736。本模板 1920 → 13449、1840、736;2560 → 13801、2480、736。两边截图看过
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react / motion / lucide 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏竖线 + EN/中文 + 满宽字标 + 轮播照片顶部);首屏照片只露出顶部一条,忠于原站首屏
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON,37 个文件约 6.4MB)和人工检查截图目录(约 0.9MB);输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`065aa4c5e759`
- 详情页:https://design-vault-chi.vercel.app/t/065aa4c5e759
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3bmcp2.html` 和 `cover-mw3bmcp2.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
