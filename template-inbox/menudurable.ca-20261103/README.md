# Cook Forward · Geometric Education Guide Landing Page

来源:https://menudurable.ca/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-03,site-to-template(云端会话,playwright-core 直跑探针脚本代替 Playwright MCP;i18n-check / make-cover 用改了启动参数的副本跑在自带 Chromium 上)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或选「粘贴代码」把 preview.html 内容贴进去,能实时预览)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **行业整站模板**,分类 **教育**,标题 `Cook Forward · Geometric Education Guide Landing Page` / `Cook Forward · 几何色块教育指南落地页`,标签 `Peach background, Geometric shapes, Full-bleed color blocks, Oversized headline, Mouse parallax, Chapter tile grid, Bilingual EN/ZH` / `米桃底色, 几何色块, 整幅纯色区块, 超大标题, 鼠标视差, 章节色格, 中英双语`,简介见 meta.json;封面选 `cover.webp`(列表卡片是 16:10 等大网格,不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:把 `prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 页面结构

固定顶栏 167px(圆形线稿 logo + 三行 wordmark、Chapters / FAQ / Resources / About、搜索、EN / 中文、黑色旋转文字徽章;滚过 120px 变成 74px 琥珀黄条)→ 首屏 900px:147px(10.2vw)白色大标题 + 36px 副标题,底部七个纯色几何形(薄荷绿长条、黄矩形、橙圆、珊瑚红斜方、蓝六边形、薄荷绿平行四边形、紫椭圆)multiply 混色并随鼠标视差 / 倾斜 → 珊瑚红整幅宣言块(52px 段落 + 右下线稿 logo)→ 米桃底「数据」块(30px 段落 + 跷跷板几何插画,鼠标倾斜)→ 蓝 / 橙对半的使命块(18px 全大写小标题 + 30px 段落)→ 薄荷绿「怎么用」块(小标题 + 段落 + 60px 黄按钮 + 白色半圆环「Start / small」)→ 十格章节色块(5×2,每格 398px,悬停斜切浅色擦过 + 线稿图标淡入;手机端变成 96px 行 + 箭头)→ 近黑页脚(发起单位 + 虚构伙伴 wordmark、订阅标题 + 57px 琥珀黄按钮、联系方式、版权行;右侧 52px「Download the guide」+ 143px 黄色旋转徽章)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Basier Circle(自托管商业字体) | Plus Jakarta Sans 400 / 500 / 700(Google Fonts,映射表「圆润几何」一行);中文 Noto Sans SC 400 / 500 / 700(粗体展示 / 海报式几何色块 → 映射表第三行;标题字重跟英文:h1 700、其余 500;中文大标题行高 1.3) |
| 首屏和「数据」块的 SVG 几何插画 | 全部用自己写的 CSS 形状重画(border-radius 圆 / 椭圆、clip-path 六边形 / 平行四边形 / 菱形、rotate 斜方),按同样的色板和布局摆放,叠加处 `mix-blend-mode: multiply`;鼠标视差 / 倾斜用 pointermove + rAF lerp 0.1 重写(系数照探针量到的 0.005–0.012、倾斜 2–15°) |
| 原站 logo、合作方 logo | 自绘线稿 SVG(圆 + 竖线 + 四分之三环 + 箭头)和虚构 wordmark「Acre Lab」(三同心圆) |
| 章节图标(彩色叠书) | 自绘三条斜切彩条 SVG |
| 「Download the guide」圆形文字徽章 | 自己用 SVG `textPath` 写的环形文字 + lucide Download,`@keyframes spin` 10s 线性循环(原站 `rotate 10s linear infinite`) |
| 语言链接 Fr(原站英法双语) | EN / 中文 切换(模板规则);下划线标出当前语言 |
| 原站滚过首屏后导航缩成黄条 | 同样做了:scroll > 120px 加 `is-scrolled`,高度 167 → 74、底色 #ffc120、logo 87 → 60、徽章 143 → 50 |
| 按钮悬停(红色楔形斜切擦过) | `.wedge::before` clip-path polygon 0.35s cubic-bezier(0.645,0.045,0.355,1);章节格悬停斜面 `.tile-wipe` translateX(-110%) → 0 + 线稿图标淡入 0.5s |
| 文案 | 全部重写(虚构品牌 Cook Forward / Acre Lab,校园餐饮低浪费指南;原站是医疗餐饮),中文另写,不逐词直译 |

宽屏:原站首屏按 vw 缩放(1920 下 h1 196px、2560 下 261px),本模板同样把首屏高度(62.5vw)、顶部内边距(23.26vw)、h1(10.2vw)、副标题(2.5vw)和几何形舞台(`scale: calc(100vw / 1440px)`)按视口缩放;首屏以下的区块原站也按 vw 放大(1920 下页面 7428px),本模板保持 px(1920 下 6070px、2560 下 6470px),文字块不变大——有意保留,免得 52px 段落在 2560 下撑到 92px。

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 首屏七个几何形、数据块跷跷板六个几何形 | CSS 形状(自绘) | — |
| logo、伙伴 wordmark、章节图标、半圆环、徽章环形文字 | 内联 SVG(自绘) | — |
| 图标 | lucide(Search、Download、Menu、X、ArrowRight、Facebook、Linkedin) | ISC |

