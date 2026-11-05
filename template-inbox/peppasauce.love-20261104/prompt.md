Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a navy-and-cream hot sauce brand page tiled from outlined badges, scroll-driven "SHOP NOW ✦" marquee strips, 576px condensed food words, a sticky photoreal bottle image and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set `Archivo` as the root Tailwind `--font-sans`, `Anton` as `--font-display` and `Titan One` as `--font-ring`:
`https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;700&family=Titan+One&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Archivo", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif;
  --font-ring: "Titan One", "ZCOOL QingKe HuangYou", sans-serif;
  --color-background: #141329;
  --color-surface: #151329;
  --color-cream: #feeee2;
  --color-muted: #8b8ca6;
}
html, body { overflow-x: clip; }
html { background: #141329; color: #feeee2; -webkit-font-smoothing: antialiased; font-synthesis: none; }
body { background: #141329; }
.font-display { font-weight: 700; text-transform: uppercase; }
.caps { text-transform: uppercase; }
html[lang="zh-CN"] .caps, html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-family: "ZCOOL QingKe HuangYou", "Noto Sans SC", sans-serif; font-weight: 400; }
html[lang="zh-CN"] .zh-title { font-size: 10.5vw; line-height: 1.3; }
html[lang="zh-CN"] .zh-giant { font-size: 30vw; }
@media (max-width: 767px) { html[lang="zh-CN"] .zh-title { font-size: 13vw; } }
```
Every size on the page is viewport-relative (1vw = 14.4px at a 1440px window), so the whole page scales with the window. Font rules: all condensed caps (h1, card titles, SHU number, marquee words, frame titles, food words, the giant word, loader temperature, "IT BITES BACK") are `font-display` (Anton, weight 700 declared, uppercase; Anton has a single weight and `font-synthesis: none` keeps it from faux-bolding). Body copy is Archivo 400 with `caps` (uppercase); the "ISLAND HOT SAUCE" label is Archivo 700. The ring text "HOTTA LOTTA" and the footer wordmark are `font-ring` (Titan One 400). In Chinese the display face becomes ZCOOL QingKe HuangYou 400 and body text Noto Sans SC. The only CSS colors are `#141329`, `#151329` and `#feeee2`; `#8b8ca6` and the bottle's `#c9542a` appear only as SVG fills.

2. Custom CSS Effects:
Add this exact CSS for the outlined frames (outer 5vw-radius rectangle + inner square rectangle, both 3px cream, drawn as pseudo-elements), their marquee bands and corner seals, the custom cursor and the loader:
```css
.frame { --fi: 4.7vw; position: relative; }
@media (max-width: 767px) { .frame { --fi: 8vw; } }
.frame::before, .frame::after { content: ""; position: absolute; pointer-events: none; border: 3px solid #feeee2; }
.frame::before { left: 0; right: 0; top: 0; height: var(--frame-h, 100%); border-radius: 5vw; }
.frame::after { left: var(--fi); right: var(--fi); top: var(--fi); height: calc(var(--frame-h, 100%) - 2 * var(--fi)); }
@media (min-width: 768px) { .frame-m { position: static; } .frame-m::before, .frame-m::after { display: none; } }
@media (max-width: 767px) { .frame-d { position: static; } .frame-d::before, .frame-d::after { display: none; } }
.fd-band { position: absolute; overflow: hidden; line-height: var(--fi); white-space: nowrap; pointer-events: none; }
.fd-top { left: var(--fi); right: var(--fi); top: 0; height: var(--fi); }
.fd-bottom { left: var(--fi); right: var(--fi); top: calc(var(--frame-h, 100%) - var(--fi)); height: var(--fi); }
.fd-left, .fd-right { top: var(--fi); height: calc(var(--frame-h, 100%) - 2 * var(--fi)); width: var(--fi); writing-mode: vertical-rl; }
.fd-left { left: 0; transform: rotate(180deg); }
.fd-right { right: 0; }
.fd-corner { position: absolute; width: calc(2 * var(--fi)); height: calc(2 * var(--fi)); pointer-events: none; }
.fd-tl { left: 0; top: 0; } .fd-tr { right: 0; top: 0; }
.fd-bl { left: 0; top: calc(var(--frame-h, 100%) - 2 * var(--fi)); } .fd-br { right: 0; top: calc(var(--frame-h, 100%) - 2 * var(--fi)); }
.cursor-row { animation: cursor-loop 3s linear infinite; }
.cursor-row:nth-child(even) { animation-direction: reverse; }
@keyframes cursor-loop { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.loader-flame { animation: flame-pulse 0.9s ease-in-out infinite alternate; transform-origin: 50% 100%; }
@keyframes flame-pulse { from { transform: scale(0.94); } to { transform: scale(1.04); } }
.lang-btn { font: 700 max(13px, 1vw)/1 "Archivo", "Noto Sans SC", sans-serif; padding: 0.6em 1em; border-radius: 5vw; color: #feeee2; cursor: pointer; }
.lang-btn[aria-pressed="true"] { background: #feeee2; color: #151329; }
@media (prefers-reduced-motion: reduce) { .cursor-row, .loader-flame { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative flex flex-col gap-[1vw] overflow-x-clip bg-surface py-[1vw] font-sans text-cream max-md:gap-[2vw] max-md:py-[2vw]`.
- No background images or videos. The only raster image is the bottle (`./assets/bottle.webp`, section 20); every other picture is an inline SVG given below, plus lucide icons.
- Fixed layers outside the flow: the Loader (section 16), the custom Cursor (section 17), the Language switch (section 18).
- The Bottle track (section 15) is the first child of `<main>`, absolutely positioned.

