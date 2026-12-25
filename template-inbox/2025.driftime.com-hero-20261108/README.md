# Solvane · Year-in-Review Gradient Wordmark Hero

来源:https://2025.driftime.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(site-scout brief 指定 #0 Hero 首屏;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(或「粘贴代码」贴 preview.html 内容)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 `Solvane · Year-in-Review Gradient Wordmark Hero` / `Solvane · 年度回顾渐变字标首屏`,标签 `Annual report, Giant wordmark, Gradient, Film grain, Year badge, Bilingual EN/ZH` / `年度报告, 超大字标, 渐变, 胶片颗粒, 年份徽记, 中英双语`,简介见 meta.json;封面选 `cover.webp`(不传封面卡片会退回运行整个网站的 iframe,很慢)
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;**存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 这一屏是什么

初筛 #0,采集后仍是 #0(role=hero、top 0、高 900 / 手机 844,与 brief 一致)。一屏高的竖向渐变(纯黑 → 深海军蓝 → 灰紫 → 玫瑰粉 → 米白)叠细颗粒;居中两行超大 Koulen 字标「ANNUAL / REVIEW」(浅灰 #dbdcd7,手机端拆成 ANN / UAL / REV / IEW 四行),两行之间是两个相交描边椭圆组成的「20 / 26」年份徽记;左上一颗白色描边椭圆胶囊(静音)+ 两行小字;右上「Prologue」+ 5 个圆点,下方是浅灰描边的 EN / 中文 小胶囊;底部居中黑色粗体品牌字标「SOLVANE®」。原站 fixed 导航(左上 / 右上元素)按 brief 作为 Hero 内容做进这一块,不另出导航栏模板;不含菜单:原站点击后的全屏菜单属于导航功能,这一屏没有任何导航链接可以展开,所以 2026-12-25 把点了没反应的菜单按钮去掉。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 背景是 three.js(r185)WebGL 着色器渲染的渐变 + 颗粒,detect-3d 报 is3d(画布占首屏 100%) | 按 brief 不做 WebGL、不走 3D 分支:CSS 17 段线性渐变(色标取自原站截图逐 30px 的列平均色)+ SVG feTurbulence 颗粒(overlay 50%);渐变层 112% 高,background-position 18s 来回漂移,「减少动态效果」时停止 |
| 字标字体 Koulen(自托管,文字本身透明,由画布绘制;DOM 字号 532px) | 同一家族 Koulen(Google Fonts);按截图实测的可见大写高度 265px 定字号(381px = `min(26.46vw, 42.3vh, 530px)`),1920 / 2560 下与原站可见尺寸对齐 |
| UI 字体 Helvetica Neue 600 | Inter 600(标签、年份数字)/ 800(品牌字标) |
| 年份徽记 | 自绘 SVG:两个 207×97 描边椭圆相交 45 单位,写「20」「26」;随字标同比缩放,手机端约 174×46 |
| 品牌字标是对方 logo SVG | 自写文字字标「SOLVANE®」(Inter 800,27px,字距 -0.06em),品牌虚构 |
| 原站有音频 | 静音按钮只切换图标和 aria-pressed,不播放声音 |
| 平滑滚动 Lenis | 单屏块用不到,不加 |
| 中文 | 字标改用 ZCOOL QingKe HuangYou(窄长展示字,「粗体展示、海报」气质),桌面「年度 / 回顾」、手机「年 / 度 / 回 / 顾」;小字 Noto Sans SC。字标各行是独立块,不是换行的段落,行高用 1.1 而非 1.3(1.3 会让两行加徽记超出一屏) |
| 文案 | 全部自写:ANNUAL / REVIEW、Turn sound on for the full story、Prologue、SOLVANE |

## 素材

