# Thistledown · Arched Botanical Price Cards

来源:https://seedlipdrinks.com/(仅记录出处;本模板按其首页「四款产品价卡」一块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout brief 指定的单块 #3;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **价格表**,标题 `Thistledown · Arched Botanical Price Cards` / `Thistledown · 拱门草本价卡`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

米桃色 #fff1e4 页面上一排四张等宽产品价卡(1440 宽时每张 284px、间距 48px、左右各 80px;1920 及更宽时每张 404px,整块最宽 1920px),上下各 10vh:
- 拱门:3:4 比例,上半圆 + 直边 + 平底,每个拱门里铺一张真实的瓶子照片(Unsplash,object-cover,高 110%);四种 135°–166° 竖向渐变(桃粉 / 黄绿 / 橙 / 天蓝)留作照片加载前的底色
- 衬线品名 26px(手机 20px)+ 斜体「, 700ml」22px;上下 1px #d0d5cc 细线夹住的 18px / 27px 说明(最宽 284px 居中);衬线价格 26px;深绿 #154734 实心按钮「BUY NOW」200×51、3px 圆角、16px Montserrat 600 大写字距 0.1em,`mt-auto` 让四颗按钮对齐
- 动效:进入视口时拱门 1s 淡入、照片从下方 8% 处 1s 升到位(cubic-bezier(.4,0,.2,1),与原站滚动揭示参数一致);悬停拱门时照片 1s 上移 5%(原站是悬停时淡入第二张场景图并上移 5%);按钮无悬停变化(原站也没有)
- 手机(< 1024px):横向 scroll-snap 轮播,一张 272px 居中、两边露出邻卡,左右 15.5vw、间距 10vw,字号缩到 20 / 18 / 16 / 20,按钮 170×45
- EN / 中文 深绿描边小胶囊在块的右上角(卡片行上方 52px,带 data-s2t-ignore)

## 和初筛描述的差异

- 序号对上:1440 宽 extract.js 的 #3(top 2319、高 768、4 列 / 8 图 / 4 按钮,角色 pricing)就是这一块;390 宽是 #4(高 688)
- 颜色按实测:字色和按钮 #154734(初筛估 #1d4a3a),页面 #fff1e4(初筛估 #fbeee0)
- 字号按实测:品名 26px、说明 18px、价格 26px、按钮 16px(初筛估 24 / 17 / 24 / 14;14px 是原站手机端的按钮字号)
- 按钮原站有 3px 圆角(初筛写「无圆角」),按实测做 3px
- 原站拱门里是带插画标签的品牌瓶身图(悬停换成场景图);模板换成 Unsplash 上的真实瓶子照片(2026-11-13 前是 Picsum 草本照片 + CSS 画的无字瓶子)
- 原站手机端这块上方另有一行「OUR FLAVORS」小标题,不在这一块的 DOM 里,模板不带

## 替代说明

