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

本机没有 Chrome 时设 `S2T_CHROME=<Chromium 可执行文件>`,用完整版(Playwright 的 `chromium-*/chrome-linux64/chrome`),不用 headless shell:两者折行可能不同,见「在哪里跑」。每次跑浏览器都套 `systemd-run --user --scope -q -p MemoryMax=1500M -p MemorySwapMax=256M -p CPUWeight=30`。

## 自动测试(第二层,22 项;1–12 在 390 / 1440 / 1920 三个宽度,16–19 见下)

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
| 16 | `text-cut`:动画停稳后,20px 以上的字,笔画没有被裁切框切掉 | 重跑,**不通过** |
| 17 | `edge-gap`:正文离屏幕左右边不太近 | 重跑。小于下限**不通过**,小于建议值只**提醒** |
| 18 | `control-overlap`:按钮、语言开关没有压住别的文字 | 重跑,只**提醒** |
| 19 | `label-wrap`:按钮、导航、标签里的短文字没有断成两行 | 重跑,只**提醒** |
| 20 | `placeholder`:没有占位文字、重复三次以上的说明、空简介、像内部名字的标题 | 重跑。占位文字**不通过**,其余只**提醒** |
| 21 | `page-weight`:1440 宽下整页传输的总大小 | 重跑,只**提醒** |
| 22 | `copied-css`:`App.tsx` 里给用户复制的样式能完整解析,注释都关上 | 重跑。**不通过**;名单里的旧模板夹着普通文字只**提醒** |

13–15(2026-12-22 加,代码在 `gate/usability-checks.mjs`)管的是下载的人能不能改了就用:

- 整站的空链接不通过:访客下载后就是一个点不动的网站,每个链接都能指到页内区块或真实网址。功能区模板只有一块,没有可以跳到的区块,所以只提醒。
- 菜单按钮没反应不通过:手机上没有它就没有导航,任何类型的模板都一样。
- 双语脆弱只提醒:以前的标准写法(`i18n-runtime.js`)就是这样,旧模板几乎都有。新模板用 `content-runtime.js` 就不会出现。
- 提醒(WARN)会打印并写进报告,不影响结论。

16–21(2026-12-23 加,代码在 `gate/finish-checks.mjs` 和 `gate/finish-probe.js`)管的是设计师第一眼会不会看到没做完的地方。16–19 在 390、768、1280、1366、1440 宽看英文,390 和 1280 宽再看中文;一屏一屏往下滚,动画停稳、位置不再变的才算:

- 级别(不通过还是提醒)只写在 `gate/limits.mjs` 的 `LEVELS`,要改就改那一处,再改这里的说明。
- **`text-cut` 不通过。** 按字形的实际墨迹算(canvas 的字形边界加基线位置),不看行框:行高小于 1、行框超出但笔画没超出的不报。左右宽度用页面实际画出来的,不用 canvas 量的:`scaleX`、`font-stretch`、`word-spacing` 这些 canvas 都不认。超出 1.5px 且超出字号的 2.5% 才报。渐变字(`background-clip: text`)只在自己的框里上色,框太矮也算切。改法见 `prompt-template.md`「会切字的框」。
- **`edge-gap` 分两档。** 下限是 `gate/finish-checks.mjs` 的 `MIN_MARGIN`(12px),小于它不通过:常见边距从 16 起,再小就是贴边(改版前的 Kumo 在 1280 是 0,1366 是 8)。小于建议值(同一文件的 `minMargin()`:手机 12、平板 16、电脑 20)只提醒,因为有的设计整站统一留 14 或 18。吸顶和固定的元素、横向滑动区、占满屏宽的单个大字不算。
- **`control-overlap` 只提醒。** 有的设计故意把按钮叠在大字上。吸顶、固定的控件只看没滚动时的首屏,滚动时盖住内容是正常的。装饰文字(`aria-hidden`)被压住也报,因为看得见。
- **`label-wrap` 只提醒。** 中文 8 个字以内、英文 20 个字符以内的标签断行才报;两个词的按钮在窄屏断行有时是有意的。
- **`placeholder`:没有歧义的占位句不通过,其余提醒。** 不用开浏览器。不通过的只有 lorem ipsum、dolor sit amet、Small description in here、这里是一句简短说明,而且整句就是它才算。「Your title here」这类可能是输入框的提示,只提醒;`placeholder` 属性和注释不算。空简介网站允许,全小写的一个词可能真是品牌名,重复的说明可能是规格表,也只提醒。没有 `meta.json` 时只查文字。
- **`page-weight` 只提醒。** 提醒线在 `limits.mjs` 的 `pageWeightWarnBytes`,不通过线由站长定。

22(2026-12-24 加,代码在 `gate/copied-css.mjs`,由 `gate/static-checks.mjs` 调用)管的是用户复制源码后样式丢不丢。只看文件,不开浏览器,用 esbuild 解析,Tailwind v4 的 `@theme`、`@import`、`@utility` 不会误报:

- 认两种写法:标题是 `index.css` 的注释,取标题下一行到注释结束;`<style>{css}</style>` 用到的字符串。结果里的 `from` 写明取到的是哪一种。
- **注释没关上不通过。** 样式放在大注释里,里面再写注释就没法正常关上:写成 `* /` 会吞掉后面的规则,写成 `*/` 会提前结束大注释。所以这段样式里不写注释,写法见 `preview-recipe.md`。
- **两种写法都没找到,或者字符串是拼出来的取不出来,不通过。** 只有 `App.html` 的模板显示 SKIP:样式在页面自己的 `<style>` 里,不用另外复制。
- **夹着普通文字不通过。** 比如 `Google Fonts: https://…`,原样复制时 Tailwind 会报错或者丢掉旁边的规则。字体写成 `@import url("…");`。
- **旧模板放行名单**在 `gate/copied-css-known.mjs`,2026-12-24 有 34 个,只放行夹着普通文字这一种,显示提醒,其他问题照样不通过。名单只能变短:修好一个删一个,没删也不通过;新模板不能加。修完后整份删掉。本机关卡、上传关卡和「Template checks」读的是同一份。

打开页面后先等文件都下载完(最多 15 秒)再看:有加载遮罩的模板,标题在 3D 模型下完后才升上来,看早了等于没查。

跑马灯、自动滚动的行一直在动,不会被报。随滚动才动的文字,停下时看着是静止的,所以报 `text-cut` 或 `edge-gap` 之前会小幅往前往后滚一下再量(量完滚回原处):

- `edge-gap`:往哪边滚,文字的水平位置都在变,就是正在经过,不报。
- `text-cut`:往前往后滚,文字相对裁切框都在动,而且滚动中找得到一个位置让它完整露出来,才不报。始终露不全的、动完停在被切位置的,仍然不通过。页面最顶部的 `text-cut` 一律照报,因为那是打开时的第一眼。

故意出血、故意切掉的装饰大字:装饰用途的加 `aria-hidden="true"`;要给读屏软件读的加 `data-bleed`。只在确实是设计意图时加,不能用来压掉真问题,README 里写一句。

### 放行名单

`gate/finish-allow.json`(2026-12-24 加,规则在 `gate/finish-allow.mjs`)放行主人看过、同意留下的 `text-cut` 和 `edge-gap`。**以后每加一条、每放宽一条,都要主人先同意。** 条目总数写死在 `test/finish-allow.test.mjs`,加一条就要改测试。

| 字段 | 写什么 |
|---|---|
| `template` | 模板目录名 |
| `check` | `text-cut` 或 `edge-gap`,写别的报错 |
| `element` | CSS 选择器,在页面上要刚好找到一个,只管它里面的字。轮播、画布指向那个框 |
| `margin` | 整站统一窄边用它代替 `element`,只管 `edge-gap`,写完整版 Chrome 量到的边距 |
| `text` | 只有 `text-cut` 写,也必须写:是哪段文字。英文和中文是两段,各写一条 |
| `at` | 宽度和语言,如 `["390-en", "390-zh"]` |
| `reason` | 原因,会打印出来 |
| `approved` | `主人，年-月-日`,不写姓名和邮箱 |

- 缺一样就报错,所有检查都停下。
- 放行的内容仍打印成提醒,带原因。名单以外的贴边和被切照样不通过,同一个模板里也一样。
- 元素找到零个或多个:不放行,并且不通过。
- 边距条目:比写明的数更近就不通过,只留 0.5px 的小数误差。
- **用不上的条目不通过,要删掉。** 只在扫到那个模板、那个宽度和语言时判断。
- **贴着线的只提醒。** 元素和文字都还在,只是离拦截线不到 2px,说明不了模板改过,条目先留着。依据:同一行字在完整版 Chrome 和 headless shell 里最多差 1.91px(2026-12-24 量 Burlwood 的评价轮播)。边距条目同理:最近的字比写明的数远 2px 以上,就算用不上。
- 按目录名对条目,换了目录名就对不上。「Scan live templates」用 12 位编号当目录名,所以名单在那里不起作用:名单里的模板照旧报出来,也不会误报用不上。上传关卡和「Template checks」用原目录名,名单有效。

16–21 让每个模板的检查多花约 50 秒(2026-12-23 在 aws-paris 上量了 35 个模板,中位 49 秒,最长 243 秒,是 3D 的 Melli)。往前往后滚再量(2026-12-23 加)只在有 `text-cut` 或 `edge-gap` 候选时才做,60 个有问题的「模板×宽度」中位多 1.1 秒,最多 31 秒(整页都贴边的 House of Honey)。

