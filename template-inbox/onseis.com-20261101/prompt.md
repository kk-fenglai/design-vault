Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons, and `lenis` for smooth scrolling. I want to build a cream-paper creative studio site with uppercase monospace copy, script call-to-actions, a drifting image reel, a ruled work grid, a draggable testimonial card stack, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and map the three families to Tailwind font variables:
`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500&family=Lekton:wght@400;700&family=Pinyon+Script&family=Noto+Serif+SC:wght@500&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-heading: "Plus Jakarta Sans", "Noto Serif SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Lekton", "Noto Sans SC", ui-monospace, monospace;
  --font-script: "Pinyon Script", "Noto Serif SC", cursive;
  --color-background: #f0e9dd;
  --color-text: #363636;
  --color-ink: #212121;
  --color-cream: #f6efe7;
  --color-card1: #c3c5ba;
  --color-card2: #0e5767;
  --color-card3: #a7a595;
  --color-card4: #333333;
}
html, body { overflow-x: clip; }
html { background: var(--color-background); color: var(--color-text); -webkit-font-smoothing: antialiased; }
html.lenis { height: auto; } .lenis.lenis-smooth { scroll-behavior: auto; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-mono { letter-spacing: 0.08em; }
html[lang="zh-CN"] .font-heading { line-height: 1.3; }
html[lang="zh-CN"] .justify-copy { text-align: left; }
```
Every heading (`h1`, `h2`, `h3`) uses `font-heading`, weight 500, uppercase, `leading-none`. All other text uses `font-mono`, weight 400, uppercase, `leading-none`, except the script links which use `font-script` lowercase. There are no other weights or families.

2. Custom CSS Effects:

The "ticker" and "doodle-marquee" CSS (two horizontal loops, each track holds its content twice):
```css
@keyframes slide-half { to { transform: translateX(-50%); } }
.ticker-track { display: flex; width: max-content; animation: slide-half 28s linear infinite; }
.doodle-track { display: flex; width: max-content; gap: 15px; animation: slide-half 40s linear infinite; }
@media (prefers-reduced-motion: reduce) { .ticker-track, .doodle-track { animation: none; } }
```

The "rule" CSS (every caption line and service label is closed by a 1px ink rule):
```css
.rule { border-bottom: 1px solid #212121; padding-bottom: 6px; margin-bottom: 6px; }
```

The "justify-copy" CSS (paragraphs read like set type):
```css
.justify-copy { text-align: justify; text-align-last: left; }
```

The "fade-in" scroll reveal is done with motion (`initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1, ease: "easeOut" }}`); it changes opacity only, never position.

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-text font-mono uppercase leading-none`.
- Background layer: the solid `#f0e9dd` from `--color-background`; no gradients, no patterns. The only image background is the footer texture described in section 14.
- Smooth scrolling: `import Lenis from "lenis"`; in a `useEffect` create `new Lenis({ duration: 1.2, lerp: 0.1 })`, drive it with `requestAnimationFrame`, destroy it on unmount.
- Fluid scale above 1440px: the whole page scales with the viewport like the type on a poster. In a `useEffect`, on load and on `resize`, set `document.documentElement.style.setProperty("--page-zoom", String(Math.min(1.78, Math.max(1, window.innerWidth / 1440))))`; `<main>` has `style={{ zoom: "var(--page-zoom, 1)" }}`. At 1440px and below the zoom is 1 and every pixel value above applies literally; at 1920px everything (type, images, gaps) is 1.333× larger; at 2560px 1.78×.
- Images are plain `<img>` with `loading="lazy"` (except the reel), `className="block h-full w-full object-cover"`, square corners, no shadows.

4. Content Wrapper:
Sections use a shared container `mx-auto w-full max-w-[1296px] px-[72px] max-lg:px-6`. Full-bleed elements (ticker, reel, doodle marquee, footer background) sit outside the container. Section order: Nav (with ticker), Hero, Intro, Work grid, Services, Studio, Testimonials, Case study, Contact CTA, Footer.

