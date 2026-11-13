# Morrowfield · Flip-up Key Figure Cards

来源:https://trionn.com/(仅记录出处;本模板按其「Key facts」数据区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(只做这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

> **状态:未达标(严格分 92 / 100,按序号)**。两条 WARN 是原站采集时卡片处于「未翻起、透明」状态造成的测量假象,见「验收记录」;需要用户决定是否例外,再上传。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **数据展示**,标题 `Morrowfield · Flip-up Key Figure Cards` / `Morrowfield · 翻起式数据卡片`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

整块是 #d2d2d2 → #ffffff 的竖向渐变底(上灰下白),上 90px / 下 144px 内边距(手机 80px)。居中 85.5px Familjen Grotesk 400 标题(字距 -0.06em、行高 81px、#434343),下面 16.2px Inter 两行小副标。再下面一行三张 356×439、7.2px 圆角、无描边无阴影的卡片,间距 22px(合计 1112px 居中):

- 卡 1 #272727 底 + 整张人物照片 + 上下暗角渐变;左上 15.3px 大写标签,左下一个 40px 徽标位(5 个自绘几何 SVG 每 2.4s 交叉淡入淡出),再下一行说明 + 右下 50.4px 数字 `60` 和 27px 上标加号
- 卡 2 米灰 #e6e4e2 底,标签居中,正中一个 180px 白色圆盘写 `1.2K⁺`,底部居中一句说明
- 卡 3 炭灰 #2f3135 底,标签右对齐,中间一张 296:219 人像(3.6px 圆角),左下 60% 透明度两行说明 + 右下 `24⁺`

卡片下方 108px 处居中 15.3px 大写「Teams we partner with」,再下一行 5 个灰色字标,1px #d8d8d8 竖线分隔。语言开关(EN / 中文,30px 高胶囊按钮,沿用原站顶栏按钮的黑底 / 描边样式)在块的右上角。预览页上下各留 10vh,页面背景是同色的上灰下白(背景层和开关带 `data-s2t-ignore`)。

## 动效(全部按原站实测)

