# Prompt: Hourbook "Learn One Odd Thing in an Hour." lesson library

Build a one-screen **lending library for a fictional publisher of pocket lessons, Hourbook**. Twelve 3D booklets with loud covers circle a two-line headline on warm paper. They can be dragged and thrown, spun with the wheel, laid out as a table, filtered, searched, and opened to a readable first page. Use React 19 with Tailwind CSS v4 and lucide-react for icons; all booklet motion is CSS 3D transforms driven by one `requestAnimationFrame` spring loop, with no animation library. Fonts: Inter, Inter Tight and Noto Sans SC from Google Fonts. With an EN / 中文 switch (English by default). Four covers use photos with the exact URLs below; the other eight are drawn in SVG.

## Scene and scale
- Background #f4f1ea with a white radial glow (55% at the centre, 60% × 55%), ink #141414, muted text #67635a, panels #fbfaf6 at 96%.
- Reference viewport 1440×900. The page never scrolls: `.hb` is `position: fixed; inset: 0` and fills every window edge to edge.
- Booklet width `--w` = min(12.8vw, 21.5vh) clamped to 120–320px; height `--h` = 1.327 × `--w`; thickness `--d` = 0.085 × `--w`. Below 760px wide, `--w` = min(30vw, 150px, 0.76 × the free height above or below the hero ÷ 1.327).
- Every booklet has its own `perspective(1900px)` in its transform, plus rotateY(atan((x − centre) / 1900px)) and the matching rotateX, so spines and page edges show toward the sides. Do not use `preserve-3d` or a stage perspective: Chrome then cuts covers at the window edge. Give every face its full transform and let DOM order paint them. Layers: booklets 4–28 by height on screen, so a lower booklet lies on top of a higher one and never hides its title (hovered or held 60, open 90 inside the stage), hero 30, bars 40, panel 50, close and arrows 60.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";

