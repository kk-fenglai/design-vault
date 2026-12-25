Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a food-brand storefront with flat sky-blue, peach and lime color blocks, a full-bleed hero photo under a 180px chunky headline, logo marquees, bordered recipe cards, a testimonial slider and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and this exact extra stylesheet (the Chinese script face), and set `Work Sans` as the root Tailwind `--font-sans`, `Bowlby One` as `--font-display`, `Lobster` as `--font-script` and `JetBrains Mono` as `--font-mono`:
`https://fonts.googleapis.com/css2?family=Bowlby+One&family=Lobster&family=Work+Sans:wght@400;600&family=JetBrains+Mono:wght@400;700&family=Noto+Sans+SC:wght@400;700;900&display=swap`
`https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Work Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Bowlby One", "Noto Sans SC", sans-serif;
  --font-script: "Lobster", "LXGW WenKai", cursive;
  --font-mono: "JetBrains Mono", "Noto Sans SC", monospace;
  --color-background: #9cc2ff;
  --color-sky: #9cc2ff;
  --color-peach: #ffe9de;
  --color-lime: #acff93;
  --color-ink: #000000;
  --color-coral: #ff8080;
  --color-butter: #fdd85e;
  --color-tangerine: #ffb040;
}
html, body { overflow-x: clip; }
html { background: #9cc2ff; color: #000000; -webkit-font-smoothing: antialiased; }
.font-display { text-transform: uppercase; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-weight: 900; letter-spacing: 0; line-height: 1.3; }
html[lang="zh-CN"] .font-script { font-family: "LXGW WenKai", sans-serif; font-weight: 700; line-height: 1.3; }
```
The 180px display headlines are set as `text-[12.5vw]` (180px at a 1440px viewport, scaling with the window; 60px below `md`), line-height 0.75 for the h1 and 0.8 for the two h2. Font rules: every all-caps headline (h1, the two 180px h2, product names, footer link columns, footer h3, sticker numbers) is `font-display` (Bowlby One 400, uppercase). Every curly subhead (the 130px and 72px h2, feature titles, recipe titles, the Instagram handle) is `font-script` (Lobster 400). Sticker labels, reviewer names and the footer bottom links are `font-mono` (JetBrains Mono 400, uppercase). Everything else is Work Sans 400; the nav wordmark is Lobster. In Chinese (`html[lang="zh-CN"]`) the display face falls back to Noto Sans SC 900 and the script face to LXGW WenKai 700, both with letter-spacing 0 and line-height 1.3. No other weights, no other fonts. The only colors on the page are `#9cc2ff`, `#ffe9de`, `#acff93`, `#000000`, `#ff8080`, `#fdd85e` and `#ffb040`. Nothing has a box-shadow, nothing has a gradient, nothing is blurred. Photos have no border-radius except the testimonial photo (`rounded-[30px]`); the black button is `rounded-[10px]`; recipe cards are `rounded-t-[24px]`; stickers are `rounded-[49px]`; the carousel arrows are `rounded-full`. Every border on the page is `#000000`: 3px on cards, stickers, testimonial photos and arrows, 2px on the black button and the language switch; the footer input has a 3px `#ffe9de` border.

2. Custom CSS Effects:

The "marquee" CSS (the two logo bars: two identical tracks sit side by side in a flex row, each slides left by its own width, linear, forever):
```css
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { display: flex; overflow: hidden; white-space: nowrap; }
.marquee > ul { flex: 0 0 auto; display: flex; align-items: center; margin: 0; padding: 0; list-style: none; animation: marquee 50s linear infinite; }
```

The "fade" and "pop" CSS (scroll reveal; an IntersectionObserver with `rootMargin: "-80px"` adds `.in` once; `motion/react` equivalents: fade = `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: 0.075, ease: [0.4, 0, 0.2, 1] }}`, pop = `initial={{ opacity: 0, scale: 0.1, y: 40 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, ease: "easeInOut" }}`):
```css
.fade { opacity: 0; transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.075s; }
.fade.in { opacity: 1; }
.pop { opacity: 0; transform: scale(0.1) translateY(40px); transition: opacity 0.5s ease, transform 0.5s ease; }
.pop.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .marquee > ul { animation: none; } .fade, .pop { opacity: 1; transform: none; transition: none; } }
```

