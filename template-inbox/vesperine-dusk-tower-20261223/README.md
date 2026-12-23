# Vesperine · Dusk Tower as a Letter, Scroll Back Through the Window

来源：https://motionsites.ai/preview/skyline-homes （「Real estate」分类的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-23，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=vesperine-dusk-tower-20261223 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.zip`（带 `assets/`），封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 房产中介的品牌和文案 | 虚构的住宅塔楼 Vesperine，文案全部重写 |
| AI 生成的城市图和视频 | 一张真实的黄昏城市照片，加黄昏渐变 |
| 高楼压在完整单词前面 | 高楼站进单词的空位，成为字母 I；中文是「云端▮灯火里」 |
| 男子站在窗前的房间图 | 自己渲染的房间：扶手椅、边几、落地灯，玻璃处透明 |
| 四张卡片从两侧飞入 | 窗边的文字章节、四套房源、看房预约，从舞台上滑过 |
| Poppins | Outfit（原站标题即此字体），手写体 Pinyon Script 相同 |

## 素材来源

| 位置 | 来源 |
|---|---|
| 黄昏城市与塔楼 | https://www.pexels.com/photo/new-york-city-skyline-at-dusk-urban-view-29580335/ （Pexels License） |
| 四套房源 | https://www.pexels.com/photo/interior-of-an-apartment-18470967/ 、https://www.pexels.com/photo/minimalist-interior-of-an-apartment-19399818/ 、https://www.pexels.com/photo/a-modern-living-room-20259352/ 、https://www.pexels.com/photo/contemporary-living-room-with-urban-view-39829383/ （Pexels License） |
| 房间 `assets/room-*.webp` | 自写光线追踪程序渲染；`still-*.webp` 是本页面自己的截图 |

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放公式、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片给出完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- 舞台固定、画面随滚动变化，关卡截图只拍得到首屏，中间几屏另请评审看过
- 中文字体：标题和正文 Noto Sans SC（中性无衬线气质），手写体一行用 Noto Serif SC
