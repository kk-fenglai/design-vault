Create a React frontend using Tailwind CSS v4, the `motion/react` library (only `useReducedMotion`), and `lucide-react` for icons. I want to build a one-page record-label site with a red script-wordmark header beside a CSS op-art circle, a sticky lilac link strip, eleven full-width 135px (9.375vw) uppercase marquee rows alternating forest green and red, a powder-blue footer, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these two exact Google Fonts stylesheets:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=Instrument+Serif:ital@1&family=Anton&display=swap`
`https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-script: "Instrument Serif", "Noto Sans SC", serif;
  --font-display: "Anton", "Noto Sans SC", sans-serif;
  --color-forest: #00220b;
  --color-red: #ff0000;
  --color-powder: #afcdda;
  --color-lilac: #d2bad8;
  --color-peach: #ffbb90;
  --color-orange: #ff5500;
}
html { background: #00220b; color: #00220b; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
:root { --row-fs: 10vh; --row-h: 96px; }
@media (min-width: 1024px) { :root { --row-fs: min(9.375vw, 178px); --row-h: calc(var(--row-fs) + 15px); } }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .zh-heavy { font-weight: 700; }
html[lang="zh-CN"] .marquee-track > * { font-size: calc(var(--row-fs) * 0.77); line-height: 1; }
@media (prefers-reduced-motion: reduce) { .marquee-track { animation-play-state: paused; } }
```

2. Custom CSS Effects:

2a. The "marquee" CSS (horizontal loop for every release row):
```css
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee-track { animation: marquee var(--marquee-dur, 14s) linear infinite; will-change: transform; }
.marquee-row:hover .marquee-track { animation-play-state: paused; }
```
`--marquee-dur` is set per row in JS after mount: `duration = trackWidth / 190` seconds (constant 190 px/s), fallback 14s.

2b. The "checker" CSS (checkerboard bands in the nav strip and footer):
```css
.checker { background: repeating-conic-gradient(#00220b 0 25%, #afcdda 0 50%) 0 0 / 12px 12px; }
```

2c. The "opart" CSS (striped circle in the header, replaces any raster image):
```css
.opart { position: relative; isolation: isolate; overflow: hidden; background: #00220b; }
.opart::before, .opart::after { content: ""; position: absolute; inset: -20%; background: repeating-linear-gradient(180deg, #efc9e3 0 6px, transparent 6px 12px); }
.opart::before { -webkit-mask: radial-gradient(circle at 50% 50%, transparent 0 31%, #000 31.4%); mask: radial-gradient(circle at 50% 50%, transparent 0 31%, #000 31.4%); }
.opart::after { background: repeating-linear-gradient(180deg, #efc9e3 0 5px, transparent 5px 10px); background-position: 0 5px; -webkit-mask: radial-gradient(circle at 50% 50%, #000 0 31%, transparent 31.4%); mask: radial-gradient(circle at 50% 50%, #000 0 31%, transparent 31.4%); }
```

2d. The "object" CSS (vertical capsule on a white→black panel, replaces any product photo):
```css
.object-panel { background: linear-gradient(180deg, #ffffff 0%, #000000 100%); display: flex; justify-content: center; padding-top: 24px; }
.capsule { width: 26px; height: 330px; border-radius: 13px; border: 1px solid #00220b; background: linear-gradient(180deg, #ffffff 0 68%, #ff5500 68% 100%); }
@media (max-width: 1023px) { .object-panel { padding-top: 12px; } .capsule { width: 14px; height: 140px; border-radius: 7px; } }
```

2e. The "badge" CSS (display type of the peach badges; the classes go on the badge element itself, which contains only text, no child elements):
```css
.badge-link { font-family: var(--font-script); font-style: italic; letter-spacing: -0.04em; }
.badge-release { font-family: var(--font-display); margin: 0 0.32em; transform: scaleX(1.2); }
html[lang="zh-CN"] .badge-link, html[lang="zh-CN"] .badge-release { font-family: "Noto Sans SC", sans-serif; font-weight: 700; font-style: normal; transform: none; margin: 0; letter-spacing: 0; }
```

2f. The language switch CSS:
```css
.lang-group { display: inline-flex; height: 32px; padding: 2px; border-radius: 9999px; border: 1px solid #00220b; background: #afcdda; }
.lang-group button { height: 26px; padding: 0 12px; border-radius: 9999px; font: 600 11.6px/1 "Inter", "Noto Sans SC", sans-serif; color: #00220b; text-transform: uppercase; }
.lang-group button[aria-pressed="true"] { background: #00220b; color: #afcdda; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in `<main>` with exactly these classes: `relative min-h-screen bg-forest text-forest font-sans`.
- Background layer: none beyond the solid `#00220b` page background. No external images or videos anywhere on the page; every visual is CSS or inline SVG as specified below.
- No enter animations, no scroll-reveal animations, no parallax, no smooth-scroll library. The only motion is the marquee loop (2a).

4. Content Wrapper:
There is no centered container. Every block is full-bleed (`w-full`), edge to edge, in this exact order: Header, Nav strip, eleven Release rows, Footer.

5. The Header (`<header>`):
- Container: `flex h-[174px] w-full border-b border-forest lg:h-[36.67vw]` (528px at 1440 wide; the header grows with the viewport width)
- Animation: none (no enter, no scroll reveal, no hover).
- Layout: three flex children with these widths: `w-1/2`, `flex-1`, `w-[60px] lg:w-[120px]`.
- Content:
  - Child 1 (`flex w-1/2 flex-col border-r border-forest`):
    - Red panel: `flex-1 bg-red p-2 lg:p-4` containing the wordmark as this exact inline SVG filling the panel (`h-full w-full`): `<svg viewBox="0 0 700 420" preserveAspectRatio="xMidYMid meet" class="h-full w-full" aria-label="Sotto"><text x="350" y="300" text-anchor="middle" textLength="600" lengthAdjust="spacingAndGlyphs" font-family="Instrument Serif, serif" font-style="italic" font-size="330" fill="#00220b">Sotto</text></svg>` with `role="img"`. Do not wrap it in a heading element; the page has no `<h1>`.
    - Tagline box: `flex h-11 items-center justify-center border-t border-forest p-2 text-[13px] font-semibold uppercase leading-none tracking-[-0.03em] text-lilac lg:h-20 lg:p-4 lg:text-[46.7px] lg:normal-case` with the text "small loud record label".
  - Child 2: `<div class="opart flex-1" aria-hidden="true"></div>` (the CSS from 2c draws the striped circle; no image).
  - Child 3: `<div class="object-panel w-[60px] lg:w-[120px]" aria-hidden="true"><div class="capsule"></div></div>`.

6. The Nav strip (`<nav>`):
- Container: `sticky top-0 z-20 flex h-[78px] w-full border-b border-forest bg-lilac`
- Animation: none. Hover on links: none.
- Layout: `flex` row: a lilac block `flex w-[390px] shrink-0 items-center gap-4 border-r border-forest px-4` (below `lg`: `w-auto flex-1`), then a `checker hidden flex-1 lg:block` band, then a lilac block `flex items-center border-l border-forest px-3` holding the language switch.
- Content:
  - Logo mark, this exact inline SVG (`h-[46px] w-[100px] shrink-0`, below `lg` use `w-[56px]`): `<svg viewBox="0 0 100 46" fill="none" stroke="#00220b" stroke-width="1.5"><line x1="0" y1="14" x2="60" y2="14"/><line x1="0" y1="32" x2="60" y2="32"/><line x1="14" y1="0" x2="14" y2="46"/><g fill="#00220b" stroke="none"><circle cx="40" cy="6" r="2"/><circle cx="60" cy="6" r="2"/><circle cx="80" cy="6" r="2"/><circle cx="40" cy="40" r="2"/><circle cx="60" cy="40" r="2"/><circle cx="80" cy="40" r="2"/><circle cx="90" cy="23" r="2"/></g></svg>`
  - Desktop links (`hidden lg:grid grid-cols-2 gap-x-6 gap-y-[2px] text-[11.6px] font-semibold leading-[1.1] text-forest`), seven `<a href="#">` in this order: Sotto Records, Bandcamp, YouTube, Instagram, Facebook, Twitter, Vimeo.
  - Mobile menu button (`lg:hidden flex h-[51px] flex-1 items-center justify-center gap-2 rounded-full border border-forest bg-powder text-base font-semibold uppercase text-forest`): text "Menu" plus `Menu size={16}` (lucide); when open the icon becomes `X size={16}` and `aria-expanded="true"`. Open state renders a panel `absolute inset-x-0 top-full border-b border-forest bg-lilac p-4 lg:hidden` listing the same seven links as a `grid grid-cols-2 gap-x-6 gap-y-2 text-[11.6px] font-semibold uppercase text-forest`.
  - Language switch: `<div role="group" aria-label="Language" class="lang-group">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>` (CSS from 2f; the active one has `aria-pressed="true"`).

7. The Release rows (`<section>` × 11, inside a `<div class="w-full">`):
- Container (odd rows 1, 3, 5, 7, 9, 11): `marquee-row relative h-[var(--row-h)] w-full cursor-pointer select-none overflow-hidden border-b border-powder bg-forest text-powder transition-colors duration-200 hover:border-forest`
- Container (even rows 2, 4, 6, 8, 10): `marquee-row relative h-[var(--row-h)] w-full cursor-pointer select-none overflow-hidden border-b border-forest bg-red text-forest transition-colors duration-200`
- Animation: no enter, no scroll reveal. Marquee: the track loops with the CSS in 2a; on hover of the row the border color becomes `#00220b` and the marquee pauses (`animation-play-state: paused`).
- Layout: a label row `absolute inset-x-0 top-0 z-10 flex h-4 items-center text-[11.6px] font-semibold uppercase leading-none`, containing `<span class="w-[126px] shrink-0 pl-2">` with the kind word and `<span class="truncate border-l border-current pl-2">` with the title; below it the marquee container `flex h-full w-full items-center pt-4` holding exactly two identical copies of `<div class="marquee-track flex shrink-0 items-baseline gap-10 pr-10 whitespace-nowrap">`, each copy containing:
  - the badge, a single `<span>` whose only content is the kind word: `<span class="badge-link inline-block rounded-t-xl border border-black bg-peach px-6 text-[length:var(--row-fs)] leading-none text-black lg:rounded-t-[2rem] lg:px-10">LINK</span>` (LINK rows) or the same classes with `badge-release` instead of `badge-link` and the word RELEASE (RELEASE rows);
  - the title `<a href="#" class="mx-6 px-6 text-[length:var(--row-fs)] font-normal uppercase leading-[0.9] tracking-[-0.05em] lg:mx-10 lg:px-10">`.
- Content, in this exact order (kind · title):
  1. LINK · Mara Veil — Night Kiosk Residency
  2. LINK · Mara Veil — Radio Hour — Sundown Festival
  3. RELEASE · Lowtide — Tangle
  4. LINK · Lowtide — Harbour Press Review
  5. LINK · Lowtide — Static Garden Premiere
  6. LINK · Premiere: Lowtide's Hush
  7. RELEASE · Perrin Oak — Paper Bridge
  8. RELEASE · Soft Machinist — You Could
  9. RELEASE · Dreamline — Open Signal
  10. RELEASE · Blanca Starr — Keep Her Lease Her
  11. RELEASE · Soft Machinist — Technomance
  The kind word appears twice per copy (label row and badge); the title appears in the label row and once per track copy.

8. The Footer (`<footer>`):
- Container: `w-full bg-powder text-forest`
- Animation: none.
- Layout: a `checker h-5 w-full` band on top, then `grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 border-t border-forest`.
- Content:
  - `<a href="mailto:hello@sotto.rec" class="flex pl-2 text-[24px] uppercase leading-none tracking-[-0.05em] md:text-[66px]">hello@sotto.rec</a>`
  - `<div class="flex items-baseline gap-1 border-l border-forest px-4 py-4 text-[8px] font-semibold uppercase leading-[1.1] md:text-[11.6px]">` with `<span>©</span>` then a `<div>` holding two `<span class="block">`: "2026 Sotto Records. Design and development by Studio Pale." and "Wordmark set in Instrument Serif, published by Indian Type Foundry."

9. Language (EN / 中文):
- Default language is `en`. The choice is stored in `localStorage.lang` (read and write wrapped in try/catch) and `<html lang>` is set to `en` or `zh-CN`.
- Implement `LangContext` holding `{ lang, setLang }` and a `useT()` hook returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string goes through `t()`. Brand names, artist names, platform names and the email stay English. Add class `zh-heavy` to nothing (Chinese keeps the English weights: marquee 400, labels 600).
- Chinese dictionary (must be exactly this):
```json
{
  "small loud record label": "小而响亮的唱片厂牌",
  "Menu": "菜单",
  "LINK": "链接",
  "RELEASE": "发行",
  "Mara Veil — Night Kiosk Residency": "Mara Veil — 夜间报亭驻场",
  "Mara Veil — Radio Hour — Sundown Festival": "Mara Veil — 电台时段 — 落日音乐节",
  "Lowtide — Tangle": "Lowtide — 缠结",
  "Lowtide — Harbour Press Review": "Lowtide — 《港报》乐评",
  "Lowtide — Static Garden Premiere": "Lowtide — Static Garden 首播",
  "Premiere: Lowtide's Hush": "首播：Lowtide 的《噤声》",
  "Perrin Oak — Paper Bridge": "Perrin Oak — 纸桥",
  "Soft Machinist — You Could": "Soft Machinist — 你可以",
  "Dreamline — Open Signal": "Dreamline — 开放信号",
  "Blanca Starr — Keep Her Lease Her": "Blanca Starr — 留她租她",
  "Soft Machinist — Technomance": "Soft Machinist — 电子浪漫",
  "2026 Sotto Records. Design and development by Studio Pale.": "2026 Sotto Records。设计与开发：Studio Pale。",
  "Wordmark set in Instrument Serif, published by Indian Type Foundry.": "字标使用 Instrument Serif 排版，由 Indian Type Foundry 发行。",
  "Language": "语言"
}
```

10. Responsive Notes:
- Below `lg`: header is 174px tall (wordmark panel + 44px tagline at 13px uppercase), the nav strip shows logo mark + full-width "Menu" pill + language switch and hides the link columns and checker band; rows are 96px tall (`--row-h`) with `10vh` type (`--row-fs`) and 12px top badge corners; from `lg` the row type is `min(9.375vw, 178px)` (135px at 1440) and the row height is that plus 15px; footer email is 24px and the meta text 8px, still one row of two columns.
- Respect `prefers-reduced-motion`: pause the marquee tracks.

11. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#00220b`, `#ff0000`, `#afcdda`, `#d2bad8`, `#ffbb90`, `#ff5500`, `#ffffff`, `#000000`, `#efc9e3`. Each background gets one text color only: forest green rows use `#afcdda` text, red rows use `#00220b` text, badges are always `#ffbb90` with `#000000` text.
- Do not add box-shadows, backdrop blurs, rounded cards or drop shadows anywhere; depth comes only from 1px solid borders and flat color fields.
- Do not add gradients beyond the white→black object panel and the capsule fill in 2d.
- Do not add enter animations, scroll-reveal animations, parallax or a smooth-scroll library; the marquee loop is the only motion.
- Do not add a centered max-width container, hero paragraph, call-to-action buttons, photos or icons other than the lucide `Menu` / `X` in the mobile menu button.
- Use only font weights 400 and 600 for Inter (Noto Sans SC 400 / 600 / 700 for Chinese).
