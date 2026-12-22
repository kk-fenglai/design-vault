# Prompt: Casa Limonetta "Good evening" harbour restaurant site

Build a full-page **site for a fictional supper house above a harbour, Casa Limonetta**. The first screen is one photo of a cliff village at dusk with the name set 205px tall across the bottom. Scrolling then stacks three more full-screen photos over it: lemons on a pergola, a sheet of dough on a rolling pin, spaghetti wound round a fork. Each photo slides over the one before, which grows and darkens underneath, and each carries one short sentence in heavy condensed capitals. After the four photos come a butter-yellow menu, a dark red dough section with a paper sheet, a pale blue visit section and a brown footer that repeats the name. Use React 19 with Tailwind CSS v4 (its reset is enough, the stylesheet below holds every rule) and motion/react 12 or later for the entrances and the scroll-linked photos. Images are listed with exact URLs below. Fonts: Archivo (variable, width axis 62–125) and Figtree from Google Fonts, with Noto Sans SC for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Page background #2A1C12. Every section runs edge to edge at any window size; there is no centred sheet.
- Reference viewport 1440×900. Photo screens use `--v = min(100vw / 1440, 100svh / 760)`, so 1 unit is 1px at the reference and everything on a photo shrinks on short windows. The sections below use `--u = min(100vw, 1920px) / 1440`.
- Each photo screen is `height: 100svh` and `position: sticky; top: 0` inside one parent, so the parent is 4 screens tall (3600px).

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Figtree:wght@500;600;700&family=Noto+Sans+SC:wght@500;800;900&display=swap`

Paste this stylesheet as it is. It covers the photo screens, the copy on them, the entrances, the menu, the dough sheet, the visit section, the footer, Chinese type, phones and reduced motion.
```css
:root {
  --cream: #FBF4E2; --butter: #F1D58A; --sky: #CFE0F4; --cocoa: #5A3418; --ink: #2A1C12; --deep: #451E0F; --card: #F6EEDF; --sand: #C9B9A3;
  --ease: cubic-bezier(.2,.7,.2,1);
  --v: min(calc(100vw / 1440), calc(100svh / 760));
  --u: calc(min(100vw, 1920px) / 1440);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--ink); overflow-x: clip; }
