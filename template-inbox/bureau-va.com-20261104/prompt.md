Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a design-studio portfolio with a pale-yellow title block, a staggered grey work wall of CSS mock-ups, a mint hiring ticker and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these exact Google Fonts stylesheets:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;560&display=swap`
`https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #dbdbdb;
  --color-cell: #f2f2f2;
  --color-cream: #f9ffc6;
  --color-mint: #28ffc0;
  --color-lime: #dbfe71;
  --color-ink: #33353a;
}
html { background: #dbdbdb; color: #33353a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .ticker-word { line-height: 1.3; }
```

2. Custom CSS Effects:
Add this exact CSS. `.wall` is the work grid: one column on phones; from 768px five square columns; from 1280px seven square columns whose 26 rows are each exactly one column wide (the row height is `(100vw − 8px) / 7`, so every cell is a whole number of squares), plus one `auto` row for the ticker. `.media` reads its width from the `--w` (≥ 768px) and `--wm` (phones) custom properties set inline on each mock-up. `.mock` makes a mock-up a size container so its text is set in `cqw` and scales with the card. `.mark` is the lime highlighter that sweeps in from the left behind a label the first time it enters the viewport. `.fade` is the 0.3s opacity fade every photo gets the first time it enters the viewport. `.skip` is the pair of skip links, parked just off the left edge until focused.
```css
.skip { position: absolute; left: 0; top: 0; z-index: 60; transform: translateX(-100%); background: #ffffff; border: 1px solid #000000; padding: 5px 10px; font-size: 14px; line-height: 20px; color: #33353a; }
.skip:focus { transform: none; }
.wall { display: grid; grid-template-columns: minmax(0, 1fr); gap: 1px; }
@media (min-width: 768px) { .wall { grid-template-columns: repeat(5, minmax(0, 1fr)); grid-auto-rows: calc((100vw - 6px) / 5); grid-auto-flow: dense; } }
@media (min-width: 1280px) { .wall { grid-template-columns: repeat(7, minmax(0, 1fr)); grid-template-rows: repeat(26, calc((100vw - 8px) / 7)) auto; grid-auto-rows: auto; } }
.media { width: var(--wm); }
@media (min-width: 768px) { .media { width: var(--w); } }
.mock { container-type: inline-size; }
.mark { background-image: linear-gradient(to right, #dbfe71, #dbfe71); background-repeat: no-repeat; background-size: 0% 100%; transition: background-size 0.3s ease-out; }
.mark.in { background-size: 100% 100%; }
.fade { opacity: 0; transition: opacity 0.3s ease; }
.fade.in { opacity: 1; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.ticker { animation: marquee 100s linear infinite; }
@keyframes sway { from { transform: rotate(-8deg); } to { transform: rotate(8deg); } }
.sway { animation: sway 4s ease-in-out infinite alternate; }
@keyframes spin { to { transform: rotate(360deg); } }
.spin-slow { animation: spin 24s linear infinite; }
.lang-btn { height: 40px; padding: 0 14px; border-radius: 9999px; font-size: 16px; line-height: 24px; color: #33353a; background: transparent; transition: background-color 0.3s ease, color 0.3s ease; }
.lang-btn[aria-pressed="true"] { background: #000000; color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  .ticker, .sway, .spin-slow { animation: none; }
  .fade { opacity: 1; transition: none; }
  .mark { background-size: 100% 100%; transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- `<body>` (or the root element) has `bg-page font-sans text-ink`. First come two skip links, `<a class="skip" href="#work">Skip to main content</a>` and `<a class="skip" href="#menu-button">Skip to primary navigation</a>`. Then one wrapper `<div class="p-px">` holding, in this order: the `<header>` (section 5), the `<main id="work" class="wall mt-px">` work wall (sections 6–8) and the `<footer>` (section 9). The 1px padding and the 1px gaps let the `#dbdbdb` page show through as hairlines between every block.
- No background image or video; the page colour is `#dbdbdb`.
- Reveals: one IntersectionObserver with `rootMargin: "0px 0px -10% 0px"` adds `.in` (once, then unobserves) to every `.fade` photo and every `.mark` label. In React keep the same classes and run the observer in a `useEffect` (or use `motion.img` with `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.3, ease: "easeInOut" }}`).
- No entrance animation on load, no sticky header, no smooth-scroll library, no pointer effects.

4. Cell anatomy (used by every work cell in section 6):
- Cell: `<a href="#work" class="relative flex flex-col rounded bg-cell …placement…">` (4px radius, `#f2f2f2`, no border, no shadow). Inside: `<figure class="flex h-full flex-col">`.
- Media slot (centred mock-ups): `<div class="flex flex-1 items-center justify-center px-5 pt-5 md:pt-[50px]">` holding the mock-up, which carries `class="media …"` and `style="--w:<desktop %>;--wm:<phone %>"`.
- Caption: `<figcaption class="px-5 pb-5 pt-4 text-base leading-6 md:pb-6 xl:px-10 xl:pb-10">` with two `<p>`: the project type, then the client. Cells whose media is flush with the top edge use `mt-auto` on the figcaption instead of the media slot.
- Placement: on phones every cell is one full-width row. From 768px use the `md:col-span-* md:row-span-*` given; from 1280px also the exact `xl:[grid-column:A/span_N] xl:[grid-row:B/span_M]` given, so the wall reproduces the same staggered pattern with grey `#dbdbdb` gaps.
- Hover: none on cells, photos or buttons (the black buttons do not change on hover).

5. Header (`<header>`, a static block, not sticky):
- Container: `rounded bg-cream pb-6 pt-[92px] md:pb-[45px] md:pt-[30px]`.
- Animation: none. No hover.
- Layout: block.
- Content:
  - `<h1 class="px-5 text-[48px] font-[560] leading-[0.96] tracking-[-0.01em] md:px-10 md:text-[120px] xl:text-[138.5px] min-[1800px]:text-[200px]">Office of<br>Fine Signals</h1>`
  - Intro: `<div class="mt-5 max-w-[1080px] px-5 text-[18px] leading-[1.2] md:mt-10 md:flow-root md:px-10 md:text-[25px] xl:text-[27px] min-[1800px]:max-w-[1500px] min-[1800px]:text-[35px]">` with two paragraphs side by side from 768px (floats, not a grid): `<p class="md:float-left md:w-1/2 md:pr-5">Office of Fine Signals is an independent design and technology studio.</p>` and `<p class="mt-3 md:float-left md:mt-0 md:w-1/2 md:pl-5">We shape useful, digitally native brands for culture and commerce.</p>`.
  - Fixed controls (inside the header, `<div class="fixed right-5 top-5 z-50 whitespace-nowrap text-right md:right-10 md:top-10">`, inline children, no flex row), in this order:
    1. `<nav id="menu" aria-label="Primary" class="hidden align-middle">` (shown as `inline` while the menu is open) with four links, each `mr-1 inline-flex h-12 items-center rounded-full bg-white px-[30px] text-base`: "Home" (`#top`), "Work" (`#work`), "Jobs" (`#jobs`), "About Us" (`#contact`).
    2. Language switch `<div role="group" aria-label="Language" class="inline-flex h-12 items-center rounded-full bg-white p-1 align-middle">` with `<button type="button" class="lang-btn" data-lang="en">EN</button>` and `<button type="button" class="lang-btn" data-lang="zh">中文</button>`; the active one has `aria-pressed="true"`.
    3. Menu button `<button id="menu-button" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu" class="ml-1 inline-grid size-12 place-items-center rounded-full bg-white align-middle text-ink transition-colors duration-300">` showing two horizontal lines (`<svg width="20" height="10" viewBox="0 0 20 10" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 1h18M1 9h18"/></svg>`). Open state: the button becomes `bg-black text-white` and shows lucide `X` (`size={22} strokeWidth={1.5}`), and the four nav pills appear to its left. It closes on a second click, on Escape and when a nav link is clicked.

6. Work wall cells (children of `<main class="wall">`, in this order). Colours, sizes and copy must be exactly these.
  1. Placement `md:col-span-2 md:row-span-3 xl:[grid-column:1/span_2] xl:[grid-row:1/span_3]`. Media `--w:80%;--wm:84%`: `<div class="media grid aspect-square place-items-center rounded-[10px] bg-[#ebebeb]">` holding this SVG at `class="sway w-[40%]"`: `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M14 54a36 36 0 0 1 72 0z" fill="#000"/><rect x="14" y="62" width="72" height="10" fill="#000"/><circle cx="50" cy="86" r="8" fill="#000"/></svg>`. Caption: "Identity and website for a knitwear label" / "Halden Knit Co.".
  2. Placement `overflow-hidden md:col-span-4 md:row-span-3 xl:[grid-column:3/span_4] xl:[grid-row:1/span_3]`. Media flush at the top: `<img class="fade aspect-[821/468] w-full object-cover md:aspect-auto md:h-[76%]">`, src `https://picsum.photos/id/40/1642/936` (must be exactly this URL), alt "Close-up of a cat's nose and whiskers". Caption (`mt-auto`): "Ceramics and homeware website" / "Ostra Kiln".
  3. Placement `md:col-span-4 md:row-span-4 xl:[grid-column:1/span_4] xl:[grid-row:4/span_4]`. Media `--w:72%;--wm:80%`: `<div class="media aspect-square">` with this SVG sculpture (`class="h-full w-full" role="img" aria-label="Glazed stone stack sculpture"`): `<svg viewBox="0 0 300 300"><defs><radialGradient id="glaze" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#e2e2e2"/><stop offset="1" stop-color="#a8a8a8"/></radialGradient><radialGradient id="ground" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity="0.18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><ellipse cx="150" cy="266" rx="100" ry="12" fill="url(#ground)"/><ellipse cx="150" cy="226" rx="80" ry="38" fill="url(#glaze)"/><ellipse cx="144" cy="164" rx="58" ry="30" fill="url(#glaze)"/><ellipse cx="154" cy="114" rx="40" ry="22" fill="url(#glaze)"/><circle cx="150" cy="76" r="18" fill="url(#glaze)"/></svg>`. Caption: "Website" / "Harbour Museum of Making".
  4. Jobs label cell: `<a id="jobs" href="#jobs" class="flex min-h-[212px] flex-col items-center justify-center gap-5 rounded bg-cell md:col-span-3 md:row-span-2 xl:[grid-column:5/span_3] xl:[grid-row:4/span_2]">` with `<p class="mark text-[18px] leading-[1.4]">Motion designers wanted</p>` and the black button `<span class="inline-flex h-12 items-center rounded-[24px] bg-black px-[30px] text-base text-white">Read the brief →</span>`.
  5. Placement `md:col-span-3 md:row-span-4 xl:[grid-column:5/span_3] xl:[grid-row:6/span_4]`. Website mock-up `--w:66%;--wm:84%`: `<div class="media mock flex flex-col overflow-hidden rounded-[10px] bg-white text-[#333333]" style="aspect-ratio:404/623">` containing: a bar `relative h-[11%] shrink-0 px-[6%] pt-[3.6%]` with the wordmark `<span class="font-[560] tracking-[-0.02em]" style="font-size:6cqw">HALYARD<span class="font-normal">radio</span></span>` and, `absolute right-[6%] top-1/2 -translate-y-1/2 flex items-center gap-[4cqw]`, lucide `Search size={14}` and `Menu size={16}`; then `<img class="fade h-[34%] w-full shrink-0 object-cover">` src `https://picsum.photos/id/192/808/600` (must be exactly this URL), alt "Silhouettes of people in a tall glass hall"; then a body `relative flex-1 pl-[20%] pr-[8%] pt-[8%]` with a vertical label `absolute left-[7%] top-[8%] tracking-[0.2em] [writing-mode:vertical-rl]` (3cqw) "IN BRIEF", an uppercase headline `uppercase leading-[1.05]` (7cqw) "Late-night radio for people who work while the city sleeps", and a tag `mt-[8%] inline-flex items-center gap-[2cqw] bg-[#f5fcb8] px-[4cqw] py-[2.5cqw] tracking-[0.15em]` (3cqw) "LISTEN NOW" + lucide `ChevronRight size={10}`. Caption: "Website" / "Halyard Radio".
  6. Placement `md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:8/span_3]`. Phone mock-up `--w:38%;--wm:62%`: `<div class="media mock flex flex-col overflow-hidden rounded-[10px] bg-[#ff8a5c] p-[7%]" style="aspect-ratio:236/418">` with a date (5cqw) "14 March 2026", a headline `mt-[5%] leading-[1.1]` (11cqw) "How to start a ceramics practice from scratch", a tag row `mt-[6%] flex w-max gap-[3cqw]` (5.4cqw) with two `rounded-full bg-white px-[5cqw] py-[2cqw]` tags "Clay" and "Glaze", and `<img class="fade mt-[7%] min-h-0 w-full flex-1 object-cover">` src `https://picsum.photos/id/64/440/400` (must be exactly this URL), alt "Woman in sunglasses holding wild daisies in a field". Caption: "Website" / "Northfield School of Craft".
  7. Placement `md:col-span-3 md:row-span-3 xl:[grid-column:4/span_3] xl:[grid-row:10/span_3]`. Compliment-slip mock-up `--w:48%;--wm:66%`: `<div class="media mock flex flex-col bg-white p-[6%]" style="aspect-ratio:295/418">` (square corners) with `<img class="fade h-[62%] w-full object-cover">` src `https://picsum.photos/id/78/520/440` (must be exactly this URL), alt "Carved wooden doorway in an old stone facade"; below it a `mt-[7%] flow-root` row: `<p class="float-left w-[42%] font-serif font-bold uppercase leading-[1.05] tracking-[0.04em]">` (6cqw) "Ashby & Rowe", and to its right (`ml-[48%] space-y-[2cqw] pt-[1cqw]`, aria-hidden) five text bars: four `h-[1.6cqw] bg-[#33353a]/50` at widths 100%, 90%, 95%, 60% and one `h-[1.2cqw] w-[45%] bg-[#33353a]/25`. Caption: "Property compliment slip" / "Ashby & Rowe".
  8. Residency label cell: `<a href="#jobs" class="flex min-h-[212px] flex-col items-center justify-center gap-5 rounded bg-cell md:col-span-3 md:row-span-2 xl:[grid-column:1/span_3] xl:[grid-row:11/span_2]">` with `<p class="mark text-[18px] leading-[1.4]">Looking for a studio residency?</p>` and the black button (same classes as cell 4) "Apply now →".
  9. Placement `overflow-hidden md:col-span-5 md:row-span-2 xl:[grid-column:1/span_5] xl:[grid-row:13/span_2]`. Media flush at the top-right: `<div class="fade relative ml-auto w-full rounded-bl-[10px] bg-repeat-x md:w-[74%]" role="img" aria-label="A mountain road, repeated three times" style="aspect-ratio:759/322;background-image:url(https://picsum.photos/id/191/506/644);background-size:auto 100%">` (the photo URL must be exactly this; it tiles three times across) with a tag `absolute left-[24%] top-[8%] bg-[#ff5b14] px-2 py-1 text-[13px] font-[560] tracking-[0.06em] text-white` "OKTO". Caption (`mt-auto`): "Website" / "Okto Cycling Club".
  10. Placement `md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:15/span_3]`. Announcement card `--w:68%;--wm:84%`: `<div class="media mock flex aspect-square flex-col rounded-[10px] bg-[#c8f53c] p-[11%]">` with `<p class="leading-[1.06]">` (8.6cqw) "Announcing the first Paperhouse Reading Prize" and, pushed down with `mt-auto`, a slider line `relative h-px w-full bg-[#33353a]/30` with a `size-[7px] rounded-full bg-[#33353a]` dot at its left end (`absolute -top-[3px] left-0`). Caption: "Website design and build" / "Paperhouse Journal".
  11. Placement `md:col-span-2 md:row-span-2 xl:[grid-column:4/span_2] xl:[grid-row:15/span_2]` (this cell's media slot uses `md:pt-[40px]`). Media `--w:59%;--wm:60%`: `<div class="media grid aspect-square place-items-center bg-black">` (square corners) with this monogram at `w-[46%]`: `<svg viewBox="0 0 100 100" role="img" aria-label="Ferro Goods monogram"><path d="M22 84V42a24 24 0 0 1 24-24h34v20H48a6 6 0 0 0-6 6v40z" fill="#fff"/><rect x="42" y="50" width="30" height="14" fill="#fff"/></svg>`. Caption: "E-commerce website" / "Ferro Goods".
  12. Placement `md:col-span-3 md:row-span-4 xl:[grid-column:4/span_3] xl:[grid-row:17/span_4]`. Art-foundation mock-up `--w:71%;--wm:84%`: `<div class="media mock relative flex flex-col rounded-[10px] bg-white p-[8%]" style="aspect-ratio:437/623">` with `<p class="font-serif leading-[1.1]">` (7.6cqw) "Look slowly, together.", `<p class="mt-[3%]">` (3.2cqw) "→ Visit the collection", a painting `mt-[8%] grid aspect-square w-full place-items-center bg-[#e9e3d6]` (`role="img" aria-label="Painting of three nested circles"`) made of three nested centred circles — `size-[72%] rounded-full bg-[#f2a65a]` › `size-[62%] rounded-full bg-[#f6e7b4]` › `size-[46%] rounded-full bg-[#e8553d]` — then a `relative mt-[6%]` label: `font-serif` (3.4cqw) "Ines Marlow" and `font-serif italic` (3.4cqw) "Study in Three Circles, 1974", with two `size-[7cqw] rounded-full border border-[#33353a]` circle buttons at the right (`absolute right-0 top-1/2 -translate-y-1/2 flex gap-[2cqw]`, aria-hidden) holding lucide `Search size={10}` and `Menu size={10}`. Caption: "Art foundation website" / "The Wren Collection".
  13. Placement `overflow-hidden md:col-span-3 md:row-span-2 xl:[grid-column:1/span_3] xl:[grid-row:18/span_2]`. Media flush at the top-right: `<div class="grid aspect-square w-full place-items-center rounded-bl-[10px] bg-[#efebe4] md:ml-auto md:w-[52%]">` with this lamp drawing at `w-[42%]`: `<svg viewBox="0 0 100 100" fill="none" stroke="#33353a" stroke-width="2.4" stroke-linejoin="round" role="img" aria-label="Line drawing of a desk lamp"><path d="M30 88h40M50 88V70M50 70l-18-26M32 44l20-18"/><path d="M48 22l16 16-6 6-16-16z"/><path d="M58 40l12 12"/><circle cx="32" cy="44" r="3"/><circle cx="50" cy="70" r="3"/></svg>`. Caption (`mt-auto`): "Real estate website" / "Field & Hearth".
  14. Placement `md:col-span-3 md:row-span-4 xl:[grid-column:1/span_3] xl:[grid-row:20/span_4]`. Seat-plan mock-up `--w:69%;--wm:84%`: `<div class="media mock relative flex flex-col bg-white p-[6%]" style="aspect-ratio:423/623">` (square corners) with a badge `absolute right-[4%] top-[3%] grid size-[11cqw] place-items-center rounded-full bg-[#3ee6a8] font-[560]` (5.5cqw) "L"; a legend `flex w-max gap-[5cqw]` (2.6cqw) of three items, each a `size-[2.6cqw]` swatch + price: `#6a8fe0` "£18", `#7fd08a` "£26", `#d9736b` "£34"; a stage box `mx-auto mt-[5%] w-[44%] border border-[#33353a]/30 py-[2cqw] text-center tracking-[0.2em]` (2.4cqw) "STAGE"; and a seat grid `mt-[5%] grid flex-1 grid-cols-[repeat(19,minmax(0,1fr))] content-start gap-[0.7cqw]` (aria-hidden) of 24 rows × 19 columns of square seats built in code: columns 4 and 14 (0-based) are empty aisles; for row r and column c let `v = (r*7 + c*13 + r*c) % 11` and `band = (c < 4 || c > 14) ? 0 : r < 8 ? 2 : r < 16 ? 1 : 3`; when `v < 3` the seat is an empty square `border border-[#33353a]/25`, otherwise it is filled with `colors[(band + (v === 10 ? 4 : 0)) % 5]` where `colors = ["#6a8fe0", "#7fd08a", "#d9736b", "#b59ae0", "#f0a35e"]`. Caption: "Website" / "Linden Concert Hall".
  15. Placement `md:col-span-4 md:row-span-3 xl:[grid-column:4/span_4] xl:[grid-row:21/span_3]`. Phone mock-up `--w:29%;--wm:62%`: `<div class="media mock flex flex-col rounded-[10px] bg-white p-[6%]" style="aspect-ratio:236/418">` with `<img class="fade h-[56%] w-full object-cover">` src `https://picsum.photos/id/312/440/460` (must be exactly this URL), alt "Honey dripping into a ceramic pot"; then `mt-[6%]` (4.4cqw) "Stories"; `mt-[3%] leading-[1.3]` (6.2cqw) "How three potters found their first studio"; a tag row `mt-[6%] flex w-max gap-[2cqw]` (3.8cqw) with two `bg-[#f2f2f2] px-[3cqw] py-[1.5cqw]` tags "New makers" and "Studios". Caption: "Website" / "Guild of Makers".
  16. Work label cell: `<a href="#work" class="flex min-h-[212px] flex-col items-center justify-center gap-5 rounded bg-cell md:col-span-3 md:row-span-3 xl:[grid-column:1/span_3] xl:[grid-row:24/span_3]">` with `<p class="mark text-[18px] leading-[1.4]">See every project</p>` and the black button (same classes as cell 4) "All work →".
  17. Placement `md:col-span-3 md:row-span-3 xl:[grid-column:4/span_3] xl:[grid-row:24/span_3]`. Media `--w:68%;--wm:84%`: `<div class="media grid aspect-square place-items-center rounded-[10px] bg-[#5b2ef5]">` with this flower mark at `class="spin-slow w-[46%]"`: `<svg viewBox="0 0 100 100" role="img" aria-label="The Kite Awards flower mark"><path d="M50 8a20 20 0 0 1 20 20 20 20 0 0 1 22 22 20 20 0 0 1-22 22 20 20 0 0 1-20 20 20 20 0 0 1-20-20A20 20 0 0 1 8 50a20 20 0 0 1 22-22A20 20 0 0 1 50 8z" fill="#ff5b14"/></svg>`. Caption: "Branding" / "The Kite Awards".
- Animation for section 6: photos use `.fade` (opacity 0 → 1, 0.3s ease, once in view); labels use `.mark` (lime highlight background-size 0% → 100%, 0.3s ease-out, once in view); the cell 1 glyph sways ±8° (4s ease-in-out, alternate, infinite); the cell 17 flower turns once every 24s (linear, infinite). No hover effects.

7. Hiring ticker (last child of `<main>`):
- Container: `<div class="col-span-full overflow-hidden bg-mint py-[30px] xl:[grid-row:27]">` (no radius; 153px high at desktop).
- Animation: the track `<ul class="ticker flex w-max items-center">` scrolls left forever (`marquee`, 100s linear infinite, translateX 0 → −50%). No hover.
- Layout: the track holds two identical halves (the second half `aria-hidden="true"`, its links `tabIndex={-1}`); each half is two pairs of `<li class="ticker-word whitespace-nowrap pl-10 pr-12 text-[56px] font-[560] leading-[0.93] md:text-[100px]">Motion designers wanted</li>` + `<li class="pr-10"><a href="#jobs" class="inline-flex h-12 items-center whitespace-nowrap rounded-[24px] bg-black px-[30px] text-base text-white">Apply here</a></li>`.

8. Wall rhythm notes:
- At 1280px+ the grey `#dbdbdb` gaps that remain empty are intentional: rows 1–3 column 7, rows 8–9 column 4, rows 10–12 column 7, rows 13–16 columns 6–7, rows 17–20 column 7 and rows 24–26 column 7 stay open, which produces the staggered staircase look.
- Every mock-up's text is sized in `cqw` (set with inline `style={{ fontSize: "…cqw" }}`), never in fixed pixels, so the mock-ups scale with the wall.

9. Footer (`<footer id="contact" class="mt-px flex flex-col gap-px">`):
- Animation: none. Hover: none.
- Block 1: `<div class="rounded bg-cell px-5 pb-10 pt-5 md:px-10 md:py-[60px]">` › `<div class="flex flex-col gap-5 md:flex-row md:gap-0">` with `<h2 class="text-base font-normal leading-[1.4] tracking-[0.03em] md:w-[45%] md:text-[18px]">Clients span culture, craft and commerce</h2>` and `<p class="text-base leading-[1.4] md:w-[55%] md:text-[18px]">Harbour Museum of Making, Ostra Kiln, Linden Concert Hall, Guild of Makers, Paperhouse Journal, The Wren Collection, Halyard Radio, Okto Cycling Club, Ferro Goods, Ashby & Rowe, Field & Hearth, Halden Knit Co., Northfield School of Craft, The Kite Awards</p>`.
- Block 2: `<div class="flex flex-col gap-12 rounded bg-cell px-5 py-5 md:min-h-[497px] md:flex-row md:gap-0 md:px-10 md:py-[60px]">` with two columns, both `flex flex-col text-base leading-[1.4] md:text-[18px]`:
  - Left (`md:w-[45%]`): "Contact"; `mt-6` links "hello@finesignals.studio" and "+44 (0)20 7946 0321" (`w-max`); `mt-6` address lines "Unit 4, 19 Ropewalk Yard", "Bristol", "BS1 6QF", "United Kingdom"; then the wordmark `<p class="mt-12 text-[56px] font-[560] leading-none tracking-[-0.02em] md:mt-auto md:text-[96px]">FineSignals</p>` at the bottom.
  - Right (`md:w-[55%]`): "Newsletter"; a form `mt-6 flex items-end gap-5` with `<input type="email" placeholder="Email address" aria-label="Email address" class="min-w-0 flex-1 border-b border-ink bg-transparent pb-2.5 text-base placeholder:text-[#33353a]/50 focus:outline-none md:text-[18px]">` and `<button type="submit" class="pb-2.5 text-base md:text-[18px]">Submit</button>` (submit does nothing); `mt-10` "Links"; `<div class="mt-6 flex w-full">` with two `w-[186px]` lists — "Work", "About", "Jobs" and "Instagram", "LinkedIn"; then `<p class="mt-12 md:mt-auto">© Office of Fine Signals 2026</p>` at the bottom.

10. Responsive Notes:
- Below 768px: the wall is one column (each cell full width, height from its content; label cells `min-h-[212px]`), h1 48px, intro 18px with the two paragraphs stacked, the header gets `pt-[92px]` so the fixed controls (`right-5 top-5`) sit above the title, the ticker text is 56px and both footer blocks stack.
- 768–1279px: five square columns with `grid-auto-flow: dense` using the `md:` spans, h1 120px, intro 25px.
- 1280px+: seven square columns with the exact `xl:` placements; h1 138.5px and intro 27px; from 1800px h1 200px, intro 35px and the intro box `max-w-[1500px]`.
- Respect `prefers-reduced-motion` (CSS in section 2).

11. Language (EN / 中文):
- The switch is part of the fixed controls in the header (section 5), visible at every width. Default language is `en`. The choice is stored in `localStorage.lang` (read and write inside try/catch) and `<html lang>` is set to `en` or `zh-CN`; `document.title` switches between "Office of Fine Signals — Design & Technology Studio" and its Chinese entry.
- In React: a `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `placeholder` and `aria-label` goes through `t()`. The studio name ("Office of Fine Signals", "Office of", "Fine Signals", "FineSignals"), the client names (Halden Knit Co., Ostra Kiln, Harbour Museum of Making, HALYARD radio, Halyard Radio, Northfield School of Craft, Ashby & Rowe, OKTO, Okto Cycling Club, Paperhouse Journal, Ferro Goods, The Wren Collection, Field & Hearth, Linden Concert Hall, Guild of Makers, The Kite Awards), the artist "Ines Marlow", "L", "£18" / "£26" / "£34", the e-mail, the phone number, "BS1 6QF", "Instagram", "LinkedIn" and "EN" / "中文" stay as they are.
- In Chinese, `[class*="tracking-"]` letter spacing is 0 and the ticker words use `line-height: 1.3`.
- The Chinese dictionary must be exactly this:
```json
{
  "Office of Fine Signals — Design & Technology Studio": "Office of Fine Signals — 设计与技术工作室",
  "Skip to main content": "跳到主要内容",
  "Skip to primary navigation": "跳到主导航",
  "Office of Fine Signals is an independent design and technology studio.": "Office of Fine Signals 是独立的设计与技术工作室。",
  "We shape useful, digitally native brands for culture and commerce.": "我们为文化与商业机构打造好用、生于数字时代的品牌。",
  "Home": "首页",
  "Work": "作品",
  "Jobs": "招聘",
  "About Us": "关于我们",
  "Primary": "主导航",
  "Language": "语言",
  "Menu": "菜单",
  "Identity and website for a knitwear label": "针织品牌的视觉识别与网站",
  "Ceramics and homeware website": "陶瓷与家居用品网站",
  "Website": "网站",
  "Motion designers wanted": "招聘动效设计师",
  "Read the brief →": "查看职位说明 →",
  "IN BRIEF": "简讯",
  "Late-night radio for people who work while the city sleeps": "献给城市入睡后仍在工作的人的深夜电台",
  "LISTEN NOW": "立即收听",
  "14 March 2026": "2026 年 3 月 14 日",
  "How to start a ceramics practice from scratch": "从零开始做陶艺，要从哪里入手",
  "Clay": "陶土",
  "Glaze": "釉料",
  "Property compliment slip": "地产公司致意卡",
  "Looking for a studio residency?": "想来工作室驻留吗？",
  "Apply now →": "立即申请 →",
  "Announcing the first Paperhouse Reading Prize": "首届 Paperhouse 阅读奖正式公布",
  "Website design and build": "网站设计与开发",
  "E-commerce website": "电商网站",
  "Look slowly, together.": "一起，慢慢看。",
  "→ Visit the collection": "→ 浏览馆藏",
  "Study in Three Circles, 1974": "《三个圆的习作》，1974",
  "Art foundation website": "艺术基金会网站",
  "Real estate website": "房地产网站",
  "STAGE": "舞台",
  "Stories": "故事",
  "How three potters found their first studio": "三位陶艺人如何找到第一间工作室",
  "New makers": "新手匠人",
  "Studios": "工作室",
  "See every project": "看看全部项目",
  "All work →": "全部作品 →",
  "Branding": "品牌设计",
  "Apply here": "在这里申请",
  "Clients span culture, craft and commerce": "客户横跨文化、手工艺与商业",
  "Harbour Museum of Making, Ostra Kiln, Linden Concert Hall, Guild of Makers, Paperhouse Journal, The Wren Collection, Halyard Radio, Okto Cycling Club, Ferro Goods, Ashby & Rowe, Field & Hearth, Halden Knit Co., Northfield School of Craft, The Kite Awards": "Harbour Museum of Making、Ostra Kiln、Linden Concert Hall、Guild of Makers、Paperhouse Journal、The Wren Collection、Halyard Radio、Okto Cycling Club、Ferro Goods、Ashby & Rowe、Field & Hearth、Halden Knit Co.、Northfield School of Craft、The Kite Awards",
  "Contact": "联系",
  "Unit 4, 19 Ropewalk Yard": "Ropewalk Yard 19 号 4 单元",
  "Bristol": "布里斯托尔",
  "United Kingdom": "英国",
  "Newsletter": "订阅通讯",
  "Submit": "提交",
  "Links": "链接",
  "About": "关于",
  "© Office of Fine Signals 2026": "© Office of Fine Signals 2026",
  "Email address": "电子邮箱",
  "Close-up of a cat's nose and whiskers": "猫鼻子和胡须的特写",
  "Glazed stone stack sculpture": "上釉的叠石雕塑",
  "Silhouettes of people in a tall glass hall": "高大玻璃大厅里的人影",
  "Woman in sunglasses holding wild daisies in a field": "田野里戴墨镜、手捧野雏菊的女子",
  "Carved wooden doorway in an old stone facade": "老石墙上的雕花木门",
  "A mountain road, repeated three times": "重复三次的山间公路",
  "Ferro Goods monogram": "Ferro Goods 字母标志",
  "Painting of three nested circles": "三个同心圆的画作",
  "Line drawing of a desk lamp": "台灯线稿",
  "Honey dripping into a ceramic pot": "蜂蜜滴进陶罐",
  "The Kite Awards flower mark": "The Kite Awards 花形标志"
}
```

12. Design Constraints (do not deviate):
- Use exactly these colours: page `#dbdbdb`, cells `#f2f2f2`, header `#f9ffc6`, ticker `#28ffc0`, highlighter `#dbfe71`, text `#33353a`, buttons `#000000` with `#ffffff` text, controls `#ffffff`; the mock-up colours listed in section 6 (`#ebebeb`, `#333333`, `#f5fcb8`, `#ff8a5c`, `#c8f53c`, `#5b2ef5`, `#ff5b14`, `#e9e3d6`, `#f2a65a`, `#f6e7b4`, `#e8553d`, `#efebe4`, `#3ee6a8` and the five seat colours) appear only inside their mock-ups.
- Do not add box-shadows anywhere; blocks are separated only by the 1px `#dbdbdb` gaps.
- Do not add borders around cells or the header; the only borders are the input underline, the stage box, empty seats and the two circle buttons inside mock-up 12.
- Use only font weights 400 and 560 (plus `font-bold` for the serif name on the compliment slip); never use gradient text, glows, blurs or background patterns.
- Every action button is the same black 48px pill with 24px radius and 30px side padding; the white 48px menu button and language switch are the only other controls. No hover colour changes on any of them.
- Do not add sections, badges, icons or copy that are not listed above.
