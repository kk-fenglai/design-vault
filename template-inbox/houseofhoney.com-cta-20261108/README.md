# Peony & Plume · Floating Card Contact Banner

来源:https://www.houseofhoney.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,与同批的功能介绍 / 作品网格 / CTA 横幅三块共用虚构品牌 Peony & Plume,一家室内设计工作室)

对应原站初筛 #8(采集后序号仍是 #8:桌面 top 6827、高 582、12 列 2 图 1 链接;手机 #13 top 7549、高 529)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 CTA 横幅,标题中英两版、简介中英两版、标签中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题衬线 Noe Text(商业字体) | Newsreader 400(Google Fonts);字距 -0.01em(原站 -0.02em,按要求略加) |
| 正文无衬线 Neue Haas Grotesk(商业字体) | Inter 400 |
| 中文 | 标题 Noto Serif SC 400、正文 Noto Sans SC 400(编辑感衬线 + 无衬线正文,按字体表) |
| 原站走廊照片 + 缩略照 | Lorem Picsum 浅色墙面照片 + 白色退台建筑缩略照 |
| 原站邀请语、链接文字 | 自写文案(「Tell us about the room / you keep picturing」「Say Hello」) |
| 背景照片 | 原站照片比块高(1.94:1 满宽),按此做了 ±80px 滚动视差;没有压暗 |

## 素材来源(Lorem Picsum,原图来自 Unsplash)

| 位置 | 地址 | 作者 |
|---|---|---|
| 背景 | picsum.photos/id/954 | Todd Quackenbush |
| 右上缩略照 | picsum.photos/id/1081 | Julien Moreau |

两张都按实际裁切(1440×582 可见区、112×140)放到约 600px 宽看过:无品牌标志、无可读文字。背景照片偏冷灰白,不如原站的米色走廊暖,但不加滤色(遵守「不压暗、不染色」的约束)。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS:本块的悬停填充用 Tailwind 类实现,写明 none
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、延迟、缓动)
- [x] 所有图标都写了 lucide 组件名和尺寸(ArrowRight 16)
- [x] logo:本块没有 logo(品牌名以文字出现)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 0,域名 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(18 / 18 项),按序号计分,未用 `--map`,量化达标**;没有 WARN
- 原站数据裁剪(另存在临时目录,只用于比对):`sections` 桌面只留 #8、手机只留 #13;`nav` 改成 `{ present: false }`;页面底色按块上下的实际底色 #331917(预览页按 brief 用米白 #f3ebe6,色板比较时 #331917 在预览里由链接填充层提供);背景色桌面 #edccbe / #331917(悬停填充层,平时移在链接下方被裁掉)/ #331917@20%(箭头方块),手机端原站没有填充层,只留 #edccbe / #331917@20%;文字色只留 #331917;强调色清空;`tokens.type` 只留 h2(44.87px / 手机 24.29px),其余设 null;按钮清空(桌面「Get in Touch」链接宽 1152px,extract.js 不把它当按钮,原站读不到);圆角、阴影清空;容器宽度 = none;页面总高 = 582 + 上下 10vh(手机 529 + 169;预览按视口最小 900 计,仍在 ±30% 内)
- 未比较项手量:卡片原站 1184×378,左右各露 128px、上下 102px,预览 1184×378 / 128 / 102;缩略照 112×140 两边一致;邀请语顶到缩略照底 50px、到细线 24px 一致;链接原站 19.74px、高 42px、上边 1px 细线,预览 19.75px / 42px / 1px;箭头方块 24×24、#331917@20% 一致
- 动效:原站揭示 1 组(邀请语 opacity),预览同样;悬停实测链接文字变 rgb(237,204,190)、填充层 translateY(0);手机端原站没有填充层,预览 `hidden lg:block` 同样
- 交互实测:悬停链接、语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,链接变「打个招呼」,切回 EN 还原
- i18n-check(编译后):1440 / 390 中英全部通过(放行 Peony & Plume);中文首屏看过,无重叠、无难看断行
- 手机 390:和原站并排看——卡片几乎满宽、缩略照右上、两行邀请语、细线 + 文字 + 箭头,一致
- 宽屏 1920 / 2560:未检查
- 外部请求:fonts.googleapis.com、fonts.gstatic.com, picsum.photos、fastly.picsum.photos;没有请求对方域名
- 封面:截首屏 1440×900 → 1200×750 webp
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 `site-capture/<域名>/`,三块都打完分后整目录删除(按任务要求用 `rm -rf`,未跑 cleanup-temp.py)
