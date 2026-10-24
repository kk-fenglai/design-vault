# 设计提示词规范(Design Prompt Spec)

一份「设计提示词」的目标是:**任何 AI 建站工具(Claude、Bolt、v0、AI Studio)拿到它,都能一次性还原出同一个页面**。它不是描述"想要什么感觉",而是一张精确到类名的施工图纸。

本规范用于:
- 为 Design Vault 里收藏的作品撰写「提示词」字段
- 从网址 / 截图 / 现有代码反推提示词
- 判断别人给的提示词是否完整可用

---

## 一、核心原则

| # | 原则 | 说明 |
|---|---|---|
| 1 | **确定性优先** | 能写死的一律写死:颜色写 hex/rgba,间距写 Tailwind 类,动画写具体参数。不写「柔和的」「现代感」这类形容词 |
| 2 | **代码胜过描述** | 视觉效果的核心(特殊边框、渐变、字体、关键帧)直接贴 CSS 原文,不要用文字描述 |
| 3 | **素材给地址** | 视频、图片、字体给可直接访问的 URL;没有素材就明确写占位方式(如「同色系渐变色块」) |
| 4 | **文案逐字给出** | 标题、按钮、导航、链接、版权行全部写出原文,AI 不需要编造任何内容 |
| 5 | **一段只管一块** | 按区块编号拆分,每段只描述一个结构单元,避免描述交织 |
| 6 | **用 "exact" 锁定** | 对必须原样执行的内容明确写 `exact` / `exactly`,抑制 AI 的「优化」冲动 |
| 7 | **可独立运行** | 不依赖上下文、不引用「上面那个」「类似之前的」,一份提示词自成一体 |

---

## 二、动笔前先拆解:5 个区块 × 6 层

**纵向:页面由哪些区块组成**——决定提示词怎么**分段**。

| # | 区块 | 作用 |
|---|---|---|
| 1 | 导航栏 Nav | 告诉用户「这是谁、能去哪」 |
| 2 | 首屏 Hero | 3 秒内说清价值 |
| 3 | 内容区 Content | 证明首屏的话(功能、作品、数据、流程),常拆成 2~4 小节 |
| 4 | 信任与转化 Proof/CTA | 评价、logo 墙、价格表、FAQ、再一次的按钮(可选) |
| 5 | 页脚 Footer | 兜底导航、法律信息 |

**横向:每个区块由哪几层叠成**——决定每段要**写全哪些东西**。

| 层 | 提示词里要写的 |
|---|---|
| 结构 | 元素类型、嵌套关系、区块顺序 |
| 布局 | 网格列数、间距、最大宽度、断点 |
| 样式 | 颜色、字体、圆角、阴影、特效 CSS |
| 内容 | 逐字文案、图标名、素材 URL |
| 动效 | 入场、悬停、滚动触发的具体参数 |
| 数据/逻辑 | 表单、筛选、状态(展示型页面通常没有) |

在 Design Vault 中:**功能区模板 = 单个区块**写满前 5 层;**行业整站模板 = 整页**,按区块逐段写。效果差的提示词通常只写了结构和内容两层,样式和动效全靠 AI 猜。

---

## 三、标准结构

提示词按以下顺序组织,**编号段落用英文书写**(各建站工具对英文提示词的遵循度最高),本规范说明用中文。

```
0. 开场:一句话目标 + 技术栈
1. Global CSS & Fonts      全局样式、字体、CSS 变量
2. Custom CSS Effects      特殊视觉效果的原始 CSS
3. Main App Structure      根容器、背景层(视频/图片/渐变)
4. Content Wrapper         内容容器、层级、整体布局走向
5..N. Sections             每个区块一段(导航、Hero、内容区、页脚……)
N+1. Animations            (可选)统一的动效规则,若各区块已写明则省略
N+2. Responsive Notes      (可选)断点行为,若已写进类名则省略
```

### 0. 开场

一句话说明「做什么 + 用什么」,必须列出全部依赖库。

```
Create a React frontend using Tailwind CSS v4, the `motion/react` library for
animations, and `lucide-react` for icons. I want to build a page with
[一句话概括页面:主视觉 + 最显眼的特征].

Please follow these exact specifications:
```

- 技术栈固定写法:`React` + `Tailwind CSS v4`,动效用 `motion/react`,图标用 `lucide-react`;用到其他库(如 three.js、hls.js)必须在这里点名
- 页面概括 ≤ 25 词,只写结构性特征(如 "an immersive video background and a liquid glass footer")

### 1. Global CSS & Fonts

- 指明文件名(`index.css`)
- `@font-face` 原文贴出,并说明设为哪个 Tailwind 变量(`--font-sans`)
- 主题色若超过 3 个,用 CSS 变量列出:`--background: #121212;`

### 2. Custom CSS Effects

每个特效一个小节,格式:

```
2. The "[效果名]" CSS:
Add this exact custom CSS for [用途]:
.class-name { ... }
.class-name::before { ... }
```

- 必须是可直接粘贴的完整 CSS,含伪元素、`@keyframes`、`@property`
- 类名语义化(`liquid-glass`、`glow-text`),后文区块直接引用这个类名

### 3. Main App Structure

- 根元素标签 + **完整类名串**(用反引号包裹)
- 背景层:元素类型、定位类名、播放属性(`autoPlay` `loop` `muted` `playsInline`)、素材 URL
- 素材 URL 单独一句并写 "must be exactly this URL"

