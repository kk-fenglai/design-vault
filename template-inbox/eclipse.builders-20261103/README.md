# Perigee · Neon-Mint Layer 2 Network Landing Page

来源:https://eclipse.builders/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-04,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;前一个子代理做完第 1–4 步后中断,本次从 preview.html 核对起接上,未重新采集;i18n-check / make-cover 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **Web3**,标题 `Perigee · Neon-Mint Layer 2 Network Landing Page` / `Perigee · 荧光薄荷绿二层网络官网`,标签 `Dark, Neon mint accent, Condensed display type, Marquee bands, Bento grid, Pill buttons, CSS corona hero, Bilingual EN/ZH` / `深色, 荧光薄荷绿, 窄体大标题, 走马灯横幅, 拼贴网格, 胶囊按钮, CSS 日冕首屏, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

透明固定顶栏 65px(滚过 80px 变黑;左 4 链接、居中自绘 PERIGEE 斜体字标、右 4 个社交图标 + EN / 中文 + 白色胶囊「Start building」;手机端只留字标、语言开关、汉堡图标)→ 首屏 900px(纯 CSS:星点、1134px 黑盘 + 薄荷绿日冕光、两侧薄荷绿描黑边云团、底部薄荷绿地平线;182px Barlow Condensed「VELARA / on / MERIDIAN」,中间一行 120px 细衬线;等宽小字 + 白 / 薄荷绿两颗胶囊按钮;0.6s stagger 0.08 入场)→ 白色走马灯 84px(20s 循环)→ 16:9 全宽视频 + 173px 白圈播放按钮(虚线圈 10s 旋转,点击暂停 / 播放)→ 第二条走马灯 → 2×2 公链拼贴(薄荷绿文字格 / 白色 logo 格交错,每行至少 720px、随文字变高,左右两格同高,1px 黑缝)→ 口号条 460px(右侧裁出半个 740px 薄荷绿圆盘 + 白色放射线)→ 三列数据(细弧线括住的斜体衬线词 + 两组 48px 数字)→ 构建区(120px 标题 + 70px 高胶囊按钮,右侧不规则薄荷绿椭圆里放说明)→ 新闻(560px 斜体衬线 NEWS 自上而下渐隐 + 71 张 380×320、25px 圆角白卡横向滑动)→ 投资方(80px 标题 + 棋盘小标 + 3×3 弧线格,名字 9s 轮流对焦 / 模糊)→ CTA 640px(「JOIN THE / 薄荷绿 PERIGEE 字标 / COMMUNITY」)→ 薄荷绿页脚(两列链接、标语、图标、版权,底部整宽拉伸字标)。

手机 390:首屏 618px,日冕变成 350×290 椭圆光环围住标题,两侧云团换成 5 个一排的云(高 110 / 70 / 40 / 70 / 110),按钮整宽 50px 叠放;拼贴单列(文字、logo、文字、logo);口号条圆盘缩到 230px 仍露在右侧,左边跟着标题让开(2026-12-30 改:原来固定露出 134px,390 中文的标题被盖住半个字母;390 以下标题和圆盘一起随窗口缩小,1024 到 1072 宽的大圆盘也往右让);三列数据每列 486px;新闻改成竖排 3 张卡 + 居中的薄荷绿「See all」(照原站手机版)。

平板(2026-12-25 改):电脑排法从 1024 开始,768 到 1023 用手机的单列,投资方名单 2 列。手机和平板的菜单按钮能打开:面板从顶栏底边往下排,放原来就有的 4 个链接和「Start building」,点链接、再点按钮、Escape 都能关。三列数据在窄屏上按内容撑高。中文「消费应用」在窄栏里字号随窗口缩小,不碰两边的弧线。