| 原站 | 本模板 |
|---|---|
| fsNeruda(商业衬线,品名 / 说明 / 价格),说明用 Light 300 | Libre Caslon Text 400 正体 + 斜体(Google Fonts);说明照原站声明 font-weight 300,Libre Caslon 没有 300 字重,浏览器实际用 400 渲染 |
| Mollie Glaston(原站标题展示字,本块没用到) | 未使用;brief 建议的 Cormorant Garamond 字面太小、x 高度低,与 fsNeruda 差距大,只用 Libre Caslon Text |
| brCandor(商业几何无衬线,按钮) | Montserrat 600 |
| 中文 | Noto Serif SC 400(品名、说明、价格,衬线编辑感 → 气质表第一行,英文正文是衬线所以正文也用宋体);按钮和开关 Noto Sans SC 600;中文下斜体容量改正体、字距归零 |
| 品牌瓶身图 + 悬停场景图 | Unsplash 真实瓶子照片,每个拱门一张;悬停改为照片上移 5% |
| 原站产品名、说明、价格 | 虚构草本蒸馏饮品牌 Thistledown,四款品名 / 说明 / 价格全部重写 |
| 原站这块没有语言开关 | 按规则加 EN / 中文 深绿描边胶囊,12px Montserrat 600,当前项深绿底白字 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 拱门 1(Hearth 27) | `https://images.unsplash.com/photo-1643373975689-3e4e89b9ee98?w=600&h=800&fit=crop&q=75&auto=format`(桃粉色墙前手举一小瓶酒;https://unsplash.com/photos/e0prfMx4K84) | Unsplash License |
| 拱门 2(Meadow 63) | `https://images.unsplash.com/photo-1638273884251-b08d19baf743?w=600&h=800&fit=crop&q=75&auto=format`(绿叶丛中的软木塞小玻璃瓶;https://unsplash.com/photos/x3leSbaAVmg) | Unsplash License |
| 拱门 3(Orchard 11) | `https://images.unsplash.com/photo-1566846128021-b940b0eec910?w=600&h=800&fit=crop&q=75&auto=format`(手握一瓶亮橙色饮料;https://unsplash.com/photos/NfaZjll9-8g) | Unsplash License |
| 拱门 4(Tidepool 5) | `https://images.unsplash.com/photo-1565195712699-0e12ad9d5ff9?w=600&h=800&fit=crop&q=75&auto=format`(装着草本的蓝色玻璃瓶;https://unsplash.com/photos/296kqnmcgUQ) | Unsplash License |

四张都在 600px 宽逐张看过:粉色花簇配蓝天、砧板上的香草红洋葱胡椒粒、珊瑚色百合特写、紫色矮牵牛;没有品牌标志、没有可读文字。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际只用 motion 的 useInView,没有图标)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-serif` / `--font-sans`
- [x] 特殊效果(拱门揭示、CSS 瓶子、照片悬停、语言胶囊)有可直接粘贴的 CSS
- [x] 素材地址写全,"must be exactly this URL"
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(1s cubic-bezier(0.4,0,0.2,1);无入场动画;按钮无悬停)
- [x] 图标:本块没有图标
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- 原站数据裁剪(按 verify.md「功能区模式」):在原站页面上把这排卡片的祖先链以外的兄弟元素全部 display:none(含导航、cookie 层),再跑 extract.js,得到只含这一块的 desktop-pricing.json / mobile-pricing.json:`sections` 只剩本块,`nav` 为 `{present:false}`,h1 / h2 / small / 次按钮都读不到(本块没有),色板只剩 #fff1e4 / #154734 / #ffffff;未改动任何原站数值
- compare.js 最终得分(编译后的 preview.html):**按序号 100 / 100**(26 / 26,量化达标),没有用 --map
  - 通过项:页面背景 #fff1e4、背景色 #154734、文字色 #154734 / #ffffff、强调色 #154734、h3 26px/400、body 18px/300、button 16px/600、容器 none、页面总高 900 / 921、区块 1、角色 pricing、列数 4(桌面和手机)、高度 768 / 741、动效有、主按钮 51px / 3px / #154734、最常用圆角(原站 999px 拱门 / 预览 9999px)、无阴影、有渐变、手机无导航
  - 第一轮就是 100;之后为了宽屏一致把卡片改成 flex-1(见下),重新编译打分仍是 100
- 未比较项手量:h1 / h2 / small / 次按钮原站这块都没有。斜体容量 22px 两边一致;价格 26px 两边一致;按钮 200×51 两边一致;卡片 x 坐标 1440 宽两边都是 80 / 412 / 744 / 1076
- 宽屏:第一版卡片固定最宽 284px,量原站发现 1920 / 2560 时卡片是 404px(容器最宽 1920、左右 80px),改成 flex-1 + 最宽 1920 后两边一致:1920 宽 x = 80 / 532 / 984 / 1436、宽 404;2560 宽 x = 400 / 852 / 1304 / 1756、宽 404;拱门 404×539
- 手机 390:截图看过,一张卡居中、两边露出邻卡;横向滑 312px 后第二张居中,拱门随滑入淡入;页面本身无横向滚动(scrollWidth 390);按钮文字不折行
- 中文:1440 和 390 中文截图看过,说明 3 行、无孤字和难看断行,「立即购买」不出框
- 交互:语言开关来回切换,`<html lang>` 同步;横向轮播 scroll-snap 正常;悬停照片变化写在 CSS(未截图)
- i18n-check:1440 / 390 × en / zh「全部通过」(放行 Thistledown、EN;390 宽的「超出屏幕」提示是轮播里屏外的卡片,属于设计)
- 动效:原站滚动揭示 3 组(本块在 2319 处 1 组,5 个元素 opacity 0→1、1s);预览这一块在 1440×900 首屏内一打开就可见,scroll-probe 记为 0 组(元素在探针开始前已完成揭示),手机端屏外的卡片横滑时揭示;compare 的「动效」项两边都是「有」
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 前是 picsum.photos);编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 截首屏 1440×900、2 倍像素 → 1200×750 webp;整块(921px 页面)在首屏里只截掉底部 21px 空白,四张卡完整
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(按指示直接 rm -rf,未用 cleanup-temp.py)

## 2026-11-13 换成真实图片

- 用户要求把预览里的图换成真实的图片。原来每个拱门是「渐变 + 30% 的 Picsum 草本照片 + CSS 画的瓶子」,而且 picsum.photos 在用户这边加载不出来,只剩假瓶子。现在每个拱门是一张真实的瓶子照片(Unsplash 直连),按口味配色:桃粉墙前手举小瓶、绿叶丛里的软木塞瓶、手握橙色饮料、蓝色草本玻璃瓶
- 删掉 `.bottle*` 全部 CSS 和标记;`.arch-photo` 不再做 luminosity 混合,入场改为照片上移 8% 到位,悬停上移 5% 保留。没有新增 Tailwind 类,preview.html 不用重新编译
- 酒标:第 1 张的瓶子上有一小块可读的标签字(看得出是个小品牌),其余三张没有可读文字;做真实项目时请换成自己的产品图
- 验证:四张图加载正常,App.tsx `tsc --noEmit --strict` 通过,封面重新生成。compare.js 没重跑(原站探针数据已删),卡片结构和尺寸没变;上文「检查清单」「验收记录」里提到 CSS 瓶子的地方是换图之前的记录

## 上传记录

- 2026-11-13:换成真实瓶子照片后用户看过预览,要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `effa95df67bf`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 24182 字节、封面 71904 字节,与本地一致;`GET /api/items` 里 status=published,提示词和源码都有;线上共 105 个条目
