# Kindred · Dot-Matrix Hands Hero

来源:用户粘贴的设计提示词「Kindred — Dot-Matrix Hands Hero (exact recreation prompt)」。手部素材图和 VirtualFit、Novu London 是同一位 Higgsfield 作者(`user_38xzZboKViGWJOttwIXH07lWA1P`),按用户 2026-11-22 对该作者素材的决定:可免费使用,暂时外链原地址。不是 site-to-template 抽取,没有原站可对照打分。
生成:2026-11-22

## 上传

用户确认 Artifact 预览后,运行 GitHub Actions 的「Upload template」工作流,输入 `kindred-dot-hands-hero-20261122`。功能区模板 · Hero 首屏。源码语言 html:`App.html` 和 `preview.html` 是同一个文件。

## 和原提示词的差别(都已写进 prompt.md)

1. 加了 EN / 中文 切换(第 3.1、5、6 节):放在导航 Company 和 Sign In 之间,手机上和 Sign In 一起保留;字典 13 条;中文用 Noto Sans SC(和 Inter 同属中性无衬线)
2. 减少动态效果时只画 t=0 一帧,不跑循环(第 4.7 节),原文没写
3. 所有点合进一条路径、最后填充一次(第 4.1 节),原文是逐个画圆;观感相同,少很多绘制调用
4. 两个环形图标(Velora、Quanta)加 `fill-rule="evenodd"`,否则中间的环会被填实

## 素材

手部拼图外链 `images.higgs.ai`(带 `access-control-allow-origin: *`,`crossOrigin="anonymous"` 加载后 getImageData 不报错)。原作者删图后画布全空,只剩文字和按钮。

## 验收记录(本机 Chromium 无头,按线上 `/files` 的 CSP `sandbox allow-scripts` 起本地服务测)

- 1440×900:网格 205×63 点;本机无显卡,每帧 15ms(30 帧平均);控制台无报错,画布没有被跨域污染
- 用 `__render(t)` 定格检查:t=0 两只指向的手;t=3.2 右手正在溶解成张开的手;t=8 两只都是张开的手;各帧手指尖在按钮两侧淡出、不碰到文字
- 中文:导航、标题、副标题、按钮都切成中文
- 手机 390×844:导航只剩品牌、语言切换、Sign In;手在按钮下方;横向无溢出(scrollWidth 390)
- 减少动态效果:画布只画一帧,800ms 后内容不变
- 封面:make-cover.mjs 截 1440×900 首屏 → 1200×750 webp
