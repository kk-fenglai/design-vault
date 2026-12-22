# Serin · Hanging Stoneware Bird Feeder Shop with Swinging Feeders

来源：https://motionsites.ai/preview/pendant-lamp （「Stores & fashion」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-22，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=serin-bird-feeder-shop-20261222 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.zip`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 吊灯的品牌、文案和产品图 | 虚构的陶制喂鸟器 Serin，文案全部重写 |
| 产品图（对方素材） | 用自己写的路径追踪渲染程序从零渲染的 6 张透明图 |
| 字体 Inter / Inter Tight | 原站即此字体；中文 Noto Sans SC |
| 每屏切换 1600 毫秒，入场 3.3 秒 | 1200 毫秒，入场 1.6 秒 |
| 吊灯静止 | 鼠标掠过时像钟摆一样摇摆 |
| 最后一屏两只线稿 | 一只线稿，一只可选釉色的成品 |
| 社交图标 | EN / 中文 切换 |

## 素材来源

`assets/` 里的 6 张图全部是本模板自己渲染的（几何、材质、灯光都由代码生成），没有第三方素材。`App.tsx` 用相对路径 `./assets/` 引用，下载 `preview.zip` 可以拿到。

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放单位、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片写了内容、朝向和尺寸
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- compare.js 未比较项：h1、h2、h3、small、次按钮，原站没有这些标签；超大字标手量：原站首屏字标宽 692，本模板约 690（1440 参考框）
- 第 1 轮 compare.js 96.6：手机上的釉色按钮排成一行四列，原站是单列；改成竖排放在喂鸟器旁边
- 没有使用 `--map` 和 `--contrast`
- 页面和原站一样是固定舞台，文档高度等于一屏，`gate.mjs shots` 的整页截图只能拍到首屏；其余三屏另外截图，用同一份评分表单独评审：第一次 19/25 没过，修改后换新评审 21/25 通过
