# Ember Reach · Orange Side-Rail Regional Tourism Site

来源:https://westcoasttas.com.au/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / i18n-extract / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

**状态:量化达标(最终得分 100 / 100,按序号,编译后版本),第 7 节人工检查已做完。** 没有用 `--map`;原站不是钉屏站(sticky 为空),也没有 3D(detect-3d:没有 WebGL 画布)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不依赖 Play CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **旅行**,标题 `Ember Reach · Orange Side-Rail Regional Tourism Site` / `Ember Reach · 橙色侧栏地区旅游官网`,标签 `Fixed orange side rail, Full-bleed photo hero, Colour-block grid, Condensed mono display type, Outline buttons, Bilingual EN/ZH` / `固定橙色侧栏, 满版风景首屏, 色块拼接网格, 窄体等宽展示字, 描边按钮, 中英双语`,简介中英文见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

白底页面,左侧 82px 固定橙色竖栏(#f0582b,MENU / 搜索 / BOOK NOW / GEAR SHOP 四格,2px 米白分隔线,底部 EN / 中文 开关和 Instagram;唯一的阴影 3px 0 3px)→ 80px 藏青公告条(28px 大写窄体字 + 圆圈叉关闭)→ 首屏满版峡谷照片(高 100vh − 105px,30% 墨色遮罩),中间两个等宽格:111px 宽的竖排描边字标框(EMBER / REACH 两列错位字母 + 下方「WILD」框)和自绘环形文字徽章(SVG textPath),底部 50px 橙色 h1 → 110px 芥末黄条(4px 描边按钮「Book a stay」、两行标语、带播放格的「Play film」)→ 行程区:左 428px(米白徽章框 290px + 藏青块 648px:56px「Plan your trip」、两段 Inter 正文、三条下划线行程)、右侧 680px 徒步照片 + 四个 258px 分类格(第一个激活为米白色并带三角缺口,lucide 线描图标 72px,点击切换)→ 米色「Field / Guide」96px 大字 + 中间三行说明 → 4:3 轮播(5 张,1s 交叉淡入,右侧 34×56 描边箭头,右下 10px 图注)→ 五个小镇名(当前橙色 + 2px 渐变下划线,其余 #1a1a1a 40% 透明)+ 735px 宽简介 + 描边按钮,与轮播联动 → 墨绿故事块(75px「Our people」+ 两行小字 + 米白描边按钮)→ 满宽 4:3 人像(2 张,描边箭头切换)。原站没有页脚,本模板也没有。

动效:首屏照片、字标徽章、h1 进场 1s 淡入;轮播和人像 1s 交叉淡入(原站过渡参数 opacity 1s ease);「Explore」按钮进入视口时 1s 淡入(原站唯一一组滚动揭示,同参数)。悬停:按钮 opacity → 0.7(原站同值),其余无悬停。没有视差、平滑滚动、钉屏(interaction-probe 全部为空)。

手机 390:竖栏变 70px 顶栏(Instagram | GEAR SHOP 叠 BOOK NOW | EN / 中文 | 搜索 | 菜单图标),公告条 70px 两行,首屏 645px、h1 22px,黄条三项竖排,行程区上下堆叠,分类格 2 × 2,「FIELD GUIDE」一行 46px,小镇名行隐藏,人像 4:5。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 Sidetrack 系列(商业字体,窄体等宽风大写,400) | Martian Mono,宽度轴 75、字重 500(Google Fonts);试过 Kode Mono、Chivo Mono、Sometype Mono、Azeret Mono、Share Tech Mono,Martian Mono 75 的字宽和笔画最接近。原站字重标 400 但字形本身偏粗,这里用 500(compare 字重容差内) |
| 正文 Söhne Medium / Regular | Inter 500 / 400(映射表 Söhne → Inter) |
| 中文 | 气质表「粗体展示、海报」行:标题用 ZCOOL QingKe HuangYou(窄长展示字,和窄体等宽英文最搭),正文 Noto Sans SC 400 / 500;中文大标题(.display-xl)行高 1.3,字距归零 |
| 地名品牌、小镇名 | 虚构 **Ember Reach**(竖排字标 EMBER / REACH + WILD),小镇 Corrow / Tallow Bay / Mirren / Okarra / Lindquay(中文音译科罗、塔洛湾、米伦、奥卡拉、林奎);与库里已有品牌都不重复 |
| 3 个视频(首屏风景、轮播、人物) | 不用视频:首屏、轮播、人像都用 Picsum 静态照片 + 1s 淡入(任务允许省略视频) |
| 圆形徽章插画(灯笼徽章、山地车徽章) | 自绘 SVG:首屏「Follow the river」环形文字 + 山形太阳线描 + EMBER REACH 小框;行程区「EMBER REACH / River trails」双环文字 + 山形水波线描 |
| 分类格白色插画(徒步、划艇、遗产、风景) | lucide `Footprints`、`Sailboat`、`Landmark`、`Mountain`,72px、线宽 1.5 |
| 分类名、行程名、全部文案 | 全部重写(Trails / On the water / Mines & makers / Lookouts;2 nights easy 等) |
| 原站分类格、小镇名不是 grid/flex(量到 1 列) | 用 float 和 inline-block 排列,不做卡片网格(选最接近原站的写法) |
| 原站 2px 下划线渐变 | 用在当前小镇名下 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏 | `https://picsum.photos/id/511/1920/1440` | Jeff Sheldon — https://unsplash.com/photos/9EwxGJdTJNo |
| 行程区徒步照片 | `https://picsum.photos/id/177/1400/1024` | Danka & Peter — https://unsplash.com/photos/tvicgTdh7Fg |
| 轮播 1 | `https://picsum.photos/id/482/1600/1200` | Danny Froese — https://unsplash.com/photos/JXkCLZhhRJg |
| 轮播 2 | `https://picsum.photos/id/483/1600/1200` | Paulo Simões Mendes — https://unsplash.com/photos/hrcRtexM7M0 |
| 轮播 3 | `https://picsum.photos/id/519/1600/1200` | Alexandr Schwarz — https://unsplash.com/photos/2eNAQUigzI0 |
| 轮播 4 | `https://picsum.photos/id/485/1600/1200` | David Marcu — https://unsplash.com/photos/DNXWtB33WWE |
| 轮播 5 | `https://picsum.photos/id/507/1600/1200` | Jeff Sheldon — https://unsplash.com/photos/oOFrXiz8-0A |
| 人像 1 | `https://picsum.photos/id/473/1800/1350` | Todd Quackenbush — https://unsplash.com/photos/Nk5rSNq13sM |
| 人像 2 | `https://picsum.photos/id/447/1280/853` | Joshua Earle — https://unsplash.com/photos/YxJ5AfKFgFE |
| 徽章、字标、菜单线、播放三角、Instagram 图标 | 内联 SVG(自绘 / Instagram 用 lucide 旧版路径) | — |
| 图标 | lucide `CircleX`、`Search`、`Footprints`、`Sailboat`、`Landmark`、`Mountain` | ISC |

照片均为 Unsplash License(经 Lorem Picsum)。先把约 990 张横幅 Picsum 缩略图拼成对照表挑山野 / 海岸 / 公路候选,再把选中的 9 张逐张按 600px 宽看过:没有可读文字、车牌和品牌标志(519 是空公路,只有路面标线;473、447 是背影人物,不可辨认)。看过后没用的:28(森林溪谷,首屏改用更有层次的 511);469(独木舟船头有一个看不清的小徽记,保守弃用)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.font-display`、`.stack-letters`、`.tile.is-active` 缺口、`.town.is-current` 渐变下划线、`.slide` 交叉淡入、`.lang-btn`)
- [x] 每个素材位置都有完整地址("must be exactly this URL");两个徽章给出完整 SVG
- [x] 每个区块都有容器类名、布局类名、内容原文(14 个编号段落)
- [x] 所有动画都有具体参数(淡入 1s easeInOut、交叉淡入 1s ease、揭示 1s once;每段写明悬停 none 或 opacity 0.7)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整代码(竖排字标结构 + 两个 SVG 徽章)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,编号段落 14 个)
- [x] App.tsx 按 prompt.md 写;preview.html 先调试、prompt.md 按最终预览逐项写全后,App.tsx 只依据 prompt.md 完成;三处中文字典逐条一致(66 条);`tsc --noEmit --strict`(真实 react / motion / lucide 类型)0 错误

## 验收记录

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(60 / 60 项通过),结论:量化达标**。没用 `--map` / `--pinned`
  - 各轮:95(正文取到黄条标语 20px、小镇区块 243 vs 165、原站有渐变而预览没有)→ 100(标语改成 div、小镇区块下内边距 70 → 35、轮播区底部留白 76px 让区块含图注、加 2px 小镇下划线渐变)→ 100(编译后)→ 100(改中文说明断行后重打)
  - 通过项摘要:色板(页面 #ffffff、背景 #1a1a1a / #2d5e41 / #dad5c5、文字 #f0582b / #f5f4ed / #1a1a1a)、h1 50px、h2 56px、h3 75px、正文 16px、small 10px、按钮 22px、容器 735px、页高 4624 vs 4677、导航 900 / fixed / 2 个可见链接 / 无模糊、8 个区块的角色 / 列数 / 高度(80/905/938/158/876/212/329/1019 vs 80/905/938/184/975/165/374/1023)、首屏动效、主按钮 66px / 直角 / 透明底 / 悬停、有阴影(侧栏)、有渐变、手机 5 个链接不折叠成菜单按钮、手机首屏 2 列、手机 h1 22px vs 22px
  - 滚动揭示:原站 1 组(a 元素 opacity 1s ease),预览 1 组(同参数);两边都没有吸顶、走马灯、视差
- 未比较项:secondary 按钮(原站没读到,原站全站只有一种描边按钮);手量——小号描边按钮原站 46px 高、16px 字,本模板同;「FIELD / GUIDE」原站约 96px(看图估计),本模板 96px
- 交互实测(编译后):分类格点击切换激活态(第 3 格 is-active);轮播箭头 → 第 2 张淡入、小镇名和简介、图注同步;点小镇名「Lindquay」→ 第 5 张;人像箭头切换;公告条关闭后 display:none;按钮悬停 opacity 0.7;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、刷新后仍中文、切回 EN 还原
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Ember Reach、EMBER REACH、字标字母 E/M/B/R/A/C/H、Instagram、EN)。中文首屏、行程区、野外指南、手机首屏截图都看过;「野外 / 指南」原来用了 1.3 行高压到照片,改回 1.08;中间说明原来最后一个字单独换行,改短成一行
- 字体实测:document.fonts 里 Inter 400 / 500、Martian Mono 500、Noto Sans SC 400 / 500、ZCOOL QingKe HuangYou 400 都是 loaded
- 手机 390:首屏、行程区、页尾和原站手机截图并排看过,结构一致;scrollWidth 390 无横向溢出;按钮文字不折行
- 宽屏:原站 1920 → h1 50px、页高 5878;2560 → 50px、7237。本模板 1920 → 50px、首屏 1085、页高 5474;2560 → 50px、1085、6366。两边 2560 首屏截图并排看过:都是竖栏 + 满版照片 + 居中字标徽章 + 底部橙色 h1,原站字标位置略高
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(竖栏 + 公告条 + 峡谷照片 + 字标徽章 + 橙色 h1)
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录、预览检查截图目录和 Picsum 挑图缩略图(共约 10.7MB);输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`6606ff58e948`
- 详情页:https://design-vault-chi.vercel.app/t/6606ff58e948
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3bq7j2.html` 和 `cover-mw3bq7j2.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
