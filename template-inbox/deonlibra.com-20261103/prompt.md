Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a candle-shop storefront with a full-bleed hero photo under a 60px condensed headline, two scrolling slogan bars, cream product cards with CSS candle renders, a 16-card review rail, striped award tiles and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set `Inter` as the root Tailwind `--font-sans` and `Anton` as `--font-display`:
`https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;700;800&family=Noto+Sans+SC:wght@400;700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Anton", "Noto Sans SC", sans-serif;
  --color-background: #fff8e7;
  --color-cream: #fff8e7;
  --color-ink: #000000;
  --color-accent: #c00121;
}
html, body { overflow-x: clip; }
html { background: #fff8e7; color: #000000; -webkit-font-smoothing: antialiased; }
@layer components { .font-display { text-transform: uppercase; letter-spacing: -0.04em; } }
html[lang="zh-CN"] [class*="tracking-"], html[lang="zh-CN"] .font-display { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { line-height: 1.3; font-weight: 900; }
html[lang="zh-CN"] .font-display.hero-title { line-height: 1.25; }
```
Font rules: every heading, nav link, slogan band, tab, product title, award caption and footer column heading is `font-display` (Anton 400, uppercase, letter-spacing −0.04em). In Chinese (`html[lang="zh-CN"]`) the display font falls back to Noto Sans SC 900 with letter-spacing 0 and line-height 1.3; Chinese body text is Noto Sans SC 400 / 700. Everything else is Inter: paragraphs 400, buttons 800, review titles and reviewer names 700, the red slogan marquee 800. No other weights and no other fonts. The only colors on the page are `#000000`, `#fff8e7` and `#c00121`, plus `#000000` at 8% / 60% opacity and `#fff8e7` at 33% / 80% opacity. Nothing has a box-shadow. The hero image, the slogan bars and the stripe band have no border-radius; every card and image container is `rounded-[20px]`; every button and the email field is a `rounded-[24px]` pill; review cards are `rounded-[8px]`.

2. Custom CSS Effects:

The "marquee" CSS (the three scrolling bars: each track is duplicated and slides left by its own width, linear, forever; the speed is set per bar with `--marquee-dur`):
```css
@keyframes scrolling-left { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { display: flex; overflow: hidden; white-space: nowrap; }
@layer components { .marquee > * { flex: 0 0 auto; display: flex; align-items: center; animation: scrolling-left var(--marquee-dur, 20s) linear infinite; } }
```

The "reveal" CSS (scroll reveal applied to the elements named in sections 10–20, never to the two red bands or the spacer; the IntersectionObserver uses `rootMargin: "-80px"` and adds `.in` once; the `motion/react` equivalent is `initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, ease: [0.3, 1, 0.3, 1] }}`):
```css
.reveal { opacity: 0; transform: translateY(25px); transition: opacity 0.5s cubic-bezier(0.3, 1, 0.3, 1), transform 0.5s cubic-bezier(0.3, 1, 0.3, 1); }
.reveal.in { opacity: 1; transform: none; }
.zoom { opacity: 0; transform: scale(1.3); transition: opacity 0.5s cubic-bezier(0.3, 1, 0.3, 1), transform 0.5s cubic-bezier(0.3, 1, 0.3, 1); }
.zoom.in { opacity: 1; transform: scale(1); }
@media (prefers-reduced-motion: reduce) { .marquee > * { animation: none; } .reveal, .zoom { opacity: 1; transform: none; transition: none; } }
```

The "stripes" CSS (award tiles and the pattern band; all drawn with gradients, no images):
```css
.stripes-h { background: repeating-linear-gradient(180deg, #fff8e7 0 26px, #000000 26px 52px); }
.stripes-d { background: repeating-linear-gradient(45deg, #fff8e7 0 22px, #000000 22px 44px); }
.stripes-v { position: relative; overflow: hidden; background: repeating-linear-gradient(90deg, #fff8e7 0 60px, #000000 60px 120px); }
.stripes-v .sweep { transform: translateX(80px); transition: transform 0.5s cubic-bezier(0.3, 1, 0.3, 1); }
.stripes-v.in .sweep { transform: none; }
```

The "jar" CSS (the CSS candle render used in the product cards and award tiles: a cream jar with a black label frame; the carton is a plain black square with a cream label):
```css
.jar { position: relative; width: 150px; height: 210px; background: #fff8e7; border: 2px solid #000000; border-radius: 20px; display: flex; align-items: center; justify-content: center; }
.jar::before { content: ""; position: absolute; left: 16px; right: 16px; top: -8px; height: 10px; background: #000000; border-radius: 6px 6px 0 0; }
.jar-label { width: 110px; padding: 10px 8px; background: #000000; color: #fff8e7; text-align: center; }
.carton { width: 190px; height: 190px; background: #000000; display: flex; align-items: center; justify-content: center; }
.carton-label { width: 150px; padding: 18px 10px; background: #fff8e7; color: #000000; text-align: center; }
.knob { position: absolute; top: -46px; left: 50%; width: 56px; height: 56px; margin-left: -28px; border-radius: 9999px; background: #c00121; }
```