The "lang-group" CSS (the EN / 中文 switch, shaped like the site's black button):
```css
.lang-group { display: inline-flex; border: 2px solid #000000; border-radius: 10px; overflow: hidden; }
.lang-group button { height: 36px; padding: 0 10px; white-space: nowrap; font: 400 16px/1 "Work Sans", "Noto Sans SC", sans-serif; color: #000000; background: transparent; cursor: pointer; transition: background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), color 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-group button[aria-pressed="true"] { background: #000000; color: #9cc2ff; }
```

The "line-art" CSS (all illustrations are inline SVG with round black strokes and no fill):
```css
.line-art { fill: none; stroke: #000000; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
.line-art-peach { fill: none; stroke: #ffe9de; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-ink font-sans`.
- Background layer: the solid `#9cc2ff` page background; each section paints its own flat color. No external background images or videos.

4. Content Wrapper:
`<main>` directly holds, in this exact order: Nav (fixed), Hero, Story, Products, Tagline, Retailers, PileItOn, Recipes, Testimonials, Press, Instagram, Footer. Sections are full-bleed; inside a section the content sits in a `mx-auto w-full max-w-[1376px]` wrapper where noted. There is no gap and no divider between sections.

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-40 h-[75px] bg-transparent text-ink max-md:h-[50px]`
- Animation: none (no enter animation; nav links have no hover effect).
- Layout: inner `grid h-full grid-cols-[1fr_auto_1fr] items-center px-8 max-md:px-4`
- Content:
  - Left column (`flex items-center gap-10 text-[20px] max-lg:hidden xl:gap-20`): links "Products", "Our Story" (`text-ink`).
  - Below `lg` the left column instead shows one `<button type="button" aria-label="Site links" class="grid size-10 place-items-center text-ink lg:hidden">` with the lucide `Menu` icon (size 28, strokeWidth 2.5); it toggles a `fixed inset-0 z-50 bg-sky` panel listing the four links as `font-display text-[40px] leading-[48px] uppercase` and an `X` icon (size 32) close button at top right.
  - Center column: logo link `<a href="#" class="flex items-center gap-2 text-ink">` holding this exact SVG (`size-11`): `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="20" width="36" height="16" rx="8"/><path d="M14 20v-3M24 20v-3M34 20v-3"/><path d="M24 6c-3 3-5 5-5 8a5 5 0 0 0 10 0c0-3-2-5-5-8z"/></svg>` followed by the wordmark "Grillfolk" (`font-script text-[44px] leading-none max-md:text-[32px]`).
  - Right column (`flex items-center justify-end gap-10 text-[20px] max-lg:gap-0 xl:gap-20`): links "Recipes", "Find Us" (`text-ink max-lg:hidden`), then the language switch `<div class="lang-group xl:ml-20" role="group" aria-label="Language"><button type="button" data-lang="en">EN</button><button type="button" data-lang="zh">中文</button></div>`.

6. The Hero (`<section>`):
- Container: `relative h-screen w-full overflow-hidden bg-sky`
- Animation: the photo gets `fade` and `.in` is added on load (`motion/react`: `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.075 }}`); no other enter animation; no scroll reveal; no hover.
- Layout: photo absolutely filling the section, headline absolutely at the bottom left, doodle at the bottom right.
- Content:
  - Photo: `<img>` with `absolute inset-0 h-full w-full object-cover` and `alt="Chopping board with red onion, herbs and peppercorns"`; `src` must be exactly this URL: `https://picsum.photos/id/292/1440/894`.
  - Headline `<h1>`: "BRING YOUR" then a `<br>` then "APPETITE." (`absolute bottom-[30px] left-8 z-10 font-display text-[12.5vw] leading-[0.75] tracking-[-0.48px] text-ink max-md:inset-x-4 max-md:bottom-[120px] max-md:text-center max-md:text-[60px] max-md:leading-[45px]`).
  - Doodle (`absolute bottom-4 right-8 z-10 w-[200px] max-md:hidden`): `<svg viewBox="0 0 200 120" class="line-art" style="stroke-width:5"><path d="M20 70c20-40 80-50 120-30s40 60 0 70-100-10-80-40 90-40 120-20"/></svg>`.
  - Below `md` only: a lucide `ArrowDown` icon (size 48, strokeWidth 2) centered at `absolute bottom-10 inset-x-0 mx-auto md:hidden`.

