# Ardent Archive · Draggable Exhibition Gallery

来源:https://designedbywomen.org/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,与同批的 CTA 横幅模板共用虚构品牌 Ardent Archive)

对应原站初筛 #2(采集后序号仍是 #2:桌面 top 1621、高 872,2 列,16 图;手机端是 #6)。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 产品/作品网格,标题中英两版、简介中英两版、标签中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字体 DBW(自定义高对比衬线) | DM Serif Display 400(Google Fonts) |
| 正文字体 Lelo(自定义几何无衬线) | Figtree 400(Google Fonts) |
| 中文 | 标题 Noto Serif SC 600(画廊 / 编辑感衬线站 → 衬线中文标题;英文 400 的展示字较粗,中文用 600 才压得住),正文 Noto Sans SC 400 |
| Swiper 轮播 | 原生横向滚动 + scroll-snap + 鼠标拖拽(松手吸附到最近一屏)+ 箭头 |
| 原站作品图(设计藏品) | Unsplash 器物 / 建筑细节照片(见下表) |
| 原站文案 | 自写:虚构品牌 Ardent Archive 的「A Season of Quiet Objects」展 |

## 素材来源(Unsplash 直链,2026-11-13 全部重换)

| 位置 | 地址 | 作者 |
|---|---|---|
| 第 1 屏 #1 红色曲木椅 | `https://images.unsplash.com/photo-1626093037493-8af7163ac01b?w=900&h=1059&q=80&auto=format&fit=crop` | Lucrezia Carnelos — https://unsplash.com/photos/brown-wooden-chair-on-gray-floor-qfvlvIBrhOw |
| 第 1 屏 #2 手捏陶瓶 | `https://images.unsplash.com/photo-1631125915973-e0d155a14e4e?w=900&h=1123&q=80&auto=format&fit=crop` | Yana Hurska — https://unsplash.com/photos/3-white-ceramic-jars-on-white-table-rAVSjxz6mNo |
| 第 1 屏 #3 混凝土方块 | `https://images.unsplash.com/photo-1565626424178-c699f6601afd?w=900&h=1159&q=80&auto=format&fit=crop` | uve sanchez — https://unsplash.com/photos/grayscale-photography-of-concrete-blocks-9DRX_cW48RQ |
| 第 1 屏 #4 小台灯 | `https://images.unsplash.com/photo-1769255119650-f658d3dbc397?w=900&h=599&q=80&auto=format&fit=crop` | Bhautik Patel — https://unsplash.com/photos/a-modern-lamp-with-a-wooden-base-glows-softly-VdrwI_63-Po |
| 第 2 屏 #1 螺旋楼梯 | `https://images.unsplash.com/photo-1608590766866-ae8d39690bbf?w=900&h=971&q=80&auto=format&fit=crop` | Luke White — https://unsplash.com/photos/white-and-black-spiral-staircase-NOBZdtTTGrg |
| 第 2 屏 #2 环形花瓶 | `https://images.unsplash.com/photo-1643569556871-91ec60671ed7?w=900&h=1159&q=80&auto=format&fit=crop` | Jocelyn Morales — https://unsplash.com/photos/a-white-vase-sitting-on-top-of-a-table-giRMqme_f-Q |
| 第 2 屏 #3 竖纹玻璃杯 | `https://images.unsplash.com/photo-1610821165783-f58cafc76571?w=900&h=777&q=80&auto=format&fit=crop` | Julia Zolotova — https://unsplash.com/photos/clear-drinking-glass-on-brown-wooden-table-gKm4lAyB_T4 |
| 第 2 屏 #4 橙色圆罩灯 | `https://images.unsplash.com/photo-1621177555630-b861919c864f?w=900&h=1088&q=80&auto=format&fit=crop` | Emilio Garcia — https://unsplash.com/photos/orange-and-black-floor-lamp-_bzFLkJyY6o |

照片均为 Unsplash License,每张按槽位比例带 `w=900`、`h`、`fit=crop` 参数。2026-11-13 重换的原因:原来 8 张 Lorem Picsum 图在用户网络下打不开,作品墙是空的。新图都按页面上的实际裁切放到 600px 宽看过:无品牌标志、无可读文字。以下是首次选图(Picsum)时的记录:

