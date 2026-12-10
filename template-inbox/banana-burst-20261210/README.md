# Banana Burst · 点香蕉掉一堆香蕉

来源:Gemini 网页版空状态的「Nano Banana 3」彩蛋(gemini.google.com/app)。交互和动效参数照原站实测;代码自己写,物理用 Matter.js。**香蕉图是原站的真实图片**(按用户要求,2026-12-10),从 gstatic 下载放在 `assets/`,版权归 Google,只能自己看、学习用,**不能作为 Design Vault 模板公开上传**。要上传就得换回自己的素材。

状态:效果样例(含原站素材,不可公开上传),还不是 Design Vault 模板(没有 prompt.md、cover.webp、meta.json),没有提交。

## 文件

- `preview.html`:直接打开就能玩,图片用相对路径 `./assets/`。依赖 cdnjs 的 matter-js 0.20.0 和 Google Fonts
- `assets/`:原站的 6 张香蕉图(webp,约 450×336,共 128 KB):单根、一串(贴纸也用它)、切片、全剥、半剥,以及首屏用的 `bananas-new.webp`(本页没用)
- `assets/pineapple.webp`:卡通菠萝(粉黄渐变、小脸),用户 2026-12-10 提供的图,原图在 `tools/src/pineapple.png`(388×515,白底带粉色投影)。用 `tools/cutout` 抠成透明背景(参数 `22 0.22 3`:颜色容差 22、背景饱和度上限 0.22 以去掉粉色投影、羽化 3 轮),274×421 webp
- `tools/cutout.html` + `cutout.mjs`:抠图工具。从四条边往里漫水填充低饱和、和相邻像素颜色接近的背景;下半张图里不比背景亮、和该行背景色接近的像素也作为起点(去掉腿间、手臂和身体之间的封闭空隙);只保留最大的一块前景(去掉脚下阴影碎片);小于 800 像素的封闭背景块还原(保住牙缝);边缘羽化 2 轮。重跑:`node tools/cutout.mjs file://$PWD/tools/cutout.html file://$PWD/tools/src/pineapple.png assets/pineapple.webp 22 0.22 3`(需要 playwright-core 和 Chromium)
- `BananaBurst.tsx`:同样效果的 React 组件,依赖 `react`、`matter-js`(`npm i matter-js @types/matter-js`)、`lucide-react`、Tailwind v4;图片从 `/assets/` 读,把 `assets/` 放进项目的 public 目录

## 原站实测(2026-12-10,1440×900)

- 触发:点浮动的香蕉贴纸按钮(`cursor: pointer`),每点一次生成 8 个物体,从按钮中心附近出现
- 物体:5 种图(单根、一串、切片、半剥、全剥),宽 44–125px,随机水平翻转
- 出现动画:420ms,`cubic-bezier(.34, 1.56, .64, 1)`,scale .3 → .62(40%,不透明度到 1)→ 1
- 运动:先向上弹 30–55px,重力约 1570 px/s²,旋转约 ±1 rad,落到底部互相碰撞堆叠;左右有墙
- 堆积:不清除,点 9 次有 72 个
- 贴纸按钮的浮动:`translate3d(±10px, -26px) rotate(±2.5deg)`,5–7.4s,ease-in-out,alternate 无限循环
- 标题入场:translateY(10px) scale(.9) → 0,1.05s,`cubic-bezier(.25, .85, .35, 1)`,依次延迟 120 / 200 / 300ms

## 和原站不同的地方

- 加了上限:电脑 260 个、手机 120 个,超出时最早的淡出,防止手机卡顿。原站没有上限
- 手机上香蕉按屏宽缩小(最小 0.55 倍)
- 中间有搜索框(加号、输入框、麦克风;输入后变成发送键),按回车从搜索框上方喷出 8 根香蕉并清空输入。原站的输入框是真的提问,这里没有后端
- 香蕉旁边加了一个卡通菠萝贴纸,一起压在搜索框上沿,浮动周期 5.8s、方向和香蕉相反。点它掉 8 个菠萝,宽 40–74px,碰撞按圆角矩形;按回车掉的是香蕉和菠萝混合
- 加了「清空香蕉」按钮、香蕉计数和 EN / 中文切换
- 每根香蕉随机挑一个落点(屏宽 6%–94%),按落点给横向速度(上限 ±16 px/帧),让香蕉铺满整个地面。原站横向速度小,底部本来就有开场动画留下的一层香蕉
- 没做原站的开场:香蕉从天而降铺满底部、照片卡片散开
