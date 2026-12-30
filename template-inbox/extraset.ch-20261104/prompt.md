Create a React frontend using Tailwind CSS v4, `motion/react` (for `useReducedMotion`), and `lucide-react` for icons. I want to build a type-foundry homepage: a cream two-column grid of oversized, cropped specimen cards with tiny captions, red NEW badges and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (only the weights listed are used):
`https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,700&family=Courier+Prime:ital,wght@0,700;1,700&family=Fraunces:ital,wght@0,400;0,600;0,700;1,600;1,900&family=Inter+Tight:ital,wght@0,400;0,500;0,600;1,500&family=Noto+Sans+SC:wght@400;500&family=Nunito:wght@400;700&family=Outfit:wght@700&family=Space+Grotesk:wght@500;700&family=Space+Mono&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #f9eadc;
  --color-red: #ff0600;
  --color-line: rgba(0, 0, 0, 0.3);
  --color-muted: #7a7068;
}
html { background: #f9eadc; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
```

2. Custom CSS Effects (paste exactly, after the block above):

2a. Specimen font families (each card names one of these classes):
```css
.ff-type  { font-family: "Courier Prime", monospace; }
.ff-wide  { font-family: "Archivo", "Noto Sans SC", sans-serif; }
.ff-grot  { font-family: "Inter Tight", "Noto Sans SC", sans-serif; }
.ff-serif { font-family: "Fraunces", serif; }
.ff-mono  { font-family: "Space Mono", monospace; }
.ff-kur   { font-family: "Space Grotesk", sans-serif; }
.ff-round { font-family: "Nunito", sans-serif; }
.ff-geo   { font-family: "Outfit", sans-serif; }
```

2b. Cards and specimens (a card is a size container, so every specimen size is written in `cqw` of the card width; at 1440px a half-width card is 699px, so 1cqw = 6.99px; the same `cqw` values are used on mobile, which makes every specimen scale with its card):
```css
.card { container-type: inline-size; }
.spec { position: relative; display: block; overflow: hidden; white-space: nowrap; }
.bar { display: inline-block; width: 0.075em; height: 1.2em; margin: 0 0.06em; vertical-align: -0.3em; background: currentColor; }
.slant .bar { transform: skewX(-14deg); }
.parallax { display: block; will-change: transform; }
```

2c. Footer marquee:
```css
@keyframes follow { from { transform: translateX(0); } to { transform: translateX(-25%); } }
.follow { animation: follow 8s linear infinite; }
```

2d. Language switch:
```css
.lang-group { display: inline-flex; align-items: center; gap: 1px; padding: 1px; border: 1px solid #000000; border-radius: 100px; }
.lang-group button { height: 18px; padding: 0 8px; border-radius: 100px; font-size: 12px; line-height: 1; color: #000000; background: transparent; cursor: pointer; transition: color .15s, background-color .15s; }
.lang-group button[aria-pressed="true"] { background: #000000; color: #f9eadc; }
```

