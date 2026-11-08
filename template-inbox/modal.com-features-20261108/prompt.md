Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black platform features section: green eyebrow, three-line headline, pill button, three hairline-divided columns with animated isometric wireframes, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet; set Inter as the root Tailwind `--font-sans` and DM Mono as `--font-mono`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=DM+Mono:wght@400&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-background: #131412;
  --color-foreground: #e3e5e1;
  --color-muted: #a8aba6;
  --color-accent: #7fee64;
  --color-ink: #10120f;
  --color-signal: #56d8ff;
  --color-ember: #fb7455;
  --color-violet: #ad75f7;
}
html { background: #131412; color: #e3e5e1; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .headline { line-height: 1.3; }
```

2. Custom CSS Effects:
2a. The "lang-switch" CSS (a hairline grey-white pill in the section's top-right corner; the active language is filled #e3e5e1 with #10120f text):
```css
.lang-switch { position: absolute; top: 16px; right: 24px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(227, 229, 225, 0.4); border-radius: 48px; }
.lang-switch button { height: 24px; padding: 0 10px; border: 0; border-radius: 48px; background: transparent; color: #a8aba6; font: 400 12px/1 "DM Mono", "Noto Sans SC", ui-monospace, monospace; cursor: pointer; transition: background-color 0.2s cubic-bezier(0.165, 0.84, 0.44, 1), color 0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
.lang-switch button:hover { color: #e3e5e1; }
.lang-switch button[aria-pressed="true"] { background: #e3e5e1; color: #10120f; }
@media (min-width: 1024px) { .lang-switch { top: 40px; right: 64px; } }
```
2b. The "wireframe loop" CSS (dashed strokes crawl along their path; coloured nodes breathe):
```css
@keyframes dash-flow { to { stroke-dashoffset: -12; } }
.flow { stroke-dasharray: 2 4; animation: dash-flow 2s linear infinite; }
@keyframes breathe { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
.node { animation: breathe 2.8s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { .flow, .node { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main>` with exactly these classes: `relative min-h-screen bg-background py-[10vh] font-sans text-foreground`.
- Background layer (first child of `<main>`, `aria-hidden`, `data-s2t-ignore`): `pointer-events-none fixed inset-0 bg-background`. Solid colour only. No external images or videos.

4. Content Wrapper:
After the background layer, `<main>` holds a single `<section>` (the features section below). Nothing else.

5. The Features Section (`<section aria-label="Ferrite platform features">`):
- Container: `relative mx-auto w-full max-w-[1546px] px-6 py-16 lg:px-16 lg:py-36`.
- Inner column: `mx-auto flex max-w-[1418px] flex-col gap-16 lg:gap-20`, holding the header block and the columns grid.
- Header block: `flex flex-col gap-8` containing
  - a grid `grid grid-cols-6 items-end gap-x-5 gap-y-8 lg:grid-cols-[repeat(24,minmax(0,1fr))]` with one cell `col-span-6 flex flex-col gap-4 lg:col-span-9` that holds:
    - Eyebrow row `flex items-center gap-1.5`: an icon tile `flex size-5 items-center justify-center rounded-[4px] bg-accent/15` with this exact SVG inside: `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0.8 10.6 3.4v5.2L6 11.2 1.4 8.6V3.4Z M6 3.2 3.6 4.6v2.8L6 8.8l2.4-1.4V4.6Z" fill="#7fee64" fill-rule="evenodd"/></svg>`, then the label "Runtime" (`text-[12px] font-medium leading-5 tracking-[0.03em] text-accent lg:text-[13px]`).
    - Headline `<h2>`: "Compute shaped around the way your models actually run" (`headline text-[31px] font-normal leading-9 tracking-[-0.01em] text-foreground lg:text-[38px] lg:leading-[44px]`); at 1440px it wraps to three lines inside the 9-column cell.
  - Button `<a href="#">`: "Learn more" (`cta-button inline-flex h-9 w-fit items-center rounded-[48px] bg-foreground px-4 text-[16px] font-medium leading-6 text-ink transition-colors duration-200 ease-out hover:bg-white`).
- Columns grid: `grid grid-cols-1 gap-y-14 lg:grid-cols-[repeat(24,minmax(0,1fr))] lg:gap-x-5 lg:gap-y-12`, three `<article>` columns, each `flex flex-col items-start gap-4 border-t border-white/10 pt-4 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-4 lg:pt-0` (desktop: a 1px rgba(255,255,255,0.1) vertical rule on the left running the full column height; phone: the same rule turns horizontal on top). Each column contains, in order:
  - Index: "1" / "2" / "3" (`font-mono text-[13px] leading-5 tracking-[0.03em] text-muted lg:text-[14px] lg:leading-6`).
  - Art box `flex h-[325px] w-full items-center justify-center lg:h-[375px]` holding an inline SVG `viewBox="0 0 240 240" width="290" height="290" fill="none" stroke="#e3e5e1" stroke-width="1" aria-hidden="true"` (art below).
  - Text block `flex flex-1 flex-col items-start gap-6 lg:pr-8` > `flex flex-col gap-2` with an `<h3>` (`text-[17px] font-normal leading-6 text-foreground lg:text-[18px]`) and a `<p>` (`text-[16px] leading-6 text-muted`).
- Column copy:
  1. "Building blocks for every kind of workload" / "Jobs for batch compute, isolated runners for untrusted scripts, and endpoints for real-time inference, plus queues and secrets."
  2. "A shared volume layer for checkpoints and datasets" / "A cached file layer that streams weights, images, and training data at full speed to every region your jobs start in."
  3. "Cold starts measured in seconds" / "Ferrite runs a purpose-built container runtime tuned for large images and fast GPU placement."
- Art (all paths in the 240×240 viewBox; `flow` = class `flow`, `node` = class `node`; node groups use `stroke="#131412" stroke-width="2"`; node `animation-delay` values are listed in order):
  - Art 1 "orbit": `<circle cx="120" cy="120" r="100" stroke-opacity="0.7"/>`; flow `<circle cx="120" cy="120" r="60" stroke-opacity="0.45"/>`; flow path `stroke-opacity="0.5"` `d="M120 96V20M120 144V220M96 120H20M144 120H220M137 103 190.7 49.3M137 137 190.7 190.7M103 137 49.3 190.7M103 103 49.3 49.3"`; `<rect x="96" y="96" width="48" height="48" stroke-opacity="0.7"/>`; flow path `stroke-opacity="0.6"` `d="M120 106 134 120 120 134 106 120Z"`; nodes `fill="#56d8ff"` (diamonds), delays 0 / .7 / 1.4 / 2.1 / .35 / 1.05 / 1.75 / 2.45s: `M120 14 126 20 120 26 114 20Z`, `M220 114 226 120 220 126 214 120Z`, `M120 214 126 220 120 226 114 220Z`, `M20 114 26 120 20 126 14 120Z`, `M162.4 73.6 166.4 77.6 162.4 81.6 158.4 77.6Z`, `M162.4 158.4 166.4 162.4 162.4 166.4 158.4 162.4Z`, `M77.6 158.4 81.6 162.4 77.6 166.4 73.6 162.4Z`, `M77.6 73.6 81.6 77.6 77.6 81.6 73.6 77.6Z`.
  - Art 2 "stack": flow path `stroke-opacity="0.45"` `d="M44 150 120 194 196 150M44 150V166L120 210 196 166V150M120 194V210"` (ghost bottom slab); path `stroke-opacity="0.7"` `d="M56.8 102.6 44 110M183.2 102.6 196 110M44 110 120 154 196 110M44 110V126L120 170 196 126V110M120 154V170"` (middle slab); path `stroke-opacity="0.7"` `d="M120 17 212 70 120 123 28 70ZM28 70V86L120 139 212 86V70M120 123V139"` (top slab); flow path `stroke-opacity="0.5"` `d="M120 123 120 17M28 70 212 70"`; nodes `fill="#fb7455"` circles `r="4.5"` at (120,17), (212,70), (28,70), (120,154), delays 0 / .7 / 1.4 / 2.1s.
  - Art 3 "hex cube": path `stroke-opacity="0.7"` `d="M120 20 206.6 70V170L120 220 33.4 170V70Z"`; flow path `stroke-opacity="0.5"` `d="M120 84V20M151.2 102 206.6 70M151.2 138 206.6 170M120 156V220M88.8 138 33.4 170M88.8 102 33.4 70"`; path `stroke-opacity="0.8"` `d="M120 84 151.2 102V138L120 156 88.8 138V102ZM120 120 88.8 102M120 120 151.2 102M120 120V156"`; nodes `fill="#ad75f7"` squares `width="8" height="8"` at (116,16), (202.6,66), (202.6,166), (116,216), (29.4,166), (29.4,66), delays 0 / .47 / .93 / 1.4 / 1.87 / 2.33s.
- Language switch (last child of the section, so it sits after the content in the DOM): a `div` with `className="lang-switch"`, `role="group"`, `aria-label="Language"`, holding two `<button type="button">`: `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each with `aria-pressed` equal to whether it is the current language.
- Animation:
  - Enter: none.
  - Scroll reveal: none.
  - Loop: dashed `flow` strokes crawl and the coloured `node` shapes breathe (section 2b).
  - Hover: the "Learn more" button background goes from #e3e5e1 to #ffffff in 200ms; the language buttons change colour (section 2a). Columns have no hover state.

6. Language (EN / 中文):
- Default language `en`; the choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and the aria-labels go through `t()`. "Ferrite" stays in English; the column indexes stay as digits.
- Chinese dictionary (must be exactly this):
```json
{
  "Ferrite · Platform Features": "Ferrite · 平台功能",
  "Ferrite platform features": "Ferrite 平台功能",
  "Language": "语言",
  "Runtime": "运行时",
  "Compute shaped around the way your models actually run": "围绕模型真实的运行方式，重新打造的算力平台",
  "Learn more": "了解更多",
  "Building blocks for every kind of workload": "覆盖各类工作负载的基础组件",
  "Jobs for batch compute, isolated runners for untrusted scripts, and endpoints for real-time inference, plus queues and secrets.": "批量计算用任务，不可信脚本交给隔离运行器，实时推理走接口端点，队列和密钥也一并备好。",
  "A shared volume layer for checkpoints and datasets": "检查点和数据集共用的一层存储卷",
  "A cached file layer that streams weights, images, and training data at full speed to every region your jobs start in.": "带缓存的文件层，把权重、镜像和训练数据全速送到每个启动任务的区域。",
  "Cold starts measured in seconds": "冷启动以秒计",
  "Ferrite runs a purpose-built container runtime tuned for large images and fast GPU placement.": "Ferrite 自研容器运行时，专为大镜像和快速分配 GPU 调校。"
}
```
- In Chinese, `tracking-*` letter-spacing resets to 0 and the headline line height becomes 1.3 (section 1).

7. Responsive Notes:
- Below `lg` (1024px): section padding becomes `px-6 py-16`, the headline drops to 31px / 36px, the three columns stack vertically with a 56px gap, and each column's left rule becomes a top rule (`border-t pt-4`); art boxes shrink to 325px tall.
- The language switch stays visible at every width (16px / 24px from the corner on phones, 40px / 64px on desktop).
- Respect `prefers-reduced-motion`: dashes stop crawling and nodes stop breathing.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #131412, #e3e5e1, #a8aba6, #7fee64 (also at 15% for the eyebrow tile), #10120f, #ffffff (button hover, and white at 10% for the rules), plus the three node colours #56d8ff, #fb7455, #ad75f7 which appear only inside the art.
- Do not add box-shadows, gradients, glows or blur anywhere; separation comes only from the 1px white/10 rules.
- Columns are not cards: no background fill, no radius, no padding box; only the left rule (top rule on phones).
- Wireframe strokes stay 1px #e3e5e1 with the listed opacities; do not fill shapes, thicken lines, or add lucide icons (none are used).
- Type uses only Inter 400 / 500 and DM Mono 400 for the indexes; no bold, no uppercase.
- Do not add sections, badges, links or copy that are not listed above.