The "lang-group" CSS (the EN / 中文 switch in the header):
```css
.lang-group { display: inline-flex; border: 1px solid #000000; border-radius: 9999px; overflow: hidden; }
.lang-group button { height: 32px; padding: 0 10px; white-space: nowrap; font: 800 12px/1 "Inter", "Noto Sans SC", sans-serif; color: #000000; background: transparent; cursor: pointer; transition: background-color 0.15s, color 0.15s; }
.lang-group button[aria-pressed="true"] { background: #000000; color: #fff8e7; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-ink font-sans`.
- Background layer: the page background is the flat color `#fff8e7`. No background image, video or gradient layer. The sections below paint their own full-width backgrounds (black, cream or red).
- The page has an EN / 中文 switch (see section 20). The default language is English.

4. Content Wrapper:
Directly inside `<main>` (no shared max-width wrapper; every section is full-bleed and sets its own `px-[50px] max-lg:px-[15px]` inset where it needs one), add the sections below in this exact order as direct children of `<main>`: Announcement bar, sticky Header, Hero, Red marquee, Collection tabs, Product grid, Black spacer, Red band, Choose-your-pause, Reviews, Featured-in band, Press marquee, Accolades, Story panel, Stripe band, Footer. Each of these is one direct child element of `<main>`.

5. The Announcement bar (`<div>`):
- Container: `marquee h-[56px] bg-ink text-cream max-lg:h-[40px]` with inline style `--marquee-dur: 20s`
- Animation: the marquee keyframes from section 2 (20s, linear, infinite). No enter animation, no scroll reveal, no hover.
- Layout: two identical track copies (`<div aria-hidden="true">` on the second), each a `flex items-center gap-[60px] pr-[60px]`.
- Content: each track repeats the text "REST ROOTED IN SCENT, SOUND & SLOWNESS." six times in `font-display text-[28px] max-lg:text-[22px] leading-none` spans.

6. The Header (`<div>` sticky wrapper containing a `<header>`):
- Container: outer `<div class="sticky top-0 z-40 h-[84px] bg-cream max-lg:h-[85px]">`; inner `<header class="relative grid h-full grid-cols-[1fr_auto_1fr] items-center px-[50px] max-lg:grid-cols-[auto_1fr_auto] max-lg:px-[15px]">`
- Animation: none (no enter animation, no scroll reveal). Nav links: `transition-colors duration-150 hover:text-accent`.
- Layout: three grid columns: logo / centered links / right icons.
- Content:
  - Column 1: an `<h1 class="font-display whitespace-nowrap text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[30px] max-lg:leading-[38px] max-lg:justify-self-center max-lg:col-start-2">` that contains an `<a href="#">` with this exact SVG mark (`inline-block size-7 align-[-4px] mr-2 max-lg:hidden`) followed by the wordmark text "NOON RITUAL" in `text-accent`:
    `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><circle cx="16" cy="16" r="14" stroke="#c00121" stroke-width="3"/><rect x="11" y="4" width="10" height="24" fill="#c00121"/></svg>`
    Below `lg` (1024px, tablets included), column 1 instead shows a button `-ml-2.5 flex size-11 items-center justify-center max-lg:col-start-1 max-lg:row-start-1 lg:hidden` with `aria-label="Menu"` (菜单 in Chinese), `aria-expanded` and `aria-controls="site-menu"`: `lucide Menu size={24}` when closed, `X size={24}` when open; the `<h1>` moves to the center column (`max-lg:col-start-2`).
  - Column 2 (`hidden lg:flex items-center gap-[30px]`): six `<a href="#">` links "Shop", "About", "The Studio", "Journal", "Account", "Search" in `group font-display text-[15px] leading-none text-ink transition-colors duration-150 hover:text-accent`; the "Shop" link is followed by `lucide ChevronDown size={14}` (`ml-1 inline transition-transform duration-150 group-hover:rotate-180`, so the chevron flips while the link is hovered).
  - Column 3 (`flex items-center justify-end gap-[18px] max-lg:gap-[10px]`): a `<button type="button" aria-label="Search" class="font-sans text-[16px] font-normal max-lg:hidden">` (hidden below `lg`, where the menu holds the search entry) with `lucide Search size={22}`, two `<a href="#">` icon links with `aria-label` "Account", "Cart" using `lucide User, ShoppingBag (size 22)`, then the EN / 中文 switch: `<div class="lang-group ml-2" role="group" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="zh">中文</button></div>`.
  - The menu: `<nav id="site-menu" aria-label="Menu">` after `</header>` inside the sticky wrapper, so it starts at the bar's bottom edge: `absolute inset-x-0 top-full max-h-[calc(100dvh-100%)] overflow-y-auto border-y border-ink bg-cream px-[15px] pb-6 lg:hidden`. The six links of column 2, each `block border-b border-ink/[0.08] py-4 font-display text-[32px] leading-none text-ink transition-colors duration-150 hover:text-accent`. The button, any link and Escape close it; Escape puts the focus back on the button. No animation.