4. Content order inside `<main>` (each item a direct child, top to bottom): Bottle track, Strip(−1), Hero trio, Strip(+1), Caldera frame, Strip(−1), Row EGGS(+1), Row WINGS(−1), Row BRISKET(+1), Strip(+1), Family trio, Strip(−1), Giant row 1(−1), Giant row 2(+1), Strip(+1), Flavor frame, Strip(−1), Row CANDY(−1), Row POPCORN(+1), Row SORBET(−1), Strip(+1), Bottom trio, Strip(−1), Footer, Strip(+1). The number is the scroll direction (`data-dir`).

5. The Strip (marquee link, used 10 times; there is no navigation bar):
- Container: `<a href="#" aria-label="Shop now" data-dir="{−1|1}" class="block h-[5vw] overflow-hidden max-md:h-[10vw]">`
- Animation: scroll-linked only. The inner track moves by `offset = (scrollY × 0.085) mod half`, where `half` is half the track width; direction −1 → `translateX(−offset px)`, direction +1 → `translateX(offset − half px)`. No time-based animation, no hover.
- Layout: track `flex h-full w-max items-center gap-[2vw] whitespace-nowrap will-change-transform max-md:gap-[3vw]`.
- Content: 14 repetitions of the pair: "SHOP NOW" (`font-display text-[3.5vw] leading-none max-md:text-[7vw]`) and a filled lucide `Sparkle` (`size-[2vw] shrink-0 fill-current stroke-none max-md:size-[4vw]`).

6. The Hero trio (`<section>`):
- Container: `mx-auto flex h-[54vw] w-[97vw] max-w-[97vw] justify-between max-md:contents`
- Animation: none (the bottle image from section 15 sits over the badge on desktop). No hover.
- Layout: DOM order is Badge, then Cards wrapper; on desktop the Badge has `order-2` (reset with `max-md:order-none`, because below `md` the section is `contents` and the order would otherwise apply inside `<main>`) and the Cards wrapper is `contents` so its cards become flex items with `order-1` / `order-3` (22vw / 47vw / 22vw). Below `md` the section dissolves (`contents`): the Badge stacks on top, then the Cards wrapper becomes a two-column grid.
- Content:
  - Badge: `<div class="badge-section relative order-2 max-md:order-none h-full w-[47vw] rounded-[5vw] border-[3px] border-cream max-md:mx-auto max-md:h-[108vw] max-md:w-[95vw]">` holding the Ring Badge SVG (section 19, `absolute inset-0 h-full w-full`) and, below `md` only, the Bottle image (section 20) as `absolute left-1/2 top-[2vw] h-[100vw] w-[26vw] -translate-x-1/2 md:hidden`.
  - Cards wrapper: `<div class="cards-section contents max-md:mx-auto max-md:grid max-md:w-[95vw] max-md:grid-cols-2 max-md:gap-[3vw]">`
  - Left card `<article class="order-1 flex h-full w-[22vw] flex-col items-center rounded-[5vw] border-[3px] border-cream px-[1.5vw] py-[3.5vw] text-center max-md:h-auto max-md:w-auto max-md:px-[3vw] max-md:py-[6vw]">`: `<h1 class="font-display text-[3.5vw] leading-[3.3vw] max-md:text-[6.5vw] max-md:leading-[6.2vw]">` "THE HEAT OF HOTTA LOTTA"; `<p class="caps mt-[1.5vw] text-[2.5vw] leading-[1.2] max-md:mt-[3vw] max-md:text-[4vw] max-md:leading-[1.15]">` "Grandma started this sauce in a stone mortar and kept at it for forty years, feeding the whole street."
  - Right card `<article class="order-3 flex h-full w-[22vw] flex-col rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto">`: `<h2 class="caps border-b-[3px] border-cream px-[2vw] py-[3vw] text-[2.5vw] font-bold leading-none max-md:px-[3vw] max-md:py-[5vw] max-md:text-[4vw]">` "Island hot sauce"; a `flex flex-1 items-center justify-center p-[2vw] max-md:p-[4vw]` cell with the Flame SVG (section 20, `w-[15vw] max-md:w-[26vw]`); `<h2 class="font-display border-t-[3px] border-cream py-[2vw] text-[4.5vw] leading-none max-md:py-[4vw] max-md:text-[7vw]">` "3,100 SHU".

