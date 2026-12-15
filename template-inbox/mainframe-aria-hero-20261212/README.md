# Mainframe · Mouse-Scrubbed Video Creative Agency Landing

来源：用户粘贴的设计提示词「Mainframe creative agency hero」（原文要求 React + Vite + Tailwind）。不是 site-to-template 抽取，没有原站可对照，所以没有 compare.js 分数。
生成：2026-12-12

## 上传

运行 GitHub Actions 的「Upload template」工作流，输入 `mainframe-aria-hero-20261212`，建成草稿。

- **分类：** 行业整站模板 · 作品集（单屏落地页，带顶栏，和 Velto Studio 一样归作品集）。
- **源码和预览：** 语言 html。`App.html` 和 `preview.html` 是同一个文件。视频走 CloudFront 外链，字体走 onlinewebfonts 外链，中文兜底 Noto Sans SC。不打 `preview.zip`。
- **封面：** 还没有。见下方「待定」。

## 和原提示词的差别（都已写进 prompt.md）

1. 改成单个 HTML 文件、原生 JS，不用 React / Vite / Tailwind，和库里其他粘贴提示词模板一致。Tailwind 类名都换成了对应的 CSS 数值。
2. 加了 EN / 中文 切换：电脑在顶栏右侧「Get in touch」前，手机在菜单底部。切换后打字机重新打一遍中文。
3. 鼠标拖动改用 `pointermove`，手机上手指左右滑动也能拖视频；`pointerdown` 重置起点。
4. 视频加载元数据后先跳到 0.001 秒，iOS Safari 才会显示第一帧。
5. 复制邮箱后标签显示「Copied / 已复制」1.4 秒。
6. 减少动态效果时打字机直接显示整句，胶囊不做过渡。

## 验收记录（本机 Chromium 无头）

- 电脑 1440×900：文案块在 x 40、y 316–584，垂直居中。400ms 时胶囊已显示（不等打字），约 4.1 秒整句打完、光标消失。没有横向溢出，控制台无报错。
- 拖动：原视频是 HEVC，本机无头 Chromium 解不了，所以换成一段 4 秒 VP9 测试片验证逻辑。右移 720px 到 1.6 秒（预期 0.4 × 4），左移 360px 回到 0.8 秒，向左扫到底停在 0。
- 中文：顶栏、引言、打字机、胶囊、复制标签都换成中文。
- 手机 390×844：文案在底部，汉堡变 X，全屏黑色菜单淡入。
- 未测：原视频本身的拖动流畅度（需要能解 HEVC 的浏览器）。

## 待定

- **视频是 HEVC（H.265）。** Safari 和 Mac / Windows 上的 Chrome、Edge 一般能放；Linux 上的 Chrome、部分 Firefox 和安卓机放不了，背景就是黑的。可以另转一份 H.264 作为第二个 `<source>`，本机没有能解 HEVC 的 ffmpeg。
- **字体版权。** Helvetica Now Display 是 Monotype 的商业字体，onlinewebfonts 的托管不代表授权。
- **封面。** 本机截不到视频画面，需要在能放 HEVC 的浏览器里截一张 1440×900。
