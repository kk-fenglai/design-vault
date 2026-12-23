# Prompt: Lowhum "Hear it failing weeks before it stops." machine-listening AI site

Build a full-page **landing page for a fictional AI product, Lowhum**, a small microphone that clamps onto a factory machine and hears faults early. The first screen is black with one folded ribbon of light arching across it, made of fine grain and dust; a small stretch on its right side shakes and throws orange sparks. Below it sit a two-line headline and two metal buttons. Further down, a full-width sound chart shows forty days of one fan, with an orange line appearing on day 12, and two buttons play the healthy and the failing sound. Use React 19 with lucide-react for icons and plain CSS (it also works inside a Tailwind CSS v4 project). No animation library: load animation is CSS, the ribbon is a 2D canvas, the sound is Web Audio. Photos are listed with exact URLs below. Fonts: Inter 400–600 and Instrument Serif italic from Google Fonts, with Noto Sans SC and Noto Serif SC for Chinese. With an EN / 中文 switch (English by default).

If the user gives their own product, photos, prices or contact details, use those instead of the ones below.

## Scene and scale
- Background #000000 everywhere. The page fills the window edge to edge at every size; there is no page max-width.
- Reference viewports 1440×900 and 390×844. Side margin `clamp(20px, 5vw, 9rem)`: 72px at 1440, 20px at 390.
- Root font size `clamp(16px, 1.111vw, 28px)`, so rem values grow on large monitors.
- The first screen is exactly one window tall (`100svh`, at least 640px).
- Layers in the first screen: ribbon canvas (top 66 % of the height), then text, then the header at z-index 10.

