# Pogo · Toy-Color Font Specimen Page

来源:https://plombtype.com/savate/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-07,site-to-template(云端会话,没有 Playwright MCP:探针用 site-scout 的 run-probe.mjs 直跑,截图 / i18n-check / 封面用 playwright-core + 自带 Chromium 的临时脚本)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或「粘贴代码」把 preview.html 内容贴进去)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **其他**,标题 `Pogo · Toy-Color Font Specimen Page` / `Pogo · 玩具色块单款字体样张页`,标签 `Type specimen, Color-block rotation, Giant display type, Live type tester, Glyph map, Geometric toy illustrations, Bilingual EN/ZH` / `字体样张, 色块轮换, 巨型字样, 试打字区, 字符总览, 几何玩具插画, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

透明吸顶导航 72px(菜单按钮、字体名 h1 16px/350、居中发条钥匙 logo + 斜体小写字标、EN / 中文、购物袋圆圈;导航字色随下方色块在柠檬黄 / 深海军蓝之间切换)→ 蓝底首屏(几何发条弹簧杆小人 + 204px 柠檬黄「POGO」)→ 12 栏字重列表(7 个正体左 + 7 个斜体右)→ 白底巨型数字「1957」(38vw 海军蓝)→ 黄底试打区「Captain Bubblegum」(绿色 800,工具条在下)→ 白底试打区(几何吊饰 + 红色报纸段落)→ 黄底「BOING!!!」+ 蓝色弹簧挤压动画 → 白底 14 行绿色字样(字重 300→900 正斜交替,右侧吸顶的几何「盒子里的小丑」)→ 蓝底四行字符大样(黄色标点)→ 两个 12 栏广告体试打区(各配一块 #f7f0f0 圆角面板里的几何玩具)→ 红底三色字样行 → 灰底「应用实例」海报走马灯 → 绿色「TYPE SPECIMEN • GLYPH MAP」走马灯 → 字符总览(可折叠分组 + 10.4px 圆角浅绿格子 + 带辅助线的大字预览卡)→ 字体信息与简介 → 蓝底大号「GET THE FONT!」贴纸 + 授权说明 → 页脚(三栏链接 + 21vw 小写字标)。右下角固定一枚歪 4° 的贴纸按钮。

手机 390:导航只留菜单、logo 图标、语言切换、购物袋;字重列表上下叠放;广告试打区变单栏(面板在文字下面);字符格子 6 列 56px 高;页脚链接两列。

## 与库里已有字体厂牌站(Halbfett)的区别

Halbfett 是米白底网格字样;本模板是**整屏纯色块轮换**(蓝 → 白 → 黄 → 白 → 黄 → 白 → 蓝 → 白 → 红)、**巨型字样**(204px 首屏词、38vw 数字、18.5vw 拟声词)、**玩具感**(几何发条小人、吊饰、弹簧杆、陀螺、盒中小丑、会弹的弹簧)和四个**可操作的试打区**。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字体 Savate(厂牌自有圆润人文无衬线,8 字重 + 斜体) | Rubik 300–900 + 真斜体(Google Fonts)。Fredoka / Baloo 2 更圆但没有斜体,原站斜体是一半版面,所以选 Rubik |
| 界面字体 Baudricourt(商业 grotesk) | Inter 可变字重(用 350,映射表第 1 行) |
| 中文 | 气质表「儿童、玩趣、圆润」行:展示字 ZCOOL KuaiLe,界面 / 正文 Noto Sans SC;中文下字距归零,试打段落行高 1.35 |
| 黑体字风格 logo | 木头小丑头像的圆形照片(28px)+ Rubik 斜体小写字标「tinplate type」(2026-11-14 用户要求 logo 用真实素材) |
| 3D 锡皮拳击小人、吊饰、拳击狗、靴子、拳套、首屏 / 右下角拳套 | 2026-11-14 用户要求换成真实素材:全部改成 Unsplash 照片(铁皮机器人、毛毡挂饰、彩虹弹簧圈、木头小丑、跳起来的男孩、木陀螺),放在圆角相框里,CTA 是圆形照片 |
| 5 个视频(BOUM 拳套出拳等) | 去掉;BOING 区换成彩虹弹簧圈照片,原来的 CSS 弹簧挤压动画随 SVG 一起删除 |
| 「Savate in use」实拍作品图 | 4 张 Unsplash 照片(印刷色卡、叠叠圈、摄影小册子、风筝),走马灯 40s |
| 拳击主题文案(Savate、1825、Professeur Tournesol、BOUM、Counterpunch……) | 全部重写为虚构字体 Pogo 的弹跳 / 游乐主题:1957、Captain Bubblegum、BOING!!!、Somersault / Skip / Leap / Double Dutch,报纸段落和复古广告体文案都是自写;人名、厂牌名虚构(Tinplate Type、Ines Calloway、Juno Abara、Tomas Rehn 等) |
| 字符表的完整分组(21 组) | 3 组展开(大写、小写、数字)+ 6 组折叠(扩展、分数、标点、货币、数学),点格子切换预览 |
| 页脚 Instagram 等品牌图标 | lucide 新版没有品牌图标:AtSign / Mail / Rss |
| interaction-probe 报的「鼠标视差」 | 只是走马灯本身在动(factor 恒定作用在 marquee 元素上),不是视差,未做 |

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| 首屏(黑底红色铁皮机器人) | `https://images.unsplash.com/photo-1681767097415-9210f6910a2d?w=900&h=1200&q=80&auto=format&fit=crop` | Townsend Walton — https://unsplash.com/photos/Yu6BO9Mc7oQ |
| 顶栏 logo 图标(木头小丑头像,圆形裁切) | `https://images.unsplash.com/photo-1622403718261-bd0e7dd01216?w=112&h=112&q=80&auto=format&fit=crop&crop=faces` | Sandy Millar — https://unsplash.com/photos/NNtdOuq1hqc |
| 挂饰横幅(毛毡小羊挂饰) | `https://images.unsplash.com/photo-1543346242-2b8e41fb91ca?w=2400&h=640&q=80&auto=format&fit=crop` | charlesdeluvio — https://unsplash.com/photos/2vfwTakDTIo |
| BOING 横幅(彩虹弹簧圈) | `https://images.unsplash.com/photo-1594352482403-21fa735068ce?w=2600&h=640&q=80&auto=format&fit=crop` | Adam Valstar — https://unsplash.com/photos/tvuFYFSyv2A |
| 字样行旁的吸顶图(木头小丑玩具) | `https://images.unsplash.com/photo-1585826728922-fe44c53a2f59?w=800&h=1120&q=80&auto=format&fit=crop` | Kevin Grieve — https://unsplash.com/photos/8yrqPnsFjag |
| 广告 1(跳起来的男孩) | `https://images.unsplash.com/photo-1611596534346-94839c5622ab?w=800&h=800&q=80&auto=format&fit=crop&crop=faces` | 9picturebyng — https://unsplash.com/photos/1co5SXHpgLI |
| 广告 2(彩色木陀螺) | `https://images.unsplash.com/photo-1518440067858-55678e303a04?w=800&h=800&q=80&auto=format&fit=crop` | Markus Spiske — https://unsplash.com/photos/hGb5WqRrWIg |
| GET THE FONT 圆图(蓝色铁皮机器人) | `https://images.unsplash.com/photo-1546776230-bb86256870ce?w=720&h=720&q=80&auto=format&fit=crop` | Emilipothèse — https://unsplash.com/photos/LEPhZkQbUrk |
| In use 1 · Spring Fête poster(色卡和放大镜) | `https://images.unsplash.com/photo-1510511336377-1a9caa095849?w=540&h=480&q=80&auto=format&fit=crop` | Markus Spiske — https://unsplash.com/photos/hqCEQTc5gZA |
| In use 2 · Jelly Bar menu(叠叠圈玩具) | `https://images.unsplash.com/photo-1618842676088-c4d48a6a7c9d?w=800&h=480&q=80&auto=format&fit=crop` | Tomáš Petz — https://unsplash.com/photos/O8eo2BC1SOI |
| In use 3 · Bounce Club zine(摄影小册子) | `https://images.unsplash.com/photo-1694022861804-840f61d1c452?w=560&h=480&q=80&auto=format&fit=crop` | Hans — https://unsplash.com/photos/j75EeK0k8UI |
| In use 4 · Kite Week signage(风筝) | `https://images.unsplash.com/photo-1641792113723-667c35b6766b?w=780&h=480&q=80&auto=format&fit=crop` | VD Photography — https://unsplash.com/photos/mBVc54fVYSM |
| Somersault 行内的锯齿和星形小图标 | 内联 SVG(自绘) | — |
| 图标 | lucide(Menu、X、ChevronDown、AlignLeft/Center/Right、ALargeSmall、ArrowUp、AtSign、Mail、Rss) | ISC |

照片均为 Unsplash License(下载跳转都是 302,不是 Unsplash+),装饰用途,`alt=""`。2026-11-14 换图时每张都按约 450–600px 看过:弃用了印着真实餐馆名的菜单牌和带手写字的卡片;其余没有品牌标志和可读文字。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans` / `--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(贴纸 + 高光、导航变色、试打工具条、字样行、字符格子、走马灯、照片相框、减少动态)
- [x] 每个素材位置都有完整的照片地址(Unsplash 直链)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(走马灯 40s linear、贴纸悬停 0.3s + 高光 0.6s、导航链接 0.2s、导航变色 0.3s;写明没有入场和滚动揭示)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 写明了照片地址和裁切方式
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 仅凭文字就能还原页面(App.tsx 和 preview.html 都由同一份内容生成,中文字典 118 条三处一致)

## 验收记录

- **2026-11-14 换素材(用户要求素材、logo、图片换成真实的)**:8 处自绘几何插画、4 张作品海报和 logo 图标全部换成 12 张 Unsplash 照片;首屏用黑底红机器人,让黄色 POGO 大字对比清楚;吸顶的小丑照片缩到 70% 宽靠右,不再挡住字样行;删掉随 SVG 失效的弹簧挤压 CSS。App.tsx、preview.html、prompt.md、README、design-map、meta 同步。`tsc --strict` 通过;1440 / 390 截图看过,16 张图全部加载,无脚本报错、无横向溢出。compare.js 没重跑(原站探针数据已删),下面的分数是换图前的
- compare.js 最终得分(**编译后**的 preview.html,**按序号**):**100 / 100(78 / 78 项通过),结论:量化达标**,无 WARN,没用 `--map` / `--pinned`(原站 sticky 只有 3 个,不是钉屏站)
  - 各轮:96(#13 走马灯被拆包后读不到动效、主按钮旋转后外框 67px、手机 #13 列数错位)→ 100(加大应用实例区内边距、贴纸实高 42px(旋转外框 55px,和原站量法一致)、手机字样行间距加大让区块对齐)→ 100(编译后)→ 100(首屏字号封顶改为 1440px 后重新编译重打)
  - 对比项:色板(页面 #6bbcff,背景 #ffffff / #6bbcff / rgba(25,184,70,.12),文字 #000000 / #ff1f3d / #fffb73,强调 #fffb73)、字号(h1 16/350、h2 204/700、h3 12/400、正文 18/350、按钮 16/400)、容器 1728px、页面总高 14321 vs 12631、导航 72px fixed 无模糊、14 个区块的角色 / 列数 / 高度 / 动效(含 #10 pricing、#2 #10 #11 十二栏)、主按钮高度 / 圆角 7.19px / 底色 / 悬停、最常用圆角 10.4px、阴影 / 渐变有、手机菜单按钮、手机 #2 十二栏
- 未比较项:small 字号、secondary 按钮(原站都没有)。手量:最大字样首屏 204px/700(原站 204/700)、巨型数字约 547px(原站「1825」约 560px)、主贴纸按钮 21.6px 粗体红字黄底、旋转 -4°(原站同)
- 滚动揭示:原站 0 组,预览 0 组;原站有 2 组走马灯 + 循环动画,预览有 2 组走马灯 + 弹簧循环
- 交互实测:语言切换 → `html[lang=zh-CN]`、标题变中文、`localStorage.lang=zh`、刷新后仍为中文、切回 EN 还原;菜单按钮打开抽屉(`aria-expanded=true`)、Esc 关闭;试打区改字重(300 斜体)、大写、右对齐、字号 60% 全部生效;点字符格子「g」→ 预览「g / U+0067」;折叠分组可展开;导航滚到白色块后变 #01283f;贴纸悬停 scale 1.06 + 旋转 -3.65° + 高光移到 80px;导航链接悬停 scale 1.02
- i18n-check:1440 / 390 × en / zh **全部通过**(放行厂牌名、字体名、人名、OTF/TTF/WOFF2/PDF/RSS、SIL Open Font License)。中文首屏、字样行、试打区、页脚截图看过:没有重叠和单字断行
- 字体实测:document.fonts 里 Rubik、Inter 已加载;切中文后 ZCOOL KuaiLe、Noto Sans SC 已加载
- 手机 390:首屏、中段(字样行、试打区)、页脚截图看过,无横向溢出;修掉了「Bubblegum」在手机端断成「Bubblegu / m」的问题(手机字号 12.5vw)
- 宽屏:原站 1920 / 2560 时首屏大字固定 204px、页面 16471 / 16381px;本模板首屏大字 1440px 起封顶 204px,页面 14403 / 16969px(巨型数字和字样行按 vw 放大),两边截图对过,首屏构图一致
- preview.html 外部请求只有 fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- App.tsx:用 react 19 / @types/react / motion / lucide-react 的真实类型跑 `tsc --noEmit --strict`,0 错误
- 封面:首屏 1440×900 @2x → 1200×750 webp(导航 + 几何小人 + POGO 大字 + 贴纸)
- 临时文件清理:按会话约定没用 cleanup-temp.py,直接 `rm -rf` scratchpad 下本站的 site-capture 目录(原站截图、探针 JSON、预览截图、生成脚本);输出目录里没有任何原站截图

## 上传记录

- 2026-11-14:素材、logo、图片换成 Unsplash 真实照片后,用户要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `7d8cd0b3aa41`;上传前按品牌名查重,线上没有 Pogo
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览 80913 字节、封面 34596 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 114 个条目
- 说明:compare.js 没有在换素材后重跑(原站探针数据早已删除),台账分数是换之前的