2e. Chinese and motion overrides:
```css
html[lang="zh-CN"] [class*="tracking-"]:not(.spec) { letter-spacing: 0; }
html[lang="zh-CN"] .zh-tight { line-height: 1.12; }
@media (prefers-reduced-motion: reduce) { .follow { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Render, in this order, as siblings: the vertical logo tab (section 5a), the desktop `<header>` (5b), the mobile bar and drawer (5c), `<main id="top" class="pt-[108px] md:pt-[75px] font-sans text-black">` holding the grid rows (sections 6–20 in this order), and the `<footer>` (section 21).
- No background image, no video, no gradients: the page background is the flat `#f9eadc` from `html`.
- Cycling specimens: a single global tick advances every 2000ms (`setInterval`, cleared on unmount; do not start it when `useReducedMotion()` is true). An element with a `steps` list renders `className={base + " " + steps[tick % steps.length]}`. The switch is a hard cut: no transition, no fade. All cycling elements share the same tick.
- Header border: listen to `scroll`; when `window.scrollY > 0` the header gets `border-black`, otherwise `border-transparent`.
- Every row is a direct child of `<main>`. A standard row container is exactly `flex flex-wrap gap-x-[14px] gap-y-[24px] px-[14px] pb-[36px]`, holding two halves. A half is `card w-full md:w-[calc(50%-7px)]` (or a column `flex w-full flex-col gap-[20px] md:w-[calc(50%-7px)]` that holds two `card w-full`).
- A card is: a specimen link `<a href="#" class="spec …">` (height fixed in `cqw`, type touching the top edge, overflow hidden) followed by a Caption. Every specimen word fits its card in every step: the card clips, so the widest weight and width in the `steps` list decides the size, and the word ends at 96% of the card width or less.
- Caption: `<div class="mt-[10px] grid grid-cols-3 gap-x-[14px] text-[10px] leading-[1.1] md:mt-[20px] md:text-[14px]">` with three column `<div>`s; every line is its own `<p>`; a link line is `<p><a href="#" class="underline underline-offset-[2px]">…</a></p>`.
  - "Type caption" `(name, sets, single, family, note = "Full family")`: column 1 = `name`, `sets`; column 2 = `<div class="grid grid-cols-[auto_1fr] gap-x-[12px]">` with `<p>Single</p><p>CHF {single}</p><p>Family</p><p>CHF {family}</p>`; column 3 = `note`, link "Explore". `family` may be the dash "–", rendered as "CHF –".
- No headings inside the grid (no h2/h3 in rows); specimen names are plain text inside the link.

4. Content Wrapper:
No max-width wrapper: the grid is full-bleed with 14px outer padding (`px-[14px]` on each row) and a 14px gutter. Rows touch each other (no dividers, no margins) except where stated.

5. Navigation:

5a. Logo tab (fixed, all breakpoints): `<h1 class="fixed left-[3px] top-[14px] z-50 m-0 text-[19.6px] font-normal leading-none">` containing `<a href="#top" class="block bg-black px-[3px] py-[6px] text-background [writing-mode:vertical-rl] rotate-180">Halbfett</a>` (reads bottom-to-top).

5b. Desktop header: `<header class="sticky top-0 z-40 ml-[28px] hidden h-[57px] items-start justify-between border-b bg-background pl-[16px] pr-[10px] pt-[13px] text-[14px] leading-[1.1] transition-colors duration-150 md:flex">` (+ `border-black` / `border-transparent` from section 3).
- Animation: enter none; scroll reveal none; hover: every link `transition-colors duration-150 hover:text-red`.
- Left: `<nav aria-label="Main" class="grid grid-flow-col grid-rows-2 grid-cols-[120px_120px_120px]">` with links in this order: Typefaces, Contact, Studio, Licences, Info (column-major: Typefaces/Contact, Studio/Licences, Info).
- Right: `<div class="flex items-center gap-[14px]">` with the language switch `<div role="group" aria-label="Language" class="lang-group"><button data-lang="en">EN</button><button data-lang="zh">中文</button></div>` and the link "Bag CHF 0.00 (0 items)".

5c. Mobile (below `md`): `<div class="fixed right-[14px] top-[14px] z-50 flex items-center gap-[12px] md:hidden">` with the same language switch and a menu button `<button aria-label="Open menu" aria-expanded={open} class="flex h-[30px] w-[44px] flex-col justify-between py-[3px]">` containing three `<span class="block h-[4px] w-full bg-black"></span>`; when open the button shows lucide `X` (`size={30} strokeWidth={2}`) instead. The drawer is `<nav aria-label="Mobile" class="fixed inset-0 z-40 bg-background px-[14px] pt-[108px] md:hidden">`, rendered only while open, with links Typefaces, Studio, Info, Contact, Licences as `block text-[36px] leading-[1.1]`; clicking a link closes it.