5. The Navigation (`<header>`):
- Ticker: a `relative h-8 w-full overflow-hidden bg-background text-[14px] text-text` `<div>` placed before the `<header>` at the very top containing a `.ticker-track`; inside, the phrase "NOW BOOKING · 2 OPEN SLOTS THIS SEASON" repeated 12 times, each as a `<span className="px-10">` (6 copies per half).
- Bar: the `<header>` itself, `fixed inset-x-0 top-8 z-40 h-[75px] bg-transparent`, holding a `flex h-full items-center justify-between px-[72px] max-lg:px-6`.
- Animation: none (no slide, no fade, no background change on scroll).
- Content:
  - Wordmark: "fieldnote" (`font-mono text-[20px] font-bold lowercase text-text`).
  - Links: Home, Work, Studio, Services, Journal (`hidden lg:flex items-center gap-[30px] text-[14px] text-ink`); each link is an `<a>`; "Journal" is followed by a separate `<button type="button" aria-label="Toggle dropdown" className="text-[9px] leading-none">` holding a `ChevronDown` icon (`lucide ChevronDown size={12}`).
  - CTA: "start a project" rendered with the script-link recipe from section 6 at 18px (`text-[18px]`), in a `ml-[30px] whitespace-nowrap max-lg:hidden` span (hidden below `lg`; the menu and the hero CTA repeat it).
  - Language switch: see section 16, placed right after the CTA with `ml-4`.
  - Below `lg` (1024px, tablets included): links are replaced by an icon button `flex size-11 items-center justify-center text-ink lg:hidden` with `aria-label="Menu"` (菜单 in Chinese), `aria-expanded` and `aria-controls="site-menu"`: `lucide Menu size={20}` when closed, `X size={20}` when open. The CTA is hidden and the switch stays.
  - The menu: `<nav id="site-menu" aria-label="Menu">` inside the header, so it starts at the bar's bottom edge: `absolute inset-x-0 top-full max-h-[calc(100dvh-100%-2rem)] overflow-y-auto border-b border-ink bg-background px-6 pb-8 text-ink lg:hidden`. The five links, each `block border-b border-ink/20 py-4 text-[20px]`, then "start a project" (script link, 20px) with `pt-6`. While it is open the bar is `bg-background`. The button, any link and Escape close it; Escape puts the focus back on the button. No animation.

6. The Script Link (used in Nav, Hero, cards, Case study, CTA):
`<a className="inline-flex items-center gap-[10px] font-script text-[20px] lowercase tracking-[0.5px] normal-case text-text">` with a leading `<span className="size-[5px] rounded-full bg-card2" />` dot and the text. No background, no border, no underline, no hover change. The nav version uses `text-[18px]`.

7. The Hero (`<section>`):
- Container: `relative h-[900px] max-lg:h-auto max-lg:pb-16 pt-[211px]` (the 32px ticker is in flow and the 75px bar is fixed, so 32 + 211 puts the text row at 243px from the top).
- Animation: none on the text. The reel drifts (below).
- Layout: inside the shared container, `grid grid-cols-[160px_228px_1fr] justify-between gap-x-[135px] max-lg:grid-cols-1 max-lg:gap-6 max-lg:text-center`.
- Content:
  - Column 1 `<h1>` part A: "Every piece your brand needs" (`font-heading text-[17.28px] font-medium uppercase leading-none text-right max-lg:text-center`).
  - Column 2 paragraph: "Fieldnote is a small studio shaping brands from the first sketch and growing them through identity, web and content." (`justify-copy text-[16px] leading-none`).
  - Column 3 `<h1>` part B: "made properly." (`font-heading text-[17.28px] font-medium uppercase leading-none text-left max-lg:text-center`).
  - Script CTA: "start a project" (section 6 recipe), centered in a `mt-[46px] flex justify-center` row. Magnetic: wrap it in a `motion.div` that tracks the pointer within 120px of its center and translates toward it by `(pointer − center) × 0.45`, capped at 56px, with `transition={{ type: "spring", stiffness: 150, damping: 15 }}`; it springs back to 0 when the pointer leaves.
  - Reel: `absolute left-0 top-[526px] h-[347px] w-full overflow-hidden max-lg:relative max-lg:top-0 max-lg:mt-12`. Inside, a `flex items-center gap-[15px]` track rendered twice in a row (24 items) so it can loop. Each item is `w-[220px] shrink-0` with these exact heights in order: 292, 165, 275, 130, 193, 130, 311, 330, 184, 280, 330, 275 px, each holding the matching work image from section 9 (`object-cover`). Motion: the track's `x` is written every animation frame as `x = −(drift mod trackWidth/2) + parallax`, where `drift` increases by 72 px per second and `parallax` eases (lerp 0.08 per frame) toward `(pointerX − viewportWidth/2) × −0.15` (at most ±108px at 1440 wide). Below `lg`, drop the parallax and keep the drift.

