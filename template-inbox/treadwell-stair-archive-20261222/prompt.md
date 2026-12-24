# Prompt: Treadwell "Every step tells a second storey" photo archive site

Build a one-screen **site for a fictional photography archive, Treadwell**, which collects pictures of staircases. The first view is a four-line 80px black headline on warm paper at the left, a white header sheet hanging from the top edge, and three columns of black-and-white stair photos and flat colour cards at the right that loop past each other in opposite directions. The menu button drops a sheet with four links and a search field. Use React 19 with Tailwind CSS v4 (its reset is enough, the stylesheet below holds every rule), motion/react 12 or later for the entrances and lucide-react for icons. Images are listed with exact URLs below. Fonts from Google Fonts: Archivo 900 for headlines, Inter 400–700 for text, Noto Sans SC for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #F5F4EF. The page is exactly one screen: `height: 100svh`, minimum 480px, nothing below it.
- Reference viewport 1440×900. Every length is a multiple of one unit: `--u: min(100vw / 1280, 100svh / 800)`, which is 1.125px at 1440×900. No max-width container; the header and the columns stretch with the window.
- In windows with an aspect ratio of 2:1 or wider a fourth photo column appears and each column takes 23.5 % of the photo area.
- Photos fill their tiles with `object-fit: cover` and `filter: grayscale(1) contrast(1.06)`.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Archivo:wght@900&family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700;900&display=swap`

Paste this stylesheet as it is. It covers the header, the copy column, the photo columns, the entrances, Chinese type, the portrait layout and reduced motion.
```css
:root {
  --paper: #f5f4ef; --ink: #0f0f0e; --muted: #62615d; --photo: #a9a8a5;
  --red: #ef5d44; --yellow: #fcdd71; --blue: #9fd5f7; --cream: #f9f6f1; --dark: #151515;
  --u: min(calc(100vw / 1280), calc(100vh / 800));
  --u: min(calc(100vw / 1280), calc(100svh / 800));
  --display: "Archivo", "Noto Sans SC", sans-serif;
  --sans: "Inter", "Noto Sans SC", system-ui, sans-serif;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--paper); overflow-x: clip; }
body { color: var(--ink); font-family: var(--sans); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 3px solid var(--red); outline-offset: 3px; }

.stage { position: relative; height: 100vh; height: 100svh; min-height: 480px; overflow: hidden; background: var(--paper); }

