# 质量关卡(用户 2026-12-20 定,设计见 docs/superpowers/specs/2026-12-20-template-quality-gate-design.md)

没通过关卡的模板建不了草稿。检查由 `scripts/gate.mjs` 执行,结果只由它写进模板目录的 `verdict.json`,不手写、不手改。上传工作流用同一个脚本重跑自动测试并核对 `verdict.json`,对不上就不上传。

## 两条线

| 来源 | 线 | 要过的关 |
|---|---|---|
| 有可打开的真实页面(网址) | `live` | 自动测试 + compare.js ≥ 98(色板、字号、区块数量无 WARN) + 独立评审 |
| 只有提示词、视频或截图(如 motionsites.ai 的 Copy prompt) | `prompt` | 自动测试 + 独立评审 |

选来源时尽量选有真实页面的。没有真实页面时制作过程自己发挥,但照样要过 `prompt` 线。上传时填的 `track` 必须和 `verdict.json` 一致,每天的报告写明走的是哪条线。

## 命令(都在 `scripts/` 下,第一次先 `npm ci`)

```bash
G=".claude/skills/site-to-template/scripts/gate.mjs"
D="template-inbox/<目录>"
node $G selftest $D                                  # 开发中随时跑,不记录
node $G selftest $D --record --track live|prompt     # 正式的自动测试,记进 verdict.json
node $G compare  $D [--contrast adj.json] -- <原站 desktop.json> <预览 desktop.json> --mobile <…> <…>   # 只有 live 线
node $G shots    $D --out <scratchpad>/review-shots/<目录>    # 给评审的截图,不能放进模板目录
node $G review   $D <评审写的 review.json>              # 记录独立评审
node $G status   $D                                  # 看现在第几轮、还差什么、结论
```

本机没有 Chrome 时设 `S2T_CHROME=<Chromium 可执行文件>`。每次跑浏览器都套 `systemd-run --user --scope -q -p MemoryMax=1500M -p MemorySwapMax=256M -p CPUWeight=30`。

## 自动测试(第二层,15 项,390 / 1440 / 1920 三个宽度)

| # | 项 | 上传流程里 |
|---|---|---|
| 1 | 控制台没有报错,没有加载失败的资源(含 HTTP ≥ 400) | 重跑;外部资源失败自动重试两次 |
| 2 | 没有请求发往原站域名,原站域名只出现在 README 的来源行(域名从 README「来源:」行的网址读) | 重跑 |
| 3 | 所有图片 `naturalWidth > 0`(先滚到底触发懒加载) | 重跑 |
| 4 | 页面没有横向溢出 | 重跑 |
| 5 | axe 没有 serious / critical(含正文对比度 `color-contrast`) | 重跑 |
| 6 | 体积:preview.html、preview.zip、cover.webp 不超上限;速度:1440 的 load 时间和页面总传输不超上限(上限见 `gate/limits.mjs`) | 只查体积,速度只在本机量 |
| 7 | 开启「减少动效」后,正常模式下看得见的文字仍然看得见 | 重跑 |
| 8 | `i18n-check.mjs` 全部通过,`--allow` 名单读 `meta.json` 的 `i18nAllow`(只放品牌名和人名) | 重跑,报告里列出名单 |
| 9 | `App.tsx` 过 `tsc --strict` 并能渲染(`App.html` 打开后控制台无错) | 重跑 |
| 10 | `prompt.md` 过规范自检(禁用形容词、域名、节数、三个必有节、每节有数值) | 重跑 |
| 11 | 包完整:meta 字段齐全、分类在表里、`status: draft`、封面 16:10、目录里只有交付文件 | 重跑 |
| 12 | 原创性:图片和视频只来自登记的图库(`images.unsplash.com`、`images.pexels.com`、`videos.pexels.com`、`assets.mixkit.co`,用户 2026-12-21 同意加 Mixkit)或包内文件;live 线本机 `--record` 时还打开原站比对,24 个字符以上的句子和图片地址不能和原站相同 | 只查图库地址 |