7. The Caldera frame (two stacked blocks inside one outline):
- Container: `<div class="frame frame-m md:contents max-md:mx-auto max-md:w-[95vw] max-md:px-[11vw] max-md:py-[13vw]">` (on desktop it dissolves, its two children are separate flex items; below `md` it carries the outline).
- Animation: band tracks are scroll-linked like the Strip (factor 0.06, horizontal bands move on X, vertical bands on Y; top/left −1, bottom/right +1). No reveal, no hover.
- Layout and content:
  - Title block `<div class="title-section frame frame-d mx-auto w-[97vw] max-w-[97vw] max-md:w-auto max-md:max-w-none md:[--frame-h:60vw]">` containing, in order: the Frame Decorations (section 19) with label "Where is Caldera" and the six-point Seal; the Island SVG (section 20) as `pointer-events-none absolute left-1/2 top-[3vw] w-[27vw] -translate-x-1/2 max-md:top-[8vw] max-md:w-[26vw]`; then `<h2 class="zh-title font-display relative h-[33.5vw] pt-[5.5vw] text-center text-[17vw] leading-[14vw] tracking-[-0.5vw] max-md:h-auto max-md:pt-0 max-md:text-[15vw] max-md:leading-[13vw]">` with two block spans "A TASTE" and "OF CALDERA".
  - Copy block `<div class="copy-section mx-auto h-[25.5vw] w-[70vw] pt-[1vw] max-md:h-auto max-md:w-auto max-md:pt-[4vw]">` with `<p class="caps text-center text-[2.5vw] leading-[1.2] max-md:text-[4.2vw]">` "A handful of volcanic islands most maps forget to print. Our peppers grow in black ash soil, dry in the sea wind and pick up a smoky sweetness you won't find anywhere else."
  - Frame decorations stay direct children of the title block (no wrapper element); on desktop the frame is 60vw tall and covers both blocks plus the 1vw gap.

8. The Food rows (six rows: EGGS, WINGS, BRISKET, then CANDY, POPCORN, SORBET):
- Container: `<div data-dir="{±1}" class="relative h-[18.5vw] overflow-x-clip max-md:h-[26vw]">`
- Animation: scroll-linked: while the row crosses the viewport (progress 0 when its top meets the viewport bottom, 1 when its bottom leaves the top), the track's `translateX` goes from −25vw to −5vw (dir +1) or from −25vw to −45vw (dir −1), linear. No hover.
- Layout: track `flex h-full w-max items-center gap-[3vw] will-change-transform`.
- Content: four repetitions of: caption (`caps w-[8vw] shrink-0 text-right text-[2vw] leading-none max-md:w-[11vw] max-md:text-[3vw]`), word (`font-display text-[17vw] leading-[14vw] tracking-[-0.5vw] max-md:text-[24vw] max-md:leading-[20vw]`), icon (lucide, `size-[12vw] shrink-0 max-md:size-[17vw]`, `strokeWidth={1.5}`, `fill="#8b8ca6"`, stroke `currentColor`). Rows in order: "Perfect on" / "EGGS" / `Egg`; "Made for" / "WINGS" / `Drumstick`; "So good with" / "BRISKET" / `Beef`; "Never on" / "CANDY" / `Candy`; "Keep it off" / "POPCORN" / `Popcorn`; "Don't try it with" / "SORBET" / `IceCreamCone`.