6. Row 0 — Loft Mono (full width): `<div class="card relative mb-[15px] px-[14px] pb-[12px]">` (no standard row classes; its `cqw` is the full content width, 1412px at 1440).
- Specimen: `<a href="#" aria-label="Loft Mono" class="spec h-[17.2cqw] ff-type text-[length:13cqw] leading-none pt-[0.9cqw] text-center">` with steps `["text-black", "text-red", "text-red italic slant"]`. Content, as inline elements: `bar` L `bar` o `bar` f `bar` t `bar`, then `<span class="inline-block w-[0.6em]"></span>`, then `bar` M `bar` o `bar` n `bar` o `bar` (each `bar` = `<i class="bar"></i>`). font-weight 700 (`font-bold`).
- Badge: `<span class="absolute right-[2.2cqw] top-[-4cqw] z-10 grid size-[6.8cqw] place-items-center rounded-[100px] text-white ff-wide font-[800] [font-stretch:62%] text-[length:3.4cqw] leading-none -rotate-[8deg]">New</span>` with steps `["bg-red", "bg-black", "bg-black"]`.
- Caption: type caption ("HF Loft Mono", "16 styles, 4 sets", 60, 480).
- Animation: enter none; scroll reveal none; hover none; the cycle above.

7. Row 1 (standard row):
- Left card: specimen `<a href="#" class="spec h-[27.6cqw] border-[0.86cqw] border-black">` containing `<span class="absolute left-[2.6cqw] top-[2.2cqw] ff-grot font-[500] text-[length:11.4cqw] leading-[0.9] tracking-[-0.02em]"><span class="block">HF</span><span class="block">Social</span></span>` and, at `absolute right-[6cqw] top-1/2 w-[19cqw] -translate-y-1/2`, this exact SVG (four arrows meeting a dot):
```html
<svg viewBox="0 0 120 120" fill="none" stroke="#000" stroke-width="7" aria-hidden="true"><circle cx="60" cy="60" r="10" fill="#000" stroke="none"/><path d="M60 4v36M47 27l13 13 13-13M60 116V80M47 93l13-13 13 13M4 60h36M27 47l13 13-13 13M116 60H80M93 47L80 60l13 13"/></svg>
```
  Caption columns: ["Halbfett", "Elsewhere"], ["Follow us", link "On Instagram"], ["Follow us", link "On Are.na"].
- Right card: specimen `<a href="#" class="spec h-[27.6cqw] ff-wide font-[800] text-[length:23.6cqw] leading-[0.8] tracking-[-0.03em]">Verbund</a>`; type caption ("HF Verbund", "14 styles, 9 sets", 60, 420).

8. Row 2 (standard row):
- Left: `<a href="#" class="spec h-[38.2cqw] ff-wide text-[length:32cqw] leading-[0.8] tracking-[-0.02em]">Bloc</a>` with steps `["font-[900] [font-stretch:125%]", "font-[700] [font-stretch:100%]"]`; type caption ("HF Bloc", "8 styles, 12 sets", 60, 300).
- Right: `<a href="#" class="spec h-[38.2cqw] ff-wide text-[length:15cqw] leading-[0.86] tracking-[-0.02em]">` with steps `["font-[600]", "font-[800]"]` and three lines `<span class="block [font-stretch:62%]">Akte Cond</span>`, `<span class="block [font-stretch:100%]">Akte Std</span>`, `<span class="block [font-stretch:125%]">Akte Wide</span>`; type caption ("HF Akte", "48 styles, 6 sets", 60, 940).

9. Row 3 (standard row):
- Left: `<a href="#" class="spec h-[37.2cqw] ff-serif font-[600] text-[length:38.6cqw] leading-[0.9] tracking-[-0.03em]">Muse</a>` with steps `["italic", "not-italic"]`; type caption ("HF Muse", "20 styles, 4 sets", 60, 640).
- Right: a `<div class="card w-full md:w-[calc(50%-7px)]">` whose first child is `<a href="#" class="flex h-[37.2cqw] items-center gap-[2cqw]">` holding `<span class="grid size-[37cqw] shrink-0 place-items-center rounded-full border-[0.86cqw] border-black ff-grot font-[500] text-[length:11cqw]">50%</span>` and `<span class="grid h-[35.4cqw] flex-1 place-items-center rounded-[6cqw] bg-black text-background ff-grot font-[500] text-[length:11cqw]">Schools</span>` (each span holds only its text). Caption columns: ["Back to class!"], ["Every family at", "half price for students"], ["Show your card", link "Details"].