### 4. Content Wrapper

- 层级(`z-10`)、最大宽度(`max-w-7xl`)、主轴方向
- 说明区块之间的推挤关系(如「页脚被推到底部」)

### 5..N. 各区块

每个区块按这个模板写:

```
N. The [区块名] (`元素或组件`):
- 容器:`完整类名`
- 动画:`initial={{...}} animate={{...}} transition={{...}}`(没有就不写)
- 布局:网格/弹性 + 列数 + 间距类名
- 内容:
  - 子元素 A:内容原文 + (`类名`)
  - 子元素 B:……
```

规则:
- **类名写全**,包括响应式前缀(`md:`、`lg:`)和状态前缀(`hover:`)
- **列表类内容用「标题: 项1, 项2, 项3」** 一行写完,并在后面统一给出标题和项的类名
- **图标写 lucide 组件名 + 尺寸**:`Music2, Facebook, Twitter (sizes 16)`
- **SVG logo 贴完整 `<svg>` 代码**,不要写「一个四瓣形 logo」
- **交互写清触发条件**:「卡片 hover 时上移 4px」→ `hover:-translate-y-1 transition-transform duration-300`

### 动效参数写法

| 场景 | 写法 |
|---|---|
| 入场 | `initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}` |
| 滚动出现 | `whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}` |
| 依次出现 | 父级 `staggerChildren: 0.08`,子级用相同 variants |
| CSS 循环 | 贴 `@keyframes` 原文 + `animation` 简写 |

---

## 四、写作规则

**要写的:**
- 所有颜色:`#1a40ff`、`rgba(255,255,255,0.45)`、`text-white/70`
- 所有尺寸:`h-14`、`text-[10px]`、`rounded-3xl`、`p-6 md:p-10`
- 所有文案:包括版权行、占位提示、按钮箭头符号
- 层级关系:`z-[0]` 背景、`z-10` 内容、`z-40` 浮层

**不要写的:**
- 形容词:「高级感」「干净」「有呼吸感」
- 相对引用:「和上面一样的样式」「类似 Apple 官网」
- 选择题:「可以用 A 或 B」—— 只给一个答案
- 实现建议:「建议拆成组件」—— 结构由区块编号决定,不需要额外指导

**占位的写法:**
- 允许占位的地方显式声明:`an upper CTA (you can use a placeholder for the CTA)`
- 无素材时写清替代:`no external images; use a gradient from #0f172a to #4c1d95 as placeholder`

---

## 五、交付前检查清单

- [ ] 开场列出了全部依赖库
- [ ] 字体有 `@font-face` 原文或 Google Fonts 链接,并指定了 Tailwind 变量
- [ ] 每个特殊视觉效果都有可直接粘贴的 CSS
- [ ] 每个外部素材都有完整 URL,或明确的占位说明
- [ ] 每个区块都有容器类名、布局类名、内容原文
- [ ] 所有动画都有具体参数(时长、延迟、缓动)
- [ ] 所有图标都写了 lucide 组件名和尺寸
- [ ] logo 是完整 SVG 代码
- [ ] 全文没有形容词式描述、没有相对引用、没有二选一
- [ ] 不看任何截图,仅凭文字就能还原页面

---

## 六、示例骨架

以 Lumina 液态玻璃页脚为例(完整版见 Design Vault 中的对应作品),展示各段落的写法密度:

```
Create a React frontend using Tailwind CSS v4, the `motion/react` library for
animations, and `lucide-react` for icons. I want to build a page with an
immersive video background and a highly stylized "liquid glass" footer.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Add the following exact `@font-face` to the CSS file and set it as the root
Tailwind `--font-sans`:
@font-face { font-family: "Helvetica Regular"; src: url("…") … }

2. The "Liquid Glass" CSS:
Add this exact custom CSS for the liquid glass effect bordering:
.liquid-glass { … }
.liquid-glass::before { … }

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with `relative w-full min-h-[115vh] …`.
- Add a `<video>` fixed to the background (`fixed inset-0 w-full h-full
  object-cover z-[0]`) that auto-plays, loops, and is muted.
- The `src` for the video must be exactly this URL: `https://…mp4`

4. Content Wrapper:
On top of the video (`z-10`), add a `max-w-7xl` container that holds an upper
CTA (you can use a placeholder for the CTA) and pushes the footer to the bottom.

5. The Footer (`motion.footer`):
- Start it with these exact Framer Motion props: `initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4,
  ease: "easeOut" }}`
- Give it the classes: `liquid-glass w-full rounded-3xl p-6 md:p-10 …`.

6. Footer Layout - Top Grid: …
7. Footer Layout - Links Section: …
8. Footer Layout - Bottom Bar: …
```

---

## 七、在 Design Vault 中使用

- **收藏作品时**:按本规范写好提示词,填进上传表单的「提示词」栏;卡片和详情页都能一键复制
- **套用到本项目时**:粘贴的提示词视为**主题来源**——CSS、素材地址、文案、动画参数原样采用,结构适配到现有组件,不新建项目,不破坏上传/预览功能
- **反推提示词时**:先采集(截图 + 读取 CSS 变量、字体、关键帧),再按「标准结构」逐段填写,最后过一遍检查清单
- **版权边界**:只为自己的作品或公开免费的设计撰写提示词;付费提示词不复制、不反推
