# Jigwell · Scalloped Newsletter Footer

来源:https://lepuzz.com/(仅记录出处;本模板按其页脚的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做页脚 #6;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **页脚**,标题 `Jigwell · Scalloped Newsletter Footer` / `Jigwell · 扇贝边订阅页脚`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#ffd931 明黄满版页脚,坐在 #c8cbcd 灰色页面上(预览上方留 10vh)。

- 扇贝订阅条:高 210px(手机 104px),#c8cbcd 填充 + 1.5px #231f20 描边;上下边是一排椭圆凸弧,两端是半椭圆。纯 CSS `mask`(多层 radial-gradient + `round` 平铺),凸弧个数随宽度变,1440 下 13 个、手机 8 个;外层画描边、`::before` 内缩 1.5px 画填充
- 条内:左边 18px 占位文字(字距 1px),右边 88×46 的细长箭头 SVG 提交;邮箱正则校验,错了在条下出提示并聚焦,对了换成「Subscribed — …」文字 + 对勾、按钮禁用;不发网络请求
- 7 个 16px 黑色链接 `justify-between` 通栏排开;底部左两行 13px 反馈语(邮箱大写),右边 Privacy · Terms · ©
- 从 md 起内容区封顶 1440px 居中(和原站一样,宽屏不再变宽)
- 手机端:订阅条 → 反馈语(居中)→ 链接网格(上下 1px 分隔线、出血到两边,两列,最后一个占满一行)→ 版权行
- 语言开关 `EN / 中文`:块右上角 `absolute`,1px 描边胶囊(25px 圆角),选中 / 悬停 #231f20 底 #ffd931 字,跟随原站按钮的配色互换;手机端同样在右上角

## 替代说明

| 原站 | 本模板 |
|---|---|
| 自托管 Helvetica(声明字重 100,实际显示常规体) | Arimo(和 Helvetica 等宽度的开源字体),同样声明 `font-weight: 100`、只加载 400 字面,所以显示常规体;中文 Noto Sans SC 400(中性无衬线一行) |
| 扇贝订阅条是一张 PNG 背景图(固定 4.33:1) | CSS mask 画的扇贝形,高度固定、凸弧数随宽度自适应 |
| 箭头是对方的 SVG 文件 | 自绘 88×46 箭头 SVG + 订阅后的对勾 SVG |
| 原站链接、反馈语、邮箱、版权文案 | 全部换成虚构拼图品牌 Jigwell 的占位文案 |
| 原站页脚左列(圆形 logo + 字标图) | 不属于这次指定的区块(初筛描述只含订阅条、链接、底部小字),未重建 |
| 手机端原站链接网格是 4 / 2 / 1 三行 | 按要求改成两列(4 条轨道、每个链接跨 2 条,最后一个跨 4 条),共 4 行 |

## 素材来源

无照片、视频;扇贝条是 CSS,箭头和对勾是内联自绘 SVG。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;实际都没用到——原站页脚无动效,图形自绘)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(扇贝条、语言开关、宽屏封顶)
- [x] 每个素材位置都有明确说明(无外部图片视频,箭头 / 对勾 SVG 给出完整路径)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 none;只有语言按钮 0.15s 颜色互换)
- [x] 所有图标都写了来源和尺寸(无 lucide 图标,两枚自绘 SVG)
- [x] logo:这一块没有 logo
- [x] 全文没有形容词式描述、相对引用、二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都按 prompt.md 写(App.tsx 用 TypeScript 语法检查 0 错;仓库没装 node_modules,没做带 React 类型的 tsc)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(19 / 19 项 PASS:页面背景 #c8cbcd、背景色 #c8cbcd / #ffd931、文字色 #231f20 / #000000、body / small 13px 字重 100、容器 none、页面总高 900、区块数 1、角色 footer、列数 1、高度 390 vs 487、无阴影、无渐变、手机导航 0 链接、手机列数 4)
- 原站数据裁剪(verify.md「功能区模式」):整页采集桌面 7 块,页脚是 #6(和初筛序号一致;它是页脚右列:订阅条 + 链接 + 小字);手机 14 块,页脚是 #13(在前 14 块内)。为排除导航、Hero、商品区的颜色字号,在同一页面上把页脚以外的元素和页脚左列 logo 全部 `display:none` 后重跑 extract.js,取它的 tokens;桌面 `sections` 用整页采集里的 #6,`nav` 改为 `{ "present": false }`,`buttons` 为空(页脚无 primary / secondary 按钮)
- 未比较项手量:原站页脚没有 h1–h3 和按钮。占位文字原站 18px / 预览 18px;链接 16px / 16px;小字 13px / 13px;箭头 88×46 / 88×46;订阅条高 210 / 210
- 宽屏:页脚高度 1920 原站 490 / 预览 487,2560 原站 490 / 预览 487;订阅条宽 1920、2560 原站 910 / 预览 1300(预览没有 logo 列,内容区同样封顶 1440 居中)
- 手机 390:和原站并排看,订阅条 → 反馈语 → 带线链接网格 → 版权行顺序一致(原站多出的 logo / 字标 / 订阅引导语不在本块);按钮文字不折行;无横向溢出
- 中文:1440 / 390 中文截图看过,链接、反馈语、版权行无难看断行;i18n-check 1440 / 390 × en / zh 全部通过
- 交互:语言切换开 / 关都测过(<html lang> 同步 zh-CN / en);表单输入 `nope` 出错误提示,输入合法邮箱回车变「已订阅」+ 对勾、按钮禁用
- 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp;页脚矮于首屏,封面下方约 1/3 是灰色页面底色
- 已知小瑕疵:凸弧交汇的尖角处描边略淡(两个椭圆相切处的抗锯齿),整体看不出断线
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`c277145539ea`
- 详情页:https://design-vault-chi.vercel.app/t/c277145539ea
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
