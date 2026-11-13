# Ovelle · Colour-Block Women's Wellness Drink Site

来源:https://www.milamend.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑;截图、i18n-check、make-cover 用改了启动参数的临时副本跑在自带 Chromium 上;compile-preview 用原脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,不再请求 cdn.tailwindcss.com)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **医疗健康**,标题 `Ovelle · Colour-Block Women's Wellness Drink Site` / `Ovelle · 大圆角色块女性营养冲饮官网`,标签 `Rounded colour blocks, Real product photo, Ingredient pill marquee, Conic stat rings, Mono labels, Bilingual EN/ZH` / `大圆角色块, 实拍包装袋, 成分胶囊走马灯, 圆环数据图, 等宽字标签, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

促销条(浅绿 40px,文案 + 米黄小胶囊)→ 吸顶导航(984px 内的半透明黑胶囊 + 12px 模糊:logo、4 个等宽字链接、账户、EN / 中文、砖红 Cart 胶囊)→ 蓝色首屏(左右各内缩 8px 的 40px 圆角色块,54px 标题 + 21px 简介 + 砖红按钮;右侧实拍包装袋随滚动下移 180px、从 4° 转到 -6°;右下角椭圆人像)→ 成分区(米白→橙绿的斜向渐变,54px 砖红标题,右侧斜放的第二个包装袋;22 个成分胶囊 + 4 张圆形图片的走马灯,50s 一圈,胶囊前的小圆点 3s 呼吸)→ 桃色产品卡(700px,标题、评分行、按钮、包装袋)→ 砖红「为什么」色块(三张 560px 照片卡,点 + 换成墨绿详情面,点 × 关回)→ 浅绿数据区(三张 #def7b0 卡:conic-gradient 饼图、两条进度条、圆环,进入视口时 1.4s 填充)→ 社区标题 → 会员轮播(5 张,当前张居中放大 422×562,左右箭头 + 名字)→ 信任双卡(墨绿营养师卡 / 墨绿描边检测卡,椭圆图片)→ 3:1 照片 CTA → 墨绿页脚(大号 logo 标、3 张图块 + "+99"、社交图标 / 三列链接、免责声明、订阅、底栏)。

手机 390:导航只留 wordmark、EN / 中文、(0) 购物车和菜单按钮(展开墨绿面板);首屏 h1 28px,首屏照片缩到 180px 放在文字下方;照片卡竖排;数据卡横向滚动;轮播缩成 180 / 280px;页脚上下排、链接两列。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 正文 / 标题字体 Hooj(自有字体) | Outfit 400 / 500(同为圆润几何无衬线),字号阶梯照原站 54 / 34 / 21 / 12px,全部 500 字重 |
| 等宽 F37 Zagma Mono(商业字体) | DM Mono 400 / 500(按钮、导航、小标签) |
| logo 衬线 ABC Arizona Mix(商业字体) | Fraunces 500,只用于 wordmark、包装袋文字和「Dietitian pick」徽章 |
| 中文 | 气质表第 2 行(中性无衬线、医疗健康):标题和正文都用 Noto Sans SC 500 / 400;中文 h1 / h2 行高 1.3,标题 `text-wrap: balance`、段落 `text-wrap: pretty` 避免孤字 |
| 原站业务和全部文案 | 换成虚构品牌 Ovelle 的洛神花莓果冲饮;文案、数字、人名全部重写,不写医疗功效:数据区写明「会员问卷、自我报告、并非临床研究」,页脚保留自写的免责声明 |
| 产品包装照片(多处) | 不放包装:首屏用「铺满莓果的粉色奶昔碗」,产品卡用「点缀鲜花的草莓奶昔碗」,成分区装饰用「玻璃壶里正在泡的花草茶」,都是 Unsplash 照片;`.ritual-photo` 保持 300:520 竖框、28px 圆角(2026-11-13 用户先嫌自绘袋太假,又不要空白包装袋,要健康早餐 / 茶) |
| 8 段视频(首屏小气泡、UGC 轮播、专家访谈、CTA 背景等) | 按要求去掉视频,换成 Unsplash 静态照片;视频的静音 / 暂停按钮一并去掉 |
| 原站 3D 质感的数据图形(画布 / 图片) | CSS conic-gradient 饼图、圆环(mask 挖空)+ 圆角进度条,用 `@property --fill` 做填充动画 |
| NSF 认证图章 | 玻璃小胶囊「Third-party tested」,不出现任何真实认证机构名 |
| 原站 logo(结形 M) | 自绘圆环 + 叶片标(`size-7` / 页脚 110px) |
| 社交品牌图标 | 当前 lucide-react 已移除品牌图标,App.tsx 用内联 SVG(路径写在提示词里) |
| GSAP ScrollTrigger 让包装袋跨区块移动 | 只在首屏内做 scroll-linked 位移 + 旋转(motion `useScroll`),成分区和产品卡各放一个静态包装袋,视觉上延续「袋子一路跟着走」 |
| 宽屏 | 原站内容封顶约 1600px;本模板色块全宽、内容用 `max(120px, (100% - 1200px)/2)` 封顶 1200px 居中 |

## 素材来源

- 首屏奶昔碗:https://unsplash.com/photos/kTsAm3qPnvE
- 产品卡草莓奶昔碗:https://unsplash.com/photos/nkHBFwVBzkg
- 成分区花草茶:https://unsplash.com/photos/OQJJULWPXYs
- 三张都按约 600px 宽看过:没有品牌标志或可读文字

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏椭圆人像 | Portrait of a woman | https://unsplash.com/photos/jWLSwgJGv3g |
| 走马灯圆形图 | Fresh raspberries / Hibiscus flower in bloom | https://unsplash.com/photos/gQyTxSrctvw / https://unsplash.com/photos/iGCjZy00xLg |
| 照片卡 1–3 | Herbal tea in a glass pot / Woman with a mug by the window / Iced hibiscus drinks with mint | https://unsplash.com/photos/l5dn7nb1xM0 / https://unsplash.com/photos/3LbpZo8MG8A / https://unsplash.com/photos/sSnCZlEWN5E |
| 轮播 | Woman holding a glass of red drink / Person looking out over the sea / Woman sipping from a mug / Hand holding an iced pink drink by the sea / Woman in sunglasses at golden hour | https://unsplash.com/photos/SoE_IKP0do8 / https://unsplash.com/photos/fk3XUcfTAvk / https://unsplash.com/photos/HVg-Nj9ySHs / https://unsplash.com/photos/e3iomuoQka0 / https://unsplash.com/photos/cbJEsJBkAz8 |
| 信任卡椭圆图 | Woman reading at a table / A cup of hibiscus tea with a flower | https://unsplash.com/photos/JaH62ihQLuE / https://unsplash.com/photos/HJN7jqB2osA |
| CTA 背景 | Woman gathering plants in a sunny field | https://unsplash.com/photos/Dl6u3N9NbeA |
| 页脚图块 | Fresh raspberries up close / A cup of red tea / Coral flowers in bloom | https://unsplash.com/photos/t0A2NCMhXRQ / https://unsplash.com/photos/d2l4XbFILG8 / https://unsplash.com/photos/YTSolYn1n4s |
| logo、社交图标 | 内联 SVG | 自绘 / lucide 路径(ISC) |
| 其他图标 | lucide-react(User、ShoppingBag、Menu、X、ChevronLeft/Right、Star、Plus、Quote、BadgeCheck、Leaf、CircleCheck、ArrowUpRight) | ISC |

Unsplash 许可,直接外链 images.unsplash.com(2026-11-13 picsum.photos 打不开后全部换掉)。每张图都放到 600px 宽逐张看过:没有品牌标志、店招或可读文字;按画面内容改过 3 条 alt(326 是姜片柠檬水、778 是草地里转圈、1005 看不出性别)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / --font-mono / --font-serif`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(三种区块渐变、卡片暗角、走马灯、圆点呼吸、Rise、Reveal、stat-ring / stat-hole / bar-fill、语言按钮、减少动态)
- [x] 每个素材位置都有完整地址(Unsplash 直链,"must be exactly these URLs");首屏 / 产品卡 / 成分区是早餐和花草茶照片
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(Rise 0.7s y24 依次 0.1s;Reveal 0.8s 只淡入;走马灯 50s;圆点 3s;首屏照片 scrollY 0–600 → y 0–180、4° → -6°;圆环 1.4s `cubic-bezier(.22,1,.36,1)`;轮播 500ms;按钮悬停 150 / 300 / 500ms)
- [x] 所有图标都写了 lucide 组件名和尺寸(社交图标给出 SVG 路径)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0,段落 18 个)
- [x] 不看截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都按 prompt.md 写;中文字典 106 条,三处同一份,由 prompt.md 直接生成)

## 验收记录

**2026-11-13 包装袋照片换成早餐 / 花草茶(用户不要空白包装袋)**:首屏「铺满莓果的粉色奶昔碗」、产品卡「点缀鲜花的草莓奶昔碗」、成分区「玻璃壶里正在泡的花草茶」;组件 `Pouch` 改名 `RitualPhoto`,每张图有自己的 alt 和中文;1440 / 390 下 22 张图全部加载;tsc --strict 通过;i18n-check 见下;封面重新生成。

**2026-11-13 补齐其余素材（用户要求「其他地方也要补上，素材可以多样化」）**：原来 19 处 Lorem Picsum 图（17 个地址）全部换成 Unsplash 直链，内容改得更多样：泡花草茶、窗边端杯、冰镇洛神花饮、海边粉色冰饮、田野、阅读、覆盆子、木槿花等；跟着画面改了 10 条 alt 和对应中文。1440 / 390 下 22 张图全部加载；tsc --strict 通过；i18n-check 见下。

**2026-11-13 换包装袋素材（用户觉得自绘袋太假）**：三处 SVG 包装袋换成两张 Unsplash 实拍空白袋；1440 / 390 截图看过，袋子完整落在竖图中间；tsc --strict 通过；i18n-check 1440 / 390 × en / zh 全部通过（放行品牌名和人名；因 picsum 打不开，检查时把 picsum 地址临时换成占位图，文字不变）；封面重新生成。compare.js 没重跑（原站采集数据已不在）。

- compare.js 最终得分(**编译后**的 preview.html,**按序号**,没用 `--map`):**100 / 100(85 / 85 项通过),结论:量化达标**,无 WARN,无「未比较」项
  - 各轮:96(#0 导航动效:Rise 加在 nav 自身而不是子元素;#2 卡片数 18 / 22:4 个短成分胶囊宽度不到 160px;#9 角色 other:CTA 的遮罩层被当成区块)→ 100(Rise 移到胶囊上、胶囊 `min-w-[168px]`、遮罩改成图片 `brightness-[0.7]`)→ 100(数据圆环类名从 `ring` 改成 `stat-ring`,避开 Tailwind 自带的 ring 工具类)→ 100(编译后)→ 100(换 3 条 alt、加宽屏 1200px 内容封顶、中文孤字修正后重新编译重打)
  - 对比项:色板(页面 #fffbea;背景 #fffbea / #ecffc9 / #00403a;文字 #be4300 / 白 80% / #00403a;强调 白 7% / #be4300)、字号阶梯(h1 54 / h2 54 / h3 34 / body 21 / small 12 mono / button 18,全部 500)、容器 984px、页面总高 7542 vs 7387、导航 96px sticky 链接 7 vs 6 无模糊、11 个区块的角色 / 列数(1、1、2、2、3、3、1、1、2、1、2)/ 高度 / 卡片数(22、6、3)/ 动效、主按钮 56px 胶囊 #be4300 有悬停、次按钮 28px 胶囊 #fff4ca 有悬停、最常用圆角 9999px、有阴影(仅走马灯图片)、有渐变、手机导航菜单按钮、手机 #1 两列 / #7 三列 / #13 两列、手机 h1 28px
- 滚动揭示:原站 5 组(opacity 0 → 1,无位移,GSAP 驱动),预览 7 组同样只淡入;吸顶都只有 header(96px);走马灯两边都有
- 交互实测(编译后):主按钮悬停 rgb(190,67,0) → rgb(134,61,20);照片卡 + 打开详情面 opacity 1、× 关回 0;轮播「下一位」→ Jo L.,两次「上一位」→ Ines;数据圆环进入视口后 `--fill` 到 0.91;手机菜单按钮打开面板(aria-expanded=true)、再点关闭;语言开关切换 `html[lang]`、`<title>`、`localStorage.lang`
- i18n-check(编译后):1440 / 390 × en / zh **全部通过**(放行品牌名、产品名 Daily Balance、人名、Instagram / YouTube / Facebook、Inc、数字)。中文首屏、成分区、照片卡、数据区、页脚截图都看过;加 `text-wrap: balance / pretty` 后桌面首屏两行、「激素养护，/ 其实很简单」等不再有单字孤行;手机首屏标题在「找 / 回」处换行,可接受
- 字体实测:document.fonts 里 Outfit 500、DM Mono 500、Fraunces 500、Noto Sans SC 500 均为 loaded
- 未比较项手量:无(compare 没有打印「未比较」);首屏 h1 两边都是 54px / 500、三行、左对齐,左边距 128px
- 手机 390 并排:原站手机首屏被抽奖弹窗挡住(没有绕过,只用它的 extract 数据);预览首屏、成分区、页脚看过,按钮文字不折行,无横向溢出(i18n-check 也确认)
- 宽屏:原站 1920 / 2560 页高 8212 / 8662、h1 60px、左边距 280 / 600(内容约 1600px 居中);预览页高 7387 / 7367、h1 54px、左边距 368 / 688(内容 1200px 居中),两边首屏都是文字和包装袋聚在中间
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:react 19 / motion / lucide-react 真实类型下 `tsc --noEmit --strict` 0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(促销条 + 导航 + 三行标题 + 奶昔碗照片 + 人像气泡)
- 临时文件清理:按协调方要求没有用 cleanup-temp.py,只 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览截图、挑图拼图、临时脚本);输出目录里没有原站截图
- 禁用词计数:0;域名命中:仅本文件来源行

## 上传记录

- 2026-11-13:换完早餐 / 花草茶照片、补齐全部图片后用户验收通过。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `33b44616b798`
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面字节数与本地一致;线上共 92 个条目
