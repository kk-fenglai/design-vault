# Prompt: Warble & Co "Bowtie" vintage radio shop

Build a full-page **website for a fictional shop that repairs and sells vintage radios, Warble & Co in Lisbon**. The first screen is a near-black stage with a giant tuning dial rising from below: only the top arc shows, its rim engraved with the shop name and station numbers. One radio sits on the arc under a blue marker, spare parts float around it, and scrolling, dragging or the arrow keys turn the dial to the next of six radios. A drawer sells the radio, a bag collects them, and a tuning eye further down closes its shadow when the pointer reaches it. Use React 18+, Tailwind CSS v4 or the plain stylesheet below, and lucide-react for icons. No animation library: one `requestAnimationFrame` loop and CSS. Fonts: Barlow Condensed, Barlow Semi Condensed, Inter and Yesteryear (footer only) from Google Fonts, with Noto Sans SC for Chinese. The page has an EN / 中文 switch, English by default. If the user gives you their own shop details and pictures, use those instead of the placeholder ones.

## Scene and scale
- Reference viewports 1440×900 and 390×844. Every section fills the window from edge to edge; there is no max-width sheet.
- Background `#0b0c0e` on every section. Side padding: `max(20px, 6vw)` in the header, hero, sections and footer, so everything shares one left edge.
- One fixed grain layer covers the page at 5% opacity (SVG `feTurbulence`, baseFrequency .8, 200px tile, `pointer-events: none`).
- Pictures are real photographs, cut out as transparent WebP files in `./assets`: six radios at 1000×671 (`bowtie`, `slipstream`, `moon`, `ribbon`, `ladybird`, `picnic`), three more radios for the shelf at 300×201 (`ladybird-honey`, `ribbon-night`, `night-train`) and four parts at 320×320 (`valve`, `valve-tall`, `knob`, `screwdriver`). If you do not have them, use your own photographs of old radios. Do not render or generate them.
- How to choose replacements: seen from the front at eye level, warm museum light, dark or saturated case, whole object in frame, no maker name visible after retouching, edges cut with no light rim.
- What the six radios look like: 1952 brown bakelite set with a tall handle and a gold bow-tie grille; 1953 dark streamlined bakelite with three ivory knobs and a glass dial of station names; 1934 round bakelite set with an arched yellow scale and wine-red cloth; 1940 sky-blue cast resin with a slatted grille folding over the top; 1939 red front in a black shell with a red handle; 1960 mustard leather portable with a strap and four ivory keys.

