Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a white four-column stats wall with three offset colour panels, rolling counters and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter Tight as a variable axis so weight 450 renders exactly):
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-paper: #ffffff;
  --color-ink: #232323;
  --color-mint: #a1ffcb;
  --color-stone: #d9d9d9;
}
html {
  min-height: 100%;
  background-color: #ffffff;
  color: #232323;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .stat-cap { line-height: 1.5; }
```

2. The "rolling counter" CSS:
Add this exact custom CSS. Every digit of a stat is a vertical strip of 0–9 inside a 1em-tall window; the strip slides up to its digit when the panel enters the viewport.
```css
.odo { display: inline-flex; align-items: flex-start; height: 1em; overflow: hidden; line-height: 1; }
.odo-ch { display: block; height: 1em; line-height: 1; }
.odo-col { position: relative; display: block; height: 1em; overflow: hidden; }
.odo-sizer { display: block; height: 1em; line-height: 1; visibility: hidden; }
.odo-strip {
  position: absolute; top: 0; left: 50%; margin-left: -0.5em; width: 1em;
  display: flex; flex-direction: column; text-align: center;
  transform: translateY(0);
  transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.odo-strip > span { display: block; height: 1em; line-height: 1; }
@media (prefers-reduced-motion: reduce) { .odo-strip { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="relative flex min-h-screen flex-col justify-center py-[10vh] font-sans text-ink">`. The 10vh above and below only frames the block; `<main>` holds exactly one child, the Stats section.
- Page background: the first child of the page is `<div aria-hidden="true" className="fixed inset-0 -z-10 bg-paper" />`, plain white #ffffff, no image, no pattern.
- Provide `LangContext` (section 6) around `<main>`.
- No images, videos or icons.

4. The Stats (`<section>`):
- Container: `<section aria-label="Track record" className="relative grid grid-cols-4 border-t border-ink bg-paper md:h-[1000px]">`. Four equal columns at every width (each column 360px at 1440px wide); the section is exactly 1000px tall from `md` up.
- Lines: the 1px #232323 top border of the section, a 1px #232323 vertical line on the left edge of column 3 (the split between the left and right halves), and hairline box-shadows on the panels as listed below. No other borders.
- Three cells, in this DOM order (this is also the mobile stacking order):
  1. Dark cell: `<div className="col-span-4 md:col-span-1 md:col-start-3 md:row-start-1 md:border-l md:border-ink">` containing the panel `<div className="stat-panel relative flex h-[200px] flex-col justify-between bg-ink p-[20px] text-paper md:sticky md:top-0">`. It hugs the top of column 3 and is 360 × 200px.
  2. Mint cell: `<div className="col-span-4 md:col-span-2 md:col-start-1 md:row-start-1 md:pt-[200px]">` containing the panel `<div className="stat-panel relative flex h-[200px] flex-col justify-between bg-mint p-[20px] md:h-full md:shadow-[inset_0_1px_0_0_#232323]">`. It fills the left half (720px) from 200px below the top line down to the bottom of the section (720 × 800px).
  3. Stone cell: `<div className="col-span-4 md:col-span-1 md:col-start-4 md:row-start-1 md:pt-[200px]">` containing the panel `<div className="stat-panel relative flex h-[200px] flex-col justify-between bg-stone p-[20px] shadow-[0_1px_0_0_#232323] md:sticky md:top-0 md:h-[400px] md:shadow-[inset_1px_0_0_0_#232323,0_1px_0_0_#232323]">`. It starts 200px below the top line in column 4 and is 360 × 400px; below it column 4 stays white.
- White gaps stay open: column 3 below the dark panel, column 4 above and below the stone panel, and the strip above the mint panel are plain white.
- Inside each panel, top to bottom:
  - The figure: `<div className="stat-num font-[450] leading-none tracking-[-0.04em] {size}">` holding `<span className="sr-only">{value}</span>` and the rolling counter `<span aria-hidden="true" className="odo">` (section 2). Sizes: mint `text-[80px] md:text-[clamp(80px,61.6px_+_4.9vw,140px)]` (132px at 1440px, capped at 140px from about 1595px), dark `text-[80px]` at every width, stone `text-[80px] md:text-[clamp(64px,67.7px_+_3.27vw,120px)]` (115px at 1440px, capped at 120px).
  - The caption: `<p className="stat-cap text-[16px] font-[450] leading-[1.3] tracking-[-0.04em]">`; in the mint panel it is right-aligned at the bottom right (`self-end text-right`), in the dark and stone panels it sits at the bottom left.
- Stat content, exactly:
  - Dark: value "600+", caption "Hires closed since 2009" (white text).
  - Mint: value "$2M-6M", caption "Span of signed packages".
  - Stone: value "17+", caption "Years on the hiring desk".
- Rolling counter markup: split the value into characters. Each digit becomes `<span className="odo-col">` holding an invisible sizer `<span className="odo-sizer">{digit}</span>` (so the column is exactly as wide as its final digit) and `<span className="odo-strip" style={{ transform: `translateY(-${shown ? digit : 0}em)`, transitionDelay: `${index * 0.08}s` }}>` with ten children `<span>0</span>` … `<span>9</span>`; every other character ("$", "M", "-", "+") is a static `<span className="odo-ch">`. The value uses a plain hyphen-minus: "$2M-6M". `index` counts digits only, from the left.
- Animation: no entrance fade, no slide. Scroll trigger only for the counters: each panel watches itself with `useInView(ref, { once: true, amount: 0.4 })` from `motion/react`; when it becomes true, `shown` flips and every strip slides from 0 to its digit with `transition: transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)` and a 0.08s stagger per digit. With `prefers-reduced-motion: reduce` (use `useReducedMotion()`), `shown` is true from the start and there is no transition. No hover effects anywhere; no pointer effects.

5. Responsive Notes:
- `md` (768px) and up: the offset four-column wall above; the dark and stone panels are `position: sticky; top: 0` inside their columns while the section scrolls past.
- Below `md`: the three panels stack full width in the order dark, mint, stone, each exactly 200px tall with 20px padding; all three figures are 80px; the column line is hidden (the `md:` border), the mint top hairline is dropped, the stone panel keeps its 1px bottom hairline. The section is 600px tall.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="absolute -top-[44px] right-[16px] z-10 flex items-center gap-[2px] rounded-full border border-ink p-[2px] text-[12px] font-[450] leading-none md:right-[20px] md:top-[20px]">`, the last child of the section. On desktop it sits in the white top-right corner of column 4 (above the stone panel); below `md` it sits in the white page margin just above the section's top-right corner, so it never lands on the black panel.
- Buttons: `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `rounded-full px-[10px] py-[5px] transition-colors duration-200`; active `bg-ink text-paper` with `aria-pressed="true"`, inactive `text-ink hover:bg-ink/10`.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; captions and aria-labels go through `t()`; the figures stay as written in both languages. The stats are a module-level constant array.
- Chinese text uses Noto Sans SC (already in the font stack); `html[lang="zh-CN"]` resets letter-spacing to 0 and gives captions line-height 1.5.
- The Chinese dictionary must be exactly this:
```json
{
  "Track record": "业绩概览",
  "Language": "语言",
  "Hires closed since 2009": "2009 年以来完成的录用",
  "Span of signed packages": "近期签约薪酬区间",
  "Years on the hiring desk": "深耕招聘一线的年数"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors and no others: #ffffff, #232323, #a1ffcb, #d9d9d9. Text is #232323 on white, mint and stone, and #ffffff on the #232323 panel.
- Square corners on every panel and on the section: no border-radius anywhere except the language switch pill.
- No drop shadows; the only box-shadows are the 1px #232323 hairlines listed in section 4 (they draw lines, not depth).
- No gradients, blur, textures, icons, images or decorative shapes.
- One weight only: 450 for figures and captions; no bold.
- Do not add headings, eyebrows, buttons, links or copy beyond the three figures, three captions and the language switch.
- Keep the offset arrangement: mint anchored to the bottom of the left half, dark anchored to the top of column 3, stone starting 200px down in column 4; never align the three panels into one row and never fill the white gaps.