10. Row 4 (standard row):
- Left: first child `<a href="#" class="flex h-[42.5cqw] gap-[1.2cqw]">` with `<span class="block w-[42cqw] bg-black pl-[4cqw] pt-[3cqw] text-background ff-grot font-[600] text-[length:24cqw] leading-none">HF</span>` and `<span class="relative block flex-1 border-[0.86cqw] border-black">` containing, at `absolute left-[14%] top-[5%] w-[72%]`, this exact SVG:
```html
<svg viewBox="0 0 120 80" fill="none" stroke="#000" stroke-width="4" aria-hidden="true"><rect x="6" y="24" width="108" height="50"/><path d="M6 42h108M60 24v50M60 24C46 4 26 8 36 24M60 24C74 4 94 8 84 24M60 24L44 38M60 24l16 14"/></svg>
```
  and `<span class="absolute bottom-[3cqw] left-0 right-0 text-center ff-grot font-[500] text-[length:9cqw] leading-none zh-tight">Gifts</span>`. Caption columns: ["HF Gift Cards", "Any amount"], ["Sent by email", "within minutes"], ["Treat someone", link "Buy a card"].
- Right: `<a href="#" class="spec h-[42.5cqw] ff-grot font-[500] text-[length:20.5cqw] leading-[0.88] tracking-[-0.02em]">` with steps `["text-black", "text-red"]` and lines `<span class="block">Ruhig</span><span class="block">Grotesk</span>`; type caption ("HF Ruhig Grotesk", "16 styles, 10 sets", 60, 480).

11. Row 5 (standard row):
- Left: `<a href="#" class="spec h-[51.8cqw] ff-grot font-[500] text-[length:10.4cqw] leading-[0.98] tracking-[-0.02em]">` with five lines: `<span class="block">Ruhig</span>`, `<span class="block pl-[42cqw]">Тихо</span>`, `<span class="block pl-[42cqw]">Ήσυχα</span>`, `<span class="block">Grotesk</span>`, `<span class="block pl-[42cqw]">Polyglot</span>`; type caption ("HF Ruhig Polyglot", "16 styles, 10 sets", 100, 720).
- Right column (two cards):
  - `<a href="#" class="spec h-[19cqw] ff-mono text-[length:10cqw] leading-[0.95]"><span class="block">Ruhig</span><span class="block">Grotesk Mono</span></a>`; type caption ("HF Ruhig Mono", "16 styles, 8 sets", 60, 480).
  - `<a href="#" class="spec h-[19cqw] ff-mono text-[length:10cqw] leading-[0.95]"><span class="block">Ruhig</span><span class="block">Kurrent Mono</span></a>`; type caption ("HF Ruhig Kurrent Mono", "16 styles, 3 sets", 60, 420).

12. Row 6 (standard row):
- Left: `<a href="#" class="spec h-[104cqw] ff-wide font-[900] [font-stretch:62%] text-[length:60cqw] leading-[0.74] tracking-[-0.02em]"><span class="block origin-top scale-y-[2.3]">Halt</span></a>`; type caption ("HF Halt", "1 style, 2 sets", 40, "–", note "Headline cut").
- Right column (two cards):
  - `<a href="#" class="spec h-[44cqw] ff-kur font-[500] text-[length:19cqw] leading-[0.9] tracking-[-0.02em]"><span class="block">Ruhig</span><span class="block">Kurrent</span></a>`; type caption ("HF Ruhig Kurrent", "16 styles, 3 sets", 60, 420).
  - `<a href="#" class="spec h-[44cqw] ff-kur font-[700] text-[length:19cqw] leading-[0.9] tracking-[-0.02em]"><span class="block">Ruhig</span><span class="block">Plakat</span></a>`; type caption ("HF Ruhig Plakat", "4 styles, 20 sets", 60, 200).