8. The Intro strip (`<section>`):
- Container: shared container, `mt-[108px] flex items-start justify-between max-lg:flex-col max-lg:gap-6`.
- Animation: fade-in reveal (section 2).
- Layout: h2 left, paragraph right (`w-[252px] max-lg:w-full`).
- Content:
  - `<h2>`: "We tell brands in pictures" (`font-heading text-[17.28px] font-medium uppercase leading-none`).
  - Paragraph: "Every brand carries its own story, audience, character and ambition. Our job is to find what makes it distinct, then build everything else from there." (`justify-copy text-[14px] leading-[1.15]`).

9. The Work grid (`<section>`):
- Container: shared container, `mt-[62px] flex flex-wrap gap-x-[104px] gap-y-[135px] max-md:gap-y-16`; each item is `w-[calc((100%-208px)/3)] max-md:w-full` (three per row, 363px at 1440).
- Animation: fade-in reveal per item. Hover: a `fixed pointer-events-none z-30 size-[400px] overflow-hidden` follower (`motion.div`, rendered as a sibling before the `<section>`, not inside it) that shows the hovered item's image (`object-cover`) and follows the pointer with its top-left corner 24px right and 24px below the pointer, easing with lerp 0.15 per frame; `opacity 0 → 1` in 200ms when a card is hovered, back to 0 when it leaves. Hidden below `md`. The card itself does not change on hover.
- Layout: each item is `<a className="block cursor-none">` holding the image box then three ruled caption lines.
- Content (image URL, ratio class, caption line 1, line 2, line 3) in this exact order; every URL must be exactly as written:
  1. `https://picsum.photos/id/403/900/1200` — `aspect-[3/4]` — "Ferrule ● 2026" — "Personal brand" — "Brand identity, illustration, web"
  2. `https://picsum.photos/id/26/1200/900` — `aspect-[4/3]` — "Mono Supply ● 2026" — "Interior design" — "Brand identity, web design"
  3. `https://picsum.photos/id/78/960/1200` — `aspect-[4/5]` — "Casa Vela ● 2025" — "Hospitality" — "Brand identity, illustration"
  4. `https://picsum.photos/id/63/1360/800` — `aspect-[17/10]` — "Ember Roasters ● 2025" — "Food & beverage" — "Packaging, photography"
  5. `https://picsum.photos/id/370/1200/1050` — `aspect-[8/7]` — "Orchard Care ● 2026" — "Wellness" — "Brand identity, web design & development"
  6. `https://picsum.photos/id/195/1360/800` — `aspect-[17/10]` — "Night Market ● 2026" — "Communities" — "Campaign, video, social"
  7. `https://picsum.photos/id/239/960/1360` — `aspect-[12/17]` — "Seedhead ● 2024" — "Communities, wellness" — "Brand identity, consulting, illustration"
  8. `https://picsum.photos/id/326/900/1350` — `aspect-[2/3]` — "Hearth ● 2024" — "Food & beverage" — "Brand identity, packaging, photography"
  9. `https://picsum.photos/id/146/1200/1000` — `aspect-[6/5]` — "Corner Shop ● 2024" — "Retail" — "Brand identity, signage, web"
  10. `https://picsum.photos/id/123/960/1200` — `aspect-[4/5]` — "Still Studio ● 2026" — "Photography" — "Brand identity, print"
  11. `https://picsum.photos/id/73/900/1350` — `aspect-[2/3]` — "Table & Co ● 2025" — "Restaurant" — "Menus, brand identity, photography"
  12. `https://picsum.photos/id/384/1200/1200` — `aspect-square` — "Deep Water Foundation ● 2025" — "Arts & culture" — "Brand identity, web design & development"
  - Caption classes: line 1 `rule mt-5 text-[14px]` (the "●" is a `<span className="mx-2 text-[8px] align-middle">●</span>` between name and year), lines 2 and 3 `rule text-[12px]`. Items in the grid are top-aligned, so rows have ragged bottoms.

