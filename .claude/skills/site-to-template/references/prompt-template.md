# 第 3 步 · 写提示词(prompt.md)

规范全文在 `design-vault/docs/design-prompt-spec.md`(第三节标准结构、第五节检查清单)。这里是按 design-map.json 填空的骨架。全文**用英文**,只看 design-map.json 写。二级标题可以加序号(`## 4. Hero`)。所有数值都从 design-map 抄(它来自采集),design-map 里没有的值回第 1 步去量,不要估。例外是 768 到 1366:采集只有 1440 和 390,中间的宽度照 spec 的「Responsive」自己定,同样写数值。

目标是 AI 只凭这份文字就能复刻出和预览一样的页面,所以每个看得见的元素都要写满位置、尺寸、颜色、字体、文案、动效。

## 骨架

````markdown
# Prompt: {Brand} "{Hero 标题文案}" {页面类型,如 studio site / pricing section}

Build a {one-screen | full-page} **{页面类型} for a fictional {行业}, {Brand}**. {1–3 句:第一眼看到什么(主视觉 + 最显眼的特征),最主要的 2–3 个交互}. Use React with Tailwind CSS v4, motion/react for animation and lucide-react for icons{, plus lenis 1.x for smooth scrolling}. {No external images: everything is drawn in code. | Images are listed with exact URLs below.} Font: {Family} from Google Fonts, weights {400–600}. With an EN / 中文 switch (English by default).

## Scene and scale
- Background {hex}{; background layer: 渐变 CSS 原文 / 视频 URL "must be exactly this URL", `autoPlay loop muted playsInline`}.
- Reference viewport 1440×900. Content container at most {n}px wide, never closer than {gutter}px to either side of the window (`mx-auto w-[calc(100%-{2×gutter}px)] max-w-[{n}px]`).
- {缩放方式:sizes below are at 1440px; headline uses `clamp({min}px, {vw}vw, {max}px)` | S = containerWidth / 1440}.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family={Family}:wght@400;500;600;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "{Family}", ui-sans-serif, system-ui, sans-serif;
  --color-background: {hex};
  --color-surface: {hex};
  --color-foreground: {hex};
  --color-muted: {hex};
  --color-accent: {hex};
  --color-line: {rgba};
}
html { background: var(--color-background); color: var(--color-foreground); -webkit-font-smoothing: antialiased; }
.{effect-name} { … }          /* 每个特效贴完整 CSS,含伪元素、@keyframes */
```

## Navigation
- **Layout:** {n}px tall, {fixed | sticky | static} at top, `{完整类名}`.
- **Style:** {背景 / backdrop-filter / 底边线,写数值}.
- **Content:**
  - Logo: this exact SVG (`size-7`): `<svg viewBox="0 0 32 32">…</svg>`, then "{Brand}" ({n}px, {weight}, tracking {em}).
  - Links "{A} · {B} · {C}" ({n}px, {color}, {gap}px apart; hover → {color}, {ms}ms).
  - Button "{copy}" ({w}×{h}, radius {n}, {fg} on {bg}; hover → {变化}, {ms}ms {easing}).
  - Below 768px: links collapse into a `lucide Menu 20` button that opens {描述 + 数值}.
- **Motion:** {入场参数 | none}.

## Hero
- **Layout:** {位置、尺寸、网格列数和比例、gap、对齐},`{完整类名}`.
- **Style:** {背景、圆角、描边、特效类名}.
- **Content:**
  - Eyebrow "{copy}": {n}px, {weight}, tracking {em}, {color}.
  - Headline "{line 1} / {line 2}": {weight}, {n}px, tracking {em}, leading {n}, {color}.
  - Paragraph "{copy}": {n}px / {line-height}, {color}, max {n}px wide.
  - Buttons "{a}" ({样式 + hover}) and "{b}" ({样式 + hover}), {gap}px apart.
  - Visual: {图片 URL + 比例 + object-fit | 用代码画的构成,写尺寸和颜色}.
- **Motion:** parent stagger {s}; each child `initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}`.

## {其余区块,每块一节,同样四项:Layout / Style / Content / Motion}

## Footer
- **Layout:** `{完整类名}`, {列数和比例}.
- **Content:** brand column (logo + "{blurb}"); link columns with these exact headings and items: {Product}: {…}; {Company}: {…}; bottom bar "© 2026 {Brand} Inc. All rights reserved." ({n}px, {color}) and icons `lucide Github, Twitter, Linkedin 16`.
- **Motion:** {none | 参数}.

## Language (EN / 中文)
- {开关位置、字号 {n}px 和样式、默认语言、`localStorage.lang`、`?lang=`、`t()` 的规则、完整的 `CONTENT` 代码块,照 SKILL.md「双语」}

## Interaction
- {每个跨区块交互一条:触发 → 哪个属性从多少到多少 → 时长 / 缓动 / 弹簧 / 平滑系数 → 顺序和错开;能写公式就写公式}
- {滚动揭示:`initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: "easeOut" }}`,写清用在哪些区块}
- {钉屏 / 视差 / clip-path 揭示:写滚动距离、起止值、实现手法(`position: sticky` 还是 JS)}

## Load
- {入场时间线,写到毫秒:0ms nav; 120ms headline; 420ms visual …}

## Responsive
- 1366 and 1280: {容器和两侧边距各多少 px;整屏固定布局的缩放公式和小字下限}.
- 1024: {沿用桌面排法还是平板排法;列数、标题字号}.
- 768: {平板排法:列数、标题字号、两侧边距}.
- 390×844: {导航折叠方式}; {各网格变几列}; headline becomes {n}px; section padding becomes {n}px; side padding {n}px on both sides; {其他换位}.

## Reduced motion / fallback
- With `prefers-reduced-motion`: {去掉哪些动画,最终状态直接显示}.

## Design constraints
- Use only these colors: {色板}. No other accent.
- {每条克制项一行,来自 design-map 的 principles[restraint=true],如 "No box-shadows; depth comes only from 1px borders."}
- Only font weights {400 and 600}.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- {首屏整体:主视觉在哪、占多大、最大标题在几行}
- {最难的效果是否出现}
- {最关键的交互是否按参数发生}
- {手机版的关键换位}
- Content: no real brands, logos or domains.
````

## 每个区块必须有的四项

1. **Layout**:位置和尺寸(px / 百分比)、grid / flex + 列数 + gap + 对齐,含响应式;同时给完整类名串(App.tsx 照抄)
2. **Style**:背景、描边、圆角、阴影、特效类名,都写数值
3. **Content**:每个元素逐个列出,文字元素写原文(原创文案)、字族字重、字号、字距、行高、颜色;图标写 lucide 组件名 + 尺寸;图片写 URL 或占位方式;按钮写悬停变化
4. **Motion**:入场、滚动揭示、悬停都交代,没有的写 none

动效的依据是 design-map 的 `motion` 段:`appliesTo` 里没有这个区块就写 none;`hover` 里没有的元素不要加悬停效果。指针交互、平滑滚动、clip-path、钉屏写进 **Interaction**,给出可照写的数值,例如:
- 视差:`each layer translates by (pointer − viewport center) × factor, factors −0.02 / −0.0133 / −0.0067, eased with lerp 0.1 per frame, max 10px`
- 平滑滚动:`import Lenis from "lenis"`,给出 options,并在开场技术栈里点名 `lenis`
- clip-path:`clip-path: circle(0% at 25% 100%) → circle(130% at 25% 100%) when in view, 850ms ease, 400ms delay`

## 会切字的框

会切字的有两种:`overflow: hidden` 的框(逐行升起的标题、限高的样张),和只在自己框里上色的渐变字(`background-clip: text`)。笔画常常比行高高,斜体还会往右探出去。留空的写法只写在这里,用到时把 CSS 连同数值写进提示词:

```css
.line { display: block; overflow: hidden; padding: .12em 0 .2em; margin: -.12em 0 -.2em; }
.line + .line { margin-top: -.32em; }
.line > span { display: block; transform: translateY(140%); }   /* 升起后回到 0 */
.gradient-text { padding-bottom: .2em; margin-bottom: -.2em; }
@media (prefers-reduced-motion: reduce) { .line > span { transform: none; } }   /* 只关动画的话,标题会一直停在框外 */
```

- **内边距写在裁切框自己身上**,写在父元素上没有用。负外边距把它抵掉,行距和版面不变
- **第二行起上外边距是两个负值之和**:上下相邻的负外边距会合并,浏览器只取绝对值大的那个,不写这条每行会往下掉 .12em。父元素是 flex 或 grid 时不合并,删掉这一条
- **起始位移跟着加大**:至少 `100% + (上内边距 + 下内边距) ÷ 行高`,行高 .8 以上用 140%;有 É、Å 这类带重音的大写字母、行高又低于 .9 时用 150%。留在 110% 的话,动画开始前会露出字头。向上离场用同样大的负值
- **渐变字**:内边距加在写 `background-clip: text` 的那个元素上。字顶也没颜色时,上面同样加 .12em 并抵掉
- **限高的斜体样张**:右边再加 `padding-right: .12em; margin-right: -.12em`
- 字体的笔画更高时,把内边距、外边距、位移一起加大;框高定死的,改字号(`abstract-rules.md`「换完字体重新量」)
- 改完跑 `gate.mjs selftest`,看第 16 项,再看一眼动画开始前有没有露出字头

3D Hero 的段落按 `three-hero/references/handoff.md` 写成一节(如 `## Hero 3D scene`),相机、材质、灯光、主体构成都写数值。

