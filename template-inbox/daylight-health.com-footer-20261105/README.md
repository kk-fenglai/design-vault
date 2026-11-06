# Sunmere · Giant Serif Wordmark Footer

来源:https://www.daylight-health.com/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template 批量功能区模式(本块 + 用户评价共用虚构品牌 Sunmere;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Sunmere · Giant Serif Wordmark Footer` / `Sunmere · 巨型衬线字标页脚`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

浅黄 #fffab4 → 金黄 #f7c02b 竖向渐变底(40% → 89%)。上半部分 4 列网格(`2.5fr 1fr 1fr 1fr`,列距 64px):左列是订阅区(12px 粗体大写字距 1.6px 小标题、14.4px 说明、下划线邮箱输入框 + 1px 描边胶囊按钮、版权和两条法律链接),右侧有 1px 竖线;右三列是链接列(同样的小号大写列标题,14.4px 链接 70% 不透明,悬停变 100%)。一道 1px #2c2c2c 横线下面是占满整宽的 Newsreader 300 品牌字标「Sunmere」,字号按视口宽度算(桌面 96vw ÷ 3.6、手机 (100vw − 30px) ÷ 3.6),盒高 0.75em,基线压在页脚底边。容器 96% 宽、无最大宽度,所以宽屏上字标继续跟着变大(和原站一样)。手机端订阅区占两列、输入框和按钮上下堆叠,三组链接排成两列,字标仍是一行。预览页上下各留 10vh,上方浅黄、下方金黄,和页脚边缘接上;EN / 中文 开关在页脚右上角。

## 和初筛描述的差异

- 序号 #10 和采集结果一致
- 初筛写「最底一行版权和两条链接」:实测原站的版权和两条链接在**左列订阅表单下面**(字标上方),字标下面没有文字;本模板按实测放在左列
- 初筛写「字标顶部被渐变淡入」:实测字标本身是实心黑色,淡入感来自背景渐变从浅黄过渡到金黄(字标所在的下半部分最金);本模板照此做,不给字标加遮罩
- 原站字标是图片(带 y、g 下伸部被底边裁掉);本模板按要求用 Google 衬线字体排成实时文字,「Sunmere」没有下伸部,改为盒高 0.75em 让基线贴着底边

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字标图片(品牌名) | Newsreader 300 实时文字「Sunmere」,字距 −0.02em,按 vw 缩放保持一行 |
| Styrene B(商业无衬线) | DM Sans 400 / 700;中文 Noto Sans SC 400 / 700(英文正文无衬线;字标是品牌名不翻译,所以不加载中文衬线字) |
| 原站订阅说明、栏目名、链接、版权文案 | 自写的 Sunmere 文案:Newsletter / Our care / Reach us / Follow along 等 |
| 订阅按钮是 `<input type="submit">` | `<button type="submit">`,尺寸 131 × 44(手机 50 高、通栏),悬停填充 #1b1b1b、字变 #fffbf0(原站悬停态读不到,这是本模板的取舍) |
| 无语言开关 | 按规则加 EN / 中文 开关:米白 60% 胶囊底,选中项米白实底,11px 大写字距 2px;位于页脚右上角,手机端同样可见 |

## 素材来源

没有照片、视频或图标;字标是文字。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块没有动画和图标,实际都没用到)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-serif`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.sun-glow` 渐变、`.wordmark-box` / `.wordmark` 字标)
- [x] 每个素材位置都有完整地址或明确占位说明(无外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(无入场 / 滚动揭示,原站页脚也没有;悬停三处写明)
- [x] 所有图标都写了来源和尺寸(本块无图标,禁令写明不加社交图标)
- [x] logo:字标是文字,给出字体、字重、字距和尺寸公式
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(24 / 24 项 PASS:页面背景、背景色、文字色、body 14.4px / 400、small 12px / 700、button 12px / 400、容器 1382px、页面总高、区块数 1、角色 footer、列数 4、高度 713 / 587、动效、主按钮高 44 / 胶囊 / 透明底、最常用圆角 9999px、无阴影、渐变、手机端列数 2)
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-footer.json / mobile-footer.json):`sections` 只留 #10;`nav` 改成 `{ "present": false }`;色板改成页脚里实测的值(页面 #fffab4、分隔线 #2c2c2c、文字 #1b1b1b),强调色(来自别的块的米白按钮)去掉;`tokens.type` 的 h1 / h2 设 null,body 改为页脚说明文字 14.4px / 400(原站整页值来自别处的 `<p>`),button 改为订阅按钮 12px / 400;`buttons.primary` 改为实测的订阅按钮(44px、胶囊、透明底、1px #1b1b1b 描边;原站是 `<input>`,extract.js 本来读不到);悬停目标清空(原站订阅按钮悬停态读不到);圆角只留 9999px,阴影清空(页脚里没有);容器宽度原站页脚是 `max-width: 96%`(不是 1600px),按只看这一块时 extract.js 会读到的容器宽 1382px 计;页面总高改为 713 + 上下 10vh(180)= 893(手机 826 + 169)
- 手机端:原站整页 extract.js 只取前 14 个区块,页脚不在其中;另用同一脚本只保留页脚再跑一次,得到 1 块、grid 2 列,预览一致
- 未比较项手量:字标原站是图片,1440 宽 1382 × 409(加 32px 上边距);预览文字 1382 宽、字形高约 272、盒高 288(字母更矮是因为「Sunmere」没有升部 / 下伸部的 y、g、h、l);竖线、横线、列宽(541 / 216 / 216 / 216)两边一致
- 宽屏:1920 原站字标 x = 38、宽 1843,预览 38 / 1843;2560 原站 51 / 2458,预览 51 / 2458;390 预览字标 360 宽一行、无横向滚动
- 手机 390:和原站并排看,订阅区通栏、按钮 50 高文字不折行、链接两列、字标一行
- 交互:订阅按钮悬停实测透明 → #1b1b1b、字 #fffbf0;链接悬停 70% → 100%;语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行品牌名 Sunmere / Sunmere Care 和平台名 Instagram、LinkedIn);中文首屏和手机全页截图无难看断行;中文字体实测加载 Noto Sans SC 400 / 700
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,整块页脚完整在封面里,下方是 10vh 的金黄页面底
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下的本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`dd1485032756`
- 详情页:https://design-vault-chi.vercel.app/t/dd1485032756
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
