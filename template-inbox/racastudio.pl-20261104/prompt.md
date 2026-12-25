Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a pale-grey interior studio site with a full-width lowercase wordmark, blue duotone project photos in a two-column grid, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these exact Google Fonts stylesheets:
`https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap`
`https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Poppins", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #e7e7e4;
  --color-ink: #000000;
  --color-muted: #8b8b89;
  --color-silver: #b9b9b7;
  --color-blue: #424b9b;
  --color-blue-soft: #6f75b2;
}
html { background: #e7e7e4; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .cta-title { line-height: 1.4; }
```

2. Custom CSS Effects:
Add this exact CSS. `.duo` is the blue duotone: the photo is turned grey, then a `#424b9b` layer is blended on top with `mix-blend-mode: lighten`, so every dark tone becomes exactly `#424b9b` and the light tones stay neutral grey. On a hovered project card the photo shows its real colours, the photo box loses 16px at the bottom and the caption moves up 16px and turns black. `.reveal` is the scroll reveal, `.line` is the divider that draws out from its centre, `.slide` is the slider cross-fade, `.menu` is the drop-down menu panel, `.float-logo` is the small fixed wordmark.
```css
.duo { position: relative; overflow: hidden; isolation: isolate; background: #424b9b; clip-path: inset(0 0 0 0); transition: clip-path 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.duo img { display: block; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.08); transition: filter 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.duo::after { content: ""; position: absolute; inset: 0; background: #424b9b; mix-blend-mode: lighten; pointer-events: none; transition: opacity 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.cap { transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.cap > * { transition: color 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
@media (hover: hover) {
  .card:hover .duo { clip-path: inset(0 0 16px 0); }
  .card:hover .duo img { filter: none; }
  .card:hover .duo::after { opacity: 0; }
  .card:hover .cap { transform: translateY(-16px); }
  .card:hover .cap > * { color: #000000; }
}
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.reveal.in { opacity: 1; transform: none; }
.reveal-h { transition-delay: 0.1s; }
.line { transform: scaleX(0); transition: transform 2.6s cubic-bezier(0.455, 0.03, 0.515, 0.955) 0.6s; }
.line.in { transform: scaleX(1); }
.slide { opacity: 0; transition: opacity 1s ease; }
.slide.on { opacity: 1; }
.menu { transform: translateY(-100%); visibility: hidden; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), visibility 0s linear 0.6s; }
.menu.open { transform: none; visibility: visible; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), visibility 0s; }
.float-logo { transform: translateY(-100%); opacity: 0; pointer-events: none; transition: transform 0.6s cubic-bezier(0.5, 0.5, 0, 1), opacity 0.6s cubic-bezier(0.5, 0.5, 0, 1); }
.float-logo.show { transform: none; opacity: 1; pointer-events: auto; }
.lang-btn { padding: 0 8px; font-size: 14px; line-height: 28px; color: #8b8b89; transition: color 0.3s cubic-bezier(0.5, 0.5, 0, 1); }
.lang-btn[aria-pressed="true"] { color: #000000; }
.lang-btn:hover { color: #000000; }
@media (prefers-reduced-motion: reduce) {
  .reveal, .line { opacity: 1; transform: none; transition: none; }
  .slide, .menu, .float-logo, .duo, .duo img, .duo::after, .cap, .cap > * { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap the page in `<div class="min-h-screen bg-background font-sans text-ink">`. It holds, in this order: the fixed controls (section 5), then a `<main>` whose direct children are the blocks of sections 6–14 in that order, then the footer (section 15).
- No background image or video; the page colour is `#e7e7e4`.
- Scroll reveals: in React use `motion.div` / `motion.article` with `initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -5% 0px" }} transition={{ duration: 0.5, ease: "easeOut" }}`; label headings use the same props with `margin: "0px 0px -20% 0px"` and `delay: 0.1`. Divider lines use the `.line` class and get `.in` the first time they are 5% inside the viewport (one IntersectionObserver, `rootMargin: "0px 0px -5% 0px"`).

4. Content Wrappers:
- "The container": `mx-auto w-[calc(100%-40px)] max-w-[1856px] md:w-[calc(100%-80px)]` (20px side margins on mobile, 40px from `md`; 1360px wide at 1440px, capped at 1856px). Used by the label rows, the Instagram row and the footer bottom row.
- "The narrow container": `mx-auto w-[calc(100%-40px)] max-w-[1536px] md:w-[calc(100%-80px)]` (1360px at 1440px, capped at 1536px). Used by the category tabs, the project grid and the studio block.
- "The wordmark wrapper": `mx-5 md:mx-10` with no maximum width, so the wordmark always spans the page minus the side margins (section 7 and the footer).

