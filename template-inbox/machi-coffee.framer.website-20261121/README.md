# Kumo · Sky-Blue Cold Brew Café Site

来源:https://machi-coffee.framer.website/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-21,site-to-template(本机没有 Playwright MCP,用 playwright-core 直跑探针脚本;i18n-check / make-cover / compile-preview 用改了启动参数的临时副本跑在自带 Chromium 上)

## 上传

用 GitHub Actions 的「Upload template」工作流,输入 `machi-coffee.framer.website-20261121`,建出草稿 `eb0afc7c2317`(id 由目录名算出,重复运行会跳过),到 /admin/templates/eb0afc7c2317 检查后再发布。

### 手动上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **餐饮**,标题 `Kumo · Sky-Blue Cold Brew Café Site` / `Kumo · 蓝天冷萃咖啡馆官网`,标签和简介见 meta.json(中英两套);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

首屏满屏蓝天照片(两只手碰杯的冰饮),导航在首屏内(logo + 居中三链接 + EN/中文 + 白色胶囊),照片上压一行 `text-ink/10` 的大写走马灯(36s 循环),左下 72px 粗体标题 + 18px 正文 + 黑色胶囊 → 「Four cold cups」标题行 + 2×2 粉彩卡(桃 / 抹茶绿 / 奶油黄 / 粉,28px 圆角,底部居中圆顶照片框)→ 浅蓝 #ddf2fd 故事区(2.41:1 图卡 + 半透明大字 kumo,eyebrow 品牌蓝、52px 标题、两段灰字、蓝色细分隔线、三项数据、黑色胶囊)→ 满宽照片号召区(160° 左上压暗渐变 + 白字 + 白色胶囊)→ 页脚(32px 简介 + 胶囊订阅框、两列链接 + 圆形社交图标、撑满整行的 SVG 字标 kumo、版权行)。

动效:首屏导航下落、标题 / 正文依次上浮(0.7s,cubic-bezier(0.44,0,0.56,1));首屏以下各块滚动揭示(opacity 0 + y 40/60/80 → 0,0.8s 同一曲线);走马灯;胶囊按钮悬停底色变化(黑 → #0a7cc4,白 → #f4f5f6,300ms)+ 文字上滚一行(两份文字叠放、裁切,原站实测上移 19px);导航 / 页脚链接悬停 70% 不透明。

三档版式:390 手机(菜单图标,卡片单列)/ 768–1469 桌面 / **≥1470 宽屏**(原站实测断点在 1460–1470 之间:首屏占满视口、正文和按钮移到右下 520px 栏、h1 96px、走马灯 180px、h2 64px、卡片 760px 高、故事区左图右文、CTA 文案对齐 1350 容器、页脚左简介右两列)。

## 2026-12-23 改动(让下载的人能直接改成自己的店)

- 文字、价格、店名、门店信息集中到 `CONTENT`,中英文挨着;店名只写一次。预览用 `content-runtime.js`,三份文件里的 `CONTENT` 逐字相同(`scripts/kumo-template.test.mjs` 检查)
- 手机菜单能打开,Escape 和点链接都会收起;1024px 以下都用它(原来 768 宽时语言开关压住导航链接)
- 链接都指到页内区块;新增门店信息区块和饮品价格位,内容是一眼能看出的示例
- 订阅没接服务时说明没有发送;社交链接先指向三个平台首页
- 正文左右至少 20px(768px 起 32px),原来 1280–1350 宽会贴边
- 页脚和故事区的大字按店名实际大小缩放,中文店名不再被切
- 图片加载不出来时露出底色;中文界面打开预览直接是中文,浏览器标题跟着语言变
- 号召区照片换成户外木桌上的冰奶咖啡(用户选定):原来那张杯口有虫子、作者查不到。暗色层只压文字一侧
- 下面「验收记录」里的 compare.js 分数是改动前的。新增了区块,没有再和原站比对

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Inter(Framer 托管) | Inter(Google Fonts),中文 Noto Sans SC(中性无衬线 → 映射表第二行,标题 700、正文 400/500) |
| 蓝天上漂浮的两杯抠图咖啡(多层叠放,大字夹在杯子后面) | 一张蓝天碰杯照片,走马灯大字压在照片上(单张照片做不出夹层) |
| 产品罐抠图 | 图库饮品照片放进圆顶照片框 |
| 故事区蓝天冰咖啡图 | 海边蓝天下的一杯冰饮照片 |
| 号召区户外双人冰咖啡照片 | 户外木桌上的冰奶咖啡照片 |
| 页脚巨型字标 | 自己的 SVG `<text>`(textLength 撑满宽度) |
| 社交图标 | 旧版 lucide 的 Instagram / Facebook / YouTube 路径内联 SVG(新版 lucide-react 已移除品牌图标,ISC 许可) |
| 品牌与文案 | 虚构品牌 kumo(日语「云」),全部文案重写,中文另写 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏 16:10 | Pexels 8679624 | https://www.pexels.com/photo/women-clinking-cups-with-cold-juice-on-the-background-of-a-blue-sky-8679624/(Pexels License) |
| 卡片 1 冰燕麦拿铁 | Unsplash photo-1517701550927 | https://unsplash.com/photos/clear-glass-filled-ice-coffee-vZOZJH_xkUk(Unsplash License) |
| 卡片 2 冰抹茶 | Unsplash photo-1749280447307 | https://unsplash.com/photos/iced-matcha-latte-on-table-VKWjhlgFFwc |
| 卡片 3 芒果 | Unsplash photo-1525385133512 | https://unsplash.com/photos/yellow-fruit-juice-on-glass-cup-pPhN8HFzkDE |
| 卡片 4 莓果 | Unsplash photo-1560351520 | https://unsplash.com/photos/clear-drinking-glass-with-red-tea-RXP4tr0isG0 |
| 故事区 2.4:1 | Pexels 12652901 | https://www.pexels.com/photo/drink-with-lemon-slice-12652901/ |
| 号召区 2.25:1 | Pexels 34710476,作者 Nguyễn Tiến Thịnh | https://www.pexels.com/photo/iced-coffee-on-wooden-table-with-tropical-vibes-34710476/ ([2025-11-14 存档](https://web.archive.org/web/20251114221020/https://www.pexels.com/photo/iced-coffee-on-wooden-table-with-tropical-vibes-34710476/)) |

挑图过程:第一版首屏用的 Unsplash 海边两杯图,右边杯子上印着可读的咖啡馆品牌字,且天空太淡、白色导航看不清,已换成 Pexels 蓝天碰杯图;故事区同时从琥珀色溅水图换成蓝天海边图,更接近原站的天空色。中途 Unsplash 搜索页出现人机验证,没有绕过,改去 Pexels 搜索页找。七张图都在约 600px 宽下逐张看过,没有可读文字、店招或品牌标志。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS / 代码(ticker、按钮三个常量 + Roll 文字上滚结构、宽屏断点说明)
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 0.7s、揭示 0.8s + 位移量、走马灯 36s、悬停 300ms / 200ms,曲线 cubic-bezier(0.44,0,0.56,1))
- [x] 所有图标都写了 lucide 组件名和尺寸(Menu 24);社交图标给了完整 SVG 路径
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx / preview.html 按 prompt.md 写;中途补的宽屏版式和按钮悬停先改 prompt 再同步两份代码)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**93 / 100(56 / 60 项通过),结论:未达标(< 98)**。各轮:56(导航是独立块、故事区和页脚切分不同,区块全部错位)→ 93(导航放进首屏、故事区文字包成一块、页脚字标改 SVG、圆角改原站的 99px、「查看全部」用内阴影细边;滚动大字改成 `<p>`,和原站结构一样,这也让脚本读到的 body 字号与原站同为 100px 走马灯字)→ 93(换首屏 / 故事区照片、加宽屏版式和按钮悬停之后,编译后最终)
  - 剩下 4 个 WARN,都不是视觉差异,没有为分数改:
    1. `#1 角色 hero ↔ content`:原站产品区标题用了 `<h1>`,脚本猜成 hero;本模板保持一页一个 `<h1>`
    2. `#6 列数 1 ↔ 2` 和手机 `#9 列数 1 ↔ 2`:页脚。两边视觉上都是两列链接并排(原站宽屏还是三栏),差别只在 DOM 嵌套层级让脚本量到的列数不同
    3. `手机 导航折叠 2 个链接 ↔ 菜单按钮`:原站手机端菜单图标是链接 / div,本模板用 `<button aria-label>`,无障碍上更对
  - 色板、字号、容器 1350px、导航 88px relative、区块数量 7 ↔ 7、各块高度和卡片数、主次按钮 63/62px · 99px 圆角 · 白 / #0c0e0f、渐变有、阴影有(内阴影细边)、手机 h1 48px 全部 PASS
  - 未比较项:small / button 字号(原站读到的是未设字体元素)。手量:按钮两边都是 16px / 600,胶囊高 63 vs 62px