9. The Family trio (`<section>`):
- Container, layout and animation: identical class strings to the Hero trio (`mx-auto flex h-[54vw] w-[97vw] max-w-[97vw] justify-between max-md:contents`; badge `badge-section relative order-2 max-md:order-none h-full w-[47vw] rounded-[5vw] border-[3px] border-cream max-md:mx-auto max-md:h-[108vw] max-md:w-[95vw]`; cards wrapper `cards-section contents max-md:mx-auto max-md:grid max-md:w-[95vw] max-md:grid-cols-2 max-md:gap-[3vw]`). No animation, no hover.
- Content:
  - Badge holds the Sun Badge SVG (section 19, `absolute inset-0 h-full w-full`).
  - Left card (`order-1 flex h-full w-[22vw] flex-col items-center rounded-[5vw] border-[3px] border-cream px-[1.5vw] py-[3.5vw] text-center max-md:h-auto max-md:w-auto max-md:px-[3vw] max-md:py-[6vw]`): `<h2 class="font-display text-[3.5vw] leading-[3.3vw] max-md:text-[6.5vw] max-md:leading-[6.2vw]">` "PASSED DOWN BY HAND"; `<p class="caps mt-[1.5vw] text-[2.5vw] leading-[1.2] max-md:mt-[3vw] max-md:text-[4vw] max-md:leading-[1.15]">` "One recipe, carried from kitchen to kitchen for three generations. Nothing added, nothing skipped, now in a bottle."
  - Right card (`order-3 flex h-full w-[22vw] flex-col items-center rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto`): `<h2 class="font-display w-full border-b-[3px] border-cream px-[2vw] py-[2.5vw] text-[3.5vw] leading-[3.3vw] max-md:py-[4vw] max-md:text-[6.5vw] max-md:leading-[6.2vw]">` "STONE GROUND"; `<p class="caps px-[2vw] pt-[2.5vw] text-[2.5vw] leading-[1.2] max-md:px-[3vw] max-md:pt-[4vw] max-md:text-[4vw] max-md:leading-[1.15]">` "No shortcuts. Every batch is still pounded by hand in a stone mortar, the way it was done before any of us were born."; then the Mortar SVG (section 20, `mt-auto mb-[3vw] w-[11vw] max-md:my-[5vw] max-md:w-[22vw]`).

10. The Giant rows (two rows):
- Containers: row 1 `<div data-dir="-1" class="relative h-[34vw] overflow-x-clip">`, row 2 `<div data-dir="1" class="relative h-[32vw] overflow-x-clip">`.
- Animation: same scroll-linked track movement as the Food rows (−25vw → −45vw for row 1, −25vw → −5vw for row 2). No hover.
- Layout: track `flex h-full w-max items-center gap-[3vw] will-change-transform`.
- Content: row 1 repeats twice [caption, word]; row 2 repeats twice [word, caption]. Caption "Only for the" (`caps w-[13vw] shrink-0 text-[4vw] leading-none max-md:w-[15vw]`, `text-right` in row 1, `text-left` in row 2); word "FEARLESS" (`zh-giant font-display text-[40vw] leading-[20vw] tracking-[-0.5vw]`).

11. The Flavor frame:
- Container: `<div class="frame mx-auto h-[56vw] w-[97vw] max-w-[97vw] max-md:h-auto max-md:w-[95vw] max-md:max-w-none max-md:px-[11vw] max-md:py-[13vw]">`
- Animation: bands scroll-linked as in section 7. No hover.
- Content (in order): Frame Decorations with label "Why it burns" and the Flame seal; the Chili SVG (section 20) as `pointer-events-none absolute left-1/2 top-[5vw] w-[12vw] -translate-x-1/2 -rotate-[18deg] max-md:top-[12vw] max-md:w-[20vw]`; `<h2 class="zh-title font-display relative pt-[6.5vw] text-center text-[13vw] leading-[11vw] tracking-[-0.5vw] max-md:pt-0 max-md:text-[14vw] max-md:leading-[12vw]">` with block spans "SWEET MEETS" and "FIRE"; `<p class="caps relative mx-auto mt-[2vw] w-[70vw] text-center text-[2.5vw] leading-[1.2] max-md:mt-[5vw] max-md:w-auto max-md:text-[4.2vw]">` "Most hot sauces open with vinegar and end with pain. Ours starts sweet from sun-dried peppers, rolls into toasted cumin and allspice, then builds a heat that stays just long enough. The rest stays in the family."

12. The Bottom trio (`<section>`):
- Container and layout: identical class strings to the Hero trio. The badge gets `id="landing"` (the bottle track ends at its bottom edge).
- Animation: the Ring Badge SVG inside scales from 0.9 to 1 as the badge enters (progress 0 when the badge top meets the viewport bottom, 1 when it reaches 40% of the viewport height), linear, scroll-linked. No hover.
- Content:
  - Badge: the Ring Badge SVG; below `md` only the Bottle image with the same classes as in the Hero.
  - Left card (same class strings as the Family left card): `<h2>` "JUST GRAB A BOTTLE"; `<p>` "No screen can pass you a spoonful. We checked. If you want to know how Hotta Lotta hits, there is one way left: order a bottle and find out."
  - Right card (`order-3 flex h-full w-[22vw] flex-col rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-auto`): `<p class="caps border-b-[3px] border-cream px-[2vw] py-[3vw] text-[2.5vw] leading-none max-md:px-[3vw] max-md:py-[5vw] max-md:text-[4vw]">` "Fair warning"; a `flex flex-1 items-center justify-center p-[2vw] max-md:p-[4vw]` cell with the Snake SVG (section 20, `w-[10vw] max-md:w-[20vw]`); `<p class="font-display border-t-[3px] border-cream px-[1vw] py-[2.5vw] text-[3.5vw] leading-[3.5vw] max-md:py-[4vw] max-md:text-[6.5vw] max-md:leading-[6.5vw]">` "IT BITES BACK".