## Global styles
Load this exact stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap`

White text, #b4b4b4 for paragraphs, #9a9a9a for the one serif phrase in each heading, #f26b1d only for faults. Radius 5–7px on every control, card and photo. Paste this CSS as it is; every size, colour, hover and breakpoint is in it:

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&family=Noto+Sans+SC:wght@400;500&family=Noto+Serif+SC:wght@400&display=swap");

:root { font-size: clamp(16px, 1.111vw, 28px); }
html { background: #000; scroll-behavior: auto; }
html, body { margin: 0; overflow-x: clip; }
body { background: #000; }

.lh { --muted: #9a9a9a; --line: rgba(255, 255, 255, .16); --metal: rgba(198, 198, 198, .5); --hot: #f26b1d; --x: clamp(20px, 5vw, 9rem);
  background: #000; color: #fff; font: 400 1rem/1.55 "Inter", "Noto Sans SC", system-ui, sans-serif; letter-spacing: -.011em; -webkit-font-smoothing: antialiased; }
.lh *, .lh *::before, .lh *::after { box-sizing: border-box; }
:where(.lh) :where(h1, h2, h3, p, ul, ol, li) { margin: 0; padding: 0; }
.lh ul, .lh ol { list-style: none; }
.lh a { color: inherit; text-decoration: none; }
.lh button { font: inherit; letter-spacing: inherit; color: inherit; cursor: pointer; }
.lh img, .lh canvas, .lh svg { display: block; }
.lh svg { flex: none; }
.lh summary span, .lh p, .lh h1, .lh h2, .lh h3 { text-wrap: balance; }
.lh :focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.lh section[id] { scroll-margin-top: 1rem; }
html[lang="zh-CN"] .lh { letter-spacing: 0; line-height: 1.7; word-break: keep-all; overflow-wrap: anywhere; }

/* headings: white grotesk with one grey serif phrase */
.lh-h { font-weight: 500; font-size: clamp(34px, calc(1.2rem + 2.9vw), 112px); line-height: 1.1; letter-spacing: -.045em; }
.lh-h em { font: italic 400 1.08em/1 "Instrument Serif", "Noto Serif SC", serif; letter-spacing: -.02em; color: var(--muted); }
html[lang="zh-CN"] .lh-h { letter-spacing: 0; line-height: 1.3; font-size: clamp(28px, calc(.9rem + 2.6vw), 98px); }
html[lang="zh-CN"] .lh-h em { font-style: normal; font-size: 1em; letter-spacing: 0; line-height: inherit; }
.lh-lede { color: #b4b4b4; max-width: 31rem; }

/* metal controls */
.lh-btn { position: relative; overflow: hidden; display: inline-flex; align-items: center; justify-content: center; gap: .55rem; height: 2.75rem; padding: 0 1.15rem; border-radius: 6px; border: 1px solid #fff;
  background: linear-gradient(180deg, #fff 0%, #e7e7e7 48%, #cfcfcf 100%); color: #111 !important; font-size: .9rem; font-weight: 500; line-height: 1; white-space: nowrap; transition: box-shadow .35s, border-color .35s, background-color .35s; }
.lh-btn::after { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, transparent 20%, rgba(255, 255, 255, .5) 48%, transparent 76%); transform: translateX(-130%); transition: transform .65s ease; }
.lh-btn:hover { box-shadow: 0 0 24px rgba(186, 208, 255, .38); }
.lh-btn:hover::after { transform: translateX(130%); }
.lh-ghost { border-color: var(--metal); background: linear-gradient(135deg, rgba(255, 255, 255, .14), rgba(0, 0, 0, .55) 48%, rgba(170, 185, 210, .12)), #0b0b0b; color: #fff !important; }
.lh-ghost::after { opacity: .35; }
.lh-ghost:hover { border-color: rgba(230, 236, 255, .85); }
.lh-ghost[aria-pressed="true"] { border-color: #fff; background: #2c2c2c; }

/* header */
.lh-head { position: absolute; inset: 0 0 auto 0; z-index: 10; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 1rem; padding: 1.35rem var(--x); font-size: .875rem; }
.lh-logo { justify-self: start; display: inline-flex; align-items: center; gap: .55rem; font-size: 1.05rem; font-weight: 600; letter-spacing: -.03em; }
.lh-logo svg { width: 1.5rem; height: 1.5rem; }
.lh-nav { display: flex; gap: .5rem; }
.lh-nav a { display: flex; align-items: center; height: 2.5rem; padding: 0 1.1rem; border: 1px solid var(--metal); border-radius: 7px; background: linear-gradient(105deg, #050505 0%, #2a2a2a 48%, #4a4a4a 100%); color: #f3f3f3; white-space: nowrap; transition: border-color .35s, box-shadow .35s; }
.lh-nav a:hover { border-color: rgba(235, 235, 235, .9); box-shadow: 0 0 18px rgba(200, 210, 230, .2); }
.lh-tools { justify-self: end; display: flex; align-items: center; gap: .9rem; }
.lh-lang { display: flex; gap: .1rem; white-space: nowrap; }
.lh-lang button { min-height: 2.5rem; padding: 0 .4rem; border: 0; background: none; color: var(--muted); font-size: .82rem; }
.lh-lang button[aria-pressed="true"] { color: #fff; }
.lh-lang button:hover { color: #fff; }
.lh-menu { display: none; }

/* hero */
.lh-hero { position: relative; display: flex; flex-direction: column; height: 100vh; height: 100svh; min-height: 640px; overflow: hidden; }
.lh-wave { position: absolute; left: 0; top: 0; width: 100%; height: 66%; }
.lh-copy { position: relative; margin-top: auto; padding: 0 var(--x); display: flex; flex-direction: column; align-items: center; text-align: center; }
.lh-badge { display: inline-flex; align-items: center; gap: .5rem; margin-bottom: 1.2rem; padding: .5rem .9rem; border-radius: 5px; background: linear-gradient(90deg, #5f5f5f 0%, #2a2a2a 52%, #0a0a0a 100%); color: #f2f2f2; font-size: .8rem; line-height: 1.3; white-space: nowrap; }
.lh-row { display: block; white-space: nowrap; }
.lh-copy .lh-lede { margin-top: 1.1rem; }
.lh-acts { display: flex; flex-wrap: wrap; justify-content: center; gap: .65rem; margin-top: 1.6rem; }
.lh-stats { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; gap: 1.5rem; padding: clamp(28px, 7.2vh, 5.5rem) var(--x) 2.1rem; color: #d8d8d8; font-size: .875rem; }
.lh-stats li:last-child { justify-self: end; }
.lh-stats li { display: inline-flex; align-items: center; gap: .75rem; white-space: nowrap; }
.lh-stats svg { width: 1.2rem; height: 1.2rem; color: #fff; }
@keyframes lh-up { from { opacity: 0; transform: translateY(16px); } }
@keyframes lh-in { from { opacity: 0; } }
.lh-wave { animation: lh-in 1.6s ease both; }
.lh-up { animation: lh-up 1s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(var(--d, 0) * 1ms); }

/* sections */
.lh-sec { padding: clamp(88px, calc(2.2rem + 7vw), 240px) var(--x) 0; }
.lh-top { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 1.5rem 3rem; }

.lh-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3.25rem ; }
.lh-photo { overflow: hidden; border-radius: 7px; background: #111; }
.lh-photo img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.05) brightness(.86); transition: transform .9s cubic-bezier(.16, 1, .3, 1), filter .9s; }
.lh-cards .lh-photo { aspect-ratio: 4 / 4.4; }
.lh-cards li:hover img { transform: scale(1.035); filter: grayscale(1) contrast(1.05) brightness(1); }
.lh-trace { width: 100%; height: 4rem; margin: 1.1rem 0 .9rem; }
.lh-h3 { font-weight: 500; font-size: 1.5rem; line-height: 1.25; letter-spacing: -.03em; }
html[lang="zh-CN"] .lh-h3 { letter-spacing: 0; }
.lh-cards p { margin-top: .5rem; color: #b4b4b4; max-width: 25rem; }
.lh-cards .lh-notice { margin-top: .9rem; color: #fff; font-size: .875rem; }

.lh-play { display: flex; gap: .65rem; }
.lh-sec .lh-lede { margin-top: 1.1rem; }
.lh-chart { position: relative; margin: 3.25rem calc(var(--x) * -1) 0; height: clamp(260px, 27rem, 720px); cursor: crosshair; }
.lh-chart canvas { width: 100%; height: 100%; }
.lh-cursor { position: absolute; top: 0; bottom: 0; left: 0; width: 1px; background: #fff; opacity: 0; pointer-events: none; transition: opacity .2s; }
.lh-cursor p { position: absolute; top: 1rem; left: .6rem; padding: .3rem .6rem; border-radius: 5px; background: #fff; color: #111; font-size: .8rem; line-height: 1.3; white-space: nowrap; }
.lh-cursor.is-left p { left: auto; right: .6rem; }
.lh-notes { display: grid; grid-template-columns: 11fr 18fr 11fr; margin: 0 calc(var(--x) * -1); }
.lh-notes li { position: relative; padding: 1.75rem 1.5rem 0 0; }
.lh-notes li:first-child { padding-left: var(--x); }
.lh-notes li::before { content: ""; position: absolute; top: 0; left: 0; width: 1px; height: 1.1rem; background: #fff; }
.lh-notes li:first-child::before { left: var(--x); }
.lh-notes p { max-width: 23rem; margin-top: .35rem; color: #b4b4b4; }
.lh-notes li:nth-child(2)::before { background: var(--hot); }

.lh-how { display: grid; grid-template-columns: 1.08fr 1fr; gap: 5.5rem; align-items: stretch; }
.lh-machine { position: relative; min-height: 40rem; }
.lh-machine .lh-photo { position: absolute; inset: 0; }
.lh-order { position: absolute; left: 1.25rem; bottom: 1.25rem; width: min(23rem, calc(100% - 2.5rem)); padding: 1.25rem 1.35rem 1.35rem; border-radius: 7px; background: #f4f4f4; color: #111; }
.lh-order p { font-size: .92rem; color: #444; }
.lh-order .lh-tag { display: flex; align-items: center; gap: .5rem; font-size: .8rem; }
.lh-order .lh-tag::before { content: ""; width: .5rem; height: .5rem; border-radius: 50%; background: var(--hot); }
.lh-order .lh-h3 { margin: .5rem 0 .35rem; font-size: 1.2rem; }
.lh-order .lh-due { margin-top: .8rem; color: #111; font-weight: 500; }
.lh-steps { display: flex; flex-direction: column; }
.lh-steps ol { flex: 1; display: grid; margin-top: 3rem; }
.lh-steps li { padding: 1.6rem 0; border-top: 1px solid var(--line); }
.lh-steps li:last-child { padding-bottom: 0; }
.lh-steps li p { margin-top: .4rem; max-width: 29rem; color: #b4b4b4; }

.lh-plans { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3.25rem; }
.lh-plans > li { display: flex; flex-direction: column; padding: 1.75rem; border: 1px solid var(--metal); border-radius: 7px; background: linear-gradient(115deg, #050505 0%, #161616 55%, #2b2b2b 100%); }
.lh-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: .2rem .7rem; margin-top: 2.6rem; }
.lh-price strong { font-weight: 500; font-size: 3.5rem; line-height: 1; letter-spacing: -.05em; }
.lh-price span { color: #b4b4b4; font-size: .92rem; }
.lh-plans ul { display: grid; gap: .6rem; margin: 1.6rem 0 2.2rem; }
.lh-plans ul li { display: flex; align-items: center; gap: .65rem; }
.lh-plans svg { width: 1rem; height: 1rem; }
.lh-plans .lh-btn { margin-top: auto; }
.lh-plans > .is-main { border-color: #fff; background: linear-gradient(180deg, #fff 0%, #ececec 55%, #d6d6d6 100%); color: #111; }
.lh-plans > .is-main .lh-price span { color: #4a4a4a; }
.lh-plans > .is-main .lh-btn { border-color: #111; background: #111; color: #fff !important; }
.lh-plans > .is-main .lh-btn::after { opacity: .25; }

.lh-faq { display: grid; grid-template-columns: 1fr 1.25fr; gap: 3rem 5.5rem; align-items: start; }
.lh-faq details { border-top: 1px solid var(--line); }
.lh-faq details:last-child { border-bottom: 1px solid var(--line); }
.lh-faq summary { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; padding: 1.3rem 0; font-size: 1.15rem; font-weight: 500; letter-spacing: -.02em; line-height: 1.4; cursor: pointer; list-style: none; }
html[lang="zh-CN"] .lh-faq summary { letter-spacing: 0; }
.lh-faq summary::-webkit-details-marker { display: none; }
.lh-faq summary svg { width: 1.15rem; height: 1.15rem; transition: transform .3s; }
.lh-faq details[open] summary svg { transform: rotate(45deg); }
.lh-faq details p { padding: 0 3rem 1.5rem 0; color: #b4b4b4; max-width: 36rem; }

.lh-close { position: relative; margin-top: clamp(88px, calc(2.2rem + 7vw), 240px); padding: 21.5rem var(--x) 0; overflow: hidden; display: flex; flex-direction: column; align-items: center; text-align: center; }
.lh-close .lh-wave { height: 25rem; animation: none; }
.lh-close > .lh-h, .lh-close > .lh-btn, .lh-close > p { position: relative; }
.lh-close .lh-btn { margin-top: 1.9rem; }
.lh-close > p { margin-top: 1rem; color: var(--muted); font-size: .875rem; }
.lh-foot { align-self: stretch; position: relative; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem 2.5rem; margin-top: 6rem; padding: 1.6rem 0 1.9rem; border-top: 1px solid var(--line); color: #b4b4b4; font-size: .875rem; text-align: left; }
.lh-foot nav { display: flex; flex-wrap: wrap; gap: .4rem 1.75rem; }
.lh-foot a { padding: .3rem 0; }
.lh-foot a:hover { color: #fff; }

@media (min-width: 901px) and (max-height: 760px) {
  .lh-hero { min-height: 560px; }
  .lh-hero .lh-h { font-size: 2.9rem; }
  .lh-hero .lh-badge { margin-bottom: .7rem; }
  .lh-hero .lh-acts { margin-top: 1.1rem; }
  .lh-hero .lh-stats { padding-top: 1.5rem; padding-bottom: 1.3rem; }
}
@media (max-width: 1100px) {
  .lh-how { gap: 3rem; }
  .lh-nav a { padding: 0 .8rem; }
}
@media (max-width: 900px) {
  .lh-head { grid-template-columns: 1fr auto; padding-top: 1rem; }
  .lh-head .lh-btn { display: none; }
  .lh-menu { display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border: 1px solid var(--metal); border-radius: 6px; background: #0b0b0b; }
  .lh-menu span, .lh-menu span::before { content: ""; display: block; width: 17px; height: 1.5px; background: #fff; transition: transform .25s; }
  .lh-menu span { transform: translateY(-3px); }
  .lh-menu span::before { transform: translateY(6px); }
  .is-open .lh-menu span { transform: rotate(45deg); }
  .is-open .lh-menu span::before { transform: rotate(-90deg); }
  .lh-nav { display: none; position: absolute; top: 100%; left: var(--x); right: var(--x); flex-direction: column; padding: .6rem; border: 1px solid var(--metal); border-radius: 7px; background: #0b0b0b; }
  .is-open .lh-nav { display: flex; }
  .lh-nav a { height: 3.25rem; font-size: 1.05rem; }
  .lh-stats li:last-child { justify-self: center; }
  .lh-stats { grid-template-columns: 1fr; justify-items: center; gap: .7rem; padding: 1.9rem var(--x) 1.6rem; }
  .lh-top { grid-template-columns: 1fr; }
  .lh-cards { grid-template-columns: 1fr; gap: 3rem; margin-top: 2.25rem; }
  .lh-cards .lh-photo { aspect-ratio: 4 / 3.4; }
  .lh-chart { margin-top: 2.25rem; height: 300px; }
  .lh-notes { grid-template-columns: 1fr; gap: 1.4rem; margin: 1.6rem 0 0; }
  .lh-notes li, .lh-notes li:first-child { padding: 0; display: grid; grid-template-columns: 5rem 1fr; }
  .lh-notes li::before { content: none; }
  .lh-notes li:nth-child(2) .lh-h3 { color: #ff8a47; }
  .lh-notes .lh-h3 { font-size: 1.1rem; line-height: 1.55; }
  .lh-notes p { margin: 0; }
  .lh-how { grid-template-columns: 1fr; gap: 3rem; }
  .lh-machine { min-height: 0; aspect-ratio: 4 / 5.2; max-height: 90vh; width: 100%; order: 2; }
  .lh-order { left: .9rem; bottom: .9rem; width: calc(100% - 1.8rem); }
  .lh-steps ol { margin-top: 2.25rem; }
  .lh-plans { grid-template-columns: 1fr; margin-top: 2.25rem; }
  .lh-price { margin-top: 1.5rem; }
  .lh-faq { grid-template-columns: 1fr; gap: 2.25rem; }
  .lh-faq details p { padding-right: 1.5rem; }
  .lh-close { padding-top: 15.5rem; }
  .lh-close .lh-wave { height: 17rem; }
  .lh-foot nav { gap: .4rem 1.15rem; }
  .lh-foot { flex-direction: column; align-items: flex-start; margin-top: 4rem; }
}
@media (prefers-reduced-motion: reduce) {
  .lh *, .lh *::before, .lh *::after { animation: none !important; transition: none !important; }
}
```

