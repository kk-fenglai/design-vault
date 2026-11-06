# Weekfold · Cropped Wordmark Footer

来源:https://kal-store.com/(跳转到 kalstore.com;仅记录出处,本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-05,site-to-template 批量功能区模式(只做页脚 #10;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Weekfold · Cropped Wordmark Footer` / `Weekfold · 截断字标页脚`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#242424 炭黑页脚,顶部 16px 圆角,坐在 #faf9f7 米白页面上(预览上方留 10vh,页脚贴底)。

- 上半部分 6 列网格:Shop / Weekfold / Help / Follow us 四列链接(列标题 12px 500 大写、1.2px 字距、#8d9090;链接 14px #d3d3d3),最右两列宽是订阅区:「Newsletter」小标题 → 25px「Take 10% off your first order」→ 说明 → Email 标签 → 46px 高、8px 圆角、#727272 描边的深底输入框,右端箭头按钮 → 12px 方框勾选 + 带下划线的条款 / 隐私链接
- 中间:「Payment options」小标题 + 13 个 38×24 灰色圆角小方块(自绘 SVG,纯几何记号,不是任何真实支付 logo);右侧一枚 40px 圆形「再植林纸张」徽章 + 设计 / 开发署名行
- 底部:Inter 900 的「Weekfold」巨型字标,20.6vw、-0.07em 字距,铺满整宽,被白色条款栏截掉下沿(只露约九成字高);字标右端一个圆形 ® 徽章(描边圆 + R)
- 白色条款栏:左边两个条款链接(#585a5a),右边地区 / 币种两个下拉样式按钮
- 手机端:订阅区排第一;Shop / Weekfold / Help 变成 65px 高的折叠行(右侧 + / −),Follow us 变成一排 4 个社交图标,之后是支付图标(自动折行)、徽章、署名、字标(按 vw 缩放)、条款栏竖排
- 语言开关 `EN / 中文`:块右上角 `absolute`,8px 圆角 #727272 描边小胶囊,选中项 #faf9f7 底 + #242424 字(跟随原站 8px 圆角按钮);手机端同样在右上角

## 替代说明

| 原站 | 本模板 |
|---|---|
| ABCDiatype(商业字体,自托管) | Inter 400 / 500 / 900(Google Fonts);中文 Noto Sans SC(中性无衬线零售站,按表选) |
| 原站品牌字标(SVG) | 用 Inter 900 文字 + CSS 裁切重建「Weekfold」,® 徽章自绘 SVG |
| 真实支付 logo(Amex、Apple Pay、Visa…) | 13 个自绘灰色圆角小方块 + 几何记号 |
| 「1% for the planet」合作徽章图片 | 自绘圆形叶片徽章 +「Printed on / replanted paper」 |
| 原站链接、订阅文案、署名 | 全部换成虚构文具品牌 Weekfold 的占位文案 |
| 底栏的语言下拉 | 换成地区下拉(EN / 中文 开关已在右上角,避免两个语言入口) |
| 页脚上方的订阅弹窗 | 不属于页脚,未重建 |

## 素材来源

无照片、视频;所有图标、支付方块、徽章为内联 SVG(社交、箭头、地图钉、纸币、折叠 +/− 为 lucide)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;motion 实际未用到——原站页脚无动效)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(截断字标、® 徽章位置)
- [x] 每个素材位置都有明确说明(无外部图片视频,支付方块逐个给出 SVG 参数)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 / 悬停均写明 none,只有语言按钮 0.2s 颜色过渡)
- [x] 所有图标都写了来源和尺寸
- [x] logo(字标 + ® 徽章)是完整代码
- [x] 全文没有形容词式描述、相对引用、二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(28 / 28 项 PASS:页面背景 #faf9f7、背景色 #242424 / #ffffff、文字色 #b4b5b5 / #d3d3d3 / #8d9090、h2 / h3 / body / small / button 字号字重、容器 950px、页面总高、区块数 1、角色 footer、列数 6、高度 677 vs 652、最常用圆角 16px 16px 0 0、无阴影、无渐变、手机端两块列数)
- 原站数据裁剪方式(verify.md「功能区模式」):原站整页 desktop.json 的页脚是 #10(序号与初筛一致);手机端整页 extract 只取前 14 块,页脚不在里面。所以在同一页面上把页脚以外的元素全部 `display:none` 后再跑 extract.js,得到只含页脚的 `desktop-footer.json` / `mobile-footer.json`:`sections` 只剩页脚(手机端是深色主体 + 白色条款栏两块),`nav` 为 `{ "present": false }`,`buttons` 为空(页脚里没有 primary / secondary 样式按钮),色板、字号、圆角都只来自页脚。button 字号 13.33px 来自原站未设字体的箭头按钮(浏览器默认),预览读到的是语言按钮 12px,在 ±12% 内
- 未比较项手量:原站 h1 不存在(页脚无 h1);主 / 次按钮原站页脚没有。字标:原站 SVG 1425×248(17.4vw),预览字标盒 15.4vw + 字号 20.6vw,1440 下 222px 高、字宽约 87vw + ® 圆 10.4vw;订阅标题两边 25px / 400;输入框两边 46px 高、8px 圆角、1px #727272
- 悬停:原站页脚链接悬停颜色 / 下划线无变化(实测),预览也不加;条款链接常驻下划线
- 中文:1440 / 390 中文截图看过,订阅标题「首单立减 10%」、同意行、折叠行、署名无难看断行;i18n-check 1440 / 390 × en / zh 全部通过
- 手机 390:和原站并排看,顺序一致(订阅 → 折叠列 → 社交 → 支付 → 署名 → 字标 → 条款栏);支付方块 38×24 两行;按钮文字不折行;无横向溢出(scrollWidth 390);折叠行实测可开合,+ 变 −,aria-expanded 同步
- 宽屏:1920 原站页脚 812px / 预览 777px;2560 原站 1084px / 预览 875px(原站字标和上半部分间距随宽度放大更多,预览上半部分是固定像素,字标按 vw 缩放,铺满整宽);两边字标都铺满整宽
- 交互:语言切换开 / 关都测过(<html lang> 同步 zh-CN / en);手机折叠行开合截图确认
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp;页脚矮于首屏,封面上下各有一条米白页面底色
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`6914f3a6032d`
- 详情页:https://design-vault-chi.vercel.app/t/6914f3a6032d
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
