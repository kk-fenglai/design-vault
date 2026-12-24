# Halden · Torn-Paper Sky WebGL CRM Landing

来源：用户 2026-12-20 粘贴的设计提示词「Sky Tear — CRM landing page with a cursor-torn paper sky」。不是 site-to-template 抽取，没有原站可对照，所以没有 compare.js 分数。
生成：2026-12-20

## 上传

确认后提交本目录，运行 GitHub Actions 的「Upload template」工作流，输入 `halden-sky-tear-crm-20261220`，建成草稿。

- **分类：** 行业整站模板 · SaaS（销售 CRM）。
- **源码和预览：** 语言 html。`App.html` 和 `preview.html` 是同一个文件（单个 HTML、原生 CSS / JS、一段手写 WebGL 着色器，没有库，没有构建步骤），不打 `preview.zip`。
- **封面：** `cover.webp`，首屏 1440×900 截图（撕口已打开、手已到位），已按全屏版本重截。

## 和原提示词的差别（都已写进 prompt.md）

1. 加了 EN / 中文 切换：顶栏右侧「Contact Sales」前；480px 以下放在「Contact Sales」按钮下面。中文标题用 Noto Serif SC，正文用 Noto Sans SC。
2. 菜单按钮原文只说了样式，这里让它展开一个白色下拉：Features、Contact Sales。
3. 原文没给的数值都补上了，写进 prompt.md：噪声函数、撕口半径公式、手的阴影偏移、夜空撕线的斜率 0.07、Logo 字形等。
4. 手机上撕纸：`touch-action: pan-y`，横向拖动会撕，竖向拖动照常滚动页面，点一下会撕一个大洞。原文写的是「触摸拖动同样撕纸」；如果整块首屏都拦截触摸，手机上就没法在首屏上滚动页面，所以取了这个折中。
5. 品牌 Logo 盒子加了 `flex: none`，不然 390px 宽时被压缩，菜单按钮会盖住「Halden」。
6. **全屏自适应（用户 2026-12-20 要求）：** 原提示词是最宽 1480px、居中在灰色背景上，首屏高 `clamp(440px, 46.6vw, 100svh − 12px)`。现在去掉宽度上限和灰色背景，首屏改成正好一屏高（`100svh`，最少 440px），左右贴边；下面的区块保留 6px 白边。任何屏幕上都铺满整个窗口。
7. **没有去处的链接（2026-12-24）：** 删掉了 Sign In、Privacy、Terms、Status，模板里没有这些页面。夜空带的「Contact Sales」打开 `mailto:sales@halden.example`，这是占位邮箱，换成自己的。

## 验收记录（本机 Chromium 无头，软件 WebGL）

- 电脑 1440×900：撕口约 270×315px，眼睛在撕口里，手指垂到撕口下沿外，纸边白毛边、外圈压暗、手的阴影都在；控制台无报错，无横向溢出。
- 动画（760×520，约 5.7 fps）：25 秒后撕口完全打开；鼠标从左往右划过，撕出一串毛边小洞并和主撕口连起来；滚到夜空带后，撕线从右侧扫入，停在约 59% 处，左边白云、右边星空。功能标签自动从 Outreach 切到 Automation。
- 中文：`i18n-check.mjs`（`--allow` 品牌名、CRM、七个虚构 Logo）1440 / 390 的英文、中文全部通过；中文功能标题不再单字成行。
- 手机 390×844：顶栏 Logo 盒子、Contact Sales、语言切换不重叠；功能区图片在上、标签和列表在下。
- 外部请求只有 fonts.googleapis.com、fonts.gstatic.com、images.higgs.ai。
- 未测：真机 GPU 上的帧率；本机只有软件渲染。

## 待定

- **图片版权。** 七张图都是提示词里给的 images.higgs.ai 外链（motionsites 作者账号下的 AI 生成图），模板直接引用，没有下载到本库。能不能公开用在 Design Vault 上，请站长确认；如果要换，提示词和源码里的地址一起改。
- **图片托管。** 外链挂了模板就只剩 CSS 背景色和占位图，着色器会回退成整张天空图（如果连占位图都挂了，就是空白）。