## 写法规则(摘自 spec 第一、四节)

- 颜色写 hex / rgba 或「55 % white」,不写「深灰」
- 尺寸写 px / % / vw 或 Tailwind 任意值,不写「大一点」
- 文案逐字给出,包括版权行、按钮里的箭头
- 一个位置一个答案,不写「可以用 A 或 B」
- 不写相对引用(「同上」「和 Hero 一样」),每节自成一体
- 不写形容词:clean / modern / sleek / elegant / premium / minimal / 高级感 / 干净 / 简约
- 有多种做法的地方点名实现手法
- Design constraints 至少三条禁令,全部来自 design-map 的 `principles` 和 `patterns`,不写「保持一致」

## 自检(写完立刻做)

```bash
grep -icE 'clean|modern|sleek|elegant|beautiful|premium|refined|minimal(ist)?|stunning|高级感|干净|现代感|简约' prompt.md   # 必须 0
grep -ic '{domain}' prompt.md                                   # 必须 0
grep -c '^## ' prompt.md                                        # 节数 ≥ 6
grep -ciE '^## ([0-9]+\. )?(Scene and scale|Design constraints|Acceptance check)' prompt.md   # 必须 3
# 正文里没有任何数字的节说明数值没写,必须为空(Design constraints、Acceptance check 除外)
awk 'function chk(){if(h!=""&&!d&&tolower(h)!~/acceptance|constraints/)print h} /^## /{chk(); h=$0; d=0; next} /[0-9]/{d=1} END{chk()}' prompt.md
```

然后按 spec 第五节逐项打勾,结果写进 README 的「检查清单」。
