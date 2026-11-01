# 第 3 步 · 写提示词(prompt.md)

规范全文在 `design-vault/docs/design-prompt-spec.md`。这里是按 design-map.json 填空的骨架。编号段落**用英文**,只看 design-map.json 写。

## 骨架

````markdown
Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with {≤25 words: 主视觉 + 最显眼的特征, e.g. "a dark two-column hero, a three-column glass feature grid and a tiered pricing table"}.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family={Family}:wght@400;500;600;700&display=swap`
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
```

2. The "{effect-name}" CSS:
Add this exact custom CSS for {用途}:
```css
.{effect-name} { … }
.{effect-name}::before { … }
```
(每个特效一小节;没有特效就写 "2. Custom CSS Effects: none." 并保留编号)

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: {描述:纯色 / 渐变 / 两层径向渐变 + 动画},with classes `…`. If design-map `assets[]` has a background image/video for this slot, give its full URL ("must be exactly this URL"; video with `autoPlay loop muted playsInline`); otherwise write "No external images or videos; use `background-image: radial-gradient(…)` as the placeholder."

4. Content Wrapper:
On top of the background, add a `relative z-10 mx-auto max-w-{…} px-6` container that holds the sections below in this exact order: Nav, Hero, …, Footer.

5. The Navigation (`<header>`):
- Container: `{完整类名,含 fixed/sticky、高度、backdrop}`
- Animation: `initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: "easeOut" }}`
- Layout: `flex h-{n} items-center justify-between`
- Content:
  - Logo: this exact SVG (`size-7`): `<svg viewBox="0 0 32 32">…</svg>` followed by the wordmark "{Name}" (`text-[15px] font-semibold tracking-tight`)
  - Links: Product, Pricing, Docs, Blog (`hidden md:flex gap-8 text-sm text-muted hover:text-foreground transition-colors`)
  - CTA: "Get started" (`{buttons.primary.tw}`)
  - Below `md`: replace links with a `Menu` icon button (`lucide Menu size={20}`)

