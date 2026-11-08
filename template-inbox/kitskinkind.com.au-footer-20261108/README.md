# Lilt · Giant Slab Wordmark Footer

来源:https://kitskinkind.com.au/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,只做一块)

## 区块对应

- 初筛序号 #4 页脚;本次采集桌面序号同为 #4(`<footer>`,1440 下高 959px,grid 2 列),手机序号 #3(在前 14 块内,无需单独重跑)。截图与描述一致:米白 #faf3e8 底、深红文字(实测 #c20019,初筛写的 #c8102e 为近似)、顶部虚线、左栏两行说明 + 描边胶囊邮箱框(右端箭头)、右栏「Also →」+ 下划线链接、下方占满整宽的深红粗衬线字标 + 冒号
- 和初筛描述的差异:字标实测约 611px 高(1440 下 1360×611),初筛估计「约 400px」;字标下沿离页脚底边约 40px(页脚内边距),**没有被底边裁切**。本模板按实测做(页脚带 `overflow-hidden`,字标完整显示);封面 1440×900 截图里字标下半被视口截掉
- 页面背景用原站页脚上方的底色 #fbf8f4,页脚上方留 10vh(`data-s2t-ignore` 的装饰层);原站页脚是整宽的,预览也是整宽

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 页脚,标题中英两版、标签中英两版、简介中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体:自有的等宽打字机衬线字体 | Courier Prime 400(Google Fonts),加 `letter-spacing: 0.077em` 补齐原字体较宽的字宽(原字体每字约 0.677em,Courier Prime 0.6em),行宽和换行与原站一致 |
| 自绘 SVG 字标(品牌名 + 冒号,圆点) | 文字字标 "lilt:",Alfa Slab One;字号 `calc((100vw - 80px) / 1.69)`(手机 `- 32px`),始终占满内容宽。Alfa Slab One 的 i 点和冒号是方块,原站是圆点 |
| 虚线:SVG 背景 | `repeating-linear-gradient` 重写,参数相同(2px 高,2px 实 3px 空) |
| 中文 | Noto Serif SC 400(打字机衬线正文 → 气质表「衬线、编辑感」行) |
| 品牌、文案 | 虚构护肤品牌 Lilt(@liltskin),订阅说明、链接名、占位、提示语全部自写 |
| 邮箱框 | 自写校验:格式不对显示红字提示,通过后换成「已订阅」文案 |

## 素材来源

本块不用图片和视频。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块不用 motion 动画,已写明 none)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-mono`)
- [x] 特殊效果(虚线、字标)有可直接粘贴的 CSS
- [x] 素材位置:无,已写明 No external images or videos
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 动画都有具体参数(悬停变黑 0.3s cubic-bezier(.55,0,.1,1);入场、滚动揭示写明 none)
- [x] 图标:lucide ArrowRight,写明 size / strokeWidth
- [x] logo:文字字标,字体与参数全部给出
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

- compare.js 最终得分(编译后的 preview.html):**100 / 100(按序号,17 / 17)**,结论:量化达标;无 WARN
  - 原站数据按 verify.md「功能区模式」裁剪:`sections` 只留页脚;`nav` 改为 `{ "present": false }`;`tokens` / `buttons` / `interactions` / `pageHeight` 取自「隐藏其余内容、只留页脚」重跑的 extract.js(去掉了别的块的黑色文字、Hero 里的 h2 和 12px 红色胶囊按钮、公告条等);`pageBackground` 设为页脚上方的页面底色 #fbf8f4。手机端同样处理(手机页脚在整页采集的前 14 块里,序号 #3)
  - 参考:只裁 `sections` + `nav`、tokens 仍用整页数据时是 68 / 100,WARN 全部来自别的块(Hero 的 h2 48px、产品卡 20px 正文、12px 红色主按钮、黑色文字),不属于页脚
  - 未比较:h1–h3、small、primary / secondary 按钮(原站页脚没有)。手量:页脚最大元素是字标,原站 SVG 1360×611(1440)、预览字形约 1350×625;正文 24px / 32px 与原站一致;邮箱框 430×47 与原站一致;订阅说明顶边 106px、链接首行 146–148px、字标顶边 308–309px,两边一致
- 动效:原站页脚无滚动揭示、无入场动画(scroll-probe reveals 为空);预览也没有。悬停:链接变 #000000,0.3s cubic-bezier(.55,0,.1,1),与原站一致,已实测(hover 后 rgb(0,0,0))
- 宽屏:页脚高度 1920 原站 1175 / 预览 1197;2560 原站 1430 / 预览 1460;字标随 vw 缩放、两边都无横向滚动
- 手机 390:页脚高度原站 721 / 预览 726;说明三行、邮箱框满宽 44px 高、链接一行一个、字标满宽(约 362px);语言开关在右上角可见
- 中文:看了 1440 和 390 的中文截图,无重叠、无难看断行
- 交互:表单输入 "nope" 提交 → 显示错误提示;继续输入错误提示消失;输入有效邮箱提交 → 输入框隐藏、显示已订阅文案。语言切换 EN ↔ 中文 实测,`<html lang>` 与 `localStorage.lang` 同步,刷新后保持
- 修过的问题:字标的行框(行高小于字体内容区)曾盖住上方链接、导致链接无法悬停,改为 `line-height: 0.854` + `margin-bottom: -0.074em` + `overflow-y: clip` 后修好并复测
- i18n-check:全部通过(--allow "Lilt,@liltskin,lilt:")
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后无 Tailwind CDN)
- 禁用词计数:0;域名命中:仅本文件
- 封面:1440×900 首屏 → 1200×750 webp;上方约 1/10 是页面底色,字标下半被首屏截掉
- 临时文件:按任务要求只删除 scratchpad 下 `site-capture/kitskinkind.com.au/`,未用 cleanup-temp.py
