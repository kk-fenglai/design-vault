# Zestwell · Citrus Season 3D Gallery Print Shop

来源:用户粘贴的设计提示词「Zestwell — Citrus Season: recreation prompt」。素材和 Novu London、VirtualFit 是同一位 Higgsfield 作者(`user_38xzZboKViGWJOttwIXH07lWA1P`),拼图外链 `images.higgs.ai` 代理地址。不是 site-to-template 抽取,没有原站可对照,所以没有 compare.js 分数。
生成:2026-11-28

## 上传

运行 GitHub Actions 的「Upload template」工作流,输入 `zestwell-citrus-gallery-20261128`,会建成草稿,到 /admin/templates 检查后再发布。行业整站模板 · 电商。源码语言 html:`App.html` 和 `preview.html` 是同一个文件,单独打开就能用(three.js 走 jsDelivr,字体走 Google Fonts,拼图走 higgs 代理)。封面 `cover.webp` 是 1440×900 首屏(入场动画播完后),2 倍像素缩到 1200×750。

## 和原提示词的差别(都已写进 prompt.md)

1. 加了 EN / 中文 切换(第 6、9、12 节):放在顶栏右侧搜索框之前,手机上和购物袋图标一起保留;字典 79 条;中文全部用 Noto Serif SC(画廊气质,衬线)。墙上的标签也跟着切换:换语言时先 `document.fonts.load()` 取到中文字形,再重画九张标签画布
2. 字体改用一条 Google Fonts 链接,不自托管 woff2
3. 标题遮罩加了上下内边距(.08em / .14em)和等量负边距:原写法行高 0.82 加 overflow hidden,会把 CITRUS SEASON 的字脚裁掉约 10px
4. 拾取时射线同时打两面墙,第一个命中是画才算,避免隔着中间柱子点到背后的画
5. 画面被商品页或列表盖住 400ms 后停止渲染,回到画廊再继续
6. 列表和商品页在可见之后再渲染卡片:隐藏时 clientWidth 为 0,裁切会算错(第一版就出过这个问题)
7. 每次打开一幅画,选项重置为每组第一个、数量重置为 1;购物袋里同一幅画同一尺寸合并,数量上限 9
8. 中等宽度横屏(比如 900×600)下 w 单位很小,给画框选项、卡片、数量框、按钮和抽屉加了像素下限
9. 原文没写的细节按画面补齐:选项芯片圆角 2px、简介上下 18w、集合卡片离标题 30w、抽屉步进器 1–9、垃圾桶删除整行

## 素材

| 素材 | 用途 |
|---|---|
| 版画拼图 webp(1744×2336,3×3 九幅,约 430KB) | 墙上九幅画的贴图、商品页大图、选项缩略图、卡片、购物袋缩略图,全部按格子裁切 |

拼图外链原作者地址,作者删掉后墙上只剩 #F6EAD8 底色的画框。

## 验收记录(本机 Chromium 无头,SwiftShader WebGL)

- 电脑 1440×900:首屏是弧形走廊,左边内墙大幅 Lemons on Gingham,右边外墙大幅 Daisies in Stripes,远处七幅沿弧线排开,标签清楚;控制台无报错
- 点右侧 Grapefruit Halves:0.95 秒滑到正前方,标签在画下,两边邻画露边,提示文字换成聚焦文案
- 再点:商品页淡入、画面飞到左栏,约 1 秒后右栏和集合区出现;选项、数量、折叠都正常;加入购物袋后抽屉滑出,0.75 秒后条目出现,徽标计数 1
- 列表:九张卡片裁切正确;集合区四张卡片(当前 + 后三幅)
- 手机 390×844(中文):两行「柑橘时节」标题、左下圆箭头、右下切换;点茶杯那幅后聚焦,「打开这幅版画」药丸自动出现在画中下部,点它打开商品页;列表两列;中英文都没有横向溢出,没有小于 11px 的文字
- 封面:入场动画播完后截取首屏
- 没有 compare.js 分数:不是从网址抽取的