全部模板批量跑:`node scripts/quality-scan.mjs <放模板包的目录> --out scan.ndjson [--shots <目录>] [--only 名字] [--limit 15] [--bare]`。每个模板每个宽度写一行,带规则版本 `rules`,中断后重跑会接着来。`rules` 由 `gate/rules-version.mjs` 沿着导入关系找出所有决定结果的文件算出来,改其中任何一个都会变;结果文件里有别的版本时不接着扫,要换一个 `--out`。只要目录里有能打开的网页就行,不需要 `meta.json` 和 README;`--bare` 只输出模板、宽度、语言和问题类型,不带文案。

### 在哪里跑

| 时候 | 跑什么 | 在哪里 |
|---|---|---|
| PR 改到 `template-inbox/` | 第 16–22 项,只查改到的模板,另存改前改后的整页截图 | 工作流「Template checks」(`template-checks.yml`),没有密钥 |
| 上传模板 | 全部 22 项 | 工作流「Upload template」 |
| 检查线上模板 | 第 16–21 项 | 手动工作流「Scan live templates」 |
| 做模板时 | 全部 | 本机 |

「Template checks」:

- 第 16、17、20、22 项不通过就红,只提醒的打印出来不拦,级别照 `LEVELS`。没查完、出错、超时、页面超过 40 屏、截图没截全,也都是红的。
- 按页面实际长度一屏一屏看完,最多 40 屏,再长才算没查完。依据:2026-12-24 量过 109 个模板的 5 个宽度,最长的是 `huehaus.design` 1366 宽,24.2 屏,其次 `monument.tv` 21.8 屏、`wearewoodid.com` 21.2 屏。上限在 `finish-checks.mjs` 的 `MAX_SCREENS`。上传关卡遇到超过 40 屏的页面同样不通过。
- 整页截图最多 24 屏,更长的隔着截,报告里会写明是哪几张。
- 没有中文切换按钮的模板只查英文,会提醒。
- 一次最多 20 个,超过就报错,要分成几个 PR。每 5 个一路,最多 4 路同时跑。删掉的模板和 `_scout` 这类目录不查,会打印出来。
- 附件 `template-checks-<第几路>` 保留 7 天:`report.md` 是结论,每个模板一个目录,`<宽度>-<语言>-before.jpg`、`-after.jpg` 是改前改后,`problems/` 是有问题处的截图。整页截图一屏一屏地截,从上到下、再从左到右排,每 4 屏一列。
- `daily-snapshot` 分支不跑,每日 PR 里的模板没有经过这项检查。
- 用 GitHub 机器上的 Chrome,和上传关卡一样。headless shell 把每个字宽取整,完整版 Chrome 不取整:单行会差 1 到 2px,长段落还可能折行不同,一边报一边不报(Burlwood 的评价第三行,headless shell 里宽 125px、离边 8px,Chrome 里宽 171px、冲出屏幕)。所以本机也用完整版,放行名单以它为准。
- 时间线够用(2026-12-24 在 GitHub 上量):最慢的一个宽度 38 秒,上限 120 秒;5 个模板一路最慢 13.5 分钟,上限 45 分钟。上传关卡整个工作流原来约 1 到 2 分钟,现在最多再多约 1 到 2 分钟,上限 25 分钟。
- 分钟数:没有 3D 的模板一个约 0.5 到 3 分钟,3D 的更久(Melli 约 7 分钟,大半是截图)。每路另加约 0.5 分钟准备,分路的 job 1 分钟。附件一个模板 0.7 到 16 MB,试过的 6 个平均约 7 MB。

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

运行「Upload template」工作流,填 `dir`、`track`。工作流先在不带任何密钥的步骤里跑 `gate.mjs verify`:重跑自动测试(1–5、6 的体积、7–11、12 的图库地址、13–22),再核对 `verdict.json`(结论 `pass`、指纹一致、有通过的评审、live 线 compare ≥ 98)。通过才把报告交给 `upload-template.mjs`,它再核对一次指纹才写库。

**破例**:只有用户明确说了同意例外,才在工作流的 `exception` 里填原因,并把**同一句话**写进模板 README(「严格分 N,用户同意例外」)。填了以后结论不是 `pass` 或没有 `verdict.json` 也能上传,但自动测试照样要过。机器验证不了用户是否真的说过,这一条靠规则约束。

`template-inbox/` 里没有 `verdict.json` 的旧模板包,要上传时补跑检查,或走破例。

## 已知限制

- 16–19 只看能用滚动到达的画面;要点开的弹窗、抽屉菜单和轮播的后几页没看。WebGL 画面不绘制(只看文字和排版),画在里面的字查不到。SVG 里的文字、3D 倾斜的文字、竖排文字不查
- 字形边界由浏览器取整,误差约 1px;页面很长时一遍最多看 24 屏,均匀取样

- compare.js 要原站采集数据,不能进仓库,上传流程只能核对分数存在并绑定文件指纹
- 独立评审同理,上传流程只核对结果存在、达标、绑定当前文件
- `track` 和破例原因机器无法验证是否属实
