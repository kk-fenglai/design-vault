# Ripplefare · Peach Hero with Multiply Shapes / Ripplefare · 桃色叠印几何 Hero

来源:https://menudurable.ca/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,slug=hero,原站区块 #0)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`(已预编译 Tailwind,无 CDN)
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **Hero 首屏**,标题 EN「Ripplefare · Peach Hero with Multiply Shapes」/ 中「Ripplefare · 桃色叠印几何 Hero」,标签、简介中英两版照 meta.json;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 区块对应

初筛 #0 = 采集后 #0(role=hero,top 0,高 900,h1 147px / h2 36px),对上,无偏移。原站 fixed 导航(Logo、链接、旋转下载印章)不属于本块,未做(导航另出模板)。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Basier Circle(商业字体) | Figtree 500 / 700(Google Fonts) |
| 中文字体 | Noto Sans SC 700(标题)/ 500(副标);英文是粗体圆润几何展示字、海报感 → 字体表「粗体展示」一行 |
| 首屏色块:2D canvas 绘制,加载层后物理掉落 | 7 个 div 色块(圆、长条、矩形、六边形 clip-path、椭圆、平行四边形 clip-path)+ `mix-blend-mode: multiply`;入场改为 motion / CSS 关键帧依次落下带小回弹(1.1s,间隔 0.09s),之后 7s 缓慢上下漂浮 8px |
| 标题文案 | 自写:Feed Tomorrow / 为明天开饭;副标 A shared guide to kinder, greener kitchens / 一步步，让厨房更友善、更绿色 |
| 加载层(整屏橙色) | 不做 |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 全部色块 | CSS 自绘 | 无外部素材 |

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind v4、motion/react、lucide-react;本块未用图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind `--font-sans`
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(multiply 色块、六边形 / 平行四边形 clip-path、漂浮关键帧)
- [x] 每个素材位置都有明确说明(无图片,全部 CSS 色块,7 块逐一给出百分比位置、颜色、旋转)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(落下 1.1s、times、缓动、延迟;漂浮 7s ease-in-out)
- [x] 所有图标都写了 lucide 组件名和尺寸(本块无图标)
- [x] logo 是完整 SVG 代码(本块不含 logo,不适用)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 grep = 0)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100**(22 / 22 PASS),结论「量化达标」,无 WARN
- 功能区裁剪(desktop-hero.json / mobile-hero.json):`sections` 只留 #0;`nav` 设 `{present:false}`;`type` 的 body(52px,来自下方正文块)、small、button 设 null;`buttons` 清空(首屏 0 个按钮,原站按钮来自其他块);`pageHeight` 设为本块高度(900 / 844)。色板未改
- 未比较项:h3 / body / small / button 字号、主次按钮——首屏里本来就没有这些元素。最大标题手量:原站 h1 147px / 700 / 字距 1.88px,预览 146.9px / 700 / 1.88px;副标原站 36px / 500 / 1.38px,预览 36px / 500 / 1.38px
- 动效:原站首屏无滚动揭示(scroll-probe 0 组属于首屏),色块由 canvas 掉落;预览 0 组滚动揭示,色块用关键帧落下 + 漂浮。原站后段区块的鼠标视差不属于本块,未做
- 肉眼对照 1440×900 / 390×844:标题位置、色块构图、multiply 交集色(红×蓝呈深酒红、绿×橙呈墨绿)一致;手机端标题 48px 折两行(原站实测 48px,brief 估计约 64px,以实测为准),色块按 1440:430 比例缩到约 116px 高(原站约 130px)
- 宽屏 1920 / 2560:原站标题和副标随视口缩放(≈10.2vw / 2.5vw),预览同样按 vw 缩放、单行居中;色块区高度原站约 570px(1920),预览 573px
- 中文:首屏 1440 / 390 看过,标题「为明天开饭」单行,副标单行,无孤字(第一版副标在 390 下末字折行,已缩短)
- 交互:EN / 中文 切换实测,`<html lang>` 切到 zh-CN,文字替换正确;i18n-check.mjs `--allow "Ripplefare"` 全部通过(1440 / 390 × en / zh)
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(无原站域名)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:按要求只删除 scratchpad 下 本站的 `site-capture/<域名>/` 目录(未用 cleanup-temp.py)

## 上传记录

- 2026-11-13:用户看过预览后同意发布,模板文件没有改动(全部 CSS 绘制,不依赖外部图片,只用 Google Fonts)。Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(status published,会发 Discord 通知),id `b36cfd38066b`;上传前按品牌名查重,没有重复
- 验证(不登录):中英详情页、封面、预览都是 200,线上预览和封面的 SHA-256 与本地一致;线上共 100 个条目