10. The Services (`<section>`):
- Container: shared container, `py-[108px] grid grid-cols-[281px_216px_1fr] items-center gap-x-[72px] max-lg:grid-cols-1 max-lg:gap-y-12`.
- Animation: fade-in reveal.
- Layout: left column self-start, center image, right column stack of four groups with `gap-y-[72px]` (`flex flex-col`).
- Content:
  - `<h2>`: "From the first idea to everything after it." (`font-heading text-[17.28px] font-medium uppercase leading-none`), then paragraph "We work across brand, digital and content, pulling everything together under one creative direction." (`mt-4 text-[14px] leading-[1.15]`).
  - Image: `<img src="https://picsum.photos/id/209/640/800?grayscale">` in a `aspect-[4/5] w-[216px] max-lg:mx-auto` box; the URL must be exactly this.
  - Groups, each a label (`rule text-[14px] font-bold`) followed by items joined with " · " in one paragraph (`text-[14px] leading-[1.15]`):
    - "Brand": Strategy & positioning · Naming · Identity · Art direction · Packaging · Guidelines
    - "Digital": Web design · Web development · E-commerce · UX/UI · Digital experiences · Ongoing optimisation
    - "Content": Creative direction · Photography · Video · Campaigns · Social content · Print collateral
    - "Ongoing": Creative support · Brand management · Web updates · Campaign support · Design & content · Consulting

11. The Studio (`<section>`):
- Container: shared container, `py-[144px] flex items-center justify-between max-lg:flex-col max-lg:gap-y-12 max-lg:py-20`; the side columns are `w-[260px] max-lg:w-full`, the middle column `w-[583px] max-lg:w-full`.
- Animation: fade-in reveal.
- Layout: left and right columns are centered text stacks (`flex flex-col items-center gap-[60px] text-center text-[14px] leading-[1.15]`); the middle column holds the h2 and the media box.
- Content:
  - Left column: "We're an independent studio bringing bold ideas to life for brands around the world.", then a 64px stamp (this exact SVG: `<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#363636" stroke-width="1.5"><circle cx="32" cy="32" r="30"/><path d="M32 12c-8 8-10 20 0 40 10-20 8-32 0-40z"/><path d="M32 20v24M24 30h16M26 38h12"/></svg>`), then "We explore. We question. We make things, take them apart, and bring them to life."
  - Middle: `<h2>` "The studio" (`font-heading text-[17.28px] font-medium uppercase leading-none mb-3`), then a `relative aspect-[16/9] w-full bg-black` box with `<img src="https://picsum.photos/id/202/1200/675">` (must be exactly this URL) and a muted badge `<button type="button" aria-label="Muted">` in the bottom-right corner: `absolute bottom-3 right-3 flex size-10 items-center justify-center rounded-full bg-black/55 text-cream` holding `VolumeX` (`lucide VolumeX size={16}`).
  - Right column: "We keep the team close to the work because the best ideas happen when strategy, design, technology and content aren't kept in separate rooms.", then a second 64px stamp (this exact SVG: `<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="#363636" stroke-width="1.5"><circle cx="32" cy="32" r="30"/><circle cx="32" cy="32" r="9"/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M49 15l-6 6M21 43l-6 6"/></svg>`).

12. The Testimonials (`<section>`):
- Container: shared container, `py-[108px] flex flex-col items-center`.
- Animation: fade-in reveal. Drag: the top card is a `motion.div` with `drag="x"`, `dragConstraints={{ left: 0, right: 0 }}`, `dragElastic={0.6}`, `whileDrag={{ cursor: "grabbing" }}`; on `onDragEnd` with `Math.abs(info.offset.x) > 120` the card goes to the back of the order (state array rotates) and the next card animates to the front; cards behind the top one are rendered with `animate={{ scale: 0.96, rotate: -3, y: 18 }}` (second), `animate={{ scale: 0.92, rotate: 3, y: 36 }}` (third) and `animate={{ scale: 0.92, rotate: 3, y: 48, opacity: 0 }}` (fourth), `transition={{ type: "spring", stiffness: 260, damping: 26 }}`.
- Layout: `<h2>` centered, paragraph `w-[360px] max-lg:w-full` centered, then a `relative mt-[90px] h-[338px] w-[671px] max-w-full` stack where every card is `absolute inset-0 cursor-grab p-[72px] max-lg:p-8`.
- Content:
  - `<h2>`: "Good work. Good people." (`font-heading text-[17.28px] font-medium uppercase leading-none text-center`).
  - Paragraph: "Every brand here started with a conversation. This is what the people behind them say about working with us." (`justify-copy mt-3 text-[14px] leading-[1.15]`).
  - Cards (background, text color, h3, quote), in this exact initial order; each card has `<h3 className="font-heading text-[15.84px] font-medium uppercase leading-none">`, a quote `<p className="mt-4 max-w-[516px] text-[14px] leading-[1.4]">`, and the script link "view project" (section 6, `mt-8`, colored like the card text):
    1. `#c3c5ba` / `#000000` — "Mara Lindqvist – Orchard Care" — "The team listened closely, brought ideas we hadn't considered, and turned our brand and website into something we're proud to send people to."
    2. `#0e5767` / `#f6efe7` — "Tomas Reyes – Ember Roasters" — "Fast, thoughtful and honest. Our packaging finally looks like the coffee tastes, and the launch ran without a hitch."
    3. `#a7a595` / `#000000` — "Ines Duarte – Corner Shop" — "From naming to signage they handled everything, and kept us in the loop the whole way. We'd do it again tomorrow."
    4. `#333333` / `#f6efe7` — "Priya Nair – Still Studio" — "They understood the quiet tone we wanted and built an identity that stays out of the way of the photographs."

