# Prompt: Hushmill "Night ferry, scene two" text-to-speech studio screen

Build a one-screen **text-to-speech studio for a fictional voice tool, Hushmill**. First view: a near-white script page with 26px serif lines, a grey-green panel on the right, and a bottle-green player across the whole bottom edge with a marigold waveform. The waveform is computed from the script: each word makes bars, `(beat)` leaves a flat gap, `(whisper)` makes low bars. The visitor edits lines, inserts stage directions, picks voices named after materials, adds a second speaker, generates one to three simulated versions, compares them, and replays them from History. Use React 18+ with TypeScript and lucide-react for icons; plain CSS in one stylesheet, no animation library. The only images are eight texture photos with exact URLs below. Fonts: Brygada 1918 (500, 600) for the script and headings, Instrument Sans (400, 500, 600) for controls, Noto Serif SC and Noto Sans SC as their Chinese partners, all from Google Fonts. With an EN / 中文 switch (English by default).

## Scene and scale
- Reference viewport 1440×900. The app is exactly one viewport tall (`height: 100svh`, at least 600px) and fills the full window width at every size. The page never scrolls; the script, the panel body and the voice list scroll inside themselves.
- Desktop grid (900px and wider): rows `68px minmax(0,1fr) auto`, columns `minmax(0,1fr) var(--side)`, `--side: clamp(328px, 25vw, 420px)`, which is 360px at 1440.
- Three flat colour planes: paper #fbfcfa for the script, lichen #e3e8e1 for the panel (full height above the player), bottle green #113a2d for the player (`clamp(168px, 22vh, 220px)` tall, 198px at 900).
- The script column is at most `max(900px, 48vw)` wide, centred in its plane, with 56px padding on both sides.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Brygada+1918:wght@500;600&family=Instrument+Sans:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500;600&display=swap`

Colour roles: marigold #ffc24d is speaker 1 and the main button; periwinkle #b9c6ff is speaker 2. Soft tints #ffe3a8 and #dbe1ff are their chips. On light surfaces the bars use #a86f00 and #4a5fc9.

This is the complete stylesheet. Use it as written:

```css
@import "https://fonts.googleapis.com/css2?family=Brygada+1918:wght@500;600&family=Instrument+Sans:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500;600&display=swap";
:root {
  --paper: #fbfcfa; --lichen: #e3e8e1; --ink: #10241d; --muted: #50625a; --line: #cbd4cc; --deck: #113a2d; --deck-2: #1c4b3c; --mint: #b4cdc0;
  --one: #ffc24d; --one-soft: #ffe3a8; --two: #b9c6ff; --two-soft: #dbe1ff; --alarm: #a3271c;
  --read: "Brygada 1918", "Noto Serif SC", Georgia, serif; --ui: "Instrument Sans", "Noto Sans SC", system-ui, sans-serif;
  --side: clamp(328px, 25vw, 420px); --ease: cubic-bezier(.2,.8,.2,1);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: var(--paper); overflow-x: clip; }
