# Offkey · Neon Editorial Illustrator Studio Site

来源:https://nogood.studio/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑,截图 / i18n-check / i18n-extract / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **作品集**,标题 `Offkey · Neon Editorial Illustrator Studio Site` / `Offkey · 荧光绿编辑网格插画工作室官网`,标签 `Neon green & black, Editorial line grid, Pixel display type, Masonry work grid, Marquee strips, Bilingual EN/ZH` / `荧光绿配黑, 编辑式线框网格, 像素展示字, 瀑布流作品墙, 走马灯, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

黑色公告走马灯 34px → 荧光绿静态顶栏 57px(倾斜贴纸式 OFFKEY 字标、5 个下划线链接、电台胶囊按钮带均衡器、EN / 中文、三行等宽状态面板、购物车;手机端折叠为菜单按钮)→ 首屏三栏(50% 黑白照片 + 旋转贴纸 / 48px 宣言 + 底部自述 + 系统日志表 / 20% 近况、最新商品、支持者列表)→ 黑底精选条(24px 像素小标题 + 32px 陈述 + 接受委托标签)→ 52px 项目名走马灯 → 三列瀑布流作品墙(4 张自绘抽象海报 + 2 张单色叠印照片,底部标题 / 客户 / 米白分类标签,滚动淡入 0.6s、上移 16px,逐列错开)→ 黑底画集售卖区(39.5% 文字栏:88px 荧光绿像素书名、版本 / 价格 / 运费行、预订按钮;右侧方图在自绘书堆和橙色叠印照片之间每 4 秒切换)→ 米白 Patreon 区(48px 标题 + 加入按钮 / 黑底线稿插画 / 最新帖子卡片与两条列表)→ 荧光绿电台头(88px 像素标题 + 在听人数 / 32px 介绍 + 正在播放 / 打赏列表)→ 16:9 夜景楼宇叠印大图 + 播放器窗口和四格控制条 → 56px 商店走马灯 → 商店(30% 吸顶文字 + 2×2 方形商品图,悬停放大 1.03)→ 荧光绿页脚(自绘贴纸拼贴 + 48px 像素大字 + 两列链接 + 法务行)。

手机 390:顶栏只留字标、语言切换、菜单按钮;首屏第三栏、Patreon 最新帖子栏、电台打赏栏隐藏;所有网格变单列;首屏 h1 28.8px,书名 72px,电台名 56px;电台大图改为 0.9 比例,控制条只留 Play。宽于 1728px 时页面停止变宽、两侧露出荧光绿底(同原站做法)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 正文 / 标题字体 Untitled Sans(Klim 商业字体) | Inter 400(映射表第 1 行,中性 grotesk) |
| 像素展示字 Offbit(商业字体) | Pixelify Sans 400(表里没有像素字,按「展示字」挑 Google Fonts 里最接近的像素字) |
| 等宽字 PP Supply Mono(商业字体) | JetBrains Mono 400 |
| 中文 | 版面是中性无衬线 + 海报式像素大字 → 气质表「粗体展示、潮流、海报」行:正文和 h1/h2 陈述用 Noto Sans SC 400;像素大标题(书名、电台名、页脚大字、走马灯)用窄长的 ZCOOL QingKe HuangYou;小号像素标签退回 Noto Sans SC。中文 h1/h2 行高 1.3,书名 / 电台名 `word-break: keep-all` 避免「电 / 台」断开 |
| 原站复古科技风人物插画(首屏人物、作品墙 9 张、Patreon 人像、电台场景、页脚贴纸墙) | 不复制:2026-11-14 用户嫌自绘几何插画难看,全部换成和业务对得上的 Unsplash 真实照片(画速写的手、复古耳机、老电视、录音棚话筒、焊电路板、广播塔、电烙铁、铅笔肖像、收音机墙、木活字),统一 `grayscale contrast-125 mix-blend-multiply` 叠在荧光绿 / 橙 / 沙色底上,成为品牌色双色调 |
| 画集实拍、商品图(书、版画、T 恤) | Unsplash 照片:老式书桌、丝网印刷、贴满速写的工作台、速写本、装框画、格子装饰画、黑 T 恤,同样双色调 |
| 比特币相关文案(sats 打赏、节点、BTC 支付) | 换成「请杯咖啡」打赏、打印队列 / 邮购订单状态,避免照搬原站主题 |
| 原站 logo | 自绘倾斜黑底 OFFKEY 字标 SVG |
| 文案、项目名、客户名 | 全部虚构重写(Offkey、Ines、Halcyon Audio、Grainline、Ferrous Radio、Openbench、Fairground Co.、Wirehouse 等),中文另写 |
| 原站首屏支持者列表的入场动画、电台大图的多帧轮播 | 首屏改为贴纸旋转 + 日志光标闪烁;电台大图单张 + 直播点闪烁(更接近「没采到不编」,只保留确有的循环动画类型) |
| interaction-probe 报的「鼠标视差」 | 只是走马灯本身在动(factor 恒为 -0.09,作用于 ul.marquee-content),不是视差,未做 |