13. The Footer (`<footer>`):
- Container: `mx-auto flex h-[15.7vw] w-[97vw] max-w-[97vw] flex-col items-center justify-center gap-[1.2vw] rounded-[5vw] border-[3px] border-cream text-center max-md:h-auto max-md:w-[95vw] max-md:max-w-none max-md:gap-[3vw] max-md:py-[7vw]`
- Animation: none. No hover.
- Content: `<p class="font-ring text-[5vw] leading-none max-md:text-[8vw]">` "HOTTA LOTTA PEPPER SAUCE"; a `<div class="caps flex gap-[2.5vw] text-[2.5vw] leading-none max-md:flex-wrap max-md:justify-center max-md:gap-x-[3vw] max-md:gap-y-[2vw] max-md:px-[4vw] max-md:text-[3.2vw]">` with three `<a href="#">` links: "Privacy policy", "Terms & conditions", "By Northwind Studio".

14. Responsive Notes:
- Below `md` (768px): trio sections dissolve into a 95vw badge followed by a two-column card grid; frames switch the outline to the outer wrapper (`frame-m`) and grow to fit their copy; band inset grows to 8vw; strips become 10vw tall with 7vw words; food rows become 26vw tall with 24vw words; the bottle track is hidden and a static Bottle image sits inside the Hero and Bottom ring badges; the cursor is not shown on touch devices.
- `prefers-reduced-motion: reduce`: no scroll-linked transforms, the loader is skipped, the cursor is not shown.

15. The Bottle track (desktop only):
- Container: `<div aria-hidden="true" class="pointer-events-none absolute left-[42vw] top-0 z-20 w-[16vw] max-md:hidden">`; its height is measured in JS = `#landing` bottom edge relative to `<main>` (recomputed on resize and font load).
- Inside: `<div class="sticky top-[1vw] h-[60vw] w-[16vw]">` holding the Bottle image (`h-full w-full`).
- Animation: page progress `p = clamp(scrollY / (trackHeight − innerHeight), 0, 1)`; the sticky box gets `translateX` interpolated linearly through p = 0 / 0.15 / 0.35 / 0.55 / 0.75 / 0.92 / 1 → 0 / 34 / −30 / 26 / −34 / 0 / 0 vw, so the bottle swings over the content and lands centered in the last badge. In React use `useScroll({ target, offset: ["start start", "end end"] })` + `useTransform`.
- Smooth wheel (whole page, skipped with reduced motion): a non-passive `wheel` listener on `window` calls `preventDefault()` (except with `ctrlKey` or mostly-horizontal deltas), converts `deltaY` to pixels (`deltaMode` 1 → ×16, 2 → ×innerHeight), adds `deltaY × 0.55` to a target clamped to `[0, scrollHeight − innerHeight]`, and each frame moves `cur += (target − cur) × 0.09` with `window.scrollTo(0, cur)` until within 0.5px. When idle, `cur` and `target` resync to `scrollY` on the next wheel event. Keyboard, scrollbar and touch scrolling stay native. All scroll-linked motion (strips, rows, bottle) follows the eased scroll.

16. The Loader:
- Container: `<div class="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-background text-center">`
- Animation: shown on load; after 1.4s it fades to opacity 0 over 0.6s (`ease-out`) and is removed (`display: none` / unmounted). Skipped with reduced motion.
- Content: the Flame SVG (`loader-flame w-[10vw] max-md:w-[28vw]`); `<p class="font-display mt-[1vw] text-[3.5vw] leading-none max-md:mt-[3vw] max-md:text-[10vw]">` "900°F"; `<p class="caps mt-[0.6vw] text-[1.4vw] leading-[1.1] max-md:mt-[2vw] max-md:text-[4.5vw]">` with block spans "Small batch" and "Big fire".

