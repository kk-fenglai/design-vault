# Furrow Commons · Green Poster Plus-Sign FAQ

来源:https://kyivcc.de/(仅记录出处;本模板为按其视觉语言重建的原创实现,不含对方的代码、文案或素材)
生成:2026-11-08,site-to-template(批量功能区模式,只做 FAQ 一块)

原站区块:初筛 #6 FAQ = 桌面采集 #6(`faq__list`,top 4623,高 981,1 列)、手机采集 #8(高 636),和描述一致。
题材替换:原站是大麻会员社,本模板换成虚构的社区花园会员社 Furrow Commons,问题围绕谁能加入 / 费用 / 工具种子 / 何时开始 / 能否带朋友 / 怎么联系,文案全部重写。

## 上传步骤(Design Vault 后台 /admin/upload → 单个模板)

1. 第 1 步「网站来源」选 **HTML 文件**,选 `preview.html`
2. 第 2 步「基本信息」按 `meta.json` 填:类型 功能区模板,分类 FAQ,标题(中英)、标签(中英)、简介(中英);封面选 `cover.webp`
3. 第 3 步「提示词与源码」:`prompt.md` 贴进「设计提示词」,`App.tsx` 贴进「源码」,语言选 tsx;存为草稿
4. 到 /admin/templates 打开草稿,看预览、提示词、源码三个标签页都正常再发布

## 替代说明

| 原站 | 本模板 |
|---|---|
| 问题字体 KTF Concrete 700(商业字体) | Archivo 900,`font-stretch: 80%`,大写(Google Fonts,带 wdth 轴) |
| 答案字体 Arial Black 900(系统字体,Linux / Android 上没有) | Archivo 900,`font-stretch: 112%`;字距由原站 -1.5px 改为 -0.0694vw(≈ -1px @1440),原值套在较窄的 Archivo 上字母会粘连 |
| 中文 | 无;按 SKILL 气质表「粗体展示、海报」一行用 Noto Sans SC 900(问题)/ 700(答案),中文问题行高 1.3、`text-wrap: pretty`,手机端中文问题 7.4vw 防止孤字 |
| 加号 SVG | 自己画的同比例实心加号(80×80 viewBox) |
| jQuery slideDown / slideUp(≈0.45s) | CSS `grid-template-rows: 0fr → 1fr` 0.45s ease-in-out |
| 无语言开关 | 右上角黑描边小胶囊 EN / 中文(`data-s2t-ignore`) |

采到并照搬的参数(全部按 vw):问题 4.8611vw / 行高 0.9(≤1200px:8.5333vw / 行高 1);加号 5.5556vw(8vw);问题与加号间距 1.3889vw(2.4vw);条目间距 4.1667vw(5.3333vw);答案 2.0833vw / 行高 1、宽 61.8vw(5.3333vw / 1.18、右侧留 10.4vw);块内边距 2.7778vw(5.3333 / 2.6667 / 5.8667 / 3.2vw);断点 1200px;加号展开转 45° 0.5s;单开手风琴(打开一条会收起另一条);桌面悬停整行时加号变白 0.3s。原站色值 #347e3d(brief 估的 #3a8a3f 以采集值为准)。

## 素材来源

无图片、无视频;唯一图形是内联 SVG 加号。

## 检查清单(spec 第五节)

- [x] 开场列出了全部依赖库(React、Tailwind CSS v4、motion/react、lucide-react;本块实际不用 lucide 图标,提示词写明了)
- [x] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [x] 每个特殊视觉效果都有可直接粘贴的 CSS(手风琴、加号旋转、悬停变白、语言胶囊、中文覆盖)
- [x] 每个素材位置都有明确说明(无外部素材,纯色背景)
- [x] 每个区块都有容器类名、布局类名、内容原文
- [x] 所有动画都有具体参数(0.45s ease-in-out / 0.5s ease / 0.3s ease)
- [x] 图标:加号给了完整 SVG;没有 lucide 图标
- [x] logo:本块没有 logo
- [x] 全文没有形容词式描述、没有相对引用、没有二选一(禁用词计数 0)
- [x] 不看截图仅凭文字可还原(App.tsx / preview.html 只按 prompt.md 写)

## 验收记录

- compare.js 最终得分(**编译后**的 preview.html,按序号,未用 `--map`):**100 / 100,量化达标**(13 / 13 项 PASS:页面背景 #347e3d、背景色 #347e3d、文字色 #000000、容器 1360px、页面总高 1241 / 1234、区块数 1、角色 faq、列数 1、高度 981 / 918、动效有、无阴影、无渐变、手机端导航)。编译前同为 100;只改了一轮字形(字宽 / 字距)和一轮中文手机断行,没有为分数改结构
- 原站数据按 verify.md「功能区模式」裁成这一块:在原站页面里把 FAQ 以外的兄弟区块(hero / community / quality / membership / apply / footer / cookie 条)隐藏后重跑 extract.js(桌面、手机各一次),得到只属于这一块的数据;`nav` 设 `{ "present": false }`;页面总高改为本块 section 高 + 上下 10vh(桌面 1061 + 180 = 1241;手机 680 + 169 = 849)。整页数据里的 #7baa27 / #00664e / #ffffff / 灰色文字、阴影 `0 4px 34px rgba(0,0,0,.25)`、h1 / h2 / body / button 字号都来自别的块,隔离后自然消失
- 未比较项手量(问题是 div、答案默认隐藏,extract.js 读不到字号,两边同量):1440 问题 70 / 70px、答案 30 / 30px、加号 80 / 80px;字重原站 700(KTF Concrete 字形本身很黑),本模板 900 以接近视觉黑度。按钮组两边都没有
- 宽屏 1920 / 2560:问题 93.3 / 124.4px、答案 40 / 53.3px、加号 107 / 142px,两边完全一致;列表高度原站 1308 / 1744,本模板 1224 / 1632(题目折行略少);两边都无横向溢出,截图看过
- 手机 390:列表 367 宽,原站 636 高 / 本模板 603 高;问题 33.28px、两三行折行、加号贴右上;与原站并排看过
- 交互:点开 / 收起 / 打开另一条时前一条自动收起(实测同时只开 1 条)、加号转 ×、桌面悬停加号变白(实测 fill rgb(255,255,255))、语言切换中英往返,均实际操作截图确认
- 动效:原站该块无滚动揭示,预览也没有(scroll-probe 两边都没有本块的 reveals)
- i18n-check(编译后,`--allow "Furrow Commons,hello@furrowcommons.club"`):全部通过;中文桌面和手机截图看过,手机端调整后没有孤字断行
- App.tsx:本仓库没装 node_modules,`tsc` 只能报缺 react 类型;除 `Cannot find module` / JSX 类型 / `key` 属性(同样因缺 React 类型)外无其他错误
- preview.html 外部请求:fonts.googleapis.com、fonts.gstatic.com(编译后已无 cdn.tailwindcss.com)
- 禁用词计数:0;域名命中:仅本文件
- 封面:make-cover 首屏 1440×900 → 1200×750 webp,前五个问题 + 语言开关
- 临时文件:原站截图和采集数据只放在会话 scratchpad 的 site-capture/kyivcc.de/,完成后整目录删除(按任务要求未用 cleanup-temp.py)