## Global styles
Load this exact stylesheet: `https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow+Semi+Condensed:wght@500;600&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&family=Yesteryear&display=swap`
Use this CSS as written. It holds every size, colour, breakpoint and transition of the page:
```css
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Barlow+Semi+Condensed:wght@500;600&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&family=Yesteryear&display=swap");
:root { --bg: #0b0c0e; --panel: #101114; --card: #121317; --ink: #eef0f3; --soft: #c3c7cf; --mute: #9096a0; --line: rgba(255,255,255,.1); --edge: rgba(255,255,255,.2); --blue: #2f6ae8; --sky: #7aa4ff; --amber: #f2a33a; --settle: cubic-bezier(.16,1,.3,1); --slide: cubic-bezier(.77,0,.18,1); --bounce: cubic-bezier(.34,1.56,.64,1); --display: "Barlow Condensed", "Noto Sans SC", sans-serif; --label: "Barlow Semi Condensed", "Noto Sans SC", sans-serif; --side: max(20px, 6vw); }
html, body { margin: 0; overflow-x: clip; background: var(--bg); }
.wb { position: relative; background: var(--bg); color: var(--ink); font: 400 16px/1.6 Inter, "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.wb *, .wb *::before, .wb *::after { box-sizing: border-box; }
.wb h1, .wb h2, .wb h3, .wb p, .wb ul, .wb dl, .wb dd, .wb fieldset { margin: 0; padding: 0; border: 0; min-width: 0; }
.wb ul { list-style: none; }
.wb button, .wb input, .wb select { font: inherit; color: inherit; background: none; border: 0; margin: 0; }
.wb button { cursor: pointer; padding: 0; }
.wb a { color: inherit; text-decoration: none; }
.wb img { display: block; user-select: none; -webkit-user-drag: none; }
.wb :focus-visible { outline: 2px solid var(--sky); outline-offset: 3px; }
.wb-label { font: 600 12px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; }
.wb-sky { color: var(--sky); }
.wb-grain { position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: .05; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23g)'/%3E%3C/svg%3E"); }

.wb-head { position: fixed; inset: 0 0 auto; backdrop-filter: blur(14px); z-index: 50; height: 84px; padding: 0 max(20px, 6vw); display: flex; align-items: center; justify-content: space-between; gap: 20px; border-bottom: 1px solid transparent; transition: height .5s, background .5s, border-color .5s; }
.wb-head.is-solid { height: 70px; background: rgba(11,12,14,.8); border-color: var(--line); }
.wb-brand { display: flex; align-items: center; gap: 12px; white-space: nowrap; }
.wb-brand svg { width: 40px; height: 40px; flex: none; }
.wb-brand b { display: block; font: 600 23px/1 var(--display); letter-spacing: .08em; text-transform: uppercase; }
.wb-brand small { display: block; margin-top: 4px; font: 500 10.5px/1.2 var(--label); letter-spacing: .22em; text-transform: uppercase; color: var(--mute); }
.wb-nav { display: flex; align-items: center; gap: 28px; }
.wb-links { display: flex; align-items: center; gap: 28px; }
.wb-links a { position: relative; font: 600 13px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; color: #cfd3da; white-space: nowrap; }
.wb-links a::after { content: ""; position: absolute; inset: auto 0 -5px; height: 1px; background: var(--sky); transform: scaleX(0); transform-origin: right; transition: transform .5s var(--settle); }
.wb-links a:hover::after { transform: scaleX(1); transform-origin: left; }
.wb-lang { display: flex; align-items: center; gap: 2px; font: 600 12px/1 var(--label); letter-spacing: .08em; white-space: nowrap; }
.wb-lang button { height: 32px; padding: 0 7px; color: var(--mute); transition: color .3s; }
.wb-lang button[aria-pressed="true"] { color: var(--ink); box-shadow: inset 0 -1px var(--sky); }
.wb-lang button:hover { color: #fff; }
.wb .wb-bag { height: 42px; padding: 0 8px 0 18px; border: 1px solid rgba(255,255,255,.22); border-radius: 99px; display: flex; align-items: center; gap: 10px; font: 600 13px/1 var(--label); letter-spacing: .16em; text-transform: uppercase; white-space: nowrap; transition: border-color .3s, transform .45s var(--bounce); }
.wb .wb-bag:hover { border-color: rgba(255,255,255,.5); }
.wb-count { min-width: 26px; height: 26px; padding: 0 7px; border-radius: 99px; display: grid; place-items: center; background: var(--blue); color: #fff; font: 500 12px/1 Inter, sans-serif; letter-spacing: 0; }
.wb-count.is-bump { animation: wb-bump .5s var(--bounce); }
@keyframes wb-bump { 40% { transform: scale(1.4); } }
.wb .wb-btn { height: 44px; padding: 0 24px; border-radius: 99px; display: inline-flex; align-items: center; justify-content: center; gap: 10px; background: var(--blue); color: #fff; font: 600 13.5px/1 var(--label); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; transition: transform .4s var(--bounce), background .3s, box-shadow .3s; }
.wb .wb-btn:hover { transform: translateY(-2px); background: #3b74ec; box-shadow: 0 12px 30px -10px rgba(61,123,255,.7); }
.wb-btn svg { flex: none; }
.wb .wb-menu { display: none; }

.wb-track { position: relative; overflow: clip; background: var(--bg); }
.wb-track::after { content: ""; display: block; height: 345px; }
.wb-pin { padding: 0 var(--side); position: sticky; top: 0; z-index: 1; background: linear-gradient(180deg, #111216 calc(100% - 420px), var(--bg)); }
.wb-stage::after { content: ""; position: absolute; inset: auto 0 0; height: 22%; pointer-events: none; background: linear-gradient(180deg, rgba(17,18,22,0), #111216); }
.wb-pin > .wb-stage { margin: 0 calc(var(--side) * -1); }
.wb-stage { position: relative; height: 100vh; height: 100svh; overflow: hidden; background: var(--bg); touch-action: pan-y; cursor: grab; }
.wb-stage.is-held { cursor: grabbing; }
.wb-sky-light { position: absolute; left: 50%; top: -30vh; width: 120vw; height: 80vh; transform: translateX(-50%); pointer-events: none; background: radial-gradient(closest-side, rgba(122,164,255,.16), rgba(122,164,255,.05) 55%, transparent); }
.wb-stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.wb-item { position: absolute; left: 0; top: 0; will-change: transform; }
.wb-item > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; pointer-events: none; filter: drop-shadow(0 24px 26px rgba(0,0,0,.75)); }
.wb-hit { position: absolute; inset: 8% 6%; cursor: pointer; }
.wb-part { position: absolute; left: 0; top: 0; aspect-ratio: 1; pointer-events: none; opacity: 0; will-change: transform, opacity; }
.wb-part img { width: 100%; height: 100%; filter: drop-shadow(0 10px 14px rgba(0,0,0,.6)); }
.wb-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(90deg, rgba(11,12,14,.94) 0, rgba(11,12,14,.78) 26%, rgba(11,12,14,0) 46%); }
.wb-frame { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity .35s; }
.wb-frame.is-on { opacity: 1; }
.wb-frame i { position: absolute; width: 26px; height: 26px; border: 2px solid var(--sky); transition: transform .45s var(--bounce); }
.wb-frame i:nth-child(1) { left: 0; top: 0; border-width: 2px 0 0 2px; }
.wb-frame i:nth-child(2) { right: 0; top: 0; border-width: 2px 2px 0 0; }
.wb-frame i:nth-child(3) { left: 0; bottom: 0; border-width: 0 0 2px 2px; }
.wb-frame i:nth-child(4) { right: 0; bottom: 0; border-width: 0 2px 2px 0; }
.wb-frame:not(.is-on) i { transform: scale(1.5); }
.wb-mark { position: absolute; left: 0; top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; pointer-events: none; }
.wb-mark::before { content: ""; border: 7px solid transparent; border-top: 10px solid #3d7bff; border-bottom: 0; }
.wb-mark b { font: 600 15px/1.2 var(--display); letter-spacing: .1em; color: var(--sky); font-variant-numeric: tabular-nums; white-space: nowrap; }
.wb-copy { position: absolute; left: max(20px, 6vw); top: 24vh; z-index: 5; width: 36vw; pointer-events: none; }
.wb-index { display: flex; align-items: center; gap: 14px; font: 600 16px/1.2 var(--display); letter-spacing: .12em; color: var(--sky); }
.wb-index i { position: relative; width: 72px; height: 1px; background: rgba(255,255,255,.2); }
.wb-index i::before { content: ""; position: absolute; inset: 0 auto 0 0; width: var(--at); background: var(--sky); transition: width .8s var(--settle); }
.wb-index span:last-child { color: var(--mute); }
.wb-title { font: 600 clamp(56px, 7.4vw, 190px)/.88 var(--display); letter-spacing: .005em; text-transform: uppercase; white-space: nowrap; }
.wb-title > span { display: block; overflow: hidden; padding: .14em 0 .2em; margin: .06em 0 0; }
.wb-title > span > span { display: inline-block; transition: transform .28s var(--slide); animation: wb-up .7s var(--settle) backwards; }
@keyframes wb-up { from { transform: translateY(140%); } }
.wb-type { font: 600 13px/1.4 var(--label); letter-spacing: .2em; text-transform: uppercase; color: var(--mute); }
.wb .wb-type { margin: 0 0 14px; }
.wb-text { max-width: 40ch; font-size: clamp(15px, 1.08vw, 20px); color: var(--soft); text-wrap: pretty; }
.wb-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.wb-copy .wb-chips { margin: 22px 0 28px; }
.wb-chip { height: 32px; padding: 0 14px; border: 1px solid rgba(255,255,255,.18); border-radius: 99px; display: inline-flex; align-items: center; gap: 7px; font: 600 12px/1 var(--label); letter-spacing: .12em; text-transform: uppercase; color: #d9dde3; white-space: nowrap; }
.wb-buy { display: flex; align-items: center; gap: 22px; pointer-events: auto; width: max-content; }
.wb-price { font: 600 38px/1 var(--display); letter-spacing: .02em; }
.wb-swap { transition: opacity .25s, transform .28s; animation: wb-in .6s var(--settle) backwards; }
@keyframes wb-in { from { opacity: 0; transform: translateY(10px); } }
.wb-copy.is-out .wb-swap { opacity: 0; transform: translateY(-8px); }
.wb-copy.is-out .wb-title > span > span { transform: translateY(-140%); }
.wb-dots { position: absolute; right: calc(6vw - 8px); top: calc(29vh + 4vw - 24px); z-index: 6; transform: translateY(-100%); display: flex; flex-direction: column; }
.wb-dots button { width: 26px; height: 20px; display: grid; place-items: center; }
.wb-dots button::before { content: ""; width: 10px; height: 10px; border: 1.5px solid rgba(255,255,255,.45); border-radius: 99px; transition: height .5s var(--settle), width .5s var(--settle), background .3s, border-color .3s; }
.wb-dots button:hover::before { border-color: #fff; }
.wb-dots button[aria-current="true"] { height: 36px; }
.wb-dots button[aria-current="true"]::before { height: 28px; background: #3d7bff; border-color: #3d7bff; }
.wb-hint { position: absolute; z-index: 4; bottom: 30px; left: 60%; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; font: 600 11.5px/1.4 var(--label); letter-spacing: .28em; text-transform: uppercase; color: rgba(255,255,255,.62); white-space: nowrap; pointer-events: none; transition: opacity .6s; }
.wb-hint svg { animation: wb-nudge 1.8s var(--slide) infinite; }
@keyframes wb-nudge { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(4px); } }
.wb-pill { position: fixed; left: 0; top: 0; z-index: 60; height: 34px; padding: 0 14px; border-radius: 99px; display: flex; align-items: center; background: var(--blue); color: #fff; font: 600 12px/1 var(--label); letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .25s; }
.wb-pill.is-on { opacity: 1; }

.wb-lead { width: 40vw; margin-top: 90px; }
.wb-lead p:first-child { font: 600 clamp(52px, 6.6vw, 170px)/.88 var(--display); text-transform: uppercase; }
.wb-lead span { display: block; }
.wb .wb-lead p:last-child { margin-top: 24px; font-size: clamp(15px, 1.08vw, 20px); color: var(--soft); }
.wb .wb-one { display: block; width: 39vw; margin-top: -5.2vw; text-align: left; }
.wb .wb-lead + .wb-one { margin-top: -14vw; }
.wb .wb-one:nth-child(odd) { margin-left: auto; }
.wb-one img { width: 86%; height: auto; margin: 0 auto; filter: drop-shadow(0 24px 26px rgba(0,0,0,.6)); transition: transform .6s var(--bounce); }
.wb-one:hover img { transform: translateY(-8px) rotate(-1.5deg); }
.wb-one > span { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--edge); }
.wb-one b { font: 600 clamp(26px, 2.2vw, 48px)/1.1 var(--display); letter-spacing: .02em; white-space: nowrap; }
.wb-one small { font-size: 15px; line-height: 1.5; color: var(--soft); }

.wb-sec { position: relative; padding: 100px var(--side); scroll-margin-top: 0; }
.wb-h2 { font: 600 clamp(52px, 6.6vw, 170px)/.88 var(--display); text-transform: uppercase; }
.wb-h2 span { display: block; }
.wb .wb-sec > .wb-label, .wb .wb-intro > .wb-label { margin-bottom: 22px; }
.wb-reveal { opacity: 0; transform: translateY(40px); transition: opacity 1s var(--settle), transform 1.2s var(--settle); }
.wb-reveal.is-in { opacity: 1; transform: none; }
.wb-work { padding-top: 110px; display: grid; grid-template-columns: 1.05fr 1fr; gap: 6vw; align-items: center; }
.wb .wb-body { margin-top: 28px; max-width: 46ch; font-size: clamp(17px, 1.18vw, 22px); line-height: 1.7; color: var(--soft); text-wrap: pretty; }
.wb-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.wb .wb-stats { margin-top: 56px; }
.wb-stats li { border-top: 1px solid var(--line); padding-top: 18px; color: var(--mute); }
.wb-stats b { display: block; font: 600 clamp(48px, 4.6vw, 110px)/1 var(--display); color: var(--ink); }
.wb-eye { position: relative; justify-self: center; width: 100%; max-width: 40vw; padding-bottom: 46px; }
.wb-eye::before { content: ""; position: absolute; inset: 6% 6% 14%; border-radius: 50%; background: radial-gradient(circle, rgba(61,123,255,.55), rgba(61,123,255,.12) 45%, transparent 70%); filter: blur(30px); opacity: var(--glow, .4); }
.wb-eye svg { position: relative; display: block; width: 100%; height: auto; }
.wb-touch { display: none; }
@media (max-width: 860px), (hover: none) { .wb-mouse { display: none; } .wb-touch { display: inline; } }
.wb-eye p { position: absolute; inset: auto 0 0; text-align: center; font: 600 20px/1.2 var(--display); letter-spacing: .2em; text-transform: uppercase; color: var(--sky); white-space: nowrap; }

.wb-shelf .wb-h2 { margin-bottom: 70px; }
.wb-cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4vw; }
.wb .wb-cols .wb-label { padding-bottom: 16px; border-bottom: 1px solid var(--line); color: var(--sky); }
.wb .wb-row { position: relative; width: 100%; padding: 22px 0; border-bottom: 1px solid var(--line); display: grid; grid-template-columns: min(116px, 8vw) 1fr auto; align-items: center; gap: 16px; text-align: left; transition: padding .45s var(--settle); }
.wb button.wb-row::before { content: ""; position: absolute; inset: 0 -14px; border-radius: 14px; background: rgba(61,123,255,.08); opacity: 0; transition: opacity .3s; }
.wb button.wb-row:hover::before { opacity: 1; }
.wb button.wb-row:hover { padding-left: 8px; }
.wb-thumb { width: min(116px, 8vw); height: min(116px, 8vw); border-radius: 99px; display: grid; place-items: center; background: radial-gradient(circle, #24272e, #131418); box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); }
.wb-thumb img { width: 86%; max-width: none; height: auto; transition: transform .6s var(--bounce); }
.wb button.wb-row:hover .wb-thumb img { transform: scale(1.18) rotate(-8deg); }
.wb-row b { display: block; font: 600 25px/1.1 var(--display); text-transform: uppercase; }
.wb-row small { display: block; font-size: 13px; line-height: 1.5; color: var(--mute); }
.wb-row > span:last-child { text-align: right; white-space: nowrap; }
.wb-row em { display: block; font: 600 22px/1.1 var(--display); }
.wb-row .wb-state { margin-top: 5px; font: 600 11px/1.3 var(--label); letter-spacing: .12em; text-transform: uppercase; color: var(--sky); }
.wb-row.is-held .wb-state { color: var(--amber); }
.wb-row.is-bench .wb-state { color: var(--soft); }
.wb-row.is-sold :is(b, em, .wb-state) { color: var(--mute); }
.wb-row.is-sold em { text-decoration: line-through; text-decoration-thickness: 1px; }
.wb-row.is-sold .wb-thumb img { filter: grayscale(1); opacity: .45; }

.wb-visit { display: grid; grid-template-columns: 1fr 1fr; gap: 6vw; align-items: center; }
.wb .wb-hours { margin-top: 30px; font-size: 18px; line-height: 1.7; color: var(--soft); }
.wb-hours span { display: block; }
.wb .wb-addr { margin-top: 22px; color: var(--mute); }
.wb .wb-note { margin-top: 26px; max-width: 44ch; font-size: 15px; line-height: 1.7; color: var(--mute); text-wrap: pretty; }
.wb-form { position: relative; padding: 32px; border: 1px solid var(--line); border-radius: 22px; background: var(--card); }
.wb-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.wb-fields label { display: flex; flex-direction: column; gap: 8px; min-width: 0; color: var(--mute); font: 600 11px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; }
.wb-fields .is-wide { grid-column: 1 / -1; }
.wb .wb-fields input, .wb .wb-fields select { width: 100%; height: 50px; padding: 0 14px; border: 1px solid rgba(255,255,255,.14); border-radius: 12px; background: #0d0e11; color: var(--ink); font: 400 16px/1.4 Inter, "Noto Sans SC", sans-serif; letter-spacing: 0; text-transform: none; color-scheme: dark; transition: border-color .3s; }
.wb .wb-fields select { appearance: none; padding-right: 38px; background: #0d0e11 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%239096a0' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 15px center; }
.wb .wb-fields option { background: #0d0e11; }
.wb .wb-fields input:focus, .wb .wb-fields select:focus { border-color: var(--sky); }
.wb-fields ::placeholder { color: var(--mute); opacity: 1; }
.wb .wb-fields .wb-btn { height: 54px; margin-top: 6px; width: 100%; }
.wb-done { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; }
.wb-done h3 { font: 600 40px/1 var(--display); text-transform: uppercase; }
.wb-done p { color: var(--soft); max-width: 42ch; }
.wb-done .wb-slip { width: 100%; max-width: none; padding: 14px 16px; border: 1px dashed var(--edge); border-radius: 12px; color: var(--ink); }
.wb-acts { display: flex; flex-wrap: wrap; gap: 10px 20px; align-items: center; }
.wb-quiet { font-size: 14px; color: var(--soft); text-decoration: underline; text-underline-offset: 4px; }

.wb-foot { padding: 80px max(20px, 6vw) 36px; border-top: 1px solid var(--line); }
.wb-word { font: 400 19.6vw/1 Yesteryear, "Brush Script MT", cursive; white-space: nowrap; text-align: center; color: var(--ink); }
.wb-last { margin-top: 34px; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 10px 28px; font-size: 15px; color: var(--soft); }
.wb-last div { display: flex; gap: 24px; }
.wb-last a:hover { color: #fff; }

.wb-scrim { position: fixed; inset: 0; z-index: 70; background: rgba(6,7,9,.62); opacity: 0; pointer-events: none; transition: opacity .6s; }
.wb-scrim.is-on { opacity: 1; pointer-events: auto; }
.wb-drawer { position: fixed; inset: 0 0 0 auto; z-index: 71; width: min(560px, 46vw); display: flex; flex-direction: column; background: var(--panel); border-left: 1px solid var(--line); transform: translateX(102%); visibility: hidden; transition: transform .75s var(--slide), visibility 0s .75s; }
.wb-drawer.is-on { transform: none; visibility: visible; transition: transform .75s var(--slide), visibility 0s; }
.wb-top { flex: none; display: flex; align-items: center; justify-content: space-between; height: 72px; padding: 0 22px 0 40px; border-bottom: 1px solid var(--line); }
.wb-scroll { flex: 1; overflow-y: auto; padding: 22px 40px 30px; scrollbar-width: thin; scrollbar-color: #2a2d33 transparent; }
.wb .wb-x { width: 46px; height: 46px; border: 1px solid var(--edge); border-radius: 99px; display: grid; place-items: center; background: var(--panel); transition: transform .5s var(--bounce), border-color .3s; }
.wb .wb-x:hover { transform: rotate(90deg); border-color: #fff; }
.wb-shown { position: relative; height: 270px; margin: 10px -10px 10px; perspective: 900px; display: grid; place-items: center; }
.wb-shown::before { content: ""; position: absolute; left: 50%; top: 50%; width: 290px; height: 290px; margin: -145px; border-radius: 50%; background: repeating-radial-gradient(circle, rgba(255,255,255,.035) 0 1px, transparent 1px 5px), radial-gradient(circle, #1a1c21, #121317 70%); box-shadow: 0 0 0 1px rgba(255,255,255,.06), 0 30px 80px -30px rgba(61,123,255,.4); }
.wb-shown img { position: relative; width: min(370px, 88%); height: auto; filter: drop-shadow(0 24px 26px rgba(0,0,0,.7)); transition: transform .2s; }
.wb-drawer h2 { position: relative; font: 600 56px/1 var(--display); text-transform: uppercase; margin: 0 0 12px; }
.wb-drawer .wb-text { font-size: 15px; max-width: none; }
.wb .wb-drawer h3 { margin: 28px 0 12px; color: var(--sky); }
.wb-specs { display: grid; grid-template-columns: 1fr 1fr; column-gap: 14px; border-top: 1px solid var(--line); }
.wb-specs div { padding: 12px 0; border-bottom: 1px solid var(--line); }
.wb-specs dt { font: 600 11px/1.4 var(--label); letter-spacing: .16em; text-transform: uppercase; color: var(--mute); }
.wb-specs dd { font-weight: 500; font-size: 14.5px; }
.wb .wb-specs dd { margin-top: 3px; }
.wb-chip svg { color: var(--sky); }
.wb-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.wb .wb-opt { width: 100%; min-height: 72px; padding: 14px 16px; border: 1px solid rgba(255,255,255,.16); border-radius: 14px; text-align: left; font-size: 12.5px; line-height: 1.5; color: var(--mute); transition: border-color .3s, background .3s, transform .4s var(--bounce); }
.wb .wb-opt:hover { transform: translateY(-2px); }
.wb-opt b { display: block; font-weight: 500; font-size: 14.5px; color: var(--ink); }
.wb .wb-opt[aria-pressed="true"], .wb .wb-opt[aria-checked="true"] { border-color: #3d7bff; background: rgba(61,123,255,.1); }
.wb .wb-line { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 10px; }
.wb-tog { flex: none; width: 46px; height: 26px; border-radius: 99px; background: #2a2d33; padding: 3px; transition: background .3s; }
.wb-tog::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 99px; background: #fff; transition: transform .45s var(--bounce); }
[aria-checked="true"] > .wb-tog { background: #3d7bff; }
[aria-checked="true"] > .wb-tog::before { transform: translateX(20px); }
.wb-play { flex: none; width: 40px; height: 40px; border-radius: 99px; display: grid; place-items: center; background: var(--blue); color: #fff; }
.wb-pay { padding: 18px 40px 24px; border-top: 1px solid var(--line); }
.wb .wb-pay .wb-btn { width: 100%; height: 56px; font-size: 14.5px; }
.wb .wb-pay .wb-btn.is-done { background: #1f7a4a; }

.wb:has(.wb-drop.is-on, .wb-links.is-open) .wb-dots { opacity: 0; }
.wb-drop { position: fixed; right: var(--side); top: 78px; z-index: 55; width: 350px; padding: 18px; border: 1px solid var(--line); border-radius: 18px; background: #14151a; box-shadow: 0 30px 60px -20px rgba(0,0,0,.7); opacity: 0; visibility: hidden; transform: translateY(-8px); transition: opacity .35s var(--settle), transform .35s var(--settle), visibility 0s .35s; }
.wb-drop.is-on { opacity: 1; visibility: visible; transform: none; transition: opacity .35s var(--settle), transform .35s var(--settle), visibility 0s; }
.wb-drop > p { font-size: 14px; color: var(--soft); }
.wb-drop li { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
.wb-drop li img { width: 60px; height: 40px; object-fit: contain; }
.wb-drop li div { flex: 1; min-width: 0; font-size: 12px; line-height: 1.5; color: var(--mute); }
.wb-drop li b { display: block; font: 600 18px/1.1 var(--display); text-transform: uppercase; color: var(--ink); }
.wb-drop li em { font-style: normal; font-size: 14px; font-weight: 500; white-space: nowrap; }
.wb-drop li button { width: 28px; height: 28px; border-radius: 99px; display: grid; place-items: center; color: var(--mute); }
.wb-drop li button:hover { color: #fff; background: #2a2d33; }
.wb-sum { display: flex; justify-content: space-between; align-items: center; margin: 14px 0 12px; font-weight: 500; }
.wb-sum b { font: 600 26px/1 var(--display); }
.wb-drop .wb-btn { width: 100%; }
.wb-lamp { position: fixed; inset: 0; z-index: 96; background: #fff; opacity: 0; pointer-events: none; }
.wb-fly { position: fixed; z-index: 97; pointer-events: none; object-fit: contain; }

html[lang="zh-CN"] .wb :is(.wb-label, .wb-type, .wb-chip, .wb-btn, .wb-bag, .wb-links a, .wb-brand small, .wb-hint, .wb-eye p, .wb-state, .wb-fields label, .wb-specs dt, .wb-pill) { letter-spacing: .04em; }
html[lang="zh-CN"] .wb :is(.wb-title, .wb-lead p:first-child, .wb-h2, .wb-drawer h2, .wb-row b, .wb-drop li b) { font-family: "Noto Sans SC", sans-serif; }
html[lang="zh-CN"] .wb-type { margin-top: 10px; }
html[lang="zh-CN"] .wb-title { font-size: clamp(50px, 6.4vw, 164px); font-weight: 700; line-height: 1; letter-spacing: 0; }
html[lang="zh-CN"] .wb-title > span { padding: .08em 0 .1em; }
html[lang="zh-CN"] .wb :is(.wb-h2, .wb-lead p:first-child, .wb-drawer h2, .wb-done h3) { font-weight: 700; line-height: 1.12; }
html[lang="zh-CN"] .wb :is(.wb-h2, .wb-lead p:first-child) { font-size: clamp(44px, 5.4vw, 140px); }
html[lang="zh-CN"] .wb .wb-addr { font: 500 15px/1.5 "Noto Sans SC", sans-serif; }
html[lang="zh-CN"] .wb .wb-row b { font-size: 21px; font-weight: 700; }
html[lang="zh-CN"] .wb :is(p, li, small, dd, .wb-opt) { word-break: keep-all; overflow-wrap: anywhere; }

@media (min-width: 861px) { .wb-links .wb-only { display: none; } }
@media (min-width: 861px) and (max-width: 1180px) { .wb-nav, .wb-links { gap: 18px; } .wb-nav > .wb-btn { display: none; } .wb-cols { gap: 28px; } .wb-row b { font-size: 21px; } .wb .wb-row { grid-template-columns: 64px 1fr auto; gap: 12px; } .wb-thumb { width: 64px; height: 64px; } .wb-thumb img { width: 56px; } }
@media (min-width: 1181px) and (max-width: 1360px) { .wb-row b { font-size: 21px; } }
@media (max-width: 860px) {
  .wb-head { height: 70px; gap: 8px; padding: 0 20px; }
  .wb-brand small { display: none; }
  .wb-brand { gap: 7px; }
  .wb-brand svg { width: 34px; height: 34px; }
  .wb-brand b { font-size: 18px; letter-spacing: .04em; }
  .wb-lang button { padding: 0 4px; }
  .wb-nav { gap: 6px; }
  .wb-nav > .wb-btn { display: none; }
  .wb .wb-bag { padding: 0 6px 0 12px; gap: 6px; letter-spacing: .04em; }
  .wb .wb-menu { display: grid; place-items: center; width: 42px; height: 42px; border: 1px solid rgba(255,255,255,.22); border-radius: 99px; }
  .wb-links { position: fixed; inset: 70px 0 auto; padding: 10px 20px 26px; display: grid; gap: 0; background: var(--panel); border-bottom: 1px solid var(--line); visibility: hidden; opacity: 0; transform: translateY(-10px); transition: opacity .3s, transform .3s, visibility 0s .3s; }
  .wb-links.is-open { visibility: visible; opacity: 1; transform: none; transition: opacity .3s, transform .3s, visibility 0s; }
  .wb-links a { padding: 18px 0; font-size: 16px; border-bottom: 1px solid var(--line); }
  .wb-links a::after { content: none; }
  .wb-track::after { height: 35vh; height: 35svh; }
  .wb-pin { padding: 0 20px 20px; }
  .wb-pin > .wb-stage { margin: 0 -20px; }
  .wb-lead { width: auto; margin: 44px 0 26px; }
  .wb-lead p:first-child { font-size: min(9.7vw, 52px); white-space: nowrap; }
  html[lang="zh-CN"] .wb .wb-lead p:first-child { font-size: min(8.6vw, 44px); }
  .wb-lead span { display: inline; }
  .wb .wb-lead p:last-child { margin-top: 8px; }
  .wb .wb-one { width: calc(50% - 9px); margin-top: -16vw; }
  .wb .wb-lead + .wb-one { margin-top: 0; }
  .wb-one img { width: 100%; }
  .wb-one > span { display: block; margin-top: 10px; padding-top: 12px; }
  .wb-one b { font-size: 23px; }
  .wb-one small { display: block; margin-top: 4px; font-size: 13px; }
  .wb-shade { background: linear-gradient(180deg, rgba(11,12,14,.92) 0, rgba(11,12,14,.75) 40%, rgba(11,12,14,0) 56%); }
  .wb-copy { left: 20px; right: 20px; top: 92px; width: auto; }
  .wb-title { font-size: 15vw; }
  html[lang="zh-CN"] .wb-title { font-size: 13vw; }
  .wb-title > span { margin-top: .16em; }
  .wb .wb-type { margin-bottom: 10px; }
  .wb-copy .wb-text { font-size: 15px; max-width: 46ch; }
  .wb-copy .wb-chips { display: none; }
  .wb-copy .wb-buy { margin-top: 20px; }
  .wb-price { font-size: 32px; }
  .wb-dots { top: auto; right: 50%; bottom: 14px; transform: translateX(50%); flex-direction: row; padding: 0 6px; border-radius: 99px; background: rgba(11,12,14,.78); }
  .wb-dots button, .wb-dots button[aria-current="true"] { width: 26px; height: 30px; }
  .wb-dots button[aria-current="true"] { width: 40px; }
  .wb-dots button[aria-current="true"]::before { width: 28px; height: 10px; }
  .wb-hint { display: none; }
  .wb-sec { padding: 100px 20px; }
  .wb-work, .wb-visit, .wb-cols { grid-template-columns: 1fr; }
  .wb-work, .wb-visit { gap: 56px; }
  .wb-work { padding-top: 20px; }
  .wb-cols { gap: 48px; }
  .wb-shelf .wb-h2 { margin-bottom: 48px; }
  .wb-stats { gap: 14px; }
  .wb-stats li { font-size: 14px; line-height: 1.45; }
  .wb-eye { max-width: 460px; }
  .wb-eye p { font-size: 17px; }
  .wb-form { padding: 22px 18px; }
  .wb-fields { grid-template-columns: 1fr; }
  .wb-last { display: grid; font-size: 13px; }
  .wb-last div { display: block; }
  .wb-last a { margin-right: 24px; }
  .wb-foot { padding: 60px 20px 36px; }
  .wb-drawer { width: 100%; border: 0; }
  .wb-top { padding: 0 14px 0 20px; }
  .wb-scroll { padding: 20px; }
  .wb-pay { padding: 14px 20px 20px; }
  .wb-drawer h2 { font-size: 46px; }
  .wb-drop { left: 12px; right: 12px; width: auto; }
  .wb-copy { transition: opacity .3s; }
  .wb:has(.wb-drop.is-on, .wb-links.is-open) .wb-copy { opacity: 0; }
  .wb::before { content: ""; position: fixed; inset: 0; z-index: 49; pointer-events: none; opacity: 0; background: rgba(11,12,14,.78); backdrop-filter: blur(10px); transition: opacity .3s; }
  .wb:has(.wb-drop.is-on, .wb-links.is-open)::before { opacity: 1; }
  .wb .wb-row { grid-template-columns: 92px 1fr auto; }
  .wb-thumb { width: 92px; height: 92px; }
}
@media (max-width: 380px) {
  .wb .wb-bag { padding: 0 7px; gap: 0; font-size: 0; }
  .wb .wb-count { font-size: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .wb *, .wb *::before, .wb *::after { animation: none !important; transition: none !important; }
  .wb-reveal { opacity: 1; transform: none; }
}
```

