# Wrenmoor · Serif Headline Over Inset Photo Hero

来源:https://www.brinkerhoffpoetry.org/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Wrenmoor · Serif Headline Over Inset Photo Hero` / `Wrenmoor · 衬线标题压图首屏`,标签 `Dark aubergine, Serif headline, Inset photo, Text over image, Poetry film, Bilingual EN/ZH` / `深茄紫, 衬线大标题, 内嵌照片, 文字压图, 诗歌影像, 中英双语`,简介见 meta.json;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

深茄紫 #231b1d 满屏(100vh)。右侧一张内嵌海岸照片(1440 下 951×665,左缘在 28.75%,上留 160px、右和下留 75px,直角无描边);左侧 70px 衬线标题「Verse in motion」垂直居中、从 75px 起,末尾一个词压在照片左缘上(标题在照片上层);左下角 12px 全大写下划线链接「Watch our films ↓」,下划线和照片底边对齐。进场:照片 0.75s 淡入 + 3.5s 从 1.1 缩回 1,标题上浮 36px,链接延迟淡入。右上角米白描边小胶囊 EN / 中文。手机端:标题在上(30px)、链接、照片满内容宽 334×550。1920 以上边距变 100px、标题 90px、内容最宽 2100px 居中(照原站量的)。

区块对应:初筛序号 #0,采集后仍是 #0(桌面 roleGuess hero)。原站手机端 extract.js 没把整个首屏切成一块,手机 #0 只是照片框(334×550,底色 #685a47),compare 的手机端只比导航折叠和 h1 字号,不影响。原站 fixed 顶栏(Logo + 基金会名、搜索、汉堡)按要求没做。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 AdrianFine(展示衬线)/ AdrianText(正文衬线),自托管商业字体 | Newsreader 400(Google Fonts,opsz 自动,70px 时用 72 光学尺寸);中文 Noto Serif SC 400(衬线、编辑感,正文也是衬线) |
| 标题「Poems on film」约 415px 宽 | 「Verse in motion」约 490px 宽,压图约 75px → 约 150px;中文「写在胶片上的诗」约 490px,同样压过照片 |
| 原站照片(龙舌兰海岸) | Unsplash 直链:暮色里雾一样平静的海面和深色礁石(2026-11-13 换,原来的 Lorem Picsum 图在用户网络下打不开) |
| 标题入场(原站标题本身无可读的入场参数,下方块的文字揭示是 translateY 36px) | 标题整体上浮 36px 1.1s,不拆字(拆字会和双语替换冲突) |
| 原站链接字距 normal | 0.04em(任务要求字距加宽,只略加) |
| 原站文案 / 基金会名 | 全部重写:虚构品牌 Wrenmoor(只出现在 meta 和页面 title) |

## 素材来源

- 照片:`https://images.unsplash.com/photo-1696599282496-2504004b3638?w=1900&h=1330&q=80&auto=format&fit=crop`,Jean Vella on Unsplash — https://unsplash.com/photos/a-large-body-of-water-surrounded-by-rocks-pzWH8SsuSSs(Unsplash License)。放大看过:无人物、无可读文字、无标志(左上角远处有几栋很小的楼)。2026-11-13 换图后复查:1440 / 390 下照片加载、无横向溢出、无控制台错误,中英 alt 同步(App.tsx、preview.html、prompt.md、design-map 四处),封面重新生成
- 无视频、无 logo、无图标

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;不用图标,提示词写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans` / `--font-display`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(hero motion)
- [x] 每个素材位置都有完整地址(must be exactly this URL)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、缓动、延迟、位移、缩放)
- [x] 所有图标都写了(无图标,已写明)
- [x] logo:本块没有 logo(导航不在本块)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 --map):**100 / 100(17 / 17),结论:量化达标**
- 原站数据裁剪:按 verify.md「功能区模式」,但不是手改 JSON,而是在原站上「隐藏首屏以外的所有元素(含 fixed 顶栏)、body 底色设为首屏底色 #231b1d」后重跑 extract.js(桌面、手机各一次),得到 `sections` 只剩首屏、`nav: {present:false}`、type 只剩 h1(h2/h3/body/small/button 自然为 null)、色板 #231b1d / #685a47 / #f3efeb。只裁 sections 时 pageBackground 是整站 body 的 #ffffff(首屏以下的白色内容区),按任务说明「页面底色就是这个茄紫色」换成首屏底色
- 修改轮次:第 1 轮 94(区块角色 other:照片层是满尺寸绝对定位,extract 把它当成唯一子块拆进去了)→ 第 2 轮把照片层改成 top 160 / bottom 75 的整宽带,100;之后补了 1920+ 的尺寸,编译后仍 100
- 未比较项手量:链接 原站 12px / 400 / 行高 20 / 1px 下划线,位于 x75、底边 825(与照片底边齐);预览相同(x75,底边 825,12px)。h1 中心 原站 457 / 预览 450(1440×900)。照片 原站 414,160,951×665 / 预览 414,160,951×665。手机:原站 h1 y115 30px、链接 y173 10px、照片 28,249 334×550;预览同值
- 宽屏(两边都量):1680 原站照片 477,160 1128×815 / 预览 483,160 1122×815;1920 原站 h1 90px x100、照片 552,220 1269×760、链接 15px / 预览 h1 90px x100、照片 552,220 1268×760、链接 15px;2560 原站 h1 x330、照片 829,220 1401×1120 / 预览 h1 x330、照片 834,220 1396×1120。标题垂直中心 1920 原站约 555(估计)/ 预览 560
- 动效:原站首屏 animated 有;照片进场参数照下方区块 scroll-probe 读到的 scale(1.1)→1、0.75s / 3.5s。原站首屏以下有滚动揭示,本块没有,预览也没有
- 交互实测:语言切换开 / 关(html lang 变 zh-CN / en,标题文字还原);链接 hover 下划线变透明(rgba(0,0,0,0)),0.3s ease-out
- i18n-check:1440 / 390 × en / zh 全部通过(--allow "Wrenmoor");中文首屏桌面 / 手机截图无重叠、无难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 换图后;此前是 picsum.photos);编译后已无 cdn.tailwindcss.com;无原站域名
- 禁用词计数:0;域名命中:仅本文件来源行
- 封面:make-cover.mjs 首屏整屏 1200×750 webp,入场已播完
- 临时文件:本次的 site-capture 临时目录已删除(按任务要求不用 cleanup-temp.py)

## 上传记录

- 2026-11-13 用户验收补图后的版本,要求发布。Chrome 已登录后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published),id `436f4e2e2ba1`,https://design-vault-chi.vercel.app/t/436f4e2e2ba1 ;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、预览、封面都是 200,预览 15656 字节、封面 39720 字节,与本地一致,线上预览里的照片是 images.unsplash.com 地址;`GET /api/items` 里 status=published,中文标题、标签、简介都在;线上共 99 个条目
