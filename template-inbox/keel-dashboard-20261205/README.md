# Keel · Dark Business Banking Dashboard

来源:无外部网站。沿用库里已发布的落地页模板 `template-inbox/capital.xyz-20261103/`(Keel · 暗色企业银行账户落地页)的虚构品牌和视觉语言,手写的「内页」样板,第二期做「配套模板」关联时和它是现成一对。
生成:2026-12-05,手写样板(Inner Pages 第一期,见 `docs/specs/2026-12-05-inner-pages-design.md`)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **内页模板**,分类 **仪表盘**,标题 `Keel · Dark Business Banking Dashboard` / `Keel · 暗色企业银行仪表盘`,标签、简介中英两套照抄 `meta.json`;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,在预览里点一遍:90D → Reserve → 搜 zzz → Clear filters → Treasury(出错)→ Try again → Export

## 页面结构

一屏应用:左侧 240px 黑色侧栏(logo、公司切换条、5 个导航、设置、用户条)→ 右侧主列(唯一的滚动容器):日期 + 40px 细字问候、语言开关、「Send a payment」→ 四张账户卡片(选中的变米白)→ 米白现金流面板(范围切换、三个汇总数、上下双向 SVG 柱状图)+ 右列深色快捷操作 2×2 和账户信息 → 米白交易列表(搜索、收入 / 支出筛选、每次 8 条 + 「再显示」)。手机端:吸顶顶栏 + 280px 抽屉,账户卡片横向滑动,交易行把日期并进副标题。

## 状态覆盖(spec「States and data」五种 + 主流程)

| 状态 | 怎么进入 | 画面 |
|---|---|---|
| 加载中 | 切换账户或时间范围 | 汇总数、图表、交易列表变成脉动骨架 650ms(Treasury 首次 900ms) |
| 正常 | 加载结束 | 新数字、新柱子淡入;悬停柱子出提示框(收入 / 支出 / 净额) |
| 出错 | 第一次选 Treasury | 「Couldn't load Treasury activity」+ Try again;重试成功后 Treasury 正常 |
| 保存中 | 快捷操作「Export」 | Preparing…(转圈 1.2s)→ Exported(1.8s)→ 复原 |
| 空结果 | 搜 zzz,或 Reserve · 7D · Money out | 「No transactions match these filters」+ Clear filters |
| 时间段内无数据 | Treasury · 7D | 「No transactions in this period」 |
| 数据很多 | Operating · 30D(12 条)/ 90D(14 条)/ 12M(15 条) | 先显示 8 条 + 「Show 4 / 6 / 7 more」 |

图表数字由公式现算(`dayIn · d · (1 + 0.32·sin(1.9i + seed))` 等,写在提示词里),交易是 24 条逐字列出的假数据;两者刻意分开,不要求相加相等。

## 替代说明

| 项目 | 本模板 |
|---|---|
| 视觉语言 | 照搬 Keel 落地页:#040503 近黑底、#efece6 米白面板、#1a1a1a 墨色卡片、Inter 300 细字标题、JetBrains Mono 大写小标、`USD` 小前缀、薄荷绿只用于收益 / 正数 |
| 珊瑚红 #ed5145 | 落地页只用在 CTA 圆;仪表盘里没有对应的 CTA,所以**完全不用**,写进了 Design constraints |
| 图表 | 不用图表库,一个内联 SVG,`ResizeObserver` 量宽度,几何公式写在提示词 Chart 一节 |
| 头像 | 不用照片:交易方是首字母圆点(银行流水的惯例),用户是首字母圆 |
| 后端 | 无。余额、图表、交易、出错全部来自文件里的假数据 |

## 素材来源

| 位置 | 来源 |
|---|---|
| 全部图形 | 内联 SVG(logo、图表)+ lucide 图标,无外部图片或视频 |

## 检查清单(spec 第五节)