7. The Hero (`<section>`):
- Container: `relative h-[650px] overflow-hidden bg-ink max-md:h-[340px]`
- Animation: the photo uses the `.zoom` class from section 2 and gets `.in` as soon as it is observed (opacity 0 + scale 1.3 → 1 over 0.5s on load). The text block has no enter animation and no scroll reveal. Button: `transition-colors duration-300`.
- Layout: a full-bleed image with the text block absolutely positioned at the bottom-left.
- Content:
  - Image: `<img class="zoom absolute inset-0 h-full w-full object-cover" alt="">` with `src` exactly `https://picsum.photos/id/1060/1440/650` (must be exactly this URL).
  - Text block: `absolute bottom-[50px] left-[50px] right-[50px] max-md:bottom-[24px] max-lg:left-[15px] max-lg:right-[15px]` containing:
    - `<h2 class="font-display hero-title text-[60px] leading-[72px] tracking-[-0.04em] text-cream max-lg:text-[48px] max-lg:leading-[57px]">` "SMALL RITUALS FOR THE DAYS THAT ASK TOO MUCH OF YOU."
    - a primary button `<a href="#" class="mt-6 inline-flex h-12 items-center rounded-[24px] bg-accent px-10 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">` "Start your ritual"

8. The Red marquee (`<div>`):
- Container: `marquee h-[82px] bg-accent text-cream max-lg:h-[102px]` with inline style `--marquee-dur: 20s`
- Animation: marquee keyframes (20s linear infinite). No reveal, no hover.
- Layout: two identical track copies (second `aria-hidden="true"`), each `flex items-center gap-[80px] pr-[80px]`.
- Content: each track repeats this pair three times: a wordmark `<span class="font-display text-[34px] leading-[0.85] text-ink w-[150px] whitespace-normal">` reading "NOON RITUAL" (it wraps to two lines), then `<span class="text-[32px] font-extrabold max-lg:text-[28px]">` "THIS IS NOT A WELLNESS BRAND."

9. The Collection tabs (`<div>`):
- Container: `flex h-[62px] items-center justify-between bg-ink px-[50px] text-cream max-lg:h-[72px] max-lg:overflow-x-auto max-lg:px-[15px]`
- Animation: none. Tabs: `transition-colors duration-150 hover:text-cream`.
- Layout: a `flex items-center gap-[32px]` list of three tabs on the left and one link on the right.
- Content: tabs "Rest by flame" (active: `text-cream`), "Rest by steam", "Rest by hand" (inactive: `text-cream/[0.33]`) as `<button type="button" class="font-display text-[24px] leading-none whitespace-nowrap">`; right link `<a href="#" class="font-display text-[15px] underline underline-offset-4 whitespace-nowrap max-lg:hidden">` "Shop all".

10. The Product grid (`<section>`):
- Container: `bg-ink px-[50px] pb-0 pt-[10px] max-lg:px-[15px] max-lg:pt-[48px]`
- Animation: each product card carries `.reveal` (section 2) with `style="transition-delay: {index × 80}ms"`; the section itself does not animate. Card link: `transition-colors duration-300`.
- Layout: `grid grid-cols-2 gap-[10px] max-lg:flex max-lg:gap-[32px] max-lg:overflow-x-auto` — on desktop two equal columns; below `lg` a horizontal rail of three equal cards (`max-lg:w-[80%] max-lg:shrink-0` each).
- Content: two product cards, then a third "View all" card that is `lg:hidden`:
  - Product card: `<article class="reveal flex h-[775px] flex-col justify-between rounded-[20px] bg-cream p-[25px] text-ink max-lg:h-[430px] max-lg:w-[80%] max-lg:shrink-0 max-lg:p-[15px]">`
    - render area `flex flex-1 items-center justify-center gap-[30px] max-md:gap-[12px] max-md:scale-[0.55]`: a carton `<div class="carton"><div class="carton-label"><span class="font-display block text-[34px] leading-[0.9]">{name}</span><span class="mt-3 block text-[11px] font-bold">NOON RITUAL</span><span class="block text-[9px]">PORTLAND</span></div></div>` and a jar `<div class="jar"><div class="jar-label"><span class="font-display block text-[22px] leading-[0.9]">{name}</span><span class="mt-2 block text-[8px] font-bold">NOON RITUAL</span></div></div>`
    - footer row `flex items-end justify-between`: left `<h3 class="font-display text-[17.92px] font-bold leading-[28px] tracking-[-0.04em]">{name}</h3>` and `<p class="mt-1 text-[16px]">{price}</p>`; right a `<a href="#" class="inline-flex h-12 items-center rounded-[24px] bg-accent px-6 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">` "Quick add"
    - Card 1: name "Slow Sunday", price "$42.00". Card 2: name "Loud Quiet", price "$42.00".
  - View-all card (`lg:hidden`): `<a href="#" class="flex h-[430px] w-[80%] shrink-0 items-center justify-center text-center font-display text-[32px] text-cream">` "See the full shelf".

