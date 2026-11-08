# Cogwright Labs · Hairline Grid FAQ with Notched Toggles

来源:https://labs.chaingpt.org/(仅记录出处;本模板按其「FAQ」区块的视觉语言重建,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template 批量功能区模式(brief 指定两块,不勾选;云端会话,用 playwright-core 直跑探针代替 Playwright MCP)

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 **功能区模板**,分类 **FAQ**,标题 `Cogwright Labs · Hairline Grid FAQ with Notched Toggles` / `Cogwright Labs · 细线网格 FAQ 与切角按钮`,标签和简介中英两版见 meta.json;封面选 `cover.webp`
3. 第 3 步:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码正常再发布

## 这一块是什么

#e4e4e4 格纸底,1320px 宽、左右 1px #9e9e9e 竖线。头部 182px 一行三格(1fr / 1fr / 2fr):左格 #f6f6f6 底居中 72px 像素字「FAQ」;中格右侧是 182px 宽的方框,四角 8px 角标(上两角 #bebebe、下两角 #0e0e0e),里面一个 CSS 画的三管交叉小物件;右格居中放 8px 黑方块 + 22px 眉题「Questions We Hear Most」和 14px #636363 副标。下面 7 行问题,每行 90px + 1px 灰线:左侧 44px 内边距的 18px 等宽问题,右侧 50×50 的 #ff7120 方块,左上和右下各切掉 10px 斜角,中间深色 24px 加号;点开后加号旋转 180° 变减号,答案(18px / 1.4 / #636363)在问题下展开(0.5s),同一时间只开一行。头部三格滚动到视口 92% 时依次淡入。EN / 中文 开关在区块右上角(手机端在区块上方右侧)。手机端头部两格(FAQ + 方形小物件)、副标隐藏,问题 12px,橙色方块 28px。

## 和初筛描述的差异

- 序号对上:桌面整页采集仍是 **#9**(roleGuess faq);手机端是 **#7**
- 初筛写橙色 #ff5a10、右上角斜切、白色「+」:实测是 **#ff7120**,clip-path 切的是**左上和右下**两个角,加号是**深色**(放大截图确认),按实测做
- 初筛写行间灰线 #cfcfcf:实测行线和描边是 #9e9e9e(装饰角标 #bebebe),按实测做
- 原站中格的 3D 小物是渲染图片,按 brief 换成 CSS 画的三根圆角管(两端空心)
- 原站左上角伸出的小 X 角标(手机端可见)没做

## 替代说明

| 原站 | 本模板 |
|---|---|
| LabsAmiga 像素 / 方格显示字(自托管) | Pixelify Sans 500(Google Fonts),字距 -0.06em;中文「常见问题」用 ZCOOL QingKe HuangYou(字体表「粗体展示、海报」行),桌面 58px / 手机 32px,保证四个字放进同一格 |
| RobotoMono(自托管) | Roboto Mono 400(Google Fonts,同一开源字体);中文正文 Noto Sans SC |
| 3D 渲染小物图片 | CSS 三管交叉物件(#f6f6f6 管身、#bebebe 描边、#e4e4e4 空心端) |
| 加号 / 减号图片 | lucide `Plus` / `Minus`(24,strokeWidth 1.5) |
| 原站问答文案 | 全部自写英文 + 中文,题材换成硬件 / 机器人孵化器,虚构品牌 Cogwright Labs |

## 素材来源

| 位置 | 来源 | 作者 / 许可 |
|---|---|---|
| 无图片、无视频 | — | 小物件是 CSS,图标是 lucide |

## 检查清单

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量(`--font-sans`、`--font-display`)
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(notch、reveal、jack 全文)
- [x] 每个素材位置都有完整地址或明确的占位说明(本块无外部图片 / 视频,插画和字标都是内联 SVG / CSS,已写明)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(淡入 0.6s / 间隔 0.08s / 触发点 92%;答案展开 0.5s ease-out;图标旋转 0.3s)
- [x] 所有图标都写了 lucide 组件名和尺寸(Plus、Minus,size 24,strokeWidth 1.5)
- [x] logo 是完整 SVG 代码(本块没有 logo;小物件给了完整 CSS)
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0,域名命中 0,编号段落 8 个)
- [x] 不看任何截图,仅凭文字就能还原页面(App.tsx 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(编译后的 preview.html,按序号,未用 `--map`):**100 / 100(24 / 24),量化达标**
  - 计分轮次:第 1 轮 100;编译后 100
- 原站数据按 verify.md「功能区模式」裁成这一块(另存 desktop-faq.json / mobile-faq.json):`sections` 只留桌面 #9 / 手机 #7;`nav` 改成 `{ "present": false }`;色板、文字色、强调色、圆角、阴影、渐变改成用 extract.js 同一算法只在这一块里量的结果(底色 #e4e4e4 / #f6f6f6 / #ff7120 / #000000,文字 #636363 / #0e0e0e,强调色为空:本块没有实底的 a / button,橙色方块是 div;最常用圆角「14px 3px 16px」来自原站 3D 小物图层,compare.js 按数字解析把它当成大圆角,预览最常用的是小物件管身的 9999px);`tokens.type` 里 h2 = 「FAQ」72px / 400,h3 = 眉题 22px / 400,body = 答案 18px / 400,h1 / h4 / small / button 本块没有,设 null;按钮组为空;页面总高改为本块 819 + 上下 10vh = 999。容器宽度保留整页的 1320px(这一块本身 1320 宽);预览量到的是答案段落的 max-width 1230px,在 ±12% 内
- 未比较项手量:原站问题 18px / 预览 18px,行高 90 + 1 两边一致,问题 x = 44 内边距一致;橙色方块 50×50、右内边距 44px、切角 10px 两边一致;头部 182px、三格 331 / 330 / 659 两边一致;区块高 819 / 819
- 宽屏(只量不改):原站按视口等比放大,1920 时宽 1768、FAQ 字 90px、问题 22.5px、方块 62px;2560 时宽 2368、FAQ 114px、问题 28.5px、方块 78px。预览 1920 / 2560 保持 1320 宽居中、72px / 18px / 50px。属于已知差异
- 交互:点第 2 行 → aria-expanded true、行高 91 → 199,加号变减号并旋转;再点收起回 91;点另一行时前一行自动收起;语言切换中英来回正常,`<html lang>` 同步
- i18n-check:1440 / 390 × en / zh 全部通过(放行 Cogwright、CNC);中文桌面和手机截图看过(含展开一行),无重叠和难看断行
- 动效:原站这一块头部 3 个元素滚动时从透明到可见(无位移,ScrollTrigger「top 92%」);预览照做
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com;编译后无 cdn.tailwindcss.com,无原站域名
- 封面:1440×900、2 倍像素截图 → 1200×750 webp,整块都在首屏内;脚本 make-cover.mjs 依赖本机 Chrome,云端会话里改用同参数的 playwright-core 截图
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture 本站目录,交接前整目录删除
