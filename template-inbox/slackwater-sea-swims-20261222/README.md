# Slackwater · Sea-Swim Club with Pinned Aerial Photo Panel

来源：https://motionsites.ai/preview/trueearth （「Health & wellness」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-22，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=slackwater-sea-swims-20261222 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.html`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 海洋保护组织的品牌和文案 | 虚构的海泳俱乐部 Slackwater，文案全部重写 |
| 右侧面板是航拍视频 | 一张航拍照片，26 秒缓慢漂移 |
| 标注固定在面板上 | 标注和照片在同一个 3:4 的盒子里，任何屏幕都指着同一处；可展开第二行 |
| 角落放社交平台标志 | 电话、邮件、位置三个通用图标，缺口两侧加内凹圆角 |
| 手机上整张压暗 | 上半部分保留亮度，看得见游泳的人 |
| 字体 Plus Jakarta Sans | 同款；中文 Noto Sans SC（中性无衬线） |

## 素材来源

| 位置 | 来源 |
|---|---|
| 航拍照片、标题里的海水 | https://www.pexels.com/photo/17697830/ （Pexels License，可免费商用） |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片给出完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- 原站没有滚动揭示和指针视差，本模板也没有
- 没有使用 `--map` 和 `--contrast`
- 品味检查：字体 Plus Jakarta Sans（原站即此字体），照片 1 张 Pexels，无占位色块