- [x] 开场写清了做什么、第一眼看到什么、技术栈(React + Tailwind v4 + motion/react + lucide-react)、素材政策(无图片)、字体
- [x] Scene and scale 写了参考视口 1440×900、列宽(240 / 1152 容器)、圆角体系、断点
- [x] 字体有 Google Fonts 链接,指定了 `--font-sans` / `--font-mono`
- [x] 特殊效果都有可粘贴的 CSS:panel-shadow、tabular、骨架脉动、转圈
- [x] 无外部素材,写明 "No images: everything is drawn in code, the chart included"
- [x] 每个文字元素都有原文、字重、字号、字距、颜色
- [x] 每个动效有触发、时长、缓动(入场 500ms 错开 60ms、骨架 650 / 900ms、淡入 300ms、提示框 150ms、吐司 250ms / 2400ms)
- [x] 图标写了 lucide 组件名和尺寸;logo 是完整 SVG
- [x] 点名实现手法:内联 SVG + `ResizeObserver`、柱子几何公式、悬停取整公式、提示框夹紧公式、加载计数器防止旧计时器覆盖
- [x] 写了 Responsive(768–1100 和 390 两档)和 Reduced motion
- [x] States and data:数据类型、4 个账户、序列公式和日期标签规则、24 条交易、五种状态 + 时间段空状态、主流程脚本、本地状态
- [x] Design constraints 5 条禁令
- [x] Acceptance check 给了 1440×900 和 390×844,7 条,最后一条是没有真实品牌
- [x] 没有形容词、相对引用、二选一(禁用词计数 0)
- [x] App.tsx 和 preview.html 只按 prompt.md 写;验证时发现提示词里 90D 的行数写错(13 → 14)、手机端统计数挤成两行,先改提示词再改代码

## 验收记录(2026-12-05)

- 提示词自检:禁用词 0;来源域名 0;二级标题 18 节;Scene and scale / States and data / Design constraints / Acceptance check 都在;无数字的节:无;中文字典 88 条,JSON 可解析
- Playwright(playwright-core + 本机 Chromium,脚本在会话 scratchpad `verify/verify-keel.mjs`)对 preview.html 跑 38 项,**38 / 38 通过**:
  - 1440×900:侧栏 240px;默认 30 根柱子、8 行 + 「Show 4 more」、三个汇总数;指针移到图表最左 / 最右,提示框出现且夹在图表内(左偏 0、右溢出 0),出现 #e4e1da 高亮带;点 90D 时出现 22 块骨架 → 13 根柱子,收入从 + 551,483.82 变成 + 1,681,944.32,8 行 + 「Show 6 more」→ 展开 14 行;点 Reserve → 卡片 `aria-pressed`、账户信息显示 4.1% APY;Reserve · 7D · Money out → 空结果 → Clear filters 恢复 1 行;搜 zzz → 空结果;搜 interest → 1 行;点 Treasury → 出错块 + 交易区提示 → Try again → 7 根柱子 + 「No transactions in this period」→ 切 30D 正常加载;Export → Preparing… → Exported → Export;「Send a payment」吐司出现;切中文后 `<html lang="zh-CN">`、问候「早上好，Mara」、卡片「国债」;无控制台错误
  - 390×844:侧栏隐藏、页面无横向溢出、语言开关可见、账户卡片行可横向滑动;菜单打开抽屉(left 0);切中文无溢出;无控制台错误
- 截图肉眼看过(只存 scratchpad,不在本目录):首屏、悬停提示框、骨架、空结果、出错、中文、手机首屏 / 交易列表 / 抽屉 / 中文
- 品味检查:字体沿用落地页的 Inter / JetBrains Mono;无照片位,无占位色块
- preview.html 外部请求:cdn.tailwindcss.com、fonts.googleapis.com、fonts.gstatic.com
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp(33 KB)

## 未做 / 交给负责人

- **preview.html 仍用 Tailwind Play CDN**,没跑 `scripts/compile-preview.mjs` 预编译(本轮约定不跑构建);上传前在内存允许时跑一次可去掉 cdn.tailwindcss.com
- **App.tsx 没跑 tsc**(本轮约定由负责人统一类型检查)
- 没跑 compare.js:没有原站可对比
