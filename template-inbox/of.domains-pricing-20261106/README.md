# Quietmark Studio · Ledger-Style Tiered Price List

来源:https://of.domains/(仅记录出处;本模板按其价格表区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(site-scout brief 指定的单块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **价格表**,标题 `Quietmark Studio · Ledger-Style Tiered Price List` / `Quietmark Studio · 账本式分档价目表`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

米灰页面底 #f5f3ec,三档上下排列,档与档之间 8px 页面底色留白。每档是两栏(各 1fr、间距 8px)的 #ebeae3 面板:左栏只有一个 Montagu Slab 档位名(32px / 40px、字距 -1px),右栏是一组 IBM Plex Mono 18px / 20px 大写价目行。每行:上下各 1px 黑线的条带(左服务名、右「BOOK NOW」灰字;每栏第一行没有上线),下面两格(1fr 1fr、间距 16px):「FLAT FEE ……… GET A QUOTE」+ 一次性价格,和「RETAINER (FIRST YEAR)」+ 月费;两格之间 0.5px 黑竖线。行数 3 / 3 / 4。悬停:条带填黄 #f4bb40、左缩进 8px、BOOK NOW 变黑(0.3s);GET A QUOTE 悬停变黑。无入场、无滚动揭示、无圆角、无阴影、无图标、无图片。预览页底色同为 #f5f3ec,块水平居中、上下各留 10vh;EN / 中文 开关在块右上角外侧(灰字、当前语言黑字,样式同 BOOK NOW)。

## 和初筛描述的差异

- 序号对上:1440 宽 extract.js 的 #6 / #7 / #8 就是三档(Top / Mid / Low,规则都猜 `pricing`);390 宽整页采集里是 #9 / #10 / #11(在前 14 块内,不用单独重跑)
- 初筛写档位名「约 28px」:实测 32px / 40px、字距 -1px,按实测做
- 原站 Low 档有 5 行,brief 允许 3 / 3 / 4:做成 4 行。这样整块 1440 宽高 949px(< 1.1 倍视口),extract.js 把它算成一块;原站三块合计 1029px
- 行悬停:原站整条条带变黄 #f4bb40 并左缩进 8px、APPLY NOW 变黑,0.3s;CONTACT US 悬停变黑。已照做
- 手机端:原站左栏固定 192px 高叠在价目栏上方,但两格价格**仍左右并排**(窄格里标签折行);本模板按 brief 改成两格上下排列、竖线隐藏
- 场景替换:原站是「域名档位 × 买断 / 订阅」,本模板换成虚构工作室 Quietmark Studio 的服务套餐:档位 Flagship / Standard / Starter,行内动作 BOOK NOW,两格为 FLAT FEE(+ GET A QUOTE)和 RETAINER (FIRST YEAR) + 月费;服务名、价格全部虚构

## 替代说明

| 原站 | 本模板 |
|---|---|
| Montagu Slab(自托管) | Montagu Slab 400(Google Fonts,同一字族) |
| 自托管的窄等宽字体 | IBM Plex Mono 400(Google Fonts);字宽比原字体略宽,18px 下 292px 价格格仍放得下 |
| 中文 | 档位名 Noto Serif SC 400,价目行 Noto Sans SC 400(气质表第一行:衬线标题 + 非衬线正文);已确认字体实际加载 |
| 档位 / 域名 / 价格 / 按钮文案 | 虚构工作室服务套餐(见上) |
| 无语言开关 | 按规则加 EN / 中文 开关,放块右上角外侧,`absolute -top-8 right-0` |

## 素材来源

本块不需要图片 / 视频,无外部素材。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际没用到动画库和图标)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-serif` / `--font-mono`
- [x] 特殊视觉效果有可直接粘贴的 CSS(`price-split` 0.5px 竖线)
- [x] 素材:无,写明不用图片
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(无入场、无滚动揭示;行悬停 0.3s 黄底 + 8px 缩进)
- [x] 图标:无,写明禁止
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**95 / 100,未达标**(18 / 19 项通过)。唯一 WARN:`#0 角色` 原站 `pricing`、预览 `footer`。原因是 extract.js 的规则:页面最后一个区块且链接 ≥ 6 个就判为 footer(规则先于 pricing 判断);原站这三块后面还有订阅和页脚,所以落到「≥2 个价格 → pricing」。预览里这一块是页面唯一的块,有 20 个链接(服务名 + GET A QUOTE,和原站的域名 + CONTACT US 对应)。不靠删链接、改标签或 `--map` 凑分。轮次:首轮 70(原站裁剪数据里还留着别的块的黑按钮 / 强调色,价目行没有 `<p>` 读不到正文字号)→ 修正裁剪 + 价格行改 `<p>` 后 95 → 编译后 95 → 宽屏核对后重跑 95,连续三轮不涨,按规则停止修改。色板、字号、区块数量无 WARN
- 通过项:页面背景 #f5f3ec、背景色 #f5f3ec / #ebeae3、文字色 #000000 / #8d8c88、正文 18px / 400、按钮字号 18px / 400、容器 1240px、页面总高 1129 / 1209、区块数 1、列数 2、高度 949 / 1029、无阴影、无渐变、手机端导航(两边都没有)、手机列数 2 / 2
- 原站数据按 verify.md「功能区模式」裁剪(另存 desktop-pricing.json / mobile-pricing.json):`sections` 桌面 #6–#8、手机 #9–#11 合并成一块(高度相加:桌面 279 + 279 + 471 = 1029,手机 564 + 564 + 802 = 1930;计数相加;列数取 2;角色 pricing);`nav` 改成 `{ "present": false }`;色板只留本块实测 #f5f3ec / #ebeae3 + #000000 / #8d8c88(去掉订阅框的 #d7d6cf 底、黑按钮的白字 #ffffff);强调色 #000000 只来自别的块的黑按钮,去掉;`h1` 160px 来自首屏大标题,设 null;按钮:本块的 APPLY NOW 是透明 20px 文字按钮,extract.js 本来就不计入,原站 primary 黑按钮来自上一块,去掉;页面总高改为本块高度 + 上下 10vh
- 未比较项手量:档位名原站 p 32px / 40px / -1px / 400,预览 h3 32px / 40px / -1px / 400;条带高 26–27px、价格格 48px、行距 16px、面板内边距 8px / 4px 8px,两边一致;1440 宽每档高度 279 / 279,完全一致
- 宽屏(原站 / 预览,左边距 / 宽 / 首档高):1920 为 340 / 1240 / 279 两边相同;2560 为 660 / 1240 / 279 两边相同
- 手机 390:左栏 208px(含内边距)叠在价目栏上方,和原站一致;价格两格按 brief 上下排,按钮文字不折行
- 交互:条带悬停实测变黄 + 缩进 + BOOK NOW 变黑;语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Quietmark Studio);中文 1440 首屏和 390 全页截图看过,没有难看的断行,行高不变
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- 临时文件:scratchpad 里本次采集目录(site-capture 下本站子目录)已整体删除(未用 cleanup-temp.py,按 brief 直接 rm)

## 上传记录

**严格分 95,用户同意例外**(2026-11-06):用户看过预览后要求全部发布;剩余 WARN 见上方验收记录

- 日期:2026-11-06
- 线上 id:`b28f35f46c05`
- 详情页:https://design-vault-chi.vercel.app/t/b28f35f46c05
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