## 素材来源

| 位置 | 地址 | 作者 / 许可 |
|---|---|---|
| 首屏照片(画速写的手) | `https://images.unsplash.com/photo-1635183783375-98e857771351?w=800&h=1100&q=80&auto=format&fit=crop` | Lesia and Serhii Artymovych — https://unsplash.com/photos/gx3CR7UabgM |
| 首屏 Shop › Latest(挂满装框速写的老式书桌) | `https://images.unsplash.com/photo-1693513190160-53065d2b982c?w=600&h=600&q=80&auto=format&fit=crop` | Marjan Sadeghi — https://unsplash.com/photos/97s1DGbdb_M |
| 作品 Low Battery(复古耳机) | `https://images.unsplash.com/photo-1484704849700-f032a568e944?w=920&h=1150&q=80&auto=format&fit=crop` | Lee Campbell — https://unsplash.com/photos/GI6L2pkiZgQ |
| 作品 Copper Mine(砖墙前的老电视) | `https://images.unsplash.com/photo-1509281373149-e957c6296406?w=920&h=1373&q=80&auto=format&fit=crop` | Ajeet Mestry — https://unsplash.com/photos/UBhpOIHnazM |
| 作品 Night Shift(录音棚话筒) | `https://images.unsplash.com/photo-1688039763740-9036cb5d566e?w=920&h=1095&q=80&auto=format&fit=crop` | Koen Sweers — https://unsplash.com/photos/O6B3_2ylHLo |
| 作品 Repair Shop(戴放大镜焊电路板) | `https://images.unsplash.com/photo-1676630444903-163fe485c5d1?w=920&h=1373&q=80&auto=format&fit=crop` | Bermix Studio — https://unsplash.com/photos/y9RGeKyVpM8 |
| 作品 Signal Fair 5(雾中广播塔) | `https://images.unsplash.com/photo-1764151825324-4be510cd1e0f?w=920&h=1373&q=80&auto=format&fit=crop` | Oskar Kadaksoo — https://unsplash.com/photos/0JBIm-D_N80 |
| 作品 Solder Sunday(电烙铁) | `https://images.unsplash.com/photo-1581090465980-58ea88b43443?w=920&h=1095&q=80&auto=format&fit=crop` | ThisisEngineering — https://unsplash.com/photos/RfYU06eTL0s |
| 画集轮播第一帧(丝网印刷) | `https://images.unsplash.com/photo-1456456496250-d5e7c0a9b44d?w=1200&h=1200&q=80&auto=format&fit=crop` | emarts emarts — https://unsplash.com/photos/ZCTh4f4mv18 |
| 画集轮播第二帧(动物速写墙下的工作台) | `https://images.unsplash.com/photo-1670830977838-d56c4af8e97e?w=1200&h=1200&q=80&auto=format&fit=crop` | Myznik Egor — https://unsplash.com/photos/FS-BO7SAXg4 |
| Patreon 大图(铅笔肖像) | `https://images.unsplash.com/photo-1593472807861-5bb884af28f6?w=900&h=1324&q=80&auto=format&fit=crop` | Andrés Gómez — https://unsplash.com/photos/RP7cgKNW2-g |
| Patreon 最新帖子(橙底卡带) | `https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=680&h=408&q=80&auto=format&fit=crop` | Daniel Schludi — https://unsplash.com/photos/mbGxz7pt0jM |
| Patreon 缩略图 1(笔记本) | `https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=96&h=96&q=80&auto=format&fit=crop` | Mike Tinnion — https://unsplash.com/photos/3ym6i13Y9LU |
| Patreon 缩略图 2(耳机) | `https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=96&h=96&q=80&auto=format&fit=crop` | Sebastian Banasiewcz — https://unsplash.com/photos/oXXc-s5nNy8 |
| 电台大图(收音机墙,焦点下移) | `https://images.unsplash.com/photo-1633294666093-ab54f43a947a?w=1600&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.8` | Andrea De Santis — https://unsplash.com/photos/i2BcaGXomv0 |
| 商品 The Offkey Book(速写本) | `https://images.unsplash.com/photo-1483546416237-76fd26bbcdd1?w=1000&h=1000&q=80&auto=format&fit=crop` | Jan Kahánek — https://unsplash.com/photos/g3O5ZtRk2E4 |
| 商品 Night Market Print(装框画) | `https://images.unsplash.com/photo-1452457005517-a0dd81caca2a?w=1000&h=1000&q=80&auto=format&fit=crop` | Crew — https://unsplash.com/photos/9u2GMRE8MdE |
| 商品 Gold Line Print(格子装饰画) | `https://images.unsplash.com/photo-1558882224-dda166733046?w=1000&h=1000&q=80&auto=format&fit=crop` | Vinicius "amnx" Amano — https://unsplash.com/photos/17NCG_wOkMY |
| 商品 Repair Club Tee(黑 T 恤) | `https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1000&h=1000&q=80&auto=format&fit=crop` | Luis Quintero — https://unsplash.com/photos/3qqiMT2LdR8 |
| 页脚横幅(木活字) | `https://images.unsplash.com/photo-1436918898788-ebce04d38e46?w=2840&h=946&q=80&auto=format&fit=crop` | Bruno Martins — https://unsplash.com/photos/OhJmwB4XWLE |
| 字标、贴纸徽章 | 内联 SVG(自绘) | — |
| 图标 | lucide(Menu、SkipBack、Play、SkipForward) | ISC |