7. The Story (`<section>`):
- Container: `relative bg-sky pb-[112px] pt-[112px] max-md:pb-[80px] max-md:pt-[160px]`
- Animation: the illustration has `fade` (scroll reveal); headline and paragraph have no animation; no hover.
- Layout: inner `relative mx-auto w-full max-w-[1376px] px-8 max-md:px-4`; the illustration is `absolute right-8 top-0 w-[400px] md:max-lg:w-[240px] lg:max-xl:w-[280px] max-md:relative max-md:right-auto max-md:mx-auto max-md:w-[220px]`; the paragraph is `mt-[120px] ml-[27%] max-w-[960px] max-md:ml-0 max-md:mt-10`.
- Content:
  - `<h2>`: "BOTH IS" then `<br>` then "BETTER." (`font-display text-[12.5vw] leading-[0.8] tracking-[-0.48px] max-md:text-[60px] max-md:leading-[48px]`).
  - Illustration, this exact SVG: `<svg viewBox="0 0 420 480" class="line-art"><rect x="150" y="40" width="240" height="70" rx="35" transform="rotate(18 270 75)"/><path d="M200 60l6 8M240 70l6 8M280 80l6 8M320 92l6 8"/><path d="M210 150v250"/><path d="M190 110v40M210 110v40M230 110v40"/><path d="M190 150h40"/><path d="M150 300c-30 0-50 20-50 50s20 60 60 60h60c30 0 50-20 50-50v-30c0-20-15-30-35-30h-85z"/><path d="M160 330h60M160 360h60M160 390h50"/><path d="M270 330c20 0 30 10 30 30"/></svg>`
  - `<p>` (`text-[40px] leading-[44px] tracking-[-0.48px] max-md:text-[24px] max-md:leading-[26px]`): "We think a sausage can hold a whole garden. So we grind real meat with roasted vegetables and a heavy hand of spice, then let the two show off together. We started as one tiny market stall, and now we're in freezers across the country. Welcome in!"

8. The Products carousel (`<section>`):
- Container: `relative bg-sky pb-[40px] overflow-hidden`
- Animation: every product photo has `fade` (scroll reveal); arrow buttons `transition-colors duration-300 hover:bg-ink hover:text-sky`; no other hover.
- Layout: `<h2>` centered, then a `relative mx-auto w-full max-w-[1376px] overflow-hidden px-8 max-md:px-4` viewport holding a `flex w-full gap-6 transition-transform duration-500` track; each of the 5 items is `w-[calc((100%-48px)/3)] shrink-0 max-md:w-[calc(100%-24px)]`; the track translates by `-(index × (itemWidth + 24px))` when the arrows are clicked (state `index` 0–2 on desktop, 0–4 below `md`); below the track a `mt-8 flex justify-center gap-6` row holds the two arrow buttons.
- Content:
  - `<h2>`: "Big Flavor, Zero Fuss" (`text-center font-script text-[130px] leading-none max-md:text-[57px]`).
  - Items (each an `<a href="#" class="block text-center">`): a square `<img class="fade aspect-square w-full object-cover">` with `src` exactly these URLs in order: `https://picsum.photos/id/488/900/900`, `https://picsum.photos/id/493/900/900`, `https://picsum.photos/id/674/900/900`, `https://picsum.photos/id/1080/900/900`, `https://picsum.photos/id/835/900/900` (alts: "Chopped salad in a clay bowl", "Oats with strawberries", "Hands holding black grapes", "Crate of strawberries", "Almond cookies in a dark bowl"); below it the name (`mt-6 font-display text-[28px] leading-[30px] tracking-[-0.9px] max-md:text-[22px]`) and the subtitle (`mt-1 text-[24px] leading-[32px] max-md:text-[18px]`): "SMOKY PEPPER" / "Chicken Sausage"; "MISO GINGER" / "Grass-Fed Beef"; "LEMON FENNEL" / "Pork Sausage"; "BEET HARISSA" / "Grass-Fed Beef"; "APPLE SAGE" / "Chicken Bratwurst".
  - Arrow buttons: `<button type="button" aria-label="Previous products" class="grid size-[84px] place-items-center rounded-full border-[3px] border-ink bg-transparent text-ink transition-colors duration-300 hover:bg-ink hover:text-sky">` with lucide `ArrowLeft` (size 36, strokeWidth 2), and the same with `aria-label="Next products"` and `ArrowRight`.

9. The Tagline (`<section>`):
- Container: `relative bg-sky px-4 pb-[167px] pt-[80px] text-center max-md:pb-[174px]`
- Animation: the sticker has `pop` (scroll reveal); the button has `transition-colors duration-300 hover:bg-sky hover:text-ink`; nothing else moves.
- Layout: two centered paragraphs, a centered button, and a sticker absolutely positioned at `absolute bottom-[-150px] left-8 z-20 md:max-xl:bottom-[-56px] max-md:left-4 max-md:bottom-[-120px]` so it overlaps the next section without covering its heading.
- Content:
  - `<p>`: "Great on the grill, great in a pan." and `<p>`: "One bite and you're a fan." (both `text-[36px] leading-[48px] tracking-[-0.48px] max-md:text-[22px] max-md:leading-[30px]`).
  - Button `<a href="#">`: "Shop all products" (`mt-10 inline-flex h-[54px] items-center rounded-[10px] border-2 border-ink bg-ink px-6 text-[16px] font-normal text-sky transition-colors duration-300 hover:bg-sky hover:text-ink`).
  - Sticker (`pop w-[320px] rounded-[49px] border-[3px] border-ink bg-coral p-[28px] text-center text-ink max-md:w-[260px]`): label `<div class="font-mono text-[16px] uppercase tracking-[0.04em]">GRILL FACT</div>`, number `<div class="font-display text-[60px] leading-[60px]">#212</div>`, `<p class="mt-2 text-[16px] leading-[24px]">Every link is half vegetables by weight. Half!</p>`.

