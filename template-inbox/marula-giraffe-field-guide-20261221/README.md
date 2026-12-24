# Marula · Giraffe Species Page with Letter-by-Letter Didone Type

来源：https://motionsites.ai/preview/tana-elephant-sections （motionsites.ai「Travel & hotels」分类里的 Tana 设计的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-21，site-to-template（质量关卡 live 线）

## 上传

走「Upload template」工作流：`gh workflow run upload-template.yml -f dir=marula-giraffe-field-guide-20261221 -f track=live`（建草稿，不发布）。

手动上传时：第 1 步选 `preview.html`；第 2 步按 `meta.json` 填（行业整站模板，分类「旅行」），封面选 `cover.webp`；第 3 步把 `prompt.md` 贴进提示词、`App.tsx` 贴进源码，语言 tsx，存为草稿。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 物种：非洲象，品牌 Tana Camps Expeditions | 物种：马赛长颈鹿，虚构品牌 Marula Field Journeys，全部文案重写 |
| Hero 大象抠图（单独一张透明 WebP） | 不引用任何素材文件：页面加载时在浏览器里用 canvas 把长颈鹿的头颈从天空里抠出来（按行取天空色、从边缘泛洪填充），叠在标题上方 |
| 圆形小照片、竖幅人像（原站图床） | Unsplash 照片 4 张 |
| 象头线描徽章 | 自己画的长颈鹿头颈线描徽章 |
| 锈色 #A86438 用于小号标签 | 小号文字改为 #8F5230（对比度 3.6:1 → 4.9:1），徽章线条保留 #A86438 |
| 字体 Bodoni Moda + Inter | 同名（Google Fonts），中文标题 Noto Serif SC、正文 Noto Sans SC |
| Hero 舞台在视口里垂直居中 | 舞台贴顶，Hero 恰好一屏高（用户要求每个模板铺满全屏），这样长颈鹿的头不会被裁掉 |
| 录屏模式 `?rec=1` | 不做（只用于原作者录视频） |

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| Hero 长颈鹿 | https://images.unsplash.com/photo-1566198672579-b8bc88c028fd | Unsplash License |
| 圆形照片 1（金合欢 + 夕照） | https://images.unsplash.com/photo-1523805009345-7448845a9e53 | Unsplash License |
| 圆形照片 2（灌木丛上三只长颈鹿） | https://images.unsplash.com/photo-1506865529340-f533fd39958b | Unsplash License |
| 竖幅人像（长颈鹿头部侧影） | https://images.unsplash.com/photo-1530824395616-b1ec7fac4aff | Unsplash License |

## 检查清单（spec 第五节）

- [x] 开场写明 React、Tailwind CSS v4、motion/react、lucide-react 和字体
- [x] Scene and scale、Global styles、每个区块 Layout / Style / Content / Motion、Interaction、Load、Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 所有文案逐字给出，素材写完整地址（must be exactly this URL）
- [x] 禁用形容词 0 处，原站域名 0 处
- [x] 中英切换：Language 一节给出完整中文字典

## 验收记录

- 质量关卡（`gate.mjs status`）：第 3 轮通过，结论 pass，线 live
- compare.js 最终得分（编译后的 preview.html，按序号计分）：100 / 100，三轮都是 100，量化达标；WARN 0 项。对比度调整记入 verdict.json：锈色 #a86438 → #8f5230（小号标签）
- 自动测试 12 项：三轮全部通过（含原创性比对：原站 5 段文字、4 张图片无重复）
- 独立评审（只看截图的新子代理）：第 1 轮 17/25，第 2 轮 18/25，第 3 轮 20/25（五项各 4 分）
  - 第 1 轮扣分：中文首屏标题在截图里发糊（切换语言时重播了入场模糊动画）、中文标题断行生硬、印章下方空白大、页面没有收尾、竖图裁切和冷色天空
  - 第 2 轮扣分：手机首屏标题被脖子挡住、印章下方空白、手机页脚链接折行、中文正文孤字、竖图白底、中文小标签过小
  - 第 3 轮扣分（未再修改）：手机首屏脖子仍压在标题区域、竖图下方留白、竖图天空偏冷、正文浅灰字号小
- 动效：原站滚动揭示 3 组 / 预览 4 组；主按钮（地图胶囊）有悬停
- 肉眼对照 1440×900 / 390×844：骨架、字号阶梯、色板与原站一致；物种、品牌、文案、图片全部换掉
- preview.html 外部请求：fonts.googleapis.com、fonts.gstatic.com、images.unsplash.com
- 禁用词计数：0；域名命中：仅本文件
- 品味检查：字体 Bodoni Moda / Inter（原站同款），照片 4 张 Unsplash，无占位

