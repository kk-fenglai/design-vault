# Tumbolo · Dot-Title Game Showcase

来源:https://chaosmos.studio/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template(批量功能区模式,同站另有 hero / grid / footer 三块,共用虚构品牌 Tumbolo)

- 原站区块序号:#1(初筛序号与本次采集一致)
- 原站对比数据:把原站裁成只剩这一块后重新跑 extract.js(1440 / 390),另存 desktop-grid.json / mobile-grid.json;导航不在裁剪结果里

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 产品/作品网格,标题 Tumbolo · Dot-Title Game Showcase / Tumbolo · 点阵标题游戏展示,标签与简介中英两版都填;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 字体

Geist(原站 Geist Variable,同名)+ 手机卡标题 Bricolage Grotesque 700;中文正文 Noto Sans SC,手机卡中文标题 ZCOOL KuaiLe(气质表「儿童、玩趣、圆润」行:休闲益智游戏)

## 替代说明

| 原站 | 本模板 |
|---|---|
| 原站 8 个游戏段纵向重复 | 一段 + 3 款虚构游戏切换(Rollwell / Knotline / Glimmer),粒子随切换重组 |
| 手机界面截图(图片) | cardArt() 用 SVG 代码画的游戏界面(弹珠托盘 / 解结连线 / 发光连锁),data URI |
| 应用商店按钮(带商店标志) | lucide Smartphone + 原创文字 Get the app / Join the beta |
| 粒子从首屏字标飞来 | 单块模板里粒子从标题上方飞入组字 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 全部图形 | 代码绘制(canvas 2D / SVG / CSS 渐变) | 原创,无外部图片 |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(语言开关、解码噪点、弹珠渐变等)、手机界面 cardArt() 函数原文
- [x] 每个素材位置都有明确说明(全部代码绘制,无外链图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(弹簧系数、时长、缓动、延迟)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo:功能区模板无导航 logo;字标由文字 + 圆点 / 弹珠构成,写明了做法
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,无 --map):**100 / 100,量化达标**;34 / 34 项通过:页面背景、背景色 #0b0c14 / #1d1d1f、文字色 #6e6e73 / #1d1d1f / #fbfbfd、强调色、h2 122.4px / 700、body 19.2px / 400、button 15.2px / 550、容器 1152px、区块角色 grid / 2 列 / 900px / 3 张卡 / 有动效、主次按钮高度 48 / 胶囊 / 底色 / 悬停、最常用圆角胶囊、有阴影、手机 0 链接。WARN 0 项
- 各轮:97(手机端按钮行和切换圆点被 extract.js 读成 3 列)→ 100(按钮改 inline-flex + 外边距,切换点改 inline-block)→ 100(宽屏缩放、游戏名改短后编译版最终)
- 未比较项:compare 列出的「未比较」都是这一块里原站本来没有的类别(其余标题级别、按钮等),无需补量
- i18n-check.mjs:全部通过(1440 / 390,中英文)
- 中文:首屏 / 密集区 / 页脚截图看过,无重叠、无难看断行
- 手机:390:两边都是单列居中,标题 70.2px、介绍 16px、按钮两行、扇形卡在下方被左右裁切;本模板段高 812px 左右。按钮文字不折行
- 宽屏:1920 / 2560:原站 h2 136px(8.5vw 封顶)、前卡宽 315px、段高 1080 / 1440;本模板 h2 改成 min(8.5vw,136px)、≥1680px 时扇形卡整体放大 1.07(卡宽 315px)、段高 1080 / 1440
- 交互:实测:进入视口后标题粒子从上方飞入组字、介绍逐字解码、介绍和按钮上移 30px、三张卡上移 156.6px 带回弹;点切换圆点 → 游戏名粒子散开重组、文案和卡片重新升起;卡片悬停上浮放大;鼠标横移时卡片和小球反向视差;EN / 中文 来回切换正常
- 不做自定义光标;鼠标效果只响应 pointerType 为 mouse 的真实移动
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(Tailwind 已预编译)
- 禁用词计数:0;对方域名:仅本文件来源行
- 原站数据(site-capture)全部块做完后已删除

## 上传记录

- 日期:2026-11-05
- 线上 id:`521bf62be59c`
- 详情页:https://design-vault-chi.vercel.app/t/521bf62be59c
- 状态:published(功能区 · 产品/作品网格)
- 方式:Chrome 里已登录的站长后台会话,`POST /api/uploads` → 浏览器直传 R2(index-mw3kupe1.html、cover-mw3kupe1.webp)→ `POST /api/items`(会发 Discord 通知)
- 验证:不登录访问详情页、封面、预览都返回 200;`GET /api/items` 里 status=published,中英文标签各 6 个
