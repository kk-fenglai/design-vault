# Prompt: Lilthouse "Script to Voice" text-to-speech desk

Build a one-screen **text-to-speech work window for a fictional voice tool, Lilthouse**. First view: a white app window with 14px corners on a dotted pale grey canvas; a left sidebar with 18 links; a script with purple tags in outlined boxes in the centre; two finished versions with black play buttons and bar waveforms under it; voice and model settings on the right; a player along the bottom. The visitor edits the script, inserts or auto-adds tags, picks a voice, adds a second speaker, generates two simulated versions, plays them with moving bars and restores earlier runs from History. Use React 18+ with TypeScript and lucide-react for icons; plain CSS in one stylesheet, no animation library. No images: voice marks are drawn on a canvas. Fonts: Inter (400, 500, 600, 700) with Noto Sans SC (400, 500, 700) for Chinese, both from Google Fonts. With an EN / 中文 switch (English by default).

## Scene and scale
- Reference viewport 1440×900. Sizes below are px at that size. The stylesheet writes them in rem and sets `html { font-size: clamp(16px, min(100vw / 90, 100vh / 56.25), 30px) }`, so 16px = 1rem and the window grows on larger screens but never shrinks.
- Canvas: `linear-gradient(#f0f2f4, #e4e6e9)` with 1px #d9dce0 dots every 21px. The window keeps 18px above and below and 32px on both sides: 1376×864.
- Window grid: columns 244px, the rest, and 34.7 % of the window (477px); rows 87px, the rest, 76px. The sidebar takes all three rows; the top bar and the player span the two right columns.
- The page never scrolls. The script, the sidebar links and the panel body scroll inside themselves.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`

Text sizes: 15px script, 14px page title, 13.5px sidebar and main buttons, 13px controls, 12px secondary. Weight 500 for controls, 400 for reading text, 700 only for the wordmark, model mark and the "10" in the skip buttons.

This is the complete stylesheet. Use it as written:

```css
@import "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap";
:root {
  --ink: #171717; --text: #1c1c1c; --grey: #6b6b6b; --hair: #eeeeee; --edge: #e6e6e6; --wash: #fafafa; --pill: #efefef; --tag: #a244b6; --alarm: #b3261e;
  --font: "Inter", "Noto Sans SC", system-ui, sans-serif;
  font-size: clamp(16px, min(100vw / 90, 100vh / 56.25), 30px);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { overflow-x: clip; background: #e9ebee; }
body { color: var(--ink); font: 400 .8125rem/1.4 var(--font); -webkit-font-smoothing: antialiased; }
button, input, textarea { font: inherit; color: inherit; background: none; border: 0; border-radius: .5rem; }
button { cursor: pointer; white-space: nowrap; }
button:disabled { cursor: not-allowed; }
svg, img, canvas { display: block; flex: none; }
ul, ol { list-style: none; }
fieldset { min-width: 0; border: 0; }
h1, h2, h3, b { font-size: inherit; font-weight: 500; }
small { font-size: .75rem; }
i { font-style: normal; }
em { font-style: normal; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.icon { display: grid; place-items: center; width: 1.75rem; height: 1.75rem; flex: none; color: #4d4d4d; transition: background-color .15s; }
.icon:hover:not(:disabled) { background: var(--pill); color: var(--ink); }
.icon[aria-pressed="true"] svg { fill: currentColor; color: var(--ink); }
.icon:disabled, .skip:disabled { opacity: .4; }
.outline { display: inline-flex; align-items: center; justify-content: center; gap: .4375rem; height: 1.9375rem; padding: 0 .6875rem; border: 1px solid var(--edge); border-radius: .5625rem; background: #fff; font-weight: 500; transition: background-color .15s; }
.outline:hover { background: #f5f5f5; }
.orb { border-radius: 50%; }
.line { display: flex; align-items: center; }
.dotted { text-decoration: underline dashed #8f8f8f 1px; text-underline-offset: 2px; }
.play { display: grid; place-items: center; flex: none; border-radius: 50%; background: #0f0f0f; color: #fff; transition: background-color .15s, transform .15s; }
.play:hover:not(:disabled) { background: #3a3a3a; }
.play:active:not(:disabled) { transform: scale(.95); }
.play:disabled { background: #c9c9c9; }

.desk { height: 100vh; height: 100svh; min-height: 35rem; padding: 1.125rem 2rem; background: radial-gradient(circle, #d9dce0 1px, transparent 1.5px) 0 0 / 1.3125rem 1.3125rem, linear-gradient(#f0f2f4, #e4e6e9); }
.window { position: relative; isolation: isolate; display: grid; grid-template: 5.4375rem minmax(0, 1fr) auto / 15.25rem minmax(0, 1fr) minmax(20.625rem, 34.7%); height: 100%; border-radius: .875rem; background: #fff; box-shadow: 0 0 0 1px rgba(20,24,30,.05), 0 .375rem 1.375rem rgba(20,24,30,.08); overflow: hidden; }

.side { grid-area: 1 / 1 / 4 / 2; display: flex; flex-direction: column; min-height: 0; padding: .875rem .75rem .5rem; border-right: 1px solid var(--hair); background: var(--wash); color: var(--grey); font-size: .8438rem; }
.brand { display: flex; align-items: center; gap: .375rem; height: 1.375rem; margin-bottom: .6875rem; padding-left: .5rem; color: #0f0f0f; font: 700 1.0938rem/1.375rem var(--font); letter-spacing: -.035em; }
.brand svg { width: 1.0625rem; height: .8125rem; }
.side nav { flex: 0 1 auto; min-height: 0; overflow-y: auto; scrollbar-width: none; }
.side li { display: grid; align-items: center; height: clamp(1.8125rem, 6vh - 1.2rem, 2.15rem); }
.side li button, .product > button { display: flex; align-items: center; gap: .4375rem; width: 100%; height: 1.9375rem; max-height: 100%; padding-left: .4375rem; border-radius: .5625rem; font-weight: 500; text-align: left; transition: background-color .15s, color .15s; }
.side li button:hover, .product > button:hover { background: #f3f3f3; color: var(--ink); }
.side li button:focus-visible { outline-offset: -2px; }
.side li button[aria-current] { background: var(--pill); color: var(--ink); }
.side h2 { height: 2.5625rem; padding: 1.125rem 0 0 .3125rem; font-weight: 400; line-height: 1.3; }
.invite { display: block; flex: none; width: 13.75rem; margin-top: .5rem; padding: .625rem .625rem 0; border: 1px solid var(--hair); border-bottom: 0; border-radius: .875rem .875rem 0 0; background: linear-gradient(#fff 60%, var(--wash)); text-align: left; white-space: normal; }
.invite i { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: #f1f1f1; color: #7a7a7a; }
.invite b { display: block; margin-top: .4375rem; color: var(--ink); }
.invite small { display: block; height: 2rem; overflow: hidden; font-size: .75rem; line-height: 1rem; -webkit-mask-image: linear-gradient(rgba(0,0,0,.9), rgba(0,0,0,.08)); mask-image: linear-gradient(rgba(0,0,0,.9), rgba(0,0,0,.08)); }
.product { display: flex; align-items: center; flex: none; height: 2.125rem; margin-top: 2px; }
.product > button { width: auto; flex: 1; min-width: 0; }
.product > button i { width: .875rem; height: .875rem; flex: none; border-radius: .25rem; background: radial-gradient(circle at 25% 85%, #e2503a, transparent 55%), linear-gradient(135deg, #f0893b, #f6a94c); }
.lang { display: flex; flex: none; gap: 1px; }
.lang button { height: 1.625rem; padding: 0 .375rem; border-radius: .4375rem; color: var(--grey); font-size: .75rem; font-weight: 500; }
.lang button:hover { color: var(--ink); }
.lang button[aria-pressed="true"] { background: #ececec; color: var(--ink); }

.top { grid-area: 1 / 2 / 2 / 4; display: grid; grid-template-columns: minmax(0, 1fr) 15.25rem minmax(0, 1fr); align-items: center; padding: 2.9375rem .75rem 0 .6875rem; align-content: start; border-bottom: 1px solid var(--hair); }
.top > .fold { grid-area: 1 / 1; }
.top .burger { display: none; }
.top h1 { grid-area: 1 / 1; margin-left: 2.625rem; font-size: .875rem; white-space: nowrap; }
.search { grid-area: 1 / 2; position: relative; display: flex; align-items: center; gap: .25rem; height: 1.9375rem; padding: 0 .4375rem 0 .5625rem; border: 1px solid var(--edge); border-radius: .625rem; }
.search:focus-within { border-color: #8a8a8a; }
.search > svg { color: #767676; }
.search input { flex: 1; min-width: 0; height: 100%; padding-left: .1875rem; outline: none; }
input::placeholder, textarea::placeholder { color: #707070; opacity: 1; }
kbd { display: grid; place-items: center; width: 1.1875rem; height: 1.0625rem; border: 1px solid #d8d8d8; border-radius: .3125rem; background: #fcfcfc; color: #4d4d4d; font: 500 .625rem/1 var(--font); }
.defs { position: absolute; width: 0; height: 0; }
.tools { grid-area: 1 / 3; display: flex; justify-content: flex-end; gap: .4375rem; }
.top .lang { display: none; }
.ask svg { color: transparent; }
.square { width: 1.9375rem; padding: 0; }

.pop { position: relative; }
.bell > button, .account > button { display: grid; place-items: center; width: 1.9375rem; height: 1.9375rem; border: 1px solid var(--edge); border-radius: .5625rem; transition: background-color .15s; }
.bell > button:hover { background: #f5f5f5; }
.bell > button span { position: relative; }
.bell > button i { position: absolute; top: -1px; right: -1px; width: .375rem; height: .375rem; border-radius: 50%; background: #1d7bff; box-shadow: 0 0 0 1px #fff; }
.account { margin-left: 2px; }
.account > button { position: relative; border-radius: 50%; border: 2px solid #cfcfcf; background: #e9e9e9; background-clip: content-box; padding: 2px; color: #4d4d4d; }
.account > button::after { content: ""; position: absolute; top: -.1563rem; left: calc(50% + .1875rem); width: .25rem; height: .25rem; border-radius: 50%; background: #2b2b2b; }
.sheet { position: absolute; z-index: 9; top: calc(100% + .375rem); right: 0; min-width: 13.75rem; padding: .3125rem; border: 1px solid var(--edge); border-radius: .75rem; background: #fff; box-shadow: 0 .625rem 1.875rem rgba(0,0,0,.12); animation: sheet .16s ease-out; }
.up > .sheet { top: auto; bottom: calc(100% + .375rem); }
@keyframes sheet { from { opacity: 0; transform: translateY(.25rem); } }
.sheet p { max-width: 17.5rem; padding: .5rem .5625rem; text-wrap: pretty; }
.search .sheet { left: 0; right: auto; width: 20rem; }
.option { display: flex; align-items: center; gap: .5625rem; width: 100%; min-height: 2rem; padding: .3125rem .5625rem; font-weight: 500; text-align: left; }
.option:hover { background: #f3f3f3; }
.option > span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.option small { color: var(--grey); font-weight: 400; }
.option span small { display: block; }
.tagword { color: var(--tag); }
.phone-tabs { display: none; }

.editor { grid-area: 2 / 2; display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 2.8125rem 2.875rem 2.75rem; }
.script { position: relative; display: flex; flex: 0 1 auto; flex-direction: column; min-height: 3.75rem; }
.scroll { flex: 0 1 auto; min-height: 0; margin: -.25rem -.5rem; padding: .25rem .5rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #c4c4c4 transparent; }
.more .scroll { -webkit-mask-image: linear-gradient(to top, transparent, #000 2.5rem); mask-image: linear-gradient(to top, transparent, #000 2.5rem); }
.down { position: absolute; left: 50%; bottom: 0; display: flex; align-items: center; gap: .25rem; height: 1.625rem; padding: 0 .5625rem 0 .6875rem; border: 1px solid var(--edge); border-radius: .8125rem; background: #fff; box-shadow: 0 .1875rem .625rem rgba(0,0,0,.1); font-size: .75rem; font-weight: 500; transform: translateX(-50%); }
.block + .block { margin-top: 1.125rem; }
.who { display: flex; align-items: center; gap: .25rem; }
.chip { display: flex; align-items: center; gap: .375rem; min-width: 0; height: 1.9375rem; margin-right: auto; padding: 0 .5625rem; border: 1px solid var(--edge); border-radius: .625rem; font-weight: 500; transition: background-color .15s; }
.chip:hover { background: #f7f7f7; }
.chip span { overflow: hidden; text-overflow: ellipsis; }
.field { position: relative; margin-top: .75rem; font-size: .9375rem; line-height: 1.425rem; color: var(--text); }
.paint, .field textarea { display: block; width: 100%; font: 400 .9375rem/1.425rem var(--font); letter-spacing: 0; white-space: pre-wrap; overflow-wrap: break-word; }
.field textarea { position: absolute; inset: 0; height: 100%; resize: none; overflow: hidden; outline: none; border-radius: 0; -webkit-text-fill-color: transparent; caret-color: var(--ink); }
.field textarea::placeholder { -webkit-text-fill-color: #707070; }
.field textarea::selection { background: rgba(166,61,187,.2); }
.field mark { background: none; color: inherit; }
.field .tag { padding: 2px 0; border-radius: .4375rem; box-shadow: inset 0 0 0 1px #e7e2e9; color: var(--tag); -webkit-text-stroke: .2px currentColor; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.field .now { background: #f8effa; }
.field .word { border-radius: .1875rem; background: #e9e9e9; box-shadow: 0 0 0 1.5px #e9e9e9; }

.divider { display: flex; align-items: center; gap: .5625rem; flex: none; margin-top: .6875rem; }
.divider::before, .divider::after { content: ""; flex: 1; height: 1px; background: var(--hair); }
.divider button { display: flex; align-items: center; gap: .4375rem; height: 2rem; padding: 0 .625rem; font-weight: 500; transition: background-color .15s; }
.divider button:hover { background: #f3f3f3; }
.bottom { flex: none; margin-top: auto; padding-top: 1rem; }

.versions { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.version { position: relative; display: flex; align-items: center; height: 3.9375rem; padding: 0 .9375rem; border: 1px solid var(--edge); border-radius: .875rem; }
.version legend { position: absolute; top: -.5625rem; left: .625rem; padding: 0 .3125rem; background: #fff; color: var(--grey); font-size: .75rem; line-height: 1.0625rem; }
.version .play { width: 1.9375rem; height: 1.9375rem; }
.bars { position: relative; flex: 1 1 6.0625rem; min-width: 2.5rem; max-width: 6.0625rem; height: 2rem; margin-left: .75rem; }
.wave { position: absolute; inset: 0; width: 100%; height: 100%; }
.version .acts { display: flex; align-items: center; margin-left: auto; }
.save { position: relative; margin-left: .3125rem; color: var(--ink); }
.save::before { content: ""; position: absolute; left: -.1875rem; top: .375rem; bottom: .375rem; width: 1px; background: var(--edge); }
.voicing { margin-left: auto; color: var(--grey); font-size: .75rem; font-variant-numeric: tabular-nums; white-space: nowrap; }
.versions.none { display: block; height: 3.9375rem; padding: .6875rem 1rem; border: 1px dashed #cfcfcf; border-radius: .875rem; }
.none p { color: var(--grey); font-size: .75rem; }
.notice { display: flex; align-items: center; gap: .4375rem; min-height: 2.3125rem; margin-top: .8125rem; padding: .3125rem .3125rem .3125rem .5625rem; border-radius: .6875rem; background: #ececec; font-size: .75rem; font-weight: 500; }
.notice p { flex: 1; line-height: 1rem; text-wrap: pretty; }
.notice .icon { width: 1.625rem; height: 1.625rem; }
.notice .icon:hover { background: #dedede; }
.alarm { background: #fbeae8; color: var(--alarm); }
.foot { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-top: 1.0625rem; }
.counts { display: flex; align-items: center; gap: .75rem; color: var(--grey); font-size: .75rem; white-space: nowrap; }
.counts svg { width: 1rem; height: 1rem; margin-right: -.25rem; transform: rotate(-90deg); }
.counts circle { fill: none; stroke: #dcdcdc; stroke-width: 1.6; }
.counts circle + circle { stroke: #4d4d4d; }
.over { color: var(--alarm); }
.split { display: flex; align-items: center; flex: none; height: 2.125rem; margin-left: auto; border: 1px solid var(--edge); border-radius: .6875rem; font-size: .8438rem; }
.split > button, .split .pop > button { display: flex; align-items: center; gap: .4375rem; height: 2rem; padding: 0 .625rem; font-weight: 500; }
.split > button { padding-right: .625rem; }
.split > button svg { color: var(--tag); }
.split .pop > button { padding: 0 .5625rem; }
.split .pop::before { content: ""; position: absolute; left: 0; top: .5rem; bottom: .5rem; width: 1px; background: var(--edge); }
.split button:hover:not(:disabled) { background: #f5f5f5; }
.split button:disabled { color: #8a8a8a; }
.split .sheet { font-size: .8125rem; min-width: 10.625rem; }
.main { display: flex; align-items: center; justify-content: center; gap: .5rem; flex: none; height: 2.125rem; min-width: 9.1875rem; padding: 0 .6875rem; border-radius: .6875rem; background: #444; color: #fff; font-size: .8438rem; font-weight: 500; transition: background-color .15s; }
.main:hover:not(:disabled) { background: #171717; }
.main:disabled { background: #e3e3e3; color: #6b6b6b; }

.panel { grid-area: 2 / 3; display: flex; flex-direction: column; min-width: 0; min-height: 0; border-left: 1px solid var(--hair); }
.tabs { display: flex; gap: .875rem; flex: none; margin: 0 1.1875rem; border-bottom: 1px solid var(--hair); }
.tabs button { height: 3.125rem; padding-top: .625rem; margin-bottom: -1px; border-bottom: 2px solid transparent; border-radius: 0; color: var(--grey); font-weight: 500; }
.tabs button:hover { color: var(--ink); }
.tabs button[aria-pressed="true"] { border-color: #3a3a3a; color: var(--ink); }
.tabs button:focus-visible { outline-offset: -.1875rem; }
.body { flex: 1; min-height: 0; padding: 1.25rem 1.1875rem .1875rem; overflow-y: auto; scrollbar-width: thin; scrollbar-color: #d0d0d0 transparent; }
.body h2, .slider label { font-size: .8125rem; font-weight: 500; line-height: 1.5rem; }
.voice-head h2, .model-head h2 { flex: 1; }
.suggest { display: flex; align-items: center; gap: .3125rem; height: 1.5rem; font-size: .75rem; font-weight: 500; }
.suggest svg { color: #2f86d6; }
.suggest span, .tips > button span { border-bottom: 1px solid #555; line-height: .875rem; }
.suggest:hover span, .tips > button:hover span { border-color: transparent; }
.voicebox { margin-top: .375rem; padding: .3125rem; border: 1px solid var(--hair); border-radius: .75rem; background: #f9f9f9; }
.chosen { display: flex; align-items: center; gap: .5rem; width: 100%; height: 2.375rem; padding: 0 .8125rem 0 .6875rem; border: 1px solid var(--edge); border-radius: .5625rem; background: #fff; font-weight: 500; text-align: left; }
.chosen + .chosen { margin-top: .3125rem; }
.chosen:hover, .model > button:hover { background: #fcfcfc; }
.chosen span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.chosen small { color: var(--grey); font-weight: 400; }
.chosen svg, .choice > button svg, .model > button svg, .slider .icon { color: #808080; }
.matched { height: 2.875rem; padding: .375rem .375rem 0 .4375rem; color: var(--grey); }
.matched p { display: flex; align-items: center; gap: .5rem; flex: 1; }
.matched .icon { width: 1.625rem; height: 1.625rem; }
.voicebox li button { display: flex; align-items: center; gap: .6875rem; width: 100%; height: 2.8563rem; padding: 0 .5rem 0 .4375rem; font-weight: 500; text-align: left; }
.voicebox li button:hover { background: #f0f0f0; }
.voicebox li span { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.voicebox li small { display: flex; align-items: center; gap: .3125rem; font-size: .8125rem; font-weight: 400; }
.model-head { margin-top: 1.25rem; }
.tips > button { display: flex; align-items: center; gap: .1875rem; height: 1.5rem; font-weight: 500; }
.tips .sheet { font-weight: 400; }
.model { margin: .3125rem -2px 0; }
.model > button { display: flex; align-items: center; gap: .5rem; width: 100%; height: 2.6875rem; padding: 0 .9375rem 0 .75rem; border: .1875rem solid transparent; border-radius: .75rem; background: linear-gradient(#fff, #fff) padding-box, linear-gradient(90deg, #ececec 44%, rgba(236,236,236,0) 74%) border-box, radial-gradient(6.875rem 1.75rem at 94% 0, #e8a072, transparent) border-box, radial-gradient(8.125rem 1.625rem at 94% 100%, #713224, transparent) border-box, linear-gradient(#c4583f, #b9523b) border-box; font-weight: 500; text-align: left; }
.model > button b { padding: 0 .375rem; border: 1.5px solid currentColor; border-radius: .5625rem; font-size: .625rem; font-weight: 700; line-height: .8125rem; }
.model > button span { flex: 1; }
.model .sheet { left: 0; }
.slider { padding-top: 1.375rem; }
.model + .slider { padding-top: 1.25rem; }
.slider .icon { margin-left: auto; margin-right: -.25rem; width: 1.625rem; height: 1.5rem; }
.slider .icon svg, .choice svg { transition: transform .15s; }
.slider .icon[aria-expanded="true"] svg { transform: rotate(180deg); }
.ends { display: flex; justify-content: space-between; margin-bottom: 1px; color: var(--grey); font-size: .75rem; line-height: 1.1875rem; }
input[type="range"] { appearance: none; display: block; width: 100%; height: .875rem; border-radius: .4375rem; cursor: pointer; background: linear-gradient(90deg, #2b2b2b var(--v), #e4e4e4 0) center / 100% .2188rem no-repeat; }
input[type="range"]::-webkit-slider-thumb { appearance: none; width: .75rem; height: .75rem; border-radius: 50%; background: #2b2b2b; }
input[type="range"]::-moz-range-thumb { width: .75rem; height: .75rem; border: 0; border-radius: 50%; background: #2b2b2b; }
.hint { padding-top: .375rem; color: var(--grey); font-size: .75rem; text-wrap: pretty; }
.choice { margin-top: .625rem; }
.slider + .choice { margin-top: 1rem; }
.choice > button { display: flex; align-items: center; gap: .5625rem; width: 100%; height: 2.4375rem; font-weight: 500; text-align: left; }
.choice > button > span { flex: 1; }
.choice em { padding: 0 .6875rem; border-radius: .8125rem; background: #f2f2f2; line-height: 1.5625rem; }
.choice .sheet { bottom: calc(100% - 2px); }

.picker .head { gap: .25rem; margin-left: -.375rem; }
.find { display: flex; align-items: center; gap: .4375rem; height: 2.25rem; margin-top: .75rem; padding: 0 .6875rem; border: 1px solid var(--edge); border-radius: .6875rem; color: #707070; }
.find:focus-within { border-color: #8a8a8a; }
.find input { flex: 1; min-width: 0; height: 100%; outline: none; color: var(--ink); }
.pitches { display: flex; gap: .375rem; margin: .625rem 0 .5rem; }
.pitches button { height: 1.75rem; padding: 0 .75rem; border-radius: .875rem; background: #f2f2f2; font-weight: 500; }
.pitches button:hover { background: #e8e8e8; }
.pitches button[aria-pressed="true"] { background: #2b2b2b; color: #fff; }
.voices li { display: flex; align-items: center; gap: .6875rem; height: 3.375rem; border-bottom: 1px solid #f1f1f1; }
.voices p { flex: 1; min-width: 0; }
.voices b, .voices small { display: block; overflow: hidden; line-height: 1.0625rem; text-overflow: ellipsis; white-space: nowrap; }
.voices small { color: var(--grey); }
.voices .taken { color: var(--tag); }
.hear { position: relative; border-radius: 50%; color: #fff; }
.hear svg { position: absolute; inset: 0; margin: auto; filter: drop-shadow(0 0 2px rgba(0,0,0,.7)); }
.voices .outline { height: 1.8125rem; }
.mine { display: flex; align-items: center; gap: .3125rem; color: var(--grey); font-size: .75rem; }
.empty { display: grid; justify-items: start; gap: .375rem; padding: 1.625rem 0; }
.empty p { color: var(--grey); text-wrap: pretty; }
.run + .run { margin-top: 1.125rem; padding-top: 1rem; border-top: 1px solid var(--hair); }
.run h2 { flex: 1; }
.cast { display: flex; align-items: center; gap: .375rem; color: var(--grey); font-size: .75rem; }
.run > p { margin: 2px 0 1rem; overflow: hidden; color: var(--grey); text-overflow: ellipsis; white-space: nowrap; }
.run .version { height: 3.375rem; }
.run .version + .version { margin-top: .875rem; }
.run .bars { max-width: none; margin-right: .625rem; }
.after { gap: .5rem; min-height: 1.8125rem; margin-top: .625rem; color: var(--grey); font-size: .75rem; }
.after .outline { height: 1.8125rem; color: var(--ink); }

.player { grid-area: 3 / 2 / 4 / 4; position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 28.0625rem minmax(0, 1fr); grid-template-rows: 3.375rem 1.25rem; height: 4.75rem; border-top: 1px solid var(--hair); }
.clip { grid-area: 1 / 1; padding: 1.3125rem 0 0 1rem; }
.clip b, .clip small { display: block; line-height: 1.25rem; }
.clip b { max-width: 17rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clip small { margin-top: 1px; color: var(--grey); }
.moves { grid-area: 1 / 2; display: flex; align-items: center; justify-content: center; gap: .625rem; padding-top: .4375rem; }
.moves .play { width: 2.375rem; height: 2.375rem; }
.skip { position: relative; width: 1.875rem; height: 2rem; }
.skip:hover:not(:disabled) { background: var(--pill); }
.skip svg { margin: -.5rem auto 0; }
.skip i { position: absolute; left: 0; right: 0; bottom: .4375rem; font-size: .5625rem; font-weight: 700; line-height: .5625rem; text-align: center; }
.timeline { grid-area: 2 / 2; position: relative; display: flex; align-items: center; }
.timeline span { position: absolute; right: calc(100% + .875rem); color: var(--grey); font-size: .75rem; font-variant-numeric: tabular-nums; }
.timeline span:last-child { right: auto; left: calc(100% + .875rem); }
.timeline input { background: linear-gradient(90deg, #2b2b2b var(--v), #cfcfcf 0) center / 100% .25rem no-repeat; }
.timeline input::-webkit-slider-thumb { opacity: 0; }
.timeline input:hover::-webkit-slider-thumb, .timeline input:focus-visible::-webkit-slider-thumb { opacity: 1; }
.player > .acts .icon { color: var(--ink); }
.player > .acts { grid-area: 1 / 3 / 3 / 4; display: flex; align-items: center; justify-content: flex-end; gap: .875rem; padding-right: 1.1875rem; }
.player > .acts .icon:last-child svg { transition: transform .2s; }
.small .player { grid-template-rows: 3.375rem 0; height: 3.375rem; }
.small .timeline { visibility: hidden; }
.small .clip { padding-top: .4375rem; }
.small .moves { padding-top: 0; }
.small .player > .acts .icon:last-child svg { transform: rotate(180deg); }

.drawer { display: none; }
html[lang="zh-CN"] .paint, html[lang="zh-CN"] .field textarea { word-break: keep-all; text-spacing-trim: space-all; }
html[lang="zh-CN"] .brand { letter-spacing: -.035em; }

@media (min-width: 1181px) {
  .rail { grid-template-columns: 3.875rem minmax(0, 1fr) minmax(20.625rem, 34.7%); }
}
@media (min-width: 1000px) {
  .rail .side li button, .rail .product > button { width: 2.3125rem; }
  .rail .side li button span, .rail .product span, .rail .brand span, .rail .invite, .rail .side .lang { display: none; }
  .rail .side h2 { overflow: hidden; color: transparent; }
  .rail .top .lang { display: flex; align-items: center; }
}
@media (max-height: 850px) and (min-width: 1000px) {
  .editor { padding-block: 2.125rem 1.625rem; }
  .body { padding-top: .75rem; }
  .top { padding-top: 1.8125rem; }
  .window { grid-template-rows: 4.375rem minmax(0, 1fr) auto; }
  .model-head { margin-top: .75rem; }
  .slider, .model + .slider { padding-top: .75rem; }
  .slider + .choice { margin-top: .5rem; }
  .choice { margin-top: 0; }
}
@media (max-height: 790px) and (min-width: 1000px) { .invite { display: none; } .product { margin-top: auto; } }
@media (max-width: 1360px) {
  .desk { padding-inline: 1.5rem; }
  .editor { padding-inline: 1.75rem; }
  .counts { gap: .625rem; }
}
@media (max-width: 1400px) and (min-width: 1000px) {
  .top { grid-template-columns: minmax(0, 1fr) 13.875rem minmax(0, 1fr); }
  .counts { display: grid; grid-template-columns: 1rem auto; gap: 0 .5625rem; line-height: 1.0625rem; }
  .counts svg { grid-row: 1 / 3; margin: 0; align-self: center; }
}
@media (max-width: 1180px) {
  .desk { padding-inline: 1rem; }
  .window { grid-template-columns: 3.875rem minmax(0, 1fr) 23.5rem; }
  .voicebox li small svg { display: none; }
  .side li button, .product > button { width: 2.3125rem; flex: none; }
  .side:not(.drawer) li button span, .side:not(.drawer) .product span, .side:not(.drawer) .brand span, .side:not(.drawer) .invite, .side:not(.drawer) .lang { display: none; }
  .side:not(.drawer) h2 { overflow: hidden; color: transparent; }
  .product { margin-top: auto; }
  .top .lang { display: flex; align-items: center; }
  .top .fold { display: none; }
  .top h1 { margin-left: .875rem; }
  .top { grid-template-columns: auto minmax(8.75rem, 13.75rem) 1fr; column-gap: 1.25rem; }
  .player { grid-template-columns: minmax(0, 1fr) 23.75rem minmax(0, 1fr); }
}
@media (max-width: 999px) {
  .desk { padding: .875rem 1.25rem; }
  .window, .window.rail { grid-template: 3.5rem auto minmax(0, 1fr) auto / minmax(0, 1fr); }
  .side:not(.drawer), .top .text, .top .square, .top .fold { display: none; }
  .top { grid-area: 1 / 1; display: flex; gap: .5rem; padding: 0 .75rem 0 .5rem; border: 0; }
  .top .burger { display: grid; width: 2.5rem; height: 2.5rem; }
  .top h1 { flex: 1; margin: 0; font-size: .9375rem; }
  .search { flex: 0 1 15rem; }
  .top .lang button { height: 2.125rem; padding: 0 .5625rem; font-size: .8125rem; }
  .bell > button, .account > button { width: 2.125rem; height: 2.125rem; }
  .phone-tabs { grid-area: 2 / 1; display: flex; gap: 1.25rem; padding: 0 1.25rem; border-bottom: 1px solid var(--hair); }
  .phone-tabs button { height: 2.625rem; margin-bottom: -1px; border-bottom: 2px solid transparent; border-radius: 0; color: var(--grey); font-size: .875rem; font-weight: 500; }
  .phone-tabs button[aria-pressed="true"] { border-color: #3a3a3a; color: var(--ink); }
  .editor, .panel { grid-area: 3 / 1; }
  .editor { padding: 1.5rem 2rem; }
  .panel { border: 0; }
  .voicebox li small svg { display: block; }
  .panel .tabs, .on-script .panel, .on-panel .editor { display: none; }
  .body { padding: 1.25rem 2rem; }
  .player { grid-area: 4 / 1; }
  .drawer[open] { display: flex; }
  .drawer { position: fixed; inset: 0 auto 0 0; width: 17.5rem; height: 100%; max-width: none; max-height: none; padding: 1rem .875rem; border: 0; border-radius: 0 1.125rem 1.125rem 0; animation: drawer .22s cubic-bezier(.2,.8,.2,1); }
  .drawer::backdrop { background: rgba(20,22,26,.4); }
  .drawer .shut { position: absolute; top: .5625rem; right: .625rem; width: 2.25rem; height: 2.25rem; }
  .drawer .product > button { flex: 1; width: auto; }
  .drawer li button { width: 100%; }
  .drawer .invite { width: 100%; margin-top: auto; }
  .drawer .invite small { height: auto; padding-bottom: .5rem; -webkit-mask-image: none; mask-image: none; }
  .drawer .product { margin-top: 2px; }
  @keyframes drawer { from { transform: translateX(-100%); } }
}
@media (max-width: 640px) {
  .desk { padding: 0; min-height: 37.5rem; background: #fff; }
  .window { border-radius: 0; box-shadow: none; }
  .search, .bell { display: none; }
  .top { padding-right: 1rem; }
  .phone-tabs { padding: 0 1rem; }
  .editor { padding: 1rem 1rem .75rem; }
  .body { padding: .875rem 1rem; }
  .chip { height: 2.125rem; }
  .who .icon { width: 2.125rem; height: 2.125rem; }
  .paint, .field textarea { font-size: 1rem; line-height: 1.5625rem; }
  .divider { margin-top: .375rem; }
  .divider button { height: 2.5rem; }
  .versions { grid-template-columns: 1fr; gap: .875rem; }
  .version { height: 3.5rem; padding: 0 .5rem 0 .75rem; }
  .version .play { width: 2.25rem; height: 2.25rem; }
  .bars { max-width: none; margin-right: .625rem; }
  .version .icon { width: 2.125rem; height: 2.25rem; }
  .bottom { padding-top: .625rem; }
  .notice { margin-top: .625rem; }
  .notice .icon { width: 2.125rem; height: 1.875rem; }
  .foot { flex-wrap: wrap; gap: .5625rem; margin-top: .625rem; }
  .counts { flex: 1 0 100%; }
  .foot .split { height: 2.75rem; margin: 0; }
  .split > button, .split .pop > button { height: 2.625rem; }
  .split .sheet { left: auto; right: 0; }
  .foot .main { flex: 1; height: 2.75rem; }
  .chosen, .model > button { height: 2.75rem; }
  .voicebox li button { gap: .5rem; }
  .body .icon { width: 2.125rem; height: 2.125rem; }
  .voices .outline, .after .outline, .pitches button { height: 2.125rem; }
  .pitches button { border-radius: 1.0625rem; }
  .player, .small .player { grid-template: 3.25rem 1.625rem / minmax(0, 1fr) auto auto; height: auto; padding: 0 .625rem .375rem 0; }
  .clip, .small .clip { grid-area: 1 / 1; padding-top: .5rem; }
  .moves { grid-area: 1 / 2; gap: 2px; padding: .25rem 0 0; }
  .moves .play { width: 2.625rem; height: 2.625rem; }
  .skip { width: 2.125rem; height: 2.375rem; }
  .player > .acts .icon { color: var(--ink); }
.player > .acts { grid-area: 1 / 3; gap: 0; padding: .25rem 0 0; }
  .player > .acts .icon { width: 2.25rem; height: 2.375rem; }
  .player > .acts .icon:first-child, .player > .acts .icon:last-child { display: none; }
  .timeline, .small .timeline { grid-area: 2 / 1 / 3 / 4; visibility: visible; gap: .625rem; padding: 0 .375rem 0 1rem; }
  .timeline span, .timeline span:last-child { position: static; }
}
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0s !important; transition-duration: 0s !important; scroll-behavior: auto !important; } }
```

## Sidebar
- **Layout:** 244px wide, 12px side padding, rows every 34.4px (`clamp(29px, 6vh - 19.2px, 34.4px)`), 31px tall buttons, 16px icon, 7px gap.
- **Style:** #fafafa with a 1px #eeeeee right edge; links #6b6b6b; the current page is #171717 on a #efefef pill with radius 9.
- **Content:**
  - Wordmark: a 17×13 arch drawn as `M1.6 12c3.7 0 3.7-10 7.4-10s3.7 10 7.4 10` with stroke 3.1 and round caps, then "Lilthouse" Inter 700, 17.5px, tracking -.035em, #0f0f0f.
  - Links with lucide icons: Home House, Voices LayoutGrid, Projects Clapperboard, Chains Waypoints, Director MessageSquarePlus, Add-ons Blocks, Library FolderOpen.
  - "Pinned" (400, 13.5px), then Script to Voice AudioLines (current), Voice Builder Mic, Foley Drum, Pictures & Clips ImagePlay, Noise Filter ShieldCheck, Voice Swap UsersRound, Scores Music, Transcripts Captions, Retell Abroad Languages, Long Reads BookAudio, All tools Ellipsis.
  - Invite card 220px wide, radius 14 on top and open at the bottom, 32px #f1f1f1 circle with a filled lucide Navigation 17, title "Add a second pair of ears", two lines of 12px text that fade from 90 % to 8 % by a mask.
  - Product row: 14px orange square (#f0893b to #f6a94c with #e2503a in the lower left), "Lilthouse Desk", and the EN / 中文 switch at the right end.
- **Motion:** background colour changes over 150ms.

## Top bar
- **Layout:** 87px tall with 47px above the 31px row of controls. Three columns: `1fr 244px 1fr`, so the search field is centred over the two right columns.
- **Style:** white, 1px #eeeeee bottom edge. Buttons have a 1px #e6e6e6 border and radius 9.
- **Content:** lucide PanelLeft 17, `<h1>` "Script to Voice" (14px, 500); search field "Find a voice or tag..." with lucide Search 15 and keys lucide Command 10 and K (19×17, 1px #d8d8d8); then "Comment", "Help", "Aide" with a Navigation 14 filled from #2478d8 to #2fae9b, a Folder 16 button, a Bell 16 button with a 6px #1d7bff dot, and a 31px round UserRound button with a 2px #cfcfcf ring, a white gap and a 4px #2b2b2b dot on its top edge. Gaps 7px.
- **Motion:** menus rise 4px and fade in over 160ms ease-out.

## Script editor
- **Layout:** 45px above, 46px on both sides, 44px below. From the top: voice chip 31px, text 12px under it, the "Add speaker" row 11px under the text, open white space, then the version cards, message and footer pinned to the bottom.
- **Style:** chip with 1px #e6e6e6 border and radius 10. Text 15px on 22.8px lines, #1c1c1c. Tags #a244b6 with an inset 1px #e7e2e9 outline and radius 6.
- **Content:** chip "Osric - Unhurried, Gravelly, Candid" with a 15px voice mark; the script text is in CONTENT; "Add speaker" with lucide Plus 17 between two 1px #eeeeee rules.
- **Technique:** each part is a real `<textarea>` with `-webkit-text-fill-color: transparent` over an `aria-hidden` painted copy of the same text. The painted copy sets the height and shows the colours. Each tag is stored with a no-break space on both sides inside its outline (`\u00a0[softly]\u00a0`), which leaves room for the box while both layers wrap alike. The space after a tag is a no-break space too, so a tag never ends a line away from the words it directs. A normal space comes before each tag that follows other text, in Chinese too, so the line can break there.
- **Motion:** while a version plays, the spoken word gets a #e9e9e9 block and an acting tag a #f8effa fill.

## Version cards, message and footer
- **Layout:** two cards in equal columns, 16px gap, 63px tall. Message 13px lower, 37px tall. Footer 17px lower, 34px tall.
- **Style:** cards have a 1px #e6e6e6 border and radius 14; the label "Version 1" (12px, #6b6b6b) sits on the top border with a white background, 15px from the left. The message is #ececec, radius 11.
- **Content:**
  - Card: 31px round #0f0f0f play button, a 97×32 waveform, lucide ThumbsUp 13, ThumbsDown 13, a 1px divider, Download 15.
  - Message: lucide Info 16, "You get two takes each run and pay for a single one. Keep whichever reads better." (12px, 500), close X 13.
  - Footer: a 16px usage ring, "9,400 credits", "192 / 5,000 characters" (12px), a split button "Auto-tag" with a #a244b6 lucide Drama 16 and a ChevronDown 16, and "Regenerate speech" (147px wide, #444444, white, radius 11; hover #171717).
- **Waveform technique:** one `<canvas>` per card. Bars 2.75px wide every 5.5px, round ends, mirrored around the middle; height comes from how loud and how full of speech each time slice is, and the last three bars taper. The picked version is #141414, the other #c6c6c6. During playback passed bars are #141414 and bars near the playhead swell by `1 + .4·exp(−((bar − head)/14)²)·(.5 + .5·sin(t/80 + i))`.

## Right panel
- **Layout:** 19px side padding. Tabs 50px tall, then the panel body.
- **Style:** white, 1px #eeeeee left edge. The active tab has a 2px #3a3a3a underline over a 1px #eeeeee rule.
- **Content, Settings:**
  - "Voice" and a link "Hide tips" (12px, underlined) with lucide Sparkles 14 in #2f86d6.
  - Voice card: #f9f9f9, 1px #eeeeee, radius 12, 5px padding. First a white 38px row with the chosen voice (19px mark) and ChevronRight 15. Then "Matched to your script" with RefreshCw 14 and X 12. Then three 45.7px rows: 31px mark, name and tone, lucide UsersRound 15 and the use count: Maren 84.3K, Tobiah 2.7M, Ysolde 640.8K.
  - "Model" and the link "Writing tips" with ArrowUpRight 18. Model row: 43px, radius 12, 2px wider than the column on both sides, 3px outline that is #ececec on the left, fades into #c4583f, and ends in #e8a072 in the top right corner and #713224 in the lower right (four border-box backgrounds). Mark "C2" in a 1.5px outlined pill, then "Contralto 2".
  - "Steadiness" from Loose to Even at 50 and "Likeness" from Free to Close at 75: native range inputs, 3.5px track, #2b2b2b fill, #e4e4e4 rest, 12px round thumb. A chevron opens one sentence of explanation.
  - "Language" with a #f2f2f2 pill "Auto", and "Audio effects"; both open a menu.
- **Content, History:** newest run first: "Run 2", voice marks and names, one line of the script, both version cards at 54px, then "Show in editor" and "Restore script".
- **Content, voice picker:** replaces the settings inside the panel. Back button, "Voice for speaker 2", search field 36px, pitch filter All / Low / Middle / High, eight 54px rows with a 34px mark that plays a sample, name, tone, and "Use". The current voice reads "Selected". A voice that the other speaker has reads "Speaker 1 uses this" in #a244b6.
- **Voice marks:** 96×96 canvas, clipped to a circle. For each pixel take u, v from −1 to 1 and repeat four times `u += sin(2.1v + seed + k)·.42; v += cos(1.9u + 1.7·seed + k)·.42`; mix colour 1 to 2 by `.5 + .5·sin(1.7u + v)` and then to colour 3 by `.85·(.5 + .5·cos(1.9v − u))`.
- **Motion:** 150ms colour changes only.

## Player
- **Layout:** 76px. Clip title and version left (16px in), controls and a 449px timeline centred, three icon buttons right (19px in).
- **Style:** white, 1px #eeeeee top edge.
- **Content:** title is the start of the script (13px, 500, one line, at most 272px, with an ellipsis), "Version 1" (12px); lucide Undo 15 and Redo 15 with "10" (9px, 700) under the arc, a 38px round #0f0f0f play button between them; times 12px on both sides of a 4px #cfcfcf track; lucide ArrowBigRight, Download, ChevronDown 17.
- **Motion:** the chevron turns 180° in 200ms and the player drops to 54px without its timeline.

## Language (EN / 中文)
- Two buttons `data-lang="en"` and `data-lang="zh"` in a `role="group"`, 26px tall, at the bottom of the sidebar; below 1180px and when the sidebar is collapsed they move to the top bar. English is the default. Order of choice: `?lang=`, `localStorage.lang` (inside try/catch), `CONTENT.defaultLang`. Switching sets `<html lang>` to `en` or `zh-CN` and `document.title`.
- `t()` takes `{ en, zh }` or a plain string and fills `{n}` slots. Text the visitor has edited becomes a plain string and stays the same in both languages. Voice and model names are not translated.
- Chinese script text uses `word-break: keep-all`, so lines break at punctuation and never inside a tag.
- All words, side by side:

```js
const CONTENT = {
  brand: "Lilthouse",
  pageTitle: { en: "{brand} · Script to voice", zh: "{brand} · 脚本配音" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    home: { en: "Home", zh: "首页" },
    voices: { en: "Voices", zh: "声音" },
    projects: { en: "Projects", zh: "项目" },
    chains: { en: "Chains", zh: "流程" },
    director: { en: "Director", zh: "导演" },
    addons: { en: "Add-ons", zh: "插件" },
    library: { en: "Library", zh: "资料库" },
    pinned: { en: "Pinned", zh: "常用" },
    script: { en: "Script to Voice", zh: "脚本配音" },
    builder: { en: "Voice Builder", zh: "捏声音" },
    foley: { en: "Foley", zh: "拟音" },
    pictures: { en: "Pictures & Clips", zh: "图片与短片" },
    filter: { en: "Noise Filter", zh: "降噪" },
    swap: { en: "Voice Swap", zh: "换声" },
    scores: { en: "Scores", zh: "配乐" },
    transcripts: { en: "Transcripts", zh: "听写" },
    retell: { en: "Retell Abroad", zh: "译制" },
    longreads: { en: "Long Reads", zh: "有声长文" },
    all: { en: "All tools", zh: "全部工具" },
    open: { en: "Open navigation", zh: "打开导航" },
    close: { en: "Close navigation", zh: "关闭导航" },
    toggle: { en: "Collapse or expand the sidebar", zh: "收起或展开侧栏" },
    inviteTitle: { en: "Add a second pair of ears", zh: "请同事一起听" },
    inviteText: { en: "Four seats are still open. Invite someone to listen first.", zh: "还有四个空席位。发布之前，先请人听一遍。" },
    product: { en: "Lilthouse Desk", zh: "Lilthouse 工作台" },
  },
  top: {
    search: { en: "Find a voice or tag...", zh: "查找声音或标签…" },
    results: { en: "Search results", zh: "搜索结果" },
    voice: { en: "Voice", zh: "声音" },
    tag: { en: "Tag", zh: "标签" },
    none: { en: "Nothing matches. Try a voice name.", zh: "没有结果，换个声音名试试。" },
    note: { en: "Comment", zh: "留言" },
    guide: { en: "Help", zh: "帮助" },
    helper: { en: "Aide", zh: "助手" },
    files: { en: "Earlier runs", zh: "以前的配音" },
    bell: { en: "Notices", zh: "通知" },
    bellOne: { en: "Your last run is ready: two versions.", zh: "上一次配音已完成，共两版。" },
    bellTwo: { en: "Credits refill on the first of the month.", zh: "点数每月一日重置。" },
    account: { en: "Account", zh: "账号" },
    soundOn: { en: "Sound is on", zh: "声音：开" },
    soundOff: { en: "Sound is off", zh: "声音：关" },
    fresh: { en: "Start an empty script", zh: "新建空白脚本" },
    sample: { en: "Bring back the sample", zh: "恢复示例" },
    language: { en: "Language", zh: "界面语言" },
    unwired: { en: "{name} is a placeholder here. Link it to your own page.", zh: "“{name}”在模板里没有接功能，请连到你自己的页面。" },
  },
  tabs: { label: { en: "Panels", zh: "面板" }, script: { en: "Script", zh: "脚本" }, settings: { en: "Settings", zh: "设置" }, history: { en: "History", zh: "历史" } },
  script: {
    heading: { en: "Script to Voice", zh: "脚本配音" },
    first: {
      en: "\u00a0[softly]\u00a0\u00a0Good evening from Pell Street Library. \u00a0[short pause]\u00a0\u00a0The reading room closes in fifteen minutes. \u00a0[brightly]\u00a0\u00a0To take a book home, bring it to the front desk and we'll stamp it for you.",
      zh: "\u00a0[轻声]\u00a0\u00a0晚上好，这里是佩尔街图书馆。 \u00a0[停顿]\u00a0\u00a0阅览室十五分钟后关门。 \u00a0[明快]\u00a0\u00a0想把书带回家，请拿到前台，我们为您盖章借出。",
    },
    placeholder: { en: "Type or paste what {voice} should say", zh: "写下要{voice}念的话" },
    block: { en: "Text for {voice}, part {n}", zh: "{voice}的台词，第 {n} 段" },
    change: { en: "Change the voice of speaker {n}: {voice}", zh: "更换角色 {n} 的声音：{voice}" },
    swap: { en: "Give part {n} to {voice}", zh: "第 {n} 段改由{voice}念" },
    remove: { en: "Remove part {n}", zh: "删除第 {n} 段" },
    addSpeaker: { en: "Add speaker", zh: "添加角色" },
    addPart: { en: "Add a part", zh: "添加一段" },
    more: { en: "More script below", zh: "下面还有脚本" },
  },
  tags: {
    softly: { en: "softly", zh: "轻声" }, pause: { en: "short pause", zh: "停顿" }, brightly: { en: "brightly", zh: "明快" },
    whisper: { en: "whispers", zh: "耳语" }, laugh: { en: "laughs", zh: "轻笑" }, slower: { en: "slower", zh: "放慢" }, curious: { en: "curious", zh: "好奇" },
  },
  run: {
    version: { en: "Version {n}", zh: "版本 {n}" },
    play: { en: "Play version {n}", zh: "播放版本 {n}" },
    pause: { en: "Pause version {n}", zh: "暂停版本 {n}" },
    like: { en: "Like version {n}", zh: "喜欢版本 {n}" },
    dislike: { en: "Dislike version {n}", zh: "不喜欢版本 {n}" },
    download: { en: "Download version {n} as WAV", zh: "下载版本 {n}（WAV）" },
    saved: { en: "Saved a WAV of the synthetic hum.", zh: "已保存合成哼声的 WAV 文件。" },
    unsaved: { en: "This browser could not make the file.", zh: "当前浏览器无法生成文件。" },
    voicing: { en: "Voicing {n}%", zh: "生成中 {n}%" },
    emptyTitle: { en: "No versions yet", zh: "还没有版本" },
    emptyText: { en: "Write something above, then generate.", zh: "在上方写好脚本，再点生成。" },
    notice: { en: "You get two takes each run and pay for a single one. Keep whichever reads better.", zh: "每次生成两版，只扣一次点数。留下更顺耳的那版。" },
    edited: { en: "The script changed after this run. Generate again to hear the new words.", zh: "脚本在这次生成之后改过。重新生成才能听到新的内容。" },
    stopped: { en: "Stopped. Nothing was charged for the unfinished versions.", zh: "已停止，未完成的版本不扣点数。" },
    tooLong: { en: "The script is over 5,000 characters. Shorten it to generate.", zh: "脚本超过 5,000 字，请删短后再生成。" },
    noCredits: { en: "Not enough credits for this script. They refill on the first.", zh: "点数不够这段脚本使用，每月一日重置。" },
    dismiss: { en: "Close this message", zh: "关闭提示" },
    credits: { en: "{n} credits", zh: "剩余 {n} 点" },
    characters: { en: "{n} / 5,000 characters", zh: "{n} / 5,000 字" },
    autoTag: { en: "Auto-tag", zh: "自动加标签" },
    tagMenu: { en: "Choose a tag to insert", zh: "选择要插入的标签" },
    clearTags: { en: "Remove all tags", zh: "清除全部标签" },
    tagged: { en: "Tags added: {n}", zh: "已加标签：{n}" },
    noneTagged: { en: "Every sentence that needs a tag has one.", zh: "需要标签的句子都已经有了。" },
    generate: { en: "Generate speech", zh: "生成语音" },
    again: { en: "Regenerate speech", zh: "重新生成" },
    stop: { en: "Stop generating", zh: "停止生成" },
  },
  settings: {
    voice: { en: "Voice", zh: "声音" },
    speaker: { en: "Speaker {n}", zh: "角色 {n}" },
    dismiss: { en: "Hide tips", zh: "隐藏推荐" },
    suggest: { en: "Suggest", zh: "推荐声音" },
    matched: { en: "Matched to your script", zh: "适合这段脚本" },
    others: { en: "Show other voices", zh: "换一批声音" },
    hide: { en: "Hide matched voices", zh: "隐藏推荐声音" },
    pick: { en: "Use {voice}", zh: "使用{voice}" },
    model: { en: "Model", zh: "模型" },
    tips: { en: "Writing tips", zh: "写作建议" },
    tipsText: { en: "Put one tag before a sentence, not inside it. Write numbers the way they are spoken.", zh: "标签放在句子前面，不要插在句中。数字按读法写出来。" },
    steady: { en: "Steadiness", zh: "稳定度" }, steadyLow: { en: "Loose", zh: "松弛" }, steadyHigh: { en: "Even", zh: "平稳" },
    steadyText: { en: "Low values let the two versions differ more in rhythm and loudness.", zh: "数值越低，两个版本的节奏和音量差别越大。" },
    like: { en: "Likeness", zh: "贴合度" }, likeLow: { en: "Free", zh: "自由" }, likeHigh: { en: "Close", zh: "贴近" },
    likeText: { en: "High values keep the tone close to the voice you picked.", zh: "数值越高，音色越接近所选的声音。" },
    explain: { en: "Explain {name}", zh: "说明：{name}" },
    language: { en: "Language", zh: "语言" },
    effects: { en: "Audio effects", zh: "音效" },
  },
  models: {
    full: { mark: "C2", name: "Contralto 2", about: { en: "Follows every tag", zh: "完整执行标签" } },
    quick: { mark: "C2", name: "Contralto 2 Quick", about: { en: "Half the wait, plainer reading", zh: "等待减半，读法更平" } },
  },
  speech: { auto: { en: "Auto", zh: "自动" }, english: { en: "English", zh: "英语" }, mandarin: { en: "Mandarin", zh: "普通话" }, spanish: { en: "Spanish", zh: "西班牙语" } },
  effects: { none: { en: "None", zh: "无" }, phone: { en: "Telephone line", zh: "电话音" }, blanket: { en: "Under a blanket", zh: "闷声" } },
  picker: {
    title: { en: "Voice for speaker {n}", zh: "角色 {n} 的声音" },
    back: { en: "Back to settings", zh: "返回设置" },
    search: { en: "Search by name or tone", zh: "按名字或特点查找" },
    all: { en: "All", zh: "全部" }, low: { en: "Low", zh: "低" }, middle: { en: "Middle", zh: "中" }, high: { en: "High", zh: "高" },
    pitch: { en: "Pitch", zh: "音高" },
    hear: { en: "Hear {voice}", zh: "试听{voice}" },
    hush: { en: "Stop {voice}", zh: "停止试听{voice}" },
    use: { en: "Use", zh: "使用" },
    current: { en: "Selected", zh: "已选" },
    taken: { en: "Speaker {n} uses this", zh: "角色 {n} 正在用" },
    none: { en: "No voice fits that search", zh: "没有符合的声音" },
    clear: { en: "Clear search", zh: "清除条件" },
    note: { en: "Samples and results are a hum made in your browser, not recorded speech.", zh: "试听和结果都是浏览器合成的哼声，不是真人录音。" },
    sample: { en: "The kettle is on. Come in and sit down.", zh: "水烧上了，进来坐吧。" },
  },
  history: {
    emptyTitle: { en: "Nothing generated yet", zh: "还没有生成记录" },
    emptyText: { en: "Each run is kept here with the script and settings it used.", zh: "每次生成都会连同脚本和设置保存在这里。" },
    run: { en: "Run {n}", zh: "第 {n} 次" },
    open: { en: "Show in editor", zh: "在编辑区查看" },
    shown: { en: "Shown in editor", zh: "正在查看" },
    restore: { en: "Restore script", zh: "恢复脚本" },
  },
  player: {
    label: { en: "Player", zh: "播放器" },
    empty: { en: "Nothing to play yet", zh: "暂无可播放内容" },
    back: { en: "Back 10 seconds", zh: "后退 10 秒" },
    forward: { en: "Forward 10 seconds", zh: "前进 10 秒" },
    seek: { en: "Position", zh: "播放位置" },
    share: { en: "Share", zh: "分享" },
    collapse: { en: "Collapse player", zh: "收起播放器" },
    expand: { en: "Expand player", zh: "展开播放器" },
  },
  voices: {
    osric: { name: "Osric", about: { en: "Unhurried, Gravelly, Candid", zh: "从容，沙哑，坦率" } },
    maren: { name: "Maren", about: { en: "Audio Drama, Promos & Ads", zh: "广播剧，宣传，广告" } },
    tobiah: { name: "Tobiah", about: { en: "Quick, Sunny, Clear", zh: "轻快，开朗，清楚" } },
    ysolde: { name: "Ysolde", about: { en: "Patient, Warm and Round", zh: "耐心，圆润，柔和" } },
    corvin: { name: "Corvin", about: { en: "Dry, Level, Late Night", zh: "平淡，沉稳，深夜感" } },
    philippa: { name: "Philippa", about: { en: "Lessons, Guides & Tours", zh: "课程，讲解，导览" } },
    anselm: { name: "Anselm", about: { en: "Old, Kind, Storytelling", zh: "年长，和善，讲故事" } },
    wrenna: { name: "Wrenna", about: { en: "Light, Close, Half a Whisper", zh: "轻盈，贴近，近似耳语" } },
  },
};
```

## States and data
- **Part** `{ id, slot: 0 | 1, text }`. **Cast** `[voiceId, voiceId | null]`. **Settings** `{ model, steady, like, speech, effect }`. **Take** `{ id: "2-1", run: 2, n: 1, cost, seed, blocks, cast, settings, rating, status }` where status is `{ kind: "voicing", startedAt, ms }` or `{ kind: "ready" }`. A take keeps the text, cast and settings it was made from. One reducer handles every change.
- **Voices** (pitch, base Hz, uses): Osric low 92 1.2M; Maren middle 176 84.3K; Tobiah middle 138 2.7M; Ysolde middle 190 640.8K; Corvin low 104 318.5K; Philippa high 212 95.1K; Anselm low 116 1.9M; Wrenna high 226 402.6K.
- **Plan**, computed from a take: split text with `Intl.Segmenter`, find tags with `/\u00a0?\[([^[\]\n]{1,28})\]\u00a0?/g`. English words last `max(1, round(length / 3))` syllables of .15s, Chinese words .19s per character. Add .3s after a sentence, .16s after a comma, .03s otherwise. short pause adds .55s, laughs .85s, softly sets loudness .6, whispers .4 with noise, brightly 1 and pitch ×1.12, curious pitch ×1.07, slower length ×1.4. Low steadiness widens the seeded spread between the two versions.
- **First view:** run 1 is finished, version 1 is picked.
- **Empty:** a new script shows one empty field "Type or paste what Osric should say", a dashed box "No versions yet", a disabled "Generate speech" and "Nothing to play yet" in the player.
- **Generating:** version 1 takes 2600ms and version 2 3500ms (half with Contralto 2 Quick). Bars fill from the left, the rest are 3px dots, and "Voicing 43%" replaces the icons. The main button reads "Stop generating". Stopping before any version is done returns the credits.
- **Changed script:** the message reads "The script changed after this run. Generate again to hear the new words."
- **Error:** over 5,000 characters the message turns #b3261e on #fbeae8 and the button is blocked. The same happens when the credits do not cover the script.
- **Long script:** the text scrolls inside its area, its lower 40px fade out, a "More script below" button appears, and "Add speaker" stays visible under it.
- **Main flow:** edit the script → Auto-tag → Regenerate speech → play version 2 → Add speaker → Use on Philippa → type the reply → Regenerate speech → History → Restore script.
- Nothing is stored except the language. Places that this screen does not include (sidebar links, Comment, Help, Aide, Share) say so in the message row.

## Interaction
- Auto-tag adds `[curious]` before untagged questions, `[brightly]` before untagged exclamations and `[softly]` before the first untagged sentence. The arrow opens a menu with seven tags and "Remove all tags". Insertions go through `document.execCommand("insertText")`, so the browser's undo works.
- Backspace right after a tag removes the whole tag. Backspace in an empty part removes that part.
- "Add speaker" opens the voice picker; choosing a voice adds a focused empty part. With two speakers the button reads "Add a part", and each part has a swap and a remove button.
- ⌘K or Ctrl+K focuses search; Enter takes the first result. ⌘Enter or Ctrl+Enter generates. Escape closes menus and the picker, and focus returns to the button that opened them.
- Arrow keys on the timeline move 1 second.
- Download renders the version with `OfflineAudioContext` and saves a 16-bit WAV.
- Focus is a 2px #171717 outline at 2px distance.
- Sound uses Web Audio: per syllable one sawtooth at the voice's base Hz (noise for whispers) through two band-pass filters and a low-pass. It is a hum; no recorded or cloned voice is used, and the picker says so.

## Load
- No entrance animation: at 0ms the full first view is in place. Switching language replays nothing.

## Responsive
- 1440: the reference layout.
- 1366 and 1280: same grid; the canvas margin is 32px and 24px on both sides. Up to 1400px the search field is 222px and the two counts stack; up to 1360px the editor padding is 28px. Under 850px of height the top bar is 70px; under 790px the invite card hides.
- 1024: 16px margins, the sidebar becomes a 62px icon rail, the panel is 376px, and the language switch moves to the top bar.
- 768 (everything under 1000px): one column in a window with 20px margins. A 56px top bar with a menu button, then tabs "Script / Settings / History", then the active view with 32px side padding, then the player. The sidebar opens as a 280px drawer.
- 390×844: the window fills the screen with 16px on both sides. Script 16px on 25px lines, version cards stacked at 56px, main buttons 44px tall, player with title, skip, 42px play and download in one row and the timeline under it. "Add speaker" stays directly under the script.

## Reduced motion / fallback
- With `prefers-reduced-motion`, menus, drawer and colour changes take 0ms and bars do not swell; the playhead and progress still move because they carry information.
- Without an audio device the playhead runs silently.

## Design constraints
- Use only greys, near-black, the tag purple, one blue dot and link mark, and the warm model outline. No other accent.
- No shadow except under the window and open menus.
- Do not add gradients to buttons, cards or text. Only the model outline, product square and voice marks have them.
- Voice marks are folded colour. No faces, no initials, no real people's names.
- Do not add a hero, banners, prices or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440: a white window with 14px corners sits 32px from both sides of the dotted canvas; the sidebar is 244px, the panel 477px, and nothing scrolls the page.
- Three purple tags sit in outlined boxes on the same baseline as the text, with a gap on both sides.
- Two cards stand side by side; the left waveform is black and the right one grey, and each label interrupts the top border.
- The model outline is grey on the left and warm on the right.
- Pressing Regenerate speech fills both waveforms from the left while the button reads Stop generating.
- 390: top bar, tabs, script, Add speaker, both versions, the main button and the player are visible at once, with 16px on both sides.
- Content: no real brands, logos or domains.
