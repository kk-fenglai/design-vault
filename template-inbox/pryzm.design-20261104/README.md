# Veilcast · Grainy Gradient Texture Studio SaaS

来源:https://pryzm.design/(仅记录出处;本模板按其视觉语言重建,不含对方的代码、文案、图片、视频或字标)
生成:2026-11-04,site-to-template(云端会话,没有 Playwright MCP:探针用 `site-scout/scripts/run-probe.mjs` 跑,截图用 playwright-core 小脚本;i18n-check / i18n-extract / make-cover / compile-preview 用改了启动参数的临时副本跑在 `/opt/pw-browsers/chromium` 上,副本放在会话 scratchpad,不在仓库里)

**状态:量化达标,最终得分 100 / 100(按序号计分,编译后的 preview.html),没有用 `--map`;第 7 节人工检查已做完。**

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **SaaS**;标题 `Veilcast · Grainy Gradient Texture Studio SaaS` / `Veilcast · 颗粒渐变纹理生成工具 SaaS 官网`;标签、简介中英文见 meta.json;封面选 `cover.webp`(列表卡片靠它,不传会退回成运行整个网站的 iframe)
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构(1440 宽,页高 9111,原站 9360)

1. **导航**:fixed 64px,透明底 + 顶部黑色渐隐;左边自绘图标 + Instrument Serif 字标 "Veilcast"、Looks / Lab(BETA 胶囊)/ Pricing;右边 EN / 中文 开关、冰蓝 "Open workbench"、描边 "Sign in"(24px 高,同原站)。手机端链接收进左侧汉堡菜单,"Sign in" 收进菜单
2. **首屏**(100vh):48 张颗粒渐变色块组成的墙(8 列 × 6 行,14px 圆角 + 唯一的阴影 `0 12px 40px rgba(0,0,0,.45)`,下面 Geist Mono 小字标题),鼠标按住 1:1 拖动(原站 cursor grab、拖动位移 1:1,已用探针实测),页面滚动时墙以 0.35 倍速度上移(原站实测 scroll 300 → 墙相对位移 106);左下徽章 + 48px Poppins 600 标题,右下 15px 说明 + 两个按钮
3. **编辑器界面**:1104×600 的 #111418 框(18px 圆角),图标栏 / 预设面板 / 工具条 + 实时画布(网点 + 漂移光斑)/ 参数栏,全部 HTML/CSS
4. **Lab 节点图**:区块头 + 1000px 点阵画布,Gradient / Glass / Grain 三个节点经三条流动虚线(0.7s 循环,原站同名动画参数)接到 Output 预览
5. **Looks 网格**:4 列 8 张卡(18px 圆角、悬停上移 2px / 300ms,原站读到的 `-translate-y-0.5`)
6. **Ship**:区块头 + 790px 灰色实时背景(模糊黑色光球缓慢漂移 + 颗粒),左下玻璃代码卡(black/55 + 12px 背景模糊)
7. **价格**:月付 / 年付切换 + Free / Pro 两张卡(Pro 9 项)
8. **FAQ**:左 320px 标题,右侧 7 条常开问答,发丝线分隔
9. **订阅**:830px 模糊绿叶照片框 + 三段黑色渐变,底部居中表单
10. **收尾 CTA**:48px 两行标题 + 两个按钮
11. **页脚**:sticky 在 `<main>` 下面、随滚动露出(原站同样的结构:footer `position: sticky`,高 478,本模板 483);模糊照片底、品牌 + 订阅框、三列链接、底栏

全站滚动揭示:opacity 0→1、y 24→0、blur 8px→0,0.7s(原站 10 组揭示,标题截图里能看到模糊过渡);Lenis 平滑滚动,默认参数(探针只读到 lenis,没读到参数)。

平板(2026-12-25 改):节点图的内容横跨 122 到 982px,所以 1280 以下把它的中心对准窗口中间,1024 以下缩到 0.8,手机仍是 0.33。页脚在 1024 以下改成上下排、不再吸底。工作台在 1024 以下收起预设面板,工具条才放得下,「Share」「Export」不再压到「Gradient」。输入框提示换成 `you@example.com`。

