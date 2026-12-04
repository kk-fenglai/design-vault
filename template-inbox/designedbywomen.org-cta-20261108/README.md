# Ardent Archive · Maker of the Month Split Banner

来源:https://designedbywomen.org/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,与同批的作品网格模板共用虚构品牌 Ardent Archive)

对应原站初筛 #4(采集后序号仍是 #4:桌面 top 3697、高 877,2 列,6 图;手机端被 extract.js 拆成 #9 人像、#10 跑马灯、#11 作品图 + 按钮三段)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 CTA 横幅,标题中英两版、简介中英两版、标签中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 姓名字体 DBW(自定义高对比衬线) | DM Serif Display 400(Google Fonts) |
| 正文字体 Lelo(自定义几何无衬线) | Figtree 400(Google Fonts) |
| 中文 | Noto Sans SC 400(眉题、按钮);本块唯一的大字是人名,不翻译,所以没有加载 Noto Serif SC |
| 原站 JS 跑马灯 | CSS `@keyframes` 线性漂移(桌面 28s / 手机 20s 一轮,约 100px/s,估计值) |
| 原站人像(棕褐色老照片)和织物作品 | Unsplash 人像(工作室里的创作者)+ 编织壁挂照片,人像用 `grayscale(1)` 处理 |
| 原站设计师姓名和文案 | 虚构创作者 Isolde Varenne,自写文案 |

## 素材来源(Unsplash 免费照片,直链 images.unsplash.com)

| 位置 | 地址 | 作者 |
|---|---|---|
| 右侧人像 / 手机人像 | https://unsplash.com/photos/-O8GiLgK66w | Marina Nazina |
| 方形作品 | https://unsplash.com/photos/lO5RV2Y2GxI | Drew Risner |

两张都按实际裁切(720×877、390×280、316 方形)看过:无品牌标志、无可读文字(人像背后是虚化的装框画)。手机人像加了 `crop=faces`,横向裁切时脸保持在画面里。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块未用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(跑马灯、圆点、描边胶囊 + 填充)
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(跑马灯时长、揭示 1s、照片淡入 1.6s / 0.2s、视差 ±56px @ scale 1.1、悬停 0.6s / 0.4s)
- [x] 所有图标都写了 lucide 组件名和尺寸:本块无图标
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 0,域名 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

**2026-11-13 补上图片(用户反馈预览里没有图)**:picsum.photos 打不开,三处图片全是空白。换成 2 张 Unsplash 照片的直链(人像 1440×1754 和 780×560 两个裁切、作品 632×632);作品图的 alt 跟着画面改成 "Woven wall hanging by Isolde Varenne" / 「Isolde Varenne 的编织壁挂」,App.tsx、preview.html、prompt.md 三处字典同步;design-map 换成新地址和出处,封面重新生成。1440 / 390 下 3 张图全部加载;i18n-check 全部通过。下面记录里的外部请求域名 picsum.photos 现在是 images.unsplash.com。

- **compare.js 最终得分(编译后的 preview.html):100 / 100,量化达标(手机端用了 `--mobile-map "1:0"`)**;**按序号(不加 map)96 / 100**。原因:原站手机端这一块被 extract.js 拆成 3 段(#9 人像 1 列、#10 跑马灯 8 列、#11 作品 + 按钮 1 列),预览是 1 段(第一个多列元素是 8 个名字的跑马灯,8 列);按序号会拿原站人像段对预览整块,两边块数不同,属于 verify.md 说的真错位,所以按对照表「原站手机第 2 段(跑马灯)→ 预览第 1 段」比,结果 8 / 8 PASS。桌面没有用 map,24 项里 23 项是桌面项,全部 PASS:页面背景 #ffffff、背景 #231f20 / #ffffff、文字 #ffffff、h2 15px / 400、h3 16px / 400、容器 none、页面总高 1057、区块数 1、角色 content、列数 2、高度 877 / 877、动效、primary 按钮高 71 / 110px 圆角 / 透明底 / 有悬停、最常用圆角 110px、无阴影、无渐变、手机导航
- 原站数据裁剪(另存 desktop-cta.json / mobile-cta.json,只在临时目录):`sections` 桌面只留 #4、手机留 #9 / #10 / #11;`nav` 改成 `{ present: false }`;背景色去掉 `#000000 @50%`(整页遮罩层,截图里看不见);文字色只留 #ffffff(本块文字全白;橙色圆点是伪元素);强调色清空;`tokens.type` 的 h3 改为本块跑马灯外层 h3 的 16px(手机 14px)——原站和预览都是「16px 的 h3 里装 90px 的名字」,h1 / h4 / body / small / button 设 null(本块没有 `<p>`、没有 `<button>`);`buttons.primary` 保留(就是本块的「Discover her work」描边胶囊),悬停目标只留它;圆角只留 110px / 50%;阴影、渐变清空;容器宽度按只看这一块的量法 = none(两栏包裹层等于视口宽);页面总高 = 877 + 上下 10vh(手机 979 + 169)
- 未比较项手量:跑马灯名字原站 90px / 400(手机 50px),每个名字右侧 100px(手机 60px)间距,中间橙点;预览同值。方形作品原站可见 315×315(手机约 295),预览 316 / 296。按钮原站 233×71、19px,预览 239×71、19px;手机两边都是 53px 高、17px。左栏内边距 96 / 90(手机 62 / 65)两边一致
- 动效:原站揭示 1 组(按钮 opacity 0 / y10)+ 眉题位移,预览眉题和按钮两处揭示;人像视差原站 scale 1.1 + translateY 约 56px,预览 ±56px @ scale 1.1;跑马灯原站持续左移(interaction-probe 读到 17 个名字节点同向位移),预览 CSS 无限漂移;悬停实测文字变 rgb(35,31,32)、白色填充滑入
- 交互实测:语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,眉题变「本月创作者」、按钮变「走进她的工作室」,切回 EN 还原
- i18n-check(编译后):1440 / 390 中英全部通过(放行 Ardent Archive、Isolde Varenne);中文首屏和手机端看过,无重叠、按钮不折行
- 手机 390:和原站并排看——两边都是眉题 → 横幅人像 → 跑马灯 → 方形作品 → 描边按钮的上下堆叠,人像在跑马灯上方
- 宽屏(只量不改):原站名字按 6.25vw 放大(1920 = 120px、2560 = 160px),区块高 1118 / 1491;预览名字保持 90px,区块高固定 877。两边都无横向溢出。属已知差异
- 外部请求(1920 / 2560 实测):fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;没有请求对方域名
- 封面:截首屏 1440×900;本块 877px 高,封面上下各露一条白色页面底,可以接受
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 `site-capture/<域名>/`,两块都打完分后整目录删除(按任务要求用 `rm -rf`,未跑 cleanup-temp.py)

## 上传记录

- 2026-11-14:用户审核预览后要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `aba51fd08528`;上传前按品牌名查重,线上没有 Ardent Archive
- 验证(不登录):中英详情页、预览、封面都是 200,线上预览 18415 字节、封面 55552 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 6 个中文标签都在;线上共 115 个条目