body { color: var(--ink); font: 400 15px/1.45 var(--ui); -webkit-font-smoothing: antialiased; }
button, input, textarea { font: inherit; color: inherit; background: none; border: 0; border-radius: 6px; }
button { cursor: pointer; white-space: nowrap; }
button:disabled { cursor: not-allowed; }
svg, img, canvas { display: block; flex: none; }
ol, ul { list-style: none; }
h2 { font: 600 15px/1.3 var(--ui); }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.deck :focus-visible { outline-color: #fff; }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.studio { display: grid; grid-template: 68px minmax(0, 1fr) auto / minmax(0, 1fr) var(--side); height: 100vh; height: 100svh; min-height: 600px; background: linear-gradient(to left, var(--lichen) var(--side), var(--paper) 0); }

.top { grid-area: 1 / 1; position: relative; display: flex; align-items: center; justify-content: space-between; padding: 0 16px 0 28px; }
.brand { display: flex; align-items: center; gap: 10px; font: 600 21px/1 var(--ui); letter-spacing: -.02em; }
.tools { display: flex; align-items: center; gap: 6px; }
.tool { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; font-weight: 500; transition: background-color .15s; }
.tool:hover:not(:disabled) { background: rgba(16,36,29,.08); }
.tool:disabled { opacity: .45; }
.lang { position: absolute; z-index: 2; top: 15px; right: calc(28px - var(--side)); display: flex; padding: 3px; background: rgba(16,36,29,.08); border-radius: 8px; }
.lang button { height: 32px; padding: 0 9px; font-size: 14px; font-weight: 500; }
.lang button[aria-pressed="true"] { background: var(--paper); }
.phone-tabs { display: none; }

.script { grid-area: 2 / 1; display: flex; flex-direction: column; min-height: 0; }
.scroll, .body { -webkit-mask-image: linear-gradient(to top, transparent, #000 22px); mask-image: linear-gradient(to top, transparent, #000 22px); }
.scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; scrollbar-color: var(--line) transparent; }
.col { width: 100%; max-width: max(900px, 48vw); margin: 0 auto; padding: 0 56px; }
.title { display: block; width: 100%; padding: 14px 0 2px; font: 600 clamp(32px, 4.6vh, 60px)/1.2 var(--read); letter-spacing: -.025em; border-radius: 2px; }
.title::placeholder, .field textarea::placeholder { color: #6d7d75; opacity: 1; }
.cast { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: clamp(10px, 1.8vh, 18px); }
.swatch { object-fit: cover; border-radius: 5px; filter: brightness(1.25); }
.chip { display: flex; align-items: center; border-radius: 9px; background: var(--one-soft); }
.chip.slot1 { background: var(--two-soft); }
.pick { display: flex; align-items: center; gap: 10px; height: 48px; padding: 0 12px 0 6px; border-radius: 9px; text-align: left; }
.pick b, .pick small { display: block; line-height: 1.25; }
.pick b { font-weight: 600; }
.pick small { font-size: 13px; }
.chip.slot0 .pick:hover { background: var(--one); }
.chip.slot1 .pick:hover { background: var(--two); }
.icon { display: grid; place-items: center; width: 36px; height: 36px; flex: none; }
.icon:hover:not(:disabled) { background: rgba(16,36,29,.1); }
.chip .icon { margin-right: 6px; }
.add-speaker { display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 16px 0 12px; border: 1.5px dashed #8fa297; border-radius: 9px; font-weight: 500; transition: background-color .15s; }
.add-speaker:hover { background: var(--two-soft); border-color: transparent; }
.notice { display: flex; gap: 10px; font-size: 14px; }
.notice:empty { position: absolute; }
.link { font-weight: 600; font-size: 14px; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px; }
.link:hover { text-decoration-thickness: 2px; }

.lines { margin-top: clamp(14px, 2.6vh, 28px); }
.line { display: grid; grid-template-columns: 40px minmax(0, 1fr) 36px; column-gap: 8px; padding: clamp(5px, .9vh, 10px) 0; }
.duo .line { grid-template-columns: 124px minmax(0, 1fr) 36px; column-gap: 18px; }
.line .num { font: 500 20px/1 var(--read); color: var(--muted); padding-top: calc((var(--row) - 20px) / 2); }
.line { --size: clamp(21px, 2.8vh, 36px); --row: calc(var(--size) * 1.5); }
.name { display: flex; align-items: center; gap: 8px; height: 34px; margin-top: calc((var(--row) - 34px) / 2); padding: 0 10px 0 5px; justify-self: start; max-width: 100%; font-weight: 600; font-size: 14px; background: var(--one); transition: background-color .15s; }
.slot1 .name { background: var(--two); }
.name:hover { background: var(--one-soft); }
.slot1 .name:hover { background: var(--two-soft); }
.field { position: relative; min-width: 0; }
.paint, .field textarea { font: 500 var(--size)/1.5 var(--read); letter-spacing: -.005em; white-space: pre-wrap; overflow-wrap: break-word; padding: 0; }
.paint { min-height: var(--row); color: transparent; user-select: none; }
.field textarea { position: absolute; inset: 0; width: 100%; height: 100%; resize: none; overflow: hidden; outline-offset: 6px; border-radius: 2px; }
.field:has(.over) textarea { height: calc(100% - 28px); }
.field textarea:focus { outline: none; }
.line:focus-within .field { box-shadow: 0 0 0 6px var(--paper), 0 0 0 8px var(--ink); border-radius: 1px; }
.paint mark { color: transparent; background: none; border-radius: 3px; }
.paint .dir { background: #dfe6df; box-shadow: 0 0 0 2px #dfe6df; }
.paint .word, .paint .now { background: var(--one); box-shadow: 0 0 0 1px var(--one); }
.slot1 .paint .word, .slot1 .paint .now { background: var(--two); box-shadow: 0 0 0 1px var(--two); }
.over { height: 28px; padding-top: 6px; font-size: 14px; font-weight: 500; color: var(--alarm); }
.drop { opacity: 0; color: var(--muted); transition: opacity .15s; }
.line:hover .drop:not(:disabled), .line:focus-within .drop:not(:disabled) { opacity: 1; }
.add-line { display: flex; align-items: center; gap: 8px; height: 40px; margin: 6px 0 12px 38px; padding: 0 12px 0 10px; font-weight: 500; color: var(--muted); }
.duo + .add-line { margin-left: 132px; }
.add-line:hover { background: var(--lichen); color: var(--ink); }
.directions { padding: 12px 0 16px; background: var(--paper); }
.directions .col { display: flex; align-items: center; gap: 16px; }
.directions span { font-size: 14px; color: var(--muted); white-space: nowrap; }
.directions .col > div { display: flex; flex-wrap: wrap; gap: 6px; }
.directions button { height: 34px; padding: 0 12px; font: 500 16px/1 var(--read); background: #dfe6df; transition: background-color .15s; }
.directions button::before { content: "("; } .directions button::after { content: ")"; }
.directions button:hover { background: var(--one); }

.panel { grid-area: 1 / 2 / 3; display: flex; flex-direction: column; min-height: 0; }
.tabs { display: flex; align-items: center; gap: 16px; height: 68px; flex: none; padding: 0 28px; }
.tabs button, .phone-tabs button { display: flex; align-items: center; justify-content: center; gap: 7px; height: 40px; font-weight: 600; font-size: 16px; color: var(--muted); border-radius: 2px; }
.tabs button[aria-pressed="true"] { color: var(--ink); box-shadow: 0 2px 0 var(--ink); }
.tabs button:hover { color: var(--ink); }
.count { min-width: 22px; padding: 0 6px; border-radius: 6px; background: var(--one); color: var(--ink); font-size: 13px; line-height: 22px; text-align: center; }
.body { flex: 1; min-height: 0; overflow-y: auto; padding: clamp(16px, 2.6vh, 26px) 28px; scrollbar-width: thin; scrollbar-color: #b6c2b8 transparent; }
.settings { display: flex; flex-direction: column; gap: clamp(16px, 2.7vh, 28px); }
.presets { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }
.presets button { height: 42px; background: var(--paper); font-weight: 500; transition: background-color .15s; }
.presets button:hover { background: #fff; }
.presets button[aria-pressed="true"] { background: var(--ink); color: #fff; }
.sliders { display: grid; gap: clamp(12px, 2.2vh, 22px); }
.row { display: flex; justify-content: space-between; }
.row label { font-weight: 600; }
.row output { font-variant-numeric: tabular-nums; }
.ends { font-size: 13px; color: var(--muted); }
input[type="range"] { appearance: none; display: block; width: 100%; height: 28px; cursor: pointer; }
input[type="range"]::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--ink) var(--v), #b9c5bb var(--v)); }
input[type="range"]::-moz-range-track { height: 6px; border-radius: 3px; background: linear-gradient(to right, var(--ink) var(--v), #b9c5bb var(--v)); }
input[type="range"]::-webkit-slider-thumb { appearance: none; width: 14px; height: 24px; margin-top: -9px; border-radius: 5px; background: var(--ink); border: 2px solid var(--lichen); }
input[type="range"]::-moz-range-thumb { width: 14px; height: 24px; border-radius: 5px; background: var(--ink); border: 2px solid var(--lichen); }
.inline, .switch { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.seg { display: flex; padding: 3px; border-radius: 8px; background: rgba(16,36,29,.09); }
.seg button { min-width: 38px; height: 32px; padding: 0 11px; font-size: 14px; font-weight: 500; }
.seg button[aria-pressed="true"] { background: var(--ink); color: #fff; }
.switch { font-weight: 600; cursor: pointer; }
.switch input { appearance: none; position: relative; width: 44px; height: 26px; flex: none; border-radius: 8px; background: #7e9186; cursor: pointer; transition: background-color .2s; }
.switch input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 5px; background: #fff; transition: transform .2s var(--ease); }
.switch input:checked { background: var(--ink); }
.switch input:checked::after { transform: translateX(18px); }
.note { margin-top: auto; font-size: 14px; color: var(--muted); text-wrap: pretty; }
.empty { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 8px; }
.empty h2 { margin-top: 12px; font-size: 20px; }
.empty p { color: var(--muted); text-wrap: pretty; }

.history section { padding-bottom: 20px; }
.history section + section { padding-top: 20px; border-top: 1px solid #c3cdc4; }
.run { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.voices-in { display: flex; align-items: center; gap: 6px; font-size: 14px; }
.run-foot { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 10px; font-size: 14px; color: var(--muted); }
.run-foot .link { color: var(--ink); }
.run-foot > :last-child { margin-left: auto; }

.take { display: grid; align-items: center; }
.play { display: grid; place-items: center; width: 44px; height: 44px; flex: none; border-radius: 9px; background: var(--one); color: var(--ink); transition: background-color .15s; }
.play:hover:not(:disabled) { background: #fff; }
.play:disabled { background: var(--deck-2); color: var(--mint); }
.who b { display: block; font-weight: 600; white-space: nowrap; }
.time { font-size: 14px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.wave { position: absolute; inset: 0; width: 100%; height: 100%; }
.seek { position: relative; height: 100%; cursor: pointer; border-radius: 3px; touch-action: none; }
.seek.idle { cursor: default; }
.keep { display: flex; align-items: center; gap: 6px; height: 36px; padding: 0 12px 0 9px; font-weight: 500; font-size: 14px; }
.keep:disabled { visibility: hidden; }

.take.history { grid-template-columns: 40px minmax(0, 1fr) auto; gap: 0 12px; padding: 10px 12px 10px 10px; border-radius: 9px; background: var(--paper); }
.take.history + .take.history { margin-top: 6px; }
.history .play { grid-row: 1 / 3; width: 40px; height: 40px; background: var(--ink); color: #fff; }
.history .play:hover:not(:disabled) { background: var(--deck-2); }
.history .play:disabled { background: #c9d2ca; color: var(--muted); }
.history .who { grid-column: 2 / 4; display: flex; justify-content: space-between; font-size: 14px; }
.history .track { height: 32px; margin-top: 4px; }
.history .keep { height: 28px; margin-top: 6px; padding: 0 8px 0 6px; }
.history .keep[aria-pressed="false"] { color: var(--muted); }
.history .keep[aria-pressed="false"]:hover { background: var(--lichen); color: var(--ink); }
.keep[aria-pressed="true"], .keep[aria-pressed="true"]:hover { background: var(--one); color: var(--ink); }
.keep[aria-pressed="true"] svg { fill: currentColor; }

.deck { color: #fff; }
.studio > .deck { grid-column: 1 / -1; display: grid; grid-template-columns: minmax(0, 1fr) var(--side); align-items: center; height: clamp(168px, 22vh, 220px); background: var(--deck); }
.lanes { display: grid; gap: 8px; height: 100%; padding: 18px 12px 14px 28px; grid-auto-rows: minmax(0, 1fr); }
.take.deck { grid-template-columns: 44px 104px minmax(0, 1fr) auto; column-gap: 14px; min-height: 0; }
.take.deck.draft { grid-template-columns: 104px minmax(0, 1fr); }
.deck .time { color: var(--mint); }
.deck .track { display: flex; flex-direction: column; height: 100%; min-height: 0; }
.deck .seek { flex: 1; min-height: 0; }
.marks { position: relative; height: 20px; flex: none; font-size: 13px; line-height: 20px; color: var(--mint); white-space: nowrap; }
.marks .num, .marks .dir { position: absolute; top: 0; }
.marks .num { color: #fff; font-weight: 600; }
.marks .dir { font-family: var(--read); font-weight: 500; font-size: 14px; }
.n3 .marks { display: none; }
.deck .keep[aria-pressed="false"]:hover { background: var(--deck-2); }
.go { padding: 0 28px; }
.main { word-spacing: .08em; display: flex; align-items: center; justify-content: center; gap: 10px; width: 100%; height: 58px; border-radius: 10px; font-weight: 600; font-size: 18px; letter-spacing: -.01em; background: var(--one); color: var(--ink); transition: background-color .15s; }
.main:hover:not(:disabled) { background: #ffd684; }
.main:disabled { background: var(--deck-2); color: var(--mint); }
.main.stop, .main.stop:hover:not(:disabled) { background: #fff; }
.go p { margin-top: 10px; font-size: 14px; color: var(--mint); text-align: center; text-wrap: balance; }

.picker { width: min(1120px, calc(100vw - 64px)); height: min(780px, calc(100vh - 48px)); margin: auto; border: 0; border-radius: 14px; background: var(--lichen); color: var(--ink); overflow: hidden; }
.picker::backdrop { background: rgba(9,28,21,.62); }
.picker[open] { animation: rise .28s var(--ease); }
@keyframes rise { from { opacity: 0; transform: translateY(14px); } }
.inside { display: flex; flex-direction: column; height: 100%; }
.picker header { display: flex; justify-content: space-between; align-items: flex-start; padding: 24px 24px 0 28px; }
.picker h2 { font: 600 32px/1.15 var(--read); letter-spacing: -.025em; }
.picker header p { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
.dot { width: 12px; height: 12px; border-radius: 4px; background: var(--one); }
.dot.slot1 { background: #8d9ff5; }
.filters { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; padding: 18px 28px; }
.search { display: flex; align-items: center; gap: 10px; flex: 1 1 220px; height: 42px; padding: 0 12px; border-radius: 8px; background: var(--paper); }
.search:focus-within { outline: 2px solid var(--ink); outline-offset: 2px; }
.search input { width: 100%; height: 100%; outline: none; }
.search input::placeholder { color: var(--muted); opacity: 1; }
.filter { display: flex; align-items: center; gap: 10px; font-size: 14px; }
.voices { flex: 1; min-height: 0; overflow-y: auto; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 1fr; gap: 14px; padding: 4px 28px 28px; }
.voices li { display: flex; flex-direction: column; min-height: 268px; border-radius: 10px; overflow: hidden; background: var(--paper); }
.material { position: relative; flex: 1; min-height: 132px; background: #cfd8d0; }
.material img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: saturate(.8); }
.over-wave { position: absolute; inset: 0; border: solid transparent; border-width: 26px 16px 64px; background: rgba(9,28,21,.55); }
.material .play { position: absolute; left: 10px; bottom: 10px; background: var(--paper); }
.material .play:hover { background: var(--one); }
.info { padding: 12px 14px 14px; }
.info h3 { font: 600 21px/1.2 var(--read); letter-spacing: -.01em; }
.info p { margin-top: 2px; font-size: 14px; color: var(--muted); text-wrap: pretty; }
.foot { display: flex; align-items: center; justify-content: space-between; margin-top: 10px; font-size: 14px; }
.use { height: 34px; padding: 0 16px; font-weight: 600; background: var(--ink); color: #fff; transition: background-color .15s; }
.use:hover:not(:disabled) { background: #2a5a48; }
.use:disabled { background: none; color: var(--ink); padding: 0; }
.none { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 0 28px 60px; text-align: center; }
.none h3 { font: 600 24px/1.2 var(--read); }
.quiet { height: 42px; margin-top: 10px; padding: 0 18px; font-weight: 600; background: var(--paper); }
.quiet:hover { background: #fff; }

html[lang="zh-CN"] :is(.brand, .title, .main, .paint, .field textarea, .picker h2, .info h3) { letter-spacing: 0; }
html[lang="zh-CN"] .title, html[lang="zh-CN"] .picker h2 { line-height: 1.3; }
html[lang="zh-CN"] .line { --size: clamp(20px, 2.5vh, 30px); --row: calc(var(--size) * 1.6); }
html[lang="zh-CN"] :is(.paint, .field textarea) { line-height: 1.6; word-break: keep-all; text-spacing-trim: space-all; }
/* full-width brackets carry blank space inside: trim the block to the ink so both sides match */
html[lang="zh-CN"] .paint .dir { box-shadow: none; clip-path: inset(0 .36em round 3px); }
html[lang="zh-CN"] .directions button::before { content: "（"; } html[lang="zh-CN"] .directions button::after { content: "）"; }
html[lang="zh-CN"] .directions button { padding: 0 2px; }

@media (max-width: 1180px) {
  .tool span { display: none; }
  .tool { width: 40px; padding: 0; justify-content: center; }
  .col { padding: 0 32px; }
  .info p { min-height: 2.9em; }
  .voices { grid-template-columns: repeat(3, 1fr); }
}
@media (min-width: 900px) and (max-width: 1180px) { .directions span { display: none; } }
@media (max-width: 899px) {
  .studio { display: flex; flex-direction: column; min-height: 0; background: var(--paper); }
  .studio.on-panel { background: var(--lichen); }
  .top { height: 60px; flex: none; padding: 0 24px; }
  .lang { position: static; margin-left: 10px; }
  .phone-tabs { display: flex; flex: none; gap: 24px; padding: 0 24px; }
  .phone-tabs button { font-size: 16px; }
  .phone-tabs button[aria-pressed="true"] { color: var(--ink); box-shadow: 0 2px 0 var(--ink); }
  .on-script .panel, .on-panel .script, .tabs { display: none; }
  .script, .panel { flex: 1; }
  .script { overflow-y: auto; }
  .scroll { flex: none; overflow: visible; -webkit-mask-image: none; mask-image: none; }
  .script { -webkit-mask-image: linear-gradient(to top, transparent, #000 22px); mask-image: linear-gradient(to top, transparent, #000 22px); }
  .col { padding: 0 24px; }
  .body { padding: 24px; }
  .title { margin-top: 16px; }
  .drop { opacity: 1; }
  .studio > .deck { display: block; flex: none; height: auto; }
  .lanes { height: auto; padding: 14px 24px 0; gap: 6px; }
  .take.deck { height: 72px; }
  .go { padding: 10px 24px 14px; }
  .main { height: 48px; font-size: 17px; }
  .go p { margin-top: 6px; }
}
@media (max-width: 599px) {
  .top { padding: 0 16px; }
  .phone-tabs, .lanes, .go { padding-left: 16px; padding-right: 16px; }
  .col, .body { padding-left: 16px; padding-right: 16px; }
  .title { margin-top: 12px; font-size: 31px; }
  .line, .duo .line { grid-template-columns: minmax(0, 1fr) 36px; column-gap: 8px; padding: 9px 0; }
  .line { --size: 20px; }
  .line .num { display: none; }
  .name { grid-column: 1 / 3; margin: 0 0 4px; height: 32px; }
  .add-line, .duo + .add-line { margin-left: -10px; }
  .add-speaker { flex: 1; justify-content: center; }
  .notice { width: 100%; justify-content: space-between; }
  .directions .col { flex-direction: column; align-items: flex-start; gap: 8px; }
  .take.deck { grid-template-columns: 44px 78px minmax(0, 1fr) 36px; column-gap: 10px; height: 48px; }
  .deck .play { height: 40px; }
  .take.deck.draft { grid-template-columns: minmax(0, 1fr); height: 76px; }
  .draft .who { display: flex; justify-content: space-between; }
  .draft .track { height: 52px; }
  .deck .who { font-size: 14px; } .deck .time { font-size: 13px; }
  .marks { display: none; }
  .deck .keep { width: 36px; height: 40px; padding: 0; justify-content: center; } .deck .keep span { display: none; }
  .picker { width: 100vw; max-width: none; height: 100vh; height: 100dvh; max-height: none; border-radius: 0; }
  .picker header { padding: 18px 10px 0 16px; }
  .picker h2 { font-size: 28px; }
  .filters { padding: 14px 16px; gap: 10px; }
  .search { flex-basis: 100%; }
  .filter { width: 100%; justify-content: space-between; }
  .filter .seg { flex: 0 1 290px; } .filter .seg button { flex: 1; min-width: 0; padding: 0 6px; }
  .voices { display: block; padding: 0 16px 20px; }
  .voices li { flex-direction: row; min-height: 0; margin-bottom: 10px; }
  .material { flex: 0 0 104px; min-height: 112px; }
  .material .play { left: 8px; bottom: 8px; width: 40px; height: 40px; }
  .over-wave { border-width: 14px 10px 54px; }
  .info { flex: 1; min-width: 0; padding: 10px 12px; }
  .foot { margin-top: 6px; } .info p { min-height: 0; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

## Header
- **Layout:** 68px row in the script column, 28px left padding, 16px right padding. The language switch sits at the right edge of the panel column, 15px from the top and 28px from the window edge.
- **Style:** no background and no rule; the planes behind it show through.
- **Content:**
  - Logo: 28px square, radius 6, #113a2d, with four round-capped marigold bars 2.6px wide (`M7 9.5v9M11.7 12v4M16.3 7v14M21 11v6`), then "Hushmill" (Instrument Sans 600, 21px, tracking -.02em).
  - "New script" (lucide FilePlus2 18) and "Sound on" / "Sound off" (lucide Volume2 / VolumeX 18): 40px tall, 15px, weight 500, 12px side padding, radius 6; hover fills with 8 % ink in 150ms. Below 1180px only the icons remain, 40×40.
  - Visually hidden `<h1>` "Voice studio".
- **Motion:** none on load.

## Script editor
- **Layout:** title, cast row, numbered lines, "Add a line", then a direction toolbar pinned to the bottom of the plane (12px above, 16px below).
- **Style:** no card, no border. Each line is a grid: 40px number, text, 36px remove button. With two speakers the first column becomes 124px and holds a name tag.
- **Content:**
  - Title: an `<input>`, Brygada 1918 600, 41px at 900px height (`clamp(32px, 4.6vh, 60px)`), tracking -.025em, value "Night ferry, scene two".
  - Cast chip: 48px tall, radius 9, #ffe3a8 (speaker 2: #dbe1ff), a 36px photo with radius 5, voice name (15px, 600), "Speaker 1" (13px), lucide ChevronDown 16. Speaker 2 also has a lucide X 16 remove button.
  - "Add speaker": 48px tall, 1.5px dashed #8fa297, lucide Plus 18; hover fills with #dbe1ff.
  - Four script lines, 25px Brygada 500 at 900px height (`clamp(21px, 2.8vh, 36px)`), line height 1.5. The exact words are in CONTENT.
  - Direction buttons `(beat) (long pause) (whisper) (sigh) (laugh) (slower)`: 34px tall, Brygada 500 16px, #dfe6df; hover #ffc24d.
- **Technique:** each line is a real `<textarea>` with ink text, laid exactly over an `aria-hidden` paint layer that holds the same text in `color: transparent`. The paint layer sets the height and draws the highlights: every known direction gets a #dfe6df block (2px spread by `box-shadow`), and the word being played gets the speaker colour (1px spread). Both layers share font, size, line height and `white-space: pre-wrap`, so they wrap alike.
- **Motion:** highlights switch at once; the remove button fades in over 150ms when its line is hovered or focused.

## Right panel
- **Layout:** 28px side padding. The two text tabs "Settings" and "History" share the 68px header row, 16px, weight 600, with a 2px ink underline on the active one. History shows the number of finished takes in a 22px marigold badge.
- **Style:** controls are flat #fbfcfa or #10241d blocks, radius 6 to 9, no shadows.
- **Content, Settings:**
  - "Reading style": a 2×2 grid of 42px buttons. Plain = pace 1, steadiness 60, microphone 50. Bedtime = .85, 80, 85. Newsroom = 1.15, 90, 60. Stage = .95, 25, 20. A button is active only while all three values match.
  - Three native range inputs: Pace .7 to 1.3 in steps of .05 (shown as `1.00×`), Steadiness 0 to 100 in 5s, Microphone 0 to 100 in 5s. Track 6px, thumb 14×24 radius 5.
  - "Versions per run" 1 / 2 / 3 (2 by default) and a 44×26 switch "Mark words during playback".
  - A 14px note states that playback is a hum made in the browser, not speech.
- **Content, History:** newest run first. Each run has "Run 2", 20px photos and names of its voices, one 76px card per version (40px ink play button, name, time, 32px waveform, Keep), then "Lines: 4", "Restore script" when the editor differs, and "Compare below" or "Shown below".
- **Motion:** 150ms colour changes only.

## Player
- **Layout:** two columns, versions on the left and the main button on the right under the panel (same `--side` width). One row per version: 44px play button, 104px name and time, waveform, Keep.
- **Style:** #113a2d, white text, secondary text #b4cdc0.
- **Content:**
  - Before the first run one row shows "Draft shape" and "About 0:18" with the projected waveform at 50 % opacity.
  - Under each waveform, 13px marks: line numbers in white and direction names in Brygada 14px, placed at their time; a mark that would touch the one before it is left out. Three versions hide the marks.
  - Main button: 58px tall, radius 10, #ffc24d, 18px weight 600. "Generate 2 versions", then "Generate again" while the script is unchanged. During a run it is a white "Stop" with lucide Square 16.
  - Line under it, 14px, centred: characters and length, or the reason generation is blocked, or "The script has changed since this run."
  - Keep: lucide Bookmark 16; when kept the icon fills and the button turns marigold, here and in History.
- **Waveform technique:** one `<canvas>` per row, device pixel ratio capped at 2. Bars are 3px wide every 5px with 1.5px round ends, mirrored around the middle. Idle: all bars at full opacity. After the playhead moves: played bars 100 %, the rest 42 %, plus a 2px white playhead. While playing, bars near the playhead swell by `1 + .45·exp(−((bar − head)/22)²)·(.6 + .4·sin(t/70 + i))`.

## Voice picker
- **Layout:** native `<dialog>` opened with `showModal()`, `min(1120px, 100vw − 64px)` by `min(780px, 100vh − 48px)`, radius 14, #e3e8e1 over a rgba(9,28,21,.62) backdrop. A 4×2 grid with 14px gaps.
- **Style:** cards #fbfcfa, radius 10, photo on top (at least 132px tall, `object-fit: cover`), text below.
- **Content:** "Choose a voice" (Brygada 600, 32px), "For speaker 2" with a 12px colour square, search field, Pitch filter (Any, Low, Middle, High), Feel filter (Any, Warm, Dry, Airy). Card: 44px play button on the photo, name (21px), one line about it, pitch and feel, ink "Use" button (34px tall). The current voice reads "In use" and cannot be picked.
- **Photos:** `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=560&h=340&fit=crop`, and `w=160&h=160` for the small squares. Ids must be exactly: Walnut 28101611, Slate 3707669, Linen 30618181, Moss 30823914, Copper 19226249, Rain 5909500, Salt 3693293, Wool 6843263.
- **Motion:** the dialog rises 14px and fades in over 280ms `cubic-bezier(.2,.8,.2,1)`. While a sample plays, white moving bars cover its photo over a 55 % dark green layer.

## Language (EN / 中文)
- Two buttons `data-lang="en"` and `data-lang="zh"` in a `role="group"`, 32px tall, 14px, visible at every width. English is the default. Order of choice: `?lang=` in the address, `localStorage.lang` (inside try/catch), then `CONTENT.defaultLang`. Switching sets `<html lang>` to `en` or `zh-CN` and `document.title`.
- `t()` takes `{ en, zh }` or a plain string and fills `{n}`-style slots. A script line the visitor has edited becomes a plain string and stays the same in both languages.
- Chinese drops negative tracking and uses line height 1.6 for the script and 1.3 for headings. Directions are written with full-width brackets: （停顿）. Their highlight is trimmed by `clip-path: inset(0 .36em round 3px)` so it sits evenly around the ink of the brackets. Chinese script text uses `word-break: keep-all` and `text-spacing-trim: space-all`, so lines break at punctuation and never inside a word or a direction. Script size `clamp(20px, 2.5vh, 30px)`, 22.5px at 900px height.
- All words, side by side:

```js
const CONTENT = {
  brand: "Hushmill",
  pageTitle: { en: "{brand} · Voice studio", zh: "{brand} · 配音工作室" },
  defaultLang: "en",
  header: {
    heading: { en: "Voice studio", zh: "配音工作室" },
    fresh: { en: "New script", zh: "新建脚本" },
    soundOn: { en: "Sound on", zh: "声音已开" },
    soundOff: { en: "Sound off", zh: "声音已关" },
    language: { en: "Language", zh: "语言" },
  },
  tabs: {
    label: { en: "Panels", zh: "面板" },
    script: { en: "Script", zh: "脚本" },
    settings: { en: "Settings", zh: "设置" },
    history: { en: "History", zh: "历史" },
  },
  script: {
    titleLabel: { en: "Script title", zh: "脚本标题" },
    title: { en: "Night ferry, scene two", zh: "夜渡 · 第二场" },
    untitled: { en: "Untitled script", zh: "未命名脚本" },
    line: { en: "Line {n}", zh: "第 {n} 句" },
    placeholder: { en: "Write what the voice should say", zh: "写下要念的话" },
    add: { en: "Add a line", zh: "加一句" },
    remove: { en: "Remove line {n}", zh: "删除第 {n} 句" },
    swap: { en: "Line {n} is read by {voice}. Switch speaker", zh: "第 {n} 句由{voice}念，点击换人" },
    tooLong: { en: "{n} of 280 characters. Split this line in two.", zh: "{n} 字，上限 280 字，请拆成两句。" },
    lines: [
      { en: "The last ferry leaves at ten past eleven. (beat) You did bring the lantern?", zh: "末班渡船十一点十分开。（停顿）灯笼你带了吧？" },
      { en: "I brought the lantern. (sigh) I forgot the matches.", zh: "灯笼我带了。（叹气）火柴忘在家里了。" },
      { en: "(whisper) Then keep your voice down. The harbour master sleeps above the rope store.", zh: "（低语）那就小点声。港务长就睡在缆绳仓库楼上。" },
      { en: "He has slept through forty winters of foghorns. (laugh) He will sleep through us.", zh: "他听着雾笛睡了四十个冬天。（轻笑）我们可吵不醒他。" },
    ],
  },
  cast: {
    label: { en: "Voices in this script", zh: "本脚本的声音" },
    speaker: { en: "Speaker {n}", zh: "角色 {n}" },
    change: { en: "Change voice", zh: "更换声音" },
    add: { en: "Add speaker", zh: "添加角色" },
    remove: { en: "Remove speaker 2", zh: "移除角色 2" },
    assigned: { en: "{voice} now reads lines {lines}.", zh: "第 {lines} 句改由{voice}念。" },
    undo: { en: "Undo", zh: "撤销" },
  },
  directions: {
    label: { en: "Insert a direction", zh: "插入提示" },
    beat: { en: "beat", zh: "停顿" },
    long: { en: "long pause", zh: "长停顿" },
    whisper: { en: "whisper", zh: "低语" },
    sigh: { en: "sigh", zh: "叹气" },
    laugh: { en: "laugh", zh: "轻笑" },
    slower: { en: "slower", zh: "放慢" },
  },
  settings: {
    presets: { en: "Reading style", zh: "朗读风格" },
    plain: { en: "Plain", zh: "平实" },
    bedtime: { en: "Bedtime", zh: "睡前" },
    newsroom: { en: "Newsroom", zh: "播报" },
    stage: { en: "Stage", zh: "舞台" },
    versions: { en: "Versions per run", zh: "每次生成几版" },
    pace: { en: "Pace", zh: "语速" },
    paceLow: { en: "Slow", zh: "慢" },
    paceHigh: { en: "Fast", zh: "快" },
    steady: { en: "Steadiness", zh: "稳定度" },
    steadyLow: { en: "Loose", zh: "多变" },
    steadyHigh: { en: "Even", zh: "平稳" },
    close: { en: "Microphone", zh: "麦克风" },
    closeLow: { en: "Far", zh: "远" },
    closeHigh: { en: "Close", zh: "近" },
    follow: { en: "Mark words during playback", zh: "播放时标出正在念的词" },
    note: { en: "Playback is a hum made in your browser, not speech. Connect a speech service to hear the words.", zh: "这里播放的是浏览器合成的哼声，不是真人语音。接入语音服务后才能听到念词。" },
  },
  history: {
    emptyTitle: { en: "No takes yet", zh: "还没有成品" },
    emptyText: { en: "Generate the script and each finished version lands here, ready to play and compare.", zh: "生成脚本后，每一版成品都会出现在这里，可以播放和对比。" },
    run: { en: "Run {n}", zh: "第 {n} 次" },
    lines: { en: "Lines: {n}", zh: "共 {n} 句" },
    restore: { en: "Restore script", zh: "恢复脚本" },
    show: { en: "Compare below", zh: "在下方对比" },
    showing: { en: "Shown below", zh: "下方正在显示" },
  },
  deck: {
    label: { en: "Player", zh: "播放器" },
    draft: { en: "Draft shape", zh: "预估波形" },
    about: { en: "About {time}", zh: "约 {time}" },
    version: { en: "Version {n}", zh: "版本 {n}" },
    voicing: { en: "Voicing line {n} of {all}", zh: "正在念第 {n} / {all} 句" },
    play: { en: "Play version {n} of run {run}", zh: "播放第 {run} 次的版本 {n}" },
    pause: { en: "Pause version {n} of run {run}", zh: "暂停第 {run} 次的版本 {n}" },
    seek: { en: "Position in version {n}", zh: "版本 {n} 的播放位置" },
    keep: { en: "Keep", zh: "选用" },
    kept: { en: "Kept", zh: "已选用" },
    keepLabel: { en: "Keep version {n} of run {run}", zh: "选用第 {run} 次的版本 {n}" },
    keptLabel: { en: "Kept version {n} of run {run}", zh: "已选用第 {run} 次的版本 {n}" },
    generateOne: { en: "Generate 1 version", zh: "生成 1 个版本" },
    generate: { en: "Generate {n} versions", zh: "生成 {n} 个版本" },
    again: { en: "Generate again", zh: "再生成一次" },
    stop: { en: "Stop", zh: "停止" },
    facts: { en: "{n} characters, about {time}", zh: "{n} 字，约 {time}" },
    working: { en: "Finished versions land in History.", zh: "完成的版本会进入历史。" },
    edited: { en: "The script has changed since this run.", zh: "脚本在这次生成后改过。" },
    nothing: { en: "Write a line first.", zh: "先写一句话。" },
    long: { en: "Line {n} is too long to generate.", zh: "第 {n} 句太长，无法生成。" },
    stopped: { en: "Stopped. Unfinished versions were dropped.", zh: "已停止，未完成的版本已丢弃。" },
  },
  picker: {
    title: { en: "Choose a voice", zh: "选择声音" },
    forSpeaker: { en: "For speaker {n}", zh: "用于角色 {n}" },
    close: { en: "Close voice list", zh: "关闭声音列表" },
    search: { en: "Search voices", zh: "搜索声音" },
    any: { en: "Any", zh: "不限" },
    pitch: { en: "Pitch", zh: "音高" },
    feel: { en: "Feel", zh: "质感" },
    use: { en: "Use", zh: "使用" },
    useLabel: { en: "Use {voice} for speaker {n}", zh: "角色 {n} 使用{voice}" },
    inUse: { en: "In use", zh: "使用中" },
    hear: { en: "Hear {voice}", zh: "试听{voice}" },
    hush: { en: "Stop {voice}", zh: "停止试听{voice}" },
    none: { en: "No voice matches", zh: "没有符合的声音" },
    noneText: { en: "Try another word or clear the filters.", zh: "换个词，或清除筛选条件。" },
    clear: { en: "Clear filters", zh: "清除筛选" },
    sample: { en: "The kettle is on. (beat) Come and sit down.", zh: "水烧上了。（停顿）过来坐吧。" },
  },
  pitch: { low: { en: "Low", zh: "低" }, middle: { en: "Middle", zh: "中" }, high: { en: "High", zh: "高" } },
  feel: { warm: { en: "Warm", zh: "温暖" }, dry: { en: "Dry", zh: "干爽" }, airy: { en: "Airy", zh: "轻柔" } },
  voices: {
    walnut: { name: { en: "Walnut", zh: "胡桃木" }, about: { en: "Slow and deep, for long chapters", zh: "低沉缓慢，适合长篇" } },
    slate: { name: { en: "Slate", zh: "板岩" }, about: { en: "Flat and level, good with bad news", zh: "平直冷静，适合坏消息" } },
    linen: { name: { en: "Linen", zh: "亚麻" }, about: { en: "Plain and patient, for guides", zh: "朴素耐心，适合讲解" } },
    moss: { name: { en: "Moss", zh: "苔藓" }, about: { en: "Soft edges, half a whisper", zh: "边缘柔软，近似耳语" } },
    copper: { name: { en: "Copper", zh: "红铜" }, about: { en: "Bright, carries across a room", zh: "明亮，隔着房间也听得清" } },
    rain: { name: { en: "Rain", zh: "雨" }, about: { en: "Light and even, for quiet scenes", zh: "轻而均匀，适合安静场景" } },
    salt: { name: { en: "Salt", zh: "海盐" }, about: { en: "Quick and crisp, never sweet", zh: "利落干脆，从不甜腻" } },
    wool: { name: { en: "Wool", zh: "羊毛" }, about: { en: "Round and sleepy, for bedtime", zh: "圆润困倦，适合睡前" } },
  },
};
```

## States and data
- **Line** `{ id, slot: 0 | 1, text }`. **Cast** `[voiceId, voiceId | null]`. **Take** `{ id: "2-1", run: 2, n: 1, seed, lines, cast, settings, kept, status }` where status is `{ kind: "voicing", startedAt, ms }` or `{ kind: "ready" }`. A take keeps a copy of the lines, cast and settings it was made from. All changes go through one reducer.
- **Voices** (pitch, feel, base Hz, throat factor): Walnut low warm 92 .86; Slate low dry 108 .92; Linen middle warm 150 1; Moss middle airy 164 1.04; Copper high warm 214 1.14; Rain middle airy 182 1.08; Salt high dry 228 1.2; Wool low warm 118 .94.
- **Plan**, computed from a take: split each line with `Intl.Segmenter` (word granularity) and find directions with `/[(（]\s*([^()（）]{1,24}?)\s*[)）]/g`. English words last `max(1, round(length / 3))` syllables of .15s, Chinese words .19s per character, divided by pace. Add .34s after a full stop, .17s after a comma, .03s otherwise, .3s after a line. beat = .55s, long pause = 1.3s, sigh and laugh = .9s, whisper multiplies loudness by .45 to the end of the line, slower multiplies length by 1.4. Steadiness lowers the seeded random spread of length and loudness, so versions differ.
- **Empty script:** one empty line with "Write what the voice should say"; the button is disabled and says "Write a line first."
- **Empty History:** a 120×48 drawn waveform in #a9b7af, "No takes yet" (20px) and one sentence.
- **Generating:** version 1 takes 2600ms and each further version 900ms more. Bars appear from left to right, the rest are 3px dots at 35 %; the row shows a percentage and "Voicing line 2 of 4". Stop drops the unfinished versions and says so.
- **Finished:** play, seek and Keep become available in the player and in History.
- **Error:** a line over 280 characters shows "312 of 280 characters. Split this line in two." in #a3271c, and the button is blocked with "Line 3 is too long to generate."
- **Many takes:** the History body scrolls; the header row and the player stay in place.
- **Main flow:** edit a line → Generate 2 versions → the panel switches to History and two rows fill → play version 2 → Add speaker → Use on Rain → lines 2 and 4 move to Rain with an Undo link → Generate again → keep version 1.
- Nothing is stored except the language; reloading returns to the first view.

## Interaction
- Enter splits a line at the cursor (the new line goes to the other speaker), Backspace at the start joins it to the line above. A direction goes in at the last cursor position through `document.execCommand("insertText")`, so the browser's undo still works.
- Clicking a name tag gives that line to the other speaker. Adding speaker 2 gives every even line to it.
- Ctrl+Enter or ⌘+Enter generates. Each waveform is a `role="slider"`: click to seek, left and right arrows move 1 second. Escape or a click on the backdrop closes the picker and focus returns to the button that opened it.
- Focus is a 2px ink outline at 2px distance, white inside the player. A focused line gets a 2px ink frame 6px outside its text.
- Sound uses Web Audio: per syllable one sawtooth at the voice's base Hz (noise for whisper and sigh) through two band-pass filters (320 to 740 Hz and 900 to 2200 Hz, times the throat factor), a lowpass at 900 + 38 × microphone Hz, and a gain envelope. It is a hum; no recorded or cloned voice is used.

## Load
- No entrance animation: at 0ms the full first view is in place, with Settings open and the draft waveform drawn. Switching language replays nothing.

## Responsive
- 1440: the reference layout.
- 1366 and 1280: same grid, panel 342px and 328px. Script size follows height: 21.5px at 768px tall and 22.4px at 800px tall. The script and panel scroll inside when needed. 56px side padding.
- 1024: same grid, panel 328px, script padding 32px, header buttons become icons, the label before the direction buttons hides, picker shows 3 columns.
- 768: single column with 24px on both sides. Tabs "Script / Settings / History" sit under a 60px header and switch the middle area; the player stays at the bottom at full width with the button under the versions (48px tall).
- 390×844: 16px on both sides. Title 31px, script 20px, name tags move above their line, line numbers and waveform marks hide, Keep shows only its icon. The picker fills the screen with one row per voice: 104px photo left, text right. The script and panel fade out over the last 22px above the player.

## Reduced motion / fallback
- With `prefers-reduced-motion`, the dialog, switch and colour changes take 0ms and bars keep a swell factor of 1; the playhead and generation progress still move because they carry information.
- Without an audio device the playhead runs silently.

## Design constraints
- Use only the colours listed in the stylesheet. Marigold and periwinkle always mean speaker 1 and speaker 2; the only other use of marigold is the main and play buttons, the kept state, the take count and hover.
- No drop shadows and no gradients on surfaces. Depth comes from three flat planes.
- Voices are shown by material photos only. No faces, no initials, no real people's names.
- Only font weights 400, 500 and 600.
- Do not add a sidebar, a price, a credit counter, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440: the title and four script lines sit on the light plane, the settings panel is 360px wide, and the green player spans the full width with one marigold waveform. Nothing scrolls the page.
- The highlight behind each direction lines up with its brackets in both languages.
- Pressing Generate fills two waveforms from the left, and both takes appear in History.
- Adding Rain as speaker 2 turns the script into a dialogue: name tags alternate and the new waveform has two colours.
- While a take plays, the bars near the playhead swell and the spoken word is marked in the script.
- 390: header, tabs, the start of the script and the player with its button are all visible at once, with 16px on both sides.
- Content: no real brands, logos or domains.
