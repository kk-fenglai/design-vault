# Lanternloop · Scanline Terminal AI Chat Page

来源:无外部网站。沿用库里已发布的落地页模板 `template-inbox/rig.ai-20261103/`(Lanternloop · 扫描线终端风 AI 安全落地页)的虚构品牌和视觉语言,手写的「内页」样板,第二期做「配套模板」关联时和它是现成一对。
生成:2026-12-05,手写样板(Inner Pages 第一期,见 `docs/specs/2026-12-05-inner-pages-design.md`)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **内页模板**,分类 **AI 对话**,标题 `Lanternloop · Scanline Terminal AI Chat Page` / `Lanternloop · 扫描线终端风 AI 对话页`,标签、简介中英两套照抄 `meta.json`;封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;点 **存为草稿**
4. 到 /admin/templates 打开草稿,在预览里点一遍:New check → 点建议 → 看逐字输出 → 点「Retest the search endpoint now」→ 出错 → Retry

## 页面结构

一屏应用,页面本身不滚动:左侧 272px 近黑侧栏(logo、蓝色切角「New check」、三组对话历史、底部用户条,可收成 64px 图标栏)→ 右侧顶栏(对话标题、search-api 标签、Runtime connected、EN / 中文)→ 对话区(唯一的滚动容器,内容列 760px 居中)→ 底部描边输入框。手机端侧栏变成 288px 抽屉。

## 状态覆盖(spec「States and data」五种 + 主流程)

| 状态 | 怎么进入 | 画面 |
|---|---|---|
| 空状态 | 侧栏「New check」 | logo + 「What should we check?」+ 2×2 建议卡片 |
| 加载中(思考) | 发送任意消息 | 三个跳动的点 + 按关键词变化的提示(900ms,复测 1400ms) |
| 正在输出 | 思考结束 | 每 14ms 一个字,蓝色方块光标;发送键变成「停止」 |
| 出错 | 消息里有 retest / 复测,或点第 4 张建议卡 | 红框错误块 + Retry;Retry 必定成功 |
| 数据很多 | 默认打开的「Injection in /search」8 条消息 | 只有对话区滚动;新回复自动贴底,往上翻时不打扰 |
| 停止 | 输出时点停止 | 保留已输出的部分 + 「Stopped」 |

回复按关键词匹配(复测 > 解释 > 验证 > 总结),都没命中时两条兜底回复轮流用。

## 替代说明

| 项目 | 本模板 |
|---|---|
| 视觉语言 | 照搬 Lanternloop 落地页:#151e1d 墨黑、#2981e0 电光蓝、2px 扫描线、切角按钮、1px 细线、Chivo Mono 小标 |
| 字体 | Plus Jakarta Sans 700(标题)、Instrument Sans(正文)、Chivo Mono(标签)、Noto Sans SC(中文),和落地页一致 |
| 切角按钮的悬停阴影 | 落地页用 `box-shadow`,但 `clip-path` 会把 box-shadow 裁掉;这里改成 `filter: drop-shadow(4px 4px 0 #e0dcd1)` + 位移 2px,效果相同 |
| 头像 | 不用照片:AI 头像是 logo,用户是首字母方块(和落地页的硬边风格一致) |
| 后端 | 无。回复、漏洞卡片、失败全部是文件里的预写数据 |

## 素材来源

| 位置 | 来源 |
|---|---|
| 全部图形 | 内联 SVG(logo)+ lucide 图标,无外部图片 |

## 检查清单(spec 第五节)

- [x] 开场写清了做什么、第一眼看到什么、技术栈(React + Tailwind v4 + motion/react + lucide-react)、素材政策(无图片)、字体
- [x] Scene and scale 写了参考视口 1440×900、列宽(272 / 64 / 760)、尺寸基准
- [x] 字体有 Google Fonts 链接,指定了 `--font-display` / `--font-sans` / `--font-mono`
- [x] 特殊效果都有可粘贴的 CSS:扫描线、切角、蓝按钮悬停、思考点、光标、细滚动条
- [x] 无外部素材,写明 "No images: everything is drawn in code"
- [x] 每个文字元素都有原文、字族字重、字号、字距、颜色
- [x] 每个动效有触发、时长、缓动(侧栏 240ms、消息 240ms、输出 14ms/字、思考 900 / 1400ms)
- [x] 图标写了 lucide 组件名和尺寸;logo 是完整 SVG
- [x] 点名实现手法:`setInterval` 逐字、`ResizeObserver` 贴底、`overflow-anchor: none`、`AnimatePresence` 抽屉、textarea 自动增高公式
- [x] 写了 Responsive 和 Reduced motion
- [x] States and data:数据类型、6 段对话逐字数据、回复库和匹配规则、五种状态、主流程脚本、本地状态
- [x] Design constraints 7 条禁令
- [x] Acceptance check 给了 1440×900 和 390×844,7 条,最后一条是没有真实品牌
- [x] 没有形容词、相对引用、二选一(禁用词计数 0)
- [x] App.tsx 和 preview.html 只按 prompt.md 写;写的过程中发现提示词缺的两处(贴底要 `ResizeObserver`、滚动方向判断)先补进提示词再改代码

## 验收记录(2026-12-05)

- 提示词自检:禁用词 0;来源域名 0;二级标题 15 节;Scene and scale / States and data / Design constraints / Acceptance check 都在;无数字的节:无;中文字典 80 条,JSON 可解析
- Playwright(playwright-core + 本机 Chromium,脚本在会话 scratchpad `verify/verify-chat.mjs`)对 preview.html 跑 35 项,**35 / 35 通过**:
  - 1440×900:侧栏 272px;长对话打开时贴底、页面本身不滚动;New check → 空状态标题和 4 张建议;点「Why is LL-2041 exploitable?」→ 思考提示出现、发送键禁用 → 停止键和光标出现,0.5 秒内文字从 61 字增到 103 字 → 输出完才出现 LL-2041 卡片,侧栏标题改成问题原文;输入 "retest it" → 「Starting the retest runner…」→ 错误块 + Retry,输入框仍可用 → Retry 后错误消失、复测回复逐字输出;输出中往上翻 400px 不会被拉回底部;停止后出现「Stopped」;折叠成 64px;切中文后 `<html lang="zh-CN">`、侧栏和预写消息都变成中文;无控制台错误
  - 390×844:侧栏隐藏、无横向溢出、语言开关可见;菜单打开抽屉(left 0),New check 后抽屉收回;建议卡片单列;点「Retest…」到错误态,中文文案正确、无溢出;无控制台错误
- 截图肉眼看过(只存 scratchpad,不在本目录):首屏、空状态、思考、输出、出错、折叠、中文、手机首屏 / 抽屉 / 中文出错
- 品味检查:字体沿用落地页的 Plus Jakarta Sans / Instrument Sans / Chivo Mono;无照片位,无占位色块
- preview.html 外部请求:cdn.tailwindcss.com、fonts.googleapis.com、fonts.gstatic.com(正文里的 `http://169.254.169.254/` 是回复文字,不是请求)
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp(31 KB)

## 未做 / 交给负责人

- **preview.html 仍用 Tailwind Play CDN**,没跑 `scripts/compile-preview.mjs` 预编译(本轮约定不跑构建);上传前在内存允许时跑一次可去掉 cdn.tailwindcss.com
- **App.tsx 没跑 tsc**(本轮约定由负责人统一类型检查)
- 没跑 compare.js:没有原站可对比