10. The Retailers marquee (`<section>`):
- Container: `relative bg-peach pb-[99px] pt-[80px] max-md:pb-[94px] max-md:pt-[86px]`
- Animation: the marquee runs `marquee 50s linear infinite`; no reveal; no hover.
- Layout: `<h2>` centered with `mb-[120px] max-md:mb-16`, then a `marquee h-[152px]` row with two identical `<ul>` tracks; each `<li>` is `px-5` and holds an `<a href="#" class="flex h-[152px] w-[320px] items-center justify-center text-ink max-md:w-[220px]">` wordmark.
- Content:
  - `<h2>`: "Find Us In Store" (`text-center font-script text-[72px] leading-[1.1] max-md:text-[57px]`).
  - The 10 wordmarks (text only, in this order, with these classes): "Northwind Market" (`font-display text-[32px]`), "Harvest Lane" (`font-script text-[44px]`), "GOOD CART" (`font-mono text-[28px] font-bold`), "Oak & Ember" (`text-[34px] font-semibold`), "Pantry Co." (`font-display text-[30px]`), "Fresh Meridian" (`font-script text-[40px]`), "SUNDAY SUPPLY" (`font-mono text-[26px] font-bold tracking-[0.1em]`), "Copperfield Foods" (`text-[30px] font-semibold`), "Mercado Verde" (`font-display text-[28px]`), "Little Larder" (`font-script text-[44px]`).

11. The "Pile it on" section (`<section>`):
- Container: `relative bg-peach pb-[80px] max-md:pb-16`
- Animation: the photo has `fade` (scroll reveal); nothing else.
- Layout: `<h2>` full-width with `px-8 max-md:px-4`, then a `flex w-full items-start max-md:flex-col` row with two children of equal width: the feature list (`w-1/2 px-8 pt-[80px] max-md:w-full max-md:px-4 max-md:py-16`) and the photo (`w-1/2 max-md:w-full`).
- Content:
  - `<h2>`: "PILE IT ON" (`font-display text-[12.5vw] leading-[0.8] tracking-[-0.48px] max-md:pt-10 max-md:text-[60px] max-md:leading-[48px]`).
  - Feature list: a `flex flex-col gap-[72px] text-center max-md:gap-16`, each item a `<div class="mx-auto max-w-[300px]">` with a script title (`font-script text-[36px] leading-[44px]`) and a `<p class="mt-3 text-[24px] leading-[32px] max-md:text-[18px] max-md:leading-[26px]">`: "More Veg" / "Half of every link is roasted vegetables."; "More Spice" / "Chili, miso, fennel and sage, never shy."; "More Fun" / "Dinner that tastes like a backyard party."
  - Photo: `<img class="fade aspect-square w-full object-cover" alt="Hand resting on a bowl of ginger lemon tea">` with `src` exactly `https://picsum.photos/id/326/1200/1200`.

12. The Recipes grid (`<section>`):
- Container: `relative bg-lime px-8 pb-[80px] pt-[60px] max-md:px-3 max-md:pb-[80px]`
- Animation: recipe photos have `fade` (scroll reveal); the button has `transition-colors duration-300 hover:bg-lime hover:text-ink`; cards have no hover.
- Layout: header `mx-auto flex w-full max-w-[1376px] items-center justify-between gap-6 max-md:flex-col max-md:items-start`, then `mx-auto mt-14 grid w-full max-w-[1376px] grid-cols-3 gap-6 max-lg:grid-cols-[repeat(3,44vw)] max-lg:overflow-x-auto max-md:grid-cols-[repeat(3,80vw)] max-md:gap-4`.
- Content:
  - `<h2>`: "Cook something loud tonight" (`font-script text-[72px] leading-[1.1] max-md:text-[57px]`).
  - Button `<a href="#">`: "All recipes" (`inline-flex h-[54px] shrink-0 items-center rounded-[10px] border-2 border-ink bg-ink px-6 text-[16px] font-normal text-lime transition-colors duration-300 hover:bg-lime hover:text-ink`).
  - Three cards, each `<a href="#" class="block overflow-hidden rounded-t-[24px] border-[3px] border-ink">`: a square `<img class="fade aspect-square w-full object-cover">` then a label bar `<div class="flex h-[96px] items-center border-t-[3px] border-ink px-7 font-script text-[36px] leading-none max-md:text-[30px]">` whose background is `bg-coral`, `bg-sky`, `bg-tangerine` in order; label text followed by a `<span class="ml-3">→</span>`. Photos (in order, `src` exactly): `https://picsum.photos/id/102/900/900`, `https://picsum.photos/id/429/900/900`, `https://picsum.photos/id/312/900/900` (alts: "Raspberries on a sunny windowsill", "Bowl of raspberries", "Honey dipper in a stone jar"). Titles: "Weeknight Skillet", "Miso Smash Burger", "Sheet-Pan Supper".