## Header
- **Layout:** fixed, 84px high, z-index 50, flex, space between. After 40px of scroll it shrinks to 70px.
- **Style:** `backdrop-filter: blur(14px)` always; transparent at the top; when scrolled `rgba(11,12,14,.8)`, height 70px and a 1px `rgba(255,255,255,.1)` bottom line.
- **Content:** a 40px round logo (blue `#3d7bff` disc, black aerial mast with two arcs on each side and a short base line), the name in Barlow Condensed 600 23px uppercase tracking .08em, and a 10.5px line below it in `#9096a0`. On the right: three links (Barlow Semi Condensed 600 13px, tracking .16em), the language switch, a bag button (42px high, 1px outline, round, with a 26px blue counter) and a 44px pill button in `#2f6ae8`.
- **Motion:** links draw a 1px line from the left in 500ms; the counter jumps to scale 1.4 and back in 500ms when an item is added.

## Tuning dial (hero)
- **Layout:** a sticky block holds a stage of exactly 100svh and, below it, the size comparison described in the next section. The track is 345px taller than that block (35svh up to 860px), and that extra height is the scroll distance that turns the dial. The dial is a circle of radius 1.45 × window width, centre at 60% of the width, top edge at 29% of the height. Radios sit on an inner orbit of radius `r − max(0.31 × height, 64 + 2.6 × ring letter size + half the radio height)`; one radio step is `0.47 × width ÷ orbit` radians. A radio is `min(0.34 × width, 0.72 × height)` wide with ratio 1 : 0.671. Up to 860px: radius 1.5 × width, centre 50%, top edge at 55% of the height, orbit `r − max(0.235 × height, 98 + half the radio height)`, step `0.95 × width ÷ orbit`, radio width `min(0.76 × width, 0.36 × height)`.
- **Style:** the face is drawn on one canvas (radial fill `#111216` to `#15161a`, blue glow `rgba(61,123,255,.28)` with 120px blur above the rim, 1px grooves every 4.5px at 2.2% white, two rim lines). A second canvas redraws only while the dial turns: 2.2px knurling every 4.8px, 20 tick marks per radio step, the shop text along the rim at 30% white, and numbers in `rgba(122,164,255,.4)`. On windows wider than 860px the rim lettering fades out between 46% and 38% of the width, before it reaches the text column. The bottom 22% of the stage fades into `#111216`.
- **Stations:** the scale is medium wave, 550 to 1550 kHz, with a number every 50 kHz and four numbers per radio step, so radio 1 sits on 550, radio 2 on 750, and so on to 1550. Those six numbers are 1.35× larger at 85% opacity. The label under the blue marker shows the real position rounded to 10 kHz, for example `750 kHz`.
- **Content:** left column at 6vw, top 24vh, width `36vw`: the counter `01 — 06` with a 72px progress line, the radio name as `h1` (Barlow Condensed 600, `clamp(56px, 7.4vw, 190px)`, line-height .88, uppercase), type and year (13px label), the description (`clamp(15px, 1.08vw, 20px)`, `#c3c7cf`, 40ch), three outlined chips 32px high, the price at 38px and the button "See this one" with an arrow. Six dots stacked above the rim of the dial at the right edge, the current one stretched to 28px. A hint at the bottom shows while the first radio is current.
- **Parts:** each radio has two or three loose parts (valves, a control knob, a screwdriver) placed around it at fractions of its width; use the `LOOKS` table in the source for positions. Parts spring in (stiffness 90, 78, 66; damping 13) when their radio arrives and scatter outward by 90% when it leaves.
- **Motion:** see Interaction.

