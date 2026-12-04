# Epochline · Dark Dot-Field Web3 Research Lab Site

来源:https://www.temporal.xyz/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP,用 playwright-core 直跑探针脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,单文件,无外部图片)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **Web3**,标题 `Epochline · Dark Dot-Field Web3 Research Lab Site` / `Epochline · 暗色点阵风 Web3 研究实验室官网`,标签 `Dark, Mint accent, Dot-matrix canvas, Italic highlight word, Hairline grid, Code window, Bilingual EN/ZH` / `暗色, 薄荷绿强调色, Canvas 点阵, 斜体高亮词, 发丝线网格, 代码窗口, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

固定顶栏(68px,透明 → 滚动 8px 后 `rgba(10,10,10,.86)` + 薄荷绿发丝底线;logo、居中 6 个全大写小链接、右侧 Careers + EN / 中文;< 1024px 收成菜单按钮)→ 首屏:9vw(1440 下 129.6px,上限 144px)四行大标题,最后一个词「speed」薄荷绿斜体、5.2s 呼吸缩放并随鼠标轻微平移 / 旋转,右侧 56% 宽 canvas 点阵球(5200 点,斐波那契球面 + 随机抖动,0.08 rad/s 旋转)→ 产品区「Slipstream」:脉冲圆点小标题 + 发丝线两栏卡片(72px 标题 + 正文 + 两个直角按钮 / 代码窗口,带 7s 呼吸光晕)→ 文章区:小标题 + 46px 标题 + 「Browse all notes」,精选文章两栏(标签、46px 标题、长段正文、日期作者 / canvas 点阵波浪),三张文章卡(色块 + 文字)→ 页脚:「Start a conversation.」、92px 邮箱链接、巨型薄荷绿 logo + 字标、底栏四个链接 + 版权。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Rand(自托管商业新怪诞体,400 + 斜体) | Inter 400 正体 + 斜体(Google Fonts,按映射表:Neue Haas / Helvetica 类 → Inter) |
| 等宽 JetBrains Mono | 同名(Google Fonts) |
| 中文 | Noto Sans SC 400(科技站 → 中性无衬线行;英文 400 不需加粗;中文大标题行高 1.3,首屏和产品区标题在中文下改为「前半句一行 + 高亮词与后半句不折行」并缩小字号,避免断在词中间) |
| 首屏点阵球(原站自己的 canvas 脚本) | 自己写的 canvas 2D:斐波那契球面 5200 点 + 随机抖动 + 按深度调透明度,缓慢旋转;没有复制原站脚本 |
| 精选文章的点阵波浪 | 自己写的 canvas 2D:90×46 点的透视平面,双正弦起伏随时间漂移 |
| 代码块 | 自己写的伪 CLI(`slip submit …`),不是原站的 API 示例 |
| logo(字母形折线) | 自画三条错位斜平行四边形 SVG |
| 文章卡 | 只有色块 + 文字(原站也无图),标题 / 作者 / 日期全部虚构 |
| 文案 | 全部重写:虚构品牌 Epochline、产品 Slipstream、作者 Ines Calder / Tomas Reyna;中文另写,不逐词直译 |
| 原站手机端页脚巨型字标溢出被裁 | 本模板用 16.4vw 让它在 390 宽下完整显示(选择更接近「完整字标」的读法) |
| 顶栏右侧只有 Careers | 右侧加 EN / 中文 切换(按钮 15px,双语规则要求) |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏点阵球、文章点阵波浪 | 内联 canvas 代码生成 | 自写 |
| logo、图标 | 内联 SVG / lucide(ArrowRight、Menu、X) | 自绘 / ISC |

