# Nettle · Glowing Jellyfish Private Treasury Landing Page

来源：https://motionsites.ai/preview/aurex-finance （motionsites.ai「Finance & crypto」分类里的 Lumen 设计的实时页面；仅记录出处，本模板为按其视觉语言重建的原创实现，不含对方的代码、文案或素材）
生成：2026-12-21，site-to-template（质量关卡 live 线）

## 上传

走「Upload template」工作流：`gh workflow run upload-template.yml -f dir=nettle-jellyfish-treasury-20261221 -f track=live`（建草稿，不发布）。

手动上传时：第 1 步选 `preview.html`；第 2 步按 `meta.json` 填（行业整站模板，分类「金融科技」），封面选 `cover.webp`；第 3 步把 `prompt.md` 贴进提示词、`App.tsx` 贴进源码，语言 tsx，存为草稿。

## 替代说明

| 原站 | 本模板 |
|---|---|
| 主视觉：循环播放的发光花朵视频 | 不引用视频：自己写的 WebGL，三只半透明水母实时搏动、漂游 |
| 品牌、加密银行文案 | 虚构私人财库 Nettle，全部文案重写，标注把投资组合讲成水母的身体结构 |
| 标题字体 Graphik LCG（商业字体） | Manrope（Google Fonts），字距 −0.03em；正文 Manrope 与原站同款；中文 Noto Sans SC 400（中性无衬线，金融） |
| 导航项是没有行为的文字 | 真正的按钮，点击切换右下角说明卡（原站没有，属于新增） |
| 手机端隐藏说明卡 | 手机端保留说明卡，按钮通栏 |
| 1800px 以上标题仍是 68px | 88px，配合放大的主视觉铺满大屏 |

## 颜色调整

- 标注说明文字：白 50% → 白 62%，字号 11px → 12px（对比度约 5.3:1 → 8:1）。其他颜色没有改动。

## 素材来源

没有外部图片或视频，主视觉全部由代码绘制。

## 检查清单（spec 第五节）

- [x] 开场写明 React、Tailwind CSS v4、motion/react、lucide-react、字体和素材政策
- [x] Scene and scale、Global styles、各区块 Layout / Style / Content / Motion、Interaction、Load、Responsive、Reduced motion、Design constraints、Acceptance check 齐全
- [x] 文案逐字给出；WebGL 模块全文给出
- [x] 禁用形容词 0 处，原站域名 0 处
- [x] 中英切换：Language 一节给出完整中文字典

## 验收记录

- 结论、三项分数和每一轮的结果见 `verdict.json`（只由 gate.mjs 写）
- 开发中 compare.js 有过一条 WARN（手机端列数）：先收紧了手机导航右侧，再把关闭的手机菜单改成真正隐藏（visibility: hidden，和原站做法一致），没有用 `--map`
- 未比较项：h2、h3、small、次按钮，原站都没有
- 原站没有滚动揭示、指针交互、平滑滚动，本模板也没有
- 预览外部请求：fonts.googleapis.com、fonts.gstatic.com
- 帧率低时先把像素比降到 1，再限制到 15 帧，还跟不上就停在当前画面
- compare.js 最终得分（编译后的 preview.html，按序号计分）：100 / 100，WARN 0 项
- 自动测试 12 项全部通过。原创性一项里，脚本只能看到原站外层页面，所以另外拿保存下来的原站页面逐条比对过文案：相同的只有编号 01.–04.
- 独立评审（只看截图的新子代理）：第 1 轮 20/25（字体 4、留白 4、图片 5、统一 4、细节 3）。扣分未再修改：标注说明字偏小偏暗、「The bell」标注离标题近且引线起点离文字约 100px、「The pulse」方框里内容少、Harbour 标签是圆角（原站如此）
- 人工检查：390、768、1024、1280、1440、1920、2560 宽度都看过截图；手机菜单打开、选择、Esc 关闭，桌面切换说明卡均正常；中文在 390、1280、1440 看过，无孤字和重叠
- 品味检查：字体 Manrope，主视觉为代码绘制（原站同位置是生成的视频插画），无占位
