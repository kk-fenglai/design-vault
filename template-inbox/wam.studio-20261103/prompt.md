Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a white architecture-studio site built from saturated colour bars: a bar monogram hero, a 17-slide project slider, overlapping colour-block project features, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these exact Google Fonts stylesheets:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;600&display=swap`
`https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-ink: #000000;
  --color-muted: #bebebe;
  --color-mist: #ececec;
  --color-sage: #77ad85;
  --color-forest: #2c5e2e;
  --color-lagoon: #00abbe;
  --color-blush: #d47182;
  --color-signal: #e9242a;
  --color-oxblood: #652d30;
  --color-rust: #d36d27;
  --color-ember: #ec7d2e;
  --color-sun: #fcd12e;
  --color-cobalt: #0067a0;
  --color-plum: #7a5fa0;
}
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.3 !important; }
html[lang="zh-CN"] h2 { word-break: keep-all; }
```

2. Custom CSS Effects:
Add this exact CSS. `.bar` places a colour bar on a CSS grid from CSS variables (`--c` / `--r` from 768px up, `--mc` / `--mr` below 768px, falling back to `--c` / `--r`). `.grow` is the hero entrance, `.rise` is the scroll reveal for bars, `.fade` is the scroll reveal for project photos.
```css
.bar { grid-column: var(--mc, var(--c)); grid-row: var(--mr, var(--r)); }
@media (min-width: 768px) { .bar { grid-column: var(--c); grid-row: var(--r); } }
@keyframes bar-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.grow { transform-origin: top; animation: bar-grow 1s cubic-bezier(0.215, 0.61, 0.355, 1) both; }
.rise { transform-origin: top; transform: scaleY(0); transition: transform 1s cubic-bezier(0.215, 0.61, 0.355, 1); }
.rise.in { transform: scaleY(1); }
.fade { opacity: 0; transition: opacity 1s ease; }
.fade.in { opacity: 1; }
.slider-track { transition: transform 0.9s cubic-bezier(0.215, 0.61, 0.355, 1); }
.lang-btn { padding: 2px 6px; border-radius: 2px; font-size: 12px; line-height: 16px; color: #bebebe; transition: color 0.3s ease; }
.lang-btn[aria-pressed="true"] { color: #000000; }
.lang-btn:hover { color: #000000; }
@media (prefers-reduced-motion: reduce) {
  .grow { animation: none; }
  .rise, .rise.in { transform: none; transition: none; }
  .fade { opacity: 1; transition: none; }
  .slider-track { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- Render a fixed `<header>` (section 5) and then a `<main>` with exactly these classes: `relative bg-background pt-16 text-ink font-sans`. The `<main>` holds every section below as a direct child, in this exact order: Hero Mark, Hero, Statement, Project Slider, Tagline, Practice Label, Colour Stair, Practice, Projects Label, Colour Lintel, Feature One, Colour Ticks, Feature Two, Feature Three, Feature Four, Newsletter, Award. The `<footer>` follows `<main>`.
- No background image or video. The page background is plain `#ffffff`.
- Scroll reveal: every element with class `rise` or `fade` gets the class `in` when it enters the viewport (IntersectionObserver, `rootMargin: "0px 0px -80px 0px"`, once). In React keep this as one `useEffect` in `App` that observes `document.querySelectorAll(".rise, .fade")`.
- Every bar below is a `<div>` with class `bar` plus its colour class `bg-{token}` and an inline `style` holding the CSS variables listed for it. A bar list written as `token c / r` means `style={{ "--c": "c", "--r": "r" }}`; `| mc / mr` adds `"--mc"` and `"--mr"`.

4. Content Wrapper:
Every section uses the same inner container: `mx-auto w-full max-w-[1370px] px-4 md:w-[calc(100%-70px)] md:px-0 min-[1536px]:max-w-[calc(100%-70px)]` (1370px wide at 1440px, centred; from 768px up it is never closer than 35px to either side of the window, and from 1536px up it widens to the full width minus those 35px gutters). No section has a background colour other than white; no borders and no dividers between sections.

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 h-16 bg-background`
- Animation: none (no entrance, no scroll change).
- Layout: inner container plus `flex h-16 items-center justify-between`.
- Content:
  - Logo link (`href="#top"`, `aria-label="Helm North home"`, `flex items-center gap-2`): this exact SVG `<svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true"><rect x="0" y="0" width="3" height="16" fill="#000"/><rect x="3" y="6" width="3" height="4" fill="#000"/><rect x="6" y="0" width="3" height="16" fill="#000"/><rect x="11" y="0" width="3" height="16" fill="#000"/><rect x="14" y="2" width="1" height="7" fill="#000"/><rect x="15" y="7" width="1" height="7" fill="#000"/><rect x="16" y="0" width="3" height="16" fill="#000"/></svg>` followed by the wordmark "HELM NORTH" (`text-[13px] font-semibold uppercase leading-none tracking-[0.04em]`).
  - Right group (`flex items-center gap-5`):
    - Language switch: `<div role="group" aria-label="Language" class="flex items-center">` with two `<button type="button" class="lang-btn" data-lang="en|zh">` reading "EN" and "中文"; the active one has `aria-pressed="true"`.
    - Search link: `<a href="#search" aria-label="Search">` with lucide `Search size={18} strokeWidth={1.75}`.
    - Index button: `<button type="button" aria-label="Studio index">` with lucide `AlignJustify size={20} strokeWidth={1.75}`; it opens the Index overlay.
  - Index overlay (rendered only while open): `fixed inset-0 z-[60] bg-background`, inner container `pt-24`; a close button top-right at `absolute right-4 top-5 md:right-[35px]` with `aria-label="Close index"` and lucide `X size={22}`; a `<nav>` list (`flex flex-col gap-2`) of links Work, Practice, People, News, Careers, Contact, each `text-[40px] leading-[48px] md:text-[80px] md:leading-[80px] text-ink hover:text-muted transition-colors duration-300`. Clicking a link or pressing Escape closes it.
- Below `md` the header stays the same (logo, language switch, search, index button).

6. Hero Mark (`<section id="top">`, 571px at desktop):
- Container: `pt-4 pb-16` with the inner container.
- Animation: entrance only. Every bar has class `grow`, with `animation-delay` = index × 0.06s (0s, 0.06s … 0.78s). No hover.
- Layout: `grid grid-cols-[repeat(30,minmax(0,1fr))] grid-rows-[repeat(7,40px)] md:grid-rows-[repeat(7,70px)]` (30 equal columns, no gap).
- Content: 14 bars, in this order (`token c / r`): sage `1 / span 3` / `1 / span 5`; forest `1 / span 3` / `6 / span 2`; lagoon `4 / span 2` / `3 / span 2`; blush `6 / span 3` / `1 / span 2`; signal `6 / span 3` / `3 / span 5`; oxblood `11 / span 3` / `1 / span 7`; rust `14 / span 1` / `2 / span 3`; rust `15 / span 1` / `4 / span 3`; sun `16 / span 3` / `1 / span 4`; ember `16 / span 3` / `5 / span 3`; blush `21 / span 3` / `1 / span 2`; cobalt `21 / span 3` / `3 / span 5`; lagoon `26 / span 5` / `1 / span 2`; oxblood `26 / span 5` / `3 / span 5`. Together they read as a bar-built "H", "N" and two stripes. The bars have square corners.

7. Hero (`<section>`, 900px at desktop):
- Container: `pt-[18px] pb-[70px]` with the inner container.
- Animation: the grey mark below the headline moves with scroll: `translateY = scrollY × -0.12px` (React: `useScroll` + `useTransform(scrollY, v => v * -0.12)` on a `motion.div`, preview: `transform: translateY(...)` updated in a passive scroll listener, initial value `translateY(0px)`). The grey mark carries `transition: transform 1.4s cubic-bezier(0.215, 0.61, 0.355, 1)` so it trails the scroll. No entrance, no hover.
- Layout: block; headline, then the grey mark with `mt-5`.
- Content:
  - `<h1 class="display text-[30px] leading-[30px] md:text-[92px] md:leading-[92px] font-normal">`: "Ground for what comes next"
  - Grey mark: `grid grid-cols-[repeat(30,minmax(0,1fr))] grid-rows-[repeat(7,56px)] md:grid-rows-[repeat(7,100px)]` with 9 `bg-mist` bars (`c / r`): `1 / span 3` / `1 / span 7`; `4 / span 2` / `3 / span 2`; `6 / span 3` / `1 / span 7`; `11 / span 3` / `1 / span 7`; `14 / span 1` / `2 / span 3`; `15 / span 1` / `4 / span 3`; `16 / span 3` / `1 / span 7`; `21 / span 3` / `1 / span 7`; `26 / span 5` / `1 / span 7`.

8. Statement (`<section>`, 720px at desktop):
- Container: `pt-20 pb-[116px]` with the inner container; on mobile `pt-12 pb-16`.
- Animation: none.
- Layout: block (no flex, no grid).
- Content:
  - Word stack (`display text-[32px] leading-[36px] md:text-[55px] md:leading-[60px]`): a `<div>` "built on", then a `<div>` holding `<span>Shared</span>` and `<span class="ml-[18vw] md:ml-[300px]">Ground</span>`.
  - `<p class="mt-16 md:mt-20 max-w-[1290px] text-[24px] leading-[30px] md:text-[55px] md:leading-[66px]">`: "Sixty years of practice have taught us that nothing worth building is built alone. Design is a conversation, not a handoff, and the best rooms come from many voices. Together, we make room."

9. Project Slider (`<section>`, about 800px at desktop):
- Container: `<section id="work" class="pt-8 md:pt-[60px]">`; inside it the inner container plus `relative`.
- Animation: the track slides with the `.slider-track` transition (`transform 0.9s cubic-bezier(0.215, 0.61, 0.355, 1)`), `translateX(-index × 100%)`. Each slide photo has class `fade` (it fades in the first time it is scrolled or slid into view). No autoplay, no entrance.
- Layout: four colour ticks sit in the band above the photo (`absolute top-[-32px] h-8 md:top-[-60px] md:h-[60px]`, percentages of the container): lagoon `left-0 w-[35.9%]`, oxblood `left-[35.9%] w-[10.5%]`, blush `left-[53.6%] w-[10.5%]`, forest `left-[64.1%] w-[17.9%]`. Below them a viewport `overflow-hidden` holds the track `slider-track flex`; each of the 17 slides is `w-full shrink-0` and contains one `<img class="fade block h-[240px] w-full object-cover md:h-[700px] cursor-pointer" loading="lazy">` (the first image without `loading="lazy"`). Clicking the photo goes to the next slide; after slide 17 it returns to slide 1.
- Under the viewport a row `relative mt-3 h-7 text-[12px] leading-7`: on the left the active project name (all 17 names rendered, only the active one visible, the others `hidden`), on the right a `<small class="absolute right-0 top-0 text-[12px]">` counter "01 / 17" (two digits) preceded inside the same row by two buttons at `absolute right-[72px] top-0 flex gap-1`: `aria-label="Previous project"` with lucide `ArrowLeft size={14}` and `aria-label="Next project"` with lucide `ArrowRight size={14}`, both `rounded-[2px] p-1 text-ink hover:text-muted transition-colors`.
- Slides (image URL must be exactly this URL → project name):
  1. `https://picsum.photos/id/1031/1600/820` → "Tidewater Library"
  2. `https://picsum.photos/id/1048/1600/820` → "Meridian Exchange Tower"
  3. `https://picsum.photos/id/1076/1600/820` → "Copperline Offices"
  4. `https://picsum.photos/id/1081/1600/820` → "Stepwell Gallery"
  5. `https://picsum.photos/id/508/1600/820` → "Lantern Hall Chapel"
  6. `https://picsum.photos/id/620/1600/820` → "Fjord Cycle Bridge"
  7. `https://picsum.photos/id/621/1600/820` → "Southgate Interchange"
  8. `https://picsum.photos/id/622/1600/820` → "Seabright Residences"
  9. `https://picsum.photos/id/887/1600/820` → "Parkside Housing Block"
  10. `https://picsum.photos/id/893/1600/820` → "Weave Pavilion"
  11. `https://picsum.photos/id/942/1600/820` → "Sail Hall"
  12. `https://picsum.photos/id/948/1600/820` → "Grid House Tower"
  13. `https://picsum.photos/id/949/1600/820` → "Rotunda Museum"
  14. `https://picsum.photos/id/953/1600/820` → "Courtyard Apartments"
  15. `https://picsum.photos/id/546/1600/820` → "Old Granary Refit"
  16. `https://picsum.photos/id/983/1600/820` → "Blackline Towers"
  17. `https://picsum.photos/id/972/1600/820` → "Fogbank Plaza"
  Each image's `alt` is its project name.

10. Tagline (`<section>`, 235px at desktop):
- Container: `pt-10 pb-6` with the inner container.
- Animation: none.
- Content: `<p class="display text-[28px] leading-[32px] md:text-[55px] md:leading-[66px]">` with two lines: "Buildings are the frame." `<br>` "People are the picture." Then a link `<a href="#work" class="mt-2 inline-block text-[20px] leading-[30px] text-muted hover:text-ink transition-colors duration-300">`: "See all projects".

11. Practice Label (`<section class="hidden md:block">`, 144px):
- Container: `py-[60px]` with the inner container. Animation: none.
- Content: one line `text-[18px] leading-6 text-muted`: "02 — Practice".

12. Colour Stair (`<section class="hidden md:block">`, 432px):
- Container: inner container plus `relative h-[432px]`. Animation: none.
- Content: five bars, absolutely positioned, each `h-[72px]`, stepping down left to right: rust `left-0 top-0 w-[10.5%]`; lagoon `left-[17.9%] top-[90px] w-[22.4%]`; sun `left-[46.4%] top-[180px] w-[10.5%]`; blush `left-[64.1%] top-[270px] w-[10.5%]`; forest `left-[82%] top-[360px] w-[18%]`.

13. Practice (`<section class="relative md:grid">`): two layers that overlap from 768px up (both `md:[grid-area:1/1]`) and stack below 768px.
- Layer A, art: `<div class="md:self-start md:[grid-area:1/1]">` holding the inner container plus `grid h-[420px] grid-cols-8 grid-rows-6 md:h-[821px] md:grid-cols-[repeat(17,minmax(0,1fr))] md:grid-rows-[repeat(11,minmax(0,1fr))]`. Animation: every bar has class `rise` (scaleY 0 → 1 when in view, 1s `cubic-bezier(0.215, 0.61, 0.355, 1)`), delays 0s / 0.1s / 0.2s / 0.3s. Bars (`token c / r | mc / mr`): rust `1 / span 2` / `1 / span 9` | `1 / span 2` / `1 / span 5`; lagoon `4 / span 3` / `1 / span 2` | `4 / span 3` / `1 / span 1`; sage `4 / span 2` / `3 / span 7` | `4 / span 2` / `2 / span 4`; sun `1 / span 6` / `10 / span 2` | `1 / span 6` / `6 / span 1`.
- Layer B, text (`<div class="relative mt-12 md:mt-[108px] md:[grid-area:1/1]">`): inner container; content column `md:ml-[57.5%] md:max-w-[580px]`, `pb-10`. Animation: none.
  - `<h2 class="display text-[40px] leading-[40px] md:text-[80px] md:leading-[80px] font-normal">`: "No room is drawn alone"
  - `<p class="mt-4 text-[18px] leading-[24px] md:mt-6 md:text-[30px] md:leading-[39px]">`: "Design isn't a solo act. We sit with the people who will use a place long before we draw a single line."
  - Link `<a href="#studio" class="mt-1 inline-block text-[18px] leading-[24px] md:text-[30px] md:leading-[39px] text-muted hover:text-ink transition-colors duration-300">`: "Meet the studio"
  - Second block with `mt-20 md:mt-[150px]`: `<h2>` (same classes) "Where craft meets climate"; `<p>` (same classes) "We work where culture, low-carbon construction and new tools overlap. Weaving them together, each project gives something back to the street, the city and the people around it."; link (same classes, `href="#approach"`) "How we work".

14. Projects Label (`<section class="hidden md:block">`, 216px):
- Container: `pt-[96px] pb-[96px]` with the inner container. Animation: none.
- Content: `text-[18px] leading-6 text-muted`: "03 — Projects".

15. Colour Lintel (`<section class="hidden md:block">`, 360px):
- Container: inner container plus `relative h-[360px]`. Animation: none.
- Content: three bars at the bottom edge (`absolute bottom-0 h-[72px]`): cobalt `left-[35.9%] w-[5.8%]`, forest `left-[41.7%] w-[39.7%]`, blush `left-0 w-[10.5%] h-[144px]`.

16. Feature One (`<section class="relative md:grid">`): two layers overlapping from 768px up (both `md:[grid-area:1/1]`), stacked below.
- Layer A, art: `<div class="md:self-start md:[grid-area:1/1]">` holding the inner container plus `grid h-[520px] grid-cols-[repeat(14,minmax(0,1fr))] grid-rows-8 md:h-[906px] md:grid-cols-[repeat(17,minmax(0,1fr))] md:grid-rows-[repeat(12,minmax(0,1fr))]`. Animation: bars have class `rise`, delays 0s–0.4s in 0.1s steps. Bars: signal `3 / span 2` / `1 / span 1` | `1 / span 3` / `1 / span 2`; rust `8 / span 5` / `1 / span 1` | `6 / span 6` / `1 / span 1`; lagoon `16 / span 2` / `1 / span 6` | `12 / span 3` / `1 / span 6`; cobalt `8 / span 2` / `10 / span 2` | `6 / span 3` / `5 / span 4`; sun `1 / span 2` / `10 / span 3` | `1 / span 3` / `4 / span 5`.
- Layer B, card (`<a href="#saltmarsh" class="group relative block pt-6 pb-10 md:pt-[46px] md:pb-[90px] md:[grid-area:1/1]">`) holding the inner container.
  - Photo frame `overflow-hidden md:w-[92.7%] aspect-[4/3] md:aspect-[1270/714] bg-mist`, holding `<img class="fade h-full w-full object-cover" loading="lazy">` with src `https://picsum.photos/id/951/1600/900` (must be exactly this URL), alt "Striped red and yellow facade".
  - Title `<div class="display relative mt-6 max-w-[1270px] text-[24px] leading-[28px] md:text-[55px] md:leading-[60px]">`: "Saltmarsh Commons is named Public Building of the Year at the Coastal Design Awards"
  - "Read more" (`<span class="mt-2 block text-[18px] leading-6 md:text-[20px] md:leading-[30px] text-muted group-hover:text-ink transition-colors duration-300">`).

17. Colour Ticks (`<section class="hidden md:block">`, 144px):
- Container: inner container plus `relative h-[144px]`. Animation: none.
- Content: three bars `absolute top-0 h-9`: signal `left-[17.9%] w-[5.8%]`, sun `left-[46.4%] w-[5.8%]`, oxblood `left-[70.8%] w-[5.8%]`.

18. Feature Two (`<section>`):
- Container: inner container plus `relative pt-10 pb-24 md:pt-[72px] md:pb-[220px]`. Animation: photo has `fade`. No hover beyond the link.
- Decoration (absolute bars, square corners): blush `left-0 top-0 h-8 w-[30%] md:h-[72px] md:w-[17.9%]`; signal `left-[30%] top-0 h-3 w-[10%] md:left-[17.9%] md:h-[26px] md:w-[5.8%]`; rust `left-[55%] top-0 h-3 w-[30%] md:left-[46.4%] md:h-[26px] md:w-[32.6%]`; and behind the title, sun `hidden md:block md:left-[17.9%] md:w-[5.8%] md:h-[120px]` and blush `hidden md:block md:left-[29%] md:w-[10.5%] md:h-[120px]`, both positioned with `md:top-[calc(72px+633px+20px)]`.
- Content (`<a href="#kauri-lane" class="group relative block md:ml-[17.9%]">`): photo frame `overflow-hidden aspect-[4/3] md:aspect-[1125/633] bg-mist` with `<img class="fade h-full w-full object-cover" loading="lazy">` src `https://picsum.photos/id/625/1600/900` (must be exactly this URL), alt "Dining room with timber table"; title `display relative mt-6 text-[24px] leading-[28px] md:text-[55px] md:leading-[60px]`: "Rooted in place — the Kauri Lane co-op sets a new standard for shared courtyards, timber and quiet streets."; link line (`mt-2 block text-[18px] leading-6 md:text-[20px] md:leading-[30px] text-muted group-hover:text-ink transition-colors duration-300`): "View project".

19. Feature Three (`<section>`):
- Container: inner container plus `relative pt-10 pb-24 md:pt-[46px] md:pb-[220px]`. Animation: photo has `fade`.
- Decoration: blush bar `absolute left-[35.9%] top-0 h-3 w-[10%] md:h-[46px] md:w-[5.8%]`.
- Content (`<a href="#hill-house" class="group relative block md:w-[92.7%]">`): photo frame `overflow-hidden aspect-[4/3] md:aspect-[1270/714] bg-mist` with `<img class="fade h-full w-full object-cover" loading="lazy">` src `https://picsum.photos/id/947/1600/900` (must be exactly this URL), alt "Whitewashed house above the sea"; title (`display mt-6 text-[24px] leading-[28px] md:text-[55px] md:leading-[60px]`): "It had to belong to the hill — in conversation with Mara Ellis and Theo Brandt"; link line (same classes as Feature Two): "Read more".

20. Feature Four (`<section>`):
- Container: inner container plus `relative pt-10 pb-24 md:pt-[72px] md:pb-[200px]`. Animation: photo has `fade`.
- Decoration: plum `absolute left-0 top-0 h-8 w-[30%] md:h-[72px] md:w-[17.9%]`; rust `absolute left-0 top-8 bottom-24 w-[12%] md:top-[72px] md:bottom-[260px] md:w-[10.5%]`; ticks `absolute top-0 h-3 md:h-[26px]`: sun `left-[30%] w-[10%] md:left-[17.9%] md:w-[10.5%]`, lagoon `left-[46%] w-[10%] md:left-[35.9%] md:w-[10.5%]`, ember `left-[62%] w-[38%] md:left-[46.4%] md:w-[53.6%]`.
- Content (`<a href="#light-touch" class="group relative block ml-[16%] md:ml-[17.9%]">`): photo frame `overflow-hidden aspect-[4/3] md:aspect-[1125/633] bg-mist` with `<img class="fade h-full w-full object-cover" loading="lazy">` src `https://picsum.photos/id/954/1600/900` (must be exactly this URL), alt "Stair seen through a slot window"; title (`display mt-6 text-[24px] leading-[28px] md:text-[55px] md:leading-[60px]`): "Our ‘Light Touch’ handbook lays out a practical path to lower-carbon buildings, one decision at a time."; link line: "Read more".

21. Newsletter (`<section id="subscribe">`):
- Container: inner container plus `pt-6 pb-24 md:pb-[200px]`. Animation: none.
- Content: `<p class="display text-[32px] leading-[36px] md:text-[55px] md:leading-[60px]">` "Good news, once a month"; under it a `<button type="button" class="display text-left text-[32px] leading-[36px] md:text-[55px] md:leading-[60px] text-muted hover:text-ink transition-colors duration-300">` "Subscribe". Clicking it reveals (instead of the button) a form `mt-4 flex max-w-[520px] items-end gap-4 border-b border-ink pb-2` with `<input type="email" required placeholder="Your email" class="flex-1 bg-transparent text-[20px] leading-[30px] outline-none rounded-[2px]">` and a submit `<button class="text-[20px] leading-[30px] hover:text-muted transition-colors">` "Send". Submitting does not send anything; it replaces the form with the line "Thanks — see you next month." (`mt-4 text-[20px] leading-[30px] text-muted`).

22. Award (`<section class="relative">`):
- Container: inner container plus `relative pb-24 md:min-h-[900px] md:pb-[160px]`.
- Animation: art bars have `rise` (delays 0s–0.3s); news photo has `fade`.
- Art: `grid h-[300px] grid-cols-8 grid-rows-6 md:mt-[260px] md:h-[432px] md:w-[34.4%] md:grid-cols-[repeat(6,minmax(0,1fr))]` with bars: blush `1 / span 5` / `1 / span 1`; oxblood `1 / span 2` / `2 / span 5`; lagoon `4 / span 2` / `2 / span 4`; sun `4 / span 3` / `6 / span 1`. (Below 768px use `| mc / mr`: blush `1 / span 6` / `1 / span 1`; oxblood `1 / span 2` / `2 / span 5`; lagoon `5 / span 2` / `2 / span 4`; sun `5 / span 4` / `6 / span 1`.)
- Statement: `<p class="display relative mt-6 text-[28px] leading-[32px] md:absolute md:left-[5%] md:top-[630px] md:mt-0 md:max-w-[1100px] md:text-[55px] md:leading-[60px]">`: "Named one of the ten most inventive studios in the region by Studio Quarterly."
- News card (`<a href="#harbour-pavilion" class="group mt-10 block md:absolute md:right-0 md:top-0 md:mt-0 md:w-[min(480px,65.6%_-_12px)]">`): photo frame `overflow-hidden aspect-[16/9] md:aspect-[480/360] bg-mist` with `<img class="fade h-full w-full object-cover" loading="lazy">` src `https://picsum.photos/id/1054/960/720` (must be exactly this URL), alt "Weathered concrete facade with windows"; `<h3 class="mt-4 text-[22px] leading-[28px] md:text-[30px] md:leading-[33px] font-normal group-hover:text-muted transition-colors duration-300">` "Harbour Pavilion takes gold at the Timber Design Awards"; `<p class="mt-3 text-[14px] leading-[18px] md:text-[18px] md:leading-[22px]">` "The pavilion was recognised for its glulam canopy and its open edge to the waterfront promenade, a first for the district."

23. The Footer (`<footer>`):
- Container: inner container plus `relative pt-16 pb-6 md:pt-[120px]`. Animation: none.
- Layout: `md:grid md:grid-cols-[repeat(30,minmax(0,1fr))] md:grid-rows-[72px_72px_120px_72px_72px]` grey slab art on the left, link column on the right, legal line at the bottom.
- Content:
  - Grey slabs (`bg-mist`, `hidden md:block`, `bar` with `--c` / `--r`): `1 / span 13` / `1 / span 1`; `1 / span 3` / `4 / span 2`; `6 / span 8` / `4 / span 2`; `16 / span 3` / `4 / span 2`; `21 / span 3` / `4 / span 2`.
  - Link column (`md:col-[21/span_10] md:row-[1/span_3]`, `text-[24px] leading-[30px] md:text-[30px] md:leading-[39px]`): "Follow" (`text-muted`), "Instagram" link, "LinkedIn" link (both `hover:text-muted transition-colors duration-300`), then with `mt-6` the link "Subscribe for updates" (`href="#subscribe"`).
  - Legal line (`mt-12 md:mt-0 md:col-[21/span_10] md:row-[5] md:self-end flex flex-wrap gap-x-5 gap-y-1 text-[12px] leading-[26px]`): "Privacy Statement", "Studio Policies" (links, `hover:text-muted transition-colors`), "© 2026 Helm North".

24. Language (EN / 中文):
- The switch lives in the header right group (section 5) and is visible at every width. Default language is `en`. The choice is stored in `localStorage.lang` (read and write inside try/catch) and the `<html lang>` attribute is set to `en` or `zh-CN`; `document.title` switches between "Helm North — Architects" and "Helm North — 建筑事务所".
- In React: a `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `aria-label` and `placeholder` goes through `t()`. Brand names (Helm North, HELM NORTH, Instagram, LinkedIn, Mara Ellis, Theo Brandt), the counter digits and "EN" / "中文" stay as they are.
- In Chinese, `[class*="tracking-"]` letter spacing is 0, `.display` uses `line-height: 1.3` and `h2` uses `word-break: keep-all` so the headlines break at the comma.
- The Chinese dictionary must be exactly this:
```json
{
  "Helm North — Architects": "Helm North — 建筑事务所",
  "Helm North home": "Helm North 首页",
  "Language": "语言",
  "Search": "搜索",
  "Studio index": "工作室目录",
  "Close index": "关闭目录",
  "Work": "作品",
  "Practice": "实践",
  "People": "团队",
  "News": "新闻",
  "Careers": "招聘",
  "Contact": "联系",
  "Ground for what comes next": "为下一步留出地方",
  "built on": "建立在",
  "Shared": "共同的",
  "Ground": "地基上",
  "Sixty years of practice have taught us that nothing worth building is built alone. Design is a conversation, not a handoff, and the best rooms come from many voices. Together, we make room.": "六十年的实践让我们明白：值得建造的东西，从来不是一个人完成的。设计是一场对话，而不是一次交接；好的空间来自许多人的声音。我们一起，把地方留出来。",
  "Tidewater Library": "潮汐图书馆",
  "Meridian Exchange Tower": "子午交易大厦",
  "Copperline Offices": "铜线办公楼",
  "Stepwell Gallery": "阶井美术馆",
  "Lantern Hall Chapel": "灯笼厅礼拜堂",
  "Fjord Cycle Bridge": "峡湾自行车桥",
  "Southgate Interchange": "南门交通枢纽",
  "Seabright Residences": "海亮住宅",
  "Parkside Housing Block": "公园边住宅楼",
  "Weave Pavilion": "编织展亭",
  "Sail Hall": "风帆礼堂",
  "Grid House Tower": "方格塔楼",
  "Rotunda Museum": "圆厅博物馆",
  "Courtyard Apartments": "天井公寓",
  "Old Granary Refit": "老粮仓改造",
  "Blackline Towers": "黑线双塔",
  "Fogbank Plaza": "雾岸广场",
  "Previous project": "上一个项目",
  "Next project": "下一个项目",
  "Buildings are the frame.": "建筑只是画框，",
  "People are the picture.": "人才是画面。",
  "See all projects": "查看全部项目",
  "02 — Practice": "02 — 实践",
  "No room is drawn alone": "好空间，从不独自画成",
  "Design isn't a solo act. We sit with the people who will use a place long before we draw a single line.": "设计不是独角戏。在落下第一笔之前，我们先和将来使用这个地方的人坐在一起。",
  "Meet the studio": "认识工作室",
  "Where craft meets climate": "手艺与气候，在此交汇",
  "We work where culture, low-carbon construction and new tools overlap. Weaving them together, each project gives something back to the street, the city and the people around it.": "我们在文化、低碳建造与新工具的交叠处工作。把它们编织在一起，每个项目都能回馈街道、城市和身边的人。",
  "How we work": "我们的方法",
  "03 — Projects": "03 — 项目",
  "Striped red and yellow facade": "红黄条纹立面",
  "Saltmarsh Commons is named Public Building of the Year at the Coastal Design Awards": "盐沼公共中心获海岸设计奖「年度公共建筑」",
  "Read more": "阅读更多",
  "Dining room with timber table": "摆着木桌的餐厅",
  "Rooted in place — the Kauri Lane co-op sets a new standard for shared courtyards, timber and quiet streets.": "扎根于场地——考里巷合作住宅，为共享庭院、木结构和安静的街道立下新标准。",
  "View project": "查看项目",
  "Whitewashed house above the sea": "海边山坡上的白色房屋",
  "It had to belong to the hill — in conversation with Mara Ellis and Theo Brandt": "它必须属于这座山丘——对话 Mara Ellis 与 Theo Brandt",
  "Stair seen through a slot window": "从窄窗望见的楼梯",
  "Our ‘Light Touch’ handbook lays out a practical path to lower-carbon buildings, one decision at a time.": "我们的《轻触》手册，给出一条通往低碳建筑的务实路径：一次只做一个决定。",
  "Good news, once a month": "好消息，每月一封",
  "Subscribe": "订阅",
  "Your email": "你的邮箱",
  "Send": "发送",
  "Thanks — see you next month.": "谢谢，下个月见。",
  "Named one of the ten most inventive studios in the region by Studio Quarterly.": "被《工作室季刊》评为本地区最具创造力的十家事务所之一。",
  "Weathered concrete facade with windows": "布满窗洞的旧混凝土立面",
  "Harbour Pavilion takes gold at the Timber Design Awards": "海港展亭获木构设计奖金奖",
  "The pavilion was recognised for its glulam canopy and its open edge to the waterfront promenade, a first for the district.": "评委肯定了展亭的胶合木顶棚，以及向滨水步道完全敞开的边界，这在该区尚属首次。",
  "Follow": "关注",
  "Subscribe for updates": "订阅动态",
  "Privacy Statement": "隐私声明",
  "Studio Policies": "工作室政策"
}
```

25. Responsive Notes:
- Below 768px: the header keeps logo, language switch, search and index button; the Practice Label, Colour Stair, Projects Label, Colour Lintel and Colour Ticks sections are hidden; the overlapping layers of Practice and Feature One stack (art above text); the Hero Mark keeps its 30-column grid with 40px rows; the h1 is 30px; the Practice art switches to 8 columns and the Feature One art to 14 columns.
- From 768px up every value is the desktop value given above; the container is the full width minus 35px gutters, at most 1370px, up to 1535px and `calc(100% - 70px)` from 1536px up.
- Respect `prefers-reduced-motion` with the CSS block in section 2.

26. Design Constraints (do not deviate):
- Use exactly the colours in section 1 and no others; colour appears only as solid square-cornered bars, never as text colour, button fill or section background.
- Text is only `#000000` or the muted `#bebebe`; secondary links are muted and turn black on hover; nothing else changes on hover.
- Use one weight (400) for every headline and paragraph; 600 appears only in the HELM NORTH wordmark.
- Do not add box-shadows, gradients, blurs, borders on cards, rounded photo corners or filled buttons; the only border is the 1px underline of the newsletter form and the only radius is 2px on the small icon buttons, language buttons and email input.
- Do not add entrance animations to text; motion is limited to the bar growth, bar scroll reveal, photo fade, slider transition and the grey-mark scroll drift described above.
- Do not add sections, icons, badges or copy that are not listed above.
