# 第 5 步 · 对照验收(量化 + 肉眼)

目标:证明 preview.html 用的是和原站一样的视觉语言。不是像素复刻——文案、图片、logo 本来就不同。

## 1. 对 preview.html 跑一遍同样的采集

```
mcp__playwright__browser_resize     width=1440 height=900
mcp__playwright__browser_navigate   url=file:///<输出目录>/preview.html
mcp__playwright__browser_wait_for   time=2
mcp__playwright__browser_evaluate   function=<scroll-probe.js 全文>      → previewScroll
mcp__playwright__browser_take_screenshot  type=jpeg  fullPage=true  filename=<scratchpad>/site-capture/{domain}/preview-full.jpeg
mcp__playwright__browser_evaluate   function=<extract.js 全文>           → 用 Write 存成 <scratchpad>/site-capture/{domain}/preview-desktop.json
mcp__playwright__browser_resize     width=390 height=844
mcp__playwright__browser_take_screenshot  type=jpeg  filename=<scratchpad>/site-capture/{domain}/preview-mobile.jpeg
mcp__playwright__browser_evaluate   function=<extract.js 全文>           → 存成 preview-mobile.json
```

## 2. 跑对比脚本

```bash
node "C:/Users/davin/.claude/skills/site-to-template/scripts/compare.js" \
  "<scratchpad>/site-capture/{domain}/desktop.json" \
  "<scratchpad>/site-capture/{domain}/preview-desktop.json" \
  --mobile "<scratchpad>/site-capture/{domain}/mobile.json" "<scratchpad>/site-capture/{domain}/preview-mobile.json"
```

它会打印一张 PASS / WARN 表和一个得分。

**区块切分不一样时加 `--map`**:compare.js 默认按「第 n 块对第 n 块」比。原站常把导航算作一块、把首屏和下一屏合成一块、把一个区块拆成好几块,这时会从头错位,得分虚低(landonorris.com 按序号只有 51,对齐后 92)。看两边的 `section-<i>.jpeg` 写对照表再跑一次:

```bash
node compare.js desktop.json preview-desktop.json --mobile mobile.json preview-mobile.json   --map "1:0,2:1,3:2" --mobile-map "0:0,1:1,9:3"
```

格式是「原站序号:预览序号」,只比较写进表里的区块,原站没对上的超过 1 块记一条 WARN;给了 `--map` 就不再比 roleGuess。README 里两个分数都写上(按序号 / 按角色对齐),并写明对照表。

**`--map` 只用于真的错位**(用户 2026-10-30 定):两边块数不同,或同序号的区块看图不是同一块。它不是用来消除 WARN 的。两边块数相同的恒等映射(`0:0,1:1,2:2`)脚本会忽略并照序号计分。真错位时以对齐后的分数为准,按序号的分数和对照表一起报给用户。

已知的测量假象(看到了先核实,不要为了分数改结构):原站大标题外面包着一层小字号 h2(脚本读到 32px,实际看到 97px);原站有隐藏的工具画布带 max-width(容器宽度对不上);主按钮的「悬停」只是去掉 outline。对比项:页面背景和前三个背景色、前三个文字色、强调色(按最近色距离)、h1–button 的字号和字重(±12%)、容器宽度、导航高度 / 定位 / 链接数 / 模糊、区块数量和每块的角色 / 列数 / 高度 / 卡片数 / 有无动效、主次按钮的高度 / 圆角 / 底色 / 悬停、最常用圆角、阴影和渐变的有无(克制项)、手机端的导航折叠和列数。

功能区模式下原站 JSON 里有整页的区块,预览只有一块:把 `desktop.json` 的 `sections` 先裁成目标那一块再比(用 python 或手工改 JSON)。预览页里纯装饰的层(导航模板的舞台和填充区)标 `data-s2t-ignore`,extract.js 就不会把它们算成区块。

