# Plumbline · Lilac Fan Serif Wealth Oversight Site

来源:https://www.greenlock.io(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP,用 playwright-core 直跑探针脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,单文件,无任何外部图片)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **金融科技**,标题 `Plumbline · Lilac Fan Serif Wealth Oversight Site` / `Plumbline · 淡紫扇叶衬线风财富监督官网`,标签 `Light, Serif headings, Lilac & pine, Unfolding SVG fan, Geometric solids, Scroll highlight list, Bilingual EN/ZH` / `浅色, 衬线标题, 淡紫配松绿, 展开的 SVG 扇叶, 几何体插画, 滚动高亮列表, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

固定透明顶栏(53px,手机 46px;衬线 logo + 自绘铅垂 SVG,居中偏右 4 个链接,右侧 Client login + EN / 中文;宽屏时随 1940px 容器内收)→ 首屏(#e9e8e9,100svh):左侧 54.5px 衬线两行标题 + 说明 + 大号文字 CTA「Explore services ↳」,右侧全幅 SVG 扇叶(枢轴在右上,9 片淡紫 / 深松绿扇形面片 + 4 片浅灰折纸面,7px 模糊;进场依次展开 1.6s,之后 14s 缓慢摆动)→ 银行字标走马灯(左侧两行标签,右侧 8 个虚构文字字标,两端白色渐变遮罩)→ 浅灰 #f4f5f3 数字区:居中三行衬线标题「$3 billion」+ 说明 + 三个月桂叶徽章 → 投资策略区:左两句标题(第二句 #eceef0),中间自绘二十面体(9s 浮动),右侧四个错位标签;滚到视口 45% 时两句标题换色、标签组交叉换成第二组 → 浅灰理念滑块:两页,每页两段文字,下一页 #909294 并露出边缘,两个圆点切换 → 「See our services」六行列表:标题 / 147px 线框几何体 / 描述,默认 #bebebe,离视口中心最近的一行(或悬停)变深绿、图标转 -8° → 数据安全区:左锁 SVG + 标题底对齐,右三条 h3 + 正文 → 页脚(左版权 + 隐私,右地址 + 邮箱 + LinkedIn)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字 Reckless Neue(商业授权过渡衬线,500) | Newsreader 500(Google Fonts,同为高对比过渡衬线) |
| 正文字 Manrope | 同名 Manrope 400/500/600(Google Fonts) |
| 中文 | 标题 Noto Serif SC 500、正文 Noto Sans SC 400/600(衬线编辑感 + 无衬线正文 → 表格第一行);中文 display 行高 1.3、`word-break: keep-all`,数字区中文标题改写成「独立审视的资产，已超过 30 亿美元」以保证手机端按语义断行 |
| 首屏扇形插画(位图 + 模糊) | 自绘 SVG 扇形面片(按任务要求),9 片淡紫 #c9bdfd / 深绿 #1e4a45 交替 + 浅灰折纸面,feGaussianBlur 7px,CSS 展开 + 摆动动画 |
| 策略区多面体(位图) | 自绘平涂二十面体 SVG(10 个三角面 + 一团裁切在内的深绿模糊) |
| 服务列表小几何体(位图) | 自绘线框几何体 SVG:立方体、三棱柱、四角星、房形棱柱、八面体、三棱锥 |
| 数据安全区的锁(位图) | 自绘渐变锁 SVG |
| 合作银行 logo | 8 个虚构文字字标(Ashcombe、Vireaux Frères、LINDQVIST PRIVAT 等),用不同字形区分 |
| 奖项徽章(媒体 / 奖项 logo) | 自绘月桂叶 SVG + 虚构奖项名(Ledger Review、Atlas Wealth Awards、Foundry Fintech 50) |
| 原站 2 个视频 | 去掉(按任务要求) |
| 原站策略区内部的 sticky 层(top 94px、443px 高) | 未做钉住,改为「滚过 45% 视口时换色 + 标签交叉淡入」,保留原站「两句标题一深一浅、标签换组」的读法;页面不出现钉屏滚动 |
| 原站页脚是 `<section>` | 本模板用语义 `<footer>`(见验收记录的唯一 WARN) |
| 顶栏右侧只有 Client portal | 右侧加 EN / 中文 切换(双语规则要求),手机端顶栏只留 logo + 切换 |
| 文案 | 全部重写:虚构品牌 Plumbline,数字、机构、地址均虚构,无收益承诺 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏扇叶、二十面体、6 个服务图标、锁、月桂叶、logo | 内联 SVG | 自绘 |
| 折角箭头 | lucide `CornerDownRight` | ISC |

没有任何照片、视频或外部图片。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-serif`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(blade 展开、fan-sway、float、marquee、reveal、prow 高亮、swap / set 交叉)
- [x] 每个素材位置都有明确说明(全部内联 SVG,路径逐字给出)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(扇叶 1.6s cubic-bezier(.22,1,.36,1) + 每片 0.06s 递延、摆动 14s ±2.5°、首屏 stagger 0.12 / 0.9s、揭示 y35 → 0 0.8s、走马灯 40s、浮动 9s、换色 0.6s、滑块 0.7s、悬停 0.3–0.4s)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] App.tsx 与 preview.html 按 prompt.md 写,类名、文案、字典一致

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,1440 + 390)**:**99 / 100(70 / 71),计分方式:按序号,结论:量化达标**。未用 `--map`(两边桌面 13 块对 13 块、手机端逐块对应)
  - 唯一 WARN:`#12 角色 other → footer`。原站页脚是一个只有 4 个链接的 `<section>`,规则猜成 other;本模板用语义 `<footer>` 标签,规则判成 footer。看截图两边是同一块(左版权 + 隐私,右地址 + 联系),按规则不删语义标签凑分,保留
  - 未比较项(原站读不到):small / button 字号、主次按钮——原站没有填色按钮,CTA 是文字链接。手量:原站首屏 CTA 约 30px 中等字重(看图估计),本模板 `.cta-l` 1440 下 30.2px / 500;导航链接两边都是 20.6px Manrope 400
- **滚动揭示**:原站 7 组 reveal(y 35px → 0),预览 7 组;原站 sticky 1 个(策略区内部层),预览 0 个(见替代说明)
- **i18n-check**:全部通过(1440 / 390,中英两种,允许名单:品牌名、虚构银行与奖项字标、LinkedIn、邮箱、街道名 Rosengasse)
- **人工检查(verify.md 第 7 节)**:
  1. 未比较项:见上,已手量
  2. 图片:无位图;逐个放大看了扇叶、二十面体、锁、徽章、6 个线框图标,没有可读文字或第三方标志
  3. 中文:看了首屏(1440)、数字区 + 徽章区 + 策略区(390)、服务列表和页脚(390),无重叠;修过两处:数字区标题断在词中间(改写 + keep-all)、手机端两个徽章挤在一起(缩小字号和月桂叶)
  4. 手机 390:首屏(扇叶占上 62%,文字在下)、中段、页脚与原站并排看过,CTA 不折行
  5. 宽屏:原站在 1920 / 2560 下标题 73.2px / 74px、内容随 1940px 容器居中(2560 下 logo 与标题左边都在 x=310);本模板改成 `clamp(…, 74px)` 封顶 + 顶栏随容器内收后为 72.7px / 74px、x=24 / 310,一致
  6. 交互:语言切换(i18n-check 实测开 / 关)、滑块圆点切到第 2 页 `translateX(-1386px)`、页面颜色互换、切回为 0;服务行滚到中心高亮(只亮一行)、悬停变 #0f3026;策略区滚过后加 `flip`、回顶部去掉
  7. 最终改动后已重跑 compare.js、i18n-check、封面
- **外部请求**:只有 fonts.googleapis.com、fonts.gstatic.com
- **封面**:make-cover.mjs 首屏 1440×900 → 1200×750 webp,扇叶动画已播完
- **临时文件清理**:按任务要求不用 cleanup-temp.py,完成后直接删除整个 scratchpad 本站的 `site-capture/` 子目录 目录(原站截图、探针 JSON、预览截图全部在内);输出目录里没有任何原站截图

## 上传记录

- 2026-11-13:用户验收预览后要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `b828d4b69de8`
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面字节数与本地一致;线上共 87 个条目
