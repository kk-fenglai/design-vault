# Lowhum · Ribbon of Light for a Machine-Listening AI

来源：https://motionsites.ai/design/agent-wave （「AI products」分类；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-23，site-to-template（质量关卡 prompt 线）

当天的免费实时预览次数已用完，没有绕过限制，所以按 Copy prompt 的文字制作，走 prompt 线，没有 compare.js 分数。

## 上传

`gh workflow run upload-template.yml -f dir=lowhum-machine-listening-20261223 -f track=prompt`（建草稿，不发布）。

## 替代说明

| 来源 | 本模板 |
|---|---|
| 一屏的 AI 助手落地页 | 完整一页：光带首屏、三类机器、四十天声音图、三步安装、价格、问答、结尾 |
| 背景视频里的光带 | 自己写的 canvas 光带，右侧有一处抖动并冒橙色火花，指针经过会跟着抖 |
| 品牌和文案 | 虚构的 Lowhum，听机器异响的 AI，文案全部重写 |
| Inter + Instrument Serif | 相同（来源提示词即此字体），中文配 Noto Sans SC / Noto Serif SC |

## 素材来源

| 位置 | 来源 |
|---|---|
| 风机 | https://www.pexels.com/photo/black-vent-close-up-photography-730750/ （Pexels License） |
| 齿轮箱 | https://www.pexels.com/photo/closeup-of-a-metal-machinery-19658259/ （Pexels License） |
| 发电机 | https://www.pexels.com/photo/close-up-of-industrial-machinery-in-black-and-white-29807088/ （Pexels License） |
| 涡轮 | https://www.pexels.com/photo/metal-turbine-of-jet-19716542/ （Pexels License） |
| 声音 | 浏览器现场合成，没有音频文件 |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、文案和动效；图片给出完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整内容表；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- App.tsx 和 preview.html 由同一份源文件生成，结构、文案、样式一致
- 中文断行在 1440 和 390 宽逐句查过，没有词被拆到两行
- 品味检查：字体 Inter / Instrument Serif，照片 4 张 Pexels，无占位
