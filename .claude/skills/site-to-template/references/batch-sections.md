# 批量功能区模式:一个网址拆成多个功能区模板

用户要「把这个网站拆成几个功能区模板」「导航、Hero、价格、页脚各做一个」时用。核心是**采集和抽象只做一次,每块各出一个能单独上传的模板文件夹**。单块模式的规则(版权红线、双语、≥98 分、封面、meta 中英两版)对每一块都照样适用。

## 第 0 步 · 只问范围

第 0 步只确认是「多个功能区」,**不问分类**:还没采集,不知道页面上有哪些块。分类在第 1 步之后按角色自动定。

## 第 1 步 · 采集一次

照 `capture.md` 整页采集(包括逐区块截图、mobile.json、interactions.json、3D 检测),和整页模式完全一样,只做一遍。

## 第 1.5 步 · 列区块让用户勾选

逐个看 `section-<index>.jpeg` 定角色(规则同 `abstract-rules.md`:`tooTall` 的拆开、一体的合并),按角色对应 `SECTION_TYPES`:

| 角色 | 分类 |
|---|---|
| nav | 导航栏 |
| hero | Hero 首屏 |
| features | 功能介绍 |
| grid | 产品/作品网格 |
| stats | 数据展示 |
| testimonials | 用户评价 |
| pricing | 价格表 |
| faq | FAQ |
| cta | CTA 横幅 |
| 表单 / 登录 / 订阅框 | 表单/登录 |
| footer | 页脚 |

`content` 这类对不上分类的块不进候选,在清单下面说一句「#5 是纯文字介绍,没有对应分类,跳过」。

**导航和 Hero 必须分开(用户 2026-10-30 定):** 一个功能区模板只放一种功能。顶部导航(含顶栏、Logo、菜单、语言切换)永远单独出一个「导航栏」模板,Hero 模板里不带导航,哪怕原站的导航叠在 Hero 上、DOM 也在一起。Hero 模板的语言开关放在这一块右上角。导航模板要保留自身的交互(菜单开关、滚动吸顶),页面背景用该站 Hero 的底色,好让浅色文字看得清;吸顶效果要能滚动看到。用户说要「Hero」时,也默认把导航一起单独做一个,除非用户明确说不要。同样的原则适用于其他贴在一起的块:一个模板只对应一个分类,不把两种功能打包。

把候选列给用户勾选:候选 ≤ 4 个时用 AskUserQuestion(`multiSelect: true`,每项写「#序号 角色 → 分类」和一句骨架描述);多于 4 个就在回复里列编号清单,请用户回编号(「1,2,5,8」或「全部」)。用户在消息里已经点名了要哪几块,就只确认对上的序号,不再列全表。

同一分类出现两次(两个功能介绍块)时,两块都可选,目录和标题加序号区分。

## 第 2 步 · 抽象一次,素材一次问完

- 照 `abstract-rules.md` 写一份**整页**的 design-map,存在 `<scratchpad>/site-capture/{domain}/design-map-full.json`:全站共享的 `tokens`、`patterns[]`、`principles[]`、字体替代都在这里定一次
- **全部选中的块共用一个虚构品牌名和同一套文案口吻**,这样访客把几块拼在一起时像同一个网站
- 素材:把所有选中块的图片 / 视频槽位合成一张表,用 AskUserQuestion **只问一次**来源,挑图对照表也只做一次
- 然后给每块写自己的 `design-map.json` 进各自的输出目录:共享部分照搬,`sections[]` 只留这一块,`source.scope = "section"`,`source.sectionIndex` 写原站序号,`assets[]` 只留这一块用到的

## 第 3–6 步 · 每块各跑一遍

输出目录:每块一个 `template-inbox\{domain}-{section-slug}-{yyyymmdd}\`(`section-slug` 用英文角色名:`nav`、`hero`、`features`、`pricing`、`footer`……;重复的加 `-2`)。

按用户勾选的顺序,一块一块做完再做下一块:

1. **第 3 步** 写这一块的 `prompt.md`(两道 grep 检查照跑)
2. **第 4 步** 只凭这份 prompt.md 写 `App.tsx` 和 `preview.html`;预览页只有这一块,页面背景用该站背景色
3. **第 5 步** 对这一块的预览采集,compare.js 前照 `verify.md`「功能区模式」把原站 `desktop.json` / `mobile.json` 的 `sections` 裁成这一块(裁好的另存为 `desktop-<slug>.json`、`mobile-<slug>.json`,不要覆盖原文件,下一块还要用)。只裁 `sections` 不够,别的块的东西也要一起去掉:
   - 导航模板:`sections` 清空,`tokens.type` 里导航用不到的 h1–small 设为 null,`buttons` 只留导航里的按钮
   - 其他模板:`nav` 改成 `{ "present": false }`,去掉只来自导航按钮的底色 / 强调色(例如白色 Sign in 的 `#ffffff`)
   - `buttons` 是按重要性排的 primary / secondary:去掉别的块的按钮后,剩下的要往前挪(原来的 secondary 变 primary),`interactions.targets` 的 `kind` 跟着改
   - 截图里看不见的颜色(opacity 为 0 的遮罩)从原站色板去掉,README 写明
4. **第 6 步** 编译、封面、最终打分、`meta.json`(`scope: "section"`,`category` 取上表的分类,标题 / 简介 / 标签中英两版)、`README.md`

每块的最终分数都要 ≥ 98 才算完成。一块卡住(连续三轮不涨)时按 `verify.md` 停下问用户:这一块继续改、先跳过做下一块,还是降级交接。

封面:矮于首屏的块(页脚、CTA 横幅),封面下方是页面背景,这样可以接受;如果大半是空白,在交接里提一句。

## 清理和交接

- `cleanup-temp.py` **全部块都做完后只跑一次**:它会删掉整个 `site-capture/{domain}/`,中途跑了后面的块就没有原站数据可比了
- 交接第一行是一张分数表,每块一行:`#序号 分类 · 最终得分 N / 100 ✅/❌ · 输出目录`。下面每块各写建议标题(中英)/ 分类 / 标签,再统一说一次上传向导的填法和字体替代
- 每个文件夹都是独立模板,上传时一个一个传
