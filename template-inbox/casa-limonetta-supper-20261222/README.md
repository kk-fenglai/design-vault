# Casa Limonetta · Stacked Full-Screen Photo Story Restaurant Site

来源：https://motionsites.ai/preview/paris-bakery （「Food & drink」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-22，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=casa-limonetta-supper-20261222 -f track=live -f publish=false`（建草稿，不发布）。手动上传时：预览选 `preview.html`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 面包店的品牌和文案 | 虚构的海港晚餐小馆 Casa Limonetta，文案全部重写 |
| 一段视频逐帧跟着滚动播放，钉住 5.4 屏 | 四张整屏照片层层叠进，共 4 屏，缩放和变暗跟着滚动 |
| Lenis 平滑滚动 | 浏览器原生滚动，不加载额外的库 |
| 大标题带文字阴影 | 不用阴影，靠照片上的渐变保证可读 |
| 1680px 以上内容不再放大 | 任何宽度都铺满 |
| 字体 Archivo / Figtree | 同款；中文 Noto Sans SC（粗体展示气质） |

## 素材来源

全部来自 Pexels（Pexels License，可免费商用）。

| 位置 | 来源 |
|---|---|
| 首屏海港小镇 | https://www.pexels.com/photo/3225528/ |
| 柠檬棚架 | https://www.pexels.com/photo/18523348/ |
| 擀面 | https://www.pexels.com/photo/6287310/ |
| 叉子上的意面 | https://www.pexels.com/photo/6287546/ |
| 手拨宽面 | https://www.pexels.com/photo/4377233/ |
| 餐厅内景 | https://www.pexels.com/photo/19965093/ |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放单位、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片给出完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- compare.js 用了 `--map "0:0,1:4,2:5,3:6,4:7"`、`--mobile-map "0:0,2:4,3:5,4:6,5:7"`：脚本把原站钉住的视频算 1 块，把本模板叠放的四张照片算 4 块，从第 2 块起错位。唯一的 WARN 是第 1 块高度（4860 对 900），原因相同，没有改结构去凑
- compare.js 未比较项：button 字号、次按钮，原站没有
- 没有使用 `--contrast`
- 品味检查：字体 Archivo / Figtree（原站即此字体），照片 6 张 Pexels，无占位色块
