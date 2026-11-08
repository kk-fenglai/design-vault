# Thistlepaw · Navy Vet Endorsement Slider

来源:https://www.petfinn.com/(仅记录出处;本模板按其「用户评价」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout 指定单块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **用户评价**,标题 `Thistlepaw · Navy Vet Endorsement Slider` / `Thistlepaw · 海军蓝兽医推荐评价轮播`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

海军蓝 #161345 满版底、米白 #ebebeb 文字。顶部居中两行 133px / Outfit 300 / 行高 1 的大标题(上留 70px);下面 1200px 宽的一行:左 460px 列里居中一个 375px 圆形肖像(1px 米白描边),间距 50px,右栏 36px / 46px 的引语(4 行,弯引号)+ 13px 等宽大写署名;再下面三个 64px 小圆头像(当前项彩色、放大 1.15、细米白描边,其余灰度)+ 一个 → 箭头,点击切换,幻灯片横向滑动 + 淡出(0.6s cubic-bezier(0.4,0,0.2,1)),不自动播放。底部留 150px。手机端:标题 64px(中文 42px)、肖像 220px 在上、引语 28px 居中、署名上方一条 1px 米白细线、三个头像居中(当前项放大 1.3)、箭头隐藏。预览页背景也是海军蓝(固定背景层 `data-s2t-ignore`),区块上下各留 10vh;EN / 中文 开关在区块右上角(米白描边小胶囊,当前项米白实底)。

## 和初筛描述的差异

- 序号:桌面整页采集仍是 **#12**(roleGuess content,top 8735,高 985,2 列,6 图,4 按钮),对上。手机端这一块在第 15 个区块之后(**#14**),超出 extract.js 默认的前 14 块,用一份把上限改成 30 的临时副本跑手机端(只放在会话 scratchpad),对上的是 #14(h2 64px、3 图、3 按钮)
- 字号:初筛写标题约 120px、引语约 32px;实测标题 **133px**、引语 **36px / 46px**,按实测做。手机端初筛写约 56px,实测 **64px**,按实测做
- 肖像描边:初筛写 1px 白色描边,原站实测肖像没有描边(只有当前头像有细白圈);按 brief 加了 1px 米白描边
- 手机端:原站手机上**隐藏大肖像**,换成一个大号引号图形;brief 要求「肖像在上、引语在下」,按 brief 做(220px 肖像,不画引号图形)。这正是唯一 WARN 的来源,见验收记录
- 原站切换用 Swiper 横向滑动,本模板用 CSS transform 自己实现同样参数的滑动,无依赖

## 替代说明

| 原站 | 本模板 |
|---|---|
| Athletics Medium(商业几何无衬线) | Outfit 300(Google Fonts,按 brief 字重偏细);中文 Noto Sans SC 300 |
| Monosten(商业等宽) | DM Mono 400 大写,字距 0.08em;中文署名保持英文人名 |
| 原站肖像、头像照片 | Lorem Picsum 的三张 Unsplash 照片(见素材来源) |
| 原站标题、三段兽医引语、姓名 | 全部自写:虚构品牌 Thistlepaw、虚构兽医 Dr. Mara Ellison / Dr. Owen Hartley / Dr. Elise Varga |
| 手机端大引号图形 | 不做,按 brief 换成 220px 肖像 |

中文字体:该站是宠物营养 / 健康品牌,英文是中性几何无衬线 → 字体表「中性无衬线、SaaS、科技、金融、医疗」一行,标题和正文都用 Noto Sans SC;英文 300 > 200,中文同为 300;中文标题行高 1.3、引语 1.6;手机中文标题 42px(46px 时「巴，」单独断行,已改)。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 肖像 1 / 头像 1 | https://picsum.photos/id/1027/750/750 、/160/160 | Roksolana Zasiadko,Unsplash(https://unsplash.com/photos/LyeduBb2Auk),Unsplash License |
| 肖像 2 / 头像 2 | https://picsum.photos/id/1012/750/750 、/160/160 | Scott Webb,Unsplash(https://unsplash.com/photos/uAgLGG1WBd4),Unsplash License |
| 肖像 3 / 头像 3 | https://picsum.photos/id/64/750/750 、/160/160 | Alexander Shustov,Unsplash(https://unsplash.com/photos/AHBiSKaENwc),Unsplash License |

