# Grillfolk · Poster-Bold Sausage Brand Storefront

来源:https://philsfinest.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check 用改了启动参数的副本跑在自带 Chromium 上;范围、分类、品牌名、素材策略按主流程给定的 brief 执行,没有向用户提问)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **餐饮**,标题 `Grillfolk · Poster-Bold Sausage Brand Storefront` / `Grillfolk · 海报式粗体香肠品牌官网`,标签 `Sky blue, peach & lime blocks, 180px chunky display type, Script subheads, Full-bleed hero photo, Logo marquees, Line-art stickers, Bilingual EN/ZH` / `天蓝桃粉浅绿色块, 180px 粗壮展示字, 手写体副标题, 满版首屏照片, 字标走马灯, 线条插画贴纸, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

天蓝 #9cc2ff → 桃粉 #ffe9de → 浅绿 #acff93 → 桃粉 → 黑 五段满版色块,区块之间无分隔线、无阴影、无渐变,描边一律 3px 纯黑:透明 75px 固定顶栏(两个链接 / 自绘香肠 + 火苗 SVG + Lobster 字标 / 两个链接 + EN / 中文 开关;手机端汉堡按钮 + 字标 + 开关)→ 一屏高满版照片 + 压在左下的 12.5vw(1440 下 180px)Bowlby One 两行标题 + 涂鸦 SVG → 「BOTH IS BETTER.」180px 标题 + 手持叉子香肠的线条插画 + 40px 大段文字 → 130px Lobster 副标题 + 5 件产品轮播(3 张可见,84px 圆形箭头)→ 两行口号 + 黑色 10px 圆角按钮 + 珊瑚色「烤架小知识」贴纸(压到下一段)→ 「Find Us In Store」+ 10 个虚构零售商文字字标走马灯(2 条轨道,50s)→ 「PILE IT ON」180px + 左三项特色 / 右方图 → 浅绿「Cook something loud tonight」+ 3 张 24px 顶圆角 3px 描边食谱卡(珊瑚 / 天蓝 / 橘色标签条)→ 「…or show us your plate!」评价滑块(30px 圆角方图 + 喇叭图标 + 36px 引言 + 等宽体人名)→ 8 个虚构媒体字标走马灯 → Instagram 三方图 + 旋转的 @grillfolk + 黄色贴纸(压到页脚)→ 黑色页脚(桃粉线条画天际线:云、星、楼房、香肠和辣椒小人;两列 30px 展示字链接、3 个社交图标、订阅表单、等宽体底栏)。滚动揭示:照片 opacity 0→1(0.5s cubic-bezier(.4,0,.2,1) 延迟 0.075s),贴纸 scale 0.1 + y40 → 1(0.5s ease);首屏只有照片加载淡入;无视差、无平滑滚动、无弹窗。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Hammer(自托管超粗宽体展示字,180px / 300) | **Bowlby One** 400(Google Fonts;字重 300 → 400 在 compare.js 的 ±100 容差内) |
| 字体 Plinc Cooper Nouveau(粗体连笔手写斜体) | **Lobster** 400 |
| 字体 Relative(几何 grotesk 正文) | **Work Sans** 400 / 600(映射表 GT America 行) |
| 字体 Relative Pitch(等宽) | **JetBrains Mono** 400 / 700 |
| 中文字体 | 展示字 **Noto Sans SC 900**(粗体展示 / 海报气质 → 映射表第三行,`html[lang="zh-CN"] .font-display { font-weight: 900; line-height: 1.3; letter-spacing: 0 }`),手写体位置 **LXGW WenKai 700**(餐饮 / 手写感 → 第四行,只替换 Lobster 的位置,jsdelivr 加载),正文 Noto Sans SC 400 / 700;`CSS.getPlatformFontsForNode` 实测中文标题用 Noto Sans SC、手写体位置用 LXGW WenKai |
| 大标题随视口缩放(原站 1440 → 180px、1920 → 240px、2560 → 320px) | 同样写成 `text-[12.5vw]`,手机端 60px;实测 1920 / 2560 下 240px / 320px |
| 首屏汉堡照片、产品包装图、人物照、食谱 / 评价 / Instagram 照片 | Lorem Picsum 的食物 / 静物照片(见下表),一律 1:1 或满版 object-cover |
| 卡通插画(热狗手、喇叭、页脚汉堡 + 胡萝卜小人和城市) | 自己画的内联 SVG 线条画(手持叉子香肠、涂鸦、天际线 + 香肠和辣椒小人);喇叭用 lucide `Megaphone` |
| 零售商 logo、媒体 logo 图片 | 虚构店名 / 刊物名的文字字标(展示字 / 手写体 / 等宽 / 粗无衬线交替) |
| 品牌 logo 图片 | 自绘 SVG(香肠 + 火苗)+ Lobster 字标「Grillfolk」 |
| Shopify 商品 / 购物车 / 评论组件 | 全部 `href="#"`;轮播自己写(状态 index + translateX) |
| 文案 | 全部重写:虚构品牌 Grillfolk(肉 + 蔬菜混合香肠),5 款产品、3 条评价、10 个零售商、8 家刊物、两条「烤架小知识」,中文另写;品牌名、店名、刊物名、评价人名、@grillfolk 保持英文 |