13. The Testimonials slider (`<section>`):
- Container: `relative bg-lime px-8 pb-[106px] pt-[20px] max-md:px-3`
- Animation: review photos have `fade` (scroll reveal); arrow buttons `transition-colors duration-300 hover:bg-ink hover:text-lime`; slides move with `transition-transform duration-500`.
- Layout: `<h2>` centered with `mb-16`; then `mx-auto flex w-full max-w-[1376px] items-center gap-8 max-md:gap-3`: prev button, a `relative flex-1 overflow-hidden` viewport holding a `flex w-full transition-transform duration-500` track with 3 slides each `w-full shrink-0`, next button. Each slide is `grid grid-cols-[516px_1fr] items-center gap-16 max-xl:grid-cols-1 max-xl:gap-8`; state `index` 0–2, track `translateX(-index × 100%)`.
- Content:
  - `<h2>`: "…or show us your plate!" (`text-center font-script text-[72px] leading-[1.1] max-md:text-[57px]`).
  - Each slide: a photo frame `<div class="overflow-hidden rounded-[30px] border-[3px] border-ink max-xl:mx-auto max-xl:w-full max-xl:max-w-[516px]">` holding `<img class="fade aspect-square w-full object-cover">`; then a `text-center` column with the lucide `Megaphone` icon (size 64, strokeWidth 1.5, `mx-auto -rotate-12`), the quote `<p class="mt-6 text-[36px] leading-[48px] tracking-[-0.48px] max-md:text-[22px] max-md:leading-[30px]">` and the name `<a href="#" class="mt-10 inline-block font-mono text-[20px] underline underline-offset-4">`.
  - Slide 1: `https://picsum.photos/id/63/1000/1000` (alt "Mug of milky coffee on a red table"), "“I grilled the smoky pepper links for twelve skeptical relatives and nobody left a bite.”", "Dana in OR".
  - Slide 2: `https://picsum.photos/id/75/1000/1000` (alt "Dark grapes on the vine"), "“The miso ginger patties went into tacos, then a rice bowl, then straight from the pan. No regrets.”", "Luis in TX".
  - Slide 3: `https://picsum.photos/id/42/1000/1000` (alt "Two espresso cups on a long wooden table"), "“My kids think they're eating plain sausage. They are not. Thank you.”", "Priya in NJ".
  - Arrow buttons: `<button type="button" aria-label="Previous review" class="grid size-[84px] shrink-0 place-items-center rounded-full border-[3px] border-ink bg-transparent text-ink transition-colors duration-300 hover:bg-ink hover:text-lime max-md:size-12">` with lucide `ArrowLeft` (size 36, strokeWidth 2); same with `aria-label="Next review"` and `ArrowRight`.

14. The Press marquee (`<section>`):
- Container: `relative bg-peach pb-[32px] pt-[93px] max-md:pt-[46px] max-md:pb-[46px]`
- Animation: `marquee 50s linear infinite`; nothing else.
- Layout: a `marquee h-[50px]` row with two identical `<ul>` tracks; each `<li>` is `px-16 max-md:px-8` and holds a `<span class="inline-flex h-[50px] items-center text-ink">` wordmark.
- Content, the 8 wordmarks in order with their classes: "THE DAILY FORK" (`font-display text-[36px]`), "Grocer Weekly" (`text-[40px] font-semibold`), "Skillet" (`font-script text-[46px]`), "SNACK REPORT" (`font-mono text-[30px] font-bold`), "Table & Field" (`text-[38px] font-semibold`), "Pantry Post" (`font-display text-[32px]`), "The Morning Bite" (`font-script text-[44px]`), "FLAME" (`font-mono text-[34px] font-bold tracking-[0.2em]`).