三张都放大到 600px 逐张看过:无品牌标志、无可读文字(1012 是男子和狗坐在草地里,人物面朝画面右侧)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(本块无特效,第 2 段写明 none;中文规则在第 1 段)
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(0.6s cubic-bezier(0.4,0,0.2,1) 滑动 + 淡出、头像 300ms 放大和灰度)
- [x] 所有图标都写了 lucide 组件名和尺寸(ArrowRight 20 / stroke 2)
- [x] logo 是完整 SVG 代码(本块无 logo,不适用)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名命中 0;初稿标题里的 "Clean" 命中禁用词,已改)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**95 / 100(18 / 19),未达标**
  - 唯一 WARN:手机端「#0 列数」原站 2 / 预览 1。原站手机端把大肖像隐藏了,但幻灯片的 grid 仍保留两条列轨(肖像那一列塌成 0 高),extract.js 读到的是这个 2;本模板按 brief 在手机端把肖像放在引语上方,真正是一列。要补到 2 只能做一个空列或把单列内容强塞进两列网格,属于为分数改结构,没有做
  - 计分轮次:第 1 轮(Play CDN 版)95;第 2 轮(编译后)95;第 3 轮(修手机中文标题断行后重新编译、重新采集)95。连续三轮不涨,按规则停止修改
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-testimonials.json / mobile-testimonials.json):在原站页面里删掉这一块以外的全部 DOM 和固定层(顶栏、促销条、无障碍按钮、Shop with AI 浮钮)后重新跑 extract.js,得到只属于这一块的色板(#161345 / #ebebeb)、字号、圆角、按钮;`nav` 设 `{ "present": false }`;`pageBackground` 改为 #161345(brief 指定的页面背景);`tokens.type.button` 设 null(这块的按钮是无文字的头像和箭头,字号无意义);页面总高改为本块 985 + 上下 10vh 180 = 1165(手机 882 + 169)
- 未比较项手量:原站标题 133px / Athletics Medium 400 / 行高 133px,预览 133px / Outfit 300 / 1;引语 36 / 46 两边一致;署名 13px 大写等宽两边一致(原站 Monosten 字距 0.5px,预览 DM Mono 0.08em,视觉字距接近);肖像 375px、x = 163 两边一致;头像 64px、当前项 74px(scale 1.15)、首个头像 x = 640 两边一致;箭头 24×64 两边一致;手机标题 64px 两边一致
- 区块高度:桌面 985 / 985;手机原站 882,预览英文约 1000(多了 220px 肖像,原站手机没有),中文约 940
- 宽屏:1920 原站肖像 x = 403、引语 x = 870,预览 403 / 870;2560 原站 723 / 1190,预览 723 / 1190;区块高度两边都保持 985。原站标题外层限宽 1400px,预览标题是全宽居中文字,看起来位置一样
- 交互:点箭头 → 第 2 条从右侧滑入、第 1 条向左滑出;点第 3 个头像 → 第 3 条显示,头像变彩色并放大、`aria-current` 移过去;3 之后点箭头回到 1;语言切换中英来回正常,`<html lang>` 同步。原站头像无悬停变化,预览也没有
- i18n-check:1440 / 390 × en / zh 全部通过(放行品牌名和三位兽医的名字);中文桌面首屏、手机全页截图看过,无难看断行
- 动效:原站无滚动揭示,预览也没有
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos;编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 截的 1440×900 首屏会把头像行切掉一半,改用 Playwright 在 1680×1050(同为 16:10)等字体和图片加载完后截图,缩到 1200×750 webp,整块完整可见
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture 本站目录,交接前整目录删除(没有用 cleanup-temp.py)
