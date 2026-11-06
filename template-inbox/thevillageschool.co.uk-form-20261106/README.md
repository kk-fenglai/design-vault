# Mapleyard · Giant Sign Up Newsletter Block

来源:https://www.thevillageschool.co.uk/(仅记录出处;本模板按其邮件订阅块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template 批量功能区模式(只做表单/登录这一块;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **表单/登录**,标题 `Mapleyard · Giant Sign Up Newsletter Block` / `Mapleyard · 巨型字订阅表单`,简介、标签中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 区块对应

- 初筛序号 #13 = 本次桌面采集的 #13(整宽两栏、带邮箱输入框和巨型 Sign Up 的那块,页面 y≈5026),序号一致
- 手机端整页 extract 的前 14 块里它是 #12,也在里面;为了只量这一块,桌面和手机都在原站页面上把这一块所在的灰底外层以外的元素全部 `display:none`(cookie 条、固定导航一并隐藏)后重跑 extract.js,得到 `desktop-form.json` / `mobile-form.json`,`nav` 设为 `{ "present": false }`。原站桌面端的 Subscribe 按钮高 78px,超出 extract.js 的按钮高度范围,所以桌面没有 primary / secondary 按钮可比(见「未比较项手量」)

## 这一块是什么

#efeee8 暖灰页面上一个 1050×525 的双栏块,外框 3px 圆角裁切,无描边无阴影。

- 右:#d2c9f7 淡紫正方形(手机 4:3),被深紫 #4f384f 的单行巨型窄体「Sign Up」撑满(Anton,字号 = 面板宽 30%,`scaleY(2.1)` 拉高;手机 `scaleY(1.85)` 并略下移让开语言开关)
- 左:#fde7fe 淡粉面板,40px 内边距;上方 h2 两行:Archivo 宽体 40px「The Mapleyard Post」+ Fraunces 衬线 43px「Fresh classroom news, monthly.」;下方 #fffaf0 米白输入框(78px 高)和淡紫按钮「Count me in」无缝拼成一条,悬停按钮反转成深紫底 + 淡紫字(0.3s);下面一行 11.7px 小字 + Privacy Policy 链接(悬停 #fd665c)
- 表单可用:空值 / 格式不对 → 输入框深紫描边 + 「Please enter a valid email address.」;通过 → 输入框只读、按钮变深紫「✓ Subscribed」、小字换成成功提示;不发网络请求
- 手机:两栏上下堆叠(淡紫在上),输入框和按钮各 57px 高整宽堆叠,输入框文字居中,标题 24 / 26px
- 语言开关 `EN / 中文`:块右上角 `absolute`(落在淡紫面板上),胶囊形 #fde7fe 底,选中项深紫底(跟随原站胶囊按钮);手机端同样在右上角
- 预览页:块水平垂直居中,上下至少各 10vh

## 替代说明

| 原站 | 本模板 |
|---|---|
| acumin-pro-wide(Adobe Fonts) | Archivo,`font-stretch: 112%`,400(Google Fonts) |
| kansasnew(商业衬线) | Fraunces 400(Google Fonts) |
| 巨型「Sign Up」是自绘 SVG 路径的超窄体 | Anton 文字 + `scaleY` 拉高(实时文字,可翻译) |
| 中文 | 衬线标题行 Noto Serif SC,其余与巨型字 Noto Sans SC(400 / 900);编辑感 + 无衬线正文,按表选,共两款 |
| 原站标题、按钮、小字、占位符 | 虚构学校通讯 Mapleyard 的占位文案 |
| 宽屏下原站块随视口放大(1920 宽 1500×750,2560 宽 2140×1070) | 块宽固定上限 1050px(避免 2560 下块比一屏还高),README 记录为已知差异 |

## 素材来源

无照片、视频;只有 lucide `Check` 图标(已订阅状态)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;原站这一块无动效,motion 未用到)
- [x] 字体有 Google Fonts 链接,并指定了 `--font-sans` / `--font-serif` / `--font-display`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`.giant-word`、`.fine-gap`)
- [x] 每个素材位置都有明确说明(无外部图片视频)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 / 滚动揭示 none,悬停 0.3s 颜色过渡)
- [x] 所有图标都写了 lucide 组件名和尺寸(`Check` 18)
- [x] logo:这一块原站没有 logo,不适用
- [x] 全文没有形容词式描述、相对引用、二选一(禁用词计数 0,域名计数 0)
- [x] App.tsx 和 preview.html 都只按 prompt.md 写

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(24 / 24 项 PASS:页面背景、背景色 #efeee8 / #d2c9f7 / #fde7fe、文字色 #4f384f / #281926、强调色 #d2c9f7、h2 / body / button 字号字重、容器 none、页面总高、区块数 1、角色 cta、列数 2、高度 525 vs 525、最常用圆角 3px、无阴影、无渐变、手机端列数 2)
- 改动轮次:92(语言开关是区块第三个子元素,列数读成 1)→ 96(把两栏包进 section,外框成了 1050px 容器)→ 100(外框改成 div、section 只包两栏)
- 未比较项手量:h1 / h3 / small 原站这一块没有;Subscribe 按钮桌面两边都是 78px 高、0 圆角、#d2c9f7 底、19.5px,悬停原站 #4f384f 底 + #d2c9f7 字,预览一致;手机端两边 57px。巨型字原站 SVG 467×333(面板 525),预览字形约 452×345
- 中文:1440 / 390 中文截图看过,标题「每月一封校园新鲜事。」一行,无难看断行;i18n-check 1440 / 390 × en / zh 全部通过(编译前后各一次)
- 手机 390:和原站并排看,顺序一致(淡紫巨型字 → 标题 → 输入框 → 按钮 → 小字),按钮文字不折行,无横向溢出;巨型字一行
- 宽屏:原站 1920 块 1500×750、2560 块 2140×1070(随视口放大);预览两者都是 1050×525,居中。见替代说明
- 交互:语言切换开 / 关都测过(`<html lang>` 同步);表单空值、错误格式、输入后清除错误、成功提交四个状态实测,成功后中文显示「已订阅」
- preview.html 外部请求:只有 fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp,块居中,四周是暖灰页面底色
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/ 下本站目录,交接前整目录删除

## 上传记录

- 日期:2026-11-06
- 线上 id:`30e6bccf120a`
- 详情页:https://design-vault-chi.vercel.app/t/30e6bccf120a
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