11. The Black spacer (`<div>`):
- Container: `h-[100px] bg-ink max-lg:h-[132px]`
- Animation: none. Layout: empty. Content: none.

12. The Red band (`<div>`):
- Container: `bg-accent px-[50px] py-[30px] text-center text-cream max-lg:px-[15px]`
- Animation: none (no reveal).
- Layout: one centered line.
- Content: `<div class="font-display text-[60px] leading-[60px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[57px]">` "THIS IS DOWNTIME, TURNED ALL THE WAY UP." (a `<div>`, not a heading tag)

13. The Choose-your-pause section (`<section>`):
- Container: `bg-ink px-[50px] pb-[100px] pt-[60px] text-cream max-lg:px-[15px] max-lg:pb-[40px] max-lg:pt-[24px]`
- Animation: each of the three columns carries `.reveal` with `transition-delay` 0 / 80ms / 160ms. Accordion titles: `transition-colors duration-150 hover:text-accent`. Opening an item is a click toggle (only one open at a time, first open by default).
- Layout: `grid grid-cols-2 gap-[16px] lg:grid-cols-[1fr_440px_1fr] lg:gap-[60px] lg:items-start` — on desktop three columns (text / 440px image / accordion); below `lg` every child spans both columns (`reveal col-span-2 lg:col-span-1`).
- Content:
  - Column 1: `<h2 class="font-display text-[60px] leading-[72px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[57px]">` "CHOOSE YOUR PAUSE"; `<p class="mt-5 max-w-[340px] text-[19.2px] leading-[30px] max-lg:mt-4 max-lg:text-[16px] max-lg:leading-[24px]">` "There is more than one way to come down from a day. Pick the ritual that fits the room you are in, or the one you wish you were in."; primary button `<a href="#" class="mt-8 max-lg:mt-6 inline-flex h-12 items-center rounded-[24px] bg-accent px-10 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">` "Browse the rituals".
  - Column 2: `<div class="aspect-square w-full overflow-hidden rounded-[20px] bg-cream max-md:w-[280px]">` containing `<img class="h-full w-full object-cover" alt="">` with `src` exactly `https://picsum.photos/id/835/880/880` (must be exactly this URL).
  - Column 3: three accordion items in a `flex flex-col gap-[12px] max-md:gap-[8px]`. Each item is `<div class="rounded-[20px]">`; the open item adds `bg-cream text-ink`, closed items stay transparent with cream text. Item header: `<button type="button" aria-expanded class="flex w-full items-center justify-between px-6 py-5 text-left max-lg:py-4">` with left `flex items-center gap-3` = the lucide icon (`size={28}`, `strokeWidth={1.5}`) + `<h2 class="font-display text-[18px] leading-none tracking-[-0.04em]">{title}</h2>`, right `lucide Minus size={20}` when open / `lucide Plus size={20}` when closed. Open body: `<div class="border-t border-ink/[0.08] mx-6 py-4 max-lg:py-3"><p class="text-[16px] leading-[26px]">{body}</p></div>`.
    - Items: ("By flame", `Flame`, "Strike a match. Let the room change before you do."), ("By steam", `Coffee`, "A cup that takes ten minutes to drink, on purpose."), ("By hand", `Hand`, "Oils and balms for the parts of you that carry the day.")

