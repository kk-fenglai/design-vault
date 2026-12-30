# Panetto's · Extruded Phone Footer

来源:https://lamannabakery.com/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案、Logo 或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做页脚,初筛 #13;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Panetto's · Extruded Phone Footer` / `Panetto's · 立体电话页脚`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#fdbeba 樱花粉满版页脚,坐在 #ffc700 明黄页面上(预览上方留 10vh,页脚贴底)。

- 顶部 #ffc700 细栏(桌面 50px,窄屏随字缩到最矮 34px,上下 1px #ff4100 线):三等分链接「Shop merch + 墨镜笑脸」/「Panetto's」/「披萨片 + Order online」,宽体黑体大写,黄字 + 6px 橙红阶梯投影(随字号等比缩小),悬停变 #292a2c
- 左上、右下两块 #ffe3c3 米色大圆弧(纯圆形 div,桌面才显示,和原站手机端一致)
- 居中方形几何 Logo(自绘 SVG:字标 + 方框,米色竖条、橙红太阳、锯齿山)
- 亮点:超大电话 `310·555·0144`,`min(9.17vw, 132px)`,黄字 + 0.015em 橙红描边 + 45 层 0.01em 的 text-shadow 挤出(0.45em 深),全部用 em,手机端约 36px 一行不折
- 三行橙红地址(54px / 手机 24px)、六个自绘社交图标、21px(手机 14px)版权小字、右下角细线向上箭头
- 语言开关 `EN / 中文`:块右上角(细栏下方)`absolute`,2px 橙红描边胶囊,选中项橙红底黄字;手机端同样露出

## 区块对应

初筛序号 #13 = 本次采集桌面端 `sections[13]`(footer-section,高 1158),对得上;手机端是 `sections[12]`,在前 14 块内。
初筛描述里的「顶部黄色细栏」在原站其实是固定定位的导航条(滚到页脚时叠在页脚上),本模板按 brief 把它做成页脚顶部的一条普通细栏。

## 替代说明

| 原站 | 本模板 |
|---|---|
| rightgrotesk-spatialblack(商业字体,超宽黑体,登记为 400) | Archivo 可变字体 `font-variation-settings: "wdth" 125, "wght" 900`,`font-weight` 保持 400 |
| nimbus-sans-extended-regular(商业字体) | Archivo wdth 125 / wght 400 |
| 中文 | 粗体海报气质 → 标题 Noto Sans SC 900、正文 Noto Sans SC 400 |
| 手绘老虎插画 Logo | 自绘几何 SVG(太阳 + 锯齿山 + 米色竖条)和虚构字标 PANETTO'S |
| 原站社交图标、墨镜 / 披萨表情图 | 自绘 SVG |
| 原站电话、地址、版权 | 全部虚构(555 号段、虚构街道和城市) |
| 原站背景图里的米色圆弧 | 两个纯色圆形 div |

黄条(2026-12-30 改):字号按窗口宽度算,没有切换点,最大 30px,图标、投影和条高一起缩。窗口变窄时先收两边留白,英文窄于 906px、中文窄于 594px 字才缩,所以中文 768 宽仍是 30px。手机上算出来英文约 11 到 12px,中文约 18 到 19px:英文再大就放不下一行。以上是按字体宽度算的,1024 以上不变。电话换成 555-01xx 的虚构号码。

## 素材来源

无照片、视频;Logo 与全部图标为内联自绘 SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际没用到 motion 和 lucide——原站页脚无动效,图标自绘)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(挤出字、细栏投影、圆弧、语言按钮)
- [x] 每个素材位置都有明确说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 / 循环 none;悬停颜色 .2s linear)
- [x] 所有图标都写了来源和尺寸
- [x] Logo 是完整代码
- [x] 全文没有形容词式描述(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都按 prompt.md 写(App.tsx 用 tsc --strict 检查通过)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(21 / 21 项 PASS:页面背景 #fdbeba、背景色 #fdbeba / #ff4100、文字色 #ff4100 / #ffc700、h2 132px/400、h3 54px/400、body 21px/400、容器 1230px、页面总高 1218 vs 1251、区块数 1、角色 footer、列数 3、高度 1158 vs 1161、无阴影、无渐变、手机端导航 0 链接、手机端列数 3)
- 原站数据裁剪(verify.md「功能区模式」):在原站页面上把页脚以外的元素全部 `display:none` 后重跑 extract.js(桌面 + 手机),得到只含页脚的 desktop / mobile 数据:`sections` 只剩页脚,`nav` 为 `{ "present": false }`,`buttons` 为空
- 预览里两块圆弧标 `data-s2t-ignore`(纯装饰,不算区块)
- 未比较项手量:h1 / small / button / 主次按钮原站页脚里都不存在。电话字号:原站 1440 / 1920 / 2560 都是 132px,预览 132px(9.17vw 封顶 132px);手机 390 原站 34px、预览 35.8px
- 宽屏:页脚高度 1920 / 2560 原站 1158 / 1158,预览 1161 / 1161
- 中文:1440 / 390 中文截图看过;手机端地址起初「号，」「2B0」单独成行,已把中文地址改成三行「Ovenstone 大道 1180 号 / 安大略省 Port Haven / K0L 2B0 加拿大」,无难看断行;i18n-check 1440 / 390 × en / zh 全部通过
- 手机 390:和原站并排看,Logo、电话一行、地址、社交图标、版权顺序一致;无横向溢出(scrollWidth 390)
- 交互:细栏链接悬停颜色 #ffc700 → #292a2c 实测;语言切换开 / 关都测过
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com;文件里的 tailwindcss.com 只是编译 CSS 的许可证注释)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp(细栏 + Logo + 电话 + 地址)
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除(未用 cleanup-temp.py,按调度要求只删本站目录)

## 上传记录

- 日期:2026-11-06
- 线上 id:`4f82323b17ee`
- 详情页:https://design-vault-chi.vercel.app/t/4f82323b17ee
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
