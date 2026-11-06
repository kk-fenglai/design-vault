# Mondo · Graffiti Wordmark Footer

来源:https://giganticcandy.com/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做页脚 #5;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Mondo · Graffiti Wordmark Footer` / `Mondo · 涂鸦字标页脚`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#ff634b 珊瑚红满版页脚,坐在白色页面上(预览上方留 10vh,页脚贴底)。

- 左列(266px):18px 500 大写栏目标题「Shop Sweet Supreme」→ 5 个 14px 大写产品链接(27px 行距)→ 两个 18px 独立链接(Questions / Find a Shop)→ 底部三个 30px 社交图标(自绘 SVG:Instagram 轮廓、TikTok、YouTube)
- 右侧:白色巨型字标。上行「MONDO」用 Permanent Marker,−6° 上扬,5 滴 CSS 滴落(`.drip` + `::after` 圆珠,em 单位跟随字号),右端出血被裁;下行 Inter 500「Sweet Supreme」压在上行底部,并越过黑栏上沿。尺寸单位 `min(1vw, 15.8px)`,1580px 以上封顶(和原站一样,宽屏时字标宽 1215px)
- 底部 #231f20 黑色细栏(上下 17px):「© 2026 Mondo」+ 三个链接,白字 16px 大写,1px 白色左边线分隔
- 手机端:左右两半各 50%;左列标题折两行、链接 14px、社交 24px;右半字标逆时针转 90° 竖排,按 vw 缩放;黑栏文字 12px 折成两行
- 语言开关 `EN / 中文`:块右上角 `absolute`,2px 黑描边方角,选中项黑底白字(跟随原站的方角黑底按钮);手机端同样在右上角

## 替代说明

| 原站 | 本模板 |
|---|---|
| neue-haas-grotesk-display(Adobe Fonts 商业字体) | Inter 400 / 500 / 700(Google Fonts);中文 Noto Sans SC(页脚是普通大写无衬线文字,按表选「中性无衬线」;品牌字标保持英文) |
| 涂鸦 + 滴落的品牌字标图片 | Permanent Marker 文字排虚构品牌「MONDO」+ 5 个 CSS 画的滴落 + Inter 500 副标「Sweet Supreme」 |
| 原站社交图标(Instagram / TikTok / LinkedIn) | 自绘 SVG:Instagram / TikTok / YouTube |
| 原站产品名、FAQ、门店、版权与条款文案 | 全部换成虚构糖果品牌 Mondo 的占位文案 |
| 页面顶部促销栏、导航、其他区块 | 不属于页脚,未重建 |

## 素材来源

无照片、视频;字标是文字 + CSS,社交图标为内联自绘 SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际都没用到——原站页脚无动效,图标自绘)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(字标锁定组合、滴落、手机端竖排、语言按钮)
- [x] 每个素材位置都有明确说明(无外部图片视频,三个社交 SVG 给出完整路径)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 none;悬停下划线 offset 3px 0.3s、图标 scale 1.07 0.3s)
- [x] 所有图标都写了来源和尺寸
- [x] logo(字标 + 滴落)是完整代码
- [x] 全文没有形容词式描述、相对引用、二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都按 prompt.md 写(App.tsx 用 tsc --strict 检查通过)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(20 / 20 项 PASS:页面背景 #ffffff、背景色 #ff634b / #231f20、文字色 #231f20 / #ffffff、h2 18px/500、small 12px/400、容器 1540px、页面总高 900、区块数 1、角色 footer、列数 1、高度 561 vs 559、动效有、无阴影、无渐变、手机端导航 0 链接、手机端列数 2)
- 原站数据裁剪(verify.md「功能区模式」):整页采集桌面 6 块、页脚 #5(和初筛序号一致);手机端 5 块、页脚 #4,在前 14 块内。为排除促销栏、导航和其他块的颜色字号,在同一页面上把页脚以外的元素全部 `display:none` 后重跑 extract.js,得到只含页脚的数据:`sections` 只剩页脚,`nav` 为 `{ "present": false }`,`buttons` 为空(页脚无 primary / secondary 按钮)
- 未比较项手量:h1 / h3 / body / button / 主次按钮原站页脚里都不存在。字标:1440 下原站图片 1108×419(77vw),预览字标盒 1109×418;1920 / 2560 原站 1215×459、预览 1217×458(都封顶)
- 悬停:原站样式表读到页脚链接悬停加下划线(offset 0.3rem)、社交图标 scale(1.07) 0.3s;预览实测链接 underline、图标 matrix(1.07…)
- 中文:1440 / 390 中文截图看过,标题「选购 Sweet Supreme 系列」手机端折两行,链接和黑栏无难看断行;i18n-check 1440 / 390 × en / zh 全部通过
- 手机 390:和原站并排看,左列链接 + 右侧竖排字标、黑栏折两行,结构一致;按钮文字不折行;无横向溢出
- 宽屏:页脚高度 1920 原站 601 / 预览 599;2560 原站 601 / 预览 599
- 交互:语言切换开 / 关都测过(<html lang> 同步 zh-CN / en,localStorage.lang 写入)
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp;页脚矮于首屏,封面上方一条、下方约 1/3 是白色页面底色
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`a6ed183fa554`
- 详情页:https://design-vault-chi.vercel.app/t/a6ed183fa554
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