14. The Reviews rail (`<section>`):
- Container: `relative bg-cream px-[50px] pb-[20px] pt-[20px] text-ink max-lg:px-[15px]`
- Animation: the card rail carries `.reveal`; the section itself does not animate. Cards: `transition-[transform,box-shadow] duration-200` (no hover change). Prev / next buttons shift the rail by one card width (`scrollBy({ left: ±291, behavior: "smooth" })`).
- Layout: a centered heading block, then a `reveal flex gap-[16px] overflow-x-auto` rail of 16 equal `w-[275px] shrink-0` cards (`scroll-snap-type: x mandatory`, no visible scrollbar), then a centered caption.
- Content:
  - Heading: `<div class="text-center text-[24px] font-bold uppercase">` "QUIET PRAISE" (not a heading tag).
  - Rating line: `<div class="mt-1 flex items-center justify-center gap-2 text-[19.2px]">` with three children: `<span class="flex items-center gap-1 max-lg:flex-1 max-lg:justify-end">4.9 <Star size={16} fill="#c00121" stroke="#c00121" /></span>`, `<span class="max-lg:hidden">|</span>`, `<span class="max-lg:flex-1">128 reviews</span>`.
  - Prev / next: `<button type="button" aria-label="Previous reviews" class="absolute left-[8px] top-1/2 -translate-y-1/2">` with `lucide ChevronLeft size={28}` and `<button type="button" aria-label="Next reviews" class="absolute right-[8px] top-1/2 -translate-y-1/2">` with `lucide ChevronRight size={28}`.
  - Rail (`mt-6`): 16 cards `<article class="flex w-[275px] shrink-0 snap-start flex-col items-center rounded-[8px] border border-ink/[0.08] bg-ink px-4 py-6 text-center text-cream transition-[transform,box-shadow] duration-200">`: a row of five `lucide Star size={20} fill="#c00121" stroke="#c00121"`; `<div class="mt-5 text-[18px] font-bold">{title}</div>`; `<p class="mt-3 text-[16px] leading-[24px]">{body}</p>`; `<div class="mt-4 text-[16px] font-bold">{name}</div>`; `<div class="mt-1 text-[13px]">Review for {product}</div>`.
    - The 16 cards, in order (title / body / name / product):
      1. "Finally slept through" / "Lit it at nine, asleep by ten. That has not happened in months." / "Mara K" / "Slow Sunday"
      2. "Smells like a day off" / "The whole apartment turns into a Sunday afternoon." / "Jonah P" / "Slow Sunday"
      3. "Worth it" / "Worth every cent." / "Tess R" / "Loud Quiet"
      4. "My new evening rule" / "No screens once the wick is lit. Best rule I have made." / "Priya S" / "Slow Sunday"
      5. "Calmer mornings" / "I start the day with the steam ritual and it sets the tone." / "Dev M" / "Loud Quiet"
      6. "Gift that landed" / "Bought one for my sister and she ordered two more that week." / "Lena O" / "Slow Sunday"
      7. "Quiet, not boring" / "The scent is subtle but it fills the room." / "Marcus B" / "Loud Quiet"
      8. "Big jar, slow burn" / "Six weeks in and the wick is still going." / "Hana T" / "Slow Sunday"
      9. "Good for the dark months" / "Winter evenings feel less heavy with this on the table." / "Finn D" / "Loud Quiet"
      10. "Steam ritual convert" / "I was a coffee person. Now I take the ten minutes." / "Rosa L" / "Loud Quiet"
      11. "Packaging is art" / "The carton sits on my shelf after the candle is gone." / "Theo W" / "Slow Sunday"
      12. "Hands feel human again" / "The balm is the only thing that survives my dish habit." / "Ivy C" / "Loud Quiet"
      13. "Ritual stuck" / "Three months of the same evening routine and counting." / "Noah G" / "Slow Sunday"
      14. "Smells like a record store" / "Warm, a little smoky, and oddly comforting." / "Sam Q" / "Loud Quiet"
      15. "Shared it with my roommate" / "We now fight over who gets to light it." / "Ada N" / "Slow Sunday"
      16. "Would buy again" / "Already have, twice." / "Leo V" / "Loud Quiet"
  - Caption: `<div class="mt-5 text-center text-[13px]">` "Collected in-store and online".

15. The Featured-in band (`<div>`):
- Container: `bg-accent px-[50px] py-[30px] text-center text-cream max-lg:px-[15px]`
- Animation: none (no reveal).
- Layout: one centered line.
- Content: `<div class="font-display text-[60px] leading-[72px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[34px]">` "FEATURED IN" (a `<div>`, not a heading tag)

16. The Press marquee (`<div>`):
- Container: `reveal marquee h-[140px] bg-cream text-ink max-lg:h-[110px]` with inline style `--marquee-dur: 30s`
- Animation: marquee keyframes (30s linear infinite) plus scroll reveal. No hover.
- Layout: three identical track copies (second and third `aria-hidden="true"`, third also `max-md:hidden`), each `flex items-center gap-[120px] pr-[120px] max-lg:gap-[60px] max-lg:pr-[60px]`.
- Content: each track lists eight fictional publication wordmarks as `<span>`s, in this order and style: "The Hush" (`font-display text-[30px]`), "VELLUM" (`text-[22px] font-extrabold tracking-[0.3em]`), "Night Shift" (`font-display text-[30px] italic`), "PARLOR" (`text-[26px] font-bold tracking-[0.12em]`), "Dusk & Dawn" (`text-[26px] font-extrabold`), "STILL LIFE" (`font-display text-[28px] tracking-[0.08em]`), "Candlewick Quarterly" (`text-[20px] font-bold uppercase`), "Small Hours" (`font-display text-[30px]`).

17. The Accolades section (`<section>`):
- Container: `bg-ink px-[50px] pb-[60px] pt-[20px] text-center text-cream max-lg:px-[15px] max-lg:pb-[30px]`
- Animation: each tile `<figure>` carries `.reveal` with `transition-delay` {index × 80}ms. No hover.
- Layout: `<h2>` then `mx-auto grid max-w-[1340px] grid-cols-4 gap-[20px] max-md:grid-cols-[repeat(4,42%)] max-md:gap-[8px] max-md:overflow-x-auto`.
- Content:
  - `<h2 class="font-display text-[60px] leading-[72px] tracking-[-0.04em] max-lg:text-[48px] max-lg:leading-[57px]">` "ACCOLADES"
  - Four tiles (`mt-[40px]` on the grid). Tile: `<figure class="reveal m-0 rounded-[20px]">` containing `<div class="relative flex aspect-[0.8] w-full items-center justify-center overflow-hidden rounded-[20px]">` with the stripe class, holding one jar `<div class="jar scale-[0.9] max-md:scale-[0.55]"><div class="knob"></div><div class="jar-label"><span class="font-display block text-[22px] leading-[0.9]">{jar name}</span><span class="mt-2 block text-[8px] font-bold">NOON RITUAL</span></div></div>`; then `<figcaption><h3 class="font-display mt-[24px] text-[28px] leading-[34px] tracking-[-0.04em] max-md:text-[22.4px] max-md:leading-[28px]">{caption}</h3></figcaption>`.
    - Tiles: (`stripes-h`, "Slow Sunday", "3 Packaging Design Awards"), (`stripes-h`, "Low Tide", "Best Of The Shelf 2025"), (`stripes-h`, "Late Light", "Editors' Pick For Scent"), (`stripes-d`, "Loud Quiet", "2 Indie Maker Awards").

