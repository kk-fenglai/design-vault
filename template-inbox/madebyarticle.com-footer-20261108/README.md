# Mettle · Giant Wordmark Contact Footer

来源:https://madebyarticle.com/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(只做页脚一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Mettle · Giant Wordmark Contact Footer` / `Mettle · 巨型字标联系页脚`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

黑底(#000 + 10% 胶片颗粒),所有文字、细线、按钮底色只用一种浅灰蓝 #c4dbe0,全部 400 字重。顶部 1px 细线;左上 16px 小标签「Say Hello」(75% 不透明);右侧四分之三栏是一行 34px 衬线标语 + 34px 无衬线邮箱,邮箱后两个 26px 高、25.6px 圆角的浅灰蓝小按钮(发送 / 复制,复制后旁边淡入「Copied!」)。中间是占满整宽的 Inter Tight 字标「Mettle」,字号 = 容器宽 × 0.3897(1440 时字高约 400px,占块高约 57%),一行不换,最后一个字母贴右边缘被裁;字母进入视口时逐个淡入(0.3s,间隔 0.08s)。最底一行左边版权、右边四个链接(悬停 1.5px 同色文字光晕)。手机端:小标签在上、标语和邮箱在下(间隔 74px),字标上方多一道细线,字标仍是一行。预览页上方留 10vh 黑底,页脚贴底;EN / 中文 开关在块右上角(手机端同样可见)。

## 和初筛描述的差异

- 序号 #9 和采集结果一致(桌面、手机都是第 9 块,`footer` 标签)
- 初筛写字标「被左右边缘裁切」:实测原站字标是撑满容器(左右各 32px 页边)的 SVG,只有末字母贴边;本模板同样撑满容器、末字母被 `overflow: hidden` 轻微裁掉
- 初筛说字标用「粗无衬线」:实测原站字标笔画是常规字重(约 400),本模板按截图用 Inter Tight 400,未加粗
- 原站页脚**没有最大宽度**,宽屏上字标继续变大(2560 时原站页脚高 1055px,本模板 1047px);本模板同样不设最大宽度

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Suisse Intl(商业字体) | Inter Tight 400(Google Fonts) |
| 字体 Rhymes Display(商业字体,标语) | Instrument Serif 400(Google Fonts) |
| SVG 字标「原站品牌名」 | 实时文字「Mettle」(虚构品牌),按 vw 缩放保持一行 |
| 颗粒纹理 | 自写的 SVG feTurbulence 噪点,10% 不透明 |
| 中文字体 | 标语 Noto Serif SC(编辑感衬线),其余 Noto Sans SC |

## 素材来源

无图片、无视频;字标是文字,图标是 lucide(ArrowUpRight、Link)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(颗粒、字标尺寸、链接光晕)
- [x] 素材位置:无图片,写明 "No external images or videos"
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、延迟、缓动)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是文字字标(给了字体、字号公式、字距和裁切方式),不需要 SVG
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只凭 prompt.md 写成)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100**,22 / 22 项通过,结论「量化达标」,无 WARN
- 功能区裁剪:原站 desktop.json / mobile.json 只留第 9 块(页脚),`nav` 改为 `{ "present": false }`;色板只留页脚里看得见的颜色(背景 #000、#c4dbe0;去掉别处的 #222222 底色和页脚里不可见的 #000000 文字色);字号阶梯换成页脚自己的(h2 16px 小标签、h3 34.13px 标语、按钮 16px;h1 / body / small 页脚里没有,置空);圆角只留 25.6px(手机 22px);pageHeight 改为页脚高 + 10vh
- 未比较项手量:页脚里没有 h1 / 正文段落 / 小字;最显眼的字标两边手量——1440 宽:原站字标盒 1376×384、页脚 681px,本模板字标盒 1376×424、页脚 702px;390 宽:原站字标 358×100、页脚 359px,本模板 358×104、页脚 358px
- 宽屏:1920 原站字标随宽度变大到约 1856 宽,本模板 1856×571;2560 原站页脚 1055px,本模板 1047px,截图对照一致
- 动效:原站页脚两组滚动揭示(标语行 / 底部链接:opacity + 16px 位移 0.6s)+ 字标逐字母淡入(0.3s ease-in-out),预览同样三处;悬停:链接文字光晕(实测 `0 0 1.5px #c4dbe0`)
- 交互实测:复制按钮点击后「Copied!」显示(opacity 1)、1.6s 后消失(0);EN ↔ 中文 切换后 `<html lang>` 在 `zh-CN` / `en` 间切换、文字还原正常
- i18n-check(允许 Mettle、Vimeo、邮箱):1440 / 390 中英全部通过;中文首屏和手机端截图无难看断行
- 肉眼对照 1440×900 / 390×844:结构、比例、留白节奏和原站一致;字标字形不同(文字 vs 原站 SVG)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(Tailwind 已预编译,无 CDN)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:做完后整个删除 scratchpad 下的 site-capture/madebyarticle.com(按调用方要求未用 cleanup-temp.py)