15. The Instagram strip (`<section>`):
- Container: `relative bg-peach pb-[88px] pt-[46px] max-md:pb-[72px]`
- Animation: photos have `fade`; the sticker has `pop` (both scroll reveal); no hover.
- Layout: `relative mx-auto grid w-full max-w-[1260px] grid-cols-3 gap-[28px] px-4 max-md:grid-cols-2 max-md:gap-4`; the handle is `absolute left-[-30px] top-[90px] z-10 -rotate-[20deg] font-script text-[72px] leading-none text-ink max-md:left-2 max-md:top-6 max-md:text-[40px]`; the sticker is `absolute bottom-[-110px] left-8 z-20 max-md:left-4 max-md:bottom-[-90px]` so it overlaps the footer.
- Content:
  - Three photos (each `<a href="#" class="block">` with `<img class="fade aspect-square w-full object-cover">`), `src` exactly `https://picsum.photos/id/1060/800/800`, `https://picsum.photos/id/815/800/800`, `https://picsum.photos/id/139/800/800` (alts: "Pour-over coffee being brewed", "Hands making a heart against the sunset", "Acorns on a mossy log").
  - Handle text: "@grillfolk".
  - Sticker (`pop w-[320px] rounded-[49px] border-[3px] border-ink bg-butter p-[28px] text-center text-ink max-md:w-[260px]`): `<div class="font-mono text-[16px] uppercase tracking-[0.04em]">GRILL FACT</div>`, `<div class="font-display text-[60px] leading-[60px]">#087</div>`, `<p class="mt-2 text-[16px] leading-[24px]">We blanch the vegetables first so they finish cooking right alongside the meat.</p>`.

16. The Footer (`<footer>`):
- Container: `relative bg-ink px-8 pb-[36px] pt-[32px] text-peach max-md:px-4`
- Animation: social icons `transition-opacity duration-300 hover:opacity-70`; the submit button `transition-opacity duration-300 hover:opacity-70`; nothing else.
- Layout: the skyline SVG first (`mx-auto block w-full max-w-[1100px] pt-[120px] max-md:pt-[100px]`), then `mx-auto mt-10 grid w-full max-w-[1376px] grid-cols-12 gap-8 max-md:flex max-md:flex-col max-md:gap-6`: links block `col-span-5 grid grid-cols-2 gap-x-8 max-lg:col-span-8 max-md:col-span-12`, socials `col-span-3 flex gap-8 max-lg:col-span-4 max-md:col-span-12`, newsletter `col-span-4 max-lg:col-span-12`; then a bottom row `mx-auto mt-16 flex w-full max-w-[1376px] flex-wrap items-center gap-x-12 gap-y-4 max-md:mt-10`.
- Content:
  - Skyline, this exact SVG: `<svg viewBox="0 0 1400 500" class="line-art-peach"><path d="M300 110c0-28 44-34 56-12 12-22 56-16 56 12 28 0 28 40 0 40H300c-28 0-28-40 0-40z"/><path d="M1040 70c0-24 40-30 50-10 10-20 50-14 50 10 24 0 24 36 0 36h-100c-24 0-24-36 0-36z"/><path d="M120 300c0-20 34-26 44-10 10-16 44-12 44 10 20 0 20 32 0 32H120c-20 0-20-32 0-32z"/><path d="M80 190l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"/><path d="M520 160l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"/><path d="M1180 290l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"/><path d="M1340 400l7 16 16 7-16 7-7 16-7-16-16-7 16-7z"/><path d="M260 480V320h90v160M300 350h30v24h-30zM300 400h30v24h-30z"/><path d="M350 480V390h120v90M380 410h30v24h-30zM430 410h30v24h-30z"/><path d="M700 480V300h100v180M730 330h30v24h-30zM730 380h30v24h-30zM730 430h30v24h-30z"/><path d="M960 480V360h110v120M990 390h30v24h-30zM1040 390h30v24h-30z"/><path d="M1070 480V330h90v150M1100 360h30v24h-30zM1100 410h30v24h-30z"/><rect x="470" y="330" width="230" height="110" rx="55"/><circle cx="540" cy="375" r="9"/><circle cx="590" cy="375" r="9"/><path d="M540 405c15 14 40 14 55 0"/><path d="M500 345l8-10M560 338l8-10M630 345l8-10"/><path d="M880 480c-50-40-60-150-30-210 30 60 20 170-30 210"/><path d="M860 270c10-30 30-40 50-40-10 20-20 30-50 40z"/><circle cx="862" cy="340" r="7"/><circle cx="890" cy="340" r="7"/><path d="M865 370c8 8 18 8 26 0"/><path d="M200 480h1000"/></svg>`
  - Links block, two `<ul>` lists, each item an `<a href="#" class="font-display text-[30px] leading-[30px] tracking-[-0.9px] text-peach">` in a `<li class="mb-6">`: left list "Products", "Find Us", "Our Story"; right list "Recipes", "Contact", "FAQ".
  - Socials: three `<a href="#" class="text-peach transition-opacity duration-300 hover:opacity-70">` with `aria-label` "Facebook", "Twitter", "Instagram" and the lucide icons `Facebook`, `Twitter`, `Instagram` (size 28, strokeWidth 2).
  - Newsletter: `<h3 class="font-display text-[30px] leading-[30px] tracking-[-0.9px]">JOIN THE COOKOUT!</h3>`, `<p class="mt-3 text-[18px] leading-[26px]">Occasional emails with new flavors, recipes and the odd discount.</p>`, then a `<form class="mt-6 flex h-[54px] items-center border-[3px] border-peach pr-4">` with `<input type="email" placeholder="Email" class="h-full w-full bg-transparent px-4 text-[18px] text-peach placeholder:text-peach outline-none">` and `<button type="submit" aria-label="Subscribe" class="grid size-10 place-items-center text-peach transition-opacity duration-300 hover:opacity-70">` holding lucide `ArrowRight` (size 32, strokeWidth 2).
  - Bottom row: three `<a href="#" class="font-mono text-[14px] uppercase tracking-[0.04em] text-peach">`: "Privacy", "Terms", "Accessibility"; then `<span class="font-mono text-[14px] uppercase tracking-[0.04em] text-peach md:ml-auto">© 2026 Grillfolk Foods. All rights reserved.</span>`.