18. The Story panel (`<section>`):
- Container: `bg-ink px-[50px] py-[100px] text-cream max-lg:px-[15px] max-lg:py-[60px]`
- Animation: the inner panel wrapper carries `.reveal`; the photo also uses the `.zoom` class (opacity 0 + scale 1.3 → 1, 0.5s cubic-bezier(0.3, 1, 0.3, 1)) when the section comes into view. Button: `transition-colors duration-300`.
- Layout: `<div class="reveal grid overflow-hidden rounded-[20px] lg:grid-cols-2">`: left red panel, right photo.
- Content:
  - Left: `<div class="flex flex-col justify-center bg-accent px-[80px] py-[100px] max-lg:px-[24px] max-lg:py-[48px]">` with `<p class="text-[16px] uppercase">` "OUR WHY"; `<h2 class="font-display mt-6 text-[48px] leading-[58px] tracking-[-0.04em] max-lg:text-[38.4px] max-lg:leading-[46px]">` "WHY NOON?"; `<p class="mt-6 max-w-[500px] text-[16px] uppercase leading-[22px]">` "NOON RITUAL BEGAN WITH A BURNOUT—AND A QUESTION ABOUT WHAT THE RUSH IS REALLY COSTING US."; secondary button `<a href="#" class="mt-8 inline-flex h-12 w-fit items-center rounded-[24px] bg-ink px-10 text-[16px] font-extrabold capitalize text-cream transition-colors duration-300">` "Read our story".
  - Right: `<div class="aspect-[1.22] overflow-hidden max-md:aspect-[0.87]">` containing `<img class="zoom h-full w-full object-cover" alt="">` with `src` exactly `https://picsum.photos/id/823/1340/1100` (must be exactly this URL).

19. The Stripe band (`<div>`):
- Container: `reveal stripes-v h-[323px] max-md:h-[88px]`
- Animation: scroll reveal; while revealing, the bottom-right ellipse (`.sweep`) slides in from 80px right (0.5s cubic-bezier(0.3, 1, 0.3, 1)).
- Layout: vertical 60px cream / black bars with two black ellipses cutting into them.
- Content: `<div aria-hidden="true" class="absolute -left-[120px] -top-[420px] h-[560px] w-[520px] rounded-full bg-ink"></div>` and `<div aria-hidden="true" class="sweep absolute -right-[160px] top-[60px] h-[700px] w-[850px] rounded-full bg-ink"></div>`. No text.

20. The Footer (`<footer>`):
- Container: `bg-ink px-[50px] pb-[70px] pt-[78px] text-cream max-lg:px-[15px] max-lg:pb-[32px] max-lg:pt-[32px]`
- Animation: the column wrapper and the bottom block each carry `.reveal`. Links: `transition-colors duration-150 hover:text-accent`.
- Layout: `<div class="reveal mx-auto grid max-w-[1340px] grid-cols-3 gap-[32px] lg:flex lg:items-start lg:gap-0">` — on desktop a flex row with three unequal columns (`lg:w-[465px]`, `lg:ml-[97px] lg:w-[343px]`, `lg:ml-auto lg:w-[260px]`); below `lg` each column spans all three grid columns (`col-span-3`). Below the columns a `mt-[90px] max-lg:mt-[48px]` bottom block.
- Content:
  - Column 1 (`col-span-3 lg:w-[465px]`): `<h3 class="font-display text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[32px]">` "JOIN THE SLOW LIST:"; `<p class="mt-4 text-[16px] uppercase leading-[26px]"><strong class="font-extrabold">TAKE 10% OFF</strong> YOUR FIRST ORDER WHEN YOU SIGN UP FOR SLOW MAIL.</p>`; `<form class="mt-5 flex h-12 items-center rounded-[24px] bg-accent pl-4 pr-2">` with `<input type="email" placeholder="Email" class="h-full flex-1 bg-transparent text-[16px] text-cream placeholder:text-cream/80 outline-none">` and `<button type="button" aria-label="Subscribe" class="flex size-8 items-center justify-center">` holding `lucide ChevronRight size={20}`; `<p class="mt-4 text-[13px]">By signing up you agree to our <a href="#" class="underline">Terms</a> & <a href="#" class="underline">Privacy Policy.</a></p>`.
  - Column 2 (`col-span-3 lg:ml-[97px] lg:w-[343px]`): `<h3 class="font-display text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[32px]">` "ABOUT"; `<p class="mt-4 text-[16px] font-bold uppercase leading-[26px]">` "REST ROOTED IN SCENT, SOUND & SLOWNESS."; `<a href="#" class="mt-4 inline-block border-b-2 border-cream text-[16px] font-bold uppercase">` "Learn more".
  - Column 3 (`col-span-3 lg:ml-auto lg:w-[260px]`): `<h3 class="font-display text-[40px] leading-[48px] tracking-[-0.04em] max-lg:text-[32px]">` "QUICK LINKS"; `<ul class="mt-4 flex flex-col gap-3 text-[16px] uppercase">` with items "About", "FAQ", "Contact", "Shipping", "Terms of Service", "Privacy Policy" as `<li><a href="#" class="transition-colors duration-150 hover:text-accent">`.
  - Bottom block (`reveal mx-auto mt-[90px] max-w-[1340px] max-lg:mt-[48px]`): `<ul class="inline-flex items-center gap-[20px]">` of five icon links `<li><a href="#" aria-label="…">` with `lucide Facebook, Twitter, Instagram, Youtube, Music2 (size 20)` and aria-labels "Facebook", "Twitter", "Instagram", "YouTube", "TikTok"; then `<p class="mt-[30px] text-[16px] uppercase">` "© 2026 Noon Ritual."

