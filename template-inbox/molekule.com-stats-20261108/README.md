# Stillair · Particle Size Accordion Panel

来源:https://molekule.com/(仅记录出处;本模板按其首页中段「颗粒尺寸」黑色面板的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout brief 指定的单块 #6;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **数据展示**,标题 `Stillair · Particle Size Accordion Panel` / `Stillair · 颗粒尺寸手风琴面板`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

白底页面上一块 1300px 宽、20px 圆角的纯黑面板(1440 宽时左右各留 70px,上下各 10vh),桌面 936px 高,左右两等分:
- 左半:薄荷绿 #a4f4c9 14px 粗体大写眉题,45px Newsreader 衬线标题(后半句斜体),22px 简介;从 240px 往下铺一张暗调微距照片(object-cover,顶部 96% 黑向下渐隐、其余压 30% 黑),左下一条 120×4 进度线 + 一个 32px 圆形暂停按钮(静态)
- 右半:7 行「名称 + 尺寸区间」手风琴(28px,名称展开时 700、区间 300),行间 1px rgba(152,155,151,.5) 细线,收起行 103px、透明度 0.55;展开行 312px、底色 45% 黑,显示 16px 说明、14px 大写标签「SIDE BY SIDE:」和两条 2px 比例线(薄荷短线 = 该颗粒,#dfe0df 长线 = 参照物,长度 = 384px × 比值,展开时 0.5s 从 0 长出)
- 手机(< 768px):单列,文字 → 300px 照片(底部也渐隐成黑)→ 7 行列表 → 进度线和暂停按钮;行标题 24px
- EN / 中文 浅灰描边胶囊开关在面板右上角

## 和初筛描述的差异

- 序号对上:1440 宽 extract.js 的 #6(top 4332、高 936、2 列、h3×7 / 按钮×8 / 图×7,角色猜 faq)就是这一块;390 宽是 #13(高 868)
- 初筛说照片「左半下方满铺」:原站其实是一张视频铺满整块面板、右半叠 20% 黑;按 brief 做成只铺左半下部(选的照片主体居中,铺满整块会落在两栏分界上)
- 初筛色值 #8fd6a8(眉题)/ #d8d8d4(字色):实测 #a4f4c9 / #d4d5d4(收起行)与 #f9fbf9(正文),按实测
- 初筛标题「约 44px」:实测 45px / 52px;手机 36px / 44px
- 原站手机端是另一种布局(标题在白底上、下面一张轮播卡片,一次只显示一项 + 圆点);按 brief 做成面板内上下堆叠
- 原站收起行底部露出半行说明文字(被裁切);模板收起行不露字

## 替代说明

| 原站 | 本模板 |
|---|---|
| Plantin(商业字体)45px | Newsreader 400 正体 + 斜体(Google Fonts) |
| Akkurat Pro / Akkurat Pro Light(商业字体) | Inter 300 / 400 / 700 |
| 中文 | 标题 Noto Serif SC 400,正文 Noto Sans SC(衬线编辑感,气质表第一行);中文下关掉斜体(宋体没有真斜体),后半句 inline-block 防止断行 |
| 背景视频(金色花粉微距)+ 进度条 + 暂停 | Lorem Picsum 静态照片(蒲公英绒球)+ 静态进度线和暂停按钮 |
| 原站文案、7 种污染物数据 | 虚构净化器品牌 Stillair,标题、说明、7 行条目和数值全部重写 |
| 原站这块没有语言开关 | 按规则加 EN / 中文 开关:12px、#d4d5d4 60% 描边胶囊,当前项浅灰底黑字 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 左半照片 | Lorem Picsum id 239 `https://picsum.photos/id/239/1100/1400`(Unsplash 原图 https://unsplash.com/photos/GyvMk5pPDXI) | Coley Christine / Unsplash License |

照片在 600px 宽看过:一只手举着蒲公英绒球,深色草地背景,无品牌标志、无文字。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际只用 lucide 的 Pause,动效全是 CSS 过渡)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-serif`
- [x] 特殊效果(手风琴展开、比例线、语言胶囊)有可直接粘贴的 CSS
- [x] 素材地址写全,"must be exactly this URL"
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(0.5s / 0.4s ease;无入场、无滚动揭示、无悬停,与原站一致)
- [x] 图标写了 lucide 组件名和尺寸(Pause 14)
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0;原稿 "cleaners" 命中 clean,已改成 solvents)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- 原站数据裁剪(按 verify.md「功能区模式」):在原站页面上把这块所在的 shopify-section 以外的兄弟元素全部 display:none,再跑 extract.js,得到只含这一块的 desktop-stats.json / mobile-stats.json:`sections` 只剩本块,`nav` 为 `{present:false}`,h1 / small / 主次按钮都读不到(本块没有),色板、字号、圆角、渐变都只来自本块;页面总高为本块 + 原站上下 24px 内边距(984)
- compare.js 最终得分(编译后的 preview.html):
  - **按序号 96 / 100**(26 / 27):唯一 WARN 是「手机 #0 列数 2 / 1」。原因:原站手机端这块 868px 高,extract.js 算成 1 块;模板按 brief 在面板里上下堆叠,手机面板约 1600px 高,超过 1.1 屏,被 extract.js 拆成 3 块(文字 + 照片 / 列表 / 控件),于是原站 #0 被拿去和模板的「文字 + 照片」小块比
  - **--mobile-map "0:1" 对齐后 100 / 100**(27 / 27,量化达标):手机端两边块数不同(1 / 3),属于真错位;原站 #0 对模板 #1(手风琴列表,两边都是 2 列比例线网格)。桌面没有用 map
  - 通过项:页面背景、背景色 3 个(#ffffff / #000000 / 20% 黑)、文字色 3 个(#f9fbf9 / #d4d5d4 / #ffffff)、h2 45px/400、h3 16px/400、body 22px/400、button 28px/400、容器 1300px、页面总高 984 / 1116、区块 1 块、角色 faq / faq(两边都因 aria-expanded 行被判为 faq,看图是数据展示)、列数 2、高度 936 / 936、动效有、最常用圆角 4px、无阴影、有渐变、手机导航都没有
- 未比较项手量:h1、small、主次按钮原站这块都没有。眉题两边 14px / 700 / 0.5px 字距;收起行 103 / 103px,展开行 312 / 312px;比例线 1440 宽「12 vs 70」短线 66px / 长线 384px(原站 10 vs 70 是 55 / 384)
- 宽屏:1920 和 2560 两边面板都是 1300×936、居中(左边距 305 / 310、625 / 630,差 5px 是原站页面有滚动条),第一行 312px,标题 45px
- 手机 390:截图看过,单列堆叠、照片上下都渐隐;英文行标题「Mold spores 3–12 microns」「VOCs < 0.002 microns」在 24px 下会把区间折到第二行(原站手机端也是名称和区间分两行),按钮文字不出框
- 中文:1440 和 390 中文截图看过;第一轮简介末尾孤字「们。」、手机标题「滤 / 掉。」断行,已改短简介、标题后半句 inline-block,改后无难看断行
- 交互:点第 4 行后 aria-expanded 只在第 4 行为 true,面板高度保持 936,比例线 82px / 384px;语言开关来回切换,`<html lang>` 同步 zh-CN / en
- i18n-check:1440 / 390 × en / zh「全部通过」(放行 Stillair、EN、VOC 和各 µm 数值)
- 字体生效:document.fonts 里 Inter 300/400/700、Newsreader 正体 / 斜体 400、Noto Sans SC 均为 loaded
- 动效:原站滚动揭示 0 组 / 预览 0 组;原站这块无悬停规则,预览也没有
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、picsum.photos(302 到 fastly.picsum.photos);编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 截首屏 1440×900、2 倍像素 → 1200×750 webp;面板 936px 高 + 上方 90px 留白超过首屏,最后一行(VOCs)被截掉
- 改了三轮(比例标签错位 → 每条线单独一个网格;照片压暗、手机底部渐隐;中文断行),分数按序号一直是 96,未为了分数改原站数据
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(未用 cleanup-temp.py,按指示直接 rm -rf)