5. Fixed controls:
- Menu button: `<button type="button" aria-label="Open menu" class="fixed right-5 top-[35px] z-50 grid size-12 text-[14px] place-items-center rounded-full bg-blue md:right-10 md:size-20">` holding this exact SVG (`w-7 md:w-[46px]`, two #e7e7e4 lines): `<svg viewBox="0 0 46 12" fill="none" stroke="#e7e7e4" stroke-width="2"><line x1="0" y1="1" x2="46" y2="1"/><line x1="0" y1="11" x2="46" y2="11"/></svg>`. Clicking it opens the menu. No hover change.
- Floating wordmark: `<a href="#top" aria-label="Orsa home" class="float-logo fixed left-5 top-[35px] z-40 block w-[120px] text-blue md:left-10 md:w-[300px]">` with the wordmark SVG (below). It gets `.show` while `window.scrollY` is at or past the top of the slider section (section 8) and loses it above that. Animation: the `.float-logo` transition (0.6s, `cubic-bezier(0.5, 0.5, 0, 1)`).
- Wordmark SVG (used here, in section 7 and in the footer; colour comes from `currentColor`): `<svg viewBox="0 0 1360 370" class="block h-auto w-full" aria-hidden="true"><text x="-19.5" y="360.5" fill="currentColor" font-family="Poppins, sans-serif" font-weight="600" font-size="623.6">orsa</text></svg>`.
- Menu panel: `<div id="menu" class="menu fixed inset-x-0 top-0 z-[60] h-screen bg-blue text-background md:h-[720px]">` (gets `.open` while open; Escape or the close button closes it; clicking a link closes it):
  - Wordmark link at `absolute left-5 top-[35px] w-[120px] md:left-10 md:top-10 md:w-[300px]` (`href="#top"`, `aria-label="Orsa home"`, text colour `#e7e7e4`).
  - Social links at `absolute right-[88px] top-[52px] flex gap-8 md:right-[184px] md:top-[72px]`: "Pinterest", "Instagram" (`text-[12px] leading-[18px] uppercase tracking-[1.6px]`), hidden below `sm`.
  - Close button `<button type="button" aria-label="Close menu" class="absolute right-5 top-[35px] grid size-12 place-items-center rounded-full bg-ink md:right-10 md:top-10 md:size-20">` with lucide `X size={32} strokeWidth={1.25}` in `#e7e7e4`.
  - `<nav class="absolute inset-x-5 bottom-10 md:inset-x-10">` with four links Home (`#top`), Projects (`#projects`), Studio (`#studio`), Contact (`#contact`), each `block border-b border-blue-soft pl-2.5 text-[36px] font-semibold leading-[60px] md:text-[56px] md:leading-[80px]`; the first link also has `border-t border-blue-soft`. No hover change.

6. Top bar (`<div id="top">`, 208px high at every width):
- Container: `relative h-[208px] border-b border-silver` (full page width, no inner container).
- Animation: none. No hover.
- Layout: the eight line cells `absolute inset-y-0 right-0 flex w-2/3`, each cell `flex-1 border-l border-silver` (so the vertical lines sit at 4/12, 5/12 … 11/12 of the width).
- Content:
  - Studio label at `absolute left-5 top-10 md:left-10 md:top-8`: two `<span class="block">` lines "SPATIAL" and "DESIGN", `text-[16px] leading-[15px] tracking-[0.06em]`.
  - Language switch at `absolute bottom-6 left-5 md:bottom-8 md:left-10`: `<div role="group" aria-label="Language" class="inline-flex h-[30px] items-center rounded-[32px] border border-silver px-1">` with two `<button type="button" class="lang-btn" data-lang="en|zh">` reading "EN" and "中文"; the active one has `aria-pressed="true"`.

7. Wordmark (`<section>`):
- Container: `py-8 md:py-16` with the wordmark wrapper inside.
- Animation: none. No hover.
- Layout: block.
- Content: `<h1 class="m-0 text-ink"><a href="#top" aria-label="Orsa home" class="block">` + the wordmark SVG `</a></h1>` (the SVG is the full wrapper width; at 1440px it is 1360 × 370, at 2560px 2480 × 675).

8. Project slider (`<section id="slider">`):
- Container: `relative`. Stage: `relative h-[480px] overflow-hidden md:h-[calc(100vh-88px)]` (full page width; with the 88px counter row the section is exactly one viewport high from `md`, 812px stage at a 900px-high window). Under the stage the counter row (below).
- Animation: four slides stacked with `absolute inset-0 slide`; the current one has `.on` (opacity cross-fade 1s ease). It advances every 5 seconds (wrap 4 → 1); any manual change restarts the 5 s timer. Pill hovers as written below. No entrance.
- Layout, in this DOM order inside the stage:
  1. Four slides, each `absolute inset-0 slide` holding `<div class="duo h-full w-full">` with the photo (`alt` = project name), then a caption `absolute inset-x-0 bottom-10 z-20 flex flex-col items-center gap-3 md:bottom-[52px]`: a title pill `<a href="#projects" class="inline-flex h-[49px] items-center rounded-[32px] bg-white px-6 text-[18px] leading-[27px] text-ink transition-[color,background-color,transform] duration-[600ms] ease-[cubic-bezier(0.5,0.5,0,1)] hover:bg-transparent hover:text-white">` with the project name, and `<div class="text-[18px] leading-[27px] text-white">Interior Design</div>`. Only the slide with `.on` is clickable (`pointer-events-none` on the others).
  2. Click zones `absolute inset-0 z-10 flex`: two `<button type="button" class="h-full w-1/2">`, left `aria-label="Previous project"`, right `aria-label="Next project"`.
  3. "Keep scrolling" pill `<a href="#projects" class="absolute left-1/2 top-8 z-20 inline-flex h-[39px] -translate-x-1/2 items-center rounded-[32px] border border-white px-4 text-[14px] leading-[21px] text-white transition-[color,background-color,transform] duration-[600ms] ease-[cubic-bezier(0.5,0.5,0,1)] hover:bg-white hover:text-ink">`.
- Counter row: `flex h-[72px] items-center pl-[25%] md:h-[88px] md:pl-[33.333%]` with four `<button type="button" class="w-[52px] text-left text-[14px] leading-[21px] md:w-[160px]">` reading "1", "2", "3", "4" (`aria-label="Show project N"`); the current one is `text-ink`, the others `text-muted`.
- Slides (photo URL, project name): 1 `https://picsum.photos/id/625/1920/1080` "Alder Street Flat"; 2 `https://picsum.photos/id/1008/1920/1080` "Brickwork Loft"; 3 `https://picsum.photos/id/305/1920/1080` "Birch Balcony Flat"; 4 `https://picsum.photos/id/949/1920/1080` "Spiral Gallery". These URLs must be exactly these.

9. Category tabs (`<div id="projects">`, 44px high, not a section):
- Container: the narrow container plus `relative mt-20 mb-16`; its bottom divider is a separate `<div class="line absolute inset-x-0 bottom-0 h-px bg-muted">` so it can draw out.
- Animation: the divider uses `.line`. Tab text colour changes with `transition-colors duration-[600ms]`.
- Layout: `<div role="group" aria-label="Project categories" class="flex justify-center gap-6 pb-[17px] md:gap-[200px]">`.
- Content: three `<button type="button">` "Interiors", "Architecture", "Design" (`inline-flex items-center gap-4 text-[16px] leading-[27px] md:text-[18px]`); inactive `text-muted hover:text-ink`, active `text-ink` with a leading `<span class="size-[18px] rounded-full bg-ink">` dot. Clicking a tab shows only that category in the grid; clicking the active tab again or the clear button shows all. Clear button (only while a filter is active): `<button type="button" aria-label="Clear filter" class="absolute right-0 top-1">` with lucide `X size={18}`.

10. Project grid (`<section>`):
- Container: no padding; the narrow container inside.
- Animation: every card reveals with the scroll-reveal props from section 3 (y 20 → 0, opacity 0 → 1, 0.5s ease-out, once, when 5% inside the viewport). Hover: the `.card` / `.duo` / `.cap` rules from section 2 (0.6s `cubic-bezier(0.5, 0.5, 0, 1)`).
- Layout: `flex flex-wrap gap-x-16 gap-y-12 md:gap-y-[72px]`; each card `<article class="card w-full md:w-[calc(50%-32px)]">`.
- Card content: `<a href="#projects" class="block">`, the media box `aspect-[648/488] md:aspect-auto md:h-[488px]` (a fixed 488px height from `md`, so wider cards crop more; photo cards: `duo aspect-[648/488] md:aspect-auto md:h-[488px]` with `<img loading="lazy">`, `alt` = project name; drawing cards: `<div class="aspect-[648/488] md:aspect-auto md:h-[488px]" role="img" aria-label="<project name>">` containing the drawing SVG from section 17), then `<div class="cap text-center">` with `<h2 class="mt-8 text-[18px] font-normal leading-[27px] text-muted">` (project name; the card titles are `h2` so the outline goes h1 → h2 without skipping a level) and `<p class="mt-4 text-[14px] leading-[21px] text-muted">` (category).
- The 26 cards in this order (name — category — media). Photo URLs are `https://picsum.photos/id/<N>/1296/976` and must be exactly these:
  1. Alder Street Flat — Interiors — photo `https://picsum.photos/id/625/1296/976`
  2. Brickwork Loft — Interiors — photo `https://picsum.photos/id/1008/1296/976`
  3. Birch Balcony Flat — Interiors — photo `https://picsum.photos/id/305/1296/976`
  4. Spiral Gallery — Interiors — photo `https://picsum.photos/id/949/1296/976`
  5. Oak Window House — Interiors — photo `https://picsum.photos/id/311/1296/976`
  6. Tern Desk Studio — Interiors — photo `https://picsum.photos/id/201/1296/976`
  7. Cloister Wine Bar — Interiors — photo `https://picsum.photos/id/546/1296/976`
  8. Stairwell Clinic — Interiors — photo `https://picsum.photos/id/954/1296/976`
  9. Greenhouse Office — Interiors — photo `https://picsum.photos/id/208/1296/976`
  10. Long Bench Hall — Interiors — photo `https://picsum.photos/id/153/1296/976`
  11. Linen Bedroom Flat — Interiors — photo `https://picsum.photos/id/691/1296/976`
  12. Clay Kitchen House — Interiors — photo `https://picsum.photos/id/635/1296/976`
  13. Pine Ridge Cabins — Architecture — drawing: Pine Ridge Cabins SVG
  14. Gable Field House — Architecture — drawing: Gable Field House SVG
  15. Cobalt Café Corner — Design — photo `https://picsum.photos/id/1068/1296/976`
  16. Nave Concert Hall — Interiors — photo `https://picsum.photos/id/508/1296/976`
  17. Balcony Block — Architecture — photo `https://picsum.photos/id/887/1296/976`
  18. Whitewash Villa — Architecture — photo `https://picsum.photos/id/947/1296/976`
  19. Lakeside Twin Houses — Architecture — drawing: Lakeside Twin Houses SVG
  20. Pour-Over Coffee Bar — Interiors — photo `https://picsum.photos/id/1060/1296/976`
  21. Iron Market Hall — Interiors — photo `https://picsum.photos/id/616/1296/976`
  22. Skyline Lounge — Interiors — photo `https://picsum.photos/id/378/1296/976`
  23. Terrace Museum — Architecture — photo `https://picsum.photos/id/1081/1296/976`
  24. Tower Grid Offices — Architecture — photo `https://picsum.photos/id/948/1296/976`
  25. Fin Chapel — Architecture — photo `https://picsum.photos/id/942/1296/976`
  26. Tether Pendant — Design — drawing: Tether Pendant SVG

11. Back to categories (`<div>`):
- Container: `flex justify-center pt-12 pb-24`.
- Animation: hover only.
- Content: `<a href="#projects" class="inline-flex h-[39px] items-center rounded-[32px] border border-muted px-4 text-[14px] leading-[21px] text-muted transition-[color,border-color,transform] duration-[600ms] ease-[cubic-bezier(0.5,0.5,0,1)] hover:border-ink hover:text-ink">` "Back to categories".

12. Studio (`<div>` label row + `<section id="studio">`):
- Label row (not a section, 65px high): the container with `<div class="line h-px bg-muted">` then `<h2 class="mt-8 text-[18px] font-normal leading-8">` "The studio" (heading reveal props from section 3).
- Section container: `py-16 md:py-32` with the narrow container inside.
- Animation: label only; no hover except the link underline colour.
- Layout: `flex flex-col gap-10 md:flex-row md:items-start md:justify-between md:gap-0`.
- Content:
  - Left (`md:w-[40.2%]`): `<div class="grid aspect-square place-items-center bg-blue">` holding `<img class="aspect-square w-[90%] rounded-full object-cover" src="https://picsum.photos/id/1048/900/900" alt="Looking up between two glass towers">` (full colour, no duotone; URL must be exactly this).
  - Right (`md:w-[49.2%]`): `<p class="text-[24px] leading-[1.6] md:text-[36px] md:leading-[57.6px]">` "We are Orsa, a small interior and architecture practice working since 2012. We plan rooms around daylight, honest materials and the way people really live, so every home, office and café we hand over feels calm, personal and made to last." then `<a href="#contact" class="mt-[52px] inline-block text-[18px] leading-[27px] underline underline-offset-4">` "Meet the team".

13. Instagram (`<div>` label row + `<section>`):
- Label row (not a section): the container with `<div class="line h-px bg-muted">` then `<div class="mt-8 flex items-baseline gap-2">` holding `<h2 class="text-[18px] font-normal leading-8">` "Instagram" and `<a href="#instagram" class="text-[18px] leading-[27px] underline underline-offset-4">` "@orsa.studio".
- Section container: `py-8 md:py-16` with the container inside.
- Animation: hover only: each tile `transition-opacity duration-300 ease-[cubic-bezier(0.5,0.5,0,1)] hover:opacity-80`.
- Layout: `flex gap-2 md:gap-16`; five tiles `<a href="#instagram" class="block flex-1">` with `<img loading="lazy" class="aspect-square w-full object-cover">` in full colour.
- Tiles (URL, alt), URLs must be exactly these: `https://picsum.photos/id/225/440/440` "Glass teapot on a kitchen counter"; `https://picsum.photos/id/936/440/440` "Curved concrete roof edge"; `https://picsum.photos/id/1031/440/440` "Glass tower seen from below"; `https://picsum.photos/id/164/440/440` "Canal houses in the sun"; `https://picsum.photos/id/939/440/440` "Wedge-shaped corner building".

14. Brief (`<section id="contact">`):
- Container: `relative overflow-hidden border-b border-blue-soft bg-blue px-5 pt-24 pb-24 text-background md:px-10 md:pt-40 md:pb-[120px]`.
- Animation: the heading uses the heading reveal props from section 3. No hover except the link.
- Layout: the same eight line cells as the top bar (`absolute inset-y-0 right-0 flex w-2/3`, cells `flex-1 border-l border-blue-soft`), then `relative mx-auto max-w-[920px] text-center`.
- Content: `<h2 class="cta-title text-[28px] font-normal leading-[36px] md:text-[48px] md:leading-[57.6px]">` "Planning a new home, office or café? Tell us about the space and we will sketch the first ideas with you." then `<a href="#contact" class="mt-12 inline-block text-[18px] leading-[27px] underline underline-offset-4 md:mt-[72px]">` "Send us your brief".

15. Footer (`<footer>`):
- Container: `bg-blue pt-8 pb-8 text-background`.
- Animation: none; footer links `transition-[color,opacity,transform] duration-[600ms] ease-[cubic-bezier(0.5,0.5,0,1)] hover:text-white`.
- Layout: the wordmark wrapper with the wordmark SVG (`#e7e7e4`), then the container holding the bottom row `relative mt-12 grid grid-cols-1 gap-6 md:mt-[86px] md:grid-cols-2 md:gap-0`.
- Content of the bottom row:
  - Left: `flex items-start gap-4`: the house line drawing `<svg viewBox="0 0 44 40" class="h-10 w-11 shrink-0" fill="none" stroke="#e7e7e4" stroke-width="1.5" role="img" aria-label="House line drawing"><path d="M3 19 22 4l19 15"/><path d="M8 15v22h28V15"/><path d="M18 37V26h8v11"/><path d="M29 9V4h4v8"/></svg>` and the address `<p class="text-[18px] leading-[27px]">` with two `<span class="block">` lines "Fennel Court 14/3" and "00-412 Westbrook".
  - Centre (`md:order-last md:col-span-2 md:mt-10 lg:absolute lg:left-1/2 lg:top-0 lg:mt-0 lg:-translate-x-1/2`): `flex justify-start gap-12 md:justify-center` socials "Pinterest" and "Instagram" (`text-[12px] leading-[18px] uppercase tracking-[1.6px]`), then `mt-4 flex flex-wrap gap-x-10 gap-y-2 text-[12px] leading-[18px] text-blue-soft md:flex-nowrap md:justify-center` with `<a class="underline">Privacy policy</a>`, `<a class="underline">Terms of use</a>`, `<span>type — <a class="underline">Poppins</a></span>`, `<span>photos — <a class="underline">Unsplash</a></span>` (the "type —" and "photos —" text sits in its own `<span>`).
  - Right (`md:text-right`): `<a href="mailto:hello@orsa.example" class="block text-[18px] leading-[27px]">` "hello@orsa.example" and `<a href="tel:+00123456789" class="block text-[18px] leading-[27px]">` "+00 123 456 789".

16. Photo treatment summary:
- Duotone (`.duo`): the 4 slider photos and the 22 grid photos.
- Full colour: the studio portrait circle and the 5 Instagram tiles.
- Line drawings (no photo, `#424b9b` strokes on the page colour): Pine Ridge Cabins, Gable Field House, Lakeside Twin Houses, Tether Pendant.

17. Drawing SVGs (use exactly this code inside the drawing cards, the SVG fills the 648:488 box):
- Pine Ridge Cabins:
```html
<svg viewBox="0 0 648 488" width="100%" height="100%" fill="none" aria-hidden="true"><polygon points="470,340 620,368 480,438 330,410" fill="#424b9b" fill-opacity="0.32"/><polygon points="170,330 330,410 370,422 210,342" fill="#424b9b" fill-opacity="0.12"/><polygon points="400,195 470,250 310,170 240,115" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="170,330 330,410 330,320 170,240" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="330,410 470,340 470,250 400,195 330,320" fill="#424b9b" fill-opacity="0.18" stroke="#424b9b" stroke-width="1.2"/><polygon points="170,240 330,320 400,195 240,115" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.4"/><path d="M177 244L247 119M185 247L255 122M192 251L262 126M199 255L269 130M206 258L276 133M214 262L284 137M221 265L291 140M228 269L298 144M235 273L305 148M243 276L313 151M250 280L320 155M257 284L327 159M265 287L335 162M272 291L342 166M279 295L349 170M286 298L356 173M294 302L364 177M301 305L371 180M308 309L378 184M315 313L385 188M323 316L393 191" stroke="#424b9b" stroke-width="0.8"/><polygon points="192,310 218,322 218,286 192,274" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="263,376 298,394 298,324 263,306" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="383,298 417,281 417,236 383,253" fill="#e7e7e4" stroke="#424b9b" stroke-width="1"/></svg>
```
- Gable Field House:
```html
<svg viewBox="0 0 648 488" width="100%" height="100%" fill="none" aria-hidden="true"><polygon points="490,390 640,418 490,493 340,465" fill="#424b9b" fill-opacity="0.32"/><polygon points="230,410 340,465 380,477 270,422" fill="#424b9b" fill-opacity="0.12"/><polygon points="415,138 490,250 380,195 305,82" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="230,410 340,465 340,325 230,270" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="340,465 490,390 490,250 415,138 340,325" fill="#424b9b" fill-opacity="0.18" stroke="#424b9b" stroke-width="1.2"/><polygon points="230,270 340,325 415,138 305,82" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.4"/><path d="M235 272L310 85M240 275L315 88M245 278L320 90M250 280L325 92M255 282L330 95M260 285L335 98M265 288L340 100M270 290L345 102M275 292L350 105M280 295L355 108M285 298L360 110M290 300L365 112M295 302L370 115M300 305L375 118M305 308L380 120M310 310L385 122M315 312L390 125M320 315L395 128M325 318L400 130M330 320L405 132M335 322L410 135" stroke="#424b9b" stroke-width="0.8"/><polygon points="245,369 263,378 263,322 245,313" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="294,442 318,454 318,345 294,333" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="397,304 433,286 433,216 397,234" fill="#e7e7e4" stroke="#424b9b" stroke-width="1"/></svg>
```
- Lakeside Twin Houses:
```html
<svg viewBox="0 0 648 488" width="100%" height="100%" fill="none" aria-hidden="true"><polygon points="300,305 450,333 350,383 200,355" fill="#424b9b" fill-opacity="0.32"/><polygon points="90,300 200,355 240,367 130,312" fill="#424b9b" fill-opacity="0.12"/><polygon points="250,190 300,235 190,180 140,135" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="90,300 200,355 200,285 90,230" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="200,355 300,305 300,235 250,190 200,285" fill="#424b9b" fill-opacity="0.18" stroke="#424b9b" stroke-width="1.2"/><polygon points="90,230 200,285 250,190 140,135" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.4"/><path d="M95 232L145 138M100 235L150 140M105 238L155 142M110 240L160 145M115 242L165 148M120 245L170 150M125 248L175 152M130 250L180 155M135 252L185 158M140 255L190 160M145 258L195 162M150 260L200 165M155 262L205 168M160 265L210 170M165 268L215 172M170 270L220 175M175 272L225 178M180 275L230 180M185 278L235 182M190 280L240 185M195 282L245 188" stroke="#424b9b" stroke-width="0.8"/><polygon points="105,283 123,292 123,264 105,255" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="154,332 178,344 178,289 154,277" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="238,270 262,258 262,222 238,234" fill="#e7e7e4" stroke="#424b9b" stroke-width="1"/><polygon points="530,370 680,398 570,453 420,425" fill="#424b9b" fill-opacity="0.32"/><polygon points="300,365 420,425 460,437 340,377" fill="#424b9b" fill-opacity="0.12"/><polygon points="475,238 530,290 410,230 355,178" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="300,365 420,425 420,345 300,285" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.2"/><polygon points="420,425 530,370 530,290 475,238 420,345" fill="#424b9b" fill-opacity="0.18" stroke="#424b9b" stroke-width="1.2"/><polygon points="300,285 420,345 475,238 355,178" fill="#e7e7e4" stroke="#424b9b" stroke-width="1.4"/><path d="M305 288L360 180M311 290L366 183M316 293L371 186M322 296L377 188M327 299L382 191M333 301L388 194M338 304L393 197M344 307L399 199M349 310L404 202M355 312L410 205M360 315L415 208M365 318L420 210M371 320L426 213M376 323L431 216M382 326L437 218M387 329L442 221M393 331L448 224M398 334L453 227M404 337L459 229M409 340L464 232M415 342L470 235" stroke="#424b9b" stroke-width="0.8"/><polygon points="317,345 336,355 336,323 317,313" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="370,400 396,413 396,351 370,337" fill="#424b9b" fill-opacity="0.55" stroke="#424b9b" stroke-width="1"/><polygon points="462,328 488,315 488,275 462,288" fill="#e7e7e4" stroke="#424b9b" stroke-width="1"/></svg>
```
- Tether Pendant:
```html
<svg viewBox="0 0 648 488" width="100%" height="100%" fill="none" aria-hidden="true"><line x1="146" y1="110" x2="502" y2="110" stroke="#424b9b" stroke-width="3"/><rect x="178" y="110" width="14" height="6" stroke="#424b9b" stroke-width="1"/><rect x="316" y="110" width="8" height="5" stroke="#424b9b" stroke-width="1"/><rect x="456" y="110" width="8" height="5" stroke="#424b9b" stroke-width="1"/><g stroke="#424b9b" stroke-width="1"><line x1="185" y1="116" x2="246" y2="330"/><line x1="185" y1="116" x2="318" y2="296"/><line x1="320" y1="115" x2="246" y2="330"/><line x1="320" y1="115" x2="390" y2="342"/><line x1="460" y1="115" x2="318" y2="296"/><line x1="460" y1="115" x2="390" y2="342"/><line x1="226" y1="336" x2="266" y2="336"/><rect x="240" y="330" width="12" height="60"/><rect x="306" y="296" width="24" height="10"/><circle cx="318" cy="340" r="34"/><line x1="296" y1="306" x2="340" y2="306"/><rect x="366" y="342" width="48" height="8"/><path d="M378 350a12 12 0 0 0 24 0"/></g></svg>
```

18. Responsive Notes:
- Below `md`: the menu button is 48px at `right-5 top-[35px]`; the top bar stays 208px with the eight line cells; the wordmark section is `py-8`; the slider stage is 480px and the counter row 72px; grid media boxes keep the 648:488 ratio; the grid is one column (`gap-y-12`); the studio block stacks (image on top) and its paragraph is 24px; Instagram keeps five tiles with `gap-2`; the brief heading is 28px / 36px; the footer bottom row stacks.
- From `md` to `lg` (768px to 1023px): the footer bottom row keeps address left and contacts right, and the socials and small links sit centred on their own row below; only from `lg` is there room for them in the middle.
- From `md`: the sizes written above (menu button 80px, stage = viewport height − 88px, two-column grid with 648px cards at 1440px and 736px cards from 1600px up, photo boxes 488px high).
- Respect `prefers-reduced-motion`: the CSS in section 2 removes the transitions, and the slider does not auto-advance.

19. Language (EN / 中文):
- The switch lives in the top bar (section 6), bottom-left, visible at every width. Default language is `en`. The choice is stored in `localStorage.lang` (read and write inside try/catch) and `<html lang>` is set to `en` or `zh-CN`; `document.title` switches between "Orsa — Interior & Architecture Studio" and "Orsa — 室内与建筑设计工作室".
- In React: a `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt` and `aria-label` goes through `t()`. The wordmark "orsa", the brand "Orsa", "Pinterest", "Instagram", "@orsa.studio", "Poppins", "Unsplash", the e-mail, the phone number, the counter digits and "EN" / "中文" stay as they are.
- In Chinese, `[class*="tracking-"]` letter spacing is 0 and the brief heading uses `line-height: 1.4`.
- The Chinese dictionary must be exactly this:
```json
{
  "Orsa — Interior & Architecture Studio": "Orsa — 室内与建筑设计工作室",
  "Orsa home": "Orsa 首页",
  "Language": "语言",
  "SPATIAL": "空间",
  "DESIGN": "设计",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Home": "首页",
  "Projects": "项目",
  "Studio": "工作室",
  "Contact": "联系",
  "Keep scrolling": "继续向下",
  "Interior Design": "室内设计",
  "Previous project": "上一个项目",
  "Next project": "下一个项目",
  "Show project 1": "显示第 1 个项目",
  "Show project 2": "显示第 2 个项目",
  "Show project 3": "显示第 3 个项目",
  "Show project 4": "显示第 4 个项目",
  "Project categories": "项目分类",
  "Interiors": "室内",
  "Architecture": "建筑",
  "Design": "设计",
  "Clear filter": "清除筛选",
  "Alder Street Flat": "桤木街公寓",
  "Brickwork Loft": "红砖阁楼",
  "Birch Balcony Flat": "白桦阳台公寓",
  "Spiral Gallery": "螺旋画廊",
  "Oak Window House": "橡木窗住宅",
  "Tern Desk Studio": "燕鸥书桌工作室",
  "Cloister Wine Bar": "回廊酒吧",
  "Stairwell Clinic": "楼梯井诊所",
  "Greenhouse Office": "温室办公室",
  "Long Bench Hall": "长椅大厅",
  "Linen Bedroom Flat": "亚麻卧室公寓",
  "Clay Kitchen House": "陶土厨房住宅",
  "Pine Ridge Cabins": "松岭小屋",
  "Gable Field House": "山墙田野住宅",
  "Cobalt Café Corner": "钴蓝咖啡角",
  "Nave Concert Hall": "中殿音乐厅",
  "Balcony Block": "阳台公寓楼",
  "Whitewash Villa": "白墙别墅",
  "Lakeside Twin Houses": "湖畔双子屋",
  "Pour-Over Coffee Bar": "手冲咖啡吧",
  "Iron Market Hall": "铁顶市场大厅",
  "Skyline Lounge": "天际休息厅",
  "Terrace Museum": "阶梯博物馆",
  "Tower Grid Offices": "网格塔办公楼",
  "Fin Chapel": "鳍形礼拜堂",
  "Tether Pendant": "系绳吊灯",
  "Back to categories": "回到分类",
  "The studio": "工作室",
  "We are Orsa, a small interior and architecture practice working since 2012. We plan rooms around daylight, honest materials and the way people really live, so every home, office and café we hand over feels calm, personal and made to last.": "我们是 Orsa，一家自 2012 年起执业的小型室内与建筑设计工作室。我们围绕日光、真实的材料和人们真正的生活方式来规划房间，让交付的每一个住宅、办公室和咖啡馆都安静、贴身、经久耐用。",
  "Meet the team": "认识团队",
  "Looking up between two glass towers": "从两座玻璃大楼之间仰望",
  "Glass teapot on a kitchen counter": "厨房台面上的玻璃茶壶",
  "Curved concrete roof edge": "弧形的混凝土屋檐",
  "Glass tower seen from below": "仰望玻璃塔楼",
  "Canal houses in the sun": "阳光下的运河房屋",
  "Wedge-shaped corner building": "楔形转角建筑",
  "Planning a new home, office or café? Tell us about the space and we will sketch the first ideas with you.": "正在筹划新家、办公室或咖啡馆？跟我们聊聊这个空间，第一版构想我们陪你一起画。",
  "Send us your brief": "发来你的需求",
  "House line drawing": "房屋线稿",
  "Fennel Court 14/3": "芬内尔庭院 14/3 号",
  "00-412 Westbrook": "00-412 韦斯特布鲁克",
  "Privacy policy": "隐私政策",
  "Terms of use": "使用条款",
  "type —": "字体 —",
  "photos —": "照片 —"
}
```

20. Design Constraints (do not deviate):
- Use exactly these colours and no others: `#e7e7e4` page, `#000000` text, `#8b8b89` muted text and dividers, `#b9b9b7` top-bar lines, `#424b9b` blue, `#6f75b2` lines and legal links on blue, `#ffffff` only for the slider pills and slider text. Do not add another accent colour.
- Every project photo is blue duotone until hovered; do not show grid or slider photos in full colour at rest, and do not tint the drawings, the studio portrait or the Instagram tiles.
- Use only Poppins weights 400 and 600; 600 is only for the wordmark and the menu links. Do not add bold headings anywhere else.
- Do not add box-shadows, gradients, blurs or rounded corners on photos; the only rounded shapes are the 32px pills, the language switch and the circles (menu buttons, studio portrait, active tab dot).
- Calls to action are text links or 1px outline pills; do not add filled buttons other than the white slider title pills and the blue round menu button.
- Do not add sections, badges, icons or copy that are not listed above.
