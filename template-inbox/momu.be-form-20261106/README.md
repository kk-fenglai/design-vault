# Hemline Hall · Striped Newsletter Strip

来源:https://momu.be/(仅记录出处;本模板按其邮件订阅条的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做表单/登录这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **表单/登录**,标题 `Hemline Hall · Striped Newsletter Strip` / `Hemline Hall · 红白斜纹订阅条`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 区块对应

- 初筛序号 #7 = 本次桌面整页采集的 #7(`aside`,页面 y≈3806,高 472),序号一致;手机端整页采集共 10 块,它也是 #7,在前 14 块内
- 为了只量这一块,桌面和手机都在原站页面上把这一块及其祖先以外的元素全部 `display:none`(固定导航、走马灯、Tickets / 搜索 / MENU 胶囊一并隐藏)后重跑 extract.js,得到 `desktop-form.json` / `mobile-form.json`,`nav` 为 `{ "present": false }`;裁剪后只剩这一块的颜色(#ffffff / #000000 / #ececec),不需要再删导航色
- 采集后确认的外观和初筛描述的差异:说明文字实际 25px(手机 23px),不是约 22px;输入框实际是**直角**白框(2px #ececec 边 + 内阴影,看起来偏灰),不是圆角;红色实测 #e32118;条纹实测红 100px + 白 75px(垂直条纹方向量),走向是左下→右上。模板按实测做
- 原站条纹是 `::before` 上的一条矩形加阴影复制出来的,上下两端是直角截断;本模板按要求用 `repeating-linear-gradient` 铺满,两端不截断(已知差异)

## 这一块是什么

白页面上一条整宽订阅条,上下 175px 内边距(手机 100px),底纹 45° 红白粗斜纹。

- 中间 660px 宽表单居中:一行 25px 黑色说明文字(左对齐;手机 23px 居中),下方 25px 间距后一行:直角白输入框(63px 高,flex-1)+ 20px + 白色胶囊「Sign up」按钮(63px 高,100px 圆角,8px 10px 37px 20% 黑投影,悬停投影变 43% 红,0.2s)
- 表单可用:空值 / 格式不对 → 说明行换成错误提示、输入框边框变黑;通过 → 说明行换成成功提示、按钮变「✓ Subscribed」、输入框只读;不发网络请求
- 手机:输入框 60px、按钮 62px 整宽上下堆叠,中间 15px
- 语言开关 `EN / 中文`:块右上角 `absolute`,白色胶囊 + 同款投影(跟随原站胶囊按钮),当前语言下划线,另一项 40% 透明;手机端同样在右上角
- 预览页:白底,块垂直居中,上下至少各 10vh

## 替代说明

| 原站 | 本模板 |
|---|---|
| Roobert(商业字体) | Manrope 400(Google Fonts) |
| 中文 | Noto Sans SC 400(中性无衬线、整站 400 字重,按表选) |
| 条纹:伪元素 + 阴影复制的矩形,两端直角截断 | 伪元素 + `repeating-linear-gradient(135deg, #e32118 0 100px, #fff 100px 175px)`,铺满 |
| 原站说明文字、占位符、隐藏标题 | 虚构时装博物馆 Hemline Hall 的占位文案;按钮「Sign up」是通用词 |
| 原站没有校验和成功态(提交到外部邮件服务) | 前端校验 + 已订阅状态 |

## 素材来源

无照片、视频;只有 lucide `Check` 图标(已订阅状态)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;这一块无动效,motion 未用到)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.stripe-field`、`.field-input`、`.pill-shadow`)
- [x] 每个素材位置都有明确说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 none,悬停投影 0.2s ease-out)
- [x] 所有图标都写了 lucide 组件名和尺寸(`Check` 22)
- [x] logo:这一块原站没有 logo,不适用
- [x] 全文没有形容词式描述、相对引用、二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(22 / 22 项 PASS:页面背景 / 背景色 / 文字色 / 强调色、h2 与 button 字号字重、容器 none、页面总高、区块数 1、角色 cta、列数 1、高度 472 vs 471、primary 按钮高度 63 / 圆角 100px / 白底 / 有悬停、最常用圆角 100px、阴影有、渐变无(条纹在伪元素上,两边都是)、手机导航 0)。第一轮即 100;之后为手机端占位符被截断改短、中文品牌名不断行两次小改,每次都重新编译后重跑,仍 100
- 未比较项手量:h1 / h3 / body / small 原站这一块没有(说明文字是 legend,未归入 body);说明行两边都是 25px / 33px、400、宽 660 内左对齐(手机 23px 居中);输入框原站 526×63,预览 524×63(1920 下);按钮原站 114×63,预览 116×63
- 中文:1440 / 390 中文首屏、错误态、成功态截图看过,无难看断行(品牌名用不换行空格,不会拆成两行);i18n-check 1440 / 390 × en / zh 全部通过(只有 sr-only 隐藏标题的「可能溢出」提示,是视觉隐藏元素,不影响)
- 手机 390:和原站并排看,顺序一致(说明 → 输入框 → 按钮),按钮文字不折行,无横向溢出,占位符完整显示
- 宽屏:原站 1920 / 2560 块高都是 472、表单 660 宽;预览两者都是 471、表单 660 宽,一致
- 交互:语言切换开 / 关都测过(`<html lang>`、`localStorage.lang` 同步);表单空值报错、输入后清错、成功提交三个状态实测,中英文都对
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,条纹块居中,上下是白色页面底(这一块矮于首屏)
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`c46f9b01c1e8`
- 详情页:https://design-vault-chi.vercel.app/t/c46f9b01c1e8
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
