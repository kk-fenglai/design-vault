# Tumbolo · Dot Wordmark Hero

来源:https://chaosmos.studio/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template(批量功能区模式,同站另有 hero / grid / footer 三块,共用虚构品牌 Tumbolo)

- 原站区块序号:#0(初筛序号与本次采集一致)
- 原站对比数据:把原站裁成只剩这一块后重新跑 extract.js(1440 / 390),另存 desktop-hero.json / mobile-hero.json;导航不在裁剪结果里

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 Hero 首屏,标题 Tumbolo · Dot Wordmark Hero / Tumbolo · 彩色点阵字标首屏,标签与简介中英两版都填;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 字体

Geist(原站自托管 Geist Variable,Google Fonts 有同名字体,直接用);中文正文 Noto Sans SC。按气质表属「中性无衬线」行,中文只有标语一行

## 替代说明

| 原站 | 本模板 |
|---|---|
| 原站品牌字标点阵 | 虚构品牌「tumbolo」点阵(Geist 700 字形采样,canvas 2D 自绘粒子) |
| 原站标语 | 原创标语 Small, thoughtful games. |
| 导航 | 按要求不含导航;语言开关放右上角 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 全部图形 | 代码绘制(canvas 2D / SVG / CSS 渐变) | 原创,无外部图片 |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(语言开关、解码噪点、弹珠渐变等)
- [x] 每个素材位置都有明确说明(全部代码绘制,无外链图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(弹簧系数、时长、缓动、延迟)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo:功能区模板无导航 logo;字标由文字 + 圆点 / 弹珠构成,写明了做法
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,无 --map):**100 / 100,量化达标**;17 / 17 项通过:页面背景 #fbfbfd、文字色 #6e6e73 / 透明、h1 240px / 700、body 21.6px / 400、容器 none、页面总高 900 vs 1080、区块数 1、角色 hero、列数 1、高度 900、无阴影、无渐变、手机 0 链接、手机 h1 70.2px。WARN 0 项
- 各轮:94(h1 只有字宽 926px,被当成 926px 容器)→ 100(h1 加 w-full)→ 100(编译后最终)
- 未比较项:compare 列出的「未比较」都是这一块里原站本来没有的类别(其余标题级别、按钮等),无需补量
- i18n-check.mjs:全部通过(1440 / 390,中英文)
- 中文:首屏 / 密集区 / 页脚截图看过,无重叠、无难看断行
- 手机:390:两边都是字标 70.2px 居中、标语 16.8px,首屏 844px;中文标语一行不折
- 宽屏:1920 / 2560:原站 h1 240px、首屏 1080 / 1440;本模板 h1 240px、首屏 1080 / 1440,一致
- 交互:实测:载入时圆点从散开聚合成字(约 1.2s),鼠标划过时圆点向外并绕圈卷开、离开后弹回;标语逐字解码;EN / 中文 来回切换,切换后点阵重建、标语重新解码。原站同样有点阵聚合和鼠标卷动(滚动后粒子会飞向下一段标题,单块模板不做)
- 不做自定义光标;鼠标效果只响应 pointerType 为 mouse 的真实移动
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(Tailwind 已预编译)
- 禁用词计数:0;对方域名:仅本文件来源行
- 原站数据(site-capture)全部块做完后已删除

## 上传记录

- 日期:2026-11-05
- 线上 id:`9d09570c5ac0`
- 详情页:https://design-vault-chi.vercel.app/t/9d09570c5ac0
- 状态:published(功能区 · Hero 首屏)
- 方式:Chrome 里已登录的站长后台会话,`POST /api/uploads` → 浏览器直传 R2(index-mw3kuln4.html、cover-mw3kuln4.webp)→ `POST /api/items`(会发 Discord 通知)
- 验证:不登录访问详情页、封面、预览都返回 200;`GET /api/items` 里 status=published,中英文标签各 6 个