17. The Cursor (pointer devices only, `matchMedia("(pointer: fine)")`):
- Container: `<div aria-hidden="true" class="pointer-events-none fixed left-0 top-0 z-[60] -ml-[3.8vw] -mt-[3.8vw] flex size-[7.6vw] flex-col justify-center gap-[0.3vw] overflow-hidden rounded-full border-[3px] border-cream bg-surface opacity-0 transition-opacity duration-200">`; it becomes `opacity-100` after the first `pointermove` and `opacity-0` on `pointerleave` of the document.
- Animation: follows the pointer; each frame `x += (pointerX − x) × 0.18` (same for y), written as `translate3d`. In React use `useMotionValue` + `useSpring({ stiffness: 400, damping: 40 })`. The system cursor stays visible.
- Content: five `<div class="cursor-row font-display whitespace-nowrap text-[1.5vw] leading-none">` each containing "SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦" (the CSS loop moves them, even rows reversed).

18. The Language switch:
- Container: `<div role="group" aria-label="Language" class="fixed bottom-[1.5vw] right-[1.5vw] z-50 flex rounded-[5vw] border-[3px] border-cream bg-surface p-[3px] max-md:bottom-[4vw] max-md:right-[4vw]">` with `<button type="button" data-lang="en" class="lang-btn">EN</button><button type="button" data-lang="zh" class="lang-btn">中文</button>`. No hover state.

19. Shared SVG components (all `aria-hidden="true"`; give each `<path id>` a unique suffix per instance, e.g. via `useId`):
- Ring Badge (`viewBox="0 0 470 540"`):
```html
<svg viewBox="0 0 470 540"><g fill="none" stroke="#feeee2" stroke-width="3"><ellipse cx="235" cy="270" rx="222" ry="266"/><ellipse cx="235" cy="270" rx="148" ry="190"/></g><path id="ring-top" d="M70 270 A165 208 0 0 1 400 270" fill="none"/><path id="ring-bottom" d="M29 270 A206 248 0 0 0 441 270" fill="none"/><text class="font-ring" font-size="60" fill="#feeee2"><textPath href="#ring-top" startOffset="50%" text-anchor="middle">HOTTA LOTTA</textPath></text><text class="font-display" font-size="34" fill="#feeee2"><textPath href="#ring-bottom" startOffset="50%" text-anchor="middle">BLAZING ISLAND PEPPER SAUCE</textPath></text>{SEALS}</svg>
```
  `{SEALS}`: six circles with filled cream icons — circles `fill="#151329" stroke="#feeee2" stroke-width="3"`, r = 40 at (44,44), (426,44), (44,496), (426,496) and r = 36 at (44,270), (426,270); inside each a lucide icon path drawn at 36 units (`<g transform="translate(cx−18 cy−18) scale(1.5)" fill="#feeee2">`): top-left `Sparkle`, top-right `Star`, both side circles `Flame`, bottom-left `Droplet`, bottom-right `Moon`.
- Sun Badge (`viewBox="0 0 470 540"`): the four corner seals from `{SEALS}` plus
```html
<circle cx="235" cy="270" r="222" fill="none" stroke="#feeee2" stroke-width="3"/><circle cx="235" cy="270" r="120" fill="#8b8ca6"/><path d="M370 306L414 318M334 369L366 401M271 405L283 449M199 405L187 449M136 369L104 401M100 306L56 318M100 234L56 222M136 171L104 139M199 135L187 91M271 135L283 91M334 171L366 139M370 234L414 222" stroke="#feeee2" stroke-width="6" stroke-linecap="round"/><path d="M300 140C292 160 280 168 262 172" fill="none" stroke="#feeee2" stroke-width="10" stroke-linecap="round"/><path d="M268 166C318 176 328 230 300 290C272 350 214 392 150 404C196 360 222 318 230 262C236 214 234 172 268 166Z" fill="#feeee2"/><path d="M262 196C276 230 268 280 236 322" fill="none" stroke="#141329" stroke-width="5" stroke-linecap="round"/>
```
- Frame Decorations (React fragment, no wrapper): `<div class="fd-band fd-top">`, `<div class="fd-band fd-bottom">`, `<div class="fd-band fd-left">`, `<div class="fd-band fd-right">`, each holding a scroll-linked track `inline-flex w-max items-center align-middle gap-[1.6vw] whitespace-nowrap will-change-transform max-md:gap-[3vw]` (vertical bands: `h-max` instead of `w-max`; the band is a plain block whose `line-height` equals its thickness, so the inline-flex track sits centered) with 8 repetitions of the label (`caps text-[2vw] leading-none max-md:text-[3vw]`) and a filled lucide `Sparkle` (`size-[1.6vw] shrink-0 fill-current stroke-none max-md:size-[3vw]`); then four `<svg viewBox="0 0 100 100" class="fd-corner fd-tl|fd-tr|fd-bl|fd-br">` seals: `<circle cx="50" cy="50" r="48" fill="#151329" stroke="#feeee2" stroke-width="3" vector-effect="non-scaling-stroke"/>` plus the seal glyph — six-point star `<polygon points="50.0,20.0 58.0,36.1 76.0,35.0 66.0,50.0 76.0,65.0 58.0,63.9 50.0,80.0 42.0,63.9 24.0,65.0 34.0,50.0 24.0,35.0 42.0,36.1" fill="#feeee2"/>` or the flame seal `<g transform="translate(26 26) scale(2)"><path d="{lucide Flame path}" fill="#feeee2"/></g>`.

