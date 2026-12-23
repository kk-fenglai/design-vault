# Hourbook · Pocket Lesson Library with a Ring of Throwable 3D Booklets

来源：https://motionsites.ai/preview/book-library （实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-22，site-to-template（质量关卡 live 线）

## 上传

`gh workflow run upload-template.yml -f dir=hourbook-lesson-ring-20261222 -f track=live`（建草稿，不发布）。手动上传时：预览选 `preview.html`，封面选 `cover.webp`，其余按 `meta.json` 填，`prompt.md` 贴进提示词，`App.tsx` 贴进源码。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 设计书籍图书馆，12 张封面图 | 虚构的「一小时课本」Hourbook，12 个封面全部重做：8 个用 SVG 按规则生成（质数螺旋、二进制、拍频等），4 个用 Pexels 照片 |
| 字体 Inter / Inter Tight | 原站即此字体；中文 Noto Sans SC |
| 弱化文字色 #86827a（对比度 3.4:1） | #67635a，达到 WCAG AA |
| 顶部和角落的书会压在标志、搜索框和说明文字下面 | 靠近中间的书向上退出画面，角落文字不再和封面重叠 |
| 平铺视图里标题区整体缩小，筛选按钮跟着变小 | 只缩小标题，筛选按钮保持原尺寸 |
| 打开后只有一页简介 | 第一页有导语和三段 20 分钟的安排，页面底色随封面变化 |
| 手机上书压在标题两侧 | 上下两排，避开标题 |

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| Reading the Tide 封面 | Pexels 30902862（天玑 不器） | Pexels License |
| How Bridges Hold 封面 | Pexels 225675（Nikolaj Erema） | Pexels License |
| Moss, Up Close 封面 | Pexels 5993858 | Pexels License |
| Knots That Stay 封面 | Pexels 9945960（Claudio Mota） | Pexels License |

其余封面、图标和标志都由代码生成。

## 检查清单（spec 第五节）

- [x] 技术栈、参考视口、缩放方式、字体链接、全部 CSS 已写明
- [x] 每个区块写了位置、样式、逐字文案和动效；图片写了完整地址
- [x] Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 中英切换和完整中文字典；禁用形容词 0 处；原站域名只在本文件

## 验收记录

- 自动测试、compare.js 分数和每轮评审结果见 `verdict.json`（只由 gate.mjs 写）
- 页面和原站一样只有一屏，平铺、打开、搜索、已借等状态不在关卡截图里，另外截图用同一份评分表单独评审
- 原站动效参数直接从页面脚本读取；interaction-probe 在本机软件渲染下超时，没有使用
- 关卡外的检查：12 课的中英文断行（1440、1280、390）没有单字落行；拖动抛出、滚轮、方向键、Esc、“/” 搜索、借阅逐项实测通过；1280×720 到 2560×1440 一屏放得下
- 封面不用 `preserve-3d`：Chrome 排序跨窗口边缘的小册子时会漏画封面，每个面改为写完整变换
- preview.html 由 App.tsx 预渲染并打包，和源码是同一份实现
- 品味检查：字体 Inter Tight，照片 4 张 Pexels，其余封面为有内容依据的图形，无占位