**钉屏站加 `--pinned`**:第 1 步跑过 pinned-probe.js 的站,对 preview.html 也跑一次(`__URL__` 换成 file:// 地址,存成 `preview-pinned.json`),然后:

```bash
node compare.js desktop.json preview-desktop.json --mobile mobile.json preview-mobile.json --pinned desktop-pinned.json preview-pinned.json
```

「区块」组换成「幕」组:幕数、每幕的轨道高度(±20%)、底色、文字色、最大标题字号字重、擦除多边形的顶点数 / 方向 / 擦完进度(±0.2)、可见列数、滚动驱动元素、图片和按钮有无;手机端只比导航折叠和 h1 字号。幕数是关键项。两边有一边不是钉屏站(少于 3 幕)时自动退回按区块计分并打印 NOTE。

## 3. 怎么读结果

- **得分 ≥ 98 且 WARN 里没有色板、字号、区块数量**:量化达标,还要过第 7 节
- **色板 / 字号 WARN**:回第 3 步改提示词里的数值,再改第 4 步两个文件。这类错误说明 design-map 抄错了或提示词没写全
- **区块角色 WARN**:规则猜的,看 `section-<i>.jpeg` 和 `preview-full.jpeg` 两张图确认;图上一致时可以判断它不是真问题,但这一项仍然算在分数里,不能靠 `--map` 去掉。因此分数不到 98 时按第 7 节的「例外」处理
- **区块高度 WARN**:看是不是文案长度差太多(原创文案太短 / 太长),或者少了一个元素
- **动效 WARN**:原站有揭示动画预览没有,说明提示词的 Animation 行没写或 preview.html 的 `.reveal` 没加
- **阴影 / 渐变 WARN**:原站没有的预览有了——这是「克制项」被破坏,回提示词的 Design constraints 节加禁令

对比 `scrollData.reveals` 和 `previewScroll.reveals`:原站有几组揭示动画,预览也该有差不多几组;原站 `sticky` 有吸顶栏,预览也要有。

## 4. 肉眼对照

把 `desktop-full.jpeg` 和 `preview-full.jpeg` 并排看,再把 `mobile-viewport.jpeg` 和 `preview-mobile.jpeg` 并排看。看五件事:区块顺序和比例、主色与背景、标题层级、按钮形态、留白节奏。数值都 PASS 但看起来不像,通常是间距(区块上下内边距、网格 gap)或字距没抄对。

改到 compare.js 最后一行结论是「量化达标」为止(得分 ≥ 98 且色板 / 字号 / 区块数量无 WARN,用户 2026-10-24 定的门槛),每轮后告诉用户当前分数。第 6 步编译后还要对编译版再打一次分,以那次为准。连续三轮分数不涨时停下,把剩余差异和原因写进 README 的「验收记录」,问用户是否继续。

## 4b. 交互对照

原站 `interactions.json` 里有指针效果、平滑滚动或 clip-path 揭示时,把 `interaction-probe.js` 的 `__URL__` 换成预览地址再跑一次(file:// 也行),对比:

- 视差的深度组数一样、每组 factor 差在 ±20% 以内
- `smoothScroll.lib` 一样
- `clipReveals` 条数和 from / to 一样(时长 ±0.1s)

不一致的回第 3 步改提示词的 Animation 行,再改两个文件。

## 5. 外部请求检查

```
mcp__playwright__browser_network_requests
```

preview.html 只允许请求 `cdn.tailwindcss.com`、`fonts.googleapis.com`、`fonts.gstatic.com`(有 3D Hero 时加 `cdn.jsdelivr.net/npm/three@…`,有平滑滚动时加 `cdn.jsdelivr.net/npm/lenis@…`),以及 design-map `assets[]` 里登记过的图库地址(`images.pexels.com`、`videos.pexels.com`、`images.unsplash.com`)。出现对方域名或没登记过的图片地址就是第 4 步违规,必须改。

## 6. 清理

第 6 步最终打分达标后才跑 `scripts/cleanup-temp.py <scratchpad> {domain}`(第 5 步不清理,编译后要再用原站数据打分):删除本次运行新建的临时图片(scratchpad 和 `front_end/.playwright-mcp/` 里,按第 1 步的起点标记 `.s2t-run-{domain}` 判断)和整个 `site-capture/{domain}/` 目录。把 compare.js 的得分和 WARN 项摘要写进 README 的「验收记录」。

## 7. 上传前的硬规则(用户 2026-10-30 定)

> 2026-12-20 起上传还要过质量关卡(`references/gate.md`):最终打分用 `gate.mjs compare` 记录,放行以 `verdict.json` 的结论为准。下面的人工检查照做,不能代替关卡。

compare.js 的分数只说明量到的数值接近原站。这些数值本来就是从原站量来的,高分不代表好看,也不代表没有问题。量化达标之后,下面每一条都做完才算可以上传。

**人工检查,每条都要实际做:**

1. **未比较的项**:compare.js 打印的「未比较」逐项处理。页面最大的标题、主按钮这类显眼元素没被比到时,两边手量字号、字重、位置,结果写进 README
2. **图片**:每张图放到约 600px 宽逐张看,找品牌标志、店招、可读文字。小缩略图和整页缩略图不算看过。换了图,新图也要这样看
3. **中文**:看中文的首屏、一个密集区块和页脚,标题不重叠,没有难看的断行
4. **手机和中间宽度**:390 的首屏、一个中段、页脚都和原站并排看,按钮文字不折行。768、1024、1280、1366 从头到尾看一遍自己的预览:左右边距没有归零,大标题没有被窗口边切掉,整屏的区块上下都露全,正文读得清。自动检查不看 1024,被窗口边切掉的大字也可能漏报
5. **宽屏 1920 和 2560**:两边量同一批指标(首屏高度、卡片宽度等),并看两边的截图,只量原站不算
6. **交互**:原站有的交互(菜单、悬停、语言切换)实际操作,开和关都测,截图确认
7. **改动后重来**:最终打分之后有任何改动(包括只换一张图),重跑 compare.js、i18n-check 和受影响的人工检查,再报分
8. **品味检查**(用户 2026-11-13 定):照 `taste.md` 第 3 节逐条看截图:字体不是默认模板感的字、没有空色块 / 几何色块 / 字母图标顶替照片、1440 和 390 下外链图片全部加载、照片风格统一。结论一句话写进 README 验收记录

**没到 98 时不能自己放行:**

- 不用 `--map`、改结构或删语义标签去凑分
- 确实不该修的项(例如保留 `<h1>` 而原站没有),把真实分数、差在哪、为什么不修告诉用户,由用户决定是否例外
- 用户同意后,README 和交接写「严格分 N,用户同意例外」,不写「达标」
- 用户说「直接上传」也一样:没过这一节就先说明情况,等用户答复再发布

**汇报:**

- 第一行报计分方式和真实结论。✅ 只在量化达标且上面 8 条都做完时用,不要用 100 分当卖点
- 没做的写「未检查」,不用「应该没问题」代替;没测到的数值标「估计」,能不写就不写
- 用了 `--map` 时同时报按序号的分数和原因