20. Drawn SVGs (exact code):
- Flame (`viewBox="0 0 100 140"`): `<path d="M50 4C58 26 76 34 74 58C82 50 84 40 82 30C96 48 98 74 90 96C84 118 68 134 50 136C30 136 12 122 8 100C4 80 10 62 20 50C20 62 24 70 30 74C26 52 36 30 50 4Z" fill="#feeee2"/><path d="M50 70C56 84 66 90 64 106C62 122 56 130 50 130C42 130 36 122 36 110C36 98 44 92 46 84C48 92 52 94 54 96C54 86 52 78 50 70Z" fill="#8b8ca6"/>`
- Island (`viewBox="0 0 200 260"`): `<path d="M96 6C120 14 128 34 150 40C170 46 186 70 178 96C172 116 190 130 184 156C178 186 150 196 140 222C132 244 108 256 88 248C70 240 74 220 58 208C40 194 14 190 12 164C10 140 30 128 34 106C38 84 22 66 34 46C46 26 74 2 96 6Z" fill="#8b8ca6"/><circle cx="182" cy="214" r="9" fill="#8b8ca6"/><circle cx="168" cy="238" r="5" fill="#8b8ca6"/>`
- Chili (`viewBox="0 0 120 300"`): `<path d="M70 10C66 30 70 44 64 58" fill="none" stroke="#8b8ca6" stroke-width="8" stroke-linecap="round"/><path d="M60 56C86 56 96 76 92 110C88 160 76 220 40 290C34 270 30 230 32 180C34 120 30 70 60 56Z" fill="#8b8ca6"/>`
- Mortar (`viewBox="0 0 120 100"`): `<path d="M70 44L106 8" stroke="#feeee2" stroke-width="10" stroke-linecap="round"/><path d="M8 40H112C110 70 90 88 60 88C30 88 10 70 8 40Z" fill="#8b8ca6" stroke="#feeee2" stroke-width="3"/><path d="M42 88L36 98H84L78 88Z" fill="#feeee2"/>`
- Snake (`viewBox="0 0 120 220"`): `<path d="M84 26C40 20 30 60 60 70C96 82 96 120 60 128C24 136 24 176 60 184C84 190 92 204 80 214" fill="none" stroke="#feeee2" stroke-width="16" stroke-linecap="round"/><ellipse cx="94" cy="24" rx="17" ry="12" fill="#feeee2"/><circle cx="99" cy="20" r="3" fill="#141329"/><path d="M110 26L119 22M110 26L118 32" stroke="#8b8ca6" stroke-width="3" stroke-linecap="round"/>`
- Bottle: not an SVG. Use `<img src="./assets/bottle.webp" alt="" aria-hidden="true" draggable="false">` with the slot classes plus `select-none object-contain drop-shadow-[0_1.2vw_1.4vw_rgba(0,0,0,0.45)]`. The file is a 640×2400 transparent WebP (same 160:600 frame as the slot): a photoreal 3D render of a 5 fl oz woozy hot sauce bottle, front view with a 5° look-down and the bottle turned 12° left — clear glass full of deep red sauce (air gap in the neck), long vertical softbox highlights, a navy ribbed screw cap printed with a cream ring-and-drop emblem, and a wrap-around cream paper label reading "5 FL OZ / HOTTA / LOTTA (Titan One, navy) / PEPPER SAUCE (Anton, #c9542a) / three red dots / 148 ML". Replace with your own product cutout (transparent PNG/WebP, 160:600).

