# Sunmere · Staggered Testimonials

来源:https://www.daylight-health.com/(仅记录出处;本模板按其「用户评价」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template 批量功能区模式(本块 + 页脚共用虚构品牌 Sunmere;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **用户评价**,标题 `Sunmere · Staggered Testimonials` / `Sunmere · 错落气泡用户评价`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

桃色 #f6c389 → 浅黄 #fffab4 竖向渐变底(22% → 83%),居中 56px Newsreader 300 标题;四张米白(#fffbf0 80%)引言卡片,16px 圆角、只有一圈 `0 0 8px 4px rgba(0,0,0,.05)` 柔光;卡片两两错落:第 2、4 张下沉 164px 并压住左邻约 21px(宽 25.05%,叠压 1.52%,对间距 1.74%),每张底部 48px 圆形头像 + 名字年龄(衬线 16px)+ 城市(14.4px,70% 不透明)。底部 51px 高米白胶囊按钮,悬停变白并出现 #f7c02b 描边(0.3s)。滚动揭示:标题、按钮上移 48px 淡入,上排卡片 48px、下排卡片 148px,0.8s `cubic-bezier(0.215,0.61,0.355,1)`,逐张错开 0.1s。手机端单列堆叠、间距 24px。预览页上下各留 10vh,页面底色上半桃色、下半浅黄,和区块边缘接上;EN / 中文 开关在区块右上角。

## 和初筛描述的差异

- 初筛写的是「#5,5 张卡片」;采集后这块是 **#8**(1440 宽 extract.js 的序号),原站桌面和手机都只有 **4 张**卡片(两两错落),本模板按实测做 4 张
- 其余描述(黄橙渐变、居中衬线标题、圆角米白气泡错落、头像 + 名字年龄 + 城市、底部描边胶囊按钮)一致;按钮在原站是米白实底胶囊 + 柔光(无描边,悬停才出现金色描边),按实测做

## 替代说明

| 原站 | 本模板 |
|---|---|
| Grenette Pro(商业衬线) | Newsreader 300(Google Fonts);中文标题和引言 Noto Serif SC 300(衬线编辑感) |
| Styrene B(商业无衬线) | DM Sans 400;中文 Noto Sans SC 400 |
| 原站四段真实客户引言、名字、城市、按钮文案 | 自写的虚构品牌 Sunmere(心理健康陪伴教练)引言、名字年龄、城市和 "Read more client stories" |
| 原站客户头像 | Lorem Picsum 人像(见下) |
| 无语言开关 | 按规则加 EN / 中文 开关:米白 60% 胶囊底,选中项米白实底,11px 大写字距 2px;位于区块右上角,手机端同样可见 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 头像 1(Maya) | https://picsum.photos/id/64/120/120 | Alexander Shustov,Unsplash(经 Lorem Picsum,Unsplash License) |
| 头像 2(Sam) | https://picsum.photos/id/1005/120/120 | Matthew Wiebe,Unsplash(经 Lorem Picsum,Unsplash License) |
| 头像 3(Clara) | https://picsum.photos/id/1027/120/120 | Roksolana Zasiadko,Unsplash(经 Lorem Picsum,Unsplash License) |
| 头像 4(Mei) | https://picsum.photos/id/832/120/120 | hieu le,Unsplash(经 Lorem Picsum,Unsplash License) |

四张图都放到 600px 看过:无品牌标志、店招或可读文字(#832 手里的书封面在 48px 头像里不可辨认)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际没用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-serif`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.sun-fade` 渐变、`.pearl-card` 卡面)
- [x] 每个素材位置都有完整地址(4 个头像 "must be exactly")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(滚动揭示位移、时长、缓动、错开;按钮悬停;无入场、无指针效果)
- [x] 所有图标都写了来源和尺寸(本块无图标,写明不加引号图标 / 星级)
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(30 / 30 项 PASS:页面背景、背景色 1–3、文字色、强调色、h2 56px / 300、button 12px / 400、容器 1600px、页面总高、区块数 1、角色 grid、列数 4、高度 864 / 783、卡片数 4、动效、主按钮高 51 / 胶囊 / #fffbf0 / 悬停、最常用圆角 100px、阴影、渐变、手机端 4 张卡片的列数)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-testimonials.json / mobile-testimonials.json):`sections` 只留 #8;`nav` 改成 `{ "present": false }`;色板、圆角、阴影改成这一块里实测的值(底 #f6c389、卡片 #fffbf0 80%、按钮 #fffbf0;文字 #1b1b1b;圆角 100px / 16px / 9999px);`tokens.type` 里 h2 改为本块标题 56px / 300,h1 / body / small 来自别的块,设 null;按钮只留「Read more」那组;页面总高改为本块 1024 + 上下 10vh(180)= 1204(手机 1695 + 169),原站整页 8194 和本块无关
- 手机端:原站整页 extract.js 只取前 14 个区块,评价区不在其中;另用同一脚本只保留这一块再跑一次,得到 5 个子块(标题 + 4 张卡片,卡片内头像行 2 列),预览也切出同样的 5 块
- 区块角色:原站规则猜 `grid`(外层类名不含 testimonial,也没有 blockquote);预览用 `figure` + `figcaption` 做引言卡片,规则同样猜 `grid`,两边一致。未用 `--map`
- 未比较项手量:原站引言 h5 20px / 300 / 行高 28.8px,预览 20px / 300 / 1.44;名字 16px / 300,城市 14.4px / 70%,两边一致;卡片内边距 24px、头像 48px,两边一致
- 宽屏:1920 原站卡片 x = 168 / 548 / 972 / 1352、宽 400,预览 169 / 545 / 974 / 1350、宽 401;2560 原站 488 / 868 / 1292 / 1672,预览 489 / 865 / 1294 / 1670(都是 1600 容器居中)
- 手机 390:和原站并排看,单列堆叠、标题两行、按钮 295 × 50 文字不折行
- 交互:按钮悬停实测 #fffbf0 → #ffffff,描边 #f7c02b;语言切换中英来回切换正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Sunmere 和 4 个「名字，N 岁」——名字按规则保留英文);中文首屏、手机全页截图无难看断行;中文字体实测加载 Noto Serif SC 300、Noto Sans SC 400
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos(及其跳转 fastly.picsum.photos);编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp;区块本身高约 1024px,高于首屏,封面底部按钮只露出一点
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下的本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`1ecdea439bea`
- 详情页:https://design-vault-chi.vercel.app/t/1ecdea439bea
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