手机(2026-12-30 改):工作台工具条只留「Snapshot / Reset / Shuffle / Share / Export」。「Fit / 100% / Loop」在 768 以下收起:八个词一行放不下,而且手机上双指就能缩放。390 以下按月 / 按年两个按钮随窗口变窄,订阅卡片改成随文字变高。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 品牌名、衬线图片字标 | 虚构 **Veilcast**(与库里 Keel、Cook Forward、Lanternloop、Fernglass、Sotto Records、Noon Ritual、Galeward、Grillfolk、Perigee、Helm North、Orsa、Office of Fine Signals、Ember Reach、Hotta Lotta、Halbfett、Saga Ivenholm、Afternow、Rooms of Rouge、Popkern、Tagfall、Fieldnote、Vistareel 都不重复);图标自绘(圆角方框 + 三道弧线),字标用 Instrument Serif |
| 产品概念(背景生成器的 Studio / Flow / Remix / Embed) | 同类不同名:Workbench / Lab(节点)/ Fork / Ship;全部文案、色块名、价格($8 / $80)、FAQ 重写 |
| 字体 Poppins / Inter / Geist Mono | 原样使用(均为 Google Fonts) |
| 中文字体 | Noto Sans SC 400/500/600(气质表「中性无衬线、SaaS、科技」行);中文标题行高 1.3,字距归零 |
| 首屏 48 张 WebGL 渲染图 | 12 种 CSS 画法(radial / conic / repeating-linear 渐变、网点、棱纹、像素块)+ SVG feTurbulence 颗粒;其中 3 种叠一张模糊的 Picsum 照片(对应原站「Photo & Grain」类) |
| 编辑器录屏视频(webm,1 个) | **不用视频**,用 HTML/CSS 搭编辑器界面,中间画布是 CSS 动态网点渐变。理由:原视频内容是产品界面录屏,库存视频(Mixkit)替代不了界面,界面重建最接近原站;因此 Mixkit 视频未使用 |
| Embed 区的 WebGL 实时背景 | CSS 灰色渐变 + 4 个模糊黑色光球(12s 漂移)+ 颗粒 |
| 支付服务商标志 | 改成锁形图标 + "Secure checkout, taxes handled for you" |
| 首屏宽屏表现(原站无限拖动画布) | 墙按 `max(1, 宽/1900, 高/1500)` 等比放大,1920 / 2560 不露边;拖动有边界 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏色块 "Moss Ghost"(lk-2) | `https://picsum.photos/id/177/600/600` | Danka & Peter — https://unsplash.com/photos/tvicgTdh7Fg |
| 首屏 "Valley Scan" / 卡片 "Moss Veil"(lk-4) | `https://picsum.photos/id/11/600/600`、`/600/450` | Paul Jarvis — https://unsplash.com/photos/Cm7oKel-X2Q |
| 卡片 "Lily Shade"(lk-13) | `https://picsum.photos/id/306/600/450` | Schicka — https://unsplash.com/photos/6T7kfc3VitU |
| 首屏 / 卡片 "Petal Static"(lk-10) | `https://picsum.photos/id/152/600/600`、`/600/450` | Steven Spassov — https://unsplash.com/photos/tVIqMgGlAG0 |
| 订阅框、页脚背景 | `https://picsum.photos/id/28/1600/1200`、`/1600/600` | Jerry Adney — https://unsplash.com/photos/_WiFMBRT7Aw |
| 其余色块、编辑器画布、节点预览、实时背景、颗粒 | CSS / SVG 代码绘制 | — |
| 图标 | lucide `Menu`、`Sparkles`、`ArrowRight`、`ArrowUpRight`、`Layers`、`MousePointer2`、`Bookmark`、`FolderOpen`、`BookOpen`、`Mail`、`ChevronUp/Down`、`Check`、`Lock` | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。先拼 24 张 300px 缩略图对照表挑候选,再把 5 张逐张放到 600px 宽看过:都没有可读文字、招牌或品牌标志(177 是背包客背影,人物不可辨认且在页面里被模糊 10px)。

## 检查清单(design-prompt-spec 第五节)