- **卡片随滚动翻起**:三张卡片 `transform-origin: top`,父层 `perspective: 1400px`,从 `rotateX(-92deg) + opacity 0` 到 `rotateX(0) + opacity 1`,进度随滚动推进、逐张错开(原站实测 scrollY 2700→3900 的 matrix3d 和 opacity,反推出卡片顶边在视口 87% / 78% / 65% 处开始、40% / 22% / 2% 处翻平;原站滚动有 Lenis 惯性,这里用 0.6s `cubic-bezier(.22,1,.36,1)` 过渡模拟)。页面滚不到那么远时,终点改为「滚到底时的位置」,保证最后都能翻平
- **数字滚轮计数**:原站每一位数字是一列 0–9 竖向滑动;本模板卡片翻起 60% 时每列滑到目标位,1.6s,逐位错开 0.08s
- **标题逐字淡入**:原站标题拆成单字,进入视口时逐字 opacity 0→1;本模板 0.5s、每字错开 0.04s(切换语言后按新文字重排)
- **徽标轮换**:原站卡 1 左下有 6 个奖项 logo 交叉淡入淡出;本模板换成 5 个自绘几何图形
- **手机端**:卡片改成横向滑动(scroll-snap,78vw 宽);合作方一行改成 24s 匀速走马灯(原站手机端同样在走马灯)
- 悬停:块内只有语言按钮有(底色 → #272727 80%,0.3s);原站卡片无悬停效果
- `prefers-reduced-motion`:卡片直接平放、数字直接终值、无走马灯和轮换

## 和初筛描述的差异

- 采集后这一块在 1440 宽整页 extract.js 里仍是 **#3**(角色 stats,top 3600,高 1079),对上了;手机 390 整页采集也是 **#3**(这里只切到卡片区那一层,高 1688,含原站手机端钉住横移的滚动距离)
- 初筛写底色 #f3f3f3→#e6e6e6,实测 CSS 是 `linear-gradient(0deg, #FFFFFF 0%, #D2D2D2 100%)`(上 #d2d2d2、下白),按实测做
- 初筛写卡片圆角约 14px、中卡 #ebe7e2、右卡 #2b2e33,实测分别是 7.2px、#e6e4e2、#2f3135,按实测做
- 初筛看到右卡是歪的,那是截图时卡片正在翻起(rotateX 约 -18°),静止状态是平的

## 替代说明

| 原站 | 本模板 |
|---|---|
| familjen(自托管的 Familjen Grotesk) | Instrument Serif 400 / 斜体(Google Fonts);2026-11-13 用户要求换英语字体,之前是 Familjen Grotesk |
| neueHaas(Neue Haas Grotesk,商业字体) | DM Sans 400 / 600 / 斜体 800(2026-11-13 前是 Inter) |
| 中文 | 站点气质属「中性无衬线 / 工作室」,中文标题和正文都用 Noto Sans SC 400,接在英文字体后面;中文下标题行高 1.3、字距归零 |
| 卡 1、卡 3 循环视频(狮子头拟人) | Unsplash 静态人物照片(换成普通人像,不沿用创意) |
| 卡 1 的奖项 logo 轮换 | 5 个自绘几何 SVG(圆环、三角、四角星、双竖条、半圆) |
| 5 个真实合作方 logo | 虚构字标 quorra / HALDEN / TESSEL ATELIER / nimbusrow / OAKVALE(纯文字 + 简单 SVG) |
| 原站标题、副标、标签、说明和数字 | 全部重写:At a glance;60+ / 1.2K+ / 24+ 等均为虚构 |
| 原站全站 Lenis 平滑滚动 | 不属于本块,不做 |
| 无语言开关 | 加 EN / 中文 开关(块右上角),样式跟随原站顶栏胶囊按钮 |
| 原站宽屏(≥1920)整套尺寸按视口等比放大(rem 随视口变) | 本模板固定像素,1920 / 2560 下卡片仍是 356×439 居中 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 卡 1 人物照 | https://images.unsplash.com/photo-1650055679692-204bc4a243d7?w=720&h=880&fit=crop&q=75&auto=format | Unsplash(https://unsplash.com/photos/mgsiMjGJduM),Unsplash License |
| 卡 3 人像 | https://images.unsplash.com/photo-1637325262485-5cf1abb98c05?w=600&h=450&fit=crop&q=75&auto=format | Unsplash(https://unsplash.com/photos/UWUlKFicthA) |
| 标题里的胶囊小图 | https://images.unsplash.com/photo-1695712551704-685891ef2c5c?w=240&h=128&fit=crop&q=75&auto=format | Unsplash(https://unsplash.com/photos/z46zJzbt6EM) |
| 卡 2 圆环照片 | https://images.unsplash.com/photo-1565371557106-c2abcc6fb36a?w=440&h=440&fit=crop&q=75&auto=format | Unsplash(https://unsplash.com/photos/Yzqq5YssljQ) |
| 卡 3 头像 ×3 | images.unsplash.com,id 见 App.tsx 的 `FACES` | Unsplash(https://unsplash.com/photos/O9PGFf7fDEI 、https://unsplash.com/photos/40KbYdCYuHw 、https://unsplash.com/photos/Qt0ogPnhGWY) |

两张都放到 600px 宽逐张看过:没有可读文字和品牌标志(候选 id 91 相机上有品牌字样,已弃用)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;lucide 实际未用,图标都是写在提示词里的 SVG)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-display` / `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(数字、滚轮列、翻起卡片、徽标淡入、走马灯)
- [x] 两个图片位置都写了完整地址("must be exactly")
- [x] 区块有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(翻起的起止比例公式、过渡、计数时长 / 错开、逐字淡入、轮换间隔、走马灯时长)
- [x] 图标:全部是提示词里给出的完整 SVG,没有 lucide 图标
- [x] logo:本块没有站点 logo;合作方字标和徽标都是完整 SVG / 文字
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- **compare.js 最终得分(编译后的 preview.html,按序号):92 / 100,未达标**(22 / 24 项 PASS;未用 `--map`)。分数轨迹:83(预览被切成 3 块)→ 92(三部分包进一个 div,和原站一样整块算一个区块)→ 92(编译后复测),连续不涨,按规则停止修改
- 剩余 WARN 逐条:
  1. **#0 列数 5 vs 3**:原站 extract.js 在页面顶部(scrollY 0)运行,这时这块在视口下方,三张卡片处于翻起前的 `opacity 0` 状态,被当成「未渲染」跳过,脚本只看到下面 5 个合作方 logo 那一行。同一脚本在这块滚进视口后再跑一次(只作核对、未改动计分用的原站数据):原站 = flex 3 列、3 张卡片、圆角 7.2px,与预览一致
  2. **#0 卡片数 0 vs 3**:同上原因;原站卡片在视口内时也是 3 张
  - 这两项是采集时的滚动状态造成的假象,不是结构差异;按规则不改原站数据、不用 `--map` 凑分,交由用户决定是否例外
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-stats.json / mobile-stats.json):`sections` 只留 #3;`nav` 改成 `{ "present": false }`;页面背景改为本块渐变顶色 #d2d2d2(原整页 body 底 #040508 是深色,不在这块周围);背景色改为本块实测 #272727 / #e6e4e2 / #2f3135 / #ffffff,文字色 #434343 / #d8d8d8 / #272727;强调色清空(原整页的 #ffffff、#c7dbf9 来自顶栏按钮);`tokens.type` 只留 h2(85.5px / 400)和 body(16.2px,本块副标),h1、h3、small、button 来自别的块设 null;`buttons`、`interactions.targets` 清空(本块没有按钮);圆角改为本块的 7.2px / 3.6px / 9999px;页面总高改为 1079 + 上下 10vh = 1259
- 未比较项手量:本块没有 h1 / h3 / 按钮。最显眼的元素手量:标题 原站 85.5px / 400 / 字距 -5.13px / 行高 81px,预览 85.5px / 400 / -0.06em(= -5.13px) / 81px;数字 原站 50.4px / 400 / -3.02px / 行高 45px,预览一致;标签 15.3px 大写 -0.02em,一致;卡片 1440 下 x = 164 / 542 / 920、356×439,两边一致
- 宽屏:1920 原站卡片 x 381 / 774 / 1168、371×458、标题 89px;预览 x 404 / 782 / 1160、356×439、85.5px。2560 原站 x 508 / 1033 / 1558、495×610、标题 119px;预览 x 724 / 1102 / 1480、356×439、85.5px。原站按视口等比放大,本模板固定像素(见替代说明),两边截图都看过,布局一致只是尺寸不同
- 手机 390:和原站并排看,标题 30.5px、副标两行、卡片横向滑动、合作方走马灯,按钮文字不折行;语言开关在块右上角可见
- 交互:滚到底后三张卡平放(rotateX 0、opacity 1),数字列实测滑到 60 / 1.2K / 24;开关中英来回切换正常,`<html lang>` 同步,标题逐字重排;语言按钮悬停变色
- 动效对照:原站整页 reveals 20 组(本块所在高度 1 组:标题 + 字母 11 个元素),预览 1 组(卡片翻起);原站本块无 sticky、无指针视差(interaction-probe 的视差都在首屏和 12304px 处),预览也没有
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Morrowfield、quorra、HALDEN、TESSEL、ATELIER、nimbusrow、OAKVALE);「可能溢出」提示只来自标题的 `sr-only` 文字层(裁剪用,看不见),截图确认无溢出。中文截图:说明文字经过调整,无单字成行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com(2026-11-13 前是 picsum.photos);编译后无 cdn.tailwindcss.com,无原站域名
- App.tsx:tsc 只报找不到 react / motion 类型(仓库未装依赖)及由此带来的隐式 any,无语法错误
- 封面:make-cover.mjs 截首屏时卡片还在翻起中途,所以自己用 Playwright 在 1600×1000(16:10,`prefers-reduced-motion` 让卡片平放、数字终值)滚到 120px 截图,2 倍像素缩成 1200×750 webp;标题、三张卡、合作方一行和语言开关都在画面里
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 2026-11-13 换英语字体、加图片元素