## Size comparison (lower half of the hero)
- **Layout:** part of the sticky block, so it scrolls into view once the dial has reached the last radio. A caption 40vw wide sits 90px below the stage on the left. The six radios run down the page in a stagger, right, left, right, left: each is 39vw wide and starts 5.2vw above the end of the one before. Up to 860px each is half the width minus 9px and starts 16vw higher.
- **Style:** `#111216` fading to `#0b0c0e` over the last 420px. Pictures are 86% of the item width with a 24px drop shadow; a 1px line at 20% white separates picture and caption.
- **Content:** the caption on two lines at the size of the section headings, `clamp(52px, 6.6vw, 170px)` (up to 860px on one line at `min(9.7vw, 52px)`), with one 15px line below; per radio the size in centimetres at `clamp(26px, 2.2vw, 48px)` on the left, name and weight at 15px on the right.
- **Motion:** on hover the picture rises 8px and turns −1.5° in 600ms. A click opens the drawer for that radio.

## Workshop
- **Layout:** two columns 1.05fr / 1fr with a 6vw gap, centred; padding 110px top, 100px bottom. The two sections below use 100px top and bottom, so the space between sections stays even.
- **Content:** a 12px label in `#7aa4ff`, a three-line heading at `clamp(52px, 6.6vw, 170px)`, a paragraph of up to 46ch, three facts with numbers at `clamp(48px, 4.6vw, 110px)` above a 1px line.
- **Tuning eye:** an SVG on a 400×400 viewBox: outer disc radius 196, knurled ring radius 186, 48 ticks, a glowing disc of radius 165 (from the centre out: `#d5e2ff` 30%, `#6b9bff` 48%, `#2f6ae8` 78%, `#123078`), 72 thin radial lines, two dark wedges (`#0a1536`) at 0° and 180°, a dark cap of radius 54 in the centre, and a soft oval highlight at the upper left (34% white fading to 0).
- **Motion:** each wedge is `2 × (3 + 56 × open)` degrees wide. `open` follows the distance of the eye from the middle of the window (0.42 to 0.92) and goes to 0 while the pointer is over it, easing 9% per frame. The line below changes from "Hover to tune in" to "Station locked". On touch it reads "Tap to tune in" and a tap switches it.

