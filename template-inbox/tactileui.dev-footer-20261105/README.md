# Ohmfield · Hardware Deck Footer

来源:https://tactileui.dev/(仅记录出处;本模板按其视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template 批量功能区模式(Windows 本机,playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Ohmfield · Hardware Deck Footer` / `Ohmfield · 硬件面板页脚`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿(meta.json 里 status 是 draft)
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 区块对应

- 初筛序号 #7 → 本次采集序号 #9:原站 #9(footer.out)(按描述对上)
- 原站对比数据:裁成只剩 footer 的页面重新跑 extract.js(1440 / 390)
- 三块(价格表 / 页脚 / CTA)共用虚构品牌 **Ohmfield**(智能家居控制面板)和同一套文案口吻

## 字体

- 英文:Instrument Sans 400/500/600/700(原站同款,Google Fonts);读数:Geist Mono 500(原站自托管 Geist Mono → Google Fonts 同名)
- 中文:Noto Sans SC(标题 700、正文 400/500)。理由:原站是中性无衬线的科技产品气质,按 skill 的对照表选 Noto Sans SC;用 `font-family` 追加在英文字体后面生效
- 中文大标题行高放到 1.3;中文下 `tracking-*` 归零

## 替代说明

| 原站 | 本模板 |
|---|---|
| — | 原站文案换成 Ohmfield 智能家居面板的原创文案 |
| 原站 Product Hunt / Uneed / SaaSHub / BetterLaunch 和两枚第三方徽章图片 | 虚构的 Makerlog / Homebench / Wirecut / Kitstand + lucide 图标 + 两个描边文字徽章 |
| GitHub / Discord 品牌图标 | lucide Code / MessageCircle(只留平台名文字) |
| — | 原站拉灯绳切换整页铝 / 石墨主题;本模板灯绳只开关这盏灯 |
| 署名 Ciprian Titire | Ohmfield Works |

## 素材来源

本块没有照片和视频,全部是 CSS 绘制的拟物控件;图标来自 lucide(内联 SVG);Logo 为自绘 SVG。没有用 Lorem Picsum。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(--font-sans / --font-mono)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(第 2 段)
- [x] 每个素材位置都有明确说明(无外部图片,全部 CSS 绘制)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(揭示 0.28s cubic-bezier(.16,1,.3,1)、按键 70ms、hover 120ms)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(页脚);价格表 / CTA 无 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 grep = 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 与 preview.html 只依据 prompt.md 编写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,无 --map):**100 / 100,量化达标**;WARN 0 项
- 未比较项(原站裁剪后这一块里没有):见 compare 输出的「未比较」,均为该块不存在的 h1 / 按钮类别,无需补量
- 动效:原站该块有滚动揭示(opacity 0 + y 8px,0.28s),预览同参数;按键悬停 brightness 1.03 + 按下 2px
- 宽屏 1920 / 2560:已和原站并排截图对比。原站标题按 vw 放大、设备随内容区变宽;本模板用同样规律(标题 vw、栏宽 fr、间距 vw,≥1600px 设备变成一行),内容区宽度 = vw − 300 − 8vw,与原站一致
- 手机 390:已和原站并排看,按钮文字不折行;中文首屏 / 密集区 / 底部已看,无难看断行
- 交互(实测):灯绳开 / 关、手机端链接分组展开 / 收起、倒计时按当天计算、EN/中文 来回切换
- i18n-check.mjs:全部通过(--allow "Ohmfield Works, Ohmfield, OHMFIELD, Makerlog, Homebench, Wirecut, Kitstand, GitHub, Discord, MMXXVI")
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(Tailwind 已预编译)
- 禁用词计数:0;对方域名只出现在本文件来源行
- 页面无自定义光标

## 上传记录

- 日期:2026-11-05
- 线上 id:`00f6606fc359`
- 详情页:https://design-vault-chi.vercel.app/t/00f6606fc359
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3hascr.html` 和 `cover-mw3hascr.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