照片均为 Unsplash License(下载跳转都是 302,不是 Unsplash+),全部做灰度 + 单色叠印。2026-11-14 换图时每张都按约 600px 宽逐张看过:弃用了印着品牌字样的 Pigma 针管笔、Komet 收音机、robotron 电脑、National Panasonic 卡带机、Zenith 收音机,以及正文能读出来的翻开的书;收音机墙裁切焦点下移,避开最上面一排印着品牌的卡带机。木活字是散落的单个字模,拼不成词。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans / --font-pixel / --font-display / --font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(走马灯、贴纸旋转、闪烁、均衡器、书图切换、语言按钮、减少动态)
- [x] 每个素材位置都有完整地址("must be exactly this URL"),照片地址写在各区块里,自绘图只剩第 19 段的字标和贴纸(A0、A1)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(走马灯 45 / 30 / 20s linear、作品格 motion whileInView 0.6s y16 逐格延迟 0–0.3s、旋转 24s、闪烁 1s steps(1)、均衡器 1.6s、书图 8s steps(1)、商品悬停 400ms scale 1.03;每个区块写明有无入场 / 滚动揭示 / 悬停)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码(A0)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 按 prompt.md 写;中文字典 114 条,prompt / App / preview 三处一致)

## 验收记录

- **2026-11-14 换素材(用户嫌首屏和其他素材难看)**:6 张挂掉的 Picsum 照片和 14 处自绘几何插画全部换成 20 张 Unsplash 真实照片,统一双色调;App.tsx 删掉 14 个不再用的插画组件,preview.html、prompt.md、README、design-map、meta 同步。`tsc --strict` 通过;1440 / 390 截图看过,全部图片加载成功,无脚本报错、无横向溢出;中文模式下新替代文字都有翻译。compare.js 没重跑(原站探针数据已删),下面的分数是换图前的
- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(70 / 70 项通过),结论:量化达标**,没有 WARN,没用 `--map` / `--pinned`(原站 sticky 只是几列文字吸顶,没有整屏钉住的幕)
  - 各轮:93(导航 relative、电台区被空叠印层截成区块、无渐变、手机 #12 列数)→ 99(改为背景色 + mix-blend 叠印、导航改 static)→ 100(播放器控制格改 grid、书区手机留白)→ 100(编译后)→ 100(加 1728px 宽屏上限后重新编译重打)
  - 对比项:色板(页面背景 #fbfaf3、背景 #d0fa66 / #1c1c1c / #e9e5db、文字 #1c1c1c / #fbfaf3 / #d0fa66、强调 #fbfaf3 / #1c1c1c)、字号阶梯(h1 48 / h2 32 / h3 24 / body 20.8 / small 12.8 / button 16,全部 400)、容器 none、页面总高 7432 vs 7398、导航 57px static 8 个链接无模糊、9 个区块的角色(hero、content、other、other、other、content、other、pricing、footer)/ 列数(3、2、3、1、3、3、4、2、3)/ 高度 / 动效、最常用圆角 2px、无阴影、有渐变、手机菜单按钮、手机 #1 #2 #9 两列、手机 h1 28.8px
- 未比较项:原站 primary / secondary 按钮读不到(它的按钮高度不到 28px)。手量:原站「PURCHASE」「JOIN ON PATREON」是 30px 高、2px 圆角、全宽像素字按钮,本模板「Reserve a copy」「Join on Patreon」同为 30px / 2px / 16px 像素字;最大标题(首屏 h1 48px / 400、页脚 48px 像素大字、书名 / 电台名 88px 像素字)两边一致
- 滚动揭示:原站 3 组(作品墙 2 组 opacity 0 / y16 / 0.6s ease + 书图轮播),预览作品墙同参数 + 书图 steps(1) 轮播
- 交互实测:语言开关 → `html[lang=zh-CN]`、`<title>` 变中文、`localStorage.lang=zh`、刷新后仍是中文、切回 EN 还原;手机菜单按钮打开 / 关闭面板(`aria-expanded` 同步);导航链接悬停 #1c1c1c → #677483;分类标签悬停米白 → 荧光绿;商品图悬停 scale(1.03)
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Offkey、Ines、Patreon、人名 / 网名、虚构客户名、社交平台名、邮箱)。中文首屏、Patreon / 电台密集区、页脚截图都看过:书名 / 电台名用 keep-all 后不再出现单字断行
- 字体实测:document.fonts 里 Inter、Pixelify Sans、JetBrains Mono、Noto Sans SC、ZCOOL QingKe HuangYou 均为 loaded
- 手机 390 并排:原站和预览首屏都是「整宽图 + 下方标题 + 自述」;预览中段(作品单列、书区)和页脚截图看过,无横向溢出,按钮文字不折行
- 宽屏:原站在 1728px 处封顶居中(1920 / 2560 时页面都是 7534px,首屏约 1171px);本模板同样 `max-w-[1728px]`,1920 / 2560 时首屏 1174px、页面 8631px(作品墙和书区按比例变高,差异记录在此)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:make-cover 截首屏 1440×900 → 1200×750 webp(顶栏 + 首屏三栏 + 黑白照片 + 贴纸)
- 临时文件清理:没有用 cleanup-temp.py(scratchpad 根目录还有别的进程在用),直接 `rm -rf` 了 scratchpad 下本站的 site-capture 目录(原站截图、区块截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图

## 上传记录

- 2026-11-14:首屏和全部素材换成 Unsplash 真实照片后,用户要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `78292d05eeb6`;上传前按品牌名查重,线上没有 Offkey
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览 69342 字节、封面 77764 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 112 个条目
- 说明:compare.js 没有在换素材后重跑(原站探针数据早已删除),台账分数是换之前的
