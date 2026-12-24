# 设计提示词规范(Design Prompt Spec)

一份「设计提示词」的目标是:**任何 AI 建站工具(Claude、Grok Build（原 Cursor）、v0、AI Studio)拿到它,不看截图,都能一次复刻出和原作看不出区别的页面**。它不描述"想要什么感觉",而是一份写满数值的施工规格:每个看得见的元素都有位置、尺寸、颜色、文案,每个动效都有触发条件、时长、缓动和顺序,最后附一份验收清单。

写法参照 motionsites 的复刻提示词(Markdown 标题分节、尺度基准、数值化材质与动效、实现手法点名、验收清单)。2026-11-29 起所有新模板都按本规范写。旧模板里的编号段落格式(`Create a React frontend…` + `1. Global CSS & Fonts`…)不再新写,已有的不必改。

本规范用于:
- 为 Design Vault 里收藏的作品撰写「提示词」字段
- 从网址 / 截图 / 现有代码反推提示词
- 判断别人给的提示词是否完整可用

---

## 一、核心原则

| # | 原则 | 说明 |
|---|---|---|
| 1 | **数值代替形容词** | 颜色写 hex/rgba,尺寸写 px / % / vw(或 Tailwind 任意值类),动效写时长、延迟、缓动、物理参数。不写「柔和的」「现代感」。一组参数写完,可以接一句 "The result: …" 说明看起来是什么样,方便 AI 自查,但这句话不能代替参数 |
| 2 | **代码胜过描述** | 特殊效果(边框、渐变、滤镜、关键帧、shader 片段)直接贴可粘贴的 CSS / GLSL / 公式 |
| 3 | **素材给地址** | 视频、图片、字体给可直接访问的 URL,写 "must be exactly this URL";没有素材就写清占位方式(如「从 #0f172a 到 #4c1d95 的渐变」)或写明 "no images: everything is drawn in code" |
| 4 | **文案逐字给出** | 标题、按钮、导航、链接、版权行、按钮里的箭头全部写出原文,AI 不需要编任何内容 |
| 5 | **一节只管一件事** | 按 Markdown 二级标题分节,每节只写一个区块或一个系统(舞台、材质、交互……),不交织 |
| 6 | **先定尺度基准** | 写明参考视口和缩放方式(`S = containerWidth / 1440`、`k = W / 1918`、`clamp()`),后文尺寸一律写成参考值 × 基准,换屏幕不走样 |
| 7 | **点名关键实现手法** | 有多种做法、做法不同效果就不同的地方,写死用哪种(`ExtrudeGeometry`、`onBeforeCompile`、`backdrop-filter`、`mask-image`、`position: sticky` 还是 JS 钉屏)。这是 AI 最容易自己挑、也最容易跑偏的地方 |
| 8 | **验收写进提示词** | 末尾给出固定视口下肉眼可查的结果清单,等于这份提示词的测试用例 |
| 9 | **可独立运行** | 不引用「上面那个」「类似之前的」「像 Apple 官网」,一份提示词自成一体 |

**相似度从哪来。** 相似度不靠形容词,靠"没有一个值留给 AI 猜"。数值要来自采集(DOM 提取、截图测量、动效探针),不能凭感觉估。AI 猜的地方就是和原作不一样的地方,所以写完逐个元素问一遍:它的位置、尺寸、颜色、字体、文案、动效,哪一项还没写?

---

## 二、动笔前先拆解:区块 × 层

**纵向:页面由哪些区块组成**,决定提示词怎么**分节**。

| # | 区块 | 作用 |
|---|---|---|
| 1 | 导航栏 Nav | 告诉用户「这是谁、能去哪」 |
| 2 | 首屏 Hero | 3 秒内说清价值 |
| 3 | 内容区 Content | 证明首屏的话(功能、作品、数据、流程),常拆成 2~4 节 |
| 4 | 信任与转化 Proof/CTA | 评价、logo 墙、价格表、FAQ、再一次的按钮(可选) |
| 5 | 页脚 Footer | 兜底导航、法律信息 |

**横向:每个区块由哪几层叠成**,决定每节要**写全哪些东西**。

| 层 | 提示词里要写的 |
|---|---|
| 结构 | 元素类型、嵌套和叠放关系、区块顺序 |
| 布局 | 位置(px / 占容器的百分比)、网格列数、间距、最大宽度、断点 |
| 样式 | 颜色、字体(字号、字重、字距、行高)、圆角、描边、阴影、特效 CSS / 材质参数 |
| 内容 | 逐字文案、图标名和尺寸、素材 URL |
| 动效 | 入场、悬停、滚动、指针、点击的触发条件和参数 |
| 数据/逻辑 | 表单、筛选、状态切换(展示型页面通常没有) |

在 Design Vault 中:**功能区模板 = 单个区块**写满前 5 层;**行业整站模板 = 整页**,按区块逐节写。效果差的提示词通常只写了结构和内容两层,样式和动效全靠 AI 猜。

---

## 三、标准结构

全文**用英文**写(各建站工具对英文提示词的遵循度最高),本规范说明用中文。按以下顺序组织,没有的节省略,但 **Scene and scale、各区块、Design constraints、Acceptance check 必须有**:

```markdown
# Prompt: {Brand} "{标题文案}" {页面类型}

{开场段}

## Scene and scale
## Global styles
## {区块 1}            ← 每个区块一节,如 Navigation、Hero、Feature grid、Footer
## {区块 N}
## Interaction         ← 跨区块的交互系统(指针、拖拽、点击切换视图)
## States and data     ← 内页必填,其他可选
## Load               ← 入场时间线
## Responsive
## Reduced motion / fallback
## Design constraints
## Acceptance check ({W}×{H})
```

### 开场段

一段话,依次写:

1. **做什么**:`Build a one-screen / full-page **{页面类型} for a fictional {行业}, {Brand}**.` 品牌、人物一律虚构
2. **第一眼看到什么**:1~3 句,主视觉 + 最显眼的特征 + 最主要的 2~3 个交互
3. **技术栈,带版本号**:
   - 常规页面:`Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons.`
   - WebGL / Canvas / 单文件演示:`Use plain HTML, CSS and JS with three.js 0.169.0 from jsDelivr (import map). No build step.`
   - 其他库(lenis、hls.js、gsap)在这里点名,写版本
4. **素材政策**:`No images: all content is drawn in code.` 或 "Images are listed with exact URLs below."
5. **字体**:字族、来源(Google Fonts 链接 / 自托管 woff2)、字重范围
6. 有双语时写 `with an EN / 中文 switch (English by default).`

### Scene and scale

- 背景色(hex)、背景层(视频 / 渐变 / 画布)
- 参考视口(如 1440×900),内容容器的最大宽度,和窗口变窄时两侧至少留多少(px 或百分比)
- 缩放基准:`Layout scale: S = blockWidth / 1440; every size below written as n·S.` 或说明用 `clamp()`
- WebGL:相机 fov 和位置、`1 world unit = 1 CSS px at z = 0` 之类的换算、色调映射、DPR 上限、环境光和主光

### Global styles

- 颜色 tokens(3 个以上就列成 CSS 变量)
- 字体:`@font-face` 原文或 Google Fonts 链接,设为哪个变量(React 栈写 `--font-sans`)
- 每个特殊效果一小节,贴可直接粘贴的完整 CSS(含伪元素、`@keyframes`、`@property`),类名语义化(`liquid-glass`、`glow-text`),后文直接引用

### 每个区块一节

每节按这四项写,没有的写 none:

```markdown
## Hero
- **Layout:** 位置和尺寸(px / 百分比 / n·S)、网格或弹性布局、列数、间距、对齐;React 栈同时给完整类名串
- **Style:** 背景、描边、圆角、阴影、特效类名
- **Content:**
  - Eyebrow "REAL-TIME STUDIO": 11px, tracking .2em, 38 % white, at 13.5 % of the height.
  - Headline "Built / in light.": Inter 500, 96px (min(7.8vw, 20vh)), tracking −.045em, leading .97, #e4e4e7.
  - Button "Start free": 120×40, radius 6, #fafafa on #09090b; hover: background #36d67e, 200ms ease-out.
- **Motion:** 入场、滚动、悬停各写有或没有,有就给参数
```

规则:
- **每个文字元素都写**:原文、字族字重、字号、字距、行高、颜色(含透明度)、位置
- **列表类内容一行写完**:`Links "Studio · Materials · Pricing" (14px, 60 % white, brighten to 100 % on hover)`
- **图标**写库名 + 组件名 + 尺寸:`lucide ArrowRight 16`
- **logo** 贴完整 `<svg>` 代码,或写清几何构成(`a 14px square, radius 3, #fafafa`)
- **几何图形 / 复杂形状**写坐标(归一化或 px)和连接方式,不写「不规则的碎片」

### Interaction

每个交互按「触发 → 变化 → 参数 → 顺序」写:

- 触发条件:hover 哪个元素、指针移动、滚动到哪里、点击哪个按钮
- 变化:哪个属性从多少到多少
- 参数:时长、延迟、缓动(`cubic-bezier(.2,.8,.2,1)` 或命名缓动)、弹簧 `k 170, c 19`、重力、速度范围、平滑系数(`0.3 s exponential`、`lerp 0.1 per frame`)
- 顺序:谁先动、错开多少(`nav first, then 30 ms stagger`)
- 公式能写就写公式:`rotateY = x·7° − 1.2°`、`glow = .16 · exp(−1.6·(d/300)²)`

### States and data

**内页(Inner Pages)模板必填**,功能区和整站模板有状态切换时也写。内页的价值在状态和交互,所以每个状态都要能单独还原:

- **数据结构**:假数据的字段和类型,给 3~8 条完整样例,逐字写出(`{ id, role: "user" | "assistant", text, time }`)
- **状态清单**,每个状态写清楚画面上显示什么、怎么进入:
  - 空状态(第一次打开、没有数据)
  - 加载中(骨架屏或转圈,写尺寸、颜色、时长)
  - 正在输出 / 正在保存(如逐字输出 `28 ms per character`,光标样式)
  - 出错(提示文案原文、重试按钮)
  - 数据很多(滚动容器是哪一个、是否自动滚到底、分页还是无限滚动)
- **主流程脚本**:访客做什么 → 界面怎么变,一步一行。预览没有后端,回复、结果都是预写好的,写清楚按什么规则挑(按顺序轮流、按关键词匹配)
- **本地状态**:哪些操作会改数据(发送、删除、切换标签、折叠侧栏),刷新后是否保留(默认不保留)

### Load

入场时间线写到毫秒:每个元素从什么状态、在第几毫秒开始、持续多久、什么缓动。React 栈直接写 motion 参数:`initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}`。

### Responsive

六个宽度都要交代,每个写数值。相邻的宽度排法相同就并成一条,写明从多少到多少:

| 宽度 | 写什么 |
|---|---|
| 1440 | 参考视口,其余各节的数值就是它的 |
| 1366、1280 | 沿用 1440 的排法,容器跟着窗口变窄:`width: calc(100% - 2 × 边距)` 加 `max-width`,不写死宽度。整屏固定的布局按 `min(宽 / 1440, 高 / 900)` 整体缩放,笔记本屏也矮,只按宽度算会切掉底部;16px 以下的字不跟着缩 |
| 1024 | 写明沿用桌面排法还是平板排法。整体缩放最多用到这里,正文缩到约 12px 已是下限 |
| 768 | 单独写平板排法:列数、标题字号、谁换到谁下面。不把桌面整屏直接缩到这么窄 |
| 390(×844) | 哪些元素换位置、字号变成多少、网格变几列、导航怎么折叠、竖屏时图形怎么转置。大标题按屏宽定字号,最长的一行两侧都留边;写死 px 的位移和间距改成随屏宽变;放不下的代码行在自己的框里横向滚动 |

左右边距在每个宽度都有,左右都要写,不在某个断点归零。最小值和建议值跟自动检查用同一份,见 `.claude/skills/site-to-template/references/gate.md` 的 `edge-gap`。

### Reduced motion / fallback

`prefers-reduced-motion` 时去掉什么;WebGL 不可用时退回什么静态版本。

### Design constraints

至少三条禁令,来自原作刻意不做的事(克制项),不写「保持一致」这种空话:

```markdown
- Use only these colors: #050507, #17171b, #fafafa, #36d67e. No other accent.
- No box-shadows; depth comes only from the 1px rims.
- Only font weights 400 and 500.
- Do not add sections, badges, icons or copy that are not listed above.
```

### Acceptance check

给定视口(至少桌面 1440×900;有手机版就再写 390×844),列 4~8 条肉眼可查的结果:

- 第一条写首屏整体:主视觉在哪、占多大、最大的标题在哪一行
- 中间写最容易做错的几处:最难的效果、最关键的交互、时间线
- 最后一条固定:`Content: no real brands, logos or domains.`

---

## 四、写作规则

**要写的:**
- 所有颜色:`#1a40ff`、`rgba(255,255,255,.45)`、`55 % white`
- 所有尺寸:`96px`、`7.8 % of panel width`、`n·S`、`text-[10px]`、`rounded-3xl`
- 所有文案:包括版权行、占位提示、按钮箭头符号
- 层级关系:背景 / 内容 / 浮层分别在哪一层(`z-0` / `z-10` / `z-40`)
- 关键实现手法:用哪个 API / 哪种 CSS 特性

**不要写的:**
- 形容词:clean、modern、sleek、elegant、premium、minimal、高级感、干净、简约
- 相对引用:「和上面一样的样式」「类似 Apple 官网」
- 选择题:「可以用 A 或 B」,只给一个答案
- 文件结构建议:「建议拆成组件」(除了点名 `App.tsx`、`index.css` 或单个 `index.html`)

**占位的写法:**
- 允许占位的地方显式声明:`an upper CTA (you can use a placeholder for the CTA)`
- 无素材时写清替代:`no external images; use a gradient from #0f172a to #4c1d95 as placeholder`

---

## 五、交付前检查清单

- [ ] 开场写清了做什么、第一眼看到什么、技术栈和版本号、素材政策、字体
- [ ] Scene and scale 写了参考视口、容器边距和缩放基准
- [ ] 字体有 `@font-face` 原文或 Google Fonts 链接,并指定了变量
- [ ] 每个特殊视觉效果都有可直接粘贴的 CSS / 公式 / 材质参数
- [ ] 每个外部素材都有完整 URL,或明确的占位说明
- [ ] 每个文字元素都有原文、字族字重、字号、字距、行高、颜色、位置
- [ ] 每个动效都有触发条件、时长、延迟、缓动,多个元素时写了顺序和错开
- [ ] 所有图标都写了组件名和尺寸;logo 是完整 SVG 或几何构成
- [ ] 有多种做法的地方都点名了实现手法
- [ ] Responsive 六个宽度(390、768、1024、1280、1366、1440)都有交代,每个宽度左右都有边距;写了 Reduced motion / fallback
- [ ] 内页模板写了 States and data:数据结构和样例、空 / 加载 / 输出 / 出错 / 大量数据五种状态、主流程脚本
- [ ] Design constraints 至少三条禁令
- [ ] Acceptance check 给了视口,4~8 条,最后一条是没有真实品牌
- [ ] 全文没有形容词式描述、没有相对引用、没有二选一
- [ ] 不看任何截图,仅凭文字就能还原页面

---

## 六、示例骨架

一个虚构品牌的常规 React Hero,展示各节的写法密度(WebGL 页面同结构,Scene and scale 多写相机和材质):

````markdown
# Prompt: Lumen "Ship in daylight" hero

Build a one-screen **product hero for a fictional deploy tool, Lumen**. A near-black
page with a 120px two-line headline on the left and a floating glass terminal card
on the right that types out a deploy log; the card tilts toward the cursor. Use React
with Tailwind CSS v4, motion/react for animation and lucide-react for icons. No
images: everything is drawn in code. Font: Inter from Google Fonts, weights 400–600.
With an EN / 中文 switch (English by default).

## Scene and scale
- Background #08090b with one radial glow: `radial-gradient(60% 50% at 70% 40%, rgba(80,120,255,.18), transparent)`.
- Reference viewport 1440×900. Content container at most 1200px wide and never closer than
  24px to either side of the window (`mx-auto w-[calc(100%-48px)] max-w-[1200px]`), 120px from the top.
- Sizes below are at 1440px; the headline is `clamp(56px, 8.33vw, 120px)`.

## Global styles
```css
@import "tailwindcss";
@theme inline { --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif; }
.glass-card { background: rgba(255,255,255,.04); border: 1px solid rgba(255,255,255,.10);
  backdrop-filter: blur(18px) saturate(140%); border-radius: 16px; }
```

## Navigation
- **Layout:** 64px tall, `flex items-center justify-between`, full container width.
- **Content:**
  - Logo: a 14px square, radius 3, #fafafa, then "Lumen" (15px, 600, tracking −.01em).
  - Links "Product · Docs · Pricing" (14px, 60 % white, 32px apart; hover → 100 %, 150ms).
  - Button "Sign in" (14px, 500, 36px tall, 16px side padding, radius 8, 1px rgba(255,255,255,.14) border).
- **Motion:** fades in from y −8px, 500ms ease-out, at 0ms.

## Hero
…(每个元素同样写满)

## Interaction
- Terminal card tilt: rotateY = x·6°, rotateX = −y·4° (x, y ∈ [−1, 1] from the card center),
  smoothed with lerp 0.12 per frame; eases back to 0 over 400ms when the pointer leaves.

## Load
- 0ms nav; 120ms headline line 1, 200ms line 2 (opacity 0 → 1, y 24 → 0, 600ms easeOut);
  420ms card (scale .96 → 1, 700ms cubic-bezier(.2,.8,.2,1)); 900ms the log starts typing at 28 ms per character.

## Responsive
- 1366 and 1280: same two columns; the container keeps its 1200px, 83px and 40px from the sides; headline 114px and 107px.
- 1024: same two columns, container 976px, headline 85px.
- 768: one column, card under the headline at 100 % width; container 720px, headline 64px.
- 390: headline 56px, card 342px wide, 24px on both sides.

## Reduced motion / fallback
- No tilt, no typing: the full log is shown at once.

## Design constraints
- Only #08090b, #fafafa, 60 % white and the blue glow. No other accent.
- No drop shadows; the card's depth comes from blur and its 1px border.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900)
- The headline fills the left half in two lines; the card sits right of center, its top aligned with line 1.
- Moving the mouse tilts the card at most 6°; leaving the window settles it back.
- The log types in after the card lands.
- Content: no real brands, logos or domains.
````

---

## 七、在 Design Vault 中使用

- **收藏作品时**:按本规范写好提示词,填进上传表单的「提示词」栏;卡片和详情页都能一键复制
- **套用到本项目时**:粘贴的提示词视为**主题来源**,CSS、素材地址、文案、动画参数原样采用,结构适配到现有组件,不新建项目,不破坏上传/预览功能
- **反推提示词时**:先采集(截图 + 读取 CSS 变量、字体、关键帧、动效参数),再按「标准结构」逐节填写,最后过一遍检查清单
- **版权边界**:只为自己的作品或公开免费的设计撰写提示词;付费提示词不复制、不反推
