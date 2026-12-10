# Prompt: Velto "velto® studio" web design studio homepage

Build a full-page **homepage for a fictional web design studio, Velto Studio**. The first screen is black: a looping video of white smoke under a 50 % black shade, a glass pill nav, a 162px lowercase wordmark headline "velto® studio", a short paragraph with two pill buttons, and a strip of photo tiles that drifts left. The hero is sticky, so the light sections below slide up over it. Below come an about block inside a thin crosshair frame, five sticky photo cards that stack and shrink, a black services accordion, a pinned process block whose four cards straighten from a fan, a why-us block with a rotating stat card, two pricing cards, a drifting testimonial track, a sticky black FAQ, a wordmark marquee and a white footer with a giant wordmark. Section headings type in letter by letter. Use plain HTML, CSS and JS in one file. No libraries, no build step. Images and the video are listed with exact URLs below. Font: Inter (400, 500, 600, 700) from Google Fonts, plus Noto Sans SC for Chinese. The page has an EN / 中文 switch (English by default).

## Scene and scale

- Page background #f2f2f2. Black sections are #000. The footer is #ffffff.
- Reference viewport 1440×900. Content container `.wrap { max-width: 1160px; margin: 0 auto; padding: 0 20px }`, so content spans 1120px from x = 160.
- Sizes below are px at 1440 wide. Breakpoints at 1199px and 809px are listed under Responsive.
- Order and heights at 1440: hero 900 (sticky) → about 720 → work ≈ 2650 → services ≈ 1480 → process 1383 (pinned) → why ≈ 960 → pricing ≈ 840 → testimonials ≈ 830 → FAQ ≈ 980 (sticky) → marquee 244 → footer ≈ 680.

