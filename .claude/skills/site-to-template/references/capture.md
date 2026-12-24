# 第 1 步 · 采集

全部用 Playwright MCP。任何一步出错就停下来报告,不要带着残缺数据往下走。三个脚本都是裸函数表达式(不带末尾分号),把整个文件内容作为 `function` 参数传给 `browser_evaluate`,工具会把它包成 `( … )()` 调用;**不要**在前面加 `return`、不要改成 `function` 声明。

采集产物全部放 `<scratchpad>/site-capture/{domain}/`。开始前先 `touch <scratchpad>/.s2t-run-{domain}` 建起点标记;整个目录和本次运行的其他临时图片由 `scripts/cleanup-temp.py` 删除,什么时候删见 SKILL.md「质量关卡」第 5 条。

## 桌面采集(1440×900)

**1. 打开**

```
mcp__playwright__browser_resize        width=1440 height=900
mcp__playwright__browser_navigate      url=<网址>
mcp__playwright__browser_wait_for      time=3
```

拿一次 `browser_snapshot` 看是不是还在骨架屏(大面积空 div、没有标题文字)。是的话再等 3 秒;还是骨架就按 SKILL.md 的异常处理走。

**2. 关掉遮挡物**:cookie 横幅、订阅弹窗、地区选择。优先点「拒绝 / 仅必要 / 关闭」,不要点「接受」。找不到关闭按钮就用 `browser_evaluate` 把 `position: fixed` 且覆盖面积 > 30% 的元素 `display:none`(只为了量尺寸,不保存任何东西)。

**3. 滚动探针(先于 extract.js)**:读 `references/scroll-probe.js` 全文传给 `browser_evaluate`。它会把页面滚到底再滚回顶,顺带触发懒加载,并返回:

- `reveals[]`:按纵向位置分组的「滚动揭示」动画——哪个高度附近有多少元素从透明/位移变成可见,初始状态是什么(`from.opacity`、`from.transform`),过渡参数是什么。这就是各区块的 `whileInView` 动效依据
- `sticky[]`:吸顶 / 吸边元素
- `scrollDriven`、`marquee`、`parallaxHint`:滚动驱动动画、走马灯、视差的线索

记为 `scrollData`。没有任何 reveals 就说明这个站没有滚动入场动画,后面提示词里不要编。

**4. 截图**

```
mcp__playwright__browser_take_screenshot  type=jpeg  filename=<scratchpad>/site-capture/{domain}/desktop-viewport.jpeg
mcp__playwright__browser_take_screenshot  type=jpeg  fullPage=true  filename=<scratchpad>/site-capture/{domain}/desktop-full.jpeg
```

Playwright 的截图工具只能写到它允许的根目录时,先写到允许的目录,再用 Bash 移到 scratchpad;总之**不要留在工程目录或输出目录**。

**5. 提取**:读 `references/extract.js` 全文传给 `browser_evaluate`,返回记为 `domData`,结构见文件顶部注释。注意:

- `sections[]` 里的 `textLengths` 只有长度,`images[]` 只有比例——这是刻意的,不要再去取文案和图片地址
- `sections[].roleGuess` 只是规则猜的,`confidence` 为 low 的尤其不可信;`tooTall: true` 的块多半是几个区块没拆开
- `interactions` 是从样式表 `:hover` 规则读出来的悬停变化;`hoverAccessible: false` 时走下面第 7 步的兜底
- 每个区块元素已被打上 `data-s2t="<index>"`,下一步按它截图

**把 domData 存成文件**:用 Write 工具写到 `<scratchpad>/site-capture/{domain}/desktop.json`(第 5 步的 compare.js 要用)。

**6. 逐区块截图**(角色判定的依据,也是第 5 步对照的依据):对 `domData.sections` 里的每个 index:

```
mcp__playwright__browser_take_screenshot  type=jpeg  target=[data-s2t='<index>']  filename=<scratchpad>/site-capture/{domain}/section-<index>.jpeg
```

`tooTall` 的块截出来会很长,照截;第 2 步看图时按视觉上的分界拆成几个区块。截图超过 14 张就只截前 14 个。

**7. 悬停兜底**(仅当 `interactions.hoverAccessible` 为 false,或者主按钮的 `hover` 为空但截图里明显有悬停态):

```
mcp__playwright__browser_evaluate  function=<hover-probe.js 全文>  element="主按钮"  target=<主按钮的 ref 或选择器>
mcp__playwright__browser_hover     element="主按钮"  target=<同上>
mcp__playwright__browser_wait_for  time=0.5
mcp__playwright__browser_evaluate  function=<hover-probe.js 全文>  element="主按钮"  target=<同上>
```