17. Language (EN / 中文):
- The switch from section 5 (`role="group"`, two `data-lang` buttons) sets the page language; the active button gets `aria-pressed="true"`. Default is `en`. The choice is stored in `localStorage.lang` (wrap every read/write in `try/catch`) and `<html lang>` is set to `en` or `zh-CN`.
- In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; every component calls `const t = useT()` and passes every visible string, `alt`, `placeholder` and `aria-label` through `t()`. Module-level copy arrays become functions of `t`.
- Brand names, product-style names of shops and publications, reviewer names and "@grillfolk" stay in English. Chinese headlines keep the same line breaks (each `<br>`-separated fragment is its own key).
- The Chinese dictionary must be exactly this:
```json
{
  "Products": "产品",
  "Our Story": "品牌故事",
  "Recipes": "食谱",
  "Find Us": "门店",
  "Site links": "站内链接",
  "Language": "语言",
  "Close": "关闭",
  "BRING YOUR": "带上你的",
  "APPETITE.": "好胃口。",
  "Chopping board with red onion, herbs and peppercorns": "砧板上的红洋葱、香草与胡椒粒",
  "BOTH IS": "两样都要",
  "BETTER.": "才更好。",
  "We think a sausage can hold a whole garden. So we grind real meat with roasted vegetables and a heavy hand of spice, then let the two show off together. We started as one tiny market stall, and now we're in freezers across the country. Welcome in!": "我们觉得，一根香肠装得下整个菜园。于是把真材实料的肉和烤过的蔬菜一起绞碎，再下足香料，让两者同台亮相。从集市上的一个小摊起步，如今已走进全国的冷柜。欢迎光临！",
  "Big Flavor, Zero Fuss": "大味道，零麻烦",
  "SMOKY PEPPER": "烟熏甜椒",
  "Chicken Sausage": "鸡肉香肠",
  "MISO GINGER": "味噌生姜",
  "Grass-Fed Beef": "草饲牛肉",
  "LEMON FENNEL": "柠檬茴香",
  "Pork Sausage": "猪肉香肠",
  "BEET HARISSA": "甜菜哈里萨",
  "APPLE SAGE": "苹果鼠尾草",
  "Chicken Bratwurst": "鸡肉德式香肠",
  "Chopped salad in a clay bowl": "陶碗里的切拌沙拉",
  "Oats with strawberries": "草莓燕麦",
  "Hands holding black grapes": "双手捧着黑葡萄",
  "Crate of strawberries": "一箱草莓",
  "Almond cookies in a dark bowl": "深色碗里的杏仁饼干",
  "Previous products": "上一组产品",
  "Next products": "下一组产品",
  "Great on the grill, great in a pan.": "炉上烤得好，锅里煎得香。",
  "One bite and you're a fan.": "咬一口，就成粉丝。",
  "Shop all products": "浏览全部产品",
  "GRILL FACT": "烤架小知识",
  "Every link is half vegetables by weight. Half!": "每根香肠按重量算有一半是蔬菜。一半！",
  "Find Us In Store": "门店有售",
  "PILE IT ON": "多多益善",
  "More Veg": "更多蔬菜",
  "Half of every link is roasted vegetables.": "每根香肠有一半是烤蔬菜。",
  "More Spice": "更多香料",
  "Chili, miso, fennel and sage, never shy.": "辣椒、味噌、茴香、鼠尾草，从不手软。",
  "More Fun": "更多乐趣",
  "Dinner that tastes like a backyard party.": "吃起来像后院派对的晚餐。",
  "Hand resting on a bowl of ginger lemon tea": "手扶着一碗姜柠檬茶",
  "Cook something loud tonight": "今晚做点响亮的",
  "All recipes": "全部食谱",
  "Weeknight Skillet": "工作日平底锅",
  "Miso Smash Burger": "味噌碎肉汉堡",
  "Sheet-Pan Supper": "一盘烤晚餐",
  "Raspberries on a sunny windowsill": "阳光窗台上的树莓",
  "Bowl of raspberries": "一碗树莓",
  "Honey dipper in a stone jar": "石罐里的蜂蜜棒",
  "…or show us your plate!": "……或者晒出你的盘子！",
  "“I grilled the smoky pepper links for twelve skeptical relatives and nobody left a bite.”": "“我烤了烟熏甜椒香肠给十二个挑剔的亲戚，没人剩下一口。”",
  "“The miso ginger patties went into tacos, then a rice bowl, then straight from the pan. No regrets.”": "“味噌生姜肉饼先进了塔可，又进了饭碗，最后直接从锅里下肚。毫不后悔。”",
  "“My kids think they're eating plain sausage. They are not. Thank you.”": "“孩子们以为吃的是普通香肠。其实不是。谢谢你们。”",
  "Mug of milky coffee on a red table": "红桌上的一杯奶咖",
  "Dark grapes on the vine": "藤上的黑葡萄",
  "Two espresso cups on a long wooden table": "长木桌上的两杯浓缩咖啡",
  "Previous review": "上一条评价",
  "Next review": "下一条评价",
  "Pour-over coffee being brewed": "正在冲的手冲咖啡",
  "Hands making a heart against the sunset": "夕阳下比出的爱心手势",
  "Acorns on a mossy log": "苔藓木头上的橡果",
  "We blanch the vegetables first so they finish cooking right alongside the meat.": "蔬菜先焯水，才能和肉同时熟透。",
  "Contact": "联系我们",
  "FAQ": "常见问题",
  "JOIN THE COOKOUT!": "加入烧烤派对！",
  "Occasional emails with new flavors, recipes and the odd discount.": "偶尔发一封邮件：新口味、食谱，外加零星折扣。",
  "Email": "邮箱",
  "Subscribe": "订阅",
  "Privacy": "隐私",
  "Terms": "条款",
  "Accessibility": "无障碍",
  "© 2026 Grillfolk Foods. All rights reserved.": "© 2026 Grillfolk Foods 版权所有"
}
```