21. Language (EN / 中文):
- The switch from section 18 sets the page language; the active button gets `aria-pressed="true"`. Default is `en`. The choice is stored in `localStorage.lang` (wrap every read/write in `try/catch`) and `<html lang>` is set to `en` or `zh-CN`.
- In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every component calls `const t = useT()` and passes every visible string (including SVG `<text>` / `<textPath>` content) and every `aria-label` through `t()`. Module-level copy arrays become functions of `t`.
- "Hotta Lotta" / "HOTTA" / "LOTTA" and "Northwind Studio" stay in English. Each `<span class="block">` line of a two-line title is its own key.
- The Chinese dictionary must be exactly this:
```json
{
  "Hotta Lotta — Island Pepper Sauce": "Hotta Lotta — 海岛辣椒酱",
  "Shop now": "立即选购",
  "SHOP NOW": "立即选购",
  "SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦ SHOP NOW ✦": "立即选购 ✦ 立即选购 ✦ 立即选购 ✦ 立即选购 ✦",
  "Language": "语言",
  "Small batch": "小批熬制",
  "Big fire": "大火伺候",
  "THE HEAT OF HOTTA LOTTA": "HOTTA LOTTA 的火候",
  "Grandma started this sauce in a stone mortar and kept at it for forty years, feeding the whole street.": "外婆用一只石臼开始做这瓶酱，一做就是四十年，整条街都吃过她的辣。",
  "Island hot sauce": "海岛辣酱",
  "3,100 SHU": "辣度 3,100",
  "BLAZING ISLAND PEPPER SAUCE": "炽烈海岛辣椒酱",
  "Where is Caldera": "卡尔德拉在哪",
  "A TASTE": "一口尝尽",
  "OF CALDERA": "卡尔德拉",
  "A handful of volcanic islands most maps forget to print. Our peppers grow in black ash soil, dry in the sea wind and pick up a smoky sweetness you won't find anywhere else.": "一串连大多数地图都忘了印上的火山小岛。我们的辣椒长在黑色火山灰里，被海风吹干，带着别处找不到的烟熏甜味。",
  "Perfect on": "最配",
  "EGGS": "鸡蛋",
  "Made for": "专为",
  "WINGS": "鸡翅",
  "So good with": "绝配",
  "BRISKET": "牛胸肉",
  "PASSED DOWN BY HAND": "一代代手传",
  "One recipe, carried from kitchen to kitchen for three generations. Nothing added, nothing skipped, now in a bottle.": "一个方子，在三代人的灶台之间传了下来。不多放一样，也不少放一样，如今装进了瓶子。",
  "STONE GROUND": "石臼研磨",
  "No shortcuts. Every batch is still pounded by hand in a stone mortar, the way it was done before any of us were born.": "不走捷径。每一批都还是在石臼里手工捣出来，和我们出生之前的做法一模一样。",
  "Only for the": "只献给",
  "FEARLESS": "无畏的人",
  "Why it burns": "辣从何来",
  "SWEET MEETS": "当甜味",
  "FIRE": "遇上火",
  "Most hot sauces open with vinegar and end with pain. Ours starts sweet from sun-dried peppers, rolls into toasted cumin and allspice, then builds a heat that stays just long enough. The rest stays in the family.": "多数辣酱入口是醋，收尾是疼。我们的先甜：甜味来自晒干的辣椒，再滚进烘香的孜然和多香果，最后升起一股刚刚好、不肯马上散去的辣。其余的配方，留在家里。",
  "Never on": "别配",
  "CANDY": "糖果",
  "Keep it off": "远离",
  "POPCORN": "爆米花",
  "Don't try it with": "千万别配",
  "SORBET": "雪葩",
  "JUST GRAB A BOTTLE": "直接来一瓶",
  "No screen can pass you a spoonful. We checked. If you want to know how Hotta Lotta hits, there is one way left: order a bottle and find out.": "屏幕递不出一勺酱，我们试过了。想知道 Hotta Lotta 有多辣，只剩一个办法：下单一瓶，亲口试试。",
  "Fair warning": "先说清楚",
  "IT BITES BACK": "它会反咬一口",
  "HOTTA LOTTA PEPPER SAUCE": "HOTTA LOTTA 辣椒酱",
  "Privacy policy": "隐私政策",
  "Terms & conditions": "条款与条件",
  "By Northwind Studio": "Northwind Studio 出品"
}
```

22. Design Constraints (do not deviate):
- Use exactly these CSS colors and no others: `#141329`, `#151329`, `#feeee2`. `#8b8ca6` and `#c9542a` exist only as SVG fills. No accent color, no red text, no colored buttons.
- Every box is a 3px `#feeee2` outline with a 5vw radius (cards, badges, outer frame lines, footer) or square (inner frame line, card dividers). No filled cards, no box-shadows, no gradients, no blur, no glow.
- Do not add hover states; nothing changes on hover. The only motion is scroll-linked (strips, bands, rows, bottle, last badge scale), the cursor follow, the cursor text loop and the loader.
- No fade-in or slide-in reveals on scroll.
- Use only Anton, Archivo (400/700) and Titan One (plus ZCOOL QingKe HuangYou and Noto Sans SC for Chinese). Body copy is always uppercase.
- Do not use photos or external images other than `./assets/bottle.webp`; do not draw a person. Do not add a navigation bar, buttons other than the language switch, sections, badges or copy that are not listed above.
