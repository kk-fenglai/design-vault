# Kestrel · Sidebar Nav

来源:https://acca.melbourne/(仅记录出处;本模板按其左侧侧栏导航的视觉语言重建,不含对方的代码、文案、字标或素材)
生成:2026-11-06,site-to-template 批量功能区模式(site-scout 指定只做 `nav`;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **导航栏**,标题 `Kestrel · Sidebar Nav` / `Kestrel · 侧栏导航`,简介和标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,确认预览、提示词、源码正常再发布

## 这一块是什么

一整列 250px 宽的侧栏(原站是 12rem,根字号 20.8px):自绘小写字标 `kira` → 7.8px → 四行半粗体机构全名 → 三组链接(4 / 4 / 6 条,组间空一行 20.8px)→ Newsletter → EN / 中文 开关 → 弹性留白 → 搜索框(放大镜 + 30% 黑占位文字)→ 开放时间两行。全部 20.8px / 1.2 行高,只有一种字号;颜色只有天蓝底 #56a9d2 和同色相深蓝字 #043c59。

- 悬停:链接、搜索按钮透明度 1 → 0.7(150ms),不变色、不加下划线
- 定位:原站侧栏 `position: fixed`(左侧整屏高);预览是「舞台」:整页天蓝底 + 四角细线角标(`data-s2t-ignore`),侧栏面板 `fixed` 在视口正中(水平 + 垂直居中,高 `min(900px, 100vh − 48px)`,1px 深蓝 22% 描边把它从舞台上分出来),下接 80vh 略深一级的填充区(`data-s2t-ignore`),滚动时面板保持固定
- 手机端(< 768px):照原站折叠成顶部固定的一条 48px 栏,左「Menu / Close」文字按钮、中间字标、右边 EN / 中文 + 放大镜,下沿 2px 深蓝线;菜单和搜索各是一个下拉(grid-rows 0fr → 1fr,300ms),互斥打开

## 替代说明

| 原站 | 本模板 |
|---|---|
| corporate-s(商业字体,自托管) | Albert Sans 400 / 600(Google Fonts);中文 Noto Sans SC 400 / 600(英文是中性无衬线,机构口吻平实) |
| 主题色随时间旋转色相(采集时是黄 / 橙 / 绿,背景和文字同步变,饱和度、明度不变) | 固定在天蓝相位:按采集到的底色 hsl(46,58%,58%)、文字 hsl(47,53%,18%) 换成色相 200 → #56a9d2 / #043c59;不做色相动画 |
| 原站字标、机构全名、15 条菜单、Subscribe、搜索占位、开放时间 | 虚构机构 Kestrel Institute for Recent Art:字标 `kira`(自绘粗笔画 SVG),菜单 Programme / Current Shows / …,Newsletter,"Search Kestrel","Open Wed–Sun / 11am–6pm" |
| 无语言开关 | 按规则加 EN / 中文:桌面放在菜单最后一组,手机放在顶栏右侧;当前语言满不透明 + 1.5px 下划线,另一个 45% |
| 手机顶栏右侧是「Search」文字 | 放不下语言开关,换成 18px 放大镜图标 |
| 宽屏 ≥1920 时原站根字号升到 24px、侧栏 288px | 预览固定 20.8px / 250px(见验收记录) |

## 素材来源

没有照片、视频;字标是自绘 SVG,舞台角标是 CSS 边框。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;motion 实际没用到,无入场 / 滚动动画)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(居中固定面板、占位色、语言按钮、角标、下拉)
- [x] 每个素材位置都有完整地址或明确占位说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(悬停 150ms、下拉 300ms;入场和滚动揭示写明「无」)
- [x] 所有图标都写了来源和尺寸(lucide Search 18px)
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(17 / 17 项 PASS:页面背景、文字色、body / button 字号字重、容器、页面总高、导航高度 900 vs 852 / 定位 fixed / 链接数 2 vs 1 / 无模糊、区块数 0、最常用圆角 2.6px、无阴影、无渐变、手机端菜单按钮)
- 原站数据按 verify.md「功能区模式」裁成导航(另存 desktop-nav.json / mobile-nav.json):`sections` 清空;`tokens.type` 的 h1–h4、small 设 null(都来自右侧内容区),保留 body / button 20.8px(侧栏链接和搜索按钮就是这个字号);`buttons` 清空(侧栏没有填色按钮,原站 primary 是内容区的胶囊按钮);色板只留侧栏实际用到的底色 + 文字色,并换到天蓝相位(原站主题色相随时间旋转,采集时不是天蓝,按 brief 固定为天蓝,数值见替代说明);阴影清空(原站阴影来自内容卡片);容器宽度设 null(来自内容区);页面总高改成舞台 + 填充区的 1620 / 1519
- 导航检测说明:extract.js 读到的原站 nav 是外层静态 `<header>`(高 4736,随页面长),真正看得见的侧栏是里面那层 `fixed` 的 div(250×900,整屏高);裁剪时按后者写 `height: 900, position: fixed`。原站手机端 extract 选中的是隐藏菜单里的 `<nav>`,实际顶栏是 `fixed` 的 48px 条且有「Menu」按钮,裁剪时按实测写 `hasMenuButton: true`
- 未比较项手量:原站没有 h1–h3 / small / 按钮进入侧栏,不适用。侧栏手量:两边链接都是 20.8px / 400 / 行高 24.96,机构全名 600,组间 20.8px,左内边距 15.6px,链接列 max 7rem;搜索框两边高 30px、左内边距 31.2px、占位 rgba(0,0,0,.3);手机顶栏两边都是 48px 高、mx 12px、2px 底线,菜单链接 18px / 1.5
- 交互实测:悬停链接透明度变 0.7;桌面点 中文 全部切换、再点 EN 还原;滚动 700px 后面板仍在 (595, 24) 不动;手机点 Menu 展开菜单、按钮变 Close,再点收起;放大镜展开搜索并收起菜单
- 宽屏:1920×1080 面板居中 (835, 90, 250×900),2560×1440 居中 (1155, 270, 250×900);原站在这两个宽度根字号升到 24px、侧栏 288×整屏高贴左。预览没跟随放大,差约 15%,作为已知差异
- i18n-check:1440 / 390 × en / zh 全部通过;看了中文桌面首屏和手机展开菜单截图,四行全名(Kestrel / 当代 / 艺术 / 研究院)和菜单没有断行问题
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,面板居中
- 改动后重跑:手机端上方两个角标被顶栏遮住一半,加了 `.is-top`(手机端 top 72px)后重新打分仍 100 / 100,i18n-check 全部通过,封面已重截
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/acca.melbourne/,交接前整目录删除