悬停:原站样式表只读到主按钮的 `:hover`(底色 → #9cc2ff、字 → 黑,300ms),导航链接和卡片没有;本模板主按钮同样,圆形箭头反色,页脚图标 70% 透明,导航链接 / 卡片 / 照片不加悬停。

手机端汉堡按钮:原站 390 下 extract.js 读到 `hasMenuButton: false`(它的按钮没有 menu / nav 之类的 aria-label),本模板按钮当时叫 `aria-label="Site links"`,同样不被识别(2026-12-25 改名为 `Menu`,现在认得出),compare.js 两边都记作「1 个链接」;按钮本身能打开 / 关闭全屏菜单(实测 display block → none)。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏 1.61:1(`https://picsum.photos/id/292/1440/894`) | Lorem Picsum id 292 | Webvilla on Unsplash — https://unsplash.com/photos/hv1MrBzGGNY(Unsplash License,下同) |
| 产品 1–5 方图(id 488 / 493 / 674 / 1080 / 835,900×900) | Lorem Picsum | Monstruo Estudio — https://unsplash.com/photos/lQy6mHZ7fYk;Jeffrey Deng — https://unsplash.com/photos/h6t2dbYgDuc;Maja Petric — https://unsplash.com/photos/vGQ49l9I4EE;veeterzy — https://unsplash.com/photos/OJJIaFZOeX4;Olenka Kotyk — https://unsplash.com/photos/eqsEZNCm4-c |
| 「PILE IT ON」方图(id 326,1200×1200) | Lorem Picsum | Dominik Martin — https://unsplash.com/photos/JYFmYif4n70 |
| 食谱卡 1–3(id 102 / 429 / 312,900×900) | Lorem Picsum | Ben Moore — https://unsplash.com/photos/pJILiyPdrXI;Glen Carrie — https://unsplash.com/photos/FjjUVn_KHLU;Sonja Langford — https://unsplash.com/photos/RQHzRELE2Ss |
| 评价 1–3(id 63 / 75 / 42,1000×1000) | Lorem Picsum | Justin Leibow — https://unsplash.com/photos/ZJsseAxEcqM;Jassy Onyae — https://unsplash.com/photos/1gBUXhf0PtA;Luke Chesser — https://unsplash.com/photos/KR2mdHJ5qMg |
| Instagram 1–3(id 1060 / 815 / 139,800×800) | Lorem Picsum | Karl Fredrickson — https://unsplash.com/photos/TYIzeCiZ_60;Mayur Gala — https://unsplash.com/photos/2PODhmrvLik;Steve Richey — https://unsplash.com/photos/M-1MRfncLk0 |
| logo、涂鸦、手持香肠、页脚天际线 | 内联 SVG(自绘) | — |
| 图标 | lucide(Menu、X、ArrowDown、ArrowLeft、ArrowRight、Megaphone、Facebook、Twitter、Instagram) | ISC |

16 张照片都在 600px 宽下逐张看过(两张一行的对照表):没有可读文字、店招或品牌标志(Picsum 里食物图不多,评价 / Instagram 位置用了咖啡、葡萄、手势等同色调静物)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接 + LXGW WenKai 链接,并指定了 Tailwind 变量(`--font-sans / display / script / mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(marquee、fade / pop、lang-group、line-art)
- [x] 每个素材位置都有完整地址("must be exactly this URL")或明确的占位说明(SVG 插画、文字字标)
- [x] 每个区块都有容器类名、布局类名、内容原文(5 件产品、10 个零售商、3 条评价、8 家刊物逐条列出)
- [x] 所有动画都有具体参数(走马灯 50s linear infinite,fade 0.5s + 0.075s 延迟,pop 0.5s ease,悬停 300ms,轮播 500ms;首屏入场明确写 none)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(88 / 88 项通过),结论:量化达标**。各轮:94(第一版:手机端「PILE IT ON」一段 834px 没超过 1.1 屏,没像原站那样拆成标题 / 列表 / 图片三块,后面的手机列数整体错位;页脚手机端 12 列)→ 100(手机端该段加内边距到 1034px、页脚手机端改 flex-col 让内层两列成为第一个网格)→ 100(标题改 12.5vw、食谱标签手机端 30px 之后,编译后最终)。色板(页面背景 #9cc2ff、背景色 #9cc2ff / #ffe9de / #acff93、文字色 #000000 / #ffe9de / #9cc2ff、强调色 #000000 / #9cc2ff)、h1 180px、h2 180px、h3 30px、body 40px、button 16px / 400(字重 300 → 400 在容差内)、容器 1376px、页面总高 7724 vs 7705、导航 75px fixed / 5 链接 / 无模糊、11 个区块的角色(hero、content、content、other、content、content、grid、grid、other、other、footer)、列数(1 / 1 / 5 / 1 / 2 / 2 / 3 / 3 / 2 / 3 / 12)、高度、卡片数(#6 3、#7 3)、动效、主按钮 54px / 10px / #000000 / 悬停有、最常用圆角 9999px、无阴影、无渐变、手机端导航 + 各区块列数(5 / 2 / 3 / 3 / 2 / 2 / 2)+ h1 60px 全部 PASS;没有 WARN
  - 未比较项:small 字号、secondary 按钮(原站都没读到)。显眼元素手量:首屏标题两边 180px / 行高 135px / 字距 −0.48px(本模板 12.5vw × 0.75);手写体副标题原站 130px / 72px,本模板 130px / 72px;产品名原站约 28px 展示字 + 24px 正文,本模板 28 / 24;贴纸原站 49px 圆角 + 3px 黑描边 + 28px 内边距,本模板相同;页脚链接 30px 展示字、底栏等宽体 14px 两边一致;圆形箭头 84px 两边一致
- 动效:原站滚动揭示 8 组(图片 opacity 0→1 ×6、区块 1 淡入 ×1、贴纸 scale 0.1 + y40 ×1)/ 预览 8 组;走马灯:两边都是 4 条轨道;吸顶:两边都没有 sticky(顶栏是 fixed);悬停:主按钮实测悬停后 `rgb(156,194,255) / rgb(0,0,0)`。interactions.json 里的 parallax-opposite 全是走马灯自身位移造成的误报(没有动效库、没有磁吸、没有 clip-path),本模板没有做视差
- 交互实测:产品「下一组」→ 轨道 translateX(−445px);评价「下一条」→ translateX(−100%);手机端汉堡 → 菜单 display block,关闭 → none;语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、首屏标题变「带上你的好胃口。」、`aria-pressed` 正确,切回 EN 还原;手机端中文 scrollWidth 390(无横向溢出),黑色按钮高 54 不折行
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Grillfolk / Grillfolk Foods / EN、三个评价人名、@grillfolk、十个零售商名、八个刊物名、两个贴纸编号、三个社交平台名);中文首屏、食谱区、页脚、手机首屏 / 食谱 / 页脚截图看过:无难看断行(手机端食谱标签改 30px 后「工作日平底锅」一行放下)
- 肉眼对照 1440×900 / 390×844:区块顺序、五段色块、首屏压底标题、产品轮播、贴纸压段、走马灯、食谱卡、评价滑块、Instagram 条、页脚天际线与原站一致;手机端顶栏一行放下汉堡 + 字标 + 开关
- 宽屏:原站 1920 / 2560 下 h1 240px / 320px、首屏 1080px、页面总高 8564 / 10334;本模板 240px / 320px、1080px、8269 / 9037(本模板副标题和正文不随视口缩放)
- 图片:16 张 Picsum 照片各在约 600px 宽看过,无可读文字和品牌标志
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(LXGW WenKai)、picsum.photos、fastly.picsum.photos;编译后已无 cdn.tailwindcss.com;整页滚动 + 逐个交互无控制台错误;无对方域名请求。字体实测加载:Bowlby One、Lobster、Work Sans 400 / 600、JetBrains Mono、Noto Sans SC、LXGW WenKai
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict --jsx react-jsx`(TypeScript 6.0.2),0 错误
- 封面:make-cover.mjs 按 1440×900 → 1200×750 webp 截首屏(顶栏 + 满版砧板照片 + 「BRING YOUR APPETITE.」+ 涂鸦),首屏没有人物,忠于设计
- 临时文件清理:没有用 cleanup-temp.py 的默认范围(会误删 scratchpad/scout 里的图),直接删除整个 site-capture/<域名> 目录(原站截图、区块截图、预览截图、探针 JSON)和 assets-pick 里的候选对照表(共约 12 MB);输出目录里没有任何原站截图

## 上传记录

- 日期:2026-11-05
- 线上 id:`f6936d9e4ab2`
- 详情页:https://design-vault-chi.vercel.app/t/f6936d9e4ab2
- 状态:published
- 上传方式:直接写库(用户同意,Chrome 扩展未连接):R2 写入 `index-mw3bc0dq.html` 和 `cover-mw3bc0dq.webp`,再写 Neon items 表
- 未发 Discord 通知
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 能查到该标题,status=published