无照片、视频;渐变、颗粒、徽记、图标(lucide VolumeX / Volume2 内联 SVG)全部代码自绘。

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;提示词写明本页不需要 motion 组件)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量 `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(`hero-sky`、`hero-grain`、`wordmark` / `wm-line` / `year-badge`、`lang-btn`)
- [x] 每个素材位置都有明确说明(无外部素材,全部 CSS / SVG)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(sky-drift 18s ease-in-out infinite alternate;悬停 150ms;入场 / 滚动揭示写明 none)
- [x] 所有图标都写了 lucide 组件名和尺寸(VolumeX、Volume2,size-6 / 手机 size-5)
- [~] logo:品牌标是文字字标(给出完整类名),年份徽记给出完整 SVG 代码
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名计数 0)
- [x] 不看任何截图,仅凭文字就能还原页面

## 验收记录

- compare.js 最终得分(**编译后的** preview.html,按序号):**100 / 100(25 / 25),结论:量化达标**,无 WARN。轮次:第 1 轮 92(容器宽度、手机列数两条 WARN)→ 第 2 轮 100(徽记改成单个 SVG,不再被量成两列 flex;容器宽度见下)→ 编译后 100
- 原站数据按 verify.md「功能区模式」裁剪(另存 desktop-hero.json / mobile-hero.json,原文件未改):`sections` 只留 #0;`nav` → `{present:false}`;`pageHeight` → 900 / 844(这一块的高度);`textColors` 原为 #010101 / #697485 / #ffffff(#697485 来自下方正文块,#010101 是 body 继承色,这一块里字标是透明文字由画布绘制),改为这一块实际看得见的 #ffffff(小字、按钮)、#dbdcd7(字标,截图像素实测 219,220,215)、#000000(品牌标,原站 svg `text-black`);`shadows` 唯一一条来自下方 top 964 的 opacity 0 卡片,清空;`type` 里 h2 / body / small 来自下方正文块,设 null;`containerMaxWidth` 1440px 是由下方 top 964 以后、带左右内边距的 1376px 宽容器量出来的,这一块里的 max-w 1440 容器在 1440 视口下满宽、量不出值,两边一样,设为 none。`pageBackground` #010101、`backgroundColors` #dbdcd7(首屏背后的 fixed mist 层)/ #ffffff(圆点)都属于这一块,保留
- 未比较项手量(1440×900,原站 / 预览):字标可见大写 y 115–377 & 524–786 / 111–376 & 524–788,第一行 x 266–1134(原站第一行)/ 248–1127(ANNUAL);徽记 531–908 宽 377 / 533–906;胶囊按钮 32,32 92×44 & 124,32 / 同;小字 232,37 14px 600 / 232,37 14px 600;右上标签 16px 600 top 42 / 同;品牌标 bottom 32 / 同。手机 390×844:字标大写 112–239 / 112–235,第三行 458 / 454,按钮 64×36 / 64×36,小字两边都隐藏
- 宽屏(原站 / 预览,字标可见大写):1920×1080 117–447 / 134–451、第二行 633–964 / 628–946;2560×1440 247–617 & 825–1193 / 249–617 & 824–1191(加了 530px 上限后对齐);截图并排看过
- 动效:原站首屏滚动揭示 0 组 / 预览 0 组;原站着色器背景持续流动 / 预览渐变 18s 漂移;悬停:胶囊按钮变白底黑字(实测 hover 后 bg rgb(255,255,255)),原站同
- 交互实测:静音按钮点击后 aria-pressed=true、图标换成 Volume2;EN → 中文 → EN 后 `<html lang>`、title、字标文字都还原
- i18n-check(编译版,`--allow "Solvane"`):1440 / 390 × en / zh 全部通过;中文首屏(桌面 + 手机)看过:字标「年度 / 回顾」「年 / 度 / 回 / 顾」不压按钮和品牌标,小字在逗号后断成「打开声音， / 听完整故事」
- 外部请求(编译版):只有 fonts.googleapis.com、fonts.gstatic.com;无 cdn.tailwindcss.com,无对方域名
- 禁用词计数 0;域名命中:仅本文件
- 封面:make-cover.mjs 截首屏 1440×900 → 1200×750 webp(23 KB),内容完整(首屏只有文字和渐变,忠于设计)
- 临时文件:按 brief 只删除会话的 site-capture/2025.driftime.com 目录(未用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后要求发布。文件没有改动(页面没有外部图片,只请求 Google Fonts)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `362705f2aea0`;上传前查重无同名条目
- 验证(不登录):中英详情页、预览、封面都是 200,预览 20569 字节、封面 23370 字节,与本地一致;`GET /api/items` 里 status=published,提示词和源码都有;线上共 98 个条目
