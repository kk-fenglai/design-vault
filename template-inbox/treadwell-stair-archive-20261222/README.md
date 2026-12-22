# Treadwell · Colour-Block Photo Archive with Looping Stair Columns

来源：https://motionsites.ai/preview/atrium-mtl （「Portfolios」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-22，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=treadwell-stair-archive-20261222 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.html`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 混凝土建筑摄影档案的品牌和文案 | 虚构的楼梯摄影档案馆 Treadwell，文案全部重写 |
| 空白彩色块 | 每个色块都有内容：数字、短句或台阶剪影 |
| 循环 14.6 秒 | 48 秒（卡片上有字，要读得清），鼠标移上去暂停 |
| 桌面端菜单按钮无反应 | 展开菜单和搜索框 |
| 字体 Archivo / Inter | 同款；中文 Noto Sans SC（粗体展示气质） |
| 超宽屏加列 | 宽高比 ≥ 2:1 时加第 4 列 |

## 素材来源

全部来自 Pexels（Pexels License，可免费商用），页面用 `grayscale(1)` 统一为黑白。

| 位置 | 来源 |
|---|---|
| 六边形楼梯间 | https://www.pexels.com/photo/27976847/ |
| 石砌旋梯 | https://www.pexels.com/photo/2637851/ |
| 柱旁的人 | https://www.pexels.com/photo/13516950/ |
| 白色旋梯 | https://www.pexels.com/photo/929280/ |
| 栏杆影子 | https://www.pexels.com/photo/36873625/ |
| 圆形楼梯间 | https://www.pexels.com/photo/7209396/ |
| 混凝土台阶 | https://www.pexels.com/photo/2453602/ |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放单位、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片给出完整地址规则和编号
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- compare.js 未比较项：h2、h3，原站没有
- 原站没有滚动揭示和指针视差，本模板也没有
- 没有使用 `--map` 和 `--contrast`
- 品味检查：字体 Archivo / Inter（原站即此字体），照片 7 张 Pexels 黑白照，无占位色块
