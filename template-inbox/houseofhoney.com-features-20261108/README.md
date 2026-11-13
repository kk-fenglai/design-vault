# Peony & Plume · Studio Manifesto with Giant Script Wordmark

来源:https://www.houseofhoney.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,与同批的功能介绍 / 作品网格 / CTA 横幅三块共用虚构品牌 Peony & Plume,一家室内设计工作室)

对应原站初筛 #2(采集后序号仍是 #2:桌面 top 1277、高 900、巧克力棕底;手机 #2 top 935、高 844)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 功能介绍,标题中英两版、简介中英两版、标签中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题衬线 Noe Text(商业字体) | Newsreader 400(Google Fonts);字距 -0.01em(原站 -0.02em,按要求略加) |
| 正文无衬线 Neue Haas Grotesk(商业字体) | Inter 400 |
| 中文 | 标题 Noto Serif SC 400、正文 Noto Sans SC 400(编辑感衬线 + 无衬线正文,按字体表) |
| 手写品牌字 Canora(商业字体) | Pinyon Script 400,537px(手机 254px),颜色按实测 #fc72c4(brief 估计的 #ff6fb5 与实测相差很小,取实测) |
| 原站 JS 走马灯(112s / 手机 55s 一轮) | CSS `@keyframes`,两份副本无缝循环,时长照原站 |
| 原站宣言、标语、品牌名 | 虚构品牌 Peony & Plume,自写文案 |
| 原站 Lenis 平滑滚动、自定义光标 | 功能区模板不带(属整站行为),仅记录 |

## 素材来源(Lorem Picsum,原图来自 Unsplash)

本块没有图片。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块未用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(script-drift 走马灯)
- [x] 每个素材位置都有完整地址("must be exactly this URL"):本块无素材
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、延迟、缓动)
- [x] 所有图标都写了 lucide 组件名和尺寸:本块无图标
- [x] logo:本块没有 logo(品牌名以文字出现)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 0,域名 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(17 / 17 项),按序号计分,未用 `--map`,量化达标**;没有 WARN
- 原站数据裁剪(另存在临时目录,只用于比对):`sections` 桌面只留 #2、手机只留 #2;`nav` 改成 `{ present: false }`;页面底色按块周围的实际底色 #331917(原站 body 的 #0e0e0e 在这块周围看不见);背景色只留 #331917,文字色 #edccbe / #fc72c4;强调色清空(只来自导航按钮 #edccbe);`tokens.type` 只留 h2(本块宣言 44.87px / 手机 24.29px),其余设 null(眉题 6 个字符、标语不是 h3/p 段落,原站读不到);按钮清空(本块没有按钮);圆角、阴影清空;容器宽度 = none(本块没有 max-width,内容撑满减去 24px 内边距);页面总高 = 900 + 上下 10vh(手机 844 + 169)
- 未比较项手量:眉题原站 17.74px / 400(手机 16px),预览 17.75 / 16;标语原站 21.48px、行高 1.3(手机 18.05px),预览 21.5 / 18;手写品牌字原站 537px(手机 254px),层顶部距块顶 101px(手机 215px)、内边距 80px,两份副本间距约 80px,预览同值
- 动效:原站揭示 2 组(眉题 + 宣言 y16/opacity、标语 opacity),预览同样两组;走马灯原站 112s 线性,预览 112s;scroll-probe 对预览没读到揭示是因为整块就在首屏,加载即触发(人工确认 `.reveal` / `.fade` 生效);无悬停效果(原站也没有)
- 交互实测:语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,眉题变「工作室」,切回 EN 还原;手写品牌字两种语言都保持英文
- i18n-check(编译后):1440 / 390 中英全部通过(放行 Peony & Plume);中文首屏看过,无重叠、无难看断行
- 手机 390:和原站并排看——眉题、5 行宣言、手写品牌字横穿中段、底部三行标语,结构一致
- 宽屏 1920 / 2560:未检查
- 外部请求:fonts.googleapis.com、fonts.gstatic.com;没有请求对方域名
- 封面:截首屏 1440×900 → 1200×750 webp
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 `site-capture/<域名>/`,三块都打完分后整目录删除(按任务要求用 `rm -rf`,未跑 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后同意发布,模板文件没有改动(不依赖外部图片,只用 Google Fonts)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `24aa9c1b8cb9`;上传前按品牌名查重,线上没有 Peony & Plume 的条目
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面的 SHA-256 与本地一致;线上共 106 个条目