13. Row 7 (standard row):
- Left: `<a href="#" class="spec h-[31.6cqw] ff-round text-[length:16.5cqw] leading-[0.92]">` with steps `["font-[700]", "font-[400]"]` and lines `<span class="block">Kamm</span><span class="block">Rounded</span>`; type caption ("HF Kamm Rounded", "16 styles, 11 sets", 60, 480).
- Right: `<a href="#" class="spec h-[31.6cqw] ff-serif font-[700] text-[length:34cqw] leading-[0.92] pt-[1cqw]">Hain</a>` plus, inside the link at `absolute left-[25cqw] top-[1cqw] w-[9cqw]`, this exact SVG (a perched bird):
```html
<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#000" d="M6 24C12 12 28 7 40 13l14-5-7 9c2 9-6 17-19 17l-6 6-2-6C14 33 8 30 6 24Z"/><circle cx="41" cy="16" r="1.8" fill="#f9eadc"/></svg>
```
  Type caption ("HF Hain", "16 styles, 4 sets", 60, 480).

14. Row 8 (standard row):
- Left: `<a href="#" class="spec h-[37.9cqw] ff-geo font-[700] text-[length:32cqw] leading-[0.82] tracking-[-0.03em]">Kamm</a>`; type caption ("HF Kamm", "16 styles, 11 sets", 60, 480).
- Right: `<a href="#" class="spec h-[37.9cqw] ff-serif italic font-[900] text-[length:36cqw] leading-[0.86] pl-[2cqw]">Opal</a>` plus, inside the link at `absolute left-[30cqw] top-[2cqw] w-[66cqw]`, this exact SVG (a swash stroke):
```html
<svg viewBox="0 0 300 120" fill="none" aria-hidden="true"><path d="M6 108C70 30 170 4 294 26" stroke="#000" stroke-width="9" stroke-linecap="round"/></svg>
```
  Type caption ("HF Opal", "1 style, 6 sets", 60, "–", note "Headline cut").

15. Row 9 (standard row, pointer parallax):
- Left: `<a href="#" class="spec h-[30.2cqw] ff-wide font-[900] text-[length:15.6cqw] leading-[0.8] tracking-[-0.04em]"><span class="parallax" data-depth="-0.024"><span class="block">Weite</span><span class="block">Grotesque</span></span></a>`; type caption ("HF Weite Grotesque", "18 styles, 12 sets", 60, 560).
- Right: `<a href="#" class="spec h-[30.2cqw] ff-wide font-[100] text-[length:17cqw] leading-[0.8] tracking-[-0.02em]"><span class="parallax" data-depth="0.029"><span class="block">Weite</span><span class="block">Alte</span></span></a>`; type caption ("HF Weite Alte", "18 styles, 12 sets", 60, 560).
- Animation (rows 9 and 10): on `pointermove` (mouse only) store `pointerX`; in a `requestAnimationFrame` loop each `.parallax` keeps `x += ((pointerX − innerWidth / 2) × depth − x) × 0.1` and sets `transform: translateX(${x}px)`. Horizontal only; no vertical movement; disabled when `useReducedMotion()` is true. Enter none; scroll reveal none; hover none.

16. Row 10 (standard row, pointer parallax: each `.parallax` keeps `x += ((pointerX − innerWidth / 2) × depth − x) × 0.1` per animation frame and sets `transform: translateX(${x}px)`, mouse only, horizontal only, off under reduced motion; depths 0.0245 and -0.0189; enter none, scroll reveal none, hover none):
- Left: `<a href="#" class="spec h-[30.2cqw] ff-wide font-[200] text-[length:17cqw] leading-[0.8] tracking-[-0.02em]"><span class="parallax" data-depth="0.0245"><span class="block">Weite</span><span class="block">Volato</span></span></a>`; type caption ("HF Weite Volato", "18 styles, 12 sets", 60, 560).
- Right: `<a href="#" class="spec h-[30.2cqw] ff-wide font-[900] [font-stretch:88%] text-[length:17cqw] leading-[0.8] tracking-[-0.03em]"><span class="parallax" data-depth="-0.0189"><span class="block">Weite</span><span class="block">Revista</span></span></a>`; type caption ("HF Weite Revista", "18 styles, 12 sets", 60, 560).