- 宽屏 1920 / 2560 两边实测:首屏 h1 位置和字号相同(1920:x60 y828 96px;2560:x60 y1188 96px),全页字号集合相同(走马灯 180、h2 64、CTA h2 48、h3 32、正文 20 / 16、数据标签 14、eyebrow 13);页面总高 1920:原站 6018 vs 5848,2560:6607 vs 6394
- 动效:原站滚动揭示 9 组 / 预览 6 组(原站把每张卡片的元素分开揭示,本模板按卡片揭示);吸顶两边都没有;按钮悬停实测和原站一致(黑 → rgb(10,124,196),白 → rgb(244,245,246),文字上移 19px);导航链接悬停 opacity 1 → 0.7;interactions.json 里的「视差」是走马灯自身位移造成的误报,原站没有动效库、磁吸、clip-path,本模板也没做
- i18n-check(编译后):1440 / 390 × en / zh 全部通过(放行 kumo、EN、三个平台名);中文首屏、产品卡、页脚截图无重叠,卡片 1 简介在「烘烤 / 香」处换行,可接受
- 手机 390:首屏(标题 h1 x20 y461 48px,原站 y520)、中段卡片、页脚和原站并排看过,按钮文字不折行;首屏照片是横图,手机端标题压在杯子下半部,有白色渐变托底,能读
- 交互实测:语言开关切中文再切回 EN,`<html lang>`、标题文字正确还原
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com、images.pexels.com、images.unsplash.com;编译后已无 cdn.tailwindcss.com;无对方域名请求
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,借用本机 Docker 镜像层里 design-vault 的 node_modules(只读)跑 `tsc --strict --jsx react-jsx`,0 错误
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp(导航 + 走马灯 + 碰杯照片 + 标题 + 按钮)
- 例外:严格分 93 未达 98,2026-11-21 用户要求直接上传,按例外处理
- 临时文件:用户同意例外后跑了 cleanup-temp.py,清理图片 157 张 + site-capture 目录,约 10.4 MB。输出目录里没有任何原站截图