- [x] 开场列出全部依赖(React、Tailwind CSS v4、motion/react、lucide-react、lenis),≤ 25 词描述主视觉
- [x] 字体有 Google Fonts 链接,并映射到 Tailwind 变量(`--font-sans / display / mono / serif`)
- [x] 每个特效都有可直接粘贴的 CSS(grain、13 个 look、wall、canvas-live、dots、edge、fluted、live-bg、orb、lang-switch)
- [x] 每个素材位置都有完整地址("must be exactly this URL");色块墙给了完整数据数组和排布公式
- [x] 每个区块都有容器类名、布局类名、逐字文案
- [x] 动画都有具体参数(入场 0.8s + 0.08 错开、揭示 0.7s blur 8px、拖动 1:1 / 滚动 0.35、虚线 0.7s、漂移 14s、光球 12s、悬停 scale 1.03 / 上移 2px),每段写明有无悬停
- [x] 图标写了 lucide 组件名和尺寸;logo 是完整 SVG
- [x] 形容词计数 0、对方域名计数 0、编号段落 18 个;没有相对引用和二选一
- [x] preview.html 先调到达标,prompt.md 按最终预览写全,App.tsx 只依据 prompt.md 写;三处中文字典一致(168 条)
- [x] App.tsx 用 `tsc --noEmit` 粗检:除缺少 react / motion / lucide / lenis 类型(仓库未装 node_modules)引起的报错外无语法错误

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,按序号)100 / 100(88 / 88 项通过),结论:量化达标**;没有用 `--map`
  - 各轮:第一轮 88(WARN:#2 编辑器列数、#5 / #9 / #11 角色、次按钮底色、手机 6 处列数)→ 工具条移进画布列、照片卡改 `<img>`、FAQ 改 `<dl>`、收尾 CTA 降到 498px 高、Free 按钮改 white/5、Lab / Ship 头和主体合成一个包裹层(桌面拆开、手机合并,同原站)、手机页脚取消 sticky → 99 → 手机编辑器加预设条 → 100 → 加中文、编译、改 100vh 首屏、宽屏放大后仍 100
  - 区块对照(原站 → 预览):hero 900/900、footer 478/483、编辑器 657/600(3 列)、Lab 头 144/138、节点图 1000/1000(4 卡)、Looks 883/895(4 列 8 卡)、Ship 头 188/162、Ship 演示 828/788、价格 1055/1114(2 列 2 卡)、FAQ 900/792(2 列)、订阅 1053/1054、收尾 492/498
  - 色板:页面 #000、背景 #000 / #111418 / #000@45%(预览 @50%)、文字 #ebffff@60% / #e6fcff / #fafafa@90%(预览 #fff@90%)、强调 #111418 / #d3e7ff 全部通过;字号 h1 48/600、h2 36/600、h3 14/600、body 14(预览 15,±12% 内)、small 12/500、button 12/500
  - 滚动揭示:原站 10 组,预览 8 组(Lab 头与节点图、Ship 头与演示各合并为一次揭示);sticky 都是页脚
- **未比较项**:无(compare.js 没有打印「未比较」)
- **剩余 WARN**:无
- **i18n-check**:全部通过(1440 / 390 的 EN 和中文都无漏翻、无溢出;放行词为品牌名、人名、平台名、代码卡里的标识符和格式名)。看过中文首屏(桌面 / 手机)、价格区和页脚:中文首屏标题改为「拖一下，纹理独此一份」避免两字孤行,其余无难看断行
- **人工检查(verify.md 第 7 节)**:
  1. 首屏大标题:原站 48px / 600 Poppins 左下,预览相同;主按钮 32px 高 8px 圆角 #d3e7ff,相同
  2. 图片:5 张照片逐张 600px 看过,无文字和标志(见素材来源)
  3. 中文:首屏、价格区、页脚截图看过
  4. 手机 390:首屏、编辑器、Lab、Looks、价格、FAQ、页脚和原站并排看过;按钮不折行(导航按钮加了 `whitespace-nowrap`)
  5. 宽屏:原站 1920 / 2560 页高 9540、首屏 1080、卡片宽 261;预览页高 9111、首屏 1080、卡片宽 261;2560 下色块墙放大铺满不露边
  6. 交互:拖动墙(translate −470,−330 → −770,−430)、月付 / 年付切换(价格 $8 ↔ $80)、语言切换(`<html lang>` = zh-CN、`localStorage.lang` = zh)、手机菜单开 / 关都实测通过
  7. 外部请求只有 fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(lenis@1.1.13)、picsum.photos / fastly.picsum.photos,没有请求对方域名
- 清理:原站截图和采集数据只存在会话 scratchpad 的 `site-capture/<原站域名>/`,打分完成后已整个删除;输出目录里没有原站截图,对方域名只出现在本文件「来源」一行

## 上传记录

- 日期:2026-11-05
- 线上 id:`bed1b7974302`
- 详情页:https://design-vault-chi.vercel.app/t/bed1b7974302
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3ch5jy.html` 和 `cover-mw3ch5jy.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