/* header sheet, hangs from the top edge */
.hdr { position: absolute; z-index: 10; top: 0; left: calc(40 * var(--u)); right: calc(40 * var(--u)); height: calc(142 * var(--u)); background: #fff; border-radius: 0 0 22px 22px; box-shadow: 0 0 0 1px rgba(15,15,14,.08), 0 16px 36px -24px rgba(15,15,14,.3); }
.util { height: calc(40 * var(--u)); display: flex; align-items: center; padding-left: calc(29 * var(--u)); border-bottom: 1px solid rgba(15,15,14,.08); font-size: max(12px, calc(12.44 * var(--u))); font-weight: 500; line-height: 1.2; }
.util .tel { display: flex; align-items: center; gap: calc(10 * var(--u)); white-space: nowrap; }
.util .tel svg { width: calc(13 * var(--u)); height: calc(13 * var(--u)); }
.vr { width: 1px; height: calc(19 * var(--u)); margin: 0 calc(24 * var(--u)); background: rgba(15,15,14,.16); }
.unav { margin-left: auto; width: calc(530 * var(--u)); display: flex; justify-content: space-between; padding-right: calc(34 * var(--u)); white-space: nowrap; }
.search { width: calc(39 * var(--u)); height: calc(39 * var(--u)); display: grid; place-items: center; background: #e8e7e2; border-radius: 5px 0 0 5px; font-size: max(12px, calc(12.44 * var(--u))); font-weight: 500; transition: background-color .25s; }
.search:hover { background: var(--yellow); }
.search svg { width: calc(16 * var(--u)); height: calc(16 * var(--u)); }
.mainrow { height: calc(102 * var(--u)); display: flex; align-items: center; padding: 0 calc(35 * var(--u)) 0 calc(29 * var(--u)); font-size: max(13px, calc(14.67 * var(--u))); font-weight: 500; }
.logo { display: block; white-space: nowrap; }
.logo b { display: block; font: 900 calc(31 * var(--u))/1 var(--display); letter-spacing: -.045em; }
.logo small { display: block; margin-top: calc(5 * var(--u)); font-size: calc(8.5 * var(--u)); line-height: 1.1; letter-spacing: .03em; color: var(--muted); }
.mainnav { display: flex; align-items: center; margin-left: calc(38 * var(--u)); gap: calc(34 * var(--u)); white-space: nowrap; }
.mainnav .go { display: flex; align-items: center; gap: calc(16 * var(--u)); }
.mainnav .sep { width: 1px; height: calc(28 * var(--u)); background: rgba(15,15,14,.16); }
.circ { flex: none; display: grid; place-items: center; width: calc(24 * var(--u)); height: calc(24 * var(--u)); border-radius: 50%; background: var(--ink); color: #fff; }
.circ svg { width: 58%; height: 58%; transition: transform .35s cubic-bezier(.16,1,.3,1); }
.go:hover .circ svg { transform: translateX(3px); }
.line { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1.5px no-repeat; transition: background-size .35s cubic-bezier(.16,1,.3,1); padding-bottom: 2px; }
a:hover > .line, a.line:hover { background-size: 100% 1.5px; }
.lang { display: flex; margin-left: auto; margin-right: calc(24 * var(--u)); padding: 3px; border-radius: 99px; background: #eceae4; font-size: max(12px, calc(12.44 * var(--u))); }
.lang button { min-width: calc(34 * var(--u)); height: calc(26 * var(--u)); padding: 0 calc(8 * var(--u)); border-radius: 99px; line-height: 1; white-space: nowrap; }
.lang button[aria-pressed="true"] { background: #fff; }
.menu-btn { display: flex; align-items: center; gap: calc(18 * var(--u)); height: calc(44 * var(--u)); }
.bars { position: relative; display: block; width: calc(24 * var(--u)); height: calc(16 * var(--u)); }
.bars i { position: absolute; left: 0; right: 0; height: 2px; background: currentColor; transition: transform .3s cubic-bezier(.16,1,.3,1), opacity .2s; }
.bars i:nth-child(1) { top: 0; } .bars i:nth-child(2) { top: calc(50% - 1px); } .bars i:nth-child(3) { bottom: 0; }
.menu-btn[aria-expanded="true"] .bars i:nth-child(1) { transform: translateY(calc(8 * var(--u) - 1px)) rotate(45deg); }
.menu-btn[aria-expanded="true"] .bars i:nth-child(2) { opacity: 0; }
.menu-btn[aria-expanded="true"] .bars i:nth-child(3) { transform: translateY(calc(-8 * var(--u) + 1px)) rotate(-45deg); }
.cta { display: flex; gap: 2px; margin-left: calc(38 * var(--u)); }

/* the button pair: rounded slab + ticket disc */
.pill { display: grid; place-items: center; height: calc(63 * var(--u)); padding: 0 calc(26 * var(--u)); border-radius: 22px; background: var(--ink); color: #fff; font-size: calc(16 * var(--u)); font-weight: 600; white-space: nowrap; transition: background-color .25s, color .25s; }
.tick { flex: none; display: grid; place-items: center; width: calc(63 * var(--u)); height: calc(63 * var(--u)); border-radius: 50%; background: var(--ink); color: #fff; transition: background-color .25s, color .25s; }
.tick svg { width: 44%; height: 44%; rotate: -45deg; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.pill:hover, .tick:hover { background: var(--red); color: var(--ink); }
.tick:hover svg { transform: rotate(45deg); }

/* menu sheet */
.panel { position: absolute; z-index: 9; top: calc(100% + 10px); right: 0; width: min(100%, 420px); padding: 14px 26px 22px; border-radius: 22px; background: #fff; box-shadow: 0 0 0 1px rgba(15,15,14,.08), 0 16px 36px -24px rgba(15,15,14,.3); opacity: 0; visibility: hidden; transform: translateY(-14px); transition: opacity .25s, transform .4s cubic-bezier(.16,1,.3,1), visibility 0s .25s; }
.panel.open { opacity: 1; visibility: visible; transform: none; transition: opacity .25s, transform .4s cubic-bezier(.16,1,.3,1); }
.panel a { display: flex; justify-content: space-between; align-items: baseline; padding: 13px 0; border-bottom: 1px solid rgba(15,15,14,.12); font: 900 26px/1.1 var(--display); letter-spacing: -.03em; }
.panel a span:last-child { font: 500 14px/1 var(--sans); letter-spacing: 0; color: var(--muted); }
.panel a:hover { color: #c0351d; }
.panel label { display: block; margin-top: 18px; font-size: 14px; font-weight: 500; }
.panel input { width: 100%; height: 48px; margin-top: 8px; padding: 0 16px; border: 1px solid rgba(15,15,14,.3); border-radius: 14px; background: var(--paper); font: 400 16px var(--sans); color: var(--ink); }
.panel input::placeholder { color: var(--muted); }

/* copy column */
.hero { position: absolute; z-index: 2; left: calc(86 * var(--u)); top: calc(203 * var(--u)); width: calc(480 * var(--u)); }
h1 { font: 900 calc(71.1 * var(--u))/.96 var(--display); letter-spacing: -.06em; word-spacing: .1em; text-transform: uppercase; white-space: nowrap; }
h1 .ln { display: block; overflow: hidden; padding: .04em .06em .04em 0; margin-right: -.2em; margin-bottom: -.02em; }
h1 .ln > span { display: block; }
.hero p { margin-top: calc(38 * var(--u)); max-width: calc(452 * var(--u)); font-size: max(14px, calc(16 * var(--u))); line-height: 1.5; text-wrap: pretty; }
.hero p strong { font-weight: 700; }
.acts { display: flex; align-items: center; margin-top: calc(36 * var(--u)); gap: 2px; }
.acts .go { display: flex; align-items: center; gap: calc(18 * var(--u)); margin-left: calc(32 * var(--u)); font-size: calc(16 * var(--u)); font-weight: 600; white-space: nowrap; }
.acts .circ { width: calc(32 * var(--u)); height: calc(32 * var(--u)); }

/* three looping columns; each holds its tiles twice and travels exactly half its height */
.wall { position: absolute; top: 0; bottom: 0; left: calc(576 * var(--u)); right: calc(62 * var(--u)); overflow: hidden; }
.shaft { position: absolute; top: 0; bottom: 0; width: 32%; }
.shaft:nth-child(1) { left: 0; } .shaft:nth-child(2) { left: 34%; } .shaft:nth-child(3) { left: 68%; }
.shaft:nth-child(4) { display: none; }
.col { position: absolute; left: 0; right: 0; top: 0; }
.down { animation: down 48s linear infinite; }
.up { animation: up 48s linear infinite; }
.shaft:nth-child(2) .col { animation-delay: -14s; }
.shaft:nth-child(3) .col { animation-delay: -27s; }
.shaft:nth-child(4) .col { animation-delay: -8s; }
.wall:hover .col { animation-play-state: paused; }
@keyframes down { from { transform: translate3d(0,-50%,0); } to { transform: none; } }
@keyframes up { from { transform: none; } to { transform: translate3d(0,-50%,0); } }
.cell { position: relative; overflow: hidden; width: 100%; aspect-ratio: 205 / 278; margin-bottom: 4px; border-radius: 22px; container-type: inline-size; }
.cell img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.06); transition: transform .9s cubic-bezier(.16,1,.3,1); }
.cell:hover img { transform: scale(1.05); }
.ph { background: var(--photo); }
.red { background: var(--red); } .yellow { background: var(--yellow); } .blue { background: var(--blue); }
.cream { background: var(--cream); box-shadow: inset 0 0 0 1px #dcd8ce; }
.dark { background: var(--dark); color: #fff; }
.card { display: flex; flex-direction: column; justify-content: space-between; height: 100%; padding: 8cqw; font-size: 7cqw; font-weight: 500; line-height: 1.3; }
.card .big { font: 900 34cqw/.86 var(--display); letter-spacing: -.06em; }
.card .say { text-wrap: balance; word-spacing: .1em; font: 900 15.5cqw/1 var(--display); letter-spacing: -.045em; }
.card svg { position: absolute; left: 0; bottom: 0; width: 100%; height: auto; }

/* entrance */
@keyframes sheet { from { transform: translateY(-130%); } to { transform: none; } }
@keyframes line { from { transform: translateY(115%); } to { transform: none; } }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes shaft-down { from { opacity: 0; transform: translateY(-160px); } to { opacity: 1; transform: none; } }
@keyframes shaft-up { from { opacity: 0; transform: translateY(160px); } to { opacity: 1; transform: none; } }
.hdr { animation: sheet .95s cubic-bezier(.16,1,.3,1) both; }
h1 .ln > span { animation: line 1s cubic-bezier(.16,1,.3,1) both; }
h1 .ln:nth-child(1) > span { animation-delay: .3s; } h1 .ln:nth-child(2) > span { animation-delay: .385s; }
h1 .ln:nth-child(3) > span { animation-delay: .47s; } h1 .ln:nth-child(4) > span { animation-delay: .555s; }
.hero p { animation: rise .9s cubic-bezier(.25,1,.5,1) .72s both; }
.acts { animation: rise .8s cubic-bezier(.25,1,.5,1) .84s both; }
.shaft { animation: shaft-down 1.6s cubic-bezier(.22,1,.36,1) .1s both; }
.shaft:nth-child(even) { animation-name: shaft-up; }

/* Chinese */
html[lang="zh-CN"] h1 { letter-spacing: -.02em; line-height: 1.08; font-size: calc(68 * var(--u)); }
html[lang="zh-CN"] .logo small { letter-spacing: .3em; }
html[lang="zh-CN"] .card .say, html[lang="zh-CN"] .panel a { letter-spacing: 0; line-height: 1.2; word-break: keep-all; }

/* very wide windows get a fourth column */
@media (min-aspect-ratio: 2/1) {
  .shaft { width: 23.5%; }
  .shaft:nth-child(2) { left: 25.5%; } .shaft:nth-child(3) { left: 51%; } .shaft:nth-child(4) { display: block; left: 76.5%; }
}

/* phones on their side */
@media (min-aspect-ratio: 1/1) and (max-height: 559px) {
  :root { --u: calc(100svh / 600); }
  .util, .mainnav, .hdr .cta { display: none; }
  .hdr { height: 60px; } .mainrow { height: 60px; }
  .hero { left: 40px; top: 84px; width: 46vw; } .wall { left: 52vw; right: 24px; }
  .stage { min-height: 340px; } .hero { top: 74px; } h1, html[lang="zh-CN"] h1 { font-size: min(10.5svh, 6vw); } .hero p { margin-top: 10px; line-height: 1.4; } .acts { margin-top: 10px; }
}

/* portrait: copy on top, columns fill the rest of the screen */
@media (max-aspect-ratio: 1/1) {
  :root { --u: min(calc(100vw / 390), 1.5px); }
  .stage { display: flex; flex-direction: column; height: auto; min-height: 100vh; min-height: 100svh; }
  .util, .mainnav, .hdr .cta { display: none; }
  .hdr { left: 12px; right: 12px; height: calc(60 * var(--u)); }
  .mainrow { height: 100%; padding: 0 16px; font-size: calc(15 * var(--u)); }
  .logo b { font-size: calc(24 * var(--u)); } .logo small { font-size: calc(7.6 * var(--u)); margin-top: calc(3 * var(--u)); }
  .lang { margin-right: calc(12 * var(--u)); font-size: calc(12 * var(--u)); }
  .lang button { min-width: 0; padding: 0 calc(8 * var(--u)); }
  .menu-btn { gap: calc(9 * var(--u)); } .bars { width: calc(20 * var(--u)); height: calc(14 * var(--u)); }
  .menu-btn[aria-expanded="true"] .bars i:nth-child(1) { transform: translateY(calc(7 * var(--u) - 1px)) rotate(45deg); }
  .menu-btn[aria-expanded="true"] .bars i:nth-child(3) { transform: translateY(calc(-7 * var(--u) + 1px)) rotate(-45deg); }
  .hero { position: relative; left: 0; top: 0; width: 100%; padding: calc(84 * var(--u)) 18px 18px; }
  h1 { font-size: min(14.3vw, 9svh); }
  html[lang="zh-CN"] h1 { font-size: min(15.7vw, 9svh); }
  .hero p { margin-top: calc(18 * var(--u)); max-width: 560px; font-size: calc(15.5 * var(--u)); line-height: 1.42; }
  .acts { margin-top: calc(18 * var(--u)); }
  .pill { height: calc(50 * var(--u)); padding: 0 calc(20 * var(--u)); border-radius: 18px; font-size: calc(15 * var(--u)); }
  .tick { width: calc(50 * var(--u)); height: calc(50 * var(--u)); }
  .acts .go { margin-left: calc(17 * var(--u)); gap: calc(12 * var(--u)); font-size: calc(15 * var(--u)); }
  .acts .circ { width: calc(28 * var(--u)); height: calc(28 * var(--u)); }
  .wall { position: relative; left: 0; right: 0; flex: 1 0 34svh; margin: 0 12px; }
  .cell { border-radius: 16px; margin-bottom: 3px; }
  .card { font-size: 9.6cqw; line-height: 1.2; } .card .big { font-size: 38cqw; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## Header
- **Layout:** absolute, top 0, 40u from both sides (1350px wide at 1440), 160px tall. Two rows: a 45px utility row and a 115px main row.
- **Style:** #FFFFFF, radius 0 0 22px 22px, shadow `0 0 0 1px rgba(15,15,14,.08), 0 16px 36px -24px rgba(15,15,14,.3)`; the rows are split by a 1px line at 8 % ink.
- **Content, utility row (14px, weight 500):** lucide `Phone` filled + "Reading room: 0417 555 0142"; 1×21px divider; `Phone` + "Print desk: 0417 555 0143"; then right-aligned links "Walks · Talks · Prints · Visit · Lend a stair" spread over 596px; a 44×44 search button (#E8E7E2, radius 5px 0 0 5px, lucide `Search`) flush with the right edge.
- **Content, main row (16.5px, weight 500):** wordmark "TREADWELL" (Archivo 900, 35px, tracking −0.045em) over "EVERY STAIRCASE, ONE STEP AT A TIME" (9.6px, #62615D, tracking 0.03em); link "Stairwells" with a 27px ink disc holding lucide `ArrowRight`; 1×32px divider; links "Climbers" and "Plans"; at the right the EN / 中文 switch, a three-bar "Menu" button, then the button pair.
- **Button pair:** "Tickets" slab, 71px tall, 29px side padding, radius 22px, #FFFFFF on #0F0F0E, 18px weight 600; 2px gap; a 71px disc in the same colour with lucide `Ticket` turned −45°.
- **Menu sheet:** 420px wide, 10px under the header, right-aligned, radius 22px. Rows: Stairwells 1,204 · Climbers 86 · Plans 312 · Visit 10–18 (26px Archivo 900, counts 14px #62615D), then the label "Search the archive" and a 48px input with placeholder "Try “spiral”". Opens in 400ms from −14px; closes on Escape, outside click or a link.
- **Motion:** the sheet drops from −130 % in 950ms, `cubic-bezier(.16,1,.3,1)`.

## Hero copy
- **Layout:** left 97px, top 228px, 540px wide.
- **Content:**
  - Headline in four lines, "Every step / tells a / second / storey": uppercase Archivo 900, 80px, line-height .96, tracking −0.06em, word-spacing .1em, #0F0F0E.
  - Paragraph 43px below: "Treadwell keeps black-and-white photographs of stairs from towers, mills and back doors. See them at **The Long Way Up**, open until 28 March." 18px / 1.5, maximum 508px wide, bold part weight 700.
  - 40px below: the "Tickets" button pair and, 36px to its right, the link "Stairwells" (18px, weight 600) with a 36px arrow disc.
- **Motion:** each headline line rises from 115 % inside its own clip in 1000ms, delays 300 / 385 / 470 / 555ms, `cubic-bezier(.16,1,.3,1)`. Paragraph and buttons fade up 14px at 720ms and 840ms.

## Photo columns
- **Layout:** from left 648px to right 70px, full window height, running under the header. Three columns of 32 % with 2 % gaps. Tiles are 205:278, radius 22px, 4px apart.
- **Photos:** each address is `https://images.pexels.com/photos/ID/pexels-photo-ID.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=560&h=760`, must be exactly these IDs: 27976847, 2637851, 13516950, 929280, 36873625, 7209396, 2453602.
- **Column 1 (moves down):** red #EF5D44 card "Water tower / 214 / steps, and no lift"; 27976847; blue #9FD5F7 card "Pitch / 38° / Steep enough to need the rail"; 2637851; 13516950.
- **Column 2 (moves up):** yellow #FCDD71 card "Going up" with a six-step ink silhouette along its bottom edge; 929280; dark #151515 card "Plate 031 / Mind the last step."; 36873625; red card "Plate 077 / 3 a.m. / The quietest hour in any stairwell".
- **Column 3 (moves down):** 7209396; cream #F9F6F1 card "Riser / 17 / cm, the height a knee expects"; yellow card "On show / The long way is the good way."; 2453602; blue "Going up" card with the silhouette.
- **Column 4 (only at 2:1 and wider, moves up):** 2637851, the "3 a.m." card, 929280, the "17" card, 7209396.
- **Card type:** sized in container units: captions 7cqw weight 500, figures 34cqw Archivo 900, sentences 15.5cqw Archivo 900, padding 8cqw.
- **Motion:** every column renders its tiles twice (the second set `aria-hidden`) and travels exactly −50 % of its height in 48s, linear, forever; starting offsets 0 / −14s / −27s / −8s.

## Language (EN / 中文)
- The switch is a pill (#ECEAE4, 3px padding) with two 29px-tall buttons, the active one on #FFFFFF. Default `en`; the choice is stored in `localStorage.lang` inside try/catch and mirrored to `<html lang>` (`en` / `zh-CN`). It stays visible on phones.
- Every string goes through `t()`, which looks up the English text here. Brand names stay in English. Switching must not replay the entrance. The Chinese dictionary must be exactly this:
```json
{
  "Treadwell · A photographic archive of staircases": "Treadwell · 楼梯摄影档案馆",
  "Reading room: 0417 555 0142": "阅览室：0417 555 0142",
  "Print desk: 0417 555 0143": "照片柜台：0417 555 0143",
  "Walks": "踏访",
  "Talks": "讲座",
  "Prints": "照片",
  "Visit": "到访",
  "Lend a stair": "提供线索",
  "Search the archive": "搜索档案",
  "EVERY STAIRCASE, ONE STEP AT A TIME": "一级一级看楼梯",
  "Stairwells": "楼梯间",
  "Climbers": "登楼人",
  "Plans": "图纸",
  "Menu": "菜单",
  "Tickets": "购票",
  "Buy a ticket": "买一张票",
  "Every step": "每级台阶",
  "tells a": "都通往",
  "second": "另一层",
  "storey": "故事",
  "Treadwell keeps black-and-white photographs of stairs from towers, mills and back doors. See them at": "Treadwell 收藏高塔、磨坊和后门里的楼梯黑白照片。欢迎来看",
  "The Long Way Up": "「慢慢上楼」",
  ", open until 28 March.": "展览，展期至 3 月 28 日。",
  "Water tower": "水塔",
  "steps, and no lift": "级台阶，没有电梯",
  "Pitch": "坡度",
  "Steep enough to need the rail": "陡到得扶着栏杆",
  "Going up": "往上走",
  "Plate 031": "图版 031",
  "Mind the last step.": "小心 最后一级",
  "Plate 077": "图版 077",
  "a.m.": "点钟",
  "The quietest hour in any stairwell": "凌晨，楼梯间最安静的时候",
  "Riser": "踏步高",
  "cm, the height a knee expects": "厘米，膝盖最习惯的高度",
  "On show": "正在展出",
  "The long way is the good way.": "绕远路，更好看",
  "Looking down a six-sided stairwell": "俯瞰六边形楼梯间",
  "Stone spiral stair with an iron rail": "带铁扶手的石砌旋梯",
  "A climber pausing beside a concrete column": "在混凝土柱旁停下的登楼人",
  "White stair curling around a round floor": "绕着圆形地面盘旋的白色楼梯",
  "Railing shadows folding over dark steps": "栏杆的影子折过深色台阶",
  "Round stairwell seen from below": "从下往上看的圆形楼梯间",
  "Concrete steps beside a sloping wall": "斜墙旁的混凝土台阶",
  "Main": "主导航",
  "More": "更多",
  "Language": "语言",
  "Try “spiral”": "试试「旋梯」"
}
```

## Interaction
- Pointer over the photo area: all columns pause; the hovered photo scales to 1.05 in 900ms.
- Text links: a 1.5px underline grows from the left in 350ms. Arrow discs: the arrow moves 3px right.
- Ticket slab and disc: background to #EF5D44 with ink text in 250ms; the ticket icon turns 45° in 450ms.
- Search button: opens the menu sheet and focuses the field.

## Load
- 0ms header drops; 100ms columns slide in 160px (odd ones from above, even ones from below) and fade over 1600ms; 300–555ms headline lines; 720ms paragraph; 840ms buttons.

## Responsive
- Portrait windows (390×844 reference): `--u` becomes `100vw / 390`, at most 1.5px. The header shrinks to 60px, 12px from the sides, and keeps the wordmark, the switch and "Menu". The copy sits on top with 18px side padding, headline min(14.3vw, 9svh) (56px at 390, so "Every step" keeps the same 18px on the right), paragraph 15.5px. The three columns fill the rest of the screen, at least 34 % of the window tall, tile radius 16px, captions 9.6cqw.
- Landscape phones under 560px tall: the utility row, main links and header buttons hide; the header is 60px.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce` all animations and transitions are off (0ms); the columns stand still and every text is visible at once.

## Design constraints
- Use only these colours: #F5F4EF, #0F0F0E, #62615D, #FFFFFF, #E8E7E2, #ECEAE4 and the card colours #EF5D44, #FCDD71, #9FD5F7, #F9F6F1, #151515. #C0351D is allowed only for hovered menu links.
- No colour photographs and no gradients on surfaces.
- The only shadow is the one under the header and the menu sheet.
- No empty colour tiles: each one carries a figure, a sentence or the stair silhouette.
- Do not add sections, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- The headline stands in four lines at the left and does not touch the photo area.
- Three columns move at the same speed, neighbours in opposite directions, with no jump when they loop.
- The columns pass behind the white header sheet.
- Moving the pointer over the photos stops the columns.
- At 390 the copy is on top, three columns fill the bottom and there is no sideways scroll.
- In Chinese the headline reads 每级台阶 / 都通往 / 另一层 / 故事.
- No real brands, logos or domains.