13. The Case study (`<section>`):
- Container: shared container, `py-[108px] grid grid-cols-[minmax(325px,1fr)_minmax(0,648px)] gap-x-[72px] max-lg:grid-cols-1 max-lg:gap-y-8`.
- Animation: fade-in reveal.
- Layout: left column `flex flex-col justify-between` (eyebrow + h2 on top, paragraph at the bottom); right column: title row then image then script link.
- Content:
  - Eyebrow: "Case studies" (`text-[14px]`), `<h2>` "More than making things look good." (`font-heading text-[17.28px] font-medium uppercase leading-none mt-3`).
  - Bottom paragraph: "We help brands decide what to say, how to look, and how all of it should come together in the real world." (`justify-copy w-[325px] max-lg:w-full text-[14px] leading-[1.15]`).
  - Title row: `flex items-start justify-between gap-6` with `<h3>` "Growing the Deep Water universe" (`font-heading text-[15.84px] font-medium uppercase leading-none`) and `<h3>` "Brand identity, web design & development" (`font-heading text-[15.84px] font-medium uppercase leading-none text-right max-w-[190px]`).
  - Image: `<img src="https://picsum.photos/id/295/1300/1300">` in a `mt-6 aspect-square w-full` box; the URL must be exactly this.
  - Script link: "read case study" (section 6), `mt-6 flex justify-end`.

