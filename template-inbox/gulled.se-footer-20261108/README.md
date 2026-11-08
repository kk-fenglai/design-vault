# Brygga · Giant Wordmark Showroom Footer

来源:https://www.gulled.se/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,只做一块)

## 区块对应

- 初筛序号 #9 页脚;本次采集序号同为 #9(`<footer>`,1440 下高 760px,12 列网格),截图与描述一致:左列小标 + 三行说明(带下划线链接)、右三列(城市 ×4、社交 ×2、探索 ×4)、左下巨型小写字标、右下两行小字
- 原站页面上叠着居中的 Newsletter 弹窗,不属于页脚,未做(采集时隐藏)
- 和初筛描述的差异:初筛说字标「被底边和右边裁切」,实测 1440 / 1920 / 2560 下字标都完整显示在左下(约占 65% 宽、下沿离底边约 34px),没有被裁切;本模板按实测做,footer 仍带 `overflow-hidden`
- 手机端整页采集前 14 块里没有页脚:把其余内容隐藏后单独重跑 extract.js 得到手机页脚数据(页脚拆成「四列网格」和「字标」两块,预览结构与之对应)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 页脚,标题中英两版、标签、简介中英两版;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 FT Aktual Book / Medium(商业字体) | Hanken Grotesk 可变字重(用 400 / 450),Google Fonts |
| 自绘 SVG 品牌字标 | 文字字标 "brygga":Bricolage Grotesque 700,wdth 75,opsz 48,桌面 27vw / 手机 37.5vw |
| 中文 | Noto Sans SC 400 / 500(中性无衬线 grotesk 气质 → 气质表「中性无衬线」行) |
| 品牌、城市、链接文案 | 虚构品牌 Brygga(丹麦家具展厅),文案全部自写 |

## 素材来源

本块不用图片和视频。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块实际不用图标和 motion 动画,已写明)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 特殊效果(字标)有可直接粘贴的 CSS
- [x] 素材位置:无,已写明 No external images or videos
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 动画都有具体参数(悬停透明度 0.5 / 0.2s ease-out;入场、滚动揭示写明 none)
- [x] 图标:无(已写明 No icons)
- [x] logo:文字字标,字体与参数全部给出(原站本身就是纯字标,无图形 logo)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看截图仅凭文字可还原

## 验收记录

- compare.js 最终得分(编译后的 preview.html):**100 / 100(按序号,22 / 22)**,结论:量化达标;无 WARN
  - 原站数据按 verify.md「功能区模式」裁剪:`sections` 只留 #9 页脚;`nav` 改为 `{ "present": false }`;`tokens` / `buttons` / `interactions` / `pageHeight` 取自「隐藏其余内容后只留页脚」重跑的 extract.js(去掉了别的块的 #eae9e8 图片底色和 50% 黑色弹窗遮罩、导航链接悬停);手机端同样用只留页脚的重跑结果
  - 未比较:h1 / h2 字号、primary / secondary 按钮(原站页脚没有)。手量:最大元素是字标,原站 SVG 930×363(1440)、预览字形约 950×330;版面 12px 大写小标 / 21.9px 正文与原站一致
- 动效:原站页脚无滚动揭示、无入场动画(整页只有一处视频淡入,不在页脚);预览也没有。悬停:链接透明度 0.5,和原站 `--opacity-hover: .5` 一致,已实测 hover 后 opacity 0.5
- 宽屏:页脚高度 1920 原站 890 / 预览 890;2560 原站 1095 / 预览 1063;字标随 vw 缩放,两边都无横向滚动
- 手机 390:页脚高度原站 1061 / 预览约 1068;四列竖排、字标占满内容宽、版权行上方 1px 分隔线、语言开关在右上角可见
- 中文:看了 1440 和 390 的中文截图,无重叠、无难看断行;`订阅` 链接与后文之间保留一个空格(同英文结构)
- 交互:语言切换 EN ↔ 中文 实测,`<html lang>` 与 `localStorage.lang` 同步,刷新后保持
- i18n-check:全部通过(--allow "Brygga,brygga,Fogh,Atelier Nord,Instagram,Pinterest,© 2026 Brygga")
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后无 Tailwind CDN)
- 禁用词计数:0;域名命中:仅本文件
- 封面:1440×900 首屏 → 1200×750 webp;页脚高 760,封面上方约 1/6 是页面米白底色
- 临时文件:按任务要求只删除 scratchpad 下 `site-capture/gulled.se/`,未用 cleanup-temp.py