## Shelf
- **Layout:** label, two-line heading, 70px gap, then three columns with a 4vw gap, one per period; one column up to 860px. Row lines, prices and status labels end on the same right edge.
- **Content:** headings "1930s", "1940s" and "1950s and later" at 12px, three rows each, 22px padding above and below: a round disc of `min(116px, 8vw)` (92px on phones) with the picture at 86% of its width, name at 25px with a 13px line below, price at 22px with a status label. Six rows are in stock and open the drawer. Three are not for sale and are not buttons, and each status looks different: reserved has an amber `#f2a33a` label, on the bench a light grey `#c3c7cf` label, and sold turns name, price and label to `#9096a0`, strikes the price through and shows the picture in grey at 45%.
- **Motion:** on hover a row gets a `rgba(61,123,255,.08)` rounded background, moves 8px right in 450ms, and its picture scales to 1.18 and turns −8°.

## Visit
- **Layout:** two equal columns, 6vw gap. Left: label, heading, opening hours at 18px, address label, note at 15px. Right: a form card with 32px padding, radius 22px, `#121317` and a 1px line.
- **Content:** selects for day (the next 20 open days, Wednesday to Sunday, starting two days from now, written as `Wed 30 Dec` or `12月30日周三`), time and reason, and a field for the name, each 50px high with radius 12px, and a 54px button. Selects drop the native arrow for a 12px grey chevron, 15px from the right edge.
- **Motion:** submitting does not pretend to send anything. The card swaps to a summary and a button that opens the visitor's mail app with the details filled in.

