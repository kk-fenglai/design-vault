Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream results section: a monospace caps label over three stacked rounded strips with huge light serif numbers, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,300&family=Azeret+Mono:wght@300..400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-mono: "Azeret Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Newsreader", "Noto Serif SC", ui-serif, Georgia, serif;
  --color-cream: #f9f8f2;
  --color-strip: rgba(224, 221, 210, 0.5);
  --color-lime: #ecffb4;
  --color-ink: #333333;
  --color-graphite: #666666;
}
html {
  background: #f9f8f2;
  color: #333333;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS for the big numbers (the letter-spacing lives here, not in a `tracking-*` class, so the Chinese rule above never resets it):
```css
.proof-num {
  font-family: "Newsreader", ui-serif, Georgia, serif;
  font-weight: 300;
  font-optical-sizing: auto;
  line-height: 0.85;
  letter-spacing: -0.04em;
  white-space: nowrap;
}
@media (min-width: 1024px) {
  .proof-num { letter-spacing: -0.07em; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<main className="flex min-h-screen flex-col justify-center bg-cream py-[10vh] text-ink">`. The 10vh above and below only frames the block; `<main>` holds exactly one child, the Results section.
- Provide `LangContext` (see section 6) around `<main>`.
- No images, videos or icons anywhere.

4. The Results (`<section aria-labelledby="proof-label">`):
- Container: `<section className="w-full px-4">` (16px side padding).
- Grid: the section's only child, `<div className="relative mx-auto max-w-[1768px] pt-8 lg:grid lg:grid-cols-12 lg:gap-x-4 lg:pb-12 lg:pt-20">` (1768px max content width; 80px top / 48px bottom padding from `lg`). It holds exactly two children: the header row and the strip list.
- Header row: `<div className="relative mb-8 lg:col-span-12 lg:mb-12 xl:col-span-10 xl:col-start-2">` holding the label and the language switch.
  - Label: `<h2 id="proof-label" className="font-mono text-[12px] font-[360] uppercase leading-[1.15]">Numbers don't bluff</h2>`.
  - Language switch: wrapped in `<div className="absolute right-0 top-[-13px]">`, so it sits on the label line at the right edge of the row (see section 6).
- Strip list: `<div className="grid gap-y-3 pb-8 lg:col-span-12 xl:col-span-10 xl:col-start-2">` with three rows. Each row is `<div className="sticky bottom-8">` wrapping `<div style={{ transform }}>` (scroll scale, see Animation) wrapping the strip:
  `<a href="#" className="group grid gap-y-4 rounded-[8px] bg-strip p-4 backdrop-blur-[40px] transition duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] lg:grid-cols-12 lg:items-center lg:gap-x-4 lg:p-6 lg:hover:bg-lime">`
- Each strip contains, in this DOM order:
  - Client: `<div className="font-mono text-[12px] font-[360] leading-[1.15] lg:order-1 lg:col-span-2 lg:col-start-11 lg:text-right lg:text-graphite">`
  - Number: `<div className="proof-num text-[clamp(48px,16.4vw,112px)] lg:col-span-6 lg:text-[142px] xl:col-span-5">`
  - Note: `<p className="font-mono text-[12px] font-[360] leading-[1.15] text-graphite lg:col-span-4">`
- Strip content, in order (client — number — note):
  1. "Nimbra" — "$2.4B" — "valuation of Nimbra after relaunch"
  2. "Holloway Pay" — "$218M" — "Holloway Pay acquisition"
  3. "Pico Dumpling" — "512%" — "rise in Pico Dumpling's repeat orders"
- Animation:
  - Scroll scale (scrubbed, no easing): strips 2 and 3 grow as they rise into view. For row index `i` (0-based), take its unpinned top `top = listTop + i × (stripHeight + 12)` from the list's `getBoundingClientRect()`; `p = clamp((innerHeight − top) / (stripHeight + 32), 0, 1)`; transform = `translateY(${32 × (1 − p)}px) scale(${0.85 + 0.15 × p})`. Row 1 has no transform. Update on `scroll` and `resize` inside `requestAnimationFrame`. Together with `sticky bottom-8`, the lower strips wait at the bottom edge of the viewport at 85% size and grow into place.
  - Count-up: when the list enters the viewport (`IntersectionObserver`, threshold 0.3, once), each number counts from 0 to its value over 1.6s with ease-out cubic (`1 − (1 − t)^3`), keeping its prefix, decimals and suffix (`$0.0B → $2.4B`, `$0M → $218M`, `0% → 512%`), strips staggered by 0.12s. Before it starts and under `prefers-reduced-motion` the final values are shown.
  - Hover: only on `lg` and up, the strip background turns #ecffb4 in 150ms `cubic-bezier(0.4,0,0.2,1)`. No entrance fade, no pointer effects.

5. Responsive Notes:
- `lg` and up: the grid has 12 columns (`gap-x-4`); the header row and the strip list span 12, and from `xl` columns 2–11; each strip is a 12-column row: number cols 1–6 (`xl` 1–5), note cols 7–10, client cols 11–12 right-aligned in #666666; padding 24px.
- Below `lg`: the section is a single column; each strip stacks client (#333333) → number → note with `gap-y-4` and 16px padding; the number scales with the viewport (`clamp(48px, 16.4vw, 112px)`, 64px at 390px wide).
- Respect `prefers-reduced-motion`: no scroll scale and no count-up.

6. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-1 rounded-[8px] bg-strip p-1 backdrop-blur-[50px]">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-8 rounded-[6px] px-3 font-mono text-[12px] font-[360] transition-colors duration-150`; active `bg-lime text-ink`, inactive `text-graphite hover:text-ink`; the active one has `aria-pressed="true"`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`; the strip data is a function `strips(t)`. Client names and numbers are not translated.
- The Chinese dictionary must be exactly this:
```json
{
  "Numbers don't bluff": "数字不说空话",
  "valuation of Nimbra after relaunch": "Nimbra 焕新上线后的估值",
  "Holloway Pay acquisition": "Holloway Pay 收购成交额",
  "rise in Pico Dumpling's repeat orders": "Pico Dumpling 复购订单增幅",
  "Language": "语言",
  "Corvane · Serif Proof Stats": "Corvane · 衬线巨型数字成果"
}
```

7. Design Constraints (do not deviate):
- Use exactly these colors: #f9f8f2 (page), rgba(224,221,210,0.5) (strips and switch), #ecffb4 (strip hover and active switch button only), #333333 (numbers, label, mobile client), #666666 (notes, desktop client, inactive switch). Do not add other colors.
- No borders, no box-shadows, no gradients anywhere; the strips are separated only by the 12px gap and their translucent fill.
- Two typefaces only: Newsreader 300 for the numbers, Azeret Mono 360 at 12px for every other string. Do not use bold or any other size.
- One radius: 8px for strips and the switch (6px for the switch buttons); no pills.
- Keep the three strips stacked in one column; do not turn them into a three-column stat grid, and do not add icons, charts, logos or a heading larger than the label.
