Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a one-screen red poster hero with a white two-line title, a rotating zigzag stamp, a giant black two-line wordmark beside a warm street photo, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #d82f2f;
  --color-ink: #1a1a1a;
  --color-paper: #ebebeb;
}
html, body { overflow-x: clip; }
html { background: #d82f2f; color: #1a1a1a; -webkit-font-smoothing: antialiased; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .poster-title { line-height: 1.3; }
html[lang="zh-CN"] .wordmark { letter-spacing: -0.045em; }
```
Only weights 400 and 700 are loaded. Chinese text falls back to Noto Sans SC (400 for the paragraph, 700 for the title), which suits this bold poster layout.

2. The "paper-grain" CSS:
Add this exact custom CSS. It lays a fine warm noise over the red section so it reads like printed poster paper (the noise is generated in an inline SVG with `feTurbulence`; there is no image file):
```css
.paper-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.1' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 0.373 0 0 0 0 0.333 0 0 0 1 0.1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 240px 240px;
}
```

The "photo-warm" CSS (a light vintage grade on the street photo):
```css
.photo-warm { filter: sepia(0.18) saturate(1.1) contrast(1.04); }
```

The stamp rotation (used by preview builds without motion; in React the rotation is done with motion, see section 5):
```css
@keyframes stamp-spin { to { transform: rotate(360deg); } }
.stamp-spin { animation: stamp-spin 24s linear infinite; }
@media (prefers-reduced-motion: reduce) { .stamp-spin { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Render a `<main>` with exactly these classes: `relative min-h-svh bg-brand font-sans text-ink`.
- Page background layer: first child of `<main>` is `<div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-brand" />` (the page around the hero is the same red `#d82f2f`).
- The only content is the hero `<section>` below. There is no navigation bar, no buttons and no footer.

4. The Language Switch (EN / 中文):
- Placed inside the hero section as an absolutely positioned group: `<div data-s2t-ignore role="group" aria-label="Language" className="absolute right-4 top-6 z-20 flex rounded-full border border-ink p-[2px] md:right-6 md:top-[calc(109px+13.2vw)]">`. On desktop this puts it right-aligned directly under the stamp, on the first text row below the first rule; on phones it sits in the empty top-right corner above the stamp.
- Two buttons: `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `h-6 rounded-full px-2.5 text-[11px] leading-none tracking-[0.06em] transition-colors duration-200`; active: `bg-ink text-brand`; inactive: `text-ink hover:bg-ink/10`. Active one has `aria-pressed="true"`.

5. The Hero (`<section>`):
- Container: `relative isolate flex min-h-svh flex-col overflow-hidden bg-brand px-4 pb-4 pt-20 text-ink md:px-6 md:pb-6`. First child: `<div aria-hidden="true" className="paper-grain" />`. Every other direct child gets `relative z-10`.
- Animation: entrance none, scroll reveal none, hover none. The only motion is the stamp: `motion.div` with `animate={{ rotate: 360 }} transition={{ duration: 24, ease: "linear", repeat: Infinity }}`; when `useReducedMotion()` is true render it without `animate`.
- Layout, top to bottom (a column; all rules are 1px `border-ink` top borders that run the full content width):
  - Row 1 (`relative z-10 grid grid-cols-2 items-start pb-5`):
    - Left: `<h2 className="poster-title text-[7.6vw] font-bold leading-[0.9] text-paper md:text-[min(5.144vw,74.08px)]">` with two lines: "Visitor's" `<br />` "Field Manual".
    - Right: the stamp, `justify-self-end` wrapper `size-[19.5vw] md:-mt-0.5 md:size-[13.2vw]`, containing the motion div (`size-full`) with this exact SVG (`className="size-full" aria-hidden="true"`):
      ```html
      <svg viewBox="-100 -100 200 200" fill="none" stroke="#1a1a1a" stroke-width="5.5" stroke-linejoin="miter" stroke-linecap="butt">
        <g id="mark"><path d="M-13 8 L-6.5 -8 L0 8 L6.5 -8 L13 8" transform="translate(0 -86)"/></g>
        <use href="#mark" transform="rotate(25.714)"/><use href="#mark" transform="rotate(51.429)"/><use href="#mark" transform="rotate(77.143)"/>
        <use href="#mark" transform="rotate(102.857)"/><use href="#mark" transform="rotate(128.571)"/><use href="#mark" transform="rotate(154.286)"/>
        <use href="#mark" transform="rotate(180)"/><use href="#mark" transform="rotate(205.714)"/><use href="#mark" transform="rotate(231.429)"/>
        <use href="#mark" transform="rotate(257.143)"/><use href="#mark" transform="rotate(282.857)"/><use href="#mark" transform="rotate(308.571)"/>
        <use href="#mark" transform="rotate(334.286)"/>
      </svg>
      ```
      (14 zigzag marks spaced 25.714° apart on an 86-unit radius; in React use a unique id such as `stamp-mark`.)
  - Row 2 (`relative z-10 border-t border-ink pt-2`): `<h1 className="max-w-[24em] text-[15px] font-normal leading-none tracking-[-0.03em] md:max-w-[21em] md:text-[min(1.667vw,24px)]">` with "A pocket handbook for setting Port Velmora" `<br className="hidden md:block" />` then a single space rendered only in English (`{lang === "en" && " "}`) and "at every size, weight and language." (two lines on desktop; in Chinese the `<br>` is always shown — `className={lang === "en" ? "hidden md:block" : ""}` — so the paragraph is two lines on phones too, with no space).
  - Spacer: `<div className="relative z-10 min-h-10 flex-1" />` (absorbs the remaining height so the section is exactly one screen).
  - Row 3 (`relative z-10 flex flex-col gap-4 border-t border-ink pt-4 md:flex-row md:items-end md:justify-between md:gap-6`):
    - Wordmark: `<p className="wordmark text-[25.5vw] font-bold leading-[0.85] tracking-[-0.045em] md:text-[14.9vw]">` with two lines: "Port" `<br />` "Velmora". It stays English in both languages.
    - Photo: `<img src="https://picsum.photos/id/164/836/632" alt="Canal lined with old townhouses and moored boats" className="photo-warm aspect-[418/316] w-full object-cover md:w-[29.03vw] md:shrink-0">` (must be exactly this URL; Lorem Picsum image by Linh Nguyen on Unsplash). Square corners, no border.
  - Bottom rule: `<div className="relative z-10 mt-4 border-t border-ink md:mt-[15px]" />`.
- Desktop proportions at 1440×900 for reference: title 74px / 0.9, stamp 190px, first rule at y≈287, paragraph 24px, wordmark ≈215px with two lines ≈366px tall, photo 418×316 with its bottom edge on the wordmark's bottom edge, last rule 15px below, 24px bottom padding.

6. Responsive Notes:
- Below `md` (768px): side padding 16px; the title shrinks to `7.6vw` (≈30px at 390) and the stamp to `19.5vw`, still side by side; the paragraph is 15px; the wordmark is `25.5vw` so "Velmora" spans the content width; the photo drops below the wordmark at full width (`aspect-[418/316]`); the switch moves to `right-4 top-6`.
- From `md` up the stamp, wordmark and photo scale with the viewport width (vw units); the title and paragraph grow with the viewport only up to 1440px and then stay at 74.08px and 24px, so at 1920 and 2560 the type block stays small while the wordmark and photo keep growing.
- Respect `prefers-reduced-motion`: the stamp does not rotate.

7. Language (EN / 中文):
- Default language `en`. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, the photo `alt` and the switch `aria-label` go through `t()`. The wordmark "Port" / "Velmora" is a brand name and is not translated.
- In Chinese, every `tracking-*` letter-spacing becomes 0 (except the English wordmark, which keeps `-0.045em`) and `.poster-title` uses `line-height: 1.3`.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Visitor's": "旅人",
  "Field Manual": "随身手册",
  "A pocket handbook for setting Port Velmora": "一本口袋手册，带你用好 Port Velmora，",
  "at every size, weight and language.": "无论字号、字重还是语种。",
  "Canal lined with old townhouses and moored boats": "老房子沿运河排开，岸边停着小船"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#d82f2f` (section and page), `#1a1a1a` (rules, paragraph, wordmark, stamp, switch), `#ebebeb` (title only), plus the warm noise inside `.paper-grain`. Do not introduce any other accent color.
- Do not round anything except the language switch pills: the photo, rules and section all have square corners.
- Do not add box-shadows, gradients, glows or blurs anywhere; depth comes only from the paper grain and the 1px black rules.
- Use only font weights 400 (paragraph, switch) and 700 (title, wordmark).
- Do not add a navigation bar, buttons, links, icons, badges or copy that are not listed above; no lucide icons are used on this page.
