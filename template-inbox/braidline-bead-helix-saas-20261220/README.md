# Braidline · Bead-Helix 3D Data-Sync SaaS Landing

来源:https://motionsites.ai/design/data-relay(motionsites「SaaS & tech」分类里的 Mobius 设计;仅记录出处。本模板按其视觉语言重建,是原创实现,不含对方的代码、文案或素材)
生成:2026-12-20,site-to-template(每日模板任务)

## 参考来源说明

这个设计在 motionsites 上没有可访问的线上页面,只有一段 6 秒的预览录屏(单屏,1468×1080),提示词需要付费。所以本次按 skill「用户给的是截图而不是网址」的分支做:

- 没有原站 DOM,跳过 extract.js / scroll-probe / compare.js,**没有 compare.js 分数**;design-map.json 里的数值是从录屏帧读出并换算到 1440 宽的估计值
- 录屏只覆盖首屏(顶栏 + Hero + 四列功能条)。下面的三步流程、数据带、数据源网格、价格表、行动号召、页脚是按同一套视觉语言(细线网格、直角、单一蓝色、等宽小标签)新设计的,让它成为完整的 SaaS 整站
- 原站 3D 串珠雕塑是预渲染素材;这里用 Three.js 程序化重建(InstancedMesh,2 股 × 20 根 × 76 颗珠子),并加了珠子沿螺旋流动、指针倾斜、悬停反色(录屏里能看到浅底黑珠 ↔ 深底白珠的切换)

## 上传

本模板由每日任务用 GitHub Actions「Upload template」工作流建成**草稿**(不发布)。手动上传时:

1. /admin/upload → 单个模板 → 第 1 步选 **HTML 文件** `preview.html`
2. 第 2 步按 `meta.json` 填:类型 行业整站模板,分类 SaaS,中英标题 / 简介 / 标签;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进设计提示词,`App.tsx` 贴进源码,语言 tsx,存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 参考 | 本模板 |
|---|---|
| 品牌 Mobius、全部文案 | 虚构品牌 Braidline,文案全部重写(数据同步主题) |
| 新怪诞无衬线 + 等宽标签 | Geist 400/500/600 + Geist Mono 400/500(Google Fonts);中文 Noto Sans SC 400/600(中性无衬线 · SaaS 行) |
| 预渲染的 3D 串珠雕塑 | Three.js 0.169 程序化重建,RoomEnvironment 反射 + 一盏平行光 |
| 功能条里的真实数据库名 | 改成通用类型(关系型数据库、文档数据库……),页面不出现真实品牌 |

## 素材来源

| 位置 | 来源 | 许可 |
|---|---|---|
| Hero 3D 面板 | 代码生成(Three.js) | 原创 |

没有图片、视频文件。外部请求只有 fonts.googleapis.com、fonts.gstatic.com、cdn.jsdelivr.net(three 0.169)。

## 检查清单

- [x] 开场列出全部依赖:React、Tailwind v4、motion/react、lucide-react、three 0.169(含 RoomEnvironment)
- [x] Scene and scale / Global styles / 每区块 Layout·Style·Content·Motion / Interaction / Load / Responsive / Reduced motion / Design constraints / Acceptance check 齐全(20 节)
- [x] 形容词计数 0;对方域名在 prompt.md 中 0 次
- [x] 每个文字元素写了字号、字重、字距、行高、颜色;3D 写了相机、灯光、材质、几何、运动公式
- [x] Design constraints 来自 design-map 的克制项(无阴影、无圆角、只一种蓝、只有一个视觉元素)
- [x] 中文字典在 prompt.md「Language」一节,App.tsx 和 preview.html 共用同一份(preview 由 prompt.md 的字典注入)

## 验收记录

- compare.js:不适用(参考是录屏,没有原站 DOM 可比)
- i18n-check.mjs(编译后的 preview.html,`--allow "Braidline,CRM,EN,SaaS,Webhook,Inc"`):1440 / 390 的 en、zh 全部通过
- App.tsx:`tsc --noEmit --strict` 0 错误(three 0.169 + @types/three);用 esbuild 打包后在 Chromium 里渲染,7 个 section、canvas 正常,切中文后 `<html lang="zh-CN">`、标题两行,无控制台错误
- preview.html:1440×900 和 390×844 无横向滚动、无控制台错误;中文首屏标题两行;悬停 3D 面板反色正常
- 性能:3040 个实例、球体 12×8 段、DPR 上限 1.5;面板离屏时不渲染;减少动态效果时只在尺寸或反色变化时渲染。无 GPU 的软件渲染下只有约 1.5 fps(这也是 make-cover 用「减少动态效果」截图的原因),有 GPU 的设备不受影响
- 封面 cover.webp:make-cover.mjs 截首屏 1200×750,珠子停在 t=0
- 原站截帧只放在会话 scratchpad,已删除;输出目录不含参考素材