## Footer
- **Layout:** 80px top padding, 1px top line.
- **Content:** the shop name in one line at 19.6vw in Yesteryear, a heavy script in the manner of the chrome name badges on cars and radios of the 1940s, upper and lower case, flat `#eef0f3`, no gradient and no tracking. Below it a 15px row in `#c3c7cf` (13px on phones) with the copyright line, an email link and a link back to the dial. The name stays the same in Chinese; the row uses Noto Sans SC 400 at the same size and colour.
- **Motion:** none.

## Drawer and bag
- **Layout:** the drawer is a dialog on the right, `min(560px, 46vw)` wide (full width up to 860px), `#101114`, with a fixed 72px bar on top (label and close button) and a fixed 56px button at the bottom. The bag is a 350px panel under the header, flush with the header's right edge. On phones it spans the window with 12px margins and the page behind it gets a 78% `#0b0c0e` layer with a 10px blur, and the hero text fades out.
- **Content:** picture on a grooved 290px disc, name at 56px, description, a listening button, six specs in two columns, what was repaired, two set options, a warranty switch (+45 €). The button shows the running total. The larger set costs 8% of the radio rounded to 5 €, plus 20 €.
- **Motion:** the drawer slides in over 750ms `cubic-bezier(.77,0,.18,1)`. The picture tilts up to 12° with the pointer. Adding sends a copy of the picture to the bag counter in 750ms, lights a white full-window layer to 14% and back in 900ms, shows "Added to bag" for 1100ms, then closes. The bag's order button opens the mail app with the list.
- **Sound:** the listening button plays a 22-note tune made with Web Audio (triangle, sine and square, plus quiet noise) through a high-pass and a low-pass filter. Each radio has its own band, from 110–3600 Hz for the round 1934 set to 180–5600 Hz for the leather portable.

