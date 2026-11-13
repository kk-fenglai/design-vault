# Lumenroot · Sunlit Editorial Digital Therapeutics Site

来源:https://www.clicktherapeutics.com(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上;compile-preview 用原脚本)

> **状态:严格分 97.6,用户同意例外,已上传(id `da1270952479`)**。原记录:compare.js 编译后严格分 97.6(按序号,四舍五入显示 98,但门槛按未取整的分数判断)。剩下 2 条 WARN 都是语义标记的差别,按 verify.md 第 7 节不改结构凑分,见「验收记录」。上传前需要你决定要不要按例外处理。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不再请求 cdn.tailwindcss.com)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **医疗健康**,标题 `Lumenroot · Sunlit Editorial Digital Therapeutics Site` / `Lumenroot · 阳光摄影风数字疗法官网`,标签 `Editorial photography, 100px grotesk headline, Mint and sky colour blocks, Card carousels, HTML phone mock-up, Bilingual EN/ZH` / `真实摄影, 100px 无衬线大标题, 薄荷与浅蓝色块, 卡片横滑, HTML 手机界面, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

透明吸顶导航(72px,1px 黑底线:圆形 logo、5 个带小圆圈的链接、EN / 中文、浅蓝「Partner with us」、浅灰「What's new?」;滚动后白底,向下滚隐藏)→ 首屏(左 100px / 88px 四行大字,最后一行缩进;右半人像照片;14px 三行 h1 用一根横线连到照片左边缘)→ 62px 介绍段(一个虚线下划线术语)+ 主按钮 → 两等分:#f4f4f4 40px 圆角卡里的 HTML 手机界面 / 48px 标题 + 24px 段落 + 按钮 → 20px 圆角色块(整幅照片从左滑入,右侧白卡、62px 标题,左下暂停键)→ 平台块(左 453px 文字,右 927px 浅蓝色块 + 斜线梯形 + 横线块,从右滑入)→ Latest(10 张 453×624 卡片横滑,线条封面、标签、作者头像,圆形箭头)→ 论文(10 张卡片,logo 圆章)→ 合作方(62px 宣言 + 4 张虚构字标卡,从右淡入)→ 联系 / 问答(左浅蓝面板滑入,右 8 条手风琴)→ 薄荷订阅条 → 页脚(14 个链接一个列表每行 4 个、邮箱、社交图标、大 logo、免责声明)→ 右下浮动新闻卡(3 条 5 秒轮换,可关闭)。

手机 390:导航留 logo、EN / 中文、What's new? 和圆形菜单键(展开白色面板);首屏上下排(52px 标题、530px 照片、居中 h1);照片色块铺满、白卡在下;卡片仍可横滑(330 / 300px);联系与问答上下排;页脚链接两列;隐藏新闻卡。

## 替代说明

| 原站 | 本模板 |
|---|---|
| Suisse Intl Medium / Book(商业字体) | Inter Tight 400 / 500(Google Fonts),字号阶梯照原站 100 / 62 / 48 / 32 / 24 / 14px,全部 500 |
| 中文 | 气质表第 2 行(中性无衬线、医疗健康):标题和正文都是 Noto Sans SC 500;中文首屏 display md 以上 88 / 92px,h2 / 大段落行高 1.3 + `text-wrap: balance` |
| 首屏 canvas 莫尔动画 | Unsplash 人像照片(柱廊下晒太阳的女人);h1 的横线缩到 233px,停在照片左边缘 |
| 薄荷色块 / 平台色块里的线条图形 | Companion 色块:整幅照片(阳台上看手机的女人,`object-position: 22%`),30s 缓慢放大,左下暂停键控制它;平台色块:医护人员看平板的照片,从右滑入 |
| 手机截图 | HTML/CSS 手机界面(本周任务、两张照片小卡、频率列表、底部 4 个 lucide 标签) |
| 新闻 / 论文封面图 | 新闻卡 4 张 Unsplash 照片封面(胶囊、药板、会议、实验室);论文卡保持原站的文字卡 + logo 圆章 |
| 合作方真实 logo | 4 个虚构文字字标 SVG(Averoth、Brightmoor Pharma、Calder & Wynn、Norvale Health),以 data URI `<img>` 放入 |
| 作者照片 | Unsplash 头像 3 张 |
| 原站业务和全部文案 | 虚构公司 Lumenroot;文案、论文标题、问答、人名、合作方全部重写;不写疗效承诺(只说「设计、研究、可开具」),页脚写明虚构公司、不构成医疗建议 |
| 原站 logo | 自绘圆环 + L 形根须标 |
| TrustArc cookie 条、UserWay 无障碍插件 | 不做(第三方组件) |
| 原站字号随视口放大(1920 时 119px、2560 时 151px) | 固定 100px(决定:保持 Tailwind 固定字号,README 记录;见宽屏一节) |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| Hero 右半 | 柱廊下闭眼晒太阳的女人 | Unsplash https://unsplash.com/photos/L-Xvj3toHoM |
| Companion 色块整幅 | 阳台上看手机的女人,人物在左 | Unsplash https://unsplash.com/photos/SqADfudS8x4 |
| 平台色块 | 两位医护人员看平板 | Nappy(Unsplash) https://unsplash.com/photos/hr8hIdFQ0uI |
| Latest 卡 1 | 掌心里的彩色胶囊 | Ksenia Yakovleva(Unsplash) https://unsplash.com/photos/YT6COuf1gY0 |
| Latest 卡 3 | 淡紫底上的药板 | Unsplash https://unsplash.com/photos/jyhMTbdYVF0 |
| Latest 卡 6 | 明亮办公室里的会议 | Vitaly Gariev(Unsplash) https://unsplash.com/photos/5V6KbvRcnV8 |
| Latest 卡 9 | 白色实验室里用电脑的研究员 | Unsplash https://unsplash.com/photos/8yS04veb1TQ |
| 手机界面小图 Guided Lesson | 山路上的背影 | Unsplash https://unsplash.com/photos/f8nHGR0kOqA |
| 手机界面小图 Focus Drill | 晨光小路上慢跑 | Emma Simpson(Unsplash) https://unsplash.com/photos/mNGaaLeWEp0 |
| 作者头像 Mara Ellison | 微笑的职业女性 | Unsplash https://unsplash.com/photos/HVbaH3p9B8k |
| 作者头像 Theo Brandt | 戴眼镜的男人,浅灰底 | Christian Buehner(Unsplash) https://unsplash.com/photos/DItYlc26zVI |
| 作者头像 Lena Voss | 黑发女人近景 | Unsplash https://unsplash.com/photos/vb0XtMgY3Rs |
| 手机界面、字标、logo | 自绘 HTML / SVG | 原创 |
| 图标 | lucide-react(ArrowUpRight、ArrowRight、ChevronLeft / Right / Down、Menu、X、Pause、Play、Timer、House、Calendar、BookOpen、BriefcaseMedical);社交图标为 Simple Icons 路径 | ISC / CC0 |

全部是 Unsplash 许可(免费图,下载跳转返回 302,不是 Unsplash+),直接外链 images.unsplash.com。12 张都按约 500px 宽逐张看过:没有品牌标志、店招或可读文字;作者名没写的是 Unsplash 的机器人验证挡住了照片页,署名用照片页地址。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(双色翻转按钮、语言开关、虚线术语、照片填充、照片缓慢放大 / 摆动、rise / reveal / 滑入、手风琴、导航状态、减少动态)
- [x] 每个素材位置都有完整地址(12 张 Unsplash,"must be exactly this URL");字标给出完整 SVG
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(rise 0.8s y24、滑入 1.2s cubic-bezier(.87,0,.13,1)、淡入 0.4s、合作方 0.6s x100 依次 0.1s、联系面板 1s、旋转 160s、摆动 24s、新闻 5s、悬停 0.3s)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,段落 21 个;论文区写「exactly as section 12」是同一页内的结构复用说明)
- [x] 不看截图,仅凭文字就能还原页面(App.tsx 和 preview.html 共用同一份数据和中文字典生成,类名与 prompt.md 一一对应)

## 验收记录

**2026-11-13 换素材(用户要求「素材全都换掉,包括 Hero」)**:莫尔 SVG、5 种 CSS 线条填充、3 张 Picsum 头像全部换成 12 张 Unsplash 照片;顺手修了 Calder & Wynn 字标(data URI 里的 `&amp;` 没转义,图一直是裂的)。换完后:1440 / 390 下 16 张外链图全部加载(naturalWidth > 0);i18n-check 1440 / 390 × en / zh 全部通过;tsc --strict 通过。**compare.js 没重跑**:原站采集数据在云端会话里已经清掉,下面 97.6 是换素材之前的分数。品味检查(taste.md 第 3 节):字体 Inter Tight 不在禁用表里 ✓;没有色块 / 字母图标顶替照片 ✓;图片全部加载 ✓;照片统一是自然光、偏暖的生活 / 临床纪实风格 ✓。


- compare.js 最终得分(**编译后**的 preview.html,**按序号**,没用 `--map`):**97.6 / 100(82 / 84 项通过),结论:未达标**(门槛 98 按未取整分数判断);色板、字号、区块数量无 WARN,无「未比较」的关键项(只有 small 字号原站没读到)
  - 各轮:86(文字色 #222 缺失;Latest / 论文卡的 Tailwind `transition-colors` 盖掉了淡入过渡;页脚列数;手机端区块错位)→ 91(卡片文字改 #222、过渡并进 `.fade-in`、新闻卡高度)→ 95(手机首屏 tagline 不再单独成块、页脚改成和原站一样的一个 14 项列表)→ 97.6(薄荷色块在手机端改成原站的「莫尔铺底 + 白卡」同级结构)→ 97.6(编译后)。后两轮只剩下面两条,不改,停止
  - 剩余 WARN 1:**#0 角色 other vs hero**。原站首屏量到的区块是只装 canvas 的动画层,文字不在里面;本模板首屏是一个包含 h1 的 `<section>`。把 h1 挪出首屏只是为了凑分,不改
  - 剩余 WARN 2:**#8 角色 other vs faq**。原站问答按钮没有 `aria-expanded`;本模板的手风琴按钮带 `aria-expanded`(无障碍必需),脚本因此判成 faq。删掉属性会降低可访问性,不改
  - 对比项摘要:色板(白 / #f4f4f4 / #5ff8c1;文字 #000 / #222 / 白;强调 白 / #222)、字号(h1 14 / h2 48 / h3 32 / body 62 / button 13 vs 13.3,字重全对)、容器 927px、页高 7565 vs 7480、导航 72px fixed 8 链接无模糊、11 个区块列数(1、1、2、1、1、10、10、4、2、2、14)/ 高度 / 卡片数(10、10、4)/ 动效全过、主按钮 43px 6px 透明底 + 渐变翻色有悬停、次按钮 8px 白底、最常用圆角 4px、阴影有(仅新闻卡)、渐变有、手机菜单按钮、手机 #4 / #7 / #8 / #9 / #13 列数全过、手机 h1 14px
- 滚动揭示:原站 6 组(svg 横向滑入 ×2、卡片 opacity、轮播位移、合作方 x+100、联系面板 x-710),预览 8 组(同样的 6 类 + 介绍 / 手机块文字上浮 2 组);两边都没有 sticky(原站导航是 fixed)
- 交互实测(编译后):主按钮悬停文字 白 → 黑(背景下半透明翻上来);问答第一条点开 aria-expanded=true、答案 67px,再点关闭;Latest「下一组」scrollLeft 0 → 473;暂停键 body.moire-paused、动画 paused、aria-label 变「Play animation」;语言开关切 `html[lang]`、`<title>`、`localStorage.lang`,切回英文还原;向下滚到 3600 导航隐藏、向上滚出现;新闻卡关闭后移除;手机菜单打开 aria-expanded=true 面板可见,再点关闭
- i18n-check(编译后):1440 / 390 × en / zh **全部通过**(放行品牌名、合作方名、人名、作者姓氏、LR- 编号、Steady、AI、9:41、CEO、社交平台名、示例邮箱、Inc.)。中文首屏、Latest、页脚截图看过:首屏中文改为 88 / 92px 后不再压到 h1;卡片标题两三行,无孤字
- 字体实测:document.fonts 里 Inter Tight 400 / 500、Noto Sans SC 400 / 500 均为 loaded
- 未比较项手量:首屏 display 两边都是 100px / 500、行高 88px、左边距 20px、4 行(原站第 4 行 software. 在手机上才看得到);h1 两边 14px / 500
- 手机 390 并排:首屏、手机界面块、薄荷色块、页脚都看过;按钮文字不折行(无高度 > 50px 的按钮),无横向溢出
- 宽屏:原站 1920 / 2560 页高 9041 / 11172,大字 119 / 151px(随视口放大),卡片宽 609 / 815px;预览页高 7355 / 7292,大字固定 100px,卡片宽 613 / 827px。差别:原站整体等比放大,预览只是区块变宽;另外 2560 下首屏横线(固定 590px)到不了莫尔中心,需要的话可以把横线宽度改成按视口计算
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:react 19 / motion / lucide-react 真实类型下 `tsc --noEmit --strict` 0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(导航 + 四行大字 + 首屏人像 + 新闻卡),2026-11-13 换素材后重新生成
- 禁用词计数 0;域名只出现在本文件来源行;临时文件只在会话 scratchpad 的 site-capture 目录,交付后整个删除(没用 cleanup-temp.py,按任务要求直接 rm -rf)

## 上传记录

- 2026-11-13:换完素材后用户验收预览，同意按例外发布(严格分 97.6)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `da1270952479`
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面字节数与本地一致;线上共 91 个条目
