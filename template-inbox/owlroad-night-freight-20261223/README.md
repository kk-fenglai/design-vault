# Owlroad · Night-to-Dawn Aerial Freight Hero on a Centre Axis

来源：https://motionsites.ai/preview/logistics-freight （「Cars & industry」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-23，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=owlroad-night-freight-20261223 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.html`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 货运公司的品牌和文案 | 虚构的夜间货运公司 Owlroad，文案全部重写 |
| 货运列车航拍视频 | 一张林间公路货车航拍照片，加车灯、薄雾和缓慢推近 |
| 装饰用的红色圆环 | 缺口圆环改成时钟，指针从九点走到六点，画面同步从夜到晨（48 秒） |
| 没有导航 | 加品牌、预订链接和中英切换 |
| 眉题 7.4px、正文 12.3px | 13.5px、13.75px，更易读 |
| 固定尺寸 | 字号随窗口缩放，货车始终在正中 |
| 自托管字体 | Exo 2、Public Sans；中文 Noto Sans SC（粗体展示气质） |

## 素材来源

| 位置 | 来源 |
|---|---|
| 林间公路货车航拍 | https://www.pexels.com/photo/birds-eye-view-of-a-semi-truck-10841111/ （Pexels License，可免费商用） |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放单位、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片给出完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- 没有使用 `--map` 和 `--contrast`
- 原站没有滚动揭示和指针视差，本模板也没有
- 整页只有一屏，没有藏在交互后面的内容