## Language (EN / 中文)
- Two 12px buttons in the header, visible at every width: `EN` and `中文`, 32px high, the current one white with a 1px blue underline. English is the default; the choice is stored in `localStorage.lang`; `?lang=zh` or `?lang=en` in the address wins. Switching sets `<html lang>` to `en` or `zh-CN` and the page title, and does not replay entrance animations.
- All text goes through `t()`, which picks `en` or `zh` and replaces `{brand}`. Chinese drops letter-spacing to .04em, uses Noto Sans SC throughout, 700 for headings and radio names at 86% of the English size.
```js
const CONTENT = {
  brand: "Warble & Co",
  defaultLang: "en",
  email: "hello@warble.example",
  pageTitle: { en: "{brand} · Vintage radios, repaired in Lisbon", zh: "{brand} · 里斯本老收音机修复店" },
  tagline: { en: "Vintage radios · Lisbon", zh: "老收音机 · 里斯本" },
  dialText: { en: "{brand} · Lisbon · Vintage radios · Repaired by hand · ", zh: "{brand} · 里斯本 · 老收音机 · 手工修复 · " },
  nav: {
    label: { en: "Main", zh: "主导航" },
    workshop: { en: "Workshop", zh: "工作台" },
    shelf: { en: "The shelf", zh: "货架" },
    visit: { en: "Visit", zh: "到店" },
    book: { en: "Book a visit", zh: "预约到店" },
    bag: { en: "Bag", zh: "购物袋" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
  },
  hero: {
    stage: { en: "Six radios on a tuning dial", zh: "调谐盘上的六台收音机" },
    buy: { en: "See this one", zh: "看看这台" },
    hint: { en: "Turn the dial: scroll or pull", zh: "滚动或拖动，换一台收音机" },
    details: { en: "View details", zh: "查看详情" },
    unit: { en: "kHz", zh: "千赫" },
    show: { en: "Tune to", zh: "调到" },
  },
  lineup: {
    title: [{ en: "Will it fit ", zh: "家里的架子" }, { en: "your shelf?", zh: "放得下吗？" }],
    text: { en: "Width, height and depth, knobs included.", zh: "宽、高、深，连旋钮一起量。" },
  },
  radios: [
    {
      name: { en: "Bowtie", zh: "领结" }, type: { en: "Carry-about", zh: "提手式" }, year: 1952, price: 290,
      text: { en: "Brown bakelite with a gold bow tie across the speaker. The left knob finds the station, the right one is the volume. Lift it by the handle and take it to the kitchen.", zh: "棕色电木机身，扬声器上系着金色领结。左钮选台，右钮调音量。拎起把手，就能带去厨房。" },
      chips: [{ en: "Bakelite", zh: "电木" }, { en: "Medium wave", zh: "中波" }, { en: "Big handle", zh: "大提手" }],
      size: { en: "23 × 22 × 13 cm", zh: "23 × 22 × 13 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium wave", zh: "中波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "10 cm paper cone", zh: "10 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Brown bakelite", zh: "棕色电木" }],
        [{ en: "Weight", zh: "重量" }, { en: "2.6 kg", zh: "2.6 千克" }], [{ en: "Made", zh: "年份" }, { en: "1952", zh: "1952 年" }],
      ],
      care: [{ en: "Bakelite polished", zh: "电木已抛光" }, { en: "Handle pins replaced", zh: "提手销钉已换" }, { en: "New mains lead", zh: "电源线换新" }],
    },
    {
      name: { en: "Slipstream", zh: "流线" }, type: { en: "Table set", zh: "台式" }, year: 1953, price: 980,
      text: { en: "Dark bakelite that leans forward as if the room were moving. Three ivory knobs sit under a glass dial with the names of some fifty stations.", zh: "深色电木机身向前倾，像在迎风跑。三个象牙色旋钮，上方是玻璃刻度盘，印着约五十个电台名。" },
      chips: [{ en: "Streamlined case", zh: "流线机身" }, { en: "Four valves", zh: "四只电子管" }, { en: "Three bands", zh: "三个波段" }],
      size: { en: "32 × 18 × 16 cm", zh: "32 × 18 × 16 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Long, medium, short", zh: "长波、中波、短波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "13 cm paper cone", zh: "13 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Dark bakelite", zh: "深色电木" }],
        [{ en: "Weight", zh: "重量" }, { en: "3.8 kg", zh: "3.8 千克" }], [{ en: "Made", zh: "年份" }, { en: "1953", zh: "1953 年" }],
      ],
      care: [{ en: "Valves tested", zh: "电子管已测试" }, { en: "Dial glass polished", zh: "刻度玻璃已抛光" }, { en: "Capacitors replaced", zh: "电容全换新" }],
    },
    {
      name: { en: "Full Moon", zh: "满月" }, type: { en: "Table set", zh: "台式" }, year: 1934, price: 1450,
      text: { en: "A round set with the whole scale bent into an arch. Light it up and the names of the cities glow above a wine-red speaker cloth.", zh: "圆形机身，整条刻度弯成一道拱。点亮之后，城市名就在酒红色喇叭布上方发光。" },
      chips: [{ en: "Round case", zh: "圆形机身" }, { en: "Arched dial", zh: "拱形刻度" }, { en: "Two bands", zh: "两个波段" }],
      size: { en: "37 × 38 × 20 cm", zh: "37 × 38 × 20 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium and long wave", zh: "中波、长波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "20 cm, field coil", zh: "20 厘米励磁式" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Dark brown bakelite", zh: "深棕色电木" }],
        [{ en: "Weight", zh: "重量" }, { en: "6.9 kg", zh: "6.9 千克" }], [{ en: "Made", zh: "年份" }, { en: "1934", zh: "1934 年" }],
      ],
      care: [{ en: "Rewired inside", zh: "内部重新布线" }, { en: "Scale lamps new", zh: "刻度灯换新" }, { en: "Speaker cloth washed", zh: "喇叭布已清洗" }],
    },
    {
      name: { en: "Ribbon", zh: "丝带" }, type: { en: "Table set", zh: "台式" }, year: 1940, price: 1180,
      text: { en: "Sky-blue cast resin with a grille that folds over the top like a ribbon on a box. Two pale knobs, a wine-red dial and a brass pointer.", zh: "天蓝色浇铸树脂，格栅从顶上垂下来，像礼盒上的丝带。两个浅色旋钮，酒红色刻度盘，黄铜指针。" },
      chips: [{ en: "Cast resin", zh: "浇铸树脂" }, { en: "Medium wave", zh: "中波" }, { en: "Five valves", zh: "五只电子管" }],
      size: { en: "26 × 15 × 14 cm", zh: "26 × 15 × 14 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium wave", zh: "中波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "10 cm paper cone", zh: "10 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Blue cast resin", zh: "蓝色浇铸树脂" }],
        [{ en: "Weight", zh: "重量" }, { en: "2.4 kg", zh: "2.4 千克" }], [{ en: "Made", zh: "年份" }, { en: "1940", zh: "1940 年" }],
      ],
      care: [{ en: "Resin polished by hand", zh: "树脂手工抛光" }, { en: "Pointer straightened", zh: "指针已校直" }, { en: "Valves tested", zh: "电子管已测试" }],
    },
    {
      name: { en: "Ladybird", zh: "瓢虫" }, type: { en: "Carry-about", zh: "提手式" }, year: 1939, price: 860,
      text: { en: "Bright red front, black shell and big numbers you can read from bed. The handle on top is as red as the pointer.", zh: "鲜红的面板，黑色外壳，数字大得躺在床上也能看清。顶上的提手和指针一样红。" },
      chips: [{ en: "Red and black", zh: "红黑配色" }, { en: "Medium wave", zh: "中波" }, { en: "Big numbers", zh: "大号数字" }],
      size: { en: "24 × 16 × 13 cm", zh: "24 × 16 × 13 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Medium wave", zh: "中波" }], [{ en: "Speaker", zh: "扬声器" }, { en: "10 cm paper cone", zh: "10 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Mains, 230 V", zh: "市电 230 V" }], [{ en: "Case", zh: "机身" }, { en: "Red and black resin", zh: "红黑两色树脂" }],
        [{ en: "Weight", zh: "重量" }, { en: "2.7 kg", zh: "2.7 千克" }], [{ en: "Made", zh: "年份" }, { en: "1939", zh: "1939 年" }],
      ],
      care: [{ en: "Dial cover replaced", zh: "刻度罩已换" }, { en: "Hum filtered out", zh: "交流声已消除" }, { en: "Knobs matched", zh: "旋钮已配齐" }],
    },
    {
      name: { en: "Picnic", zh: "野餐" }, type: { en: "Transistor set", zh: "晶体管便携式" }, year: 1960, price: 240,
      text: { en: "Mustard leather with white stitching, a strap and four ivory keys. The third band picks up coastal radio, for the days you take it to the harbour.", zh: "芥末黄皮套，白色缝线，一根提带，四个象牙色按键。第三个波段能收海岸电台，适合带去港口。" },
      chips: [{ en: "Leather case", zh: "皮套" }, { en: "Three bands", zh: "三个波段" }, { en: "Runs on batteries", zh: "电池供电" }],
      size: { en: "27 × 21 × 9 cm", zh: "27 × 21 × 9 厘米" },
      specs: [
        [{ en: "Bands", zh: "波段" }, { en: "Long, medium, coastal", zh: "长波、中波、海岸波段" }], [{ en: "Speaker", zh: "扬声器" }, { en: "13 cm paper cone", zh: "13 厘米纸盆" }],
        [{ en: "Power", zh: "供电" }, { en: "Two flat batteries", zh: "两节扁电池" }], [{ en: "Case", zh: "机身" }, { en: "Mustard leather", zh: "芥末黄皮革" }],
        [{ en: "Weight", zh: "重量" }, { en: "2.2 kg", zh: "2.2 千克" }], [{ en: "Made", zh: "年份" }, { en: "1960", zh: "1960 年" }],
      ],
      care: [{ en: "Leather washed and waxed", zh: "皮革已清洗上蜡" }, { en: "Strap restitched", zh: "提带重新缝过" }, { en: "Contacts brushed", zh: "触点已刷净" }],
    },
  ],
  workshop: {
    label: { en: "Workshop", zh: "工作台" },
    title: [{ en: "Dust out.", zh: "除灰" }, { en: "Hum gone.", zh: "去噪" }, { en: "Music in.", zh: "出声" }],
    text: { en: "Every radio goes across the bench before it goes on the shelf. We take the back off, change the parts that dry out, brush each contact and line the dial up with real stations. Then it plays all weekend. If it hums, it goes back.", zh: "每台收音机上架之前都要先过工作台。我们打开后盖，换掉老化的零件，清洁每个触点，再对着真实电台校准刻度。然后让它连响一个周末。有杂音，就回工作台。" },
    stats: [{ value: 31, label: { en: "point check", zh: "项检查" } }, { value: 48, label: { en: "hours on test", zh: "小时试听" } }, { value: 12, label: { en: "month warranty", zh: "个月质保" } }],
    eye: { en: "A tuning eye. The shadow closes as the signal gets stronger.", zh: "调谐眼。信号越强，阴影合得越拢。" },
    drifting: { en: "Hover to tune in", zh: "移到这里来调准" },
    driftingTouch: { en: "Tap to tune in", zh: "点一下来调准" },
    locked: { en: "Station locked", zh: "已锁定电台" },
  },
  shelf: {
    label: { en: "The shelf", zh: "货架" },
    title: [{ en: "Working", zh: "修好了" }, { en: "and waiting", zh: "等你来听" }],
    groups: [{ en: "1930s", zh: "三十年代" }, { en: "1940s", zh: "四十年代" }, { en: "1950s and later", zh: "五十年代以后" }],
    ready: { en: "In stock", zh: "有货" },
    gone: [
      { name: { en: "Honey Ladybird", zh: "蜜色瓢虫" }, type: { en: "Carry-about", zh: "提手式" }, year: 1941, price: 890, state: { en: "Reserved", zh: "已预订" } },
      { name: { en: "Night Ribbon", zh: "夜色丝带" }, type: { en: "Table set", zh: "台式" }, year: 1941, price: 1240, state: { en: "Sold", zh: "已售出" } },
      { name: { en: "Night Train", zh: "夜行列车" }, type: { en: "Table set", zh: "台式" }, year: 1938, price: 1320, state: { en: "On the bench", zh: "修复中" } },
    ],
  },
  visit: {
    label: { en: "Visit", zh: "到店" },
    title: [{ en: "Old set?", zh: "家里的老机器" }, { en: "Let us listen.", zh: "拿来听听" }],
    hours: [{ en: "Wednesday to Sunday", zh: "周三至周日" }, { en: "Open from 11:00 until 19:00", zh: "11:00 至 19:00" }],
    address: { en: "Rua da Onda Média 47 · Lisbon", zh: "里斯本 中波街 47 号" },
    note: { en: "We look at any radio for free and tell you what it needs. There is a soldering class on the first Friday of the month.", zh: "任何收音机都免费看，并告诉你它需要什么。每月第一个周五有焊接课。" },
    day: { en: "Day", zh: "日期" },
    time: { en: "Time", zh: "时间" },
    reason: { en: "Reason", zh: "事由" },
    reasons: [{ en: "Free look at my radio", zh: "免费看看我的收音机" }, { en: "Price for a repair", zh: "维修报价" }, { en: "Soldering class, 28 €", zh: "焊接课，28 €" }, { en: "Listen before I buy", zh: "买之前先听听" }],
    name: { en: "Name", zh: "姓名" },
    namePlaceholder: { en: "Your name", zh: "你的名字" },
    submit: { en: "Book a visit", zh: "预约到店" },
    done: { en: "One step left", zh: "还差一步" },
    doneText: { en: "This form does not send anything by itself. Email us these details and we will confirm.", zh: "这张表单不会自动发送。把下面的内容用邮件发给我们，我们会回信确认。" },
    send: { en: "Email the booking", zh: "用邮件发送预约" },
    back: { en: "Change details", zh: "修改内容" },
  },
  drawer: {
    close: { en: "Close", zh: "关闭" },
    hear: { en: "Hear its speaker", zh: "听听它的声音" },
    stop: { en: "Stop", zh: "停止" },
    hearNote: { en: "A short tune, shaped by this speaker size", zh: "一小段旋律，按这台的扬声器大小处理" },
    specs: { en: "Specs", zh: "参数" },
    care: { en: "What we did", zh: "我们做了什么" },
    kit: { en: "Set", zh: "套装" },
    alone: { en: "Radio only", zh: "只要收音机" },
    aloneNote: { en: "Tested and ready to play", zh: "已测试，拿来就能听" },
    full: { en: "Listening set", zh: "聆听套装" },
    fullNote: { en: "+ aerial wire, spare parts, cloth", zh: "加天线、备件和擦布" },
    cover: { en: "Second year of warranty", zh: "第二年质保" },
    coverNote: { en: "Repairs covered to month 24", zh: "保修到第 24 个月" },
    add: { en: "Add to bag", zh: "加入购物袋" },
    added: { en: "Added to bag", zh: "已加入购物袋" },
  },
  bag: {
    title: { en: "Your bag", zh: "你的购物袋" },
    empty: { en: "Nothing here yet. Turn the dial and pick one.", zh: "还是空的。转动调谐盘，挑一台吧。" },
    total: { en: "Total", zh: "合计" },
    order: { en: "Order by email", zh: "用邮件下单" },
    remove: { en: "Remove", zh: "移除" },
  },
  footer: {
    line: { en: "© 2026 {brand} · Vintage radios, repaired in Lisbon", zh: "© 2026 {brand} · 老收音机，在里斯本修复" },
    write: { en: "Email us", zh: "给我们写信" },
    top: { en: "Back to the dial", zh: "回到调谐盘" },
  },
};
```