## Global styles

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap" rel="stylesheet">
```

```css
:root {
  --paper: #f2f2f2;   /* page and light sections */
  --ink: #000000;     /* text, black sections, black pills */
  --white: #ffffff;
  --red: #ff1a05;     /* the only accent: star marks, ticks, dots, stars, hover circles */
  --soft: #e7e7e7;    /* body text on dark */
  --muted: rgba(0, 0, 0, .8);
  --gray: #bababa;    /* FAQ answers, marquee "studio" */
  --chip: #f5f5f5;    /* tag pills, arrow circles, social boxes */
  --glass: rgba(255, 255, 255, .08);
  --tile: rgba(255, 255, 255, .1);   /* accordion rows on black */
  --sans: "Inter", "Noto Sans SC", system-ui, sans-serif;
  --ease: cubic-bezier(.22, 1, .36, 1);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { overflow-x: clip; }
body { font-family: var(--sans); font-size: 16px; line-height: 1.5; color: var(--ink); background: var(--paper); -webkit-font-smoothing: antialiased; }
```

Type scale (Inter):

| Role | Size / line-height | Weight | Letter-spacing |
|---|---|---|---|
| Hero h1 | 162 / .8 | 700 | -.058em |
| Section h2 (`.h2`) | 56 / 1.2 | 700 | -.025em, `text-wrap: balance` |
| About paragraph, work card title, stat numbers | 36 / 39.6 | 500 | -.02em |
| Why paragraph, service title, pricing small title | 32 / 35.2 | 500 | -.02em |
| Card titles (h5) | 24 / 31.2 | 500 | -.03em |
| Big text | 18 / 27 | 500 | 0 |
| Body | 16 / 24 | 400 | 0 |
| Small | 14 / 19.6, 12 / 16.8 | 400 | 0 |

**Section label** (`.label`): 16px / 1.4, weight 500, uppercase, `display: inline-flex; gap: 12px`. A `::before` with "✦" in `var(--red)` at 14px comes first.

**Section head** (`.head`): a flex column, centered, gap 12px, `width: fit-content; margin: 0 auto 64px`. Label on top, h2 below.

**Typed headings.** Every h2 and the about paragraph type in. Write each line as `<span class="tl"><span class="src">Line text</span></span>`. `.src` is visually hidden (1px clip) and keeps the real text for screen readers and translation. JS adds a sibling `<span class="chars" aria-hidden="true">` with one `<span class="ch">` per character, grouped by word in `<span class="w">` (`white-space: nowrap`). Chinese text is split per character with no word groups. Each `.ch` starts at `opacity: 0; transform: translateY(3px)` with `transition: opacity .3s ease, transform .3s ease` and `transition-delay: i × 18ms` (i counts across the whole heading). When the heading enters the viewport it gets `.on` and every `.ch` goes to opacity 1 and no transform. Rebuild the chars whenever the language changes.

**Buttons** (all 44px tall, 47px radius, 16px / 24px text):

```css
.pill { display: inline-flex; align-items: center; gap: 14px; height: 44px; border-radius: 47px; font-size: 16px; white-space: nowrap; transition: background-color .3s, color .3s; }
/* ghost: on the hero only */
.pill-ghost { padding: 0 22px 0 16px; color: #fff; background: transparent; box-shadow: inset 0 0 0 1px rgba(255,255,255,.3); transition: box-shadow .3s; }
.pill-ghost .dot { width: 4px; height: 4px; border-radius: 47px; background: currentColor; transition: background-color .3s, transform .3s; }
.pill-ghost:hover { box-shadow: inset 0 0 0 1px rgba(255,255,255,.7); }
.pill-ghost:hover .dot { background: var(--red); transform: scale(1.6); }
/* arrow pill: label + 40px circle with lucide ArrowUpRight 18px */
.pill-arrow { padding: 0 2px 0 16px; }
.pill-arrow .ico { width: 40px; height: 40px; border-radius: 47px; display: grid; place-items: center; transition: background-color .3s, color .3s; }
.pill-arrow svg { width: 18px; height: 18px; transition: transform .3s; }
.pill-light { background: #fff; color: #000; } .pill-light .ico { background: #000; color: #fff; }
.pill-dark { background: #000; color: #fff; } .pill-dark .ico { background: #fff; color: #000; }
.pill-arrow:hover .ico { background: var(--red); color: #fff; }
.pill-arrow:hover svg { transform: rotate(45deg); }
/* square: black 8px-radius label with a red strip glued to its right */
.btn-square { display: inline-flex; height: 44px; }
.btn-square span { display: flex; align-items: center; padding: 0 24px; background: #000; color: #fff; border-radius: 8px; }
.btn-square i { width: 16px; background: var(--red); transition: width .3s var(--ease); }
.btn-square:hover i { width: 28px; }
```

**Scroll reveal** (`.rv`): `opacity: 0; transform: translateY(200px); transition: opacity .9s var(--ease), transform .9s var(--ease)`. Variant `.rv.s` starts at `translateY(100px)`. Pricing cards use `.rv.from-l` (`translate(-200px, 200px) scale(.6)`) and `.rv.from-r` (`translate(200px, 200px) scale(.6)`). An IntersectionObserver with `threshold: .05, rootMargin: "0px 0px -40px 0px"` adds `.in` (opacity 1, no transform) once and stops watching.

**Chamfered corners** (clip-path, no radius): `.cut-tr` cuts 44px off the top-right corner. `.cut-tl-br` cuts 40px off the top-left and bottom-right corners.

## Hero (sticky, 900px, `<section class="hero">`)

- `position: sticky; top: 0; z-index: 0; height: 900px; background: #000; color: #fff; overflow: hidden`. Everything after the hero sits in `<main style="position: relative; z-index: 1">`, so it scrolls up over the hero.
- Background video, `object-fit: cover`, full bleed, `autoplay muted loop playsinline`, must be exactly this URL: `https://videos.pexels.com/video-files/3051493/3051493-hd_1280_720_50fps.mp4`, poster `https://images.pexels.com/videos/3051493/free-video-3051493.jpg?auto=compress&cs=tinysrgb&w=1600`. Over it a full shade `rgba(0, 0, 0, .5)`.
- **Nav** (absolute, top 20px, height 48px, inside `.wrap`, flex, space-between):
  - Logo: text "velto" 30px weight 600, letter-spacing -.05em, with a `<sup>®</sup>` at .55em weight 500. `aria-label="Velto Studio home"`.
  - Center pill, absolutely centered on the page: height 48px, padding 0 24px, radius 60px, `background: rgba(255,255,255,.08); backdrop-filter: blur(22px)`. Links "Work", "Services", "Process", "Pricing", 16px, gap 48px, opacity .9, hover .55.
  - Right group, gap 10px: the language switch, then a ghost pill "Start a Project" with its dot.
  - Language switch: `role="group" aria-label="Language"`, height 44px, padding 4px, radius 47px, the same glass fill and blur. Two buttons "EN" and "中文", min-width 44px, padding 0 12px, 14px, color rgba(255,255,255,.7). The pressed one is a white pill with black text.
- **Tagline** at top 233px: 14px / 23.8px weight 500, red "✦" then 12px gap: "Independent studio for growing brands".
- **h1** at top 265px: "velto<sup>®</sup> studio", 162px / .8, weight 700, letter-spacing -.058em, nowrap, padding-top .06em. The ® is .55em, weight 500, raised .62em.
- **Bottom row** at top 580px, from x 160 to 1280, flex, space-between, items aligned to the bottom:
  - Left: paragraph 430px wide, 18px / 27px weight 500, color #e7e7e7: "We design and ship websites that help young brands look established, load fast and win customers." 32px below, two buttons with a 12px gap: ghost "See Our Work" and light arrow pill "Book an Intro".
  - Right: a 488px-wide window (`overflow: hidden`) over a track that drifts left forever (`animation: tick 42s linear infinite`, `@keyframes tick { to { transform: translateX(-50%) } }`). The track holds 4 groups with a 10px gap. Each group is 492px: two 238×155 tiles with a 16px gap, then 16px below a row "0.1" · 2px line · "0.2" (16px text, 6px gaps). Labels per group: 0.1→0.2, 0.2→0.3, 0.3→0.4, 0.4→0.1. The line is rgba(255,255,255,.2) with a white fill that grows with `scaleX(0 → 1)` over 6s, looping.
  - Tiles: `border-radius: 12px 0`, image `object-fit: cover`, a `rgba(0,0,0,.2)` overlay. Odd tiles also get a 16px chamfer on the top-right and bottom-left corners. The second tile of groups 1 and 3 shows "velto® studio" centered, 24px / 31.2px weight 500, letter-spacing -.03em.
  - Tile images (repeat in this order for groups 1–2, then again for 3–4), must be exactly these URLs:
    1. `https://images.pexels.com/photos/7147665/pexels-photo-7147665.jpeg?auto=compress&cs=tinysrgb&w=600`
    2. `https://images.pexels.com/photos/39190477/pexels-photo-39190477.jpeg?auto=compress&cs=tinysrgb&w=600`
    3. `https://images.pexels.com/photos/8546590/pexels-photo-8546590.jpeg?auto=compress&cs=tinysrgb&w=600`
    4. `https://images.pexels.com/photos/6322360/pexels-photo-6322360.jpeg?auto=compress&cs=tinysrgb&w=600`
- No load animation. The video starts at once.

## About (`#about`, 720px)

- `.frame`: `max-width: 1160px; margin: 0 auto; padding: 120px 20px 68px; position: relative`.
- Thin frame in #e2e2e2: horizontal 1px lines across the full section width at top 55px and at the bottom; vertical 1px lines at the container edges (x 160 and x 1280) between them. An 11×11 "+" mark in #b9b9b9 (1px strokes) sits on each of the four crossings. Red ticks: a 16×1px dash on the top line at 63 % across, and a 1×16px dash on each vertical line at 46 % down.
- Content row (`display: flex; align-items: flex-start; padding-left: 35px`):
  - Left, 346px wide: label "About Velto".
  - Right: a typed paragraph, 36px / 39.6px weight 500, letter-spacing -.02em, max 704px: "We partner with founders who want more than a template, pairing strategy, design and no-code builds into sites that keep working long after launch."
  - 23px below: square button "Say Hello" (links to #faq).
  - 52px below, two white cards with a 16px gap:
    - Quote card 271×254, `.cut-tr`, padding 20px, flex column. Five red stars (20px, lucide Star filled, 1px gap). 28px below the quote 16px / 24px, color var(--muted): "\"Velto rebuilt our site in three weeks. It finally looks like the company we are.\"" At the bottom: 41px avatar circle (gradient `linear-gradient(135deg,#ff6a3d,#7a1d0f)`, initials "ML" 14px weight 600 white), 12px gap, name "Maya Lindqvist" 16px / 22.4px weight 700 and role "Founder, Fernpoint" 14px / 19.6px muted.
    - Stat card 417×255, `.cut-tl-br`, padding 20px. Top-left (15px inset): "80+" 36px weight 500 and, 14px after it, "Sites Launched" 16px muted. Top-right: a 124×124 portrait, radius 10px, `object-fit: cover`: `https://images.pexels.com/photos/30468665/pexels-photo-30468665.jpeg?auto=compress&cs=tinysrgb&w=400`, alt "Portrait of Clara Voss". At the bottom (15px inset): "Clara Voss" 16px weight 700 and "Creative Lead, Velto Studio" 14px muted.
- Reveal: label `.rv.s`; paragraph typed; button and cards `.rv`.

## Work (`#work`, padding 60px 0 120px)

- Head: label "Work", h2 on two lines "Work that ships," / "and keeps performing.", centered.
- Stack of five cards, 1120×463, radius 16px, `overflow: hidden`, white text. Each card is `position: sticky` with `top: i × 70px` (i = 0…4) inside one wrapper, so they pile up as you scroll.
- Card layers: `.wm` (absolute, full) holds the image (`object-fit: cover`) and a `rgba(0,0,0,.2)` overlay. `.wb` (absolute, full, z-index 1) holds the number and text.
  - Number: `<h2 aria-hidden="true">` "01"…"05" at left 24px, top 24px, 52px / 62.4px weight 700, letter-spacing -.025em, rgba(255,255,255,.5).
  - Text block at left 367px, bottom 24px, width 386px: h3 36px / 39.6px weight 500, then 11px below a paragraph 18px / 27px weight 500, #e7e7e7.
- Shrinking: on every scroll frame, for each card i, `scale = 1 − 0.05 × Σ(j > i) clamp(1 − (top_j − j × 70) / 463, 0, 1)`, where `top_j` is card j's viewport top. Apply as `transform: scale(…)` with `transform-origin: 50% 50%`. The bottom card ends at .80, the next at .85, and so on.
- Cards, must be exactly these images:
  1. `https://images.pexels.com/photos/10545425/pexels-photo-10545425.jpeg?auto=compress&cs=tinysrgb&w=1600` (alt "Cyclist riding through a blurred city street"). "Cycling Apparel Store" / "A fast storefront for a cycling label, with product drops that sell out before lunch."
  2. `https://images.pexels.com/photos/36569293/pexels-photo-36569293.jpeg?auto=compress&cs=tinysrgb&w=1600` (alt "Red train passing a station platform"). "Transit Payments App" / "A launch site for a contactless fare app, explaining pricing in three quiet steps."
  3. `https://images.pexels.com/photos/30893009/pexels-photo-30893009.jpeg?auto=compress&cs=tinysrgb&w=1600` (alt "Woman on a night street with blurred traffic"). "Night Market Festival" / "An event site with live line-ups, ticket tiers and a map that works on a crowded phone."
  4. `https://images.pexels.com/photos/33001980/pexels-photo-33001980.jpeg?auto=compress&cs=tinysrgb&w=1600` (alt "Black and white motorbike in motion"). "Motorbike Rentals" / "A booking flow for city bike rentals that cut checkout from six screens to two."
  5. `https://images.pexels.com/photos/4954/road-street-car-blur.jpg?auto=compress&cs=tinysrgb&w=1600` (alt "Car blurred on a grey street"). "Mobility Research Lab" / "A research hub for an urban mobility lab, turning dense reports into readable stories."

## Services (`#services`, black, padding 120px 0)

- Head in white: label "Services", h2 "Focused services." / "Built to last past launch.".
- Accordion, rows stacked with a 16px gap. Each row: `background: rgba(255,255,255,.1); border-radius: 20px; padding: 24px; display: grid; grid-template-columns: 307px 1fr 30px; cursor: pointer`.
  - Column 1: number "01."…"05." 100px / 100px weight 700, letter-spacing -.07em, rgba(255,255,255,.12).
  - Column 2: title 32px / 35.2px weight 500, then 25px below three tag pills (14px / 19.6px, padding 4px 12px, radius 50px, 1px border rgba(255,255,255,.2), gap 12px). Below that the body: `display: grid; grid-template-rows: 0fr → 1fr` on open, `transition: grid-template-rows .45s var(--ease)`, inner `overflow: hidden`. Body content (33px top padding, flex, gap 32px): a 339×200 image, radius 16px, and a 339px column holding a 24px / 31.2px line in rgba(255,255,255,.5) at the top and a light arrow pill "Start a Project" at the bottom.
  - Column 3: an 18px plus made of two 18×2px white bars (radius 5px). Open turns the vertical bar flat (rotate 0), so it reads as a minus. `transition: transform .35s var(--ease)`.
  - Collapsed rows are 148px; the open row is about 380px. Only one row is open at a time, the first by default. Clicking an open row closes it.
- Rows (title · tags · line · image):
  1. Website Design · UI/UX, Responsive, Accessibility · "Sites designed to be read, clicked and remembered on every screen." · `https://images.pexels.com/photos/7675029/pexels-photo-7675029.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Designers reviewing a layout on a monitor")
  2. No-Code Builds · CMS, Animation, Hosting · "Fast, editable sites your team can update without a developer." · `https://images.pexels.com/photos/39190477/pexels-photo-39190477.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Team working on laptops")
  3. Automation · Forms, Workflows, Integrations · "Leads, bookings and payments routed to the tools you already use." · `https://images.pexels.com/photos/7147665/pexels-photo-7147665.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Designer working at a laptop")
  4. Brand Identity · Logo, Typography, Guidelines · "A clear logo, type and colour system that holds together everywhere." · `https://images.pexels.com/photos/8546590/pexels-photo-8546590.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Type and colour cards on a table")
  5. SEO & Analytics · Search, Tracking, Reporting · "Pages people can find, and numbers that show what is working." · `https://images.pexels.com/photos/6322360/pexels-photo-6322360.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Team reviewing results together")
- Reveal: label and each row `.rv.s`.

## Process (`#process`, pinned, 1383px)

- `height: 1383px; padding-top: 130px; display: flex; flex-direction: column; overflow: clip; background: var(--paper)`.
- `.pin` (`position: sticky; top: 140px; z-index: 1`) holds the content, 587px tall:
  - Head row (flex, space-between, items at the bottom): left, label "Process" and 12px below a typed h2 (left aligned, max 780px) on three lines "A simple four-step path" / "from first call to a site" / "your team can run alone."; right, a dark arrow pill "Get in Touch" at 18px with 22px left padding.
  - 64px below, four cards in a 4-column grid with a 16px gap, each 285px tall, padding 16px, flex column. Cards 1 and 3 are white, 2 and 4 black with white text. All cut a 14px top-right corner; the white ones also cut 12px off the bottom-left.
  - Card content: a 48×48 icon box (1.5px red border, radius 8px) with a 24px red lucide icon (Zap, Target, Layers, Headphones), then at the bottom the title 24px / 31.2px weight 500 and 12px below the text 16px / 24px (muted on white, #e7e7e7 on black, min-height 72px).
  - Cards: "01 — Listen" / "We map your goals, audience and the pages that matter before drawing anything." · "02 — Design" / "Wireframes become full designs, reviewed with you in short weekly loops." · "03 — Build" / "We build in no-code with tidy structure, fast loading and an easy CMS." · "04 — Launch" / "We go live, train your team and stay on call for the first month."
- `.ghost-band` (90px, `margin-top: auto`, behind the pin) holds a giant faint word as inline SVG: `viewBox="0 0 1200 330"`, width `min(1200px, 94vw)`, absolutely centered with its bottom on the band's bottom, `<text x="600" y="318" text-anchor="middle">VELTO</text>` in Inter 700 at 410px, letter-spacing -24px, fill rgba(255,255,255,.75). It sits behind the cards once the pin reaches the bottom.
- Fan-in: from the section rect, `p = clamp((0.6·vh − top) / (0.6·vh + 390), 0, 1)` and `k = 1 − p`. Card i gets `translate(x·k px, y·k px) rotate(r·k deg)` with (x, y, r) = (34, 40, −8.5), (−10, 30, 10), (−120, 20, −10), (−60, 50, 8). The cards start fanned and settle flat while the block is pinned.

## Why (`#why`, padding 60px 0)

- Head: label "Why Velto", h2 "A small team that" / "acts like your own.".
- Grid `482px 598px`, gap 40px:
  - Left: photo 482×612, radius 16px, `object-fit: cover`: `https://images.pexels.com/photos/23496667/pexels-photo-23496667.jpeg?auto=compress&cs=tinysrgb&w=1000` (alt "Studio team talking around a table"). `.rv`.
  - Right (`.rv`): paragraph 32px / 35.2px weight 500, `text-wrap: pretty`: "Design and no-code under one roof means fewer handoffs, faster launches and a site your team can update without us." 54px below, a row (space-between, 24px bottom padding): lucide Globe 32px (stroke 1.25) with "Clients Worldwide" / "14 Countries" (14px / 19.6px muted) on the left; on the right four overlapping 38px circles (−10px overlap, 2px #f2f2f2 border): initials "DO", "PR", "SL" on gradients `#ff6a3d→#7a1d0f`, `#9aa4ad→#2f363c`, `#e2b07a→#6b4426`, then a black "14".
  - 56px below, a white card 598×296, padding 12px 12px 12px 16px, cut 24px off the bottom-left. Left column: "Trusted by Growing Teams" 18px / 21.6px weight 600 (160px wide), 12px below "From seed-stage startups to established studios." 14px #666 (234px wide), 18px below a 3×2 grid of 84×28 chips (6px gap, radius 7px, white, `box-shadow: 0 0 3px rgba(0,0,0,.06)`, 12px weight 600): Northwind, Lumio, Parcel, Quillo, Hexa, Orbitly. At the bottom a 265px dark arrow pill "Start a Project" at 18px.
  - Right of it, a 275×272 stat card, radius 16px, four stacked slides that cross-fade (opacity .6s). Each slide: a dark photo (`filter: brightness(.55)`), padding 16px, top row title 16px weight 500 and "01/04" 12px #e7e7e7, 22px below a 2px line (rgba white .2) whose white fill grows over 3.5s, at the bottom the number 36px weight 500 and 6px below a 16px #e7e7e7 line. Every 3500ms the next slide shows and its number counts up from 0 over 900ms (ease-out cubic).
  - Slides: "Projects Launched" 120+ "Live sites for brands across nine industries." · "Countries Served" 14 "Clients from Lisbon to Singapore." · "Years in Practice" 8+ "Building for the web since 2018." · "Client Retention" 92% "Most clients come back for round two." Photos alternate `https://images.pexels.com/photos/9849297/pexels-photo-9849297.jpeg?auto=compress&cs=tinysrgb&w=600` and `https://images.pexels.com/photos/7674645/pexels-photo-7674645.jpeg?auto=compress&cs=tinysrgb&w=600`.

## Pricing (`#pricing`, padding 60px 0)

- Head: label "Pricing", h2 "Clear pricing for" / "every stage.".
- Two cards 552×550, gap 16px, radius 16px, padding 24px, centered text. Left white (`.rv.from-l`), right black with white text (`.rv.from-r`).
  - Top: a 32px tag pill, radius 50px, padding 0 12px, 16px, a 10px red dot then 10px gap. #f5f5f5 on the white card, white on the black card, black text on both.
  - 86px below: small title 32px / 35.2px weight 500, then the big title 52px / 62.4px weight 700.
  - 40px below: description 16px / 24px, 340px wide, muted (or #e7e7e7).
  - 16px below: price pill 94px tall, radius 82px, padding 0 32px, black on the white card and white on the black card: "From" 16px, the price 52px weight 700, then "/ Site" or "/ Month" 16px (small words sit 22px above the bottom).
  - Bottom row (absolute, 24px from the edges): lucide Globe 20px and "Remote, Worldwide" 14px on the left; a 60px #f5f5f5 circle with ArrowUpRight 22px on the right (hover: red fill, white arrow, rotate 45°).
- Cards: "One Website" · Single · Website · "For startups that need one sharp site, designed and launched in weeks." · $690 / Site. "Ongoing Partner" · Monthly · Retainer · "For growing teams that want new pages, tests and updates every month." · $1,850 / Month.

## Testimonials (`#testimonials`, padding 60px 0 120px)

- Head left aligned (20px inset), 48px below: label "Testimonials", h2 "Kind words from" / "teams we build for.".
- A 1120px window (`overflow: hidden`) with 50px fades on both sides (`linear-gradient` from #f2f2f2 to transparent). Inside, a track of 6 cards plus a copy of all 6, gap 16px, `animation: tick 60s linear infinite`, paused while hovered.
- Card 363×433, radius 16px, padding 24px, flex column. White text cards; photo cards have a full-bleed image, a `rgba(0,0,0,.3)` shade plus `box-shadow: inset 0 90px 60px -30px rgba(0,0,0,.35)` for the header, and white text.
  - Header: 41px initials circle, name 14px / 23.8px weight 500, role 12px / 16.8px (muted, or #e7e7e7 on photos), and at the far right a 38px social box (radius 4px, #f5f5f5, white on photos) with an X logo 18px.
  - Text cards: 32px below the header the quote 20px / 30px weight 500, 8px below the body 16px / 24px.
  - Bottom row: five gold stars (#f5a623, 21px, 4px gap) and the date 16px.
- Cards in order: Daniel Okafor, Head of Growth, "\"Launched a week early.\"" / "They planned every step, hit every date and handed over a CMS our marketers enjoy." 03/14/2026 · photo card Lena Hartmann, Founder, Atelier Nine, 02/27/2026, `https://images.pexels.com/photos/7471637/pexels-photo-7471637.jpeg?auto=compress&cs=tinysrgb&w=800` · Priya Raman, Product Lead, "\"Our best launch yet.\"" / "Velto turned a messy brief into a clear site, and sign-ups climbed in the first month." 02/09/2026 · photo card Marco Silva, CEO, Tidewell, 01/22/2026, `https://images.pexels.com/photos/31268616/pexels-photo-31268616.jpeg?auto=compress&cs=tinysrgb&w=800` · Sophie Laurent, Marketing Director, "\"Felt like our own team.\"" / "Weekly reviews kept us close to the work, and nothing came as a surprise at handover." 01/05/2026 · Kenji Arai, Operations Manager, "\"Booking forms that work.\"" / "The new site sends every request straight to our calendar. No more lost emails." 12/18/2025.
- Initials gradients: DO `#ff6a3d→#7a1d0f`, LH `#9aa4ad→#2f363c`, PR `#e2b07a→#6b4426`, MS `#7f8c5a→#2c3320`, SL `#b48cf0→#3c2466`, KA `#4fb3a9→#173f3b` (all 135deg).

## FAQ (`#faq`, black, sticky, padding 120px 0)

- `position: sticky; z-index: 0`. Its `top` is `min(0, viewport height − section height)` px, recomputed on resize and whenever its height changes (ResizeObserver), so the whole block is visible before the marquee slides over it.
- Head in white: label "FAQ", h2 "Questions we hear" / "before most projects.".
- Two columns, gap 16px. Left: five rows, 16px gap, each `background: rgba(255,255,255,.1); border-radius: 10px; padding: 20px`. Question 20px / 30px weight 500 with a 24px toggle circle (rgba(245,245,245,.1)) holding an 8×2px plus that flattens to a minus when open. Answer 16px / 24px #bababa, 16px top padding, opened with the same `grid-template-rows` transition (.4s). One open at a time, the first by default.
- Right: image 552×478, radius 16px: `https://images.pexels.com/photos/34520939/pexels-photo-34520939.jpeg?auto=compress&cs=tinysrgb&w=1000` (alt "Team discussing a project in a bright studio").
- Q&A: "How long does a website take?" / "Most sites launch in three to five weeks, depending on page count, content and review rounds." · "Do you offer support after launch?" / "Yes. Every project includes a month of fixes, and the retainer covers ongoing updates." · "Can you rework our current site?" / "We can redesign it in place or rebuild it, keeping your content, links and search rankings." · "Which tools do you build with?" / "We use no-code builders with a visual CMS, so your team can edit pages without code." · "How do we get started?" / "Book a short intro call. We send a scope and a fixed quote within two working days."

## Marquee and footer (`.after`, z-index 2, slides over the FAQ)

- Marquee: #f2f2f2 band, 244px tall, `overflow: hidden`, `aria-hidden`. A row of 8 words, gap 32px: "velto" 96px / 84px weight 700, letter-spacing -.055em, `<sup>®</sup>` at .5em, then "studio" in #bababa weight 600. The row moves with scroll: `translateX((bandTop − vh) × 0.42 px)` while the band is on screen.
- Footer: white, padding 63px 0 8px.
  - Top row (space-between, `.rv.s`): left, a 376×226 photo with a 14px top-right chamfer, `https://images.pexels.com/photos/7674644/pexels-photo-7674644.jpeg?auto=compress&cs=tinysrgb&w=800` (alt "Studio team around a worktable"); 18px below, the label "Start a conversation" (not uppercase) and, 62px after it, `hello@velto.example` 20px / 30px weight 500. Right, two columns 100px apart: "Navigation" (16px muted, 20px below) with Home, Work, Services, Process, Pricing (20px / 30px weight 500, 8px apart); "Social media" with X, Dribbble, Instagram, LinkedIn at weight 700. Links fade to .5 on hover.
  - 60px below, a 1px #ececec line and 24px under it: "©2026 Velto Studio. All rights reserved." 16px muted on the left; "Terms of Use" and "Privacy Policy" 16px weight 500, 64px apart, on the right.
  - 40px below: "Velto<sup>®</sup> Studio" 232px / .82, weight 700, letter-spacing -.06em, nowrap (`.rv.s`).

## Language (EN / 中文)

- The switch sits in the nav between the center pill and "Start a Project", and stays visible on phones (next to the burger).
- English is the default. The choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored on `<html lang>` as `en` or `zh-CN`. The pressed button gets `aria-pressed="true"`.
- `t(s)` returns the Chinese entry for an English string, or the string itself. Apply it to text nodes, `alt`, `aria-label`, `placeholder`, `title` and the document title. Switching back restores the English. After a switch, rebuild the typed heading characters from the translated `.src` text.
- Not translated: "velto", "velto® studio", "Velto", "Velto Studio", "VELTO", people's names, company names (Fernpoint, Atelier Nine, Tidewell), the chip names, initials, the email, X, Dribbble, Instagram and LinkedIn.
- Chinese type: Noto Sans SC through the font stack. Under `html[lang="zh-CN"]`, h2, the about paragraph and the why paragraph use letter-spacing 0 and line-height 1.3; the label gets letter-spacing .04em; the hero paragraph and work card text use `word-break: keep-all`.
- The dictionary must be exactly this:

```json
{
  "Velto Studio · Web Design Studio": "Velto Studio · 网站设计工作室",
  "Work": "作品",
  "Services": "服务",
  "Process": "流程",
  "Pricing": "价格",
  "Start a Project": "开始合作",
  "FAQ": "常见问题",
  "Independent studio for growing brands": "为成长型品牌服务的独立工作室",
  "We design and ship websites that help young brands look established, load fast and win customers.": "我们设计并上线网站，让年轻品牌看起来成熟可信，打开飞快，还能把访客变成客户。",
  "See Our Work": "看看作品",
  "Book an Intro": "预约沟通",
  "About Velto": "关于 Velto",
  "We partner with founders who want more than a template, pairing strategy, design and no-code builds into sites that keep working long after launch.": "我们和不满足于套模板的创始人合作，把策略、设计和无代码搭建合在一起，做出上线很久以后依然好用的网站。",
  "Say Hello": "打个招呼",
  "\"Velto rebuilt our site in three weeks. It finally looks like the company we are.\"": "「Velto 三周就重做了我们的网站，终于和我们公司本来的样子对上了。」",
  "Founder, Fernpoint": "Fernpoint 创始人",
  "Sites Launched": "个网站已上线",
  "Creative Lead, Velto Studio": "Velto Studio 创意总监",
  "Work that ships,": "做得出来的作品，",
  "and keeps performing.": "上线后也一直见效。",
  "Cycling Apparel Store": "骑行服饰网店",
  "A fast storefront for a cycling label, with product drops that sell out before lunch.": "给骑行服饰品牌做的轻快网店，新品上架不到中午就卖完。",
  "Transit Payments App": "公交支付应用",
  "A launch site for a contactless fare app, explaining pricing in three quiet steps.": "无接触乘车应用的发布页，三步讲清楚票价规则。",
  "Night Market Festival": "夜市节活动站",
  "An event site with live line-ups, ticket tiers and a map that works on a crowded phone.": "实时节目单、分档门票，人挤人时用手机也能看清的地图。",
  "Motorbike Rentals": "城市摩托租赁",
  "A booking flow for city bike rentals that cut checkout from six screens to two.": "城市摩托租赁的预订流程，结账从六屏缩到两屏。",
  "Mobility Research Lab": "出行研究实验室",
  "A research hub for an urban mobility lab, turning dense reports into readable stories.": "城市出行实验室的研究站，把厚重的报告改写成好读的故事。",
  "Focused services.": "服务不多，",
  "Built to last past launch.": "每项都经得起上线后的考验。",
  "Website Design": "网站设计",
  "UI/UX": "界面与体验",
  "Responsive": "响应式",
  "Accessibility": "无障碍",
  "Sites designed to be read, clicked and remembered on every screen.": "在任何屏幕上都好读、好点、让人记得住的网站。",
  "No-Code Builds": "无代码搭建",
  "CMS": "内容管理",
  "Animation": "动效",
  "Hosting": "托管",
  "Fast, editable sites your team can update without a developer.": "打开快、改起来方便，团队不找程序员也能自己更新。",
  "Automation": "自动化",
  "Forms": "表单",
  "Workflows": "工作流",
  "Integrations": "系统对接",
  "Leads, bookings and payments routed to the tools you already use.": "线索、预约和付款，自动送进你们已经在用的工具。",
  "Brand Identity": "品牌形象",
  "Logo": "标志",
  "Typography": "字体",
  "Guidelines": "规范",
  "A clear logo, type and colour system that holds together everywhere.": "一套清晰的标志、字体和配色，放在哪里都统一。",
  "SEO & Analytics": "搜索优化与数据",
  "Search": "搜索",
  "Tracking": "埋点",
  "Reporting": "报表",
  "Pages people can find, and numbers that show what is working.": "让页面被搜得到，也让数据告诉你什么在起作用。",
  "A simple four-step path": "简单四步，",
  "from first call to a site": "从第一次通话，",
  "your team can run alone.": "到团队能自己运营的网站。",
  "Get in Touch": "联系我们",
  "01 — Listen": "01 · 倾听",
  "We map your goals, audience and the pages that matter before drawing anything.": "动笔之前，先理清你的目标、受众和最重要的页面。",
  "02 — Design": "02 · 设计",
  "Wireframes become full designs, reviewed with you in short weekly loops.": "线框图细化成完整设计，每周和你过一轮。",
  "03 — Build": "03 · 搭建",
  "We build in no-code with tidy structure, fast loading and an easy CMS.": "用无代码搭建，结构清楚、加载快，后台好上手。",
  "04 — Launch": "04 · 上线",
  "We go live, train your team and stay on call for the first month.": "正式上线，培训你的团队，第一个月随叫随到。",
  "Why Velto": "为什么选 Velto",
  "A small team that": "一支小团队，",
  "acts like your own.": "用起来像自己人。",
  "Design and no-code under one roof means fewer handoffs, faster launches and a site your team can update without us.": "设计和无代码搭建在同一个团队里完成，交接更少，上线更快，网站以后你们自己就能更新。",
  "Clients Worldwide": "客户遍布全球",
  "14 Countries": "14 个国家",
  "Trusted by Growing Teams": "成长型团队的选择",
  "From seed-stage startups to established studios.": "从种子轮初创公司到成熟的工作室。",
  "Projects Launched": "上线项目",
  "Live sites for brands across nine industries.": "覆盖九个行业的品牌网站。",
  "Countries Served": "服务国家",
  "Clients from Lisbon to Singapore.": "客户从里斯本到新加坡。",
  "Years in Practice": "从业年数",
  "Building for the web since 2018.": "2018 年起专注做网站。",
  "Client Retention": "客户续约率",
  "Most clients come back for round two.": "大多数客户都会回来做第二期。",
  "Clear pricing for": "价格透明，",
  "every stage.": "每个阶段都有方案。",
  "One Website": "单个网站",
  "Single": "单次",
  "Website": "建站",
  "For startups that need one sharp site, designed and launched in weeks.": "适合需要一个好网站的初创公司，几周内设计并上线。",
  "From": "起价",
  "/ Site": "/ 站",
  "Remote, Worldwide": "远程协作，面向全球",
  "Ongoing Partner": "长期合作",
  "Monthly": "按月",
  "Retainer": "月度服务",
  "For growing teams that want new pages, tests and updates every month.": "适合每月都要加页面、做测试和更新的成长型团队。",
  "/ Month": "/ 月",
  "Testimonials": "客户评价",
  "Kind words from": "合作过的团队，",
  "teams we build for.": "这样说我们。",
  "Head of Growth": "增长负责人",
  "\"Launched a week early.\"": "「提前一周上线。」",
  "They planned every step, hit every date and handed over a CMS our marketers enjoy.": "每一步都有计划，每个日期都守住了，交付的后台连市场部都用得顺手。",
  "Founder, Atelier Nine": "Atelier Nine 创始人",
  "Product Lead": "产品负责人",
  "\"Our best launch yet.\"": "「我们最成功的一次发布。」",
  "Velto turned a messy brief into a clear site, and sign-ups climbed in the first month.": "Velto 把一份零散的需求做成了清晰的网站，第一个月注册量就上来了。",
  "CEO, Tidewell": "Tidewell 首席执行官",
  "Marketing Director": "市场总监",
  "\"Felt like our own team.\"": "「就像自己的团队。」",
  "Weekly reviews kept us close to the work, and nothing came as a surprise at handover.": "每周评审让我们一直了解进度，交付时没有任何意外。",
  "Operations Manager": "运营经理",
  "\"Booking forms that work.\"": "「预约表单终于好用了。」",
  "The new site sends every request straight to our calendar. No more lost emails.": "新网站把每个预约直接送进日历，再也不会漏掉邮件。",
  "Questions we hear": "开始合作之前，",
  "before most projects.": "大家常问这些。",
  "How long does a website take?": "做一个网站要多久？",
  "Most sites launch in three to five weeks, depending on page count, content and review rounds.": "多数网站三到五周上线，具体看页面数量、内容和评审轮次。",
  "Do you offer support after launch?": "上线后还提供支持吗？",
  "Yes. Every project includes a month of fixes, and the retainer covers ongoing updates.": "提供。每个项目都含一个月的修改期，月度服务覆盖后续更新。",
  "Can you rework our current site?": "能改造我们现有的网站吗？",
  "We can redesign it in place or rebuild it, keeping your content, links and search rankings.": "可以在原站上改版，也可以重建，内容、链接和搜索排名都会保留。",
  "Which tools do you build with?": "你们用什么工具搭建？",
  "We use no-code builders with a visual CMS, so your team can edit pages without code.": "我们用带可视化后台的无代码工具，团队不写代码也能改页面。",
  "How do we get started?": "怎么开始合作？",
  "Book a short intro call. We send a scope and a fixed quote within two working days.": "先约一次简短通话，两个工作日内我们发来范围说明和固定报价。",
  "Start a conversation": "聊聊你的项目",
  "Navigation": "导航",
  "Home": "首页",
  "Social media": "社交媒体",
  "©2026 Velto Studio. All rights reserved.": "©2026 Velto Studio 保留所有权利。",
  "Terms of Use": "使用条款",
  "Privacy Policy": "隐私政策",
  "Velto Studio home": "Velto Studio 首页",
  "Main": "主导航",
  "Language": "语言",
  "Open menu": "打开菜单",
  "Portrait of Clara Voss": "Clara Voss 的肖像",
  "Cyclist riding through a blurred city street": "骑车人穿过动态模糊的城市街道",
  "Red train passing a station platform": "红色列车驶过站台",
  "Woman on a night street with blurred traffic": "夜晚街头的女子，身后车流模糊",
  "Black and white motorbike in motion": "行驶中的摩托车，黑白照片",
  "Car blurred on a grey street": "灰色街道上模糊的汽车",
  "Designers reviewing a layout on a monitor": "设计师对着显示器讨论版面",
  "Team working on laptops": "团队用笔记本电脑工作",
  "Designer working at a laptop": "设计师在笔记本电脑前工作",
  "Type and colour cards on a table": "桌上的字体和色卡",
  "Team reviewing results together": "团队一起查看成果",
  "Studio team talking around a table": "工作室团队围桌交谈",
  "Ask about the single website plan": "咨询单站方案",
  "Ask about the studio retainer": "咨询月度服务",
  "Portrait of Lena Hartmann": "Lena Hartmann 的肖像",
  "Portrait of Marco Silva": "Marco Silva 的肖像",
  "Team discussing a project in a bright studio": "团队在明亮的工作室讨论项目",
  "Studio team around a worktable": "工作室团队围在工作台旁"
}
```

## Interaction

- **Accordions:** services and FAQ each keep one row open; clicking the open row closes it. Links inside a row do not toggle it.
- **Burger (phones):** toggles a black drawer under the 76px nav (links Work, Services, Process, Pricing, FAQ, 22px weight 500, 1px rgba white .1 dividers) and `aria-expanded`. Tapping a link closes it.
- **Scroll frame:** one `requestAnimationFrame`-throttled scroll handler runs the card stack scale, the process fan and the marquee offset.
- **Hovers:** listed per element above. Arrow circles turn red and the arrow turns 45°.

## Load

- Nothing animates on load except the hero ticker, the ticker lines and the video. Everything below the hero waits for its reveal.

## Responsive

- **≤1199px:** h1 12.4vw. Ticker window 380px. Nav gap 28px. About stacks (label above the copy, 24px gap). Work card text starts 32px from the left. Service grid `180px 1fr 30px`. Why grid `1fr 1fr`; the white card stacks its stat card below and the stat card is full width.
- **≤809px (390×844 reference):**
  - h2 28px / 33.6px, letter-spacing -.7px; heads 36px above content.
  - Nav: fixed, black, 76px; center pill and "Start a Project" hidden; logo 26px; switch 36px tall (buttons 38px, 13px); a 44px burger with two 22×2px bars.
  - Hero: auto height, min 821px; padding 86px 20px 40px. Tagline and h1 in flow; h1 58px, wraps. Bottom row stacks with 70px above it; paragraph full width; buttons stacked, left aligned, 14px gap. The ticker stops and shows the first two groups as a 2×2 grid of 115px tiles (10px gap), no progress rows, tile caption 18px.
  - About: frame padding 48px 20px 40px, frame lines from 20px, no "+" marks or ticks. Paragraph 25px / 30px. Cards stack full width (min 240px).
  - Work: cards 320px tall, sticky `top: i × 30px`, number 28px at 12px, text 12px from the edges, title 22px / 26px, text 15px / 22px.
  - Services: rows `grid-template-columns: 1fr 1fr 24px`, padding 12px, radius 16px; number 40px / 44px spans the first two columns, plus in the third; title 22px; tags 8px apart; body stacks with a 150px image; the open row has 44px bottom padding.
  - Process: not pinned, auto height, padding 80px 0; head stacks; cards 1 column, 12px gap, min 136px, title 18px with 40px above; the ghost band is 60px.
  - Why: 1 column, 28px gap; photo 340px; paragraph 22px / 26px; the card's button is full width.
  - Pricing: 1 column; small title 22px, big title 28px, price pill 64px tall with a 28px price.
  - Testimonials: no animation; cards stack in a column (12px gap, the copies hidden), text cards auto height (min 210px), photo cards 210px.
  - FAQ: not sticky, padding 80px 0, 1 column, questions 17px / 24px, image 240px.
  - Marquee 100px, words 44px. Footer stacks; photo full width 200px; columns spread to both edges (social right aligned); bottom bar stacks; wordmark 17.6vw.
- The page never scrolls sideways (`overflow-x: clip` on html and body).

## Reduced motion / fallback

`@media (prefers-reduced-motion: reduce)`: the ticker, the testimonial track and the line fills stop; `.rv` and `.ch` show at full opacity with no transform; card scaling, the process fan and the marquee offset are skipped; the stat card does not rotate.

## Design constraints

- Use only these colors: #000000, #ffffff, #f2f2f2, #ff1a05, #e7e7e7, #bababa, #f5f5f5, #e2e2e2, #b9b9b9, #ececec, #666666, rgba(0,0,0,.8), white at .08 / .1 / .12 / .2 / .3 / .5 / .75, black shades at .2 / .3 / .5, the gold #f5a623 for testimonial stars and the initials gradients listed above.
- Red #ff1a05 is the only accent. It marks the "✦" labels, frame ticks, the square button strip, pricing dots, about stars and arrow hovers. No other accent colour.
- One family: Inter at 400, 500, 600 and 700. Headings are 700; card titles and large paragraphs are 500.
- Black and light sections alternate as listed: hero black, about/work light, services black, process/why/pricing/testimonials light, FAQ black, marquee light, footer white.
- Corners: 16px on photos and cards, 20px on service rows, 10px on FAQ rows, 47px on pills. The about cards, process cards and footer photo use chamfers instead of radii.
- No drop shadows except the chips' `0 0 3px rgba(0,0,0,.06)` and the inset shade on photo testimonials. No gradients except the testimonial edge fades and the initials circles.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)

- 1440: black first screen with drifting white smoke, a glass pill nav, "velto® studio" at 162px, and the photo ticker drifting left at bottom right.
- Scrolling, the about section slides up over the still hero. Headings type in letter by letter.
- The five work cards pin on top of each other and the lower ones shrink to 95 / 90 / 85 / 80 %.
- Services is black with huge faint numbers; the first row is open with a photo and a white "Start a Project" pill.
- Process pins while its four cards rotate from a fan into a straight row, with a faint white "VELTO" behind them.
- The stat card rotates every 3.5s and counts up; the pricing cards fly in from the lower corners; the testimonial track drifts and pauses on hover.
- The black FAQ stays put while the marquee and white footer slide over it; the marquee moves with scroll; the footer ends in a 232px "Velto® Studio".
- 中文: every visible string, alt and aria-label switches (names, brand and chips stay English); typed headings retype in Chinese.
- 390: fixed black nav with the switch and burger, stacked hero buttons, a 2×2 tile grid, stacked cards, no horizontal scroll.
- Content: no real brands, logos or domains.
