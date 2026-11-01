# Tagfall · Physics Tag Pile Hero

来源:https://gravitytagpile.framer.website/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-01,site-to-template(云端会话,Playwright 库直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Tagfall · Physics Tag Pile Hero` / `Tagfall · 重力标签堆首屏`,标签 `Interactive, Physics, Playful, Light, Pill tags, Bilingual EN/ZH` / `交互, 物理效果, 趣味, 浅色, 胶囊标签, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

只有一句说明文字和 16 枚胶囊标签。标签每 100ms 一枚从顶边之上掉下来,在底边堆成一堆;可以抓起来甩、点一下标签把它弹起来、点空地板把附近的标签震起来;悬停时标签弹簧放大到 1.05。没有导航、标题、按钮、图片。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Inter(Framer 自托管) | Inter(Google Fonts);中文 Noto Sans SC 400(中性无衬线、科技/工具气质) |
| 物理引擎(Framer 代码组件,未暴露) | `matter-js` 0.20:App.tsx 用 npm 包,preview.html 用 `cdn.jsdelivr.net/npm/matter-js@0.20.0`;参数按原站实测:重力 ≈ 2000 px/s²(`gravity.y = 2`)、弹性 0.2、摩擦 0.6、16 枚 100ms 间隔、从 -120 到 -180px 掉落、初始 ±35° |
| 悬停弹簧(JS 驱动,过冲到 1.19 再回 1.05) | App.tsx `whileHover` spring(stiffness 400, damping 12);preview.html 用 `cubic-bezier(0.34, 1.56, 0.64, 1)` 450ms 过渡近似 |
| 拖拽 / 甩出 | 原站的拖拽在自动化里触发不了(疑似依赖 `movementX`),按说明文字「Grab a tag, throw it around」重建:Matter MouseConstraint(stiffness 0.9),松手带指针速度 |
| 「Made in Framer」角标 | 去掉 |
| 原站标签文案(设计技能词) | 换成另一组产品/设计运营词(Roadmaps、Design ops、Onboarding……),中文另写 |

## 素材来源

没有图片、视频、logo:标签是纯 CSS 胶囊(渐变 + 内描边 + 投影),背景是纯色 + 一层地面阴影渐变。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react、matter-js;页面没有用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`chip-gloss`、`floor-shade`)
- [x] 每个素材位置都有完整地址或明确的占位说明(本页没有素材,提示词写明 "No external images or videos")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(物理:重力、弹性、摩擦、生成间隔、冲量;悬停:spring stiffness 400 / damping 12)
- [x] 所有图标都写了 lucide 组件名和尺寸(没有图标,提示词写明)
- [x] logo 是完整 SVG 代码(本页没有 logo,提示词的 Design Constraints 禁止添加)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**85 / 100,结论:未达标(严格分)**。前一轮同样的文件得 88,分数随两边随机的堆形变化。WARN 项:
  1. 文字色 1:原站 `#0000ee`,预览 `#17150f`。原站的 `#0000ee` 来自一个 0×0 的隐藏段落(Framer 加的「Create a free website with Framer…」SEO 文本,默认链接蓝),页面上看不见,不是设计色;预览不应加这段隐藏文字,所以不修
  2. 按钮 primary / secondary 底色:两边都是同一套 7 色标签,脚本按「第一个没旋转的 role=button 元素」挑「主按钮」,原站那次恰好是黄 + 蓝,预览这次是蓝 + 黄;每次刷新堆形都是随机的,这一项两边都是随机结果。高度(58 / 55)、圆角(9999px)通过
  3. 区块卡片数:原站 0,预览 3。脚本把「竖着躺的标签」(包围盒高 > 80px)当成卡片,原站采样那一刻恰好没有竖着的,预览有 3 个;同样是随机堆形造成的
  - 其余 22 项全部 PASS:页面背景、背景色 1–3、文字色 2–3、强调色 1–2、容器、页面高度、区块数量 / 角色 / 列数 / 高度、最常用圆角、阴影与渐变的克制项、手机端导航
  - 未比较项手量:标签文字两边都是 Inter 23px / 400、高 53px;说明文字两边都是 15px / 400、行高 21px、离顶 52px、`rgba(23,21,15,.62)`;1920 和 2560 两边堆顶 / 堆底位置差 < 20px
- 动效:原站滚动揭示 0 组 / 预览 0 组;悬停:标签 spring 1.05 两边都有(预览实测 1.033 → 1.05 → 1.055 → 1.05);拖拽跟随指针(实测误差 ≤ 1px)、甩出带速度、点标签弹起约 420px(原站 430px)、点地板只震 120px 内的标签、resize 后超出宽度的标签重新掉入
- i18n-check:1440 / 390 × en / zh 全部通过;中文首屏和手机端截图无难看断行,标签按中文宽度重建碰撞体
- 肉眼对照 1440×900 / 390×844 / 1920 / 2560:堆形、留白、地面阴影、标签体积感一致;手机端开关移到右上角不压说明文字
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(仅 matter-js);编译后已无 cdn.tailwindcss.com
- 禁用词计数:0;域名命中:仅本文件
- 临时文件清理:cleanup-temp.py 删除 1 张图片 + site-capture 目录,约 1.4 MB
- 封面:make-cover.mjs 在标签还没落完时就截了(脚本只等 1.5s,堆需要约 3.5s),改用同规格(1440×900、2 倍、1200×750 webp)等 6.5s 后重截

**严格分 85,用户同意例外**(2026-11-01 看过在线预览后决定上传;三项 WARN 都是测量假象:隐藏 SEO 文本、随机堆形)。