## Interaction
- Scroll position maps to the dial: `position = (scrollY − track top) ÷ ((track height − sticky block height) ÷ 5)`. The drawn position follows with `1 − e^(−11·dt)` per frame. 180ms after scrolling stops, the page glides to the nearest radio in 520ms.
- Dragging sideways turns the dial 1:1 with the pointer and keeps up to 1.2 steps of momentum. Left and right arrow keys and the dots glide 420ms plus 260ms per step, at most 1100ms, with a cubic ease in and out.
- Fast turning blurs the radios up to 6px. The next radio fades to 38% opacity. On windows wider than 860px a radio that has passed fades out completely before it reaches the text column.
- When the radio changes, the name slides up out of its mask in 280ms, then the new name rises from below in 700ms and the lines below it fade up 10px together in 600ms.
- With a mouse, the current radio scales to 1.035, four blue corner marks close in on it, and a "View details" pill follows the pointer. A click opens the drawer; a click on a neighbour turns the dial to it.
- Escape closes the drawer, the bag and the phone menu. The drawer keeps focus inside and returns it on close.

## Load
- 0ms: stage, dial and first radio are visible. 0 to 700ms: the name rises from its mask. 0, 70, 140 and 210ms: type, description, chips and price fade up over 600ms. The parts spring in during the first second.
- Lower sections fade up 40px over 1000ms when their top edge is 8% above the bottom of the window, once.

## Responsive
- 1366 and 1280: same layout; sizes follow the vw values above; the text column stays 36vw wide.
- 861 to 1180: header gaps shrink to 18px and the header's booking button is hidden; shelf thumbnails become 64px.
- 768: phone layout with the dial's top edge at 55% of the height, sections in one column with 20px side padding.
- 390×844: header 70px with logo, language switch, bag and a 42px menu button that opens a full-width panel with three links, over the same dimmed page as the bag; radio name 15vw; chips and the hint are hidden; dots move to the bottom centre; section padding 100px 20px; the drawer covers the window.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce` all CSS animations and transitions take 0ms, revealed sections are visible at once, dots and keys jump without gliding, radios do not blur, and parts do not sway.

## Design constraints
- Use only near-black surfaces, greys, one blue family (`#2f6ae8`, `#3d7bff`, `#7aa4ff`) and amber for reserved radios. Other colours come only from the radios.
- The script appears once, in the footer. No other display typeface, no serif, no light section.
- No borders thicker than 1px except the four corner marks (2px).
- No invented customer counts, ratings or reviews.
- Do not add sections, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440: the dial's top edge crosses the screen at 261px, the first radio is centred at 60% of the width, and its number 550 sits under the marker.
- Turning to radio 4 shows `1150 kHz` (`1150 千赫` in Chinese) and `04 — 06`.
- The radio name stays on one line at both sizes, in both languages.
- Opening a radio, choosing the larger set and the second warranty year updates the total on the button.
- 390: text, marker and radio do not overlap; all three menu links scroll to their section.
- Chinese shows sizes in 厘米 and weights in 千克.
- No real brands, logos or domains, also not on the radios in the photographs.