17. Row 11 (standard row):
- Left: `<a href="#" class="relative block h-[41.6cqw] bg-black text-background">` with `<span class="absolute left-[3cqw] top-[3cqw] border-[0.6cqw] border-background px-[1.4cqw] pt-[0.6cqw] ff-grot font-[500] text-[length:9cqw] leading-none">HF</span>` and `<span class="absolute left-[46cqw] top-[3.6cqw] ff-grot font-[400] text-[length:9cqw] leading-none">Licensing</span>`. Caption columns: ["HF Licensing"], ["Desktop, web,", "apps & broadcast"], ["Pick a licence", link "Read the terms"].
- Right: `<a href="#" class="spec h-[41.6cqw] ff-wide italic font-[700] text-[length:15cqw] leading-[0.86]">` with steps `["[font-stretch:112%]", "[font-stretch:62%]", "[font-stretch:125%]"]`, lines `<span class="block">Raster</span><span class="block">Variable</span>`, and a grid overlay `<span class="absolute right-[1cqw] top-[1cqw] block h-[16cqw] w-[42cqw]" aria-hidden="true">` holding 1px lines (`bg-line`): seven verticals `absolute top-0 h-full w-px` at left 0%, 16.666%, 33.333%, 50%, 66.666%, 83.333%, 100% (the last one `right-0`), three horizontals `absolute left-0 h-px w-full` at top 0%, 50%, 100% (the last one `bottom-0`). Type caption ("HF Raster Variable", "8 styles, 6 sets", 40, 300).

18. Row 12 — Zwischenraum (full width): `<div class="card relative px-[14px]">` containing:
- `<a href="#" class="spec h-[25.2cqw] ff-grot font-[500] text-[length:7.6cqw] leading-[0.82] tracking-[-0.03em]">` with four lines, each `<span class="block text-justify [text-align-last:justify]">Zwischenraum Zwischenraum</span>`; lines 2 and 4 also get `italic`.
- Badge (static): `<span class="absolute right-[2.4cqw] top-[-0.8cqw] z-10 grid size-[6.8cqw] place-items-center rounded-[100px] bg-red text-white ff-wide font-[800] [font-stretch:62%] text-[length:3.4cqw] leading-none -rotate-[8deg]">New</span>`.

19. Row 12 caption strip (directly after row 12, a separate child of `<main>`): `<div class="mb-[43px] mt-[18px] px-[14px] md:mt-[34px]"><div class="md:w-[calc(50%-7px)]">` + type caption ("HF Zwischenraum", "20 styles, 10 sets", 60, 480) with its top margin removed (`mt-0 md:mt-0`).

20. Row 13 (standard row):
- Left: `<a href="#" class="relative block h-[42.9cqw] border-[0.86cqw] border-black">` with `<span class="absolute left-[2.4cqw] top-[1.4cqw] ff-grot font-[500] text-[length:11cqw] leading-[0.95] tracking-[-0.02em] zh-tight"><span class="block">Feature</span><span class="block">Field</span><span class="block">Guide</span></span>` and a right panel `<span class="absolute bottom-0 right-0 top-0 block w-[39cqw] border-l-[0.86cqw] border-black">` holding `<span class="absolute inset-x-0 top-[1cqw] text-center ff-serif font-[400] text-[length:32cqw] leading-none">g</span>` and a baseline `<span class="absolute inset-x-0 bottom-[11cqw] block h-px bg-black"></span>`. Caption columns: ["HF Guide"], ["OpenType features", "explained"], ["Free PDF", link "Read it"].
- Right: first child `<div class="flex h-[42.9cqw] gap-[2cqw]">` with `<a href="#top" class="grid h-full w-[55cqw] place-items-center rounded-[7cqw] border-[0.86cqw] border-black text-center ff-grot font-[500] text-[length:11cqw] leading-[0.9] zh-tight"><span><span class="block">Back</span><span class="block">to top</span></span></a>` (click scrolls to the top) and `<span class="grid flex-1 place-items-center border-[0.86cqw] border-black">` with lucide `Pointer` at `w-[30cqw] h-[30cqw]`, `strokeWidth={1.25}`. Caption: column 1 = ["Halbfett", "Up we go!"], columns 2 and 3 empty.