- 用户要求换英语字体并增加一些图片元素
- 字体:标题和三个数字从 Familjen Grotesk 换成衬线展示字 Instrument Serif(标题最后一个词用斜体,桌面 104px / 手机 40px,字距 -0.035em;数字 52px / 46px);正文、标签、按钮从 Inter 换成 DM Sans;中文标题配 Noto Serif SC。合作方字标里 quorra 改成衬线斜体,HALDEN、OAKVALE 改用 DM Sans(Instrument Serif 没有粗体)
- 图片:原来两张 Picsum 照片在用户这边加载不出来,换成 Unsplash;另外新增三处:标题里「At a」和「glance」之间的胶囊小图(中文放在标题中间)、卡 2 白色圆盘外面的一圈建筑照片、卡 3 左上角的三个黑白头像。全页共 7 张图,都没有可读文字或品牌标志
- 做法:新样式都写成 `.kf-*` 自定义 CSS(App.tsx 顶部、prompt.md 第 1 节),没有新增 Tailwind 类,preview.html 没有重新编译,只把预编译 CSS 里 `.font-display` / `.font-sans` 的字体名改了
- 验证:1440 和 390 两个宽度、中英文都截图看过,7 张图和 5 个字体文件都加载成功,无脚本报错、无横向溢出;App.tsx `tsc --noEmit --strict` 通过;封面重新生成
- 没做:compare.js 没重跑(原站探针数据已删)。这次改了标题字号和字体,上文「验收记录」里的分数和各项对比是改之前的结果,这个模板本来就是「未达标」(92 分)

## 上传记录

- 2026-11-13:用户看过预览后同意按例外发布(台账里 compare 分 92,未达标)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `f1ed5d51901c`;上传前按品牌名查重,没有重复。线上地址 https://design-vault-chi.vercel.app/t/f1ed5d51901c