两次返回值里不同的字段就是悬停变化。主按钮、次按钮、第一张卡片各做一次,最多三个目标。

**8. 交互探针(每次都做)**:滚动探针和样式表只能看到 CSS 写的效果;鼠标视差、跟随光标、磁吸按钮、平滑滚动(Lenis / Locomotive)、GSAP ScrollTrigger、进场时的 clip-path 擦除这些写在 JS 里的效果要靠它。

`references/interaction-probe.js` 是完整的 `async (page) => {}` 函数(要移动真实鼠标)。把 `__URL__` 换成网址,存到 `front_end/.playwright-mcp/interaction-probe.js`,用 `mcp__playwright__browser_run_code_unsafe` 的 `filename` 参数运行,返回的 JSON 用 Write 存成 `<scratchpad>/site-capture/{domain}/interactions.json`。它会:

- 认出动效库(gsap / ScrollTrigger / Lenis / Locomotive / Swiper / Splitting / Lottie……),能读到的运行时参数一起读(ScrollTrigger 的 start/end/pin/scrub、Lenis 的 duration/lerp)
- 在首屏、25%、50%、75% 四个位置,把鼠标从中心移到左右上下四个点,比较每个元素的位置和旋转:算出 **factor = 元素位移 ÷ 鼠标位移**,factor 为负是反向视差、为正且是 fixed 小元素是自定义光标、旋转变化是 tilt;factor 接近的元素归成一个**深度组**
- 鼠标从按钮外贴近边缘,看按钮有没有被「吸」过去(磁吸)
- 进场前记下所有带 clip-path 过渡的元素,滚过一遍再读,得到 clip-path 的 from → to 和时长(按钮圆形展开、区块斜切擦除)
- 列出 `document.getAnimations()` 里循环的动画,以及 window / document 上绑的 mousemove / pointermove / wheel / touch 监听

读结果的要点:`pointer.screens[].groups` 就是视差层数和每层倍数;`listeners` 里有 wheel + `smoothScroll.lib` 就要做平滑滚动;`clipReveals` 每条都要在第 2 步写进 design-map。

**9. 钉屏探针(只在 `scrollData.sticky` 里有 ≥ 3 个高度 ≈ 视口的元素时跑)**:这种站每一幕 `position: sticky` 钉在视口里,下一幕用 clip-path 多边形随滚动擦进来,extract.js 的区块切分量到的是叠在底下的隐藏层。把 `references/pinned-probe.js` 的 `__URL__` 换成网址,存到 `front_end/.playwright-mcp/pinned-probe.js`,用 `browser_run_code_unsafe` 的 `filename` 运行,返回的 JSON 用 Write 存成 `<scratchpad>/site-capture/{domain}/desktop-pinned.json`。它按幕记录:轨道高度、擦除多边形的顶点数 / 方向 / 擦完进度、钉住后视口里看得见的底色、文字色、最大标题、列数、随滚动位移的元素。第 2 步的 design-map 按它的 `scenes[]` 写每一幕;第 5 步 compare.js 加 `--pinned` 按幕计分。

## 手机采集(390×844)

```
mcp__playwright__browser_resize        width=390 height=844
mcp__playwright__browser_wait_for      time=1
mcp__playwright__browser_take_screenshot  type=jpeg  filename=<scratchpad>/site-capture/{domain}/mobile-viewport.jpeg
mcp__playwright__browser_evaluate      function=<extract.js 全文>
```

返回记为 `mobileData`,同样用 Write 存成 `<scratchpad>/site-capture/{domain}/mobile.json`。只关心它和 `domData` 的差异:导航是否折叠成按钮(`nav.visibleLinks` 变少 / `nav.hasMenuButton`)、各区块 `layout.columns` 变成几列、标题字号怎么缩、容器左右内边距。

## 功能区模式

目标区块先按 `roleGuess` 找(页脚 → `footer`,Hero → `hero`,价格表 → `pricing`……),再看 `section-<index>.jpeg` 确认;找不到就按用户描述的位置选(「最下面那块」→ 最后一个)。记下它的 index,后面只对这一块写提示词,但 `tokens`、`buttons`、`interactions`、`effects` 仍用全站的。

## 多页面

默认只采一页。用户明确要「多看几页」时,从 `domData.nav.linkPaths` 里挑 1–2 个路径短、名字不同的页面重复桌面采集的第 1、3、5 步,把它们的 `tokens` 和 `domData.tokens` 对比:两页都出现的颜色和字号才算系统色/系统字号,只在一页出现的降级为装饰。不要采登录、结账、账户页。