6. The Hero (`<section>`):
- Container: `…`
- Animation: parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.08 } } }}`; each child `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}`
- Layout: `grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]`
- Content:
  - Eyebrow: "{copy}" (`…`)
  - Headline: "{copy}" (`…`)
  - Paragraph: "{copy}" (`…`)
  - Buttons: "{a}" (`primary tw`) and "{b}" (`secondary tw`), in a `flex gap-3`
  - Visual: a `aspect-[1.6/1] rounded-2xl` box with `background: linear-gradient(135deg, {accent} 0%, {background} 100%)` containing three `rounded-lg bg-white/10` blocks (`h-8 w-2/3`, `h-24 w-full`, `h-8 w-1/2`) stacked with `gap-3 p-6` as a UI placeholder. No external image.

7..N. {其余区块,每块同样的四行:Container / Animation / Layout / Content}

N+1. The Footer (`<footer>`):
- Container: `…`
- Layout: `grid gap-10 md:grid-cols-12`
- Content: brand column (logo + "{blurb}"), three link columns with these exact headings and items: Product: Features, Pricing, Changelog; Company: About, Blog, Careers; Legal: Privacy, Terms; bottom bar: "© 2026 {Name} Inc. All rights reserved." (`text-xs text-muted`) and three icons `Github, Twitter, Linkedin (size 16)`.

N+2. Responsive Notes:
- Below `md`: {导航折叠方式}; grids collapse to one column; h1 becomes `text-4xl`; section padding becomes `py-16`.
- Respect `prefers-reduced-motion`: disable the enter animations.

N+3. Design Constraints (do not deviate):
- Use exactly these colors and no others: {列出色板}. Do not introduce additional accent colors.
- Do not add box-shadows anywhere; depth comes only from the 1px `border-line` borders. ← 每条克制项一行,来自 design-map 的 principles[restraint=true]
- Use only font weights 400 and 600.
- Do not add decorative gradients, glows, blurs or background patterns beyond the ones specified above.
- Do not add sections, badges, icons or copy that are not listed above.
````

## 每个区块必须有的四行

1. **Container**:完整类名串,包含背景、内边距、圆角、边框;特效类名写在这里
2. **Animation**:三种动效都要交代,没有的写 none:
   - 入场(首屏):`initial={{…}} animate={{…}} transition={{…}}`
   - 滚动揭示(首屏以下):`initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7, ease: "easeOut" }}`,有多个子项时写 `staggerChildren`
   - 悬停:写在对应元素的类名里(`hover:-translate-y-1 hover:border-white/20 transition-[transform,border-color] duration-300`)或 `whileHover={{ y: -4 }}`
3. **Layout**:grid / flex + 列数 + gap + 对齐,含响应式前缀
4. **Content**:子元素逐个列出 —— 文案原文(占位文案)+ 类名;图标写 lucide 组件名 + size;图片写占位方式;按钮要带悬停类名

指针交互、平滑滚动和 clip-path 揭示也写在对应区块的 Animation 行里,给出可直接照写的数值:
   - 视差:`each layer translates by (pointer − viewport center) × factor, factors −0.02 / −0.0133 / −0.0067, eased with lerp 0.1 per frame, max 10px`
   - 平滑滚动:写在第 3 段 Main App Structure 里,`import Lenis from "lenis"`,给出 options,并在开场依赖里点名 `lenis`
   - clip-path:`initial clip-path: circle(0% at 25% 100%) → circle(130% at 25% 100%) when in view, transition 0.85s ease 0.4s`

动效的依据是 design-map 的 `motion` 段:`appliesTo` 里没有这个区块就写 none;`hover` 里没有的元素不要加悬停效果。

## 写法规则(摘自 spec 第四节)

- 颜色写 hex / rgba 或带透明度的 Tailwind 类(`text-white/70`),不写「深灰」
- 尺寸写 Tailwind 类或任意值,不写「大一点」
- 文案逐字给出,包括版权行、按钮里的箭头
- 一个位置一个答案,不写「可以用 A 或 B」
- 不写相对引用(「同上」「和 Hero 一样」),每段自成一体
- 不写形容词:clean / modern / sleek / elegant / premium / minimal / 高级感 / 干净 / 简约
- 只写一个页面,不建议拆组件、不建议文件结构(除了 `App.tsx` 和 `index.css`)
- 最后一段 Design Constraints 必须有,至少三条禁令,全部来自 design-map 的 `principles` 和 `patterns`,不要泛泛地写「保持一致」

## 自检(写完立刻做)

```bash
grep -icE 'clean|modern|sleek|elegant|beautiful|premium|refined|minimal(ist)?|stunning|高级感|干净|现代感|简约' prompt.md   # 必须 0
grep -ic '{domain}' prompt.md    # 必须 0
grep -c '^[0-9]\+\. ' prompt.md  # 段落数 ≥ 6
```

然后按 spec 第五节逐项打勾,结果写进 README 的「检查清单」:

- [ ] 开场列出了全部依赖库
- [ ] 字体有 Google Fonts 链接,并指定了 Tailwind 变量
- [ ] 每个特殊视觉效果都有可直接粘贴的 CSS
- [ ] 每个素材位置都有完整地址(图库外链或 `./assets/` 相对路径,写 "must be exactly this URL";相对路径加 "Replace with your own image")或明确的占位说明
- [ ] 每个区块都有容器类名、布局类名、内容原文
- [ ] 所有动画都有具体参数(时长、延迟、缓动)
- [ ] 所有图标都写了 lucide 组件名和尺寸
- [ ] logo 是完整 SVG 代码
- [ ] 全文没有形容词式描述、没有相对引用、没有二选一
- [ ] 不看任何截图,仅凭文字就能还原页面