14. The Contact CTA (`<section>`):
- Container: `relative overflow-hidden pt-[108px]` with the text inside the shared container and the doodle marquee full-bleed below.
- Animation: fade-in reveal on the text; the marquee uses `.doodle-track`.
- Layout: centered column (`flex flex-col items-center text-center`), then `mt-[72px] h-[225px] w-full overflow-hidden`, then a `relative h-[100px]` strip at the bottom where a 140px circular mark peeks up from the bottom edge, centered (`absolute left-1/2 top-[40px] -translate-x-1/2`): this exact SVG `<svg viewBox="0 0 140 140" width="140" height="140" fill="#363636" opacity="0.25"><circle cx="70" cy="70" r="10"/><path d="M70 0l8 50-8 10-8-10zM140 70l-50 8-10-8 10-8zM70 140l-8-50 8-10 8 10zM0 70l50-8 10 8-10 8zM119 21l-30 41-13-2 2-13zM119 119l-41-30 2-13 13 2zM21 119l30-41 13 2-2 13zM21 21l41 30-2 13-13-2z"/></svg>`.
- Content:
  - `<h2>`: "Have something good in mind?" (`font-heading text-[17.28px] font-medium uppercase leading-none`).
  - Paragraph: "Whether you're starting from scratch, changing direction, or ready to make something better, we'd love to hear about it." (`justify-copy mt-3 w-[330px] max-lg:w-full text-[14px] leading-[1.15]`).
  - Script CTA: "start a project" (section 6), `mt-6`.
  - Doodles: nine `w-[150px] h-[225px] shrink-0 flex items-center justify-center` boxes, repeated twice inside `.doodle-track` (18 total). Each holds one of these exact inline SVGs (all `viewBox="0 0 120 150" width="120" height="150" fill="none" stroke="#363636" stroke-width="2" stroke-linecap="round"` unless a fill is given):
    1. leaf: `<path d="M60 20c-30 20-40 60-10 100 40-20 50-70 10-100z"/><path d="M50 120c5-30 10-60 10-90"/>`
    2. bottle: `<path d="M50 20h20v18l8 12v80H42V50l8-12z"/><path d="M50 70c10 8 20-8 20 0"/>`
    3. cup: `<path d="M30 60h60l-8 60H38z"/><path d="M90 70c15 0 15 25 0 25"/><path d="M45 45c0-8 8-8 8-16M62 45c0-8 8-8 8-16"/>`
    4. sun: `<circle cx="60" cy="75" r="22" fill="#0e5767" stroke="none"/><path d="M60 30v10M60 110v10M20 75h10M90 75h10M32 47l7 7M81 96l7 7M88 47l-7 7M39 96l-7 7"/>`
    5. house: `<path d="M20 80l40-35 40 35v50H20z"/><path d="M50 130V95h20v35M60 45v-15"/><rect x="30" y="90" width="12" height="12"/>`
    6. cactus: `<path d="M50 130V60c0-14 20-14 20 0v70"/><path d="M50 95H36V75M70 85h14V65"/><path d="M40 130h40"/>`
    7. stamp: `<rect x="22" y="32" width="76" height="86" fill="#a7a595" stroke="none"/><path d="M22 32h76v86H22z" stroke-dasharray="4 6"/><path d="M30 95l20-25 15 15 10-10 15 20H30z" fill="#f0e9dd" stroke="none"/>`
    8. window: `<rect x="30" y="20" width="60" height="110"/><path d="M60 20v110M30 75h60"/><path d="M30 20c0-16 60-16 60 0"/>`
    9. hand: `<path d="M45 130V75c0-6 10-6 10 0v18M55 85V60c0-6 10-6 10 0v33M65 85V65c0-6 10-6 10 0v28M75 90V75c0-6 10-6 10 0v30c0 18-12 28-28 28H45" fill="#c3c5ba"/>`

15. The Footer (`<footer>`):
- Container: `relative isolate mt-[80px] overflow-hidden text-cream` with a background layer `absolute inset-0 -z-10` holding `<img src="https://picsum.photos/id/72/1920/480?grayscale" className="h-full w-full object-cover">` (must be exactly this URL) under an overlay `absolute inset-0 bg-ink/[0.82]`; the content sits in the shared container with `py-[99px] grid grid-cols-3 gap-x-12 max-md:grid-cols-1 max-md:gap-y-14` (one column on phones).
- Animation: none.
- Layout: column 1 centered text; column 2 centered heading with two link columns; column 3 centered.
- Content:
  - Column 1: `<h2>` "We tell brands in pictures" (`font-heading text-[17.28px] font-medium uppercase leading-none`), then a `mt-6 flex items-center gap-7` row of five 20px marks in this order: an Instagram-style camera, a Pinterest-style "P", a LinkedIn-style "in", a Dribbble-style ball (these four are the exact inline SVGs below, `stroke="currentColor" stroke-width="2" fill="none"` unless stated) and `Globe` from lucide (`size={20}`). Camera: `<svg viewBox="0 0 24 24" width="20" height="20"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`. "in": `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`. Ball: `<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="10"/><path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94"/><path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32"/><path d="M8.56 2.75c4.37 6 6 9.42 8 17.72"/></svg>`. The "P" (filled with `currentColor`): `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.3-5.3s-.3-.7-.3-1.6c0-1.5.9-2.7 2-2.7.9 0 1.4.7 1.4 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.4-2 3.4-5 0-2.6-1.9-4.4-4.5-4.4-3.1 0-4.9 2.3-4.9 4.7 0 .9.4 1.9.8 2.5.1.1.1.2.1.3l-.3 1.3c0 .2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.6 0-3.7 2.7-7.1 7.8-7.1 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.4-6.1 7.4-1.2 0-2.3-.6-2.7-1.4l-.7 2.8c-.3 1-1 2.3-1.5 3.1A10 10 0 1 0 12 2z"/></svg>`.
  - Column 2: `<h2>` "Sitemap" (same heading classes, `text-center`), then `mt-5 grid grid-cols-2 gap-x-10 gap-y-3 text-center text-[14px]` with these links in order: Home, Work, Studio, Services, Case studies, Journal, Contact (the last one spans both columns, `col-span-2`).
  - Column 3: `<h2>` "Get in touch" (same heading classes), then "hello@fieldnote.example" (`mt-5 text-[14px]`).