:root {
  --paper: #f4f1ea; --ink: #141414; --mute: #67635a; --chip: #fbfaf6; --line: rgba(20, 20, 20, .1);
  --spring: cubic-bezier(.34, 1.56, .64, 1); --out: cubic-bezier(.16, 1, .3, 1);
  --head: "Inter Tight", "Noto Sans SC", sans-serif;
}
html, body { height: 100%; margin: 0; overflow: hidden; background: var(--paper); color: var(--ink); }
body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
button, input { font: inherit; color: inherit; }
button { cursor: pointer; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.hb { position: fixed; inset: 0; overflow: hidden; transition: background-color .7s var(--out); }
.hb::before { content: ""; position: absolute; inset: 0; background: radial-gradient(60% 55% at 50% 50%, rgba(255, 255, 255, .55), rgba(255, 255, 255, 0)); }

.hb-stage { position: absolute; inset: 0; overflow: hidden; user-select: none; -webkit-user-select: none; touch-action: none; }
.hb-shade { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); border-radius: 6px; background: rgba(58, 44, 28, .34); filter: blur(16px); opacity: 0; visibility: hidden; pointer-events: none; will-change: transform, opacity; }
.hb-book { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); opacity: 0; visibility: hidden; pointer-events: none; }
.hb-book > * { pointer-events: auto; cursor: grab; }
.hb-book > :active { cursor: grabbing; }
.hb-book:focus-visible { outline: none; }
.hb-book:focus-visible .hb-book > .hb-cover { outline: 3px solid var(--ink); outline-offset: 4px; }
.hb-face { position: absolute; left: 50%; top: 50%; backface-visibility: hidden; }
.hb-book > .hb-cover, .hb-inside { position: absolute; inset: 0; backface-visibility: hidden; border-radius: 2px 5px 5px 2px; }
.hb-book > *, .hb-mini .hb-cover { outline: 1px solid transparent; }
.hb-book > .hb-cover::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 3%, rgba(0, 0, 0, .2) 3.4%, rgba(255, 255, 255, .28) 4.4%, transparent 5.4%), linear-gradient(115deg, transparent 36%, rgba(255, 255, 255, .16) 47%, rgba(255, 255, 255, .02) 55%, transparent 62%); }
.hb-inside { background: radial-gradient(circle, rgba(255, 255, 255, .42) 1.1px, transparent 1.6px) 0 0 / calc(var(--w) * .07) calc(var(--w) * .07) var(--end); box-shadow: inset -12px 0 22px rgba(0, 0, 0, .12); overflow: hidden; }
.hb-book:not(.ajar) .hb-page, .hb-book:not(.ajar) .hb-inside { opacity: 0; }
.hb-plate { position: absolute; left: 18%; right: 18%; top: 31%; padding: 7% 4%; background: #fbf8f1; color: var(--ink); text-align: center; font-size: calc(var(--w) * .058); line-height: 1.35; }
.hb-plate b { display: block; font-family: var(--head); font-weight: 600; font-size: 1.7em; letter-spacing: -.03em; }
.hb-page { width: calc(var(--w) * .985); height: calc(var(--h) * .98); margin: calc(var(--h) * -.49) 0 0 calc(var(--w) * -.49); transform-origin: calc(var(--w) * .49) calc(var(--h) * .49); display: flex; flex-direction: column; box-sizing: border-box; padding: 9% 9% 8% 11%; overflow: hidden; background: #fbf8f1; border-radius: 1px 3px 3px 1px; box-shadow: inset 14px 0 18px -12px rgba(0, 0, 0, .25); }
.hb-page small { font-size: calc(var(--w) * .045); color: var(--mute); }
.hb-page b { text-wrap: balance; margin: 4% 0 5%; font-family: var(--head); font-weight: 600; font-size: calc(var(--w) * .108); line-height: 1.04; letter-spacing: -.03em; }
.hb-page p { margin: 0; font-size: calc(var(--w) * .052); line-height: 1.5; color: #4a4740; text-wrap: pretty; }
.hb-page ol { margin: auto 0 0; padding: 0; list-style: none; font-size: calc(var(--w) * .052); }
.hb-page li { display: flex; gap: .9em; padding: .5em 0; border-top: 1px solid var(--line); }
.hb-page li span { color: var(--mute); font-variant-numeric: tabular-nums; }
.hb-spine { width: var(--d); height: var(--h); margin: calc(var(--h) / -2) 0 0 calc(var(--d) / -2); background: linear-gradient(90deg, rgba(0, 0, 0, .25), rgba(255, 255, 255, .12) 40%, rgba(0, 0, 0, .2)), var(--sp); }
.hb-edge { width: var(--d); height: calc(var(--h) - 2px); margin: calc(var(--h) / -2 + 1px) 0 0 calc(var(--d) / -2); background: repeating-linear-gradient(90deg, #f6f1e4 0 1px, #e2dbca 1px 2px); }
.hb-head, .hb-tail { width: calc(var(--w) - 5px); height: var(--d); margin: calc(var(--d) / -2) 0 0 calc(var(--w) / -2 + 1px); transform-origin: calc(var(--w) / 2 - 1px) 50%; background: repeating-linear-gradient(0deg, #f6f1e4 0 1px, #e2dbca 1px 2px); }

.hb-cover { position: relative; display: block; overflow: hidden; border-radius: 2px 5px 5px 2px; background: var(--bg); color: var(--fg); font-size: calc(var(--w) * .1); font-family: var(--head); text-align: left; }
.hb-cover svg, .hb-cover img { position: absolute; left: 0; top: 0; width: 100%; height: 100%; max-width: none; display: block; object-fit: cover; pointer-events: none; }
.hb-cover img.print { top: 30%; height: 70%; mix-blend-mode: multiply; filter: contrast(1.3) brightness(var(--lift, 1.25)); -webkit-mask-image: linear-gradient(transparent, #000 34%); mask-image: linear-gradient(transparent, #000 34%); }
.hb-cover strong { position: absolute; left: .9em; right: .5em; top: .75em; font-weight: 700; font-size: 1em; line-height: 1; letter-spacing: -.045em; }
.hb-cover strong span { display: block; font-size: var(--ts); }
html[lang="zh-CN"] .hb-cover strong { white-space: nowrap; line-height: 1.14; letter-spacing: 0; right: .3em; }
html[lang="zh-CN"] .hb-cover strong span { font-size: calc(var(--ts) * .8); }
.hb-thumb { width: var(--w); height: calc(var(--w) * 1.327); flex: none; box-shadow: 0 2px 6px rgba(0, 0, 0, .18); }

.hb-hero { position: absolute; left: 0; top: 50.5%; z-index: 30; box-sizing: border-box; width: 100%; padding: 0 4vw; transform: translateY(-50%); text-align: center; pointer-events: none; transition: opacity .5s, visibility .5s; }
.hb-hero > * { transition: transform .9s var(--out), opacity .4s, visibility .4s; }
.hb-hero button { pointer-events: auto; }
.hb-hero h1 { margin: 0; font-family: var(--head); font-weight: 500; font-size: clamp(40px, 5.6vw, 144px); line-height: 1.02; letter-spacing: -.045em; transform-origin: 50% 0; }
.hb-hero .line { display: block; overflow: hidden; padding-bottom: .06em; white-space: nowrap; }
.hb-hero .line > span { display: inline-block; animation: hb-rise 1.1s var(--out) both; }
.hb-hero .line + .line > span { animation-delay: .12s; }
html[lang="zh-CN"] .hb-hero h1 { letter-spacing: -.01em; }
.hb-mini { position: relative; display: inline-block; width: .62em; height: .823em; margin: 0 .14em 0 .12em; padding: 0; border: 0; background: none; vertical-align: -.1em; perspective: 400px; letter-spacing: 0; }
.hb-mini > span { position: absolute; inset: 0; transform-style: preserve-3d; transition: transform .8s var(--spring); }
.hb-mini .hb-cover { --w: .62em; position: absolute; inset: 0; height: auto; backface-visibility: hidden; border-radius: 3px; }
.hb-mini .hb-cover + .hb-cover { transform: rotateY(180deg); }
.hb-mini strong { display: none; }
.hb-sub { margin: 22px auto 26px; color: var(--mute); font-size: clamp(14px, 1.15vw, 22px); line-height: 1.4; text-wrap: balance; }
.hb-cta { display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 24px; border: 0; border-radius: 99px; background: var(--ink); color: var(--paper); font-weight: 500; font-size: 15px; transition: transform .35s var(--spring), background .3s; }
.hb-cta:hover { transform: scale(1.05); }
.hb-chips { display: flex; justify-content: center; gap: 8px; margin-top: 22px; }
.hb-chip { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 15px; border: 1px solid var(--line); border-radius: 99px; background: rgba(251, 250, 246, .75); font-size: 13.5px; white-space: nowrap; transition: all .35s var(--out); }
.hb-chip i { font-style: normal; font-size: 11px; color: var(--mute); }
.hb-chip:hover { border-color: rgba(20, 20, 20, .3); transform: translateY(-2px); }
.hb-chip[aria-pressed="true"] { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.hb-chip[aria-pressed="true"] i { color: #cfcbc2; }
.is-table .hb-hero h1 { transform: translateY(var(--h1-y)) scale(var(--h1-s)); }
.is-table .hb-chips { transform: translateY(var(--chips-y)); }
.is-table .hb-sub, .is-table .hb-cta, .is-table .hb-hint, .is-open .hb-hero, .is-open .hb-bar, .is-open .hb-meta, .is-open .hb-layout { opacity: 0; visibility: hidden; }

.hb-bar { position: absolute; left: 50%; top: 26px; z-index: 40; display: flex; flex-direction: column; align-items: center; transform: translateX(-50%); }
.hb-bar, .hb-meta, .hb-layout { transition: opacity .4s, visibility .4s; }
.hb-logo { font-family: var(--head); font-weight: 700; font-size: 25px; line-height: .86; letter-spacing: -.04em; text-align: center; }
.hb-search { position: relative; width: 300px; margin-top: 20px; transform: translateX(-73px); }
.hb-field { display: flex; align-items: center; gap: 10px; box-sizing: border-box; height: 42px; padding: 0 14px 0 16px; border: 1px solid transparent; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -12px rgba(60, 45, 25, .3); transition: border-color .3s, box-shadow .3s; }
.hb-field:focus-within { border-color: rgba(20, 20, 20, .4); box-shadow: 0 12px 34px -14px rgba(60, 45, 25, .4); }
.hb-field input { flex: 1; min-width: 0; padding: 0; border: 0; outline: none; background: none; font-size: 14.5px; }
.hb-field input::placeholder { color: var(--mute); opacity: 1; }
.hb-field kbd { padding: 2px 7px; border: 1px solid var(--line); border-radius: 6px; font: 500 11px "Inter", sans-serif; color: var(--mute); }
.hb-pop { background: #fbfaf6; border-radius: 18px; box-shadow: 0 22px 50px -18px rgba(50, 38, 20, .35); opacity: 0; visibility: hidden; transform: translateY(-6px); transition: all .3s var(--out); }
.hb-pop.on { opacity: 1; visibility: visible; transform: none; }
.hb-results { position: absolute; left: 0; right: 0; top: 50px; padding: 6px; }
.hb-result { display: flex; align-items: center; gap: 12px; width: 100%; padding: 7px 9px; border: 0; border-radius: 12px; background: none; text-align: left; font-size: 12px; line-height: 1.4; color: var(--mute); }
.hb-result b { display: block; font-weight: 500; font-size: 13.5px; color: var(--ink); }
.hb-result:hover, .hb-result.sel { background: rgba(20, 20, 20, .06); }
.hb-note { margin: 0; padding: 12px; font-size: 13px; line-height: 1.5; color: var(--mute); text-wrap: pretty; }
.hb-meta { position: absolute; left: 24px; top: 24px; z-index: 40; display: flex; align-items: center; gap: 14px; height: 38px; padding: 0 16px; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); font-size: 12.5px; line-height: 1.5; color: var(--mute); }
.hb-hint { position: absolute; left: 0; right: 0; top: calc(100% + 26px); display: flex; justify-content: center; gap: 18px; font-size: 13px; color: var(--mute); }
.hb-meta b, .hb-hint b { font-weight: 500; color: var(--ink); }
.hb-tools { position: absolute; right: 24px; top: 24px; z-index: 60; display: flex; gap: 8px; }
.hb-seg { display: flex; gap: 2px; padding: 3px; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); }
.hb-seg button { height: 32px; padding: 0 12px; border: 0; border-radius: 99px; background: none; font-size: 12.5px; font-weight: 500; color: var(--mute); white-space: nowrap; transition: background .3s, color .3s; }
.hb-seg button[aria-pressed="true"] { background: var(--ink); color: var(--paper); }
.hb-loans { display: flex; align-items: center; gap: 10px; height: 38px; padding: 0 7px 0 16px; border: 0; border-radius: 99px; background: rgba(251, 250, 246, .96); box-shadow: 0 8px 24px -14px rgba(60, 45, 25, .35); font-size: 13.5px; font-weight: 500; white-space: nowrap; transition: transform .4s var(--spring); }
.hb-loans i { display: grid; place-items: center; min-width: 24px; height: 24px; border-radius: 99px; background: var(--ink); color: var(--paper); font-style: normal; font-size: 12px; }
.hb-loans:hover { transform: scale(1.04); }
.hb-drop { position: absolute; right: 0; top: 46px; width: 260px; padding: 12px; }
.hb-drop h4 { margin: 2px 4px 10px; font-size: 12px; font-weight: 500; color: var(--mute); }
.hb-drop div { display: flex; flex-wrap: wrap; gap: 10px; padding: 0 4px 4px; }
.hb-drop div button { padding: 0; border: 0; background: none; transition: transform .3s var(--spring); }
.hb-drop div button:hover { transform: translateY(-3px) rotate(-3deg); }
.hb-drop .hb-note { padding: 0 4px 4px; }
.hb-layout button { min-width: 64px; }
.hb-layout { position: absolute; left: calc(50% + 87px); top: 91px; z-index: 40; }

.hb-panel { position: absolute; left: 57%; top: 50%; z-index: 50; width: min(36vw, max(440px, 24vw)); transform: translateY(-50%); visibility: hidden; pointer-events: none; }
.hb-panel > * { opacity: 0; transform: translateY(16px); transition: opacity .5s var(--out), transform .7s var(--out); transition-delay: calc(var(--i) * 60ms); }
.is-open .hb-panel { visibility: visible; pointer-events: auto; }
.is-open .hb-panel > * { opacity: 1; transform: none; }
.hb-panel .kicker { font-size: 13px; color: #4a4740; }
.hb-panel h2 { margin: 12px 0 10px; font-family: var(--head); font-weight: 600; font-size: clamp(34px, 4vw, 84px); line-height: 1; letter-spacing: -.04em; text-wrap: balance; }
html[lang="zh-CN"] .hb-panel h2 { line-height: 1.16; letter-spacing: 0; }
.hb-panel .facts { display: flex; gap: 28px; margin: 22px 0; padding: 14px 0; border: solid rgba(20, 20, 20, .16); border-width: 1px 0; font-size: 13px; color: #4a4740; }
.hb-panel .facts b { display: block; font-size: 15px; font-weight: 500; color: var(--ink); }
.hb-panel .about { margin: 0; max-width: 40ch; font-size: 15px; line-height: 1.65; color: #3d3a34; text-wrap: pretty; }
.hb-panel .acts { display: flex; gap: 10px; margin-top: 26px; }
.hb-act { height: 44px; padding: 0 20px; border: 1px solid rgba(20, 20, 20, .3); border-radius: 99px; background: none; font-size: 14px; font-weight: 500; white-space: nowrap; transition: transform .35s var(--spring), background .3s; }
.hb-act:hover { transform: scale(1.04); }
.hb-act.dark { background: var(--ink); border-color: var(--ink); color: var(--paper); }
.hb-round { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 50%; background: var(--chip); box-shadow: 0 8px 22px -12px rgba(60, 45, 25, .4); transition: transform .35s var(--spring); }
.hb-round:hover { transform: scale(1.1); }
.hb-close { position: absolute; left: 24px; top: 24px; z-index: 60; background: var(--ink); color: var(--paper); visibility: hidden; transform: scale(0) rotate(-90deg); transition: transform .5s var(--spring), visibility .5s; }
.hb-turn { position: absolute; left: 50%; bottom: 26px; z-index: 60; display: flex; gap: 8px; visibility: hidden; transform: translate(-50%, 90px); transition: transform .6s var(--out), visibility .6s; }
.is-open .hb-close { visibility: visible; transform: none; } .is-open .hb-close:hover { transform: scale(1.1); }
.is-open .hb-turn { visibility: visible; transform: translate(-50%, 0); }
.hb-tip { position: absolute; left: 0; top: 0; z-index: 70; padding: 7px 12px; border-radius: 99px; background: var(--ink); color: var(--paper); font-size: 12.5px; font-weight: 500; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .25s; }
.hb-tip.on { opacity: 1; }
.hb-toast { position: absolute; left: 50%; bottom: 30px; z-index: 80; padding: 11px 18px; border-radius: 99px; background: var(--ink); color: var(--paper); font-size: 13.5px; white-space: nowrap; opacity: 0; visibility: hidden; transform: translate(-50%, 30px); transition: all .5s var(--out); pointer-events: none; }
.hb-toast.on { opacity: 1; visibility: visible; transform: translate(-50%, 0); }
.is-open .hb-toast.on { transform: translate(-50%, -58px); }

.hb-in { animation: hb-fade .9s var(--out) var(--at, 0s) both; }
@keyframes hb-rise { from { transform: translateY(110%); } to { transform: none; } }
@keyframes hb-fade { from { opacity: 0; } to { opacity: 1; } }

@media (max-width: 759px) {
  .hb-meta, .hb-hint, .hb-field kbd, .hb-tip { display: none; }
  .hb-bar { top: 18px; } .hb-logo { font-size: 21px; } .hb-search { width: 80vw; margin-top: 16px; transform: none; }
  .hb-tools { left: 14px; right: 14px; top: 16px; justify-content: space-between; }
  .hb-loans { padding-left: 12px; } .hb-seg button { padding: 0 9px; }
  .hb-toast, .is-open .hb-toast.on { top: 118px; bottom: auto; } .is-open .hb-toast.on { top: 84px; transform: translate(-50%, 0); }
  .hb-hero h1 { font-size: 10.2vw; }
  .hb-sub { margin: 14px auto 18px; font-size: 14px; max-width: 32ch; }
  .hb-chips { gap: 6px; } .hb-chip { height: 30px; padding: 0 10px; font-size: 12.5px; gap: 5px; }
  .hb-panel { left: 6vw; right: 6vw; top: auto; bottom: 92px; width: auto; transform: none; }
  .hb-panel h2 { margin: 6px 0; font-size: 9vw; }
  .hb-panel .facts { margin: 12px 0; padding: 10px 0; } .hb-panel .about { font-size: 14px; line-height: 1.55; } .hb-panel .acts { margin-top: 16px; }
  .hb-close { left: calc(50% - 22px); top: auto; bottom: 26px; } .hb-turn { gap: 60px; }
  .hb-layout { left: 50%; top: auto; bottom: 16px; transform: translateX(-50%); }
}
@media (prefers-reduced-motion: reduce) {
  .hb *, .hb *::before { animation: none !important; transition: none !important; }
}
```

## Top bar
- **Layout:** centred column 26px from the top: logo, then search 20px below. Counter pill top left (24px, 24px, 38px tall). Tools top right (24px, 24px): language switch and "Borrowed", 8px apart.
- **Style:** pills #fbfaf6 at 96%, radius 99px, shadow `0 8px 24px -14px rgba(60,45,25,.35)`.
- **Content:** logo "Hour / book" on two lines, Inter Tight 700, 25px, leading 0.86, tracking -0.04em. Search 300×42 (80vw on phones), `lucide Search 16`, placeholder "Search the library" 14.5px, key hint "/". Counter "**12** lessons  **4** subjects" 12.5px. Button "Borrowed" 13.5px / 500 with a 24px ink count badge.
- **Motion:** fades in over 900ms at 100ms (logo, search) and 300ms (pills).

## Hero
- **Layout:** `main.hb-hero`, full width with side padding 4vw, centred on 50.5% of the height, text centred, above the booklets, `pointer-events: none` except its buttons.
- **Content:**
  - Headline "Learn One Odd / Thing [booklet] in an Hour.": Inter Tight 500, clamp(40px, 5.6vw, 144px), leading 1.02, tracking -0.045em. The inline booklet is a 0.62em × 0.823em button that shuffles the lessons; it shows a cover without its title, tilted -6deg, and flips 180deg to the next cover every 2600ms.
  - Paragraph "A lending library of pocket lessons you finish in sixty minutes.": clamp(14px, 1.15vw, 18px), #67635a.
  - Button "See All Twelve" with `lucide ArrowRight 16`: 46px tall, 24px side padding, #f4f1ea on #141414; hover scale 1.05 over 350ms.
  - Four subject chips, 34px tall, 13.5px, 8px apart: Nature 3, Numbers 3, Sound 3, Making 3. Hover lifts 2px; pressed chips turn ink.
  - Hint line 26px under the chips, 13px: "**Toss** a booklet  **Wheel** round the ring  **Press** for page one".
- **Motion:** each headline line rises from 110% behind a clip in 1100ms, second line 120ms later; paragraph, button and chips fade at 450, 550 and 650ms.

## Booklets
- **Layout:** each booklet is a `role="button"` box with real faces: spine, fore-edge, head and tail (paper stripes #f6f1e4 / #e2dbca 1px), a first page at 98.5% × 98% of the cover, drawn only while the cover is ajar, and a front cover hinged on its left edge that rotates open × -158deg. A side face fades out when it would show thinner than 2px. A blurred shadow rectangle follows underneath, 10px right and 22px down.
- **Style:** covers have radius `2px 5px 5px 2px`, a hinge crease at 3.4–5.4% of the width and one diagonal light band at 16% white. Cover titles: Inter Tight 700, tracking -0.045em, leading 1, placed 0.9em from the left and 0.75em from the top, where 1em = 10% of the booklet width. Cover art uses a 300×398 viewBox. The inside cover is the endpaper colour with a dot grid and a #fbf8f1 bookplate: "Hourbook", "No. 01", author.
- **Content:** the first page shows subject, title, intro and three timed parts at 0:00, 0:20 and 0:40. The twelve lessons, in order:

1. **Reading the Tide** (Mara Lindqvist), Nature, 32 pages, Easy. Cover #0b2a7c, spine #071d58, endpaper #f26b3a. Art: full-bleed photo of white foam on dark blue sea, exactly `https://images.pexels.com/photos/30902862/pexels-photo-30902862.jpeg?auto=compress&cs=tinysrgb&w=600&h=796&fit=crop`; title white, 1.75em. About: "Two tides a day, never at the same time twice. Learn why, then predict the next one." First page: "The moon pulls the sea into a long, low hill. You are standing on a planet that turns beneath it." Parts: Moon and water / Read a tide table / Predict tomorrow.
2. **Why Bells Ring On** (Tobias Renn), Sound, 28 pages, Easy. Cover #e8432c, spine #b52f1c, endpaper #ffd9c2. Art: 11 concentric circles centred on the bottom edge (150, 398), radii 24 + 23i, stroke #ffd9c2, stroke width 15 − 1.25i; title white, 1.5em. About: "A struck bell sings five notes at once. Find them with a glass, a spoon and your own ear." First page: "Tap the rim and listen past the first note. The low hum under it is the last to leave." Parts: Strike a glass / Find five notes / Tune with water.
3. **Counting in Twos** (Ines Okoro), Numbers, 24 pages, Easy. Cover #f3efe4, spine #cfc9b8, endpaper #141414. Art: 11 rows × 5 columns of 43.6×13.6 rectangles from (29, 152), steps 49.6 and 18.6; row n shows the number n + 6 in binary, 1 = filled #141414, 0 = 1.6px outline; title 1.75em. About: "Ten fingers reach one thousand and twenty-three. The trick is letting each one count double." First page: "Raise one finger for one. The next finger is worth two, and the next is worth four." Parts: Fingers as switches / Add without carrying / Read the cover.
4. **How Bridges Hold** (Aldo Ferri), Making, 36 pages, Medium. Cover #f47a1f, spine #c65b0c, endpaper #141414. Art: grayscale photo of a steel truss seen from below, exactly `https://images.pexels.com/photos/225675/pexels-photo-225675.jpeg?auto=compress&cs=tinysrgb&w=600&h=796&fit=crop`, multiplied on the orange, brightness 2.1, bottom 70% of the cover, faded in over its top 34%; title 1.42em. About: "Triangles do the work. Build a span from spaghetti that carries a bag of sugar." First page: "Push on a square and it leans. Push on a triangle and it pushes back." Parts: Push and pull / Glue the triangles / Load it slowly.
5. **Moss, Up Close** (Wren Hadley), Nature, 32 pages, Easy. Cover #dfe6c4, spine #aebb85, endpaper #2f4a24. Art: moss photo exactly `https://images.pexels.com/photos/5993858/pexels-photo-5993858.jpeg?auto=compress&cs=tinysrgb&w=600&h=796&fit=crop` clipped to `circle(35% at 50% 65%)`; title 1.75em. About: "A forest one centimetre tall. Take a hand lens to the nearest wall and meet its residents." First page: "Moss has no roots. It drinks through every leaf, which is why one drop wakes it up." Parts: Choose a wall / Wake it with water / Draw what you see.
6. **The Prime Spiral** (Jun Castellan), Numbers, 28 pages, Medium. Cover #f6d312, spine #c9a900, endpaper #141414. Art: Ulam spiral: numbers 1–289 walk outward in a square spiral, step 14, centre (150, 270); every prime is a dot of radius 5.8 in #141414; title 1.7em. About: "Write the numbers in a square spiral, circle the primes, and diagonal lines appear. Nobody fully knows why." First page: "Start with one in the middle of the page and walk outward, turning left at every corner." Parts: Draw the spiral / Circle the primes / Follow the diagonals.
7. **Hum** (Selma Achterberg), Sound, 24 pages, Easy. Cover #0f6155, spine #0a443b, endpaper #bff0d4. Art: 14 polylines, stroke #bff0d4 2.6px; row r at y = 158 + 17r, y offset (sin(0.62i + 0.35r) + sin(0.535i + 0.35r)) × (4 + 0.55r), x = 4i for i = 0–75; title #d9f7e5, 3.6em. About: "Two notes that almost agree will beat like a slow heart. Hum along and feel it happen." First page: "Hum one long note against the fridge. Slide a little lower and wait for the throb." Parts: Find a drone / Slide off the note / Count the beats.
8. **Knots That Stay** (Petra Holm), Making, 32 pages, Easy. Cover #b7d2ec, spine #86aacb, endpaper #e8432c. Art: grayscale photo of one rope knot, exactly `https://images.pexels.com/photos/9945960/pexels-photo-9945960.jpeg?auto=compress&cs=tinysrgb&w=600&h=796&fit=crop`, multiplied on the blue, brightness 1.25, bottom 70%, faded in over its top 34%; title 1.75em. About: "Three knots cover nearly everything: one that holds, one that slides, one that lets go." First page: "Friction does the holding. A good knot only decides where the rope squeezes itself." Parts: Tie the figure eight / Slide the hitch / Undo it in one pull.
9. **A Slow Clock** (Ravi Menon), Numbers, 36 pages, Medium. Cover #171717, spine #000000, endpaper #ef5236. Art: 60 ticks around (150, 270), outer radius 108, inner 92 (every fifth 74 and 7px wide), #f3efe4; long hand #ff5a3c 88 at −38°, short hand #f3efe4 55 at 200°, hub radius 10; title #f3efe4, 1.9em. About: "Make a sundial from a pencil and a plate, then learn why it disagrees with your phone." First page: "Noon by the sun and noon by your phone can sit sixteen minutes apart. Both are right." Parts: Set the pencil / Mark each hour / Correct for the season.
10. **Rooms That Echo** (Lotte Abara), Sound, 28 pages, Medium. Cover #c8b3f1, spine #9f86d2, endpaper #f6d312. Art: 9 nested rectangles, k = 0.76^i, x = 186 − 158k, y = 272 − 120k, size 244k × 222k, stroke #141414 9k + 0.6; title 1.7em. About: "Clap once and a room tells you its size. Learn to hear the walls before you see them." First page: "Stand in a doorway and clap. The late, softer clap is the far wall answering." Parts: Clap in three rooms / Time the answer / Soften a wall.
11. **Snow, Six Ways** (Ida Varga), Nature, 24 pages, Easy. Cover #3a2cab, spine #281d7d, endpaper #cfe3ff. Art: six arms rotated by 60° around (150, 272) at scale 0.84, each a 124 stem with branch pairs at 34, 62 and 92, stroke #e6efff 7px round; title white, 1.75em. About: "Every flake keeps six sides and no two keep the same ones. Cut a fair copy from paper." First page: "Water molecules hold hands at one angle only. Six of those angles close a ring." Parts: Why always six / Fold in twelfths / Cut and open.
12. **Fold a Crane** (Emi Sorensen), Making, 28 pages, Medium. Cover #f7c3cf, spine #dc8fa1, endpaper #e8432c. Art: 242 square at (39, 152) scale 0.917, fill #fff4f1, crease lines #c23617 2.4px (diagonals and midlines), a four-point star in #e8432c at 90% with inner points at 50/192, inner diamond #ffb199; title 1.9em. About: "Twenty-two folds, no scissors, one square. The cover is the map: unfold any crane and check." First page: "Crease every line twice, once each way. Paper remembers, and later it will fold itself." Parts: Crease the square / Collapse the base / Shape the bird.

## Ring layout
- Booklets sit at equal arc length on the curve |x/rx|⁴ + |y/ry|⁴ = 1, sampled in 720 steps. rx = 42vw; the top of the curve is at 72px + 0.57 × `--h`, the bottom at 96.5vh, centred horizontally. The first booklet starts at -0.056 of a turn and the ring advances 0.0056 turns per second.
- Booklets on the upper half that come within 28vw of the centre slide up out of the window and are gone by 20vw, so the logo and search stay clear.
- Resting tilts in degrees: -16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7. Each booklet bobs 5px and rocks 2.2deg.
- Below 760px: rx = 72vw; the top arc is centred between the search field and the headline, the bottom arc between the chips and the layout switch.

## Table layout
- Below 760px, when a filter or a search leaves four booklets or fewer, they stop circling and stand in place: two above the hero at ±22vw, the rest below it, a last odd one centred.
- "See All Twelve" or the "Ring / Table" switch (10px right of the search field, the pair centred under the logo; bottom centre on phones; 32px segments) lays the booklets in 6 columns × 2 rows (3 × 4 below 760px), gaps 30 / 26px (14px on phones), sized to fill the space between the chips and the window bottom (the switch on phones), tilts reduced to 10%.
- The headline moves under the search field at scale 0.5 (0.72 on phones), the chips follow 16px below it, and the paragraph, button and hint fade out in 400ms. The move takes 900ms `cubic-bezier(.16,1,.3,1)`.

## Open lesson
- **Layout:** the chosen booklet moves to the left half at scale min(1.75, 60vh ÷ `--h`), turned -8deg, and its cover opens after 650ms. The other booklets fly outward and fade. The text panel starts at 57vw, min(36vw, max(440px, 24vw)) wide, centred vertically. On phones the booklet sits above the panel and the panel is 92px from the bottom.
- **Style:** the page background becomes 16% of the cover colour (the endpaper colour for the black clock) mixed into #f4f1ea over 700ms.
- **Content:** "Subject · No. 01" 13px; title Inter Tight 600, clamp(34px, 4vw, 84px); "by Author"; facts row between two 1px lines: 60 minutes, pages, level; the About text 15px / 1.65; buttons "Close the cover" / "Open the lesson" (ink) and "Borrow it" / "Borrowed ✓" (outline), 44px tall. A 44px ink close button top left (bottom centre on phones) and two 44px arrow buttons bottom centre.
- **Motion:** panel items rise 16px and fade in over 500–700ms, 60ms apart.

## Interaction
- Springs per booklet, integrated 4 times per frame, stiffness / damping: x and y 120/17, z 140/20, rotateX and rotateY 160/18, rotateZ 120/15, scale 170/21, opacity 90/19, cover 110/20.
- Hover: lift 70px, scale 1.07, tilt × 0.45, cover ajar 6%, title in an ink pill 18px right and 22px below the pointer. Neighbours within 1.25 widths move away by up to 0.35 widths. The pointer turns all booklets up to 11deg and shifts them up to 19px.
- Drag past 6px to carry a booklet at scale 1.1; on release it keeps the pointer velocity × 60 and springs back with the toast "Back in its place." in an ink pill, bottom centre at 30px (118px from the top on phones, so it never covers the switch). A press without a drag opens it.
- Wheel adds deltaY × 0.0000143 turns to the spin, which decays by 0.93 per frame at 60fps. Dragging empty paper also spins the ring.
- A chip or a search term keeps only matching booklets; the rest fall below the window. Search covers title, author, subject and lesson text in both languages and lists up to 6 results with 28px covers.
- Keyboard: "/" focuses search, arrows choose a result or change the open lesson, Enter opens, Escape closes. Closing a lesson also clears the search, so the full ring returns. "Borrowed" opens a 260px list of the borrowed covers.

## Language (EN / 中文)
- Two buttons with `data-lang="en"` and `data-lang="zh"` in a pill, the active one ink with #f4f1ea text, visible at every width. English by default; the choice is stored in `localStorage.lang` inside try/catch and sets `<html lang>` to `en` or `zh-CN`.
- Every string goes through `t(s)`, which returns `ZH[s]` in Chinese and `s` otherwise. Author names and "Hourbook" stay as they are. Switching never replays the entrance. The dictionary must be exactly this:
```json
{
 "Learn One Odd": "花一小时，",
 "Thing": "学会",
 "in an Hour.": "一件小事。",
 "A lending library of pocket lessons you finish in sixty minutes.": "一座口袋课本图书馆，每本六十分钟读完。",
 "See All Twelve": "看全部十二本",
 "Search the library": "搜索课本",
 "Search lessons, authors or subjects": "搜索课本、作者或科目",
 "lessons": "本课本",
 "subjects": "个科目",
 "Borrowed": "已借",
 "Borrowed lessons": "借走的课本",
 "Nothing here yet. Open a lesson and borrow it.": "这里还是空的，打开一本借走吧。",
 "Nature": "自然",
 "Numbers": "数字",
 "Sound": "声音",
 "Making": "手工",
 "by": "作者",
 "minutes": "分钟",
 "pages": "页",
 "level": "难度",
 "Easy": "入门",
 "Medium": "进阶",
 "Open the lesson": "翻开课本",
 "Close the cover": "合上封面",
 "Borrow it": "借走",
 "Borrowed ✓": "已借走 ✓",
 "No. {n}": "第 {n} 本",
 "Toss": "抛出",
 "a booklet": "一本小册子",
 "Wheel": "滚动",
 "round the ring": "绕一圈",
 "Press": "点按",
 "for page one": "翻到第一页",
 "Ring": "环形",
 "Table": "平铺",
 "Close": "关闭",
 "Previous lesson": "上一本",
 "Next lesson": "下一本",
 "Shuffle the lessons": "打乱课本",
 "Language": "语言",
 "Layout": "排列方式",
 "Every subject is back": "所有科目都回来了",
 "Back in its place.": "已经归位。",
 "Shuffled": "已打乱",
 "Borrowed for two weeks": "可借两周",
 "Returned": "已归还",
 "No lesson matches. Try “water”, “paper” or “count”.": "没有找到。试试“水”“纸”或“数”。",
 "Reading the Tide": "读懂潮汐",
 "Two tides a day, never at the same time twice. Learn why, then predict the next one.": "每天两次潮水，时间却从不重复。弄懂原因，再坐在窗边推算明天的潮时。",
 "The moon pulls the sea into a long, low hill. You are standing on a planet that turns beneath it.": "月亮把海水拉成一道长长的水丘，你脚下的地球正从下面转过。",
 "Moon and water": "月亮与海水",
 "Read a tide table": "看懂潮汐表",
 "Predict tomorrow": "推算明天的潮水",
 "Why Bells Ring On": "钟声为何不停",
 "A struck bell sings five notes at once. Find them with a glass, a spoon and your own ear.": "敲一下钟，会同时响起五个音。用杯子、勺子和耳朵，把它们一个个找出来。",
 "Tap the rim and listen past the first note. The low hum under it is the last to leave.": "轻敲杯沿，别只听第一个音。藏在底下的低鸣，总是最后才散。",
 "Strike a glass": "敲响一只杯子",
 "Find five notes": "找出五个音",
 "Tune with water": "用水来调音",
 "Counting in Twos": "用二来数数",
 "Ten fingers reach one thousand and twenty-three. The trick is letting each one count double.": "十根手指能数到一千零二十三。诀窍是让每根手指都比前一根多数一倍。",
 "Raise one finger for one. The next finger is worth two, and the next is worth four.": "竖起一根手指代表一，下一根代表二，再下一根代表四。",
 "Fingers as switches": "把手指当开关",
 "Add without carrying": "不进位的加法",
 "Read the cover": "读出封面上的数",
 "How Bridges Hold": "桥为什么不塌",
 "Triangles do the work. Build a span from spaghetti that carries a bag of sugar.": "真正出力的是三角形。用意大利面搭一座桥，让它托起一袋白糖。",
 "Push on a square and it leans. Push on a triangle and it pushes back.": "推一下正方形，它就歪了。推一下三角形，它会顶回来。",
 "Push and pull": "推力与拉力",
 "Glue the triangles": "粘好三角形",
 "Load it slowly": "慢慢加重量",
 "Moss, Up Close": "凑近看苔藓",
 "A forest one centimetre tall. Take a hand lens to the nearest wall and meet its residents.": "一片只有一厘米高的森林。带上放大镜，去最近的墙根认识里面的居民。",
 "Moss has no roots. It drinks through every leaf, which is why one drop wakes it up.": "苔藓没有根，每片叶子都在喝水，所以一滴水就能唤醒它。",
 "Choose a wall": "挑一面墙",
 "Wake it with water": "滴水唤醒它",
 "Draw what you see": "画下你看到的",
 "The Prime Spiral": "质数螺旋",
 "Write the numbers in a square spiral, circle the primes, and diagonal lines appear. Nobody fully knows why.": "把数字写成方形螺旋，圈出质数，斜线就会浮现。至今没人能完全说清原因。",
 "Start with one in the middle of the page and walk outward, turning left at every corner.": "从纸中央的一开始往外走，每到拐角就向左转。",
 "Draw the spiral": "画出螺旋",
 "Circle the primes": "圈出质数",
 "Follow the diagonals": "顺着斜线走",
 "Hum": "嗡鸣",
 "Two notes that almost agree will beat like a slow heart. Hum along and feel it happen.": "两个几乎相同的音，会像心跳一样缓缓起伏。跟着哼，亲自感受。",
 "Hum one long note against the fridge. Slide a little lower and wait for the throb.": "对着冰箱哼一个长音，再稍微低一点，等那阵起伏出现。",
 "Find a drone": "找到持续的低音",
 "Slide off the note": "滑开一点点",
 "Count the beats": "数出拍频",
 "Knots That Stay": "不松的绳结",
 "Three knots cover nearly everything: one that holds, one that slides, one that lets go.": "三种绳结够用一辈子：牢的、滑的、一拉就开的。",
 "Friction does the holding. A good knot only decides where the rope squeezes itself.": "真正拉住绳子的是摩擦力，好绳结只决定绳子在哪里勒紧自己。",
 "Tie the figure eight": "打一个八字结",
 "Slide the hitch": "滑动的套结",
 "Undo it in one pull": "一拉就解开",
 "A Slow Clock": "慢下来的钟",
 "Make a sundial from a pencil and a plate, then learn why it disagrees with your phone.": "用铅笔和盘子做日晷，再看它为何和手机不合。",
 "Noon by the sun and noon by your phone can sit sixteen minutes apart. Both are right.": "太阳的正午和手机的正午最多相差十六分钟，两个都没错。",
 "Set the pencil": "立好铅笔",
 "Mark each hour": "标出每个钟点",
 "Correct for the season": "按季节校正",
 "Rooms That Echo": "会回声的房间",
 "Clap once and a room tells you its size. Learn to hear the walls before you see them.": "拍一下手，房间就会告诉你它有多大。学会在看见墙之前先听见墙。",
 "Stand in a doorway and clap. The late, softer clap is the far wall answering.": "站在门口拍一下手。迟到的那声轻响，是对面的墙在回答。",
 "Clap in three rooms": "在三个房间拍手",
 "Time the answer": "给回声计时",
 "Soften a wall": "让一面墙变安静",
 "Snow, Six Ways": "雪花六个角",
 "Every flake keeps six sides and no two keep the same ones. Cut a fair copy from paper.": "每片雪花都有六个角，却没有两片相同。用纸剪一片像样的出来。",
 "Water molecules hold hands at one angle only. Six of those angles close a ring.": "水分子只肯用一个角度牵手，六个这样的角度正好围成一圈。",
 "Why always six": "为什么总是六",
 "Fold in twelfths": "折成十二份",
 "Cut and open": "剪开再展开",
 "Fold a Crane": "折一只纸鹤",
 "Twenty-two folds, no scissors, one square. The cover is the map: unfold any crane and check.": "二十二道折痕，不用剪刀，只要一张方纸。封面就是地图，拆开任何一只纸鹤都能对上。",
 "Crease every line twice, once each way. Paper remembers, and later it will fold itself.": "每道线正反各折一次。纸有记性，后面它会自己合拢。",
 "Crease the square": "压出折痕",
 "Collapse the base": "收成鹤底",
 "Shape the bird": "整理出鸟形"
}
```

## Load
- 0ms headline rises; 100ms logo and search; 100ms the first booklet springs out from the centre at scale 0.15, then one every 45ms; springs are solved in 8ms steps so they keep real time on slow screens; 300ms pills; 450–650ms paragraph, button, chips; 1000ms hint and layout switch.

## Responsive
- At 390×844: headline 10.2vw on two lines, chips 30px tall in one row, counter, hint, "/" key and pointer label hidden, language switch top left, "Borrowed" top right, layout switch bottom centre 16px from the edge.

## Reduced motion / fallback
- With `prefers-reduced-motion`: booklets take their places at once with 0 drift, bob or parallax, the inline booklet stops flipping, and every transition is off. All controls still work.

## Design constraints
- No interface colour besides #f4f1ea, #141414, #67635a, #4a4740 and #fbfaf6; all other colour comes from the covers and the tinted background of an open lesson.
- No boxes around the hero text and no page sections below it; the page is one screen.
- Only Inter Tight 500–700 for headings and covers and Inter 400–500 for the interface.
- Do not add icons, badges, ratings or copy that are not listed above.

## Acceptance check
- 1440×900: two-line headline in the centre, about nine booklets around it, none covering the headline, logo or search.
- 390×844: a row of booklets above the headline, another below the chips, four chips on one line.
- A thrown booklet returns to its place; the wheel spins the ring.
- Opening a lesson shows a readable first page next to its title and tints the page.
- Table view shows all twelve covers at once at both sizes.
