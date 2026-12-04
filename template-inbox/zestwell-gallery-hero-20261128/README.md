# Zestwell · Citrus Season 3D Gallery Hero

来源:从同一天做的整站模板 `zestwell-citrus-gallery-20261128`(用户粘贴的提示词「Zestwell — Citrus Season: recreation prompt」)里只取首屏。素材是同一位 Higgsfield 作者(`user_38xzZboKViGWJOttwIXH07lWA1P`)的拼图,外链 `images.higgs.ai` 代理地址。没有原站可对照,没有 compare.js 分数。
生成:2026-11-28

## 上传

运行 GitHub Actions 的「Upload template」工作流,输入 `zestwell-gallery-hero-20261128`,建成草稿。功能区模板 · Hero 首屏。源码语言 html:`App.html` 和 `preview.html` 是同一个文件。封面是 1440×900 首屏(入场动画播完后),2 倍像素缩到 1200×750。

## 和整站版的差别(都已写进 prompt.md)

1. 去掉顶栏(一个功能区模板只放一种功能,Hero 不带导航)、商品页、列表、购物袋抽屉、GALLERY / LIST 切换和「打开这幅版画」药丸
2. 点已聚焦的画什么都不做(整站版是打开商品页);聚焦时提示第一行改成「Click another painting to move on / 点另一幅画，继续往前看」
3. 「Enter the collection →」链接指向 `#collection`,接入网站时换成真实地址
4. 整体是一个 `section.hero`(100svh),画布和文字都在里面绝对定位;离开视口时停止渲染,方向键只在首屏可见时生效
5. EN / 中文 切换放在右上角(电脑 top 20u / right 27u,手机 16px);字典 22 条;中文用 Noto Serif SC

接入长页面时注意:滚轮在首屏上是「往前走」,不会滚动页面(整站版的设计如此);需要页面能往下滚时,可以只保留拖动和箭头。

## 验收记录(本机 Chromium 无头,SwiftShader WebGL)

- 电脑 1440×900:首屏走廊、两墙版画和标签正常;点右侧 Grapefruit Halves 后聚焦,提示换成聚焦文案;Esc 退回;滚轮往下 600 后沿走廊前进;控制台无报错
- 手机 390×844(中文):两行「柑橘时节」、左下箭头、右上切换;点茶杯那幅聚焦,Esc 退回
- 两种宽度都没有横向溢出,没有小于 11px 的文字
