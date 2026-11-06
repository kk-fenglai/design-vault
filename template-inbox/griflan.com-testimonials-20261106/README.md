# Rookery · Tilted Quote Card Band（倾斜引文卡片带）

来源:https://griflan.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-06,site-to-template(批量功能区模式,只做「用户评价」一块)

## 区块对应

初筛序号 #7「用户评价」。本次采集 extract.js 桌面端序号仍为 #7(roleGuess testimonials),截图确认:近黑满版底、两行米白衬线大标题(正体 + 斜体)、11 张红 / 米白交替的倾斜引文卡片排成横向溢出的带子,两排错落、互相叠压,随滚动缓慢左移。手机端整页采集前 14 块里没有这一块,按要求隐藏其他元素后单独重跑 extract.js。左上 Logo / 菜单、右上红色按钮是原站固定导航,未做。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 用户评价,标题(中英)、标签(中英)、简介(中英);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 标题字体:自托管窄体展示衬线(正体 + 斜体) | Instrument Serif 400 正体 + 斜体(Google Fonts);字面比原字体小,字号由 76px 提到 84px(手机 43→48px),行高保持 98.8px |
| 正文字体:自托管无衬线 | Inter 400 / 700 |
| 中文 | 标题 Noto Serif SC 400(衬线编辑感一行),卡片 Noto Sans SC 400 / 700;中文标题行高 1.3、不用斜体 |
| 卡片带:桌面滚动横移 + 右侧堆叠、手机端拖拽卡片堆 | 桌面:带子随滚动线性左移 240px(motion `useScroll` + `useTransform`,预览用 rAF 计算);手机:原生横向滑动 + snap |
| 引号图标 | 自己画的 24×22「”」SVG |
| 全站 Lenis 平滑滚动、导航按钮磁吸 | 属于全站 / 导航,不在本块,未做 |

## 素材来源

无图片、无视频。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块未用 lucide 图标,引号是内联 SVG)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-serif`)
- [x] 特殊效果有可直接粘贴的 CSS(隐藏滚动条、中文标题行高 / 去斜体)
- [x] 素材位置:无素材,已写明
- [x] 区块有容器类名、布局类名、内容原文(11 张卡片逐字列出)
- [x] 动画有具体参数(滚动区间、位移 0 → -240px、线性;入场 / 揭示 / 悬停写明 none)
- [x] 图标:引号 SVG 全文给出
- [x] logo:本块无 logo
- [x] 全文无形容词式描述(计数 0)、无相对引用、无二选一
- [x] 不看截图仅凭文字可还原(App.tsx 和 preview.html 都只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号):**100 / 100,量化达标**(20 / 20 项 PASS:页面背景、背景色 1–3、文字色 1–2、h2 76→84px / 400、容器 none、页面总高 1031 / 1003、区块数 1、角色 testimonials、列数 11、高度 851 / 823、卡片数 11、圆角 8px、阴影无、渐变无、手机导航、手机列数 11)。未用 `--map`
- 原站数据裁切:按 verify.md「功能区模式」把页面上其他元素全部隐藏后重跑 extract.js(桌面、手机各一次),`nav` 改为 `{ "present": false }`;裁后色板只剩 #181616 / #fffddb / #ff3831,导航的颜色和按钮自然去掉;页面总高改为本块高度 + 上下 10vh(桌面 851 + 180 = 1031,手机不足一屏取 844)
- 未比较项手量:原站卡片引文 17.6px / 22px、署名 12px 700、职位 12px 400、卡片内边距 48 / 44 / 44px、宽 438px、步距约 315px、上下排落差约 245px、旋转 ±3.2–5°;预览一致。手机原站卡片约 346px 宽,预览 320px
- 动效:原站本块无滚动揭示、无悬停;带子 translateX 随滚动每滚 1px 约左移 0.11–0.14px,预览 240px / (视口 + 区块高) ≈ 0.14px;预览滚动后实测 translateX 继续变小
- 宽屏 1920 / 2560:预览区块高 823、卡片 455px(含旋转外框)、两端均伸出屏幕;原站宽屏未量(未检查,原站字号按 vw 缩放,估计卡片会随屏宽变大)
- 手机 390:标题两行、开关在右上角(右边缘 374px)可见不折行;卡片一排可横向滑动(scrollWidth 3728 / 390),页面无横向溢出
- i18n-check:1440 / 390 × en / zh 全部通过(放行品牌、人名和虚构公司名);中文桌面截图无重叠,标题「合作伙伴 / 的真心话」两行
- 交互:语言切换中英来回正常,`<html lang>` 同步;滚动横移正常
- preview.html 外部请求(编译后):只有 fonts.googleapis.com、fonts.gstatic.com
- 封面:make-cover.mjs 首屏 1440×900 → 1200×750 webp
- 禁用词计数 0;域名只出现在本文件来源行
- 临时文件:原站截图和采集数据只在会话 scratchpad 的 site-capture/griflan.com/ 下,交接前整目录删除(未用 cleanup-temp.py)

## 上传记录

- 日期:2026-11-06
- 线上 id:`ec65dcb34448`
- 详情页:https://design-vault-chi.vercel.app/t/ec65dcb34448
- 状态:published
- 上传方式:Chrome 里已登录的线上后台,`POST /api/uploads` → PUT R2 → `POST /api/items`(会发 Discord 通知)
- 验证(不登录):详情页 200,封面 200,预览 200;`GET /api/items` 里 status=published