21. Language (EN / 中文):
- The switch from section 6 is `<div class="lang-group" role="group" aria-label="Language">` with two `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`; the active one has `aria-pressed="true"` (black fill, cream text). It stays visible below `lg`.
- Default language is `en`. The choice is stored in `localStorage.lang` (wrap reads and writes in try/catch). Switching sets `<html lang>` to `en` or `zh-CN`.
- In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `placeholder` and `aria-label` goes through `t()`. Module-level copy arrays become functions of `t`.
- Brand and product names ("Noon Ritual", "NOON RITUAL", "Slow Sunday", "Loud Quiet", "Low Tide", "Late Light"), reviewer names, the eight publication wordmarks and the platform names stay in English. The `ZH` dictionary must be exactly this:
```json
{
  "Noon Ritual · Red & Cream Candle Shop": "Noon Ritual · 红米白香氛蜡烛商店",
  "REST ROOTED IN SCENT, SOUND & SLOWNESS.": "以香气、声音与慢节奏为根的休息。",
  "Shop": "商店",
  "About": "关于",
  "The Studio": "工作室",
  "Journal": "日志",
  "Account": "账户",
  "Search": "搜索",
  "Cart": "购物袋",
  "Menu": "菜单",
  "Language": "语言",
  "SMALL RITUALS FOR THE DAYS THAT ASK TOO MUCH OF YOU.": "给那些要求太多的日子，一点小小的仪式。",
  "Start your ritual": "开始你的仪式",
  "THIS IS NOT A WELLNESS BRAND.": "这不是一个养生品牌。",
  "Rest by flame": "以火休息",
  "Rest by steam": "以蒸汽休息",
  "Rest by hand": "以双手休息",
  "Shop all": "查看全部",
  "PORTLAND": "波特兰",
  "$42.00": "¥298.00",
  "Quick add": "快速加入",
  "See the full shelf": "查看整个货架",
  "THIS IS DOWNTIME, TURNED ALL THE WAY UP.": "这是把音量开到最大的休息时间。",
  "CHOOSE YOUR PAUSE": "选择你的暂停",
  "There is more than one way to come down from a day. Pick the ritual that fits the room you are in, or the one you wish you were in.": "从一天里缓过来，不止一种方式。挑一个适合你此刻所在房间的仪式，或者你想去的那个房间。",
  "Browse the rituals": "浏览全部仪式",
  "By flame": "以火",
  "By steam": "以蒸汽",
  "By hand": "以双手",
  "Strike a match. Let the room change before you do.": "划一根火柴，让房间先于你改变。",
  "A cup that takes ten minutes to drink, on purpose.": "一杯故意要喝上十分钟的茶。",
  "Oils and balms for the parts of you that carry the day.": "给替你扛了一整天的身体，一点油与膏。",
  "QUIET PRAISE": "安静的好评",
  "128 reviews": "128 条评价",
  "Previous reviews": "上一组评价",
  "Next reviews": "下一组评价",
  "Finally slept through": "终于一觉到天亮",
  "Lit it at nine, asleep by ten. That has not happened in months.": "九点点上，十点睡着。这几个月都没有过。",
  "Smells like a day off": "闻起来像休息日",
  "The whole apartment turns into a Sunday afternoon.": "整个公寓都变成了周日的下午。",
  "Worth it": "值得",
  "Worth every cent.": "每一分钱都值。",
  "My new evening rule": "我的新晚间规矩",
  "No screens once the wick is lit. Best rule I have made.": "点上烛芯就不看屏幕。这是我定过最好的规矩。",
  "Calmer mornings": "更平静的早晨",
  "I start the day with the steam ritual and it sets the tone.": "用蒸汽仪式开始一天，整天的基调就定了。",
  "Gift that landed": "送对了的礼物",
  "Bought one for my sister and she ordered two more that week.": "给姐姐买了一个，她当周就又订了两个。",
  "Quiet, not boring": "安静，但不无聊",
  "The scent is subtle but it fills the room.": "香气很淡，却能填满整个房间。",
  "Big jar, slow burn": "大罐子，慢慢烧",
  "Six weeks in and the wick is still going.": "六周过去了，烛芯还在燃。",
  "Good for the dark months": "适合天黑得早的月份",
  "Winter evenings feel less heavy with this on the table.": "桌上有它，冬天的夜晚没那么沉。",
  "Steam ritual convert": "被蒸汽仪式收服",
  "I was a coffee person. Now I take the ten minutes.": "我本来只喝咖啡，现在愿意花这十分钟。",
  "Packaging is art": "包装就是艺术",
  "The carton sits on my shelf after the candle is gone.": "蜡烛烧完了，纸盒还留在我的架子上。",
  "Hands feel human again": "双手又有了人味",
  "The balm is the only thing that survives my dish habit.": "这款膏是唯一能扛过我洗碗习惯的东西。",
  "Ritual stuck": "仪式留下来了",
  "Three months of the same evening routine and counting.": "同样的晚间流程坚持了三个月，还在继续。",
  "Smells like a record store": "闻起来像唱片店",
  "Warm, a little smoky, and oddly comforting.": "温暖，带点烟熏，莫名让人安心。",
  "Shared it with my roommate": "和室友一起用",
  "We now fight over who gets to light it.": "我们现在会抢着点它。",
  "Would buy again": "会回购",
  "Already have, twice.": "已经回购两次了。",
  "Review for Slow Sunday": "评价对象：Slow Sunday",
  "Review for Loud Quiet": "评价对象：Loud Quiet",
  "Collected in-store and online": "来自门店与线上的评价",
  "FEATURED IN": "媒体报道",
  "ACCOLADES": "获奖记录",
  "3 Packaging Design Awards": "3 项包装设计奖",
  "Best Of The Shelf 2025": "2025 年度货架之选",
  "Editors' Pick For Scent": "编辑香气之选",
  "2 Indie Maker Awards": "2 项独立品牌奖",
  "OUR WHY": "我们的初衷",
  "WHY NOON?": "为什么是 NOON？",
  "NOON RITUAL BEGAN WITH A BURNOUT—AND A QUESTION ABOUT WHAT THE RUSH IS REALLY COSTING US.": "NOON RITUAL 始于一次倦怠——和一个问题：匆忙到底让我们付出了什么。",
  "Read our story": "读我们的故事",
  "JOIN THE SLOW LIST:": "加入慢邮件列表：",
  "TAKE 10% OFF": "订阅慢邮件，",
  "YOUR FIRST ORDER WHEN YOU SIGN UP FOR SLOW MAIL.": "首单立减 10%。",
  "Email": "邮箱",
  "Subscribe": "订阅",
  "By signing up you agree to our": "注册即表示你同意我们的",
  "Terms": "条款",
  "&": "与",
  "Privacy Policy.": "隐私政策。",
  "ABOUT": "关于",
  "Learn more": "了解更多",
  "QUICK LINKS": "快速链接",
  "FAQ": "常见问题",
  "Contact": "联系我们",
  "Shipping": "配送",
  "Terms of Service": "服务条款",
  "Privacy Policy": "隐私政策",
  "© 2026 Noon Ritual.": "© 2026 Noon Ritual 版权所有。"
}
```