| 13 | `dead-links`:每个链接都有去处。空的 `href`、`#`、页面里不存在的 `#id`、包里没有的文件都算没去处;点了能改变页面的不算,logo 和「回到顶部」用 `#` 不算 | 重跑。整站**不通过**;功能区和内页只**提醒** |
| 14 | `menu-button`:390 和 1440 宽下,看得见的菜单按钮点了有反应 | 重跑,**不通过** |
| 15 | `bilingual-edit`:没有拿整句英文当中文的查找键 | 重跑,只**提醒** |

13–15(2026-12-22 加,代码在 `gate/usability-checks.mjs`)管的是下载的人能不能改了就用:

- 整站的空链接不通过:访客下载后就是一个点不动的网站,每个链接都能指到页内区块或真实网址。功能区模板只有一块,没有可以跳到的区块,所以只提醒。
- 菜单按钮没反应不通过:手机上没有它就没有导航,任何类型的模板都一样。
- 双语脆弱只提醒:以前的标准写法(`i18n-runtime.js`)就是这样,旧模板几乎都有。新模板用 `content-runtime.js` 就不会出现。
- 提醒(WARN)会打印并写进报告,不影响结论。

目录里允许的文件:`preview.html`、`preview.zip`、`App.tsx` / `App.html`、`prompt.md`、`cover.webp`、`meta.json`、`design-map.json`、`README.md`、`verdict.json`、`assets/`。

## 对比度和 compare.js 冲突时

模板自身质量优先。对比度不达标就把颜色调到达标,然后把每个改动写进一个 JSON 文件交给 `compare --contrast`:

```json
[{ "from": "#9a9a9a", "to": "#6b6b6b", "where": "hero subtitle on #f2f2f2" }]
```

原站色板里 `from` 那一项的 WARN 不再扣分,这几条原样记进 `verdict.json`。

## 独立评审(第三层)

照 `references/review-rubric.md` 做:先 `shots`,再起一个**全新的**子代理,只给它截图文件夹和评分表,不给制作过程、自评、compare.js 分数。它写出 `review.json`,你用 `review` 命令记录。通过:总分 ≥ 20 且没有一项低于 3。

## 轮次

- 一轮 = 改完之后重新跑完整检查(自动测试、live 线的 compare、截图 + 评审)。第一次完整检查算第一轮
- 任何一项不过,这一轮就结束了;再改文件就开下一轮。还没有任何一项不过时改文件,这一轮从头再来,不多算一轮
- 最多三轮。第三轮还没过,`verdict.json` 结论变成 `paused`,脚本拒绝开第四轮。这时不上传,把三轮的分数、卡在哪几项、文件包所在分支报告给用户
- 评审之后文件有任何改动(包括只换封面),指纹对不上,要重新跑完整的一轮
- 暂停不影响第二天的定时任务

## 上传

运行「Upload template」工作流,填 `dir`、`track`。工作流先在不带任何密钥的步骤里跑 `gate.mjs verify`:重跑自动测试(1–5、6 的体积、7–11、12 的图库地址、13–15),再核对 `verdict.json`(结论 `pass`、指纹一致、有通过的评审、live 线 compare ≥ 98)。通过才把报告交给 `upload-template.mjs`,它再核对一次指纹才写库。

**破例**:只有用户明确说了同意例外,才在工作流的 `exception` 里填原因,并把**同一句话**写进模板 README(「严格分 N,用户同意例外」)。填了以后结论不是 `pass` 或没有 `verdict.json` 也能上传,但自动测试照样要过。机器验证不了用户是否真的说过,这一条靠规则约束。

`template-inbox/` 里没有 `verdict.json` 的旧模板包,要上传时补跑检查,或走破例。

## 已知限制

- compare.js 要原站采集数据,不能进仓库,上传流程只能核对分数存在并绑定文件指纹
- 独立评审同理,上传流程只核对结果存在、达标、绑定当前文件
- `track` 和破例原因机器无法验证是否属实
