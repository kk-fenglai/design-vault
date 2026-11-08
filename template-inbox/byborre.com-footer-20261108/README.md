# Purlhaus · Knit-Texture Slogan Footer

来源:https://byborre.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,只做一块)

## 区块对应

- 初筛序号 #10 页脚;本次采集(1440,extract.js 加 `--scroll`)序号为 **#9**(`<footer>`,高 537px,`#1b1b1b` 底,圆角 24px 24px 0 0)。初筛序号是 1 起算,差一位;截图与描述一致:顶部巨型两词标语(第一个词纯白,第二个词米白 `#f0eee4` 带像素针织纹理)、1px 分隔线、左侧小字标、右侧四列各三条小字链接、底行版权 + 三条小链接
- 手机端整页采集前 14 块里就有页脚(同为 #9),没有单独重跑
- 原站标语是一张 SVG 图(第一个词)+ 一个 SVG mask 套着放大 18 倍、`image-rendering: pixelated` 的像素图并持续上下平移(实测约 15px/s);本模板改为实时文字 + 两层 `repeating-linear-gradient` 的 CSS mask(0.02em × 0.035em 竖向小孔,0.12em 间距),孔洞行以 0.12em / 1.6s 线性无限下移,不用任何图片
- 原站手机端标语仍是一行(约 56px 字),本模板按要求在手机端分两行(28vw)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 页脚,标题中英两版、标签、简介中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Helvetica Neue | Inter 400 / 500(Google Fonts) |
| 中文 | Noto Sans SC 400 / 500(中性无衬线 → 气质表「中性无衬线」行);中文标语行高 1.3、字距 0 |
| 标语 SVG 图 + SVG mask 像素纹理图 | 实时文字 + 纯 CSS mask 小孔纹理(漂移动画),`prefers-reduced-motion` 时停止 |
| 品牌字标图片 | 自绘 18×18 双 V 针脚 SVG + 「PURLHAUS」文字 |
| 品牌、标语、链接、版权文案 | 虚构品牌 Purlhaus(针织面料工作室),标语「Ideas, looped / 所想，织成形」,文案全部自写 |
| 页脚法务链接悬停下划线(原站下划线是 #1b1b1b,在黑底上看不见) | 1px 白色下划线 0.3s 淡入;栏目链接与原站一样无悬停变化 |
| 原站内容在 1920 以上不再放大 | `.cap`(max-width 1920px 居中)+ 标语 `min(15vw, 288px)` |

预览:页面底色 `#f5f5f0`(原站页脚上方的底色),页脚上方留 10vh(`data-s2t-ignore`),`html` 底色设为 `#1b1b1b`,视口比页面高时页脚下方是同色;语言开关 `EN / 中文` 在页脚右上角(`absolute`,10px 大写、8px 圆角,当前语言米白底黑字,悬停 `#fae210`——该站按钮的悬停黄),手机端可见。

## 素材来源

无图片、无视频(纹理用 CSS 生成)。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块没有用到动画库和图标,已在第 3 段写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.slogan`、`.knit` + `@keyframes knit-drift`、`.legal-link`、`.cap`)
- [x] 每个素材位置都有完整地址或明确的占位说明(无素材)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(纹理漂移 1.6s linear infinite,下划线 0.3s,按钮 0.15s)
- [x] 所有图标都写了 lucide 组件名和尺寸(不用图标,已写明)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 grep = 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx / preview.html 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(**编译后**的 preview.html,按序号,未用 `--map`):**100 / 100,量化达标**(24 / 24 项 PASS:页面背景 #f5f5f0、背景色 #1b1b1b / #f5f5f0、文字色 #ffffff / #888888 / #f0eee4、body 10px / 400、small 13px / 400、button 10px / 400、容器宽度、页面总高、区块数 1、角色 footer、列数 2、高度 537 / 538、动效、最常用圆角 8px、无阴影、无渐变、手机端导航 / 列数 2)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-footer.json / mobile-footer.json,只在临时目录):`sections` 只留 #9;`nav` 改成 `{ "present": false }`;背景色只留页脚和页面底色(去掉别的块的 `#030000` 视频底、`#fae210` 按钮悬停黄),文字色改成页脚实测的 #ffffff / #888888 / 纹理米白 #f0eee4(原站整页值里的 #1b1b1b 来自别的块);强调色(来自别的块的实心按钮)清空;`tokens.type` 的 h1–h4 设 null(都来自别的块),button 改为页脚里的「Cookie settings」按钮 10px / 400(整页值 16px 来自别处);`buttons` 清空、悬停目标清空(页脚里没有 extract.js 认得的实心 / 描边按钮);容器宽度改为 none(页脚容器等于视口宽,只看这一块时 extract.js 读不到容器;整页值 1509px 来自别的块);圆角只留 8px 和页脚顶角;页面总高按「只有这一块的页面」计:537 + 90 = 627 → 取视口高 900(手机 844),因为 scrollHeight 不会小于视口
- 未比较项手量:原站标语没有 h1–h3(是图片),手量 1440 下原站标语大写字高约 160px、每个词占半宽 696px,预览 15vw(216px Inter)字高约 157px,「looped」宽约 648px;两边都没有实心按钮
- 动效:原站无滚动揭示(scroll-probe `reveals` 为空),预览也没有;纹理漂移原站约 15px/s,预览 0.12em / 1.6s ≈ 13.5px/s(1440)
- 人工检查:1440 / 390 并排看过结构与留白;中文首屏与页脚看过,标语「所想，/ 织成形」两行无重叠、链接不折行;宽屏 1920 / 2560 原站页脚高 606、标语高 269,预览 605、268;语言切换由 i18n-check 实测开关(1440 / 390 中英全部通过);图片:无
- i18n-check.mjs:全部通过(`--allow "Purlhaus,PURLHAUS,LinkedIn,Instagram,Cookie"`)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后无 Tailwind CDN)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图与采集数据只放在会话 scratchpad 的 site-capture/ 下,交付前已整体删除