22. Responsive Notes:
- Below `lg` (1024px, tablets included): the header shows the Menu button, centered 30px wordmark and two icons (the search button is hidden); the EN / 中文 switch stays in the right column; side insets are 15px; the product grid becomes a horizontal rail of three 80%-wide cards; the choose-your-pause grid stacks; the review rating line becomes two equal halves; the story panel stacks; the footer stacks. All 60px headings become 48px, the story heading 38.4px, footer headings 32px.
- Below `md` (768px): the hero is 340px tall; the press marquee uses two tracks; the award grid scrolls horizontally with 42%-wide columns and 22.4px captions; the stripe band is 88px tall; the jars and cartons scale to 0.55.
- Respect `prefers-reduced-motion`: marquees stop and reveals are shown immediately.

23. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#000000`, `#fff8e7`, `#c00121`, `#000000` at 8% and 60%, `#fff8e7` at 33% and 80%. Do not introduce greys, gradients between colors, or a second accent.
- Do not add box-shadows anywhere; depth comes only from the black / cream / red background changes.
- Do not add gradient text, outlined text, glows, blurs, noise or background patterns beyond the three stripe gradients specified above.
- Do not add enter animations on the header or hero; the only motion is the three marquees, the 0.5s scroll reveals, the story-image zoom and the 150–300ms color transitions.
- Use only Anton 400 for display text and Inter 400 / 700 / 800 for everything else.
- Do not add sections, badges, popups, icons or copy that are not listed above.
