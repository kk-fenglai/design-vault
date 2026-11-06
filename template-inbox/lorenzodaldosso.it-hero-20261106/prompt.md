Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream three-band portfolio hero: pixel-cut name wordmark, 01 / 04 scroll counter with progress bar, and a service marquee, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: var(--paper);
  --color-foreground: #000310;
}
:root { --paper: #fffcf0; }
:root[data-theme="white"] { --paper: #ffffff; }
html, body { overflow-x: clip; }
html { background: var(--paper); color: #000310; -webkit-font-smoothing: antialiased; transition: background-color 0.6s ease; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Only font weight 400 is loaded and used, for both English and Chinese. Every piece of text uses the sans stack above. Exactly two colors exist on the page: ink `#000310` (all text, all 1px lines, the progress fill) and paper `#fffcf0` (the background; `#ffffff` only while the "White Edition" theme is on).

2. Custom CSS Effects:
The "display-xl" size (shared by the wordmark, both counter numbers and the marquee words; 135px at 1440px wide, it grows with the viewport above 1440px (9.375vw) and shrinks to 15.5vw on narrow screens so the wordmark stays on one line on phones):
```css
.display-xl { font-size: min(15.5vw, max(135px, 9.375vw)); line-height: 1; font-weight: 400; letter-spacing: -0.01em; white-space: nowrap; }
html[lang="zh-CN"] .display-xl { letter-spacing: 0; }
```

The "pixel glyph" CSS (the letter o and the digit 0 are drawn as square-pixel SVGs instead of font glyphs):
```css
.pixel-o { display: inline-block; width: 0.54em; height: 0.54em; margin: 0 0.035em; vertical-align: baseline; fill: currentColor; shape-rendering: crispEdges; }
.pixel-zero { display: inline-block; width: 0.5em; height: 0.72em; margin-right: 0.07em; vertical-align: baseline; fill: currentColor; shape-rendering: crispEdges; }
```

The "marquee" CSS:
```css
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-track { display: flex; width: max-content; animation: marquee 48s linear infinite; }
@keyframes word-rise { from { transform: translateY(110%); } to { transform: translateY(0); } }
.word-rise { display: inline-block; animation: word-rise 1.4s cubic-bezier(0.19, 1, 0.22, 1) both; }
@media (prefers-reduced-motion: reduce) { .marquee-track, .word-rise { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative bg-background text-foreground font-sans`.
- Background layer: none. The background is the flat `--paper` color. No external images or videos anywhere on the page; no icons are used, so nothing is imported from `lucide-react`.
- State kept in `App`: `lang` (`"en" | "zh"`, see section 8), `theme` (`"cream" | "white"`; on change set `document.documentElement.dataset.theme = theme`), and `step` (1–4, see section 6).

4. Content Wrapper:
No max-width container. `<main>` holds, in this exact order: the hero `<section>` (sections 5–7 describe its three bands) and one filler `<div data-s2t-ignore aria-hidden="true" className="h-[60vh] bg-background" />`. The filler is empty; it only gives the page 60vh of scroll so the progress bar moves.

5. The Hero `<section>` and its top band (wordmark):
- Container: `relative flex min-h-screen flex-col max-md:grid max-md:grid-cols-12 max-md:grid-rows-3`. Each of the three bands is `col-span-12 flex-1 basis-0` (three equal rows: 300px each at 1440×900). There is no navigation bar in this block.
- Top-right controls (`absolute right-[4vw] top-6 z-10 flex items-center gap-6 text-[12px] leading-none`), two items:
  - Theme button: `<button type="button" className="cursor-pointer">` showing "White Edition" while the theme is cream and "Cream Edition" while it is white; clicking toggles `theme`.
  - Language switch: `<div role="group" aria-label="Language" className="flex items-center gap-1.5">` with `<button data-lang="en">EN</button>`, a `<span aria-hidden="true">/</span>`, `<button data-lang="zh">中文</button>`. Both buttons: `cursor-pointer transition-opacity duration-300`; the active one `opacity-100`, the other `opacity-40 hover:opacity-100`; set `aria-pressed` on both.
- Top band: `col-span-12 flex flex-1 basis-0 items-center justify-center border-b border-foreground px-[4vw]`.
- Content: one `<h1 className="display-xl" aria-label="Nico Forsby">`. The visible letters are: "Nic", pixel o, " F", pixel o, "rsby". The pixel o is exactly this SVG (6×6 cells, a diamond ring):
  `<svg className="pixel-o" viewBox="0 0 6 6" aria-hidden="true"><rect x="2" y="0" width="2" height="1"/><rect x="1" y="1" width="1" height="1"/><rect x="4" y="1" width="1" height="1"/><rect x="0" y="2" width="1" height="2"/><rect x="5" y="2" width="1" height="2"/><rect x="1" y="4" width="1" height="1"/><rect x="4" y="4" width="1" height="1"/><rect x="2" y="5" width="2" height="1"/></svg>`
- Animation: none on the wordmark (no enter animation, no hover).

6. The Middle Band (scroll counter + progress bar):
- Container: `col-span-12 grid flex-1 basis-0 grid-cols-2 content-center items-center gap-y-6 border-b border-foreground px-[4vw] md:grid-cols-[1fr_minmax(0,864px)_1fr] md:px-0 min-[1441px]:grid-cols-[20vw_60vw_20vw]`.
- Left number (`display-xl flex items-baseline justify-self-start md:pl-[4vw]`): the pixel zero, then a rolling digit. The pixel zero is exactly this SVG: `<svg className="pixel-zero" viewBox="0 0 4 6" aria-hidden="true"><rect x="1" y="0" width="2" height="1"/><rect x="0" y="1" width="1" height="4"/><rect x="3" y="1" width="1" height="4"/><rect x="1" y="5" width="2" height="1"/></svg>`. The rolling digit is `<span className="inline-block h-[1em] overflow-hidden">` holding a column `<span className="flex flex-col">` of the digits 1, 2, 3, 4 (each `block h-[1em]`); the column is moved with `motion.span animate={{ y: `${-(step - 1)}em` }} transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}`.
- Middle column (`col-span-2 row-start-2 flex w-full max-w-[864px] min-[1441px]:max-w-[60vw] flex-col gap-[35px] justify-self-center md:col-span-1 md:col-start-2 md:row-start-1`), three rows:
  - "Hi. I'm Nico. I untangle interfaces. Yes, I also ship the code." (`text-center text-[12px] leading-none`)
  - Progress bar: track `relative h-5 w-full border border-foreground`, fill `absolute inset-y-0 left-0 bg-foreground` with `style={{ width: `${step * 25}%`, transition: "width 0.85s cubic-bezier(0.075, 0.82, 0.165, 1)" }}`.
  - Labels row `flex justify-between text-[12px] leading-none`: "Keep", "Going", "Down".
- Right number (`display-xl flex items-baseline justify-self-end col-start-2 row-start-1 md:col-start-3 md:pr-[4vw]`): the pixel zero, then "4". It never changes.
- Animation (scroll-driven): on `scroll` (passive) and on `resize`, compute `p = scrollY / (scrollHeight − innerHeight)` and `step = Math.min(4, 1 + Math.floor(p * 4))`. At the top of the page step is 1 (bar 25% full, counter 01); at the bottom step is 4 (bar full, counter 04). No hover effects.

7. The Bottom Band (service marquee):
- Container: `col-span-12 flex flex-1 basis-0 items-center overflow-hidden`.
- Scroll offset wrapper: `<div style={{ transform: `translateX(${-scrollY * 0.6}px)` }}>` (update `scrollY` from the same scroll listener), holding the track.
- Track: `<div className="marquee-track">` containing the list twice. The first copy is real links; the second copy is identical but wrapped in `aria-hidden="true"` and uses `<span>` instead of `<a>`.
- Each item: `<a href="#…" className="display-xl flex items-center">` = a word mask `<span className="inline-block overflow-hidden py-[0.12em]">` around `<span className="word-rise" style={{ animationDelay: `${i * 0.07}s` }}>{word}</span>`, followed by a separator: a `0.13em` square of ink, `<span aria-hidden="true" className="mx-[0.68em] inline-block size-[0.13em] bg-foreground" />`.
- Words, in this exact order, with these anchors: "Interface Design" (`#interface-design`), "Motion Systems" (`#motion-systems`), "Brand Sites" (`#brand-sites`), "Prototyping" (`#prototyping`), "Design Audits" (`#design-audits`), "Front-end Builds" (`#front-end-builds`).
- Animation: enter — every word rises from `translateY(110%)` to `0` in 1.4s `cubic-bezier(0.19, 1, 0.22, 1)` with a 0.07s stagger by index (both copies use the same delays); loop — the track slides `translateX(0 → -50%)` in 48s linear, infinite; scroll — the wrapper shifts left 0.6px per scrolled pixel. Hover: none.

8. Language (EN / 中文):
- The page has an EN / 中文 switch in the top-right controls (section 5). Default `en`; read the saved choice from `localStorage.lang` on mount and write it on change, both wrapped in `try/catch`; on change set `document.documentElement.lang` to `en` or `zh-CN`.
- Implement with `const LangContext = createContext({ lang: "en", setLang: (l) => {} })` and `useT()` returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string goes through `t()` except the name "Nico Forsby", the digits and the switch labels. The `aria-label` "Language" also goes through `t()`.
- The Chinese dictionary must be exactly this:
```json
{
  "White Edition": "白色版",
  "Cream Edition": "米色版",
  "Language": "语言",
  "Hi. I'm Nico. I untangle interfaces. Yes, I also ship the code.": "你好，我是 Nico。我负责把界面理顺，代码也一起交付。",
  "Keep": "继续",
  "Going": "向下",
  "Down": "浏览",
  "Interface Design": "界面设计",
  "Motion Systems": "动效系统",
  "Brand Sites": "品牌网站",
  "Prototyping": "原型制作",
  "Design Audits": "设计审查",
  "Front-end Builds": "前端搭建"
}
```

9. Responsive Notes:
- Below `md` the section becomes a 12-column grid with three equal rows (each band `col-span-12`); the wordmark stays on one line because `display-xl` is `min(15.5vw, max(135px, 9.375vw))` (≈60px at 390px wide).
- Below `md` the middle band puts the two numbers on the first row (01 left, 04 right) and the tagline + bar + labels full width on the second row, `px-[4vw]`.
- Above 1440px the middle band switches to `20vw / 60vw / 20vw` columns and the text column to `max-w-[60vw]`, so the bar keeps 60% of the width on wide screens (1152px at 1920, 1536px at 2560).
- The top-right controls stay visible at every width; the marquee keeps running on phones.
- Respect `prefers-reduced-motion`: the marquee loop and the word rise stop (the CSS in section 2 handles it); the counter still updates.

10. Design Constraints (do not deviate):
- Use exactly two colors: `#000310` and `#fffcf0` (`#ffffff` only replaces `#fffcf0` in the white theme). No accent color, no grey text; inactive controls use `opacity-40`, not another color.
- Do not add box-shadows, rounded corners, gradients, blurs or textures anywhere; structure comes only from the two full-width 1px ink lines between the bands and the 1px border of the progress bar.
- Use only font weight 400; hierarchy comes from size alone (135px display vs 12px labels), with nothing in between.
- Only the letter o in the name and the digit 0 in the counters are pixel glyphs; do not pixelate any other letters or the marquee words.
- Do not add a navigation bar, logo, buttons, images or copy that are not listed above.