## Navigation
- **Layout:** absolute at the top, three-column grid `1fr auto 1fr`, padding 1.35rem by the side margin. Classes `lh-head`, `lh-nav`, `lh-tools`.
- **Style:** four links as 40px-high metal pills: 1px rgba(198,198,198,.5) border, radius 7px, gradient 105deg #050505 → #2a2a2a 48 % → #4a4a4a.
- **Content:** logo (this SVG at 24px plus "Lowhum", 600, 1.05rem): `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 12h2.5M7.5 8v8M12 3.5v17M16.5 8v8M19.5 12H22"/></svg>`. Links "What it hears · Forty days · How it works · Pricing" (14px, #f3f3f3) go to #hears, #proof, #how, #pricing. Right side: EN / 中文, then the white button "Start a pilot" to #pricing.
- **Motion:** none on load. Hover: border to rgba(235,235,235,.9) and an 18px glow in 350ms.

## Hero
- **Layout:** text block centred at the bottom of the screen, under the ribbon. Three facts in one row along the bottom edge, left, centre and right.
- **Style:** badge with gradient 90deg #5f5f5f → #2a2a2a 52 % → #0a0a0a, radius 5px. White button: gradient 180deg #fff → #e7e7e7 48 % → #cfcfcf, text #111. Dark button: metal border, dark gradient.
- **Content:**
  - Badge "Machine listening AI", 12.8px.
  - Headline "Hear it *failing* weeks / before it stops.": Inter 500, 61px at 1440 and 34px at 390, tracking −.045em, line height 1.1. "failing" is Instrument Serif italic, 1.08em, #9a9a9a.
  - Paragraph 16px, #b4b4b4, max 31rem. Buttons "Start a pilot" (#pricing) and "Hear the difference" (#proof), 44px high.
  - Facts with lucide CalendarClock, Fan, BellOff at 19px, stroke 1.6; text 14px, #d8d8d8.
- **Motion:** see Load. The ribbon moves all the time; see Interaction.

## What it hears
- **Layout:** heading, paragraph, then three equal columns, 20px gap. Each column: photo (ratio 4:4.4, radius 7px), a 64px-high sound trace canvas, name (24px, 500), one sentence, one line in white 14px.
- **Style:** photos in black and white: `grayscale(1) contrast(1.05) brightness(.86)`.
- **Content:** Photos must be exactly these URLs:
  - Fans: `https://images.pexels.com/photos/730750/pexels-photo-730750.jpeg?auto=compress&cs=tinysrgb&w=900&h=990&fit=crop`
  - Gearboxes: `https://images.pexels.com/photos/19658259/pexels-photo-19658259.jpeg?auto=compress&cs=tinysrgb&w=900&h=990&fit=crop`
  - Generators: `https://images.pexels.com/photos/29807088/pexels-photo-29807088.jpeg?auto=compress&cs=tinysrgb&w=900&h=990&fit=crop`
  - Traces: 1px vertical bars every 2px, mirrored on the centre line, 72 % white. Fan: four swells. Gearbox: six short spikes that fade within 4 % of the width. Generator: a slow beat, 3.5 cycles. Bars inside a swell or spike are #f26b1d.
- **Motion:** photo hover: scale 1.035 and brightness 1 over 900ms `cubic-bezier(.16,1,.3,1)`.

## Forty days
- **Layout:** heading and paragraph left, two sound buttons right, then a chart from window edge to window edge, 27rem high. Below it three notes in columns 11 : 18 : 11, so each note starts under its own day on a 40-day axis.
- **Style:** chart drawn on a canvas: seven steady white horizontal lines at 13, 24, 41, 55, 69, 80 and 90 % of the height, brighter toward the bottom, over film grain, with a soft day and night change in brightness. From day 12 an orange line starts at 47 %, rises to 42 % by day 37 and gets thicker, joined by fainter copies 7.5 % above and below and 30 % above. Colour goes from (250,112,32) to (250,172,72) as it grows.
- **Content:** buttons "Play day 1" (lucide Volume1 18) and "Play day 30" (lucide Volume2 18). Notes "Day 1", "Day 12", "Day 30". The tick above Day 12 is orange, the others white.
- **Motion:** none on scroll. Moving the pointer over the chart shows a 1px white line with a white label "Day N".

## How it works
- **Layout:** two columns 1.08fr : 1fr, 88px gap. Left: photo at least 40rem high with a light work-order card, 23rem wide, 20px from its lower left corner. Right: heading, then three steps separated by 1px lines at 16 % white.
- **Style:** card #f4f4f4, text #111 and #444, an 8px orange dot before "Work order 2041".
- **Content:** photo `https://images.pexels.com/photos/19716542/pexels-photo-19716542.jpeg?auto=compress&cs=tinysrgb&w=1400&h=1300&fit=crop`, black and white. Steps "Clamp it on", "Let it listen", "Get a work order", without numbers.
- **Motion:** none.

## Pricing
- **Layout:** three equal cards, 20px gap, 28px padding, button at the bottom edge of each card.
- **Style:** outer cards: metal border and gradient 115deg #050505 → #161616 55 % → #2b2b2b. Middle card: white metal gradient #fff → #ececec → #d6d6d6 with a #111 button.
- **Content:** Pilot $0 for 30 days, Plant $14 per machine per month, Group $9 per machine from 500 up. Price 56px, 500, tracking −.05em. Three points each with lucide Check 16. Buttons open `mailto:hello@lowhum.example`.
- **Motion:** button shine as in Interaction.

## Questions
- **Layout:** heading left (1fr), four native `<details>` right (1.25fr), the first one open, 1px lines between them.
- **Style:** question 18px, 500. Answer 16px, #b4b4b4.
- **Content:** in CONTENT under `faq`. lucide Plus 18 at the right end.
- **Motion:** the plus turns 45° in 300ms when open.

## Closing and footer
- **Layout:** a second ribbon, 25rem high, then a centred heading, one white button and one line. The footer row sits under a 1px line: copyright left, four links centre, "Email us" (mailto) right.
- **Content:** "Somewhere, a bearing *is already humming.*", button "Start a pilot" (mailto).
- **Motion:** the ribbon only.

## Interaction
- **Ribbon.** 2D canvas, one pixel per CSS pixel (up to 1680 wide; device pixels on phones). With u = x / width and d = u − .5, the centre line is `H·(.335 + 1.6·d² + .02·sin(5u + .32t))` and the half height `H·(.13 + .035·sin(4u + 1 + .21t))`. Three sheets, each with edges at centre ± half·sin(turn), `turn = 8.4u + .5 + .3·s + .24t + .45·sin(2.4u + .17t + s)`, so the edges cross twice. Add brightness per sheet, more where the sheet is thin and along its rims, fade both ends over 18 %, multiply by a static grain of .72–1.28, then map with `1 − exp(−v)`. Add 26,000 dust points around the centre line, wider at the ends.
- **Fault.** At u = .7 the ribbon shakes: `exp(−((u − .7)/.035)²)·sin(.23x + 9t)·.008·H`, with orange 2px sparks around it.
- **Pointer over the ribbon.** The same kind of shake follows the pointer, .03·H strong, and dies down by 5 % per frame.
- **Speed.** At most 30 frames per second. On a slow device wait 2.5 times the drawing time between frames, up to 250ms. Stop when the canvas is off screen.
- **Sound.** Day 1: sine waves at 58, 87, 174, 261 and 348 Hz plus noise below 420 Hz. Day 30: the same plus 118, 236, 472, 944 and 1416 Hz, wobbling 7 times a second. Fade in 400ms, stop after 5.6 seconds or on a second click. The playing button has `aria-pressed="true"` and a white border.
- **Buttons.** On hover a white band crosses the button in 650ms and a 24px pale blue glow appears.

## Language (EN / 中文)
- Two text buttons "EN" and "中文" in the header, visible at every width, 13px, active one white, the other #9a9a9a. Default English. The choice is saved as `localStorage.lang`; `?lang=zh` or `?lang=en` in the address wins. Switching sets `<html lang>` to `en` or `zh-CN` and changes the browser title.
- Every text goes through `t()`, which picks `en` or `zh` and replaces `{brand}`. For Chinese, `t()` puts a zero-width space between words found by `Intl.Segmenter`, and CSS `word-break: keep-all` then never breaks inside a word.
- In Chinese the serif phrase is upright Noto Serif SC, headings have line height 1.3 and no negative tracking.

```js
const CONTENT = {
  defaultLang: "en",
  brand: "Lowhum",
  pageTitle: { en: "{brand} · AI that hears machines fail early", zh: "{brand} · 提前听见机器故障的 AI" },
  email: "hello@lowhum.example",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    hears: { en: "What it hears", zh: "听什么" },
    proof: { en: "Forty days", zh: "四十天" },
    how: { en: "How it works", zh: "怎么用" },
    pricing: { en: "Pricing", zh: "价格" },
    cta: { en: "Start a pilot", zh: "开始试用" },
  },
  hero: {
    badge: { en: "Machine listening AI", zh: "会听机器的 AI" },
    line1a: { en: "Hear it ", zh: "停机前几周，" },
    line1em: { en: "failing", zh: "先听见" },
    line1b: { en: " weeks", zh: "异响，" },
    line2: { en: "before it stops.", zh: "再从容安排检修。" },
    lede: {
      en: "One small microphone per machine. {brand} learns its normal sound and tells your crew when something new creeps in.",
      zh: "每台机器装一个小麦克风。{brand} 记住它正常时的声音，一有异样就通知你的班组。",
    },
    primary: { en: "Start a pilot", zh: "开始试用" },
    secondary: { en: "Hear the difference", zh: "听听区别" },
    stats: [
      { en: "18 days of notice on average", zh: "平均提前18天预警" },
      { en: "6,400 machines on the line", zh: "正在监听6400台机器" },
      { en: "Under 2 false alarms a year each", zh: "每台每年误报不到2次" },
    ],
  },
  hears: {
    title1: { en: "Every fault has ", zh: "每种故障，都有" },
    titleEm: { en: "its own sound.", zh: "自己的声音" },
    lede: {
      en: "People notice a bad bearing when it screams. {brand} picks it up while it is still a whisper under the normal noise.",
      zh: "轴承叫得刺耳，人才会察觉。它还只是噪声里的一丝杂音时，{brand} 就已经听到了。",
    },
    items: [
      {
        name: { en: "Fans", zh: "风机" },
        sound: { en: "A slow throb, once per turn, when dust or a bent blade throws it off balance.", zh: "积灰或叶片变形会让风机失衡，每转一圈就多出一声闷响。" },
        notice: { en: "Usually 24 days of notice", zh: "通常提前24天发现" },
        alt: { en: "Polished hub and wire guard of a fan, seen up close", zh: "风扇抛光轮毂和护网的特写" },
      },
      {
        name: { en: "Gearboxes", zh: "齿轮箱" },
        sound: { en: "A short tick each time the chipped tooth comes round, buried under the mesh noise.", zh: "崩了口的齿每转回来一次，就会轻响一声，平时淹没在啮合声里。" },
        notice: { en: "Usually 31 days of notice", zh: "通常提前31天发现" },
        alt: { en: "Interlocking steel gears inside a gearbox", zh: "齿轮箱内相互啮合的钢齿轮" },
      },
      {
        name: { en: "Generators", zh: "发电机" },
        sound: { en: "Two tones drifting apart, then beating against each other as a winding loosens.", zh: "绕组松动后，两个音渐渐错位，叠在一起忽强忽弱。" },
        notice: { en: "Usually 16 days of notice", zh: "通常提前16天发现" },
        alt: { en: "Copper windings and bearings of a large generator", zh: "大型发电机的绕组与轴承" },
      },
    ],
  },
  proof: {
    title1: { en: "Forty days of ", zh: "一台风机的" },
    titleEm: { en: "one fan.", zh: "四十天" },
    lede: {
      en: "Each bright line is a tone the fan always makes. The orange one is new. Play both days and listen for it.",
      zh: "每条亮线都是这台风机一直有的音，橙色那条是后来才有的。两天都放一遍，听听看。",
    },
    playGood: { en: "Play day 1", zh: "播放第1天" },
    playBad: { en: "Play day 30", zh: "播放第30天" },
    chart: { en: "Sound of one fan over forty days. A new tone appears on day 12 and grows until day 40.", zh: "一台风机四十天的声音图。第12天出现新的音，之后越来越强。" },
    cursor: { en: "Day ", zh: "天数 " },
    notes: [
      { day: { en: "Day 1", zh: "第1天" }, text: { en: "Normal. {brand} is still learning this fan.", zh: "一切正常，还在熟悉这台风机。" } },
      { day: { en: "Day 12", zh: "第12天" }, text: { en: "A new tone at 118 hertz, far too quiet for a person to notice. The crew gets a message.", zh: "118赫兹处多了一个音，人耳根本听不出来。班组收到通知。" } },
      { day: { en: "Day 30", zh: "第30天" }, text: { en: "Now anyone walking past can hear it.", zh: "这时候，路过的人都能听见了。" } },
    ],
  },
  how: {
    title1: { en: "On the machine ", zh: "装上只要" },
    titleEm: { en: "in ten minutes.", zh: "十分钟" },
    steps: [
      { name: { en: "Clamp it on", zh: "夹上去" }, text: { en: "The sensor grips any housing with a magnet. No wiring, no shutdown, and the battery lasts five years.", zh: "传感器靠磁铁吸在机壳上，无需布线，也无需停机，电池能用五年。" } },
      { name: { en: "Let it listen", zh: "让它听" }, text: { en: "For seven days it learns how this one machine sounds at every speed and load.", zh: "用七天时间，记住这台机器在各种转速和负载下的声音。" } },
      { name: { en: "Get a work order", zh: "收到工单" }, text: { en: "When a new sound stays, your crew gets the part to check and the date to do it by.", zh: "异响一直不消失，班组就会收到工单，写明查哪个零件、最晚哪天查。" } },
    ],
    alt: { en: "Front view of a large turbine with dozens of blades", zh: "大型涡轮的正面，几十片叶片环绕中心" },
    order: {
      tag: { en: "Work order 2041", zh: "工单2041" },
      machine: { en: "Supply fan 3, roof level", zh: "屋顶3号送风机" },
      text: { en: "New tone at 118 hertz, growing each week. Check the drive-end bearing.", zh: "118赫兹处有新的音，声音越来越大。请检查驱动端轴承。" },
      due: { en: "Do it by 4 March", zh: "请在3月4日前完成" },
    },
  },
  pricing: {
    title1: { en: "Pay for the machines ", zh: "听几台机器，" },
    titleEm: { en: "you listen to.", zh: "就付几台的钱" },
    plans: [
      {
        name: { en: "Pilot", zh: "试用" }, price: { en: "$0", zh: "$0" }, unit: { en: "for 30 days", zh: "30天" },
        points: [
          { en: "Three sensors on loan", zh: "借用三个传感器" },
          { en: "Alerts by text and email", zh: "短信和邮件通知" },
          { en: "Send them back or keep going", zh: "不合适就寄回" },
        ],
        cta: { en: "Start a pilot", zh: "开始试用" },
      },
      {
        name: { en: "Plant", zh: "工厂" }, price: { en: "$14", zh: "$14" }, unit: { en: "per machine, per month", zh: "每台每月" },
        points: [
          { en: "Sensors and spares included", zh: "含传感器和备件" },
          { en: "Work orders in your own system", zh: "工单直接进你的系统" },
          { en: "A year of sound kept per machine", zh: "每台保留一年的录音" },
        ],
        cta: { en: "Order sensors", zh: "订购传感器" },
      },
      {
        name: { en: "Group", zh: "集团" }, price: { en: "$9", zh: "$9" }, unit: { en: "per machine, from 500 up", zh: "每台每月，500台起" },
        points: [
          { en: "One view across every site", zh: "所有厂区一屏看全" },
          { en: "Runs on your own servers", zh: "可部署在自己的服务器" },
          { en: "A named engineer to call", zh: "有专属工程师对接" },
        ],
        cta: { en: "Talk to us", zh: "联系我们" },
      },
    ],
  },
  faq: {
    title1: { en: "Before you ", zh: "安装之前" },
    titleEm: { en: "clamp one on.", zh: "先看这几条" },
    items: [
      { q: { en: "Does it record people talking?", zh: "会录到人说话吗？" }, a: { en: "No. Speech is filtered out inside the sensor, before anything is stored or sent.", zh: "不会。传感器会先滤除人声，不保存，也不上传。" } },
      { q: { en: "Our plant is loud. Will it work?", zh: "车间特别吵，还能用吗？" }, a: { en: "Yes. The sensor listens through the housing it is clamped to, so the noise in the room hardly reaches it.", zh: "能。传感器贴着机壳听，车间里的噪声几乎传不进来。" } },
      { q: { en: "What if the network goes down?", zh: "断网了怎么办？" }, a: { en: "It keeps listening for up to 14 days and sends everything once the connection returns.", zh: "断网后还能继续听14天，网络恢复后一起补传。" } },
      { q: { en: "Which machines does it not suit?", zh: "哪些机器不适合？" }, a: { en: "Anything that runs for less than a minute at a time. There is not enough sound to learn from.", zh: "每次只转几十秒的机器。声音太短，学不到规律。" } },
    ],
  },
  close: {
    title1: { en: "Somewhere, a bearing ", zh: "此刻，也许有个轴承" },
    titleEm: { en: "is already humming.", zh: "已经在响了" },
    cta: { en: "Start a pilot", zh: "开始试用" },
    note: { en: "Three sensors, 30 days, no card needed.", zh: "三个传感器，30天，不用绑卡。" },
  },
  foot: {
    label: { en: "Footer", zh: "页脚" },
    email: { en: "Email us", zh: "发邮件给我们" },
    questions: { en: "Questions", zh: "常见问题" },
    line: { en: "© 2026 {brand}. Sensors made in Tampere.", zh: "© 2026 {brand}，传感器产自芬兰坦佩雷。" },
  },
};
```

## Load
- 0ms: ribbon fades in over 1600ms. Then each item rises 16px and fades in over 1000ms, `cubic-bezier(.16,1,.3,1)`: badge at 220ms, headline line 1 at 380ms, line 2 at 520ms, paragraph 700ms, buttons 840ms, facts 1000ms. A language switch does not replay it.

## Responsive
- At 390×844: header shows logo, EN / 中文 and a 44px menu button; the menu opens a dark panel with four 52px links, closes on Escape or after a click. The ribbon is one tall arch. Facts stack in one centred column. Photos, plans and questions become one column. The chart is 300px high and the notes become rows with the day on the left, "Day 12" in #ff8a47. The work-order photo comes after the steps.
- 901px and wider with a height under 760px: headline 46px and smaller gaps, so the first screen still fits.

## Reduced motion / fallback
- With `prefers-reduced-motion`: no load animation, no transitions, one still frame of each ribbon (0 frames per second). Without `Intl.Segmenter` Chinese text is shown unchanged.

## Design constraints
- Orange appears only where something is failing: sparks, trace bursts, the chart line, the work-order dot. Never on buttons.
- No other colours, no coloured photos, no blur panels.
- One serif phrase per heading, never a whole heading.
- No numbers on the steps, no small label above section headings.
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- First screen: the ribbon crosses the full width above the headline, its edges cross twice, orange sparks sit on the right third, and the headline stays on two lines.
- The three facts are fully visible at the bottom of the first screen.
- The orange line in the chart starts right above the "Day 12" note.
- "Play day 30" sounds rougher than "Play day 1", and only one plays at a time.
- At 390 nothing scrolls sideways and the menu opens and closes.
- Switching to 中文 changes every text and splits no word across two lines.
- Content: no real brands, logos or domains.