body { font-family: "Figtree", "Noto Sans SC", system-ui, sans-serif; font-weight: 500; color: var(--cocoa); -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
img { display: block; }
button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.d { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 65%; line-height: .9; letter-spacing: -.005em; text-transform: uppercase; }
.ln { display: block; }

/* four photos, one screen each; every photo is sticky, so the next one slides over it */
.film { position: relative; background: var(--ink); }
.scene { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--sand); color: #fff; }
.scene .pic { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform-origin: 50% 60%; }
.scene .shade { position: absolute; inset: 0; pointer-events: none; }
.scene .dim { position: absolute; inset: 0; background: var(--ink); opacity: 0; pointer-events: none; }
.s1 .pic { object-position: 50% 54%; }
.s1 .shade { background: linear-gradient(180deg, rgba(42,28,18,0) 52%, rgba(42,28,18,.62) 100%), radial-gradient(90% 74% at 0 0, rgba(255,222,196,.94) 0%, rgba(255,214,190,.78) 40%, rgba(255,206,184,0) 82%); }
.s2 .shade { background: linear-gradient(90deg, rgba(30,18,10,.78) 0%, rgba(30,18,10,.5) 34%, rgba(30,18,10,0) 66%); }
.s3 .shade { background: linear-gradient(0deg, rgba(30,18,10,.86) 0%, rgba(30,18,10,.55) 30%, rgba(30,18,10,0) 62%); }
.s4 .shade { background: linear-gradient(90deg, rgba(20,14,6,.5) 0%, rgba(20,14,6,0) 60%); }

/* hero copy */
.nav { position: absolute; z-index: 1; left: calc(44 * var(--v)); right: calc(36 * var(--v)); top: calc(26 * var(--v)); height: calc(34 * var(--v)); display: flex; align-items: center; color: var(--cocoa); }
.logo { font-size: calc(32 * var(--v)); font-stretch: 72%; white-space: nowrap; }
.tools { flex: 1; display: flex; align-items: center; margin-left: calc(76 * var(--v)); }
.links { display: flex; gap: calc(50 * var(--v)); }
.links a { padding: calc(6 * var(--v)) 0; font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 96%; font-size: max(12px, calc(14.5 * var(--v))); letter-spacing: .01em; text-transform: uppercase; white-space: nowrap; background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat; transition: background-size .35s var(--ease); }
.links a:hover { background-size: 100% 2px; }
.lang { display: flex; margin-left: auto; padding: 3px; background: var(--card); font-size: max(12px, calc(13.5 * var(--v))); font-weight: 700; line-height: 1; }
.lang button { padding: max(6px, calc(7 * var(--v))) max(9px, calc(12 * var(--v))); color: var(--cocoa); transition: background .3s, color .3s; }
.lang button[aria-pressed="true"] { background: var(--cocoa); color: var(--cream); }
.intro { position: absolute; left: calc(45 * var(--v)); top: calc(112 * var(--v)); width: calc(430 * var(--v)); font-size: calc(25 * var(--v)); line-height: 1.28; letter-spacing: -.005em; color: var(--ink); text-wrap: pretty; }
.plate { position: absolute; right: calc(36 * var(--v)); top: calc(94 * var(--v)); width: calc(372 * var(--v)); padding: calc(22 * var(--v)) calc(24 * var(--v)) calc(22 * var(--v)); background: var(--card); color: var(--ink); }
.plate h3 { font-size: calc(44 * var(--v)); line-height: .98; color: var(--cocoa); }
.plate p { margin-top: calc(14 * var(--v)); font-size: calc(20.4 * var(--v)); line-height: 1.24; letter-spacing: -.005em; text-wrap: pretty; }
.plate .meta { margin-top: calc(16 * var(--v)); padding-top: calc(14 * var(--v)); border-top: 1px solid rgba(90,52,24,.35); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 92%; font-size: max(12px, calc(13.5 * var(--v))); letter-spacing: .02em; text-transform: uppercase; }
.hello { position: absolute; left: calc(45 * var(--v)); bottom: calc(206 * var(--v)); font-size: calc(46 * var(--v)); letter-spacing: -.01em; line-height: 1.1; color: var(--cream); }
.word { position: absolute; left: calc(40 * var(--v)); bottom: calc(14 * var(--v)); font-size: calc(205 * var(--v)); font-stretch: 63%; line-height: .9; white-space: nowrap; color: var(--cream); }

/* words over the other three photos */
.beat { position: absolute; left: calc(44 * var(--v)); }
.b2 { top: 50%; translate: 0 -50%; font-size: calc(112 * var(--v)); }
.b3 { right: calc(44 * var(--v)); bottom: calc(44 * var(--v)); display: flex; align-items: flex-end; justify-content: space-between; font-size: calc(132 * var(--v)); }
.b4 { top: 50%; translate: 0 -50%; font-size: calc(124 * var(--v)); }
.facts { display: flex; gap: calc(44 * var(--v)); padding-bottom: calc(8 * var(--v)); }
.facts small { display: block; font-family: "Figtree", "Noto Sans SC", sans-serif; font-weight: 600; font-stretch: 100%; font-size: calc(13 * var(--v)); line-height: 1.2; letter-spacing: .08em; }
.facts b { display: block; margin-top: calc(6 * var(--v)); font-weight: 900; font-stretch: 70%; font-size: calc(44 * var(--v)); line-height: 1; }

/* entrances: words rise out of a blur, once */
.rv { opacity: 0; translate: 0 18px; transition: opacity 1s var(--ease) var(--d, 0s), translate 1s var(--ease) var(--d, 0s); }
.scene .rv { translate: 0 .3em; filter: blur(12px); transition: opacity .8s var(--ease) var(--d, 0s), translate .8s var(--ease) var(--d, 0s), filter .8s var(--ease) var(--d, 0s); }
.rv.in, .scene .rv.in { opacity: 1; translate: 0 0; filter: none; }

.pill { display: inline-flex; align-items: center; justify-content: center; height: calc(46 * var(--u)); padding: 0 calc(36 * var(--u)); border-radius: 999px; background: var(--cocoa); color: var(--cream); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 88%; font-size: calc(17 * var(--u)); letter-spacing: .02em; text-transform: uppercase; white-space: nowrap; }
.pill { transition: background .3s; }
.pill:hover { background: var(--ink); }

/* menu */
.menu { position: relative; background: var(--butter); padding: calc(52 * var(--u)) calc(58 * var(--u)) calc(52 * var(--u)); }
.menu .top { display: flex; justify-content: space-between; align-items: flex-end; }
.menu h2 { font-size: calc(94 * var(--u)); font-stretch: 71%; }
.menu .top p { width: calc((100% - 85 * var(--u)) / 2); font-size: calc(18.2 * var(--u)); line-height: 1.4; color: var(--ink); text-wrap: balance; }
.menu .top p span { display: block; max-width: calc(470 * var(--u)); }
.cols { display: grid; grid-template-columns: 1fr 1fr; column-gap: calc(85 * var(--u)); margin-top: calc(34 * var(--u)); }
.item { display: grid; grid-template-columns: 1fr auto; align-items: baseline; min-height: calc(98 * var(--u)); padding: calc(16 * var(--u)) 0; border-top: 1.5px solid rgba(90,52,24,.4); }
.item h3 { font-size: calc(31 * var(--u)); font-stretch: 69%; line-height: 1; transition: translate .35s var(--ease); }
.item:hover h3 { translate: calc(10 * var(--u)) 0; }
.item b { font-family: "Archivo", sans-serif; font-weight: 800; font-stretch: 85%; font-size: calc(25 * var(--u)); line-height: 1; }
.item p { grid-column: 1 / -1; margin-top: calc(6 * var(--u)); padding-right: calc(70 * var(--u)); font-size: calc(18.2 * var(--u)); line-height: 1.3; color: var(--ink); text-wrap: balance; }
.menu .pill { margin-top: calc(18 * var(--u)); }

/* dough */
.dough { position: relative; background: var(--deep); padding: calc(34 * var(--u)); }
.dough img { position: absolute; top: 0; right: 0; width: 60%; height: 100%; object-fit: cover; object-position: 50% 58%; }
.sheet { position: relative; width: calc(640 * var(--u)); padding: calc(34 * var(--u)) calc(46 * var(--u)) calc(36 * var(--u)); background: var(--card); }
.eyebrow { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: calc(15 * var(--u)); letter-spacing: .02em; text-transform: uppercase; }
.sheet h2 { margin-top: calc(14 * var(--u)); font-size: calc(72 * var(--u)); font-stretch: 74%; }
.sheet > p { margin-top: calc(20 * var(--u)); font-size: calc(18.2 * var(--u)); line-height: 1.4; color: var(--ink); text-wrap: pretty; }
.nums { display: grid; grid-template-columns: 1fr 1.15fr 1fr; margin-top: calc(22 * var(--u)); padding-top: calc(20 * var(--u)); border-top: 1.5px solid rgba(90,52,24,.3); }
.nums div + div { padding-left: calc(28 * var(--u)); border-left: 1.5px solid rgba(90,52,24,.3); }
.nums b { display: block; font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 900; font-stretch: 70%; font-size: calc(38 * var(--u)); line-height: 1; white-space: nowrap; }
.nums span { display: block; margin-top: calc(10 * var(--u)); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: max(12px, calc(13.5 * var(--u))); letter-spacing: .02em; text-transform: uppercase; }

/* visit */
.visit { background: var(--sky); padding: calc(40 * var(--u)) calc(58 * var(--u)); display: grid; grid-template-columns: 1fr 1fr; column-gap: calc(85 * var(--u)); align-items: stretch; }
.visit .side { display: flex; flex-direction: column; align-items: flex-start; }
.visit h2 { font-size: calc(77 * var(--u)); font-stretch: 76%; }
.where { display: grid; grid-template-columns: 1fr 1fr; width: 100%; margin-top: calc(28 * var(--u)); padding-top: calc(20 * var(--u)); border-top: 1.5px solid rgba(90,52,24,.35); }
.where div + div { padding-left: calc(36 * var(--u)); border-left: 1.5px solid rgba(90,52,24,.35); }
.where h3 { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 88%; font-size: calc(17 * var(--u)); letter-spacing: .01em; text-transform: uppercase; }
.where p { margin-top: calc(8 * var(--u)); font-size: calc(19.6 * var(--u)); line-height: 1.33; color: var(--ink); }
.visit .pill { margin-top: auto; }
.visit img { width: 100%; height: calc(375 * var(--u)); object-fit: cover; object-position: 50% 74%; }

/* footer */
.foot { background: var(--ink); color: var(--cream); padding: calc(40 * var(--u)) calc(58 * var(--u)) calc(30 * var(--u)); }
.foot .row { display: flex; justify-content: space-between; align-items: flex-start; }
.foot .line { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 78%; font-size: calc(38 * var(--u)); line-height: 1.1; letter-spacing: -.01em; }
.foot .lists { display: grid; grid-template-columns: repeat(3, calc(170 * var(--u))); }
.foot h3 { margin-bottom: calc(8 * var(--u)); font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 90%; font-size: calc(15 * var(--u)); letter-spacing: .03em; text-transform: uppercase; }
.foot .lists a { display: block; width: fit-content; font-size: calc(17 * var(--u)); line-height: 1.5; transition: color .3s; }
.foot .lists a:hover { color: var(--butter); }
.foot .big { margin: calc(26 * var(--u)) 0 0 calc(-6 * var(--u)); font-size: calc(199 * var(--u)); font-stretch: 63%; line-height: .8; white-space: nowrap; color: var(--butter); }

/* Chinese: lines break at punctuation only, heavier leading for the display type */
html[lang="zh-CN"] body { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] :is(.d, .intro, .plate p, .links a, .pill, .eyebrow, .facts small, .line, .hello) { letter-spacing: 0; }
html[lang="zh-CN"] :is(h2, .beat, .plate h3).d { line-height: 1.12; }
html[lang="zh-CN"] :is(.b2, .b4) { font-size: calc(104 * var(--v)); }
html[lang="zh-CN"] .facts small { font-size: calc(15 * var(--v)); }
html[lang="zh-CN"] .nums span { font-size: max(13px, calc(14 * var(--u))); }
html[lang="zh-CN"] .plate .meta { font-size: max(13px, calc(15 * var(--v))); }
html[lang="zh-CN"] .menu h2 { font-size: calc(80 * var(--u)); }
html[lang="zh-CN"] .sheet h2, html[lang="zh-CN"] .visit h2 { font-size: calc(62 * var(--u)); }
html[lang="zh-CN"] .plate h3 { font-size: calc(38 * var(--v)); }
html[lang="zh-CN"] .intro { font-size: calc(23 * var(--v)); line-height: 1.5; }
html[lang="zh-CN"] .plate p { font-size: calc(18 * var(--v)); line-height: 1.5; }

/* phones and upright tablets */
@media (max-width: 820px), (orientation: portrait) and (max-width: 1100px) {
  :root { --v: calc(100vw / 390); --u: calc(100vw / 390); }
  .s1 .pic { object-position: 58% 50%; }
  .s1 .shade { background: linear-gradient(180deg, rgba(42,28,18,0) 58%, rgba(42,28,18,.66) 100%), linear-gradient(180deg, rgba(255,222,196,.94) 0%, rgba(255,214,190,.8) 17%, rgba(255,206,184,0) 40%); }
  .s2 .pic { object-position: 58% 50%; }
  .s3 .pic { object-position: 24% 50%; }
  .s4 .pic { object-position: 72% 50%; }
  .s2 .shade { background: linear-gradient(0deg, rgba(30,18,10,.88) 0%, rgba(30,18,10,.5) 36%, rgba(30,18,10,0) 64%); }
  .s4 .shade { background: linear-gradient(180deg, rgba(20,14,6,.8) 0%, rgba(20,14,6,.45) 32%, rgba(20,14,6,0) 54%); }
  .nav { left: calc(18 * var(--v)); right: calc(18 * var(--v)); top: calc(16 * var(--v)); height: calc(28 * var(--v)); }
  .logo { font-size: calc(22 * var(--v)); }
  .tools { margin-left: calc(16 * var(--v)); }
  .links { gap: calc(12 * var(--v)); }
  .links a { font-size: calc(12 * var(--v)); }
  .links a:nth-child(2) { display: none; }
  .lang { font-size: calc(12 * var(--v)); }
  .lang button { padding: calc(6 * var(--v)) calc(8 * var(--v)); }
  .intro { left: calc(18 * var(--v)); top: calc(66 * var(--v)); width: calc(330 * var(--v)); font-size: calc(16 * var(--v)); line-height: 1.35; }
  .plate { right: auto; left: calc(18 * var(--v)); top: calc(152 * var(--v)); width: calc(236 * var(--v)); padding: calc(14 * var(--v)) calc(16 * var(--v)); }
  .plate h3 { font-size: calc(28 * var(--v)); }
  .plate p { margin-top: calc(8 * var(--v)); font-size: calc(14 * var(--v)); }
  .plate .meta { margin-top: calc(10 * var(--v)); padding-top: calc(10 * var(--v)); font-size: calc(12 * var(--v)); }
  .hello { left: calc(18 * var(--v)); bottom: calc(76 * var(--v)); font-size: calc(26 * var(--v)); }
  .word { left: calc(17 * var(--v)); bottom: calc(22 * var(--v)); font-size: calc(54 * var(--v)); }
  .beat { left: calc(18 * var(--v)); }
  .b2 { top: auto; bottom: calc(28 * var(--v)); translate: none; font-size: calc(54 * var(--v)); }
  .b3 { right: calc(18 * var(--v)); bottom: calc(28 * var(--v)); flex-direction: column; align-items: flex-start; gap: calc(18 * var(--v)); font-size: calc(66 * var(--v)); }
  .b4 { top: calc(40 * var(--v)); translate: none; font-size: calc(62 * var(--v)); }
  .facts { gap: calc(30 * var(--v)); padding: 0; }
  .facts small { font-size: calc(12 * var(--v)); }
  .facts b { font-size: calc(32 * var(--v)); }

  .menu { padding: calc(40 * var(--u)) calc(18 * var(--u)); }
  .menu .top { display: block; }
  .menu h2 { font-size: calc(56 * var(--u)); }
  .menu .top p { width: auto; margin-top: calc(16 * var(--u)); font-size: calc(15 * var(--u)); }
  .cols { grid-template-columns: 1fr; margin-top: calc(22 * var(--u)); }
  .item { min-height: 0; padding: calc(14 * var(--u)) 0; }
  .item h3 { font-size: calc(24 * var(--u)); }
  .item b { font-size: calc(20 * var(--u)); }
  .item p { padding-right: calc(24 * var(--u)); font-size: calc(14.5 * var(--u)); }
  .pill { height: calc(46 * var(--u)); padding: 0 calc(28 * var(--u)); font-size: calc(14 * var(--u)); }
  .menu .pill { margin-top: calc(12 * var(--u)); }

  .dough { padding: 0 calc(18 * var(--u)) calc(18 * var(--u)); }
  .dough img { position: relative; width: calc(100% + 36 * var(--u)); height: calc(250 * var(--u)); margin: 0 calc(-18 * var(--u)); }
  .sheet { width: auto; margin-top: calc(-36 * var(--u)); padding: calc(24 * var(--u)) calc(20 * var(--u)); }
  .eyebrow { font-size: calc(12 * var(--u)); }
  .sheet h2 { font-size: calc(54 * var(--u)); }
  .sheet > p { font-size: calc(15 * var(--u)); }
  .nums { grid-template-columns: repeat(3, 1fr); }
  .nums div + div { padding-left: calc(12 * var(--u)); }
  .nums b { font-size: calc(28 * var(--u)); }
  .nums span { font-size: calc(12 * var(--u)); }

  .visit { grid-template-columns: 1fr; row-gap: calc(26 * var(--u)); padding: calc(40 * var(--u)) calc(18 * var(--u)) calc(18 * var(--u)); }
  .visit h2 { font-size: calc(48 * var(--u)); }
  .where div + div { padding-left: calc(16 * var(--u)); }
  .where h3 { font-size: calc(14 * var(--u)); }
  .where p { font-size: calc(15 * var(--u)); }
  .visit .pill { margin-top: calc(24 * var(--u)); }
  .visit img { height: calc(240 * var(--u)); }

  .foot { padding: calc(36 * var(--u)) calc(18 * var(--u)) calc(26 * var(--u)); }
  .foot .row { display: block; }
  .foot .line { font-size: calc(30 * var(--u)); }
  .foot .lists { grid-template-columns: repeat(3, 1fr); margin-top: calc(24 * var(--u)); }
  .foot h3 { font-size: calc(12 * var(--u)); }
  .foot .lists a { font-size: calc(14.5 * var(--u)); line-height: 1.7; }
  .foot .big { margin: calc(26 * var(--u)) 0 0 calc(-1 * var(--u)); font-size: calc(54 * var(--u)); }

  html[lang="zh-CN"] :is(.b2, .b4) { font-size: calc(54 * var(--v)); }
  html[lang="zh-CN"] .b3 { font-size: calc(58 * var(--v)); }
  html[lang="zh-CN"] .menu h2 { font-size: calc(50 * var(--u)); }
  html[lang="zh-CN"] .sheet h2 { font-size: calc(44 * var(--u)); }
  html[lang="zh-CN"] .visit h2 { font-size: calc(48 * var(--u)); }
  html[lang="zh-CN"] .plate h3 { font-size: calc(24 * var(--v)); }
  html[lang="zh-CN"] .intro { font-size: calc(15 * var(--v)); }
  html[lang="zh-CN"] .plate p { font-size: calc(13.5 * var(--v)); }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .rv, .scene .rv { opacity: 1; translate: none; filter: none; }
  .scene .pic { transform: none !important; }
}
```

## Navigation
- **Layout:** absolute on the first photo, 26px from the top, 44px from the left, 36px from the right, 34px tall, no background. It scrolls away with the photo.
- **Content:** "CASA LIMONETTA" (Archivo 900, width 72%, 32px, #5A3418); links "Menu", "Our dough", "Visit" (Archivo 800, width 96%, 14.5px, capitals, 50px apart); at the right end the switch "EN" / "中文" in a square #F6EEDF box with 3px padding, the active half #5A3418 with #FBF4E2 text.
- **Motion:** hovering a link draws a 2px underline from the left in 350ms.

## Hero photo
- **Photo:** `https://images.pexels.com/photos/3225528/pexels-photo-3225528.jpeg?auto=compress&cs=tinysrgb&w=1600`, `object-fit: cover`, `object-position: 50% 54%`. Two gradients sit on it: a peach glow from the top left corner (`rgba(255,222,196,.94)` to 0 at 82%) behind the dark copy, and brown from the bottom (`rgba(42,28,18,.62)` to 0 at 52%) behind the name.
- **Paragraph (25px / 1.28, #2A1C12, 430px wide, 45px from the left, 112px from the top):** "A supper house above the harbour. Lemons from the wall outside, pasta rolled the same afternoon, one long sitting a night."
- **Tonight's card (372px wide, 36px from the right, 94px from the top, #F6EEDF, square corners, no shadow):** headline "Tonight's / Spaghetti · 17" (Archivo 900, width 65%, 44px / 0.98, capitals, #5A3418); "Slow tomato, lemon peel and a spoon of the pasta water." (20.4px / 1.24); a 1px `rgba(90,52,24,.35)` line; "With a glass of white" (Archivo 800, 13.5px, capitals).
- **Greeting (46px, #FBF4E2, 206px from the bottom):** "Good evening,".
- **Name (h1, Archivo 900, width 63%, 205px / 0.9, capitals, #FBF4E2, 14px from the bottom, 40px from the left, one line):** "Casa Limonetta".
- **Motion:** paragraph, card, greeting and name rise in that order, see Load.

## Lemon photo
- **Photo:** `https://images.pexels.com/photos/18523348/pexels-photo-18523348.jpeg?auto=compress&cs=tinysrgb&w=1600` with a dark gradient from the left (`rgba(30,18,10,.78)` to 0 at 66%).
- **Sentence (Archivo 900, width 65%, 112px / 0.9, white, left 44px, vertically centred), three lines:** "Picked at four, / still warm / from the wall."
- **Motion:** each line rises 0.3em out of a 12px blur over 800ms, 70ms apart, once.

## Dough photo
- **Photo:** `https://images.pexels.com/photos/6287310/pexels-photo-6287310.jpeg?auto=compress&cs=tinysrgb&w=1600` with a dark gradient from the bottom (`rgba(30,18,10,.86)` to 0 at 62%).
- **Sentence (132px, bottom left, 44px margins), two lines:** "Rolled / at five."
- **Three facts at the bottom right, 44px apart:** labels "Yolks", "Rest", "Thickness" (Figtree 600, 13px, tracking 0.08em, capitals) over "30", "40 min", "2 mm" (Archivo 900, width 70%, 44px).
- **Motion:** same rise as the lemon sentence; the facts follow at 160ms.

## Fork photo
- **Photo:** `https://images.pexels.com/photos/6287546/pexels-photo-6287546.jpeg?auto=compress&cs=tinysrgb&w=1600` with a dark gradient from the left (`rgba(20,14,6,.5)` to 0 at 60%).
- **Sentence (124px, left 44px, vertically centred), three lines:** "This is / the forkful / you came for."
- **Motion:** same rise, 70ms between lines.

## Menu
- **Layout:** #F1D58A, padding 52px 58px. Top row: headline left, paragraph in the right column, bottoms aligned. Then two equal columns 85px apart with three dishes each, then the button.
- **Headline (h2, Archivo 900, width 71%, 94px / 0.9, capitals, #5A3418):** "Lit at seven. / Empty by ten."
- **Paragraph (18.2px / 1.4, #2A1C12, max 470px):** "A short card that follows the boats and the garden. Six plates, written each afternoon, and gone when the pans are."
- **Dishes:** a 1.5px `rgba(90,52,24,.4)` line on top, name (Archivo 900, width 69%, 31px, capitals) and price (Archivo 800, 25px) on one baseline, note below (18.2px / 1.3). Left: "Spaghetti, slow tomato" 17 "Four hours on the back burner, finished with lemon peel."; "Anchovies on toast" 9 "Salted here in spring, laid over cold butter."; "Ribbons, brown butter" 16 "Wide pasta, sage leaves and a hard sheep's cheese." Right: "Whole fish, salt crust" 28 "Whatever came in today, cracked open at the table."; "Bitter leaves" 8 "Chicory, toasted almonds and yesterday's bread."; "Lemon ice" 6 "Served in the lemon, with a pinch of sea salt."
- **Button:** "Book a table", pill 46px tall, 36px side padding, #5A3418, Archivo 800 17px capitals in #FBF4E2; hover turns it #2A1C12 in 300ms.
- **Motion:** headline, paragraph and dishes fade up 18px over 1s once. Hovering a dish moves its name 10px to the right in 350ms.

## Dough section
- **Layout:** #451E0F with 34px padding. `https://images.pexels.com/photos/4377233/pexels-photo-4377233.jpeg?auto=compress&cs=tinysrgb&w=1400` fills the right 60% at full height. A square #F6EEDF sheet, 640px wide, padding 34px 46px, overlaps its left edge.
- **Content:** "Our afternoon dough" (Archivo 800, 15px, capitals); h2 "Short rest. / Long table." (Archivo 900, width 74%, 72px / 0.9); "Flour, yolks and a little patience. We roll it by hand at five, cut it at six and never keep it for tomorrow." (18.2px / 1.4); below a 1.5px line three columns split by 1.5px lines: "30" "Yolks a kilo", "40 min" "At rest", "18:00" "Knives out" (38px numbers, 13.5px labels).
- **Motion:** the pieces fade up 18px over 1s once.

## Visit
- **Layout:** #CFE0F4, padding 40px 58px, two equal columns 85px apart. The button sits on the photo's bottom edge.
- **Content:** h2 "Come hungry. / Linger late." (width 76%, 77px / 0.9); two columns under a 1.5px line: "The house" with "11 Lantern Steps / above the old harbour", "Evenings" with "19:00 – 23:30 / Closed Tuesday" (17px titles, 19.6px / 1.33 text); pill "Get directions".
- **Photo:** `https://images.pexels.com/photos/19965093/pexels-photo-19965093.jpeg?auto=compress&cs=tinysrgb&w=1400`, 375px tall, `object-position: 50% 74%`.
- **Motion:** headline and details fade up 18px over 1s once.

## Footer
- **Layout:** #2A1C12, padding 40px 58px 30px. "Lamps on at seven." (Archivo 800, width 78%, 38px, #FBF4E2) on the left; three 170px lists on the right: Explore (Menu, Our dough, Evening), Find us (Directions, Hours, Contact), Follow (Photos, Letters), 17px / 1.5.
- **Name:** "Casa Limonetta" again, 199px, width 63%, #F1D58A, one line, 26px below.
- **Motion:** the line and the lists fade up 18px over 1s; links turn #F1D58A on hover in 300ms.

## Language (EN / 中文)
- Default `en`; the choice is stored in `localStorage.lang` inside try/catch and mirrored to `<html lang>` (`en` / `zh-CN`). The switch stays visible at 390px.
- Every string goes through `t()`, which looks up the English text here. "Casa Limonetta" stays in English. Switching must not replay the entrances. Chinese lines break only at punctuation (`word-break: keep-all`). The Chinese dictionary must be exactly this:
```json
{
  "Casa Limonetta · Supper house above the harbour": "Casa Limonetta · 港口上方的晚餐小馆",
  "Main": "主导航",
  "Language": "语言",
  "Menu": "菜单",
  "Our dough": "手工面",
  "Visit": "到店",
  "A harbour village on a cliff at dusk, lamps coming on above the boats": "黄昏的悬崖港口小镇，船只上方亮起灯火",
  "A supper house above the harbour. Lemons from the wall outside, pasta rolled the same afternoon, one long sitting a night.": "港口上方的晚餐小馆。柠檬摘自门外的院墙，面条当天下午手擀，每晚只开一轮，慢慢吃。",
  "Tonight's": "今晚的",
  "Spaghetti · 17": "番茄意面 · 17",
  "Slow tomato, lemon peel and a spoon of the pasta water.": "慢炖番茄，刨一点柠檬皮，再加一勺煮面水。",
  "With a glass of white": "配一杯白葡萄酒",
  "Good evening,": "晚上好，",
  "Ripe lemons hanging from a wooden pergola": "木棚架上垂下的成熟柠檬",
  "Picked at four,": "四点摘下，",
  "still warm": "还带着",
  "from the wall.": "墙边的余温。",
  "Hands lifting a sheet of pasta dough on a rolling pin over a floured table": "双手用擀面杖提起一张面皮，桌上撒满面粉",
  "Rolled": "五点",
  "at five.": "开擀。",
  "Yolks": "蛋黄",
  "Rest": "醒面",
  "40 min": "40 分钟",
  "Thickness": "厚度",
  "2 mm": "2 毫米",
  "Spaghetti in tomato sauce wound tightly around a fork": "叉子上紧紧卷起的番茄意面",
  "This is": "你来，",
  "the forkful": "就为了",
  "you came for.": "这一口。",
  "Lit at seven.": "七点亮灯。",
  "Empty by ten.": "十点吃光。",
  "A short card that follows the boats and the garden. Six plates, written each afternoon, and gone when the pans are.": "菜单很短，跟着渔船和菜园走。每天下午写好六道菜，锅空了就收。",
  "Spaghetti, slow tomato": "慢炖番茄意面",
  "Four hours on the back burner, finished with lemon peel.": "小火炖足四小时，出锅前刨柠檬皮。",
  "Anchovies on toast": "鳀鱼烤面包",
  "Salted here in spring, laid over cold butter.": "春天自己腌的鳀鱼，铺在冷黄油上。",
  "Ribbons, brown butter": "焦化黄油宽面",
  "Wide pasta, sage leaves and a hard sheep's cheese.": "宽面配鼠尾草叶，再刨上硬质羊奶酪。",
  "Whole fish, salt crust": "盐焗整鱼",
  "Whatever came in today, cracked open at the table.": "当天到什么鱼就做什么，上桌再敲开。",
  "Bitter leaves": "苦叶沙拉",
  "Chicory, toasted almonds and yesterday's bread.": "菊苣、烤杏仁，加上隔夜面包丁。",
  "Lemon ice": "柠檬冰",
  "Served in the lemon, with a pinch of sea salt.": "盛在柠檬壳里，撒一小撮海盐。",
  "Book a table": "预订座位",
  "Fingers pulling apart fresh ribbons of pasta on a dark table": "手指在深色桌面上拨开新鲜的宽面条",
  "Our afternoon dough": "每天下午的面团",
  "Short rest.": "面醒一会儿。",
  "Long table.": "人坐一整晚。",
  "Flour, yolks and a little patience. We roll it by hand at five, cut it at six and never keep it for tomorrow.": "面粉、蛋黄，加一点耐心。五点手擀，六点切面，从不留到第二天。",
  "Yolks a kilo": "每公斤蛋黄",
  "At rest": "静置醒面",
  "Knives out": "开始切面",
  "Come hungry.": "空着肚子来。",
  "Linger late.": "坐到很晚。",
  "The house": "地址",
  "11 Lantern Steps": "灯笼台阶 11 号",
  "above the old harbour": "老港口上方",
  "Evenings": "营业时间",
  "19:00 – 23:30": "19:00–23:30",
  "Closed Tuesday": "周二休息",
  "Get directions": "查看路线",
  "The dining room: white tablecloths, cane chairs, a stone wall and tall windows": "餐厅内景：白桌布、藤椅、石墙和高窗",
  "Lamps on at seven.": "七点亮灯。",
  "Explore": "浏览",
  "Evening": "今晚",
  "Find us": "找到我们",
  "Directions": "路线",
  "Hours": "时间",
  "Contact": "联系",
  "Follow": "关注",
  "Photos": "照片",
  "Letters": "来信"
}
```

## Interaction
- Stacked photos: let p run from 0 to 1 while a photo slides from the bottom of the window to the top. Its image scales from 1.16 to 1 with p. While the next photo covers it, the image scales from 1 to 1.12 and a #2A1C12 layer over it goes from 0 to 0.55 opacity. Values follow the scroll position directly, with no spring.
- Links to a section scroll there smoothly; with reduced motion they jump (0ms).

## Load
- 100ms paragraph, 200ms card, 320ms greeting, 400ms name. Each rises 0.3em out of a 12px blur in 800ms with `cubic-bezier(.2,.7,.2,1)`. The navigation is there from 0ms.

## Responsive
- Up to 820px wide (and upright tablets up to 1100px) one unit is `100vw / 390`.
- At 390×844: name 54px; navigation keeps "Menu", "Visit" and the switch; the paragraph is 16px and the card (236px wide) moves under it at the left. Photo sentences are 54–66px; the lemon and dough sentences sit at the bottom, the fork sentence at the top, and the facts go under "Rolled / at five.".
- Menu, visit and footer become 1 column; the dough photo is 250px tall on top and the sheet overlaps it by 36px; the footer lists stay in 3 columns.

## Reduced motion / fallback
- With `prefers-reduced-motion`: all words are visible from 0ms, photos stay at scale 1 without darkening, and the photos still stack because that is plain scrolling.

## Design constraints
- Use only #2A1C12, #5A3418, #451E0F, #F1D58A, #CFE0F4, #F6EEDF, #FBF4E2, #C9B9A3 (photo placeholder) and white. No other accent.
- No box shadows, no text shadows, no outlines around cards. Panels are flat and have square corners; only the two buttons are pills.
- Headlines are always Archivo 900 condensed capitals with a line height of 0.9.
- Do not add sections, icons, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- The first screen is one photo with the name on one line across at least 90% of the width.
- Scrolling 1 screen covers the harbour with the lemons while the harbour grows and darkens.
- Four photos, then yellow, dark red, pale blue and brown bands with no gaps between them.
- At 390px every headline line stays on one line and nothing scrolls sideways.
- In Chinese no word is split across two lines.
- Content: no real brands, logos or domains.