没有任何照片、视频或外部图片(按任务要求)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(hairline、breathe-glow、pulse-dot、breathe);两个 canvas 给出了完整算法和参数
- [x] 每个素材位置都有明确的占位说明(无外部素材,全部 canvas / SVG)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(顶栏淡入 0.54s、首屏 0.72s stagger 0.08、揭示 y 40/32 → 0 0.72s cubic-bezier(0.22,1,0.36,1)、呼吸 5.2s、光晕 7s / 14s、脉冲 2.2s、鼠标跟随 0.002 / ±4px / ±0.6deg / lerp 0.1、悬停 120ms)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 preview.html 按 prompt.md 写,类名、文案、字典一致)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html)**:
  - 计分方式 `--mobile-map`(只对齐手机端区块,桌面端按序号):**100 / 100(69 / 69),结论:量化达标**。对照表 `--mobile-map "0:0,3:1,4:2,5:3,6:4,7:5,8:6,9:7"`
  - 按序号(不加 map):94 / 100(66 / 70),4 条 WARN 全在「手机端列数」
  - 为什么用 `--mobile-map`:手机端两边块数不同(原站 10 块、本模板 8 块),原站 #1(top 227、390 高的 `<nav>`,角色 nav)和 #2(top 373、608 高)叠在首屏内部,是隐藏菜单 / 点阵球容器之类的层,本模板没有对应块,从 #1 起整体错位两格。对齐后原站 #3 文案栏 ↔ 本模板 #1、#4 代码块 ↔ #2、#5–#9 ↔ #3–#7,逐块看截图一致。桌面端 6 块对 6 块,按序号全部 PASS(角色、列数、高度、动效)
  - 各轮:73 → 96 → 93 → 99 / 94 → 100 / 94(编译后不变)。改过的:产品区光晕从子元素改成 `::before`(原来被算成一块)、文章区揭示动画放到子元素上、产品卡手机端内边距与代码窗高度、代码窗标题栏结构
- 未比较项:无(compare.js 没有打印「未比较」)。手量:首屏 h1 原站 129.6px / 本模板 129.6px(1440),1920 / 2560 下两边都是 144px、宽 760px;点阵 canvas 两边 1920 下 1075 宽、2560 下 1434 宽;页面总高 1920 下原站 4398 / 本模板 4437
- 动效:原站滚动揭示 5 组 / 预览 5 组(y 40/32 → 0,0.72s);吸顶顶栏两边都有(fixed,滚动后加底色);悬停:主按钮实测 `#6ef0dc → #4fb8a8`,次按钮反白,链接变薄荷绿;鼠标跟随:原站斜体词 factor 0.0024、旋转 0.43° / 预览实测 factor 0.0018、旋转 0.42°(同一深度组,一层);循环动画:呼吸、光晕、脉冲都有
- 交互实测:手机端菜单按钮开 → `aria-expanded=true`、面板显示;再点关闭;滚动 300px 后顶栏底色 `rgba(10,10,10,0.86)`;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`;无控制台错误
- i18n-check:1440 / 390 × en / zh **全部通过**(放行:品牌名、人名、平台名、代码行里的命令和参数、邮箱)。代码行按项目约定不翻译,只翻译两行注释。中文首屏、产品区、文章区、页脚截图看过,无难看断行
- 肉眼对照 1440×900 / 390×844:区块顺序、黑底 + 薄荷绿、标题层级(130 / 72 / 46 / 28px)、直角按钮、发丝线面板、留白节奏与原站一致;原站点阵球的点更密更亮一些,本模板 5200 点、透明度 0.22–0.9 已接近
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:用 react 类型 + motion / lucide 的类型 shim 跑 `tsc --strict --noEmit`,0 错误
- 封面:make-cover.mjs 截首屏 1440×900 → 1200×750 webp(顶栏 + 大标题 + 点阵球),首屏只有文字和点阵,没有照片
- 临时文件:按任务要求只删除 scratchpad 下 `site-capture/temporal.xyz/` 整个目录(原站截图、探针 JSON、预览截图),未使用 cleanup-temp.py

## 上传记录

- 2026-11-14:用户看过预览后要求发布。发布前做了品味检查:页面没有外链图片(点阵球体和波浪是原站本身的抽象图形),无空色块,字体 Inter / JetBrains Mono 不在禁用名单。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `4b8d25784a13`;上传前按品牌名查重,线上没有 Epochline
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览 43232 字节、封面 68344 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 113 个条目