拼贴的文字格(2026-12-30 改):原来写死 720px,1024 到 1280 中文多一行,按钮被挤出格子。现在格子随文字变高,旁边的 logo 格跟着一样高;1440 仍是 720px。1024 到 1151 宽的「News」大字随窗口缩小,给「See all」让位。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 展示字 Barlow Condensed 700 / 500 | 同名(Google Fonts) |
| 细衬线 GT Alpina Condensed 100(商业字体) | Instrument Serif 400(Google Fonts 最接近的窄高反差衬线,字号一致;CSS 写 font-weight 100,实际渲染 400) |
| 等宽 Atlas Typewriter(商业字体;原站字体文件加载失败,实际显示成 Arial) | IBM Plex Mono 400(保留原站想要的打字机气质) |
| 中文 | 粗体展示 / 海报气质 → 映射表第 3 行:标题汉字回退到 ZCOOL QingKe HuangYou(窄长字,配 Barlow Condensed;拉丁字母仍是 Barlow 700),正文 Noto Sans SC;细衬线词中文用 300 字重;中文 `.h-display` 行高 1.1、`tracking-*` 归零 |
| 首屏插画(月亮、云海、骑手,2D 分层插画) | 纯 CSS:径向渐变星点、box-shadow 日冕光环、描黑边的薄荷绿椭圆云团、地平线色条 |
| 点击播放的影片(插画动画) | Mixkit 夜景城市桥梁片段(720p,约 2.3MB)静音自动循环 + 装饰播放圈 |
| 第三方公链 logo、真实链名 | 虚构公链 Velara(三道斜杠)/ Meridian(六边形 + 经纬线),自绘 SVG;网络名 Perigee,公司 Perigee Labs |
| 原站字标 | 自绘 7 个字母的斜体描边 SVG 字标(顶栏、CTA 逐字母、页脚整宽拉伸) |
| 投资方 / 天使名单 | 虚构机构和人名 |
| 新闻卡片 | 原站 CMS 有 71 条;本模板 8 条手写 + 63 条循环生成(周报 / 社区电话会),数量一致 |
| 全屏「ACCEPT」条款弹窗、cookie 条 | 不做 |
| 文案 | 全部重写,中文另写,不逐词直译 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 视频区 | `https://assets.mixkit.co/videos/20055/20055-720.mp4`(封面帧 `20055-thumb-720-0.jpg`,600px 宽看过:夜景河面 + 拱桥 + 楼群,无品牌标志和可读文字) | Mixkit Free License |
| 首屏星空 / 日冕 / 云团、口号条圆盘、构建区椭圆、新闻大标题渐隐 | 内联 CSS(自绘) | — |
| 字标、公链 logo、放射线、弧线、棋盘小标、新闻卡圆点 | 内联 SVG(自绘) | — |
| 图标 | lucide(ChevronDown、Instagram、Youtube、MessageCircle、Twitter、Menu、ArrowUpRight、Play) | ISC |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-display` / `--font-serif` / `--font-mono`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(marquee、corona-hero 星点 / 光环 / 云团、play-ring、giant-news 渐隐、focus-cycle、blob、burst)
- [x] 每个素材位置都有明确的占位说明(视频给完整 Mixkit 地址,其余全部是逐个给出的 CSS / SVG)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 0.6s easeOut stagger 0.08、走马灯 20s、播放圈 10s、对焦循环 9s 逐个延迟 1s、悬停颜色 300ms / 透明度 200ms;每个区块都写明有无滚动揭示——全站没有)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,对方域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- **2026-11-04 已发布到线上 https://design-vault-chi.vercel.app/t/d4bf47453bc2**(Web3 分类)。发布前补看了视频开头 / 中间 / 结尾三帧(6 秒,夜景河面 + 拱桥 + 楼群,全程无品牌标志和可读文字);最终打分后文件没改过,沿用 100 / 100

- compare.js 最终得分(编译后的 preview.html,**按序号**):**100 / 100(88 / 88 项通过),结论:量化达标**,没有 WARN,没有「未比较」项,没用 `--map` / `--pinned`
  - 各轮:91(接手时的 preview,WARN:CTA 字标行列数、主次按钮圆角 9999px vs 100px、最常用圆角、手机端 4 处列数——logo 格被当成区块导致序号错位)→ 99(胶囊按钮改 100px 圆角、新闻卡圆点改 SVG、CTA 字母加宽到 96px、logo 格改成 svg 本身做格子、手机端首屏 5 朵云 + 日冕椭圆、手机端口号条显示圆盘、手机三列数据 486px、手机新闻竖排 3 张卡)→ 100(手机圆盘缩到 230px)→ 100(编译后)→ 100(修 `.ring` 与 Tailwind ring 工具类撞名、手机云团调矮、删掉中文下把展示字压成 400 的规则后,重新编译重打)
  - 对比项:色板(页面背景 #ffffff、背景色 #ffffff / #000000 / #a1fea0、文字色 #000000 / #ffffff、强调色 #ffffff / #a1fea0)、字号阶梯(h1 88 / 100、h2 120 / 700、h3 48 / 700、body 12 / 400、small 12 / 700、button 12 / 500)、容器 1400px、页面总高 8018 vs 8057、导航 65px fixed / 无模糊、12 个区块的角色 / 列数 / 高度 / 动效、新闻卡 71 张、主按钮 41px 白 / 次按钮 41px 薄荷绿 100px 圆角且都有悬停、最常用圆角 25px、阴影和渐变的有无、手机导航折叠(菜单按钮)、手机 3 处列数、手机 h1 44.8px,全部 PASS
- 显眼元素手量:首屏展示字 182px / 700 两边一致(compare 的 h1 读的是外层 88px 的 h1,两边同样是 88)
- 动效:原站没有滚动揭示,本模板也不加;入场、走马灯、播放圈旋转、投资方对焦循环、悬停换色都有。交互实测:语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、`<title>` 变中文、刷新后仍是中文、切回 EN 还原;滚过 80px 顶栏背景 rgba(0,0,0,0) → rgb(0,0,0);播放按钮点一下暂停、再点继续;首屏白按钮悬停 #ffffff → #a1fea0
- i18n-check:1440 / 390 × en / zh **全部通过**(放行 Perigee、Perigee Labs、Quill Labs、Velara、Meridian、VVM、PRG、MRD、TVL、TPS、投资方名字、Defi、社交平台名、EN、Rollup、Cookie、2D);1440 下「可能溢出」只是新闻横向滑轨里屏幕外的卡片(滑轨本身 overflow-x: auto,页面 scrollWidth = 视口宽,无横向滚动)。中文首屏、拼贴区、三列数据、CTA、页脚、手机首屏和中段截图看过,无重叠、无难看断行
- 字体实测:document.fonts 里 Barlow Condensed 500 / 700、Instrument Serif 400 正 / 斜、IBM Plex Mono 400、Noto Sans SC 300 / 400 / 700、ZCOOL QingKe HuangYou 400 都是 loaded
- 肉眼对照 1440×900 / 390×844:区块顺序、黑 / 白 / 薄荷绿的分配、标题层级、胶囊按钮、1px 黑缝、留白节奏与原站一致。剩余差异:原站日冕光是右侧一弯月牙,本模板光晕绕整圈、右上更亮;原站手机端走马灯没有裁切(页面被撑到 2248px 宽),本模板 `overflow-x: clip` 不横向溢出;手机页脚原站标语在左、链接在右,本模板链接两列在上、标语在下
- 宽屏 1920 / 2560:原站首屏 1040 / 1040px(1440 下 900),本模板三档都是 900px;展示字两边都是 182px 不随宽度变;新闻卡 380px;页面总高 8288 / 8648 vs 原站 9008 / 10076(原站部分区块随宽度放大)。未改,记为差异
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、assets.mixkit.co;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求;手机端无横向溢出
- 禁用词计数:0;对方域名 / 品牌名:输出目录里只在本文件出现
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict`,0 错误
- 封面:make-cover 按 1440×900 → 1200×750 webp 截首屏(顶栏 + 日冕 + 三行大标题 + 按钮 + 云团),首屏没有照片,忠于设计
- 临时文件清理:没有用 cleanup-temp.py(会误删 scratchpad/scout),直接 `rm -rf` 了 scratchpad 下的 本站的 `site-capture/<域名>/` 目录(原站截图、区块截图、探针 JSON,共约 4.5MB)和本次的预览截图 / 对照数据目录(约 3MB);输出目录里没有任何原站截图
