# Halyard · Cobalt Pixel-Seam Web3 Infrastructure Site

来源:https://www.cantor8.io/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP,用 playwright-core 直跑探针脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,单文件;所有图都是代码生成的 SVG,无外部图片)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **Web3**,标题 `Halyard · Cobalt Pixel-Seam Web3 Infrastructure Site` / `Halyard · 钴蓝像素过渡 Web3 基础设施官网`,标签 `Cobalt blue, Radial line orb, Pixel-cube transitions, Pinned horizontal cards, Circuit line art, Bilingual EN/ZH` / `钴蓝, 放射线球, 像素方块过渡, 钉屏横向卡片, 电路线稿, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

固定顶栏(66px,透明;logo 左,居中一个玻璃药丸 5 个链接、右侧药丸 Careers / Company / Get in Touch / EN·中文;药丸底色随下方区块变:钴蓝上 `rgba(3,45,110,.75)`、墨黑上 `#0e0e0e`、白底上 `#044ab3`;< 1024px 收成「Menu」+ 四方块图标,菜单 clip-path 展开)→ 首屏:满版钴蓝,居中 37.5vw 白色放射线球(220 条弯曲辐条 + 120 个外圈点,120s 一圈),左下 3.9vw 两行标题 + 分体按钮,右下「SCROLL DOWN」→ Foundation:等宽小标签 + 5vw 标题,双线圆角电路走线(滚动时描出),右侧 h3 + 正文 + 按钮 → 合作方:居中标题 + 段落,6 列错落 8 个半透明方块(虚构字标)→ 像素方块过渡到墨黑 → Platform Modules:6vw 标题 + 右侧说明,钉屏 100vh 舞台里 7 张钴蓝电路卡横向滑动并以不同速度上漂(手机端改成横滑轮播 + 圆点)→ 左图(塔楼线稿)右文 → 像素过渡回钴蓝 → 应用场景:5vw 标题,四个场景沿电路走线错落排布 → 像素过渡到白 → Latest News:3 张方角新闻卡(手机端 7 张横滑)→ CTA:白底钴蓝电路走线 + 等宽标注,左侧小标签、右侧 4.5vw 标题 + 钴蓝按钮,左下收尾段落 → 墨黑页脚:订阅表单、四列链接、大 logo、版权与法律链接。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 PP Neue Montreal(商业字体) | Geist 400 / 500(Google Fonts;2026-11-13 用户嫌 Work Sans 不够高级,改用 Geist;标题保留 -0.02em 字距收紧) |
| 等宽 Fragment Mono | 同名(本身就在 Google Fonts) |
| 中文 | Noto Sans SC 400 / 500(中性无衬线、科技 / 金融行;英文 400 不需要加粗;中文标题行高 1.3、字距 0;手机端首屏中文保持两行) |
| 首屏 canvas 放射线球 | 自己写的 SVG 生成函数(固定种子随机,弯曲二次贝塞尔辐条 + 外圈点),CSS 120s 匀速旋转;没有复制原站脚本 |
| 「电路板」走线纹理 | 自写的双线圆角折线(第二条偏移 20/16px、透明度减半),路径和原站不同,滚动进入视口时 stroke-dashoffset 描出 |
| 区块之间的像素方块过渡 | 自写的 25 列方格生成函数(相邻两区块的颜色 + 5% 青色 #70e3fe),固定种子 |
| 合作方 logo | 8 个虚构字标(Torva、Halden Ledger Society、Strata、Pellam Labs、Ostrom Capital、Ledger Guild、Wexford Chain Society、Silvan Partners),SVG 画在半透明方块里 |
| 产品卡芯片 / 电路图 | 7 张自绘线条 SVG(处理器、嵌套走线、同心方框、总线、寄存器块、阶梯走线、交错走线) |
| 「Built for real-world…」摩天楼照片 | 按要求不用照片:钴蓝底上的三座塔楼仰视线稿(SVG) |
| 新闻照片 | 7 张钴蓝底白色线稿(笔记本、信号塔、通道箭头、地球、柱状图、同心环、堆叠方块) |
| 原站卡片箭头随鼠标的微位移 | 改成悬停时箭头飞出 / 飞入(按钮和产品卡共用),最接近原站「箭头会动」的读法 |
| 新闻区原站分类标签 | 方角标签,新闻卡圆角 0(与原站一致) |
| 文案 | 全部重写:虚构品牌 Halyard、虚构网络 Strata、产品 HL Vault Wallet / HL Mint / HL Reserve 等;中文另写,不逐词直译 |
| 顶栏右侧 | 多了 EN / 中文 切换(双语规则要求),手机端放在 Menu 按钮左侧 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 放射线球、电路走线、像素过渡 | 内联代码生成(SVG / CSS) | 自写 |
| 合作方字标、产品电路图、塔楼图、新闻图 | 代码生成的 SVG data URI | 自绘 |
| 图标 | lucide `ArrowUpRight`(ISC)、自绘 logo / 四方块菜单图标 | — |

没有任何照片、视频或外部图片(按任务要求)。preview.html 只请求 fonts.googleapis.com、fonts.gstatic.com 和 cdn.jsdelivr.net(lenis@1.1.13)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、lenis)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(index.css 全文);放射线球、走线、像素过渡、线稿给出了完整生成代码
- [x] 每个素材位置都有明确说明(无外部素材,全部代码生成)
- [x] 每个区块都有容器类名、布局类名、内容原文(含卡片位置表)
- [x] 所有动画都有具体参数(首屏行 0.95s cubic-bezier(.16,1,.3,1) 错开 0.08s、按钮 0.62s 延迟 0.45s、揭示 y 40 → 0 0.62s cubic-bezier(.22,1,.36,1)、走线描出 1.8s、球 120s、标签闪烁 1.2s、悬停 .42s / .45s / .4s、Lenis lerp 0.1、钉屏位移公式)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 preview.html 类名、文案、字典、生成函数一致)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html)**:**100 / 100(99 / 99 项通过),计分方式:按序号,结论:量化达标**。没用 `--map`:两边桌面 14 块 / 手机 13 块逐块对上(原站 14 块里包括首屏 canvas 层、Foundation 走线层、CTA 走线层这类无文字的装饰层,本模板对应位置也是独立的走线 / 球体层)
  - 各轮:93(容器宽度、#3 / #13 高度、#10 角色、手机 3 处列数)→ 100 → 编译后 100 → 修钉屏进度、CTA 标题断行后 100
  - 改过的:用例区标题由 h3 改成 `role="heading"` 的段落(原站该区没有 h3,规则会判成 features);按钮改成 `display:flex`(手机端整宽按钮与原站同为两栏);两处标题缩短 / 调宽避免多出一行
- 未比较项:h3 字号、body 字号(原站全部用 div,没读到)。手量:原站 Foundation 右侧小标题约 33px / 本模板 2.3vw = 33px;正文原站约 13.7px / 本模板 0.95vw = 13.7px;首屏 h1 两边 56.16px(1440)、74.88px(1920)、99.84px(2560)
- 宽屏 1920 / 2560:两边同量——h1 74.88 / 99.84px、h2 96 / 128px、顶栏 CTA 高 44 / 59px、合作方方块宽 295 / 396px 完全一致;页面总高原站 17204 / 22824,本模板 16393 / 21080;两边都无横向溢出;截图看过
- 动效:原站滚动揭示 2 组(走线 path 透明度),本模板走线也随滚动描出,另有标题 / 正文揭示;吸顶顶栏、钉屏舞台(sticky 900px)两边都有;循环动画(球旋转、标签闪烁)都有;平滑滚动 Lenis lerp 0.1 一致
- 交互实测:手机端 Menu 打开 → `aria-expanded=true`、clip-path `inset(0)`;再点关闭 → `inset(0 0 100%)`;主按钮悬停底色 `#fff → #e6edf8`,箭头飞出;滚到产品区顶栏药丸变 `#0e0e0e`、到白底变 `#044ab3`;钉屏横移 3800 / 4200 / 5000 / 6300px 处分别 -71 / -357 / -928 / -1748px;语言切换 `html[lang=zh-CN]`、`localStorage.lang=zh`,切回英文还原;无控制台错误
- i18n-check:1440 / 390 × en / zh **全部通过**(放行:品牌名、产品名、合作方名、人名地名、EN、Cookie)。中文首屏、Foundation 区、合作方区、页脚截图看过,手机首屏中文两行、无单字断行
- 图片:全部是自绘线稿和虚构字标,逐张看过,没有真实品牌标志或可读的第三方文字
- 手机 390:首屏、合作方、产品轮播、新闻、页脚与原站并排看过,按钮文字不折行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(lenis);编译后已无 cdn.tailwindcss.com;没有请求原站域名
- 禁用词计数:0;域名命中:仅本文件来源行
- App.tsx:`tsc --strict --noEmit`(react / motion / lucide-react / lenis 类型)0 错误
- 封面:make-cover.mjs 截首屏 1440×900 → 1200×750 webp(顶栏 + 放射线球 + 标题 + 按钮),首屏没有照片
- 临时文件:按任务要求只删除 scratchpad 下 `site-capture/cantor8.io/` 整个目录(110 个文件,约 7.1MB:原站截图、探针 JSON、预览截图),未使用 cleanup-temp.py

## 上传记录

- 2026-11-13:英文字体换成 Geist 后用户验收通过,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `e99fb857f715`
- 验证(不登录):中英详情页、封面、预览都是 200,预览和封面字节数与本地一致,线上预览加载的是 Geist;线上共 88 个条目
