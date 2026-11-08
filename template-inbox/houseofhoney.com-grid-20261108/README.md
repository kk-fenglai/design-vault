# Peony & Plume · Blush Three-Column Project Grid

来源:https://www.houseofhoney.com/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,与同批的功能介绍 / 作品网格 / CTA 横幅三块共用虚构品牌 Peony & Plume,一家室内设计工作室)

对应原站初筛 #5(采集后序号仍是 #5:桌面 top 3394、高 1404、3 列 6 链接;手机被 extract.js 拆成 #5–#10 六张单卡)。初筛说 6 图,桌面只读到 1 张 img 是因为原站懒加载,截图里 6 张都在。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 产品/作品网格,标题中英两版、简介中英两版、标签中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 正文无衬线 Neue Haas Grotesk(商业字体) | Inter 400 |
| 中文 | Noto Sans SC 400(本块只有无衬线小字,没有加载衬线) |
| 原站 6 张项目照片 | Lorem Picsum(Unsplash)室内 / 建筑照片 |
| 原站项目名与坐标 | 虚构项目名 + 虚构坐标,中文版写成「北纬…°,西经…°」 |
| 悬停 | 原站读不到卡片悬停;按 brief 加了照片 1.04 倍轻微放大(600ms) |

## 素材来源(Lorem Picsum,原图来自 Unsplash)

| 位置 | 地址 | 作者 |
|---|---|---|
| 第 1 格 | picsum.photos/id/508 | Jeff Sheldon |
| 第 2 格 | picsum.photos/id/311 | Logan Adermatt |
| 第 3 格 | picsum.photos/id/546 | Hartmut Tobies |
| 第 4 格 | picsum.photos/id/947 | Anthony DELANOIX |
| 第 5 格 | picsum.photos/id/691 | David Mao |
| 第 6 格 | picsum.photos/id/949 | Drew Patrick Miller |

六张都按实际 4:5 裁切放到约 600px 宽看过:无品牌标志、无可读文字。原先选的 id/625(餐桌)放大后桌上立牌有一个小标识,已换成 508;534(桌面文具)纸上有手写字、尺子有刻度数字,弃用。id/311 原图只有 1000×563,704×880 的裁切会略微放大,手机全宽时稍软。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块未用到图标)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS:本块无特殊效果,写明 none
- [x] 每个素材位置都有完整地址("must be exactly this URL")
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(时长、延迟、缓动)
- [x] 所有图标都写了 lucide 组件名和尺寸:本块无图标
- [x] logo:本块没有 logo(品牌名以文字出现)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词 0,域名 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

- **compare.js 最终得分(编译后的 preview.html):100 / 100(16 / 16 项),按序号计分,未用 `--map`,量化达标**;没有 WARN
- 原站数据裁剪(另存在临时目录,只用于比对):`sections` 桌面只留 #5、手机留 #5–#10(原站手机把六张卡各算一块,预览同样被拆成 6 块,各 1 列);`nav` 改成 `{ present: false }`;页面底色 #edccbe(块周围的实际底色);背景色只留 #edccbe,文字色只留 #331917;强调色清空;`tokens.type` 只留 h3(项目名 17.74px / 手机 16.02px)和 body(坐标 15.74px / 手机 14.02px),其余设 null;按钮清空(卡片是透明底链接,本来就不计按钮);圆角、阴影清空;容器宽度 = none;页面总高 = 1404 + 上下 10vh(手机 3483 + 169)
- 未比较项手量:每格照片原站 469×587,预览 469×586;格间 8px、行距 96px(手机 60px)两边一致;说明条上内边距 16px、名称与坐标间距 8px 一致
- 动效:原站这块没有滚动揭示,预览也没有;悬停见替代说明(实测 transform 变成 matrix(1.04…))
- 手机端单卡高度:原站 528(extract 量到整张卡),预览 468(extract 量到照片框),只是包裹层不同,截图上照片 + 说明条的高度一致(约 465 + 63)
- 交互实测:悬停第一张照片放大 1.04;语言切换 → `html[lang=zh-CN]`、`localStorage.lang=zh`,第一张名称变「灯影中殿」,切回 EN 还原
- i18n-check(编译后):1440 / 390 中英全部通过(放行 Peony & Plume);中文首屏看过,无重叠、无难看断行
- 手机 390:和原站并排看——单列、照片满宽、照片下名称 + 坐标,一致
- 宽屏 1920 / 2560:未检查
- 外部请求:fonts.googleapis.com、fonts.gstatic.com, picsum.photos、fastly.picsum.photos;没有请求对方域名
- 封面:截首屏 1440×900 → 1200×750 webp
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 `site-capture/<域名>/`,三块都打完分后整目录删除(按任务要求用 `rm -rf`,未跑 cleanup-temp.py)
