# Slackwater · Giant Pill Contact CTA

来源:https://www.gonefishing.studio/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,site-scout brief 指定的单块)

## 区块对应

- brief 初筛序号 #5(脚本猜 footer)。本次桌面采集仍是 #5(最后一块,DOM 是 `<footer>`),手机端整页采集是 #10(在前 14 块内,不用单独重跑)
- 采集确认:黑底、左上两行米白标题、整宽米白巨型胶囊「GET IN TOUCH」、底部一行左邮箱右两个大写链接,和描述一致。实测尺寸比 brief 估的大:1440 下标题 48px、胶囊 224px 高、字 80px(手机 32px / 120px / 40px)
- 原站悬停:胶囊背景变 #d97757(陶土橙),0.35s cubic-bezier(0.165,0.84,0.44,1);本模板照做并加了 scale 1.01
- 分类按 CTA 横幅;为与原站一致,外层仍用 `<footer>` 标签(原站就是用它包这块的)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 CTA 横幅,标题(中英)、标签(中英)、简介(中英);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 字体 Gerstner Programm(商业字体) | Instrument Sans 400/500(Google Fonts) |
| 中文 | Noto Sans SC 400/500(中性无衬线工作室站 → 中性中文黑体) |
| 文案、邮箱、社交平台 | 全部自写,虚构品牌 Slackwater |

## 素材来源

这一块没有图片和视频,无素材。

## 检查清单(spec 第五节)

- [x] 开场 ≤ 25 词并列出全部依赖(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 编号段落,全局 CSS / 字体链接原样给出
- [x] 每个元素类名写全,文案逐字给出
- [x] 动画写明:入场无、滚动揭示无、悬停(胶囊变色 + 放大、链接去下划线)
- [x] 颜色全部 hex
- [x] 响应式说明(手机端胶囊字号 10.25vw)
- [x] 素材:无,已写明
- [x] Design Constraints 写成禁令
- [x] 形容词计数 0、域名命中 0
- [x] 双语段落 + 完整中文字典

## 验收记录

- compare.js 最终得分(编译后的 preview.html):**100 / 100**(19/19,按序号,未用 --map),结论:量化达标,无 WARN
- 比较基准:原站 desktop / mobile 数据是把页面上除这块以外的元素全部隐藏后重跑 extract.js 得到的(等价于裁成这一块),`nav` 为 `{ "present": false }`;色板只剩 #fef7ee / #000000
- 未比较项手量(原站 vs 预览,1440):标题 48px/400 @y48 vs 48px/400 @y48;胶囊 1416×224、80px vs 1416×224、80px;底行链接 14px/500 @y453 vs 同;块高 503 vs 503。390:标题 32px、胶囊 366×120 / 40px vs 32px、366×120 / 39.98px;块高 400 vs 400。1920:原站胶囊 1896×224、块高 503,预览相同;2560 同样整宽出血(无容器)
- 动效:原站该块无滚动揭示,预览也无;悬停:胶囊 #fef7ee → #d97757 已实测
- i18n-check:全部通过(1440 / 390,中英);中文首屏看过,中文下两句各占一行,无难看断行
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后无 Tailwind CDN)
- 禁用词计数:0;域名命中:仅本文件
- 临时文件:只在会话 scratchpad 的 site-capture/ 临时目录下,交接前已整目录删除