16. Language (EN / 中文):
- The switch is a `<div role="group" aria-label="Language" className="flex items-center gap-1">` with two `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `h-7 whitespace-nowrap px-2 font-mono text-[12px] uppercase leading-none text-ink` with `border-b border-transparent`; the active one has `aria-pressed="true"` and `border-ink`. It sits in the nav after the CTA (section 5) and stays visible below `lg`.
- Default language is `en`; the choice is stored in `localStorage.lang` (reads and writes wrapped in `try/catch`); on change set `document.documentElement.lang` to `"en"` or `"zh-CN"`.
- Create `LangContext` with `{ lang, setLang }` and `useT()` returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string (ticker, links, headings, paragraphs, captions, service items, card quotes, footer) goes through `t()`. Module-level copy arrays are functions of `t` or are translated at render time. Brand names ("fieldnote", "Fieldnote", project names, people's names, the email) and "EN" / "中文" are not translated.
- The dictionary `ZH` must be exactly this:
```json
{
  "NOW BOOKING · 2 OPEN SLOTS THIS SEASON": "本季档期开放预约 · 仅剩 2 个名额",
  "Menu": "菜单",
  "Home": "首页",
  "Work": "作品",
  "Studio": "工作室",
  "Services": "服务",
  "Journal": "日志",
  "Contact": "联系",
  "Case studies": "案例",
  "start a project": "开始一个项目",
  "view project": "查看项目",
  "read case study": "阅读案例",
  "Every piece your brand needs": "品牌需要的每一件事",
  "made properly.": "都做得扎实。",
  "Fieldnote is a small studio shaping brands from the first sketch and growing them through identity, web and content.": "Fieldnote 是一间小型工作室，从第一张草图开始塑造品牌，再以形象、网站与内容陪它一路成长。",
  "We tell brands in pictures": "我们用画面讲述品牌",
  "Every brand carries its own story, audience, character and ambition. Our job is to find what makes it distinct, then build everything else from there.": "每个品牌都有自己的故事、受众、性格与抱负。我们的工作是找到它的独特之处，并由此出发。",
  "Personal brand": "个人品牌",
  "Interior design": "室内设计",
  "Hospitality": "酒店与旅宿",
  "Food & beverage": "餐饮",
  "Wellness": "健康生活",
  "Communities": "社群",
  "Communities, wellness": "社群、健康生活",
  "Retail": "零售",
  "Photography": "摄影",
  "Restaurant": "餐厅",
  "Arts & culture": "艺术与文化",
  "Brand identity, illustration, web": "品牌形象、插画、网站",
  "Brand identity, web design": "品牌形象、网页设计",
  "Brand identity, illustration": "品牌形象、插画",
  "Packaging, photography": "包装、摄影",
  "Brand identity, web design & development": "品牌形象、网页设计与开发",
  "Campaign, video, social": "推广活动、视频、社交内容",
  "Brand identity, consulting, illustration": "品牌形象、咨询、插画",
  "Brand identity, packaging, photography": "品牌形象、包装、摄影",
  "Brand identity, signage, web": "品牌形象、标识、网站",
  "Brand identity, print": "品牌形象、印刷品",
  "Menus, brand identity, photography": "菜单、品牌形象、摄影",
  "From the first idea to everything after it.": "从最初的想法，到之后的每一步。",
  "We work across brand, digital and content, pulling everything together under one creative direction.": "我们横跨品牌、数字与内容三个领域，用同一套创意方向把一切串起来。",
  "Brand": "品牌",
  "Digital": "数字",
  "Content": "内容",
  "Ongoing": "长期协作",
  "Strategy & positioning · Naming · Identity · Art direction · Packaging · Guidelines": "策略与定位 · 命名 · 品牌形象 · 艺术指导 · 包装 · 品牌规范",
  "Web design · Web development · E-commerce · UX/UI · Digital experiences · Ongoing optimisation": "网页设计 · 网站开发 · 电商 · UX/UI · 数字体验 · 持续优化",
  "Creative direction · Photography · Video · Campaigns · Social content · Print collateral": "创意指导 · 摄影 · 视频 · 推广活动 · 社交内容 · 印刷物料",
  "Creative support · Brand management · Web updates · Campaign support · Design & content · Consulting": "创意支持 · 品牌管理 · 网站更新 · 活动支持 · 设计与内容 · 咨询",
  "We're an independent studio bringing bold ideas to life for brands around the world.": "我们是一间独立工作室，为世界各地的品牌把大胆的想法变成现实。",
  "We explore. We question. We make things, take them apart, and bring them to life.": "我们探索，我们追问。我们动手去做，再拆开重来，直到它活起来。",
  "The studio": "工作室",
  "We keep the team close to the work because the best ideas happen when strategy, design, technology and content aren't kept in separate rooms.": "我们让团队贴着项目工作，因为最好的想法，往往诞生在策略、设计、技术与内容不被分隔在不同房间的时候。",
  "Good work. Good people.": "好作品，好伙伴。",
  "Every brand here started with a conversation. This is what the people behind them say about working with us.": "这里的每个品牌都始于一次对话。以下是它们背后的人对我们合作的评价。",
  "The team listened closely, brought ideas we hadn't considered, and turned our brand and website into something we're proud to send people to.": "团队听得很仔细，提出了我们没想到的点子，把品牌和网站做成了我们乐于分享给别人的样子。",
  "Fast, thoughtful and honest. Our packaging finally looks like the coffee tastes, and the launch ran without a hitch.": "高效、用心、坦诚。我们的包装终于和咖啡的味道相称，上市也顺利得没有一点波折。",
  "From naming to signage they handled everything, and kept us in the loop the whole way. We'd do it again tomorrow.": "从命名到门头标识他们全包了，全程让我们心里有数。明天再合作一次也乐意。",
  "They understood the quiet tone we wanted and built an identity that stays out of the way of the photographs.": "他们理解我们想要的那种安静，做出的品牌形象不会抢照片的风头。",
  "More than making things look good.": "不只是把东西做好看。",
  "We help brands decide what to say, how to look, and how all of it should come together in the real world.": "我们帮品牌想清楚该说什么、该长什么样，以及这一切如何在真实世界里落地。",
  "Growing the Deep Water universe": "拓展 Deep Water 的世界",
  "Have something good in mind?": "心里有个好点子？",
  "Whether you're starting from scratch, changing direction, or ready to make something better, we'd love to hear about it.": "无论你是从零开始、准备转向，还是想把现在的东西做得更好，我们都想听听。",
  "Sitemap": "站点地图",
  "Get in touch": "联系我们"
}
```

17. Responsive Notes:
- Below `lg` (1024px, tablets included): nav links move into the menu and the nav CTA is hidden; the three-column sections stack to one column; the hero text columns stack centered; heading size becomes `text-[19.5px]` via `max-lg:text-[19.5px]` on every `h1`/`h2`; section vertical padding becomes `py-20`. The case study keeps two columns from `lg`, its picture gives way so the copy keeps 325px. Below `md` the work grid and the footer are one column.
- Above `1440px` the `--page-zoom` scale from section 3 enlarges the whole page proportionally (17.28px headings become 23.04px at 1920 and 30.72px at 2560; the 1296px container becomes 1728px and 2304px).
- Respect `prefers-reduced-motion`: stop the ticker and doodle marquee (CSS above), freeze the reel drift, and skip the fade-in reveals (render at opacity 1).

18. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#f0e9dd`, `#363636`, `#212121`, `#f6efe7`, `#c3c5ba`, `#0e5767`, `#a7a595`, `#333333`, `#000000`, and `rgba(33,33,33,0.82)` for the footer overlay. Do not introduce additional accent colors.
- Headings are 17.28px (h1, h2) and 15.84px (h3) only; never larger. Body copy is 16px, 14px or 12px. Do not add display-size type.
- Buttons and links have no background, no border, no underline and no hover color change; the only call-to-action style is the dot + script text.
- No border-radius except the 5px dots, the stamps, the mute badge and the footer icons; no box-shadow anywhere; no gradients; no blur. The only black (`#000000`) is the media box behind the studio still and the 55% mute badge.
- Scroll reveals change opacity only (no translate, no scale); the only moving elements are the ticker, the reel, the cursor follower, the magnetic CTA, the card stack and the doodle marquee.
- Do not add sections, badges, icons, images or copy that are not listed above.