21. The Footer (`<footer class="bg-white px-[14px] pt-[14px] text-[14px] leading-[1.1]">`):
- Animation: enter none; scroll reveal none; hover none; the marquee below.
- Top row: `<div class="relative grid max-w-[1398px] grid-cols-4">` with links FAQ, Bag, Licences, Imprint, and `<a href="#top" aria-label="Back to top" class="absolute right-0 top-0">` holding lucide `ArrowUp` (`size={14}`).
- Middle: `<div class="mt-[110px] flex flex-col gap-[28px] md:mt-[150px] xl:flex-row xl:items-end xl:justify-between">`:
  - Left `<form>` (submit is prevented): `<h3 class="text-[35.6px] font-normal leading-none">Newsletter</h3>`, `<label for="nl-email" class="mt-[8px] block text-[12px] text-muted">Email</label>`, `<div class="mt-[4px] flex"><input id="nl-email" type="email" placeholder="you@example.com" class="h-[34px] w-[260px] border border-black bg-transparent px-[8px] text-[14px] outline-none placeholder:text-[#9ca3af]" /><button type="submit" class="h-[34px] bg-black px-[8px] text-[14px] text-white">Sign up</button></div>`, `<label class="mt-[8px] flex items-center gap-[8px]"><input type="checkbox" class="size-[18px] appearance-none rounded-[100px] bg-line checked:bg-black" />I agree to the terms & privacy notice</label>`.
  - Right `<div class="flex flex-col gap-[16px] md:flex-row md:justify-between xl:justify-start xl:gap-[200px]">`: `<nav aria-label="Footer" class="grid grid-flow-col grid-rows-2 grid-cols-[100px_100px_100px] md:grid-cols-[120px_120px_120px]">` with links Typefaces, Contact, Studio, Licences, Info; and `<p>©2026 Halbfett Type Foundry<br />All rights reserved</p>`.
- Marquee: `<div class="-mx-[14px] mt-[12px] overflow-hidden" aria-hidden="true"><div class="follow flex w-max">` with four identical `<span class="whitespace-nowrap pr-[22px] text-[35.6px] leading-[1.15]">Follow Halbfett on Instagram & Are.na</span>`.

22. Language (EN / 中文):
- Default language is `en`. The choice is stored in `localStorage.lang` (read and write wrapped in try/catch) and `<html lang>` is set to `en` or `zh-CN`. The switch markup and CSS are in sections 2d and 5b; the active button has `aria-pressed="true"`.
- Implement `LangContext` holding `{ lang, setLang }` and a `useT()` hook returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every visible UI string goes through `t()`. The brand "Halbfett", every typeface name and every specimen word (Loft Mono, Verbund, Bloc, Akte …, Zwischenraum, the Cyrillic and Greek lines), "CHF", "EN", "Instagram", "Are.na" and "OpenType" stay English. Prices stay as written.
- Chinese dictionary (must be exactly this):
```json
{
  "Halbfett — Independent Type Foundry": "Halbfett — 独立字体厂牌",
  "Typefaces": "字体",
  "Contact": "联系",
  "Studio": "工作室",
  "Licences": "授权",
  "Info": "须知",
  "Bag CHF 0.00 (0 items)": "购物袋 CHF 0.00（0 件）",
  "Language": "语言",
  "Open menu": "打开菜单",
  "New": "新",
  "Single": "单款",
  "Family": "全家族",
  "Full family": "完整家族",
  "Explore": "查看",
  "Headline cut": "标题专用",
  "16 styles, 4 sets": "16 款，4 套",
  "14 styles, 9 sets": "14 款，9 套",
  "8 styles, 12 sets": "8 款，12 套",
  "48 styles, 6 sets": "48 款，6 套",
  "20 styles, 4 sets": "20 款，4 套",
  "16 styles, 10 sets": "16 款，10 套",
  "16 styles, 8 sets": "16 款，8 套",
  "16 styles, 3 sets": "16 款，3 套",
  "1 style, 2 sets": "1 款，2 套",
  "4 styles, 20 sets": "4 款，20 套",
  "16 styles, 11 sets": "16 款，11 套",
  "1 style, 6 sets": "1 款，6 套",
  "18 styles, 12 sets": "18 款，12 套",
  "8 styles, 6 sets": "8 款，6 套",
  "20 styles, 10 sets": "20 款，10 套",
  "Social": "社交",
  "Elsewhere": "别处见",
  "Follow us": "关注我们",
  "On Instagram": "Instagram 上",
  "On Are.na": "Are.na 上",
  "Schools": "学生价",
  "Back to class!": "开学啦！",
  "Every family at": "所有字体家族",
  "half price for students": "学生一律半价",
  "Show your card": "出示学生证",
  "Details": "详情",
  "Gifts": "礼品卡",
  "HF Gift Cards": "HF 礼品卡",
  "Any amount": "金额随意",
  "Sent by email": "邮件发送",
  "within minutes": "几分钟送达",
  "Treat someone": "送给朋友",
  "Buy a card": "购买礼品卡",
  "Licensing": "授权许可",
  "HF Licensing": "HF 授权",
  "Desktop, web,": "桌面、网页、",
  "apps & broadcast": "应用与广播",
  "Pick a licence": "选择授权",
  "Read the terms": "阅读条款",
  "Feature": "字体",
  "Field": "特性",
  "Guide": "指南",
  "HF Guide": "HF 指南",
  "OpenType features": "OpenType 特性",
  "explained": "逐项讲解",
  "Free PDF": "免费 PDF",
  "Read it": "去阅读",
  "Back": "回到",
  "to top": "顶部",
  "Up we go!": "一键回顶！",
  "Back to top": "回到顶部",
  "FAQ": "常见问题",
  "Bag": "购物袋",
  "Imprint": "版本信息",
  "Newsletter": "订阅通讯",
  "Email": "邮箱",
  "Sign up": "订阅",
  "I agree to the terms & privacy notice": "我已阅读并同意条款与隐私说明",
  "©2026 Halbfett Type Foundry": "©2026 Halbfett 字体厂牌",
  "All rights reserved": "保留所有权利",
  "Follow Halbfett on Instagram & Are.na": "在 Instagram 和 Are.na 关注 Halbfett"
}
```
- In Chinese the 2-line captions keep `leading-[1.1]`; the Schools pill, Licensing, Feature / Field / Guide and Back / to top keep their sizes and fall back to Noto Sans SC through the `ff-grot` stack; Gifts, Feature / Field / Guide and Back / to top carry `zh-tight`, which sets line-height 1.12 in Chinese so the CJK lines do not collide (1.12 instead of 1.3 so three lines still fit their box).