每张都按页面上的实际裁切放到约 600px 宽看过:无品牌标志、无可读文字。原先选的衣架图(id 535)在 278:358 裁切下露出一排日历数字,已换成陶碗(id 488);打字机(id 486)有品牌字、红色高跟鞋(id 21)背景有字迹,初选时已排除。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(fill pill、隐藏滚动条)
- [x] 每个素材位置都有完整地址("must be exactly these URLs")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(揭示 1s cubic-bezier(0.19,1,0.22,1)、填充 0.6s、文字色 0.4s、拖拽 / 箭头规则)
- [x] 所有图标都写了 lucide 组件名和尺寸(MoveLeft / MoveRight,50 / 35,strokeWidth 1)
- [x] logo:本块没有 logo(原站该块也没有)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 0,域名 0)
- [x] 不看截图仅凭文字可还原(App.tsx、preview.html 都只按 prompt.md 写)

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):100 / 100,量化达标**(25 / 25 项 PASS:页面背景 #ffffff、背景 #231f20 / #ffffff、文字 #ffffff / #ff5000、h2 15px / 400、h3 90px / 400、body 16px / 400、button 13px / 400(原站 13.33px)、容器 1380px、页面总高、区块数 1、角色 content、列数 2、高度 872 / 864、动效、无阴影、无渐变、手机导航、手机列数 2)。各轮:92(h3 用了整页值 45px、最常用圆角 9999px)→ 100 → 编译后 100
- 原站数据裁剪(另存 desktop-grid.json / mobile-grid.json,只在临时目录):`sections` 桌面只留 #2、手机只留 #6;`nav` 改成 `{ present: false }`;背景色去掉 `#000000 @50%`(整页遮罩层,不在这块,截图里看不见);文字色只留本块的 #ffffff / #ff5000(#231f20 文字来自白底区块);强调色清空(原站橙色胶囊是伪元素,extract.js 读不到底色);`tokens.type` 的 h3 改为本块标题 90px / 400(整页值 45px 来自 About 块),body 改为本块说明 16px / 400(整页值 18px 来自 About 块),h1 / h4 / small 设 null(来自 Hero / 菜单);保留 button 13.33px(就是本块的箭头按钮);`buttons` 清空(本块的 Discover 是透明底无描边链接、箭头是透明按钮,extract.js 都不计入);圆角只留本块的 110px / 50%;阴影、渐变清空(来自别的块);容器宽度按只看这一块时的量法 = 1380px 的 `_container`;页面总高 = 872 + 上下 10vh 180
- 未比较项手量:原站 Discover 胶囊 154×69、24/42px 内边距、19px / 400、110px 圆角;预览 Explore 胶囊 148×69、同参数。标题两边都是 90px / 400 一行、居中;眉题 15px 大写 #ff5000
- 动效:原站本块滚动揭示 2 组(opacity 0 / y10),预览 2 组(标题组、画廊组);原站胶囊悬停 = 白色圆形填充从上方滑入、文字变 #231f20,预览实测悬停后文字 rgb(35,31,32)、填充 translateY 到位;原站揭示是 JS 驱动(transition 读成 0s),时长 1s 为估计值
- 交互实测:点 Next → 轨道 scrollLeft 0 → 1380,显示第 2 屏、Previous 亮起、Next 变 30% 透明;鼠标拖拽松手后吸附到最近一屏;语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,切回 EN 还原
- i18n-check(编译后):1440 / 390 中英全部通过;中文首屏和手机端看过,标题「器物静默的一季」一行、不折行,说明两行无难看断行
- 手机 390:和原站并排看——原站每屏一张大图、箭头在图下两侧;预览每屏四张图排成两列错落网格、箭头同样在下方两侧(两屏四图的结构在窄屏上的取舍,说明文字和原站一样在手机端隐藏)。按钮文字不折行
- 宽屏(只量不改):原站标题按 6.25vw 放大(1920 = 120px、2560 = 160px),图片固定 339×400;预览标题保持 90px,图片随宽度变大(1920 = 398×468、2560 = 558×656)。两边都无横向溢出。属已知差异
- 外部请求(1920 / 2560 实测):fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 换图后;此前是 picsum.photos);没有请求对方域名
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 `site-capture/<域名>/`,两块都打完分后整目录删除(按任务要求用 `rm -rf`,未跑 cleanup-temp.py)

## 素材更新(2026-11-13)

- 8 张 Lorem Picsum 图全部换成 Unsplash 直链(见上面的素材来源表),alt 和中文翻译在 App.tsx、preview.html、prompt.md 三处同步,design-map 更新,封面重新生成
- 验证:1440 / 390 下 8 张图全部加载、无横向溢出、无控制台错误;箭头切到第 2 屏正常;中文下 alt 无残留英文。compare.js 没重跑(只换了图片地址和 alt)

## 上传记录

- 2026-11-14:用户审核预览后要求发布。Chrome 里已登录的线上后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `7b2abfb062ca`;上传前查重,线上没有同名模板
- 验证(不登录):中英详情页、预览、封面都是 200,线上预览 24490 字节、封面 27110 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 6 个中文标签都在;线上共 116 个条目