18. Responsive Notes:
- Below `xl` (1280px): the fork illustration is smaller and the #212 sticker sits higher, so neither covers text; the review slides stack the photo (at most 516px wide, centered) over the text.
- Below `lg` (1024px): the nav shows the hamburger button, centered logo and the language switch; the recipe cards become a horizontal scroll row of three 44vw cards, so their titles keep to two lines.
- Below `md` (768px): the nav shrinks to 50px; the hero headline becomes 60px / 45px centered above an `ArrowDown` icon; the two 180px h2 become 60px / 48px; the 130px script h2 becomes 57px, the 72px ones 57px; the 40px paragraph becomes 24px / 26px; the products track shows one item per view; the "Pile it on" row stacks headline, feature list and photo; the recipe cards are 80vw wide; the Instagram grid becomes two columns; the footer keeps its two link columns and stacks socials and newsletter below; side padding becomes 16px (12px in the lime sections).
- Respect `prefers-reduced-motion`: stop the marquees and show fade / pop elements immediately.

19. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#9cc2ff`, `#ffe9de`, `#acff93`, `#000000`, `#ff8080`, `#fdd85e`, `#ffb040`. No grays, no white, no tints or opacities of these colors except the 70% opacity hover on footer icons.
- Do not add box-shadows anywhere; depth comes only from the 3px black borders and the flat color blocks.
- Do not add gradients, blurs, noise, background patterns or backdrop filters anywhere.
- Do not add a subtitle, a button or a badge to the hero; it holds only the photo, the two-line headline and the doodle.
- Do not round photos (except the testimonial photo at 30px) and do not add borders to photos outside cards.
- Do not add hover effects to nav links, cards, photos or wordmarks; the only hovers are the black buttons, the arrow buttons, the language switch and the footer icons.
- Use only font weight 400 for Bowlby One, Lobster and Work Sans body text (600 only on the wordmark exceptions listed in sections 10 and 14, 700 only on mono wordmarks), and do not introduce any other typeface.
- Do not add sections, dividers, copy, icons or images that are not listed above.