23. Responsive Notes:
- Between `md` and `xl` (1280px) the footer form sits above the link row, because form, links and copyright need about 1070px side by side; the link row keeps the links left and the copyright right.
- Below `md`: the header is hidden; the logo tab stays; the fixed top-right bar shows EN / 中文 and the 3-bar menu button (section 5c); halves become `w-full` and stack inside each row (rows keep `flex flex-wrap`, `gap-y-[24px]`); captions drop to `text-[10px]` with `mt-[10px]`; `<main>` starts at `pt-[108px]`.
- Specimen sizes are in `cqw`, so they scale with the card on every width; nothing else changes.
- `prefers-reduced-motion: reduce`: no cycling (tick stays 0), no parallax, marquee paused.

24. Design Constraints (do not deviate):
- Use exactly these colors: `#f9eadc` page / header, `#000000` type, strokes and solid blocks, `#ffffff` footer, `#ff0600` only for the NEW badges and the red specimen states, `rgba(0,0,0,0.3)` only for the Raster grid lines and the newsletter checkbox, `#7a7068` only for the "Email" label. No other colors.
- Do not add box-shadows, gradients, blurs, textures or background images anywhere.
- Rounded corners only on: the NEW badges and the language switch (`100px`), the newsletter checkbox (`100px`), the 50% circle (`rounded-full`), the Schools pill (`6cqw`) and the Back to top box (`7cqw`). Everything else is square.
- All UI text (nav, captions, footer) is 14px / 1.1 weight 400 (10px on mobile); the only larger UI text is the 35.6px Newsletter heading and marquee. No bold UI text, no uppercase UI text.
- No entrance animations, no scroll reveals, no hover lifts or scale effects on cards; motion is limited to the 2s hard-cut cycle, the rows 9–10 parallax, the footer marquee and the nav-link color hover.
- Do not add a CTA button to the header, headings inside the grid, divider lines between rows, or any section, badge, icon or copy not listed above.