没有用任何照片或视频(Lorem Picsum、Mixkit 都未用到;原站本身也没有照片)。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(wedge、tile、spin、shape / hexagon / parallelogram / rhombus、nav-shrink、reveal 参数)
- [x] 每个素材位置都有明确的占位说明(全部是逐个给出位置、尺寸、颜色、角度的 CSS 形状;没有外部图片)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(入场 0.8s stagger 0.06 delay 0.2、揭示 y 100 → 0 0.8s cubic-bezier(0.645,0.045,0.355,1)、楔形 0.35s、斜面 0.5s、徽章 10s、导航收缩 0.35s、视差系数 / 最大位移 / lerp 0.1)
- [x] 所有图标都写了 lucide 组件名和尺寸
- [x] logo 是完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100(58 / 58 项通过),结论:量化达标**。各轮:100(Play CDN 版)→ 100(编译后)→ 100(修手机菜单按钮 / 宽屏缩放后重打)。色板(页面背景、前三个背景色、两个文字色、两个强调色)、字号阶梯(h1 147 / 700、h2 36 / 500、body 52 / 500、small 13 / 400、button 16)、容器 1100px、页面总高 5684 vs 5770、导航 167px fixed / 7 vs 6 链接 / 无模糊、7 个区块的角色(hero / other / other / content / content / other / footer)、列数(1 / 1 / 1 / 2 / 1 / 10 / 2)、高度、章节格与页脚的动效、主按钮 60px #feda3c 直角 / 次按钮 57px #ffc120 直角、无阴影、无渐变、手机端菜单按钮和 h1 48px 全部 PASS;没有 WARN
  - 未比较项:h3 字号(原站没有 h3,本模板也没有)。显眼元素手量:首屏大标题原站 147.024px / 700 / 字距 1.88px,本模板 10.2vw = 146.88px / 700 / 1.88px;红色宣言段落 52.128px / 500 vs 52px / 500;两枚旋转徽章 143px,原站同为 143px 圆;章节格 288×398 两边一致
- 动效:原站滚动揭示 2 组(y 100 → 0)/ 预览 6 组(同一组参数,用在宣言、数据、使命两半、怎么用、章节格、页脚);吸顶:两边都是 fixed 顶栏(不在 sticky 列表里);悬停:原站主 / 次按钮样式表里 hover 为空(效果写在 JS 里,实测是红楔形斜切)→ 本模板用 CSS `.wedge` 实测生效(截图确认红楔形);章节格斜面 + 图标淡入实测生效;徽章 10s 旋转实测 `animation: spin 10s linear infinite`
- 交互对照:原站 interactions.json 首屏 2 个深度组(factor 0.0083 / tilt 7°)、数据块 4 组(0.005–0.012、−0.0024,tilt 4–15°);本模板实测鼠标移到右上角后首屏形状 `translate: 5.42px −2.8px / rotate −5.12deg`(基础角 −7° + 倾斜),系数按原站量值写死;没有平滑滚动库、没有 clip-path 进场(两边一致)
- 交互实测:语言开关 → `html[lang=zh-CN]`、`localStorage.lang=zh`、h1 变「换个做法」、字体栈 Plus Jakarta Sans + Noto Sans SC;手机端汉堡开 → `aria-expanded=true`、面板 `display:flex`、按钮变白色 X,再点关闭 → `false` / `none`;导航滚过 120px 变 74px 黄条(截图确认)
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Cook Forward、Acre Lab、Facebook、LinkedIn、邮箱、EN);中文首屏(147px 四字一行)、页脚、手机首屏截图无难看断行;副标题中文缩短为「一章一步，减少每一餐的浪费」避免手机端孤字
- 肉眼对照 1440×900 / 390×844:区块顺序、整幅底色交替、几何形位置与配色、标题层级、按钮形态、留白节奏与原站一致;手机端章节格同原站一样变成单列行 + 箭头;1920 / 2560:原站 h1 196 / 261px,本模板 195.8 / 261.1px,首屏 1200 / 1600px,几何形舞台随视口缩放;页面总高 6070 / 6470(原站 7428 / 9422,首屏以下保持 px,见替代说明)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后已无 cdn.tailwindcss.com;无控制台错误;无对方域名请求
- 禁用词计数:0;域名命中:仅本文件
- App.tsx:仓库没装 node_modules,用 react / motion / lucide 的类型 shim 跑 `tsc --strict`,只剩 shim 自身的泛型 / key / jsx-runtime 报错,语法和 JSX 无错
- 封面:make-cover.mjs 按 1440×900 → 1200×750 webp 截首屏(顶栏 + 大标题 + 副标题 + 几何形),首屏没有照片,忠于设计
- 临时文件清理:cleanup-temp.py 删除整个 site-capture/menudurable.ca 目录(原站截图、区块截图、预览截图、探针 JSON),约 3.9 MB;输出目录里没有任何原站截图

## 上传记录

- 2026-11-14:用户审核预览后要求发布(几何色块和自绘 SVG 保留)。Chrome 里已登录的线上后台,`POST /api/uploads` → 浏览器 PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `af21392982cd`;上传前按品牌名查重,线上没有 Cook Forward
- 验证(不登录):中英详情页、预览、封面都是 200,线上预览 52522 字节、封面 27256 字节,与本地一致;`GET /api/items` 里 status=published,中文标题和 7 个中文标签都在;线上共 119 个条目
