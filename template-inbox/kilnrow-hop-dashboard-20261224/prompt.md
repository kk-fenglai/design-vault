# Prompt: Kilnrow "This week's harvest" hop farm operations dashboard

Build a one-screen **operations dashboard for a fictional hop farm, Kilnrow**. First sight: a dusk-toned aerial photo of farmland fills the window, one field glows gold inside a cream outline, and dark brown glass cards with amber charts sit over the photo. Main interactions: open a yard from its map pin and start cutting, switch the map to a full view with crop readings, and filter the order chart by hop variety. Use React 18+ with TypeScript, lucide-react for icons, and one plain stylesheet in a `<style>` tag (no Tailwind, no chart library, no animation library). Six photos from Pexels are listed with exact URLs in `CONTENT`. Font: Inter 400, 500 and 600 from Google Fonts, with Noto Sans SC for Chinese. The header has an EN / 中文 switch, English by default.

## Scene and scale
- Background `#1a0f06`. Reference viewport 1440×900. The page never scrolls on desktop: the map is `position: fixed; inset: 0`.
- One layout unit: `--u: min(100vw / 1440, 100vh / 900)`. Every size below is in px at 1440×900 and is written as `calc(var(--u) * n)`. Text uses `max(floor, calc(var(--u) * n))` with floors of 12 to 13px (16px for card titles).
- The left column hangs from the left edge, the rail and header group from the right edge, the lower cards from the bottom edge, so the screen fills any window.
- The map plate is a box with ratio 1800:1134, width `max(121.6cqw, 121.6cqh × 1800 / 1134)`, anchored to the top left. The farm photo inside it is 119.05% tall and shifted up 19.05%, which hides the sky.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600&display=swap`
```css
:root {
  --u: min(calc(100vw / 1440), calc(100vh / 900));
  --card: rgba(31, 20, 10, .8);
  --pill: rgba(31, 20, 10, .82);
  --tile: rgba(255, 232, 200, .045);
  --line: rgba(255, 226, 190, .1);
  --line-strong: rgba(255, 226, 190, .16);
  --text: #f6ead8;
  --muted: #c0ab91;
  --accent: #f2b25c;
  --accent-deep: #c98a3a;
  --ink: #2b1a06;
  --ease: cubic-bezier(.22, 1, .36, 1);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { overflow-x: clip; background: #1a0f06; }
body { color: var(--text); font: 400 13px/1.25 "Inter", "Noto Sans SC", ui-sans-serif, sans-serif; -webkit-font-smoothing: antialiased; }
button, input { font: inherit; color: inherit; background: none; border: 0; }
button { cursor: pointer; }
ul { list-style: none; }
svg { display: block; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
html[lang="zh-CN"] * { letter-spacing: 0 !important; }
.farm { position: relative; min-height: 100vh; min-height: 100svh; overflow: hidden; }

.map { position: fixed; inset: 0; overflow: hidden; container-type: size; }
.world { position: absolute; left: 0; top: 0; width: max(121.6cqw, calc(121.6cqh * 1800 / 1134)); aspect-ratio: 1800 / 1134; animation: arrive .7s var(--ease) backwards; }
.plate { position: absolute; left: 0; top: -19.05%; width: 100%; height: 119.05%; object-fit: cover; filter: url(#dusk); }
.lit { position: absolute; inset: 0; overflow: hidden; clip-path: polygon(var(--parcel)); animation: fade .8s .75s backwards; }
.lit .plate { filter: url(#gold); }
.parcels { position: absolute; inset: 0; width: 100%; height: 100%; }
.parcels .edge { fill: none; stroke: #ffedcf; stroke-width: 2.4; stroke-linejoin: round; opacity: .9; stroke-dasharray: 1; animation: trace .9s .65s var(--ease) backwards; }
.parcels .tint { stroke: rgba(255, 237, 207, .5); stroke-width: 1.4; stroke-linejoin: round; opacity: 0; transition: opacity .3s; }
.parcels.show .tint { opacity: 1; }
.mist { position: absolute; inset: -10%; pointer-events: none; }
.mist i { position: absolute; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 226, 196, .42), rgba(255, 214, 176, .16) 55%, rgba(255, 214, 176, 0)); animation: drift 34s ease-in-out infinite alternate; }
.mist i:nth-child(1) { left: 34%; top: 2%; width: 46%; height: 26%; rotate: 14deg; }
.mist i:nth-child(2) { left: 26%; top: 36%; width: 34%; height: 20%; rotate: -24deg; animation-duration: 46s; }
.mist i:nth-child(3) { left: 62%; top: 44%; width: 40%; height: 22%; rotate: 16deg; animation-duration: 40s; animation-direction: alternate-reverse; }
.shade { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(120% 90% at 60% 45%, rgba(0, 0, 0, 0) 45%, rgba(20, 10, 3, .5) 100%); }

.pin { position: absolute; width: 0; height: 0; animation: rise .38s .4s var(--ease) backwards; }
.pin::before { content: ""; position: absolute; left: calc(var(--u) * -7.5); top: calc(var(--u) * -7.5); width: calc(var(--u) * 15); height: calc(var(--u) * 15); border-radius: 50%; background: #fff; box-shadow: 0 0 0 calc(var(--u) * 3) rgba(31, 20, 10, .35), 0 calc(var(--u) * 2) calc(var(--u) * 8) rgba(0, 0, 0, .35); }
.pin::after { content: ""; position: absolute; left: calc(var(--u) * -.6); bottom: calc(var(--u) * 7); width: calc(var(--u) * 1.2); height: calc(var(--u) * 14); background: rgba(255, 236, 210, .55); }
.pin.hot::before { background: var(--accent); box-shadow: 0 0 0 calc(var(--u) * 3) rgba(255, 231, 191, .9), 0 0 calc(var(--u) * 14) rgba(242, 178, 92, .7); }
.pin .pulse { position: absolute; inset: calc(var(--u) * -16.5); border-radius: 50%; border: 1px solid rgba(242, 178, 92, .55); animation: pulse 2.4s var(--ease) infinite; pointer-events: none; }
.pin.open { z-index: 4; }
.tag { position: absolute; bottom: calc(var(--u) * 21); left: 0; transform: translateX(-50%); display: flex; align-items: center; gap: calc(var(--u) * 7); height: calc(var(--u) * 33); padding: 0 calc(var(--u) * 15) 0 calc(var(--u) * 13); border-radius: calc(var(--u) * 17); white-space: nowrap; background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(10px); font-size: max(12px, calc(var(--u) * 15)); font-weight: 500; transition: background .25s, border-color .25s; }
.tag:hover, .open > .tag { background: rgba(45, 29, 14, .92); border-color: var(--line-strong); }
.tag i { width: calc(var(--u) * 8); height: calc(var(--u) * 8); border-radius: 50%; background: #fff; }
.tag em { font-style: normal; font-weight: 400; color: #c9b498; }
.hot .tag i { background: var(--accent); }
.hot .tag em { color: var(--accent); }

.sheet { position: absolute; width: calc(var(--u) * 262); padding: calc(var(--u) * 9); border-radius: calc(var(--u) * 18); background: #24170b; border: 1px solid var(--line-strong); box-shadow: 0 calc(var(--u) * 22) calc(var(--u) * 50) rgba(10, 5, 0, .45); animation: pop .2s var(--ease); }
.sheet .photo { position: relative; height: calc(var(--u) * 118); border-radius: calc(var(--u) * 11); overflow: hidden; }
.sheet .photo img { width: 100%; height: 100%; object-fit: cover; filter: sepia(.45) saturate(1.25) brightness(.86); display: block; }
.sheet .photo .chip { position: absolute; left: calc(var(--u) * 8); top: calc(var(--u) * 8); }
.sheet .body { padding: calc(var(--u) * 11) calc(var(--u) * 7) calc(var(--u) * 5); }
.sheet h3 { font-size: max(14px, calc(var(--u) * 15.5)); font-weight: 500; }
.sheet .size { margin-top: calc(var(--u) * 3); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); }
.sheet .ripe { display: flex; align-items: baseline; gap: calc(var(--u) * 7); margin-top: calc(var(--u) * 10); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--accent); }
.sheet .ripe b { font-size: max(20px, calc(var(--u) * 22)); font-weight: 500; color: var(--text); }
.sheet .track { height: calc(var(--u) * 5); margin-top: calc(var(--u) * 7); border-radius: calc(var(--u) * 3); background: rgba(246, 234, 216, .14); overflow: hidden; }
.sheet .track i { display: block; height: 100%; background: var(--accent); }
.sheet .facts { display: flex; justify-content: space-between; margin-top: calc(var(--u) * 9); font-size: max(12px, calc(var(--u) * 12)); color: rgba(246, 234, 216, .8); }
.go { display: flex; align-items: center; justify-content: center; gap: calc(var(--u) * 7); width: 100%; min-height: calc(var(--u) * 38); margin-top: calc(var(--u) * 12); border-radius: calc(var(--u) * 11); background: linear-gradient(#f7c06d, #eba24a); color: var(--ink); font-size: max(13px, calc(var(--u) * 14)); font-weight: 600; transition: filter .25s; }
.go:hover { filter: brightness(1.08); }
.go svg { width: calc(var(--u) * 16); height: calc(var(--u) * 16); }
.go.quiet { background: rgba(255, 232, 200, .1); color: var(--text); font-weight: 500; }
.x { position: absolute; right: calc(var(--u) * 8); top: calc(var(--u) * 8); display: grid; place-items: center; width: max(28px, calc(var(--u) * 28)); height: max(28px, calc(var(--u) * 28)); border-radius: 50%; background: rgba(31, 20, 10, .78); }
.x svg { width: 15px; height: 15px; }

.rail { position: absolute; z-index: 6; top: calc(var(--u) * 106); right: calc(var(--u) * 15); width: calc(var(--u) * 63); padding: calc(var(--u) * 7); border-radius: calc(var(--u) * 31); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); overflow: hidden; transition: width .3s var(--ease); animation: slide .45s .15s var(--ease) backwards; }
.rail:hover, .rail:has(:focus-visible) { width: calc(var(--u) * 196); }
.rail ul { position: relative; }
.rail .thumb { position: absolute; left: 0; right: 0; top: 0; height: calc(var(--u) * 51); border-radius: calc(var(--u) * 20); background: var(--accent); transform: translateY(calc(var(--at) * 100%)); transition: transform .3s var(--ease); }
.rail button { position: relative; display: flex; align-items: center; gap: calc(var(--u) * 13); width: 100%; height: calc(var(--u) * 51); padding-left: calc(var(--u) * 12.5); border-radius: calc(var(--u) * 20); white-space: nowrap; transition: background .2s, color .2s; }
.rail button:hover { background: rgba(255, 232, 200, .1); }
.rail button[aria-pressed="true"] { color: var(--ink); }
.rail button svg { width: calc(var(--u) * 22); height: calc(var(--u) * 22); flex: none; }
.rail button span { font-size: max(12px, calc(var(--u) * 14.5)); opacity: 0; transition: opacity .2s; }
.rail:hover button span, .rail:has(:focus-visible) button span { opacity: 1; }
.dot { position: absolute; left: calc(var(--u) * 28); top: calc(var(--u) * 13); width: calc(var(--u) * 7); height: calc(var(--u) * 7); border-radius: 50%; background: #ff9a3d; }

.layers { position: absolute; z-index: 5; left: calc(100% - calc(var(--u) * 183)); top: calc(var(--u) * 456); display: flex; flex-direction: column; align-items: flex-start; gap: calc(var(--u) * 11); animation: slide .42s .65s var(--ease) backwards; }
.layers button { display: flex; align-items: center; gap: calc(var(--u) * 10); height: calc(var(--u) * 37); padding: 0 calc(var(--u) * 17) 0 calc(var(--u) * 14); border-radius: calc(var(--u) * 19); background: rgba(31, 20, 10, .84); border: 1px solid var(--line); backdrop-filter: blur(12px); font-size: max(12px, calc(var(--u) * 15)); font-weight: 500; white-space: nowrap; transition: background .25s, color .25s; }
.layers button:hover { background: rgba(45, 29, 14, .92); }
.layers button[aria-pressed="true"] { background: var(--accent); color: var(--ink); }
.layers svg { width: calc(var(--u) * 18); height: calc(var(--u) * 18); }

.top { position: absolute; z-index: 7; left: 0; right: 0; top: 0; height: 0; }
.brand { position: absolute; left: calc(var(--u) * 417); top: calc(var(--u) * 20); display: flex; align-items: center; gap: calc(var(--u) * 28); animation: rise .45s .12s var(--ease) backwards; }
.logo { display: flex; align-items: center; gap: calc(var(--u) * 10); font-size: calc(var(--u) * 31); font-weight: 500; letter-spacing: -.02em; line-height: 1.2; }
.logo svg { width: calc(var(--u) * 38); height: calc(var(--u) * 38); }
.search { position: relative; width: calc(var(--u) * 389); }
.search label { display: flex; align-items: center; gap: calc(var(--u) * 13); height: calc(var(--u) * 46); padding: 0 calc(var(--u) * 19); border-radius: calc(var(--u) * 23); background: var(--card); border: 1px solid var(--line); backdrop-filter: blur(14px); font-size: max(12px, calc(var(--u) * 15)); transition: border-color .25s; }
.search label:focus-within { border-color: var(--accent); }
.search svg { width: calc(var(--u) * 19); height: calc(var(--u) * 19); flex: none; }
.search input { width: 100%; outline: 0; }
.search input::placeholder { color: #cdbca4; opacity: 1; }
.hits { position: absolute; left: 0; right: 0; top: calc(100% + 8px); padding: 6px; border-radius: calc(var(--u) * 18); background: #24170b; border: 1px solid var(--line-strong); }
.hits button, .hits p { display: flex; justify-content: space-between; width: 100%; padding: 9px 12px; border-radius: 11px; font-size: max(12px, calc(var(--u) * 13.5)); text-align: left; }
.hits button:hover, .hits li:first-child button { background: rgba(255, 232, 200, .1); }
.hits small { font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); }
.side { position: absolute; right: calc(var(--u) * 23); top: calc(var(--u) * 15); display: flex; align-items: center; gap: calc(var(--u) * 14); animation: rise .45s .12s var(--ease) backwards; }
.lang { display: flex; padding: calc(var(--u) * 4); border-radius: calc(var(--u) * 20); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); }
.lang button { height: calc(var(--u) * 30); padding: 0 calc(var(--u) * 9); border-radius: calc(var(--u) * 15); font-size: max(12px, calc(var(--u) * 12.5)); font-weight: 500; white-space: nowrap; }
.lang button[aria-pressed="true"] { background: rgba(255, 232, 200, .16); }
.bell { position: relative; display: grid; place-items: center; width: calc(var(--u) * 50); height: calc(var(--u) * 50); border-radius: 50%; background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); }
.bell svg { width: calc(var(--u) * 21); height: calc(var(--u) * 21); }
.bell .dot { left: calc(var(--u) * 26); top: calc(var(--u) * 12); width: calc(var(--u) * 8); height: calc(var(--u) * 8); }
.me { display: flex; align-items: center; gap: calc(var(--u) * 11); height: calc(var(--u) * 54); padding: 0 calc(var(--u) * 24) 0 calc(var(--u) * 8); border-radius: calc(var(--u) * 27); background: var(--pill); border: 1px solid var(--line); backdrop-filter: blur(14px); white-space: nowrap; }
.me b { display: block; font-size: max(13px, calc(var(--u) * 15.5)); font-weight: 500; }
.me small { font-size: max(12px, calc(var(--u) * 13.5)); color: #cdbca4; }
.face { flex: none; width: calc(var(--u) * 42); height: calc(var(--u) * 42); position: relative; display: block; overflow: hidden; border-radius: 50%; box-shadow: 0 0 0 calc(var(--u) * 1.5) var(--accent-deep); }

.face img { position: absolute; left: var(--x); top: var(--y); width: var(--zoom); height: var(--zoom); max-width: none; filter: sepia(.6) saturate(1.2) brightness(.94); }

.card { position: absolute; background: var(--card); border: 1px solid var(--line); border-radius: calc(var(--u) * 20); backdrop-filter: blur(18px) saturate(1.15); box-shadow: 0 calc(var(--u) * 18) calc(var(--u) * 40) rgba(12, 6, 1, .35); transition: transform .5s var(--ease), opacity .3s, border-color .3s, visibility 0s; animation: rise .45s var(--d, .12s) var(--ease) backwards; }
.card:has(.panel) { z-index: 8; }
.card.focus { border-color: var(--accent); }
.away .card { opacity: 0; visibility: hidden; transition: transform .5s var(--ease), opacity .3s, visibility 0s .5s; }
.away .left { transform: translateX(calc(var(--u) * -120)); }
.away .low { transform: translateY(calc(var(--u) * 90)); }
h2 { font-size: max(16px, calc(var(--u) * 21)); font-weight: 500; letter-spacing: -.01em; line-height: 1.22; }
.note { margin-top: calc(var(--u) * 3); font-size: max(12px, calc(var(--u) * 13)); color: var(--muted); }
.icon { display: grid; place-items: center; flex: none; width: calc(var(--u) * 38); height: calc(var(--u) * 38); border-radius: calc(var(--u) * 11); background: rgba(255, 232, 200, .06); border: 1px solid var(--line); transition: background .25s; }
.icon:hover { background: rgba(255, 232, 200, .14); }
.icon svg { width: calc(var(--u) * 17); height: calc(var(--u) * 17); }
.chip { display: inline-flex; align-items: center; height: calc(var(--u) * 20); padding: 0 calc(var(--u) * 8); border-radius: calc(var(--u) * 10); background: var(--accent); color: var(--ink); font-size: max(12px, calc(var(--u) * 11.5)); font-weight: 600; white-space: nowrap; }

.pop { position: relative; display: flex; flex: none; }
.panel { position: absolute; z-index: 9; top: calc(100% + 8px); right: 0; width: max-content; max-width: calc(var(--u) * 230); padding: 6px; border-radius: 14px; background: #2a1b0d; border: 1px solid var(--line-strong); box-shadow: 0 calc(var(--u) * 16) calc(var(--u) * 36) rgba(10, 5, 0, .5); font-size: max(12px, calc(var(--u) * 13)); font-weight: 400; line-height: 1.45; text-align: left; white-space: normal; animation: pop .18s var(--ease); }
.panel.up { top: auto; bottom: calc(100% + 8px); }
.panel > p { padding: 6px 8px; }
.panel li + li { border-top: 1px solid var(--line); }
.panel li button { display: flex; align-items: center; justify-content: space-between; gap: 18px; width: 100%; padding: 9px 10px; border-radius: 9px; white-space: nowrap; }
.panel li button:hover { background: rgba(255, 232, 200, .1); }
.panel li svg { width: 14px; height: 14px; color: var(--accent); }
.bellpop .panel { max-width: 270px; width: 270px; }
.bellpop .panel h2 { padding: 8px 8px 2px; font-size: 15px; }
.bellpop .panel li { padding: 9px 8px; }

.harvest { left: calc(var(--u) * 27); top: calc(var(--u) * 86); width: calc(var(--u) * 470); height: calc(var(--u) * 352); padding: calc(var(--u) * 12) calc(var(--u) * 16) calc(var(--u) * 12); }
.head { display: flex; align-items: center; justify-content: space-between; gap: calc(var(--u) * 10); }
.harvest .head { padding: 0 calc(var(--u) * 7); }
.tiles { display: grid; grid-template-columns: 1fr 1fr; gap: calc(var(--u) * 11) calc(var(--u) * 13); margin-top: calc(var(--u) * 6); }
.tile { display: flex; flex-direction: column; height: calc(var(--u) * 136); padding: calc(var(--u) * 10) calc(var(--u) * 14); border-radius: calc(var(--u) * 14); background: var(--tile); border: 1px solid rgba(255, 226, 190, .07); min-width: 0; }
.tile .label { display: flex; align-items: center; justify-content: space-between; font-size: max(12px, calc(var(--u) * 13.5)); color: rgba(246, 234, 216, .84); white-space: nowrap; }
.i { display: grid; place-items: center; width: calc(var(--u) * 18); height: calc(var(--u) * 18); border-radius: 50%; background: rgba(255, 232, 200, .12); font-size: max(12px, calc(var(--u) * 11)); font-weight: 600; line-height: 1; }
.i:hover { background: rgba(255, 232, 200, .26); }
.value { display: flex; align-items: center; justify-content: space-between; margin-top: calc(var(--u) * 1); }
.value b { white-space: nowrap; font-size: calc(var(--u) * 26); font-weight: 500; line-height: 1.16; font-variant-numeric: tabular-nums; }
.value small { margin-left: calc(var(--u) * 4); font-size: calc(var(--u) * 16); font-weight: 400; }
.months small { font-size: inherit; }
.tile .plot { animation: wipe .8s .55s var(--ease) backwards; margin-top: auto; width: 100%; height: calc(var(--u) * 48); overflow: visible; }
.limit { display: flex; align-items: center; margin: calc(var(--u) * 5) 0 calc(var(--u) * -9); }
.limit .chip { height: calc(var(--u) * 17); background: var(--text); font-size: max(12px, calc(var(--u) * 11)); }
.limit::after { content: ""; flex: 1; border-top: 1px dashed rgba(246, 234, 216, .35); }
.gauge { position: relative; flex: 1; display: grid; grid-template-columns: minmax(0, 1fr); justify-items: center; align-items: end; }
.gauge svg { width: min(100%, calc(var(--u) * 176)); aspect-ratio: 182 / 86; }
.gauge line { animation: fade .3s calc(.55s + var(--n) * 18ms) backwards; }
.gauge b { position: absolute; bottom: calc(var(--u) * 6); font-size: calc(var(--u) * 25); font-weight: 500; font-variant-numeric: tabular-nums; }

.job { left: calc(var(--u) * 27); top: calc(var(--u) * 450); width: calc(var(--u) * 470); height: calc(var(--u) * 150); padding: calc(var(--u) * 17) calc(var(--u) * 24); }
.job .head { align-items: flex-start; }
.job .code { font-size: max(12px, calc(var(--u) * 13.5)); color: rgba(246, 234, 216, .8); }
.job h2 { margin-top: calc(var(--u) * 2); font-size: max(14px, calc(var(--u) * 17.5)); }
.lead { display: flex; align-items: center; gap: calc(var(--u) * 10); font-size: max(12px, calc(var(--u) * 12.5)); color: rgba(246, 234, 216, .8); white-space: nowrap; }
.lead b { display: block; font-size: max(12px, calc(var(--u) * 13.5)); font-weight: 500; color: var(--text); }
.lead .face { width: calc(var(--u) * 34); height: calc(var(--u) * 34); }
.lead .icon { width: calc(var(--u) * 34); height: calc(var(--u) * 34); font-size: max(13px, calc(var(--u) * 14)); font-weight: 600; }
.lead .pop { margin-left: calc(var(--u) * 14); }
.steps { display: flex; justify-content: space-between; margin-top: calc(var(--u) * 20); font-size: max(12px, calc(var(--u) * 12.5)); font-variant-numeric: tabular-nums; }
.segments { display: grid; grid-template-columns: repeat(4, 1fr); gap: calc(var(--u) * 7); margin-top: calc(var(--u) * 9); }
.segments i { height: calc(var(--u) * 27); border-radius: calc(var(--u) * 6); background: linear-gradient(160deg, #f8c574, #e9a043) no-repeat 0 0 / 0 100%, rgba(255, 232, 200, .1); transition: background-size .5s var(--ease); }
.segments i.full { background-size: 100% 100%, auto; }

.messages { left: calc(var(--u) * 27); top: calc(var(--u) * 612); bottom: calc(var(--u) * 36); width: calc(var(--u) * 470); padding: calc(var(--u) * 17) calc(var(--u) * 24) calc(var(--u) * 8); display: flex; flex-direction: column; }
.link { font-size: max(12px, calc(var(--u) * 13)); white-space: nowrap; }
.link:hover { color: var(--accent); }
.feed { flex: 1; display: flex; flex-direction: column; margin-top: calc(var(--u) * 4); }
.feed li { flex: 1; display: flex; align-items: center; gap: calc(var(--u) * 14); min-height: calc(var(--u) * 60); }
.feed li + li { border-top: 1px solid var(--line); }
.card .fresh { animation: rise .45s var(--ease); }
.feed div { flex: 1; min-width: 0; }
.feed b { font-size: max(13px, calc(var(--u) * 14.5)); font-weight: 500; }
.feed p { margin-top: calc(var(--u) * 2); font-size: max(12px, calc(var(--u) * 13)); line-height: 1.35; color: rgba(246, 234, 216, .8); text-wrap: balance; }
.feed time { align-self: flex-start; margin-top: calc(var(--u) * 11); font-size: max(12px, calc(var(--u) * 12.5)); color: var(--muted); white-space: nowrap; }

.planted { left: calc(var(--u) * 512); bottom: calc(var(--u) * 36); width: calc(var(--u) * 340); height: calc(var(--u) * 278); padding: calc(var(--u) * 17) calc(var(--u) * 23); }
.share { display: flex; align-items: center; gap: calc(var(--u) * 14); margin-top: calc(var(--u) * 12); }
.ring { position: relative; flex: none; width: calc(var(--u) * 184); height: calc(var(--u) * 184); display: grid; place-content: center; text-align: center; }
.ring svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.ring b { font-size: calc(var(--u) * 24); font-weight: 500; line-height: 1.2; font-variant-numeric: tabular-nums; }
.ring small { font-size: max(12px, calc(var(--u) * 12.5)); }
.arc { transition: opacity .25s; animation: sweep .8s .7s var(--ease) backwards; }
.legend { display: grid; gap: calc(var(--u) * 13); }
.legend button { text-align: left; font-size: max(12px, calc(var(--u) * 13.5)); white-space: nowrap; transition: opacity .25s; }
.legend i { display: inline-block; width: calc(var(--u) * 8); height: calc(var(--u) * 8); margin-right: calc(var(--u) * 8); border-radius: 50%; background: var(--c); }
.legend b { display: block; font-size: max(17px, calc(var(--u) * 21)); font-weight: 500; line-height: 1.2; }
.legend button:hover { color: var(--accent); }
.legend .off { opacity: .62; }

.orders { left: calc(var(--u) * 867); right: calc(var(--u) * 23); bottom: calc(var(--u) * 36); height: calc(var(--u) * 278); padding: calc(var(--u) * 17) calc(var(--u) * 22); display: flex; flex-direction: column; }
.orders .head { align-items: flex-start; }
.tools { display: flex; gap: calc(var(--u) * 10); }
.range { width: auto; display: flex; align-items: center; gap: calc(var(--u) * 10); padding: 0 calc(var(--u) * 14); font-size: max(12px, calc(var(--u) * 13.5)); white-space: nowrap; }
.range svg { width: calc(var(--u) * 14); height: calc(var(--u) * 14); }
.icon.set { background: var(--accent); color: var(--ink); }
.chart { flex: 1; display: grid; grid-template: 1fr auto / calc(var(--u) * 42) minmax(0, 1fr); margin-top: calc(var(--u) * 18); }
.axis { display: flex; flex-direction: column; justify-content: space-between; margin: calc(var(--u) * -7) 0; font-size: max(12px, calc(var(--u) * 11.5)); color: rgba(246, 234, 216, .84); font-variant-numeric: tabular-nums; }
.bars { position: relative; display: flex; gap: calc(var(--u) * 11); padding: 0 calc(var(--u) * 6); }
.bars button { position: relative; flex: 1; height: 100%; }
.bars button i { position: absolute; left: 0; right: 0; bottom: 0; height: var(--h); border-radius: calc(var(--u) * 4) calc(var(--u) * 4) calc(var(--u) * 2) calc(var(--u) * 2); background: linear-gradient(rgba(214, 160, 92, .95), rgba(150, 100, 48, .75)); transform-origin: 50% 100%; transition: height .5s var(--ease); animation: grow .6s calc(.7s + var(--n) * 30ms) var(--ease) backwards; }
.bars button.on i { background: linear-gradient(#ffd089, #f0a545); box-shadow: 0 0 calc(var(--u) * 18) rgba(242, 178, 92, .35); }
.bars button.on i::after { content: ""; position: absolute; left: 50%; top: calc(var(--u) * -6); width: calc(var(--u) * 12); height: calc(var(--u) * 12); margin-left: calc(var(--u) * -6); border-radius: 50%; background: #fff; }
.tip { position: absolute; z-index: 1; left: var(--x); bottom: calc(var(--y) + calc(var(--u) * 14)); transform: translateX(-50%); padding: calc(var(--u) * 5) calc(var(--u) * 11); border-radius: calc(var(--u) * 14); background: rgba(58, 38, 18, .95); border: 1px solid rgba(242, 178, 92, .35); font-size: max(12px, calc(var(--u) * 13)); font-weight: 500; white-space: nowrap; pointer-events: none; transition: left .25s var(--ease), bottom .25s var(--ease); animation: fade .3s 1.35s backwards; }
.months { grid-column: 2; display: flex; gap: calc(var(--u) * 11); padding: calc(var(--u) * 7) calc(var(--u) * 6) 0; font-size: max(12px, calc(var(--u) * 12)); }
.months span { flex: 1; min-width: 0; display: flex; justify-content: center; white-space: nowrap; }

dialog { width: min(520px, calc(100vw - 32px)); max-height: calc(100vh - 48px); margin: auto; padding: 22px 24px; border-radius: 20px; border: 1px solid var(--line-strong); background: #24170b; color: var(--text); overflow: auto; }
dialog[open] { animation: pop .25s var(--ease); }
dialog::backdrop { background: rgba(20, 10, 3, .62); }
dialog .head { margin-bottom: 10px; }
dialog h2 { font-size: 21px; }
dialog .x { position: static; width: 34px; height: 34px; background: rgba(255, 232, 200, .1); }
dialog table { width: 100%; border-collapse: collapse; font-size: 14px; font-variant-numeric: tabular-nums; }
dialog th { font-weight: 400; font-size: 13px; color: var(--muted); }
dialog th, dialog td { padding: 12px 0; text-align: right; border-bottom: 1px solid var(--line); }
dialog tr > :first-child { text-align: left; }
dialog tbody tr:last-child td { border: 0; }

@keyframes rise { from { opacity: 0; transform: translateY(calc(var(--u) * 14)); filter: blur(6px); } }
@keyframes slide { from { opacity: 0; translate: calc(var(--u) * 14) 0; } }
@keyframes arrive { from { opacity: 0; transform: scale(1.03); } }
@keyframes pop { from { opacity: 0; scale: .96; } }
@keyframes fade { from { opacity: 0; } }
@keyframes trace { from { stroke-dashoffset: 1; opacity: 0; } }
@keyframes wipe { from { clip-path: inset(-10px 100% -10px -10px); } to { clip-path: inset(-10px); } }
@keyframes sweep { from { stroke-dasharray: 0 200; opacity: 0; } }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes pulse { from { transform: scale(.6); opacity: 1; } to { transform: scale(1.35); opacity: 0; } }
@keyframes drift { from { translate: -6% -3%; } to { translate: 9% 5%; } }

@media (max-width: 1100px), (max-aspect-ratio: 11/10) {
  :root { --u: calc(min(100vw, 520px) / 430); }
  .farm { display: grid; grid-template-columns: minmax(0, 1fr); align-content: start; gap: 12px; padding: 0 12px 24px; }
  .map { position: relative; inset: auto; height: 490px; margin: 0 -12px; border-radius: 0 0 20px 20px; }
  .world { left: 50%; width: max(100cqw, calc(125cqh * 1800 / 1134)); translate: -44.2% 0; }
  .card, .away .card { position: relative; inset: auto; width: auto; height: auto; opacity: 1; visibility: visible; transform: none; }
  .brand { left: 12px; top: 15px; }
  .search { display: none; }
  .side { right: 12px; top: 13px; gap: 8px; }
  .side .bell { width: 42px; height: 42px; }
  .bell .dot { left: 23px; top: 9px; }
  .me { height: auto; padding: 0; background: none; border: 0; backdrop-filter: none; }
  .me .face { width: 40px; height: 40px; }
  .me > span:last-child { display: none; }
  .rail, .rail:hover, .rail:has(:focus-visible) { position: absolute; top: auto; bottom: 14px; right: 50%; translate: 50% 0; width: auto; padding: 5px; animation: none; }
  .rail ul { display: flex; }
  .rail button { width: 46px; height: 46px; padding: 0; justify-content: center; }
  .rail .thumb { right: auto; width: 46px; height: 46px; transform: translateX(calc(var(--at) * 100%)); }
  .rail button span { display: none; }
  .layers { left: 12px; top: auto; bottom: 84px; flex-direction: row; }
  .pin.far, .pin.wide { display: none; }
  .map > .sheet { z-index: 9; left: 50%; bottom: 12px; margin-left: calc(min(300px, 86vw) / -2); width: min(300px, 86vw); }
  .harvest, .job, .planted, .orders { padding: 16px 20px; }
  .harvest { padding: 14px; }
  .tile { height: calc(var(--u) * 146); padding: calc(var(--u) * 10) calc(var(--u) * 12); }
  .value b { font-size: calc(var(--u) * 24); }
  .value small { font-size: calc(var(--u) * 14); margin-left: calc(var(--u) * 3); }
  .value .chip { padding: 0 calc(var(--u) * 7); }
  .job .head { flex-wrap: wrap; }
  .job .title { width: 100%; }
  .lead { width: 100%; }
  .lead .pop { margin-left: auto; }
  .steps { margin-top: 16px; }
  .share { justify-content: center; gap: calc(var(--u) * 24); }
  .ring { width: calc(var(--u) * 216); height: calc(var(--u) * 216); margin-bottom: calc(var(--u) * -20); }
  .orders { min-height: 298px; }
  .orders .tools .pop:not(.rangepop) { display: none; }
  .bars, .months { gap: calc(var(--u) * 6); }
  .months small { display: none; }
  .map:has(> .sheet) :is(.layers, .rail, .pin.open .tag) { visibility: hidden; }
  .messages { padding: 16px 22px 10px; }
  .feed li { min-height: 62px; }
  .tile:nth-child(odd) .panel { right: calc(var(--u) * -70); }
}
@media (min-width: 620px) and (max-width: 1100px), (min-width: 620px) and (max-aspect-ratio: 11/10) {
  :root { --u: calc(min(100vw, 1100px) / 1000); }
  .farm { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; padding: 0 20px 24px; }
  .map { grid-column: 1 / -1; height: max(460px, 46vh); margin: 0 -20px; }
  .world { width: max(100cqw, calc(112cqh * 1800 / 1134)); translate: -50% 0; }
  .brand { left: 20px; }
  .side { right: 20px; }
  .layers { left: 20px; bottom: 88px; }
  .harvest { grid-row: 2 / span 2; display: flex; flex-direction: column; }
  .tiles { flex: 1; }
  .tile { height: auto; min-height: 132px; padding: 10px 12px; }
  .tile .plot { height: 72px; }
  .value .chip { padding: 0 6px; }
  .orders { grid-column: 1 / -1; min-height: 320px; }
  .orders .tools .pop:not(.rangepop) { display: flex; }
  .messages { grid-column: 1 / -1; }
  .share { height: 190px; }
  .ring { width: 184px; height: 184px; margin: 0; }
  .months small { display: inline; }
  .logo { font-size: 28px; }
  .logo svg { width: 36px; height: 36px; }
  .value b, .gauge b { font-size: 21px; }
  .value small { font-size: 13px; margin-left: 3px; }
  .ring b { font-size: 22px; }
  .face { width: 40px; height: 40px; }
  .lead .face, .lead .icon { width: 34px; height: 34px; }
  .icon { width: 36px; height: 36px; border-radius: 10px; }
  .icon svg { width: 16px; height: 16px; }
  .range { width: auto; padding: 0 12px; }
  .i { width: 18px; height: 18px; }
  .tag { height: 32px; padding: 0 14px 0 12px; border-radius: 16px; }
  .layers button { height: 36px; padding: 0 15px 0 12px; border-radius: 18px; }
  .lang button { height: 30px; padding: 0 9px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
```

## Map
- **Layout:** full window, behind everything. Drawing coordinates are 1800×1134 over the plate.
- **Style:** the photo goes through an SVG colour matrix: rows `.82 .46 -.16 0 -.12`, `.32 .42 -.02 0 -.115`, `.1 .12 .14 0 -.05`, so greens turn rust and umber. A second copy, clipped to Yard 7, uses `1.15 1.05 .1 0 -.14`, `.55 .92 .05 0 -.15`, `.1 .26 .12 0 -.05` and glows gold. Three blurred cream ellipses (42% peak opacity) drift over it as mist, then a radial shade to `rgba(20,10,3,.5)` at the edges.
- **Content:**
  - Yard 7 outline: points (693,276) (813,247) (973,291) (1153,343) (733,567) (556,484) (630,372), corners rounded by a 34-unit curve, 2.4 stroke in `#ffedcf` at 90%.
  - Pins: a 15px dot, a 14px stem and a 33px tall pill above it with "Yard 7 · Ready". Yard 7 at (833,418) uses an amber dot with a cream ring and a pulse; Yard 3 at (1190,176) and Yard 5 at (628,204) use white dots and say "Growing". Yard 1 at (330,440) and Yard 9 at (1010,690) appear only in the Map view.
  - Layer buttons "Alpha acid" and "Moisture", 37px tall, stacked 183px from the right edge at y 456, `lucide Layers 18`.
- **Motion:** the plate fades in from scale 1.03 in 700ms. The outline draws itself in 900ms after 650ms. Mist moves 15% of its width over 34 to 46s and back. The pulse ring grows from .6 to 1.35 every 2.4s.

## Yard details
- **Layout:** 262px wide panel, 9px padding, radius 18px, opened beside its pin. On phones it sits 12px above the bottom of the map, 300px wide.
- **Style:** `#24170b`, 1px `rgba(255,226,190,.16)` border, shadow `0 22px 50px rgba(10,5,0,.45)`.
- **Content:** a 118px tall photo of hop cones with a status chip and a 28px round close button; "Yard 7 · Cascade" 15.5px/500; "4.2 ha · 118 rows" 12.5px in `#c0ab91`; "96%" 22px/500 with "ripe" in amber; a 5px bar; "Alpha acid 6.8%" and "Moisture 76%"; then one 38px button. Ready yards show "Start cutting" on amber, growing yards "Remind me at 95%" which toggles to "Reminder set", the cleared yard a plain note.
- **Motion:** opens in 200ms from scale .96. Closes with the button, Escape or a click elsewhere.

## Rail
- **Layout:** a vertical pill 63px wide, 7px padding, radius 31px, 15px from the right edge, top 106px. Six 51px tall buttons.
- **Style:** `rgba(31,20,10,.82)` with a 14px backdrop blur. The active button has an amber block with radius 20px behind it and a `#2b1a06` icon.
- **Content:** `lucide LayoutGrid, Map, Wheat, Users, MessageCircle, ChartNoAxesColumn` at 22px: Overview, Map, Harvest, Crews, Messages, Orders.
- **Motion:** on hover or keyboard focus the pill widens to 196px in 300ms and shows labels at 14.5px. The amber block slides to the chosen item in 300ms.
- Overview shows everything. Map sends the left cards 120px left and the lower cards 90px down while they fade out in 300ms, and adds two pins. The other four give their card an amber border; on phones they scroll to it.

## Header
- **Layout:** no bar. The logo starts at x 417, y 20. The search field follows after 28px (389×46px, radius 23px). The right group ends 23px from the edge.
- **Content:** a 38px amber tile with a hop cone, "Kilnrow" 31px/500 with -.02em tracking; the field "Search yards, hops, people" with `lucide Search 19`; the EN / 中文 switch; a 50px round bell with an orange dot; a 54px pill with a portrait, "Nora K." 15.5px/500 and "Farm manager" 13.5px.
- Typing lists up to 5 matches under the field. A yard opens on the map, a variety filters the chart, a person opens the messages. Enter takes the first match. The bell opens 2 alerts and clears its dot.
- **Motion:** rises 14px out of a 6px blur in 450ms after 120ms.

## Harvest card
- **Layout:** 470×352px at left 27px, top 86px, radius 20px. Four tiles in 2 columns, gaps 11px and 13px, each 136px tall with radius 14px.
- **Style:** card `rgba(31,20,10,.8)` with an 18px backdrop blur, 1px `rgba(255,226,190,.1)` border and shadow `0 18px 40px rgba(12,6,1,.35)`; tiles `rgba(255,232,200,.045)`.
- **Content:** title "This week's harvest" 21px/500 and a 38px button (`lucide Maximize2`) that opens the daily log table. Tiles: "Bales pressed" 312 with an area line; "Kilns lit" 6 with a dashed "Limit 8" line and ten lollipops; "Cut today" 2,840 kg with a dotted line; "First-grade cones" 91% on a half gauge of 34 ticks (radius 60 to 76). Labels 13.5px, figures 26px/500, chips 20px tall in amber with 11.5px/600 text. Each label ends with an 18px round "i" button that opens a one-sentence note.
- **Motion:** figures show their final values from the first frame. The line charts wipe in from the left in 800ms after 550ms and the gauge ticks fade in 18ms apart. When a figure changes later it counts to the new value in 800ms with a cubic ease-out.

## Job card
- **Layout:** 470×150px at left 27px, top 450px, padding 17px 24px.
- **Content:** "Job K-218" 13.5px, "Yard 7 · Cutting · Crew 2" 17.5px/500, a 34px portrait with "Crew lead" and "Abel R.", an "i" button, "Progress 25%" and "1 of 4", then four 27px tall blocks with radius 6px and 7px gaps, the first one filled.
- **Motion:** a block fills from the left in 500ms.

## Messages card
- **Layout:** 470px wide at left 27px, from y 612 to 36px above the bottom edge. Three rows, at least 60px each, split by 1px lines.
- **Content:** "Crew messages" 21px/500 and "View all" 13px, which opens a dialog with every message. Each row: a 42px round portrait with a 1.5px `#c98a3a` ring, name 14.5px/500, one sentence 13px, time 12.5px at the top right.
- **Motion:** a new message rises 14px in 450ms.

## Hops card
- **Layout:** 340×278px at left 512px, 36px above the bottom.
- **Content:** "Hops planted" 21px/500, "Share of land by variety" 13px. A 184px ring chart: three 270° arcs, 13px thick, radii 78, 60 and 42, in `#f2b25c`, `#c98a3a` and `#f6ead8`, over tracks at 9% cream; each arc covers its share of the track, so 48% fills just under half. "84" 24px/500 and "hectares" in the centre. The ring is 216px (scaled) on phones and a fixed 184px on tablets, so the word clears the inner arc. Legend: Cascade 48%, Fuggle 31%, Saaz 21% (names 13.5px, shares 21px/500).
- Clicking a legend entry filters the order chart by that variety and dims the other two arcs to 30%. A second click clears it.
- **Motion:** arcs sweep in over 800ms after 700ms.

## Orders card
- **Layout:** from left 867px to 23px from the right edge, 278px tall, 36px above the bottom.
- **Content:** "Brewery orders" 21px/500, "Bales booked per month" 13px. Tools: a "Next 12 mo" menu (12 or 6 months), a filter menu with the varieties, an "i" note. Axis 4.0k to 0 in nine steps at 11.5px. Twelve bars with 11px gaps, radius 4px on top, gradient `rgba(214,160,92,.95)` to `rgba(150,100,48,.75)`; the chosen bar `#ffd089` to `#f0a545` with a 12px white dot. The tooltip "Nov · 3.1k bales" sits 14px above it. With one variety chosen the axis tops out at 2.00k.
- **Motion:** bars grow from the bottom in 600ms, 30ms apart, after 700ms. Hover, focus or a tap moves the tooltip in 250ms.

## Language (EN / 中文)
- The switch sits left of the bell: two buttons in one pill, 30px tall, 12.5px/500, the active one at 16% cream. English by default. `?lang=zh` or `?lang=en` in the address wins, then `localStorage.lang` (read and written inside try/catch).
- All text lives in one object with both languages side by side. `t({ en, zh })` returns the active one and fills `{n}`-style slots; the brand is written once. Switching sets `<html lang>` to `en` or `zh-CN` and changes the page title. It replays no animation.
- If the user gives their own farm name, yards, people or photos, use those in place of the sample data. Redraw the yard points when the farm photo changes.
```js
const CONTENT = {
  brand: { en: "Kilnrow", zh: "Kilnrow" },
  defaultLang: "en",
  pageTitle: { en: "{brand} · Hop farm dashboard", zh: "{brand} · 酒花农场仪表盘" },
  images: {
    farm: "https://images.pexels.com/photos/31953699/pexels-photo-31953699.jpeg?auto=compress&cs=tinysrgb&w=2000",
    cones: "https://images.pexels.com/photos/41279853/pexels-photo-41279853.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=320",
  },
  people: {
    nora: { name: "Nora K.", face: [0.45, 0.2, 2], photo: "https://images.pexels.com/photos/33087038/pexels-photo-33087038.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    abel: { name: "Abel R.", face: [0.49, 0.36, 1.25], photo: "https://images.pexels.com/photos/34719253/pexels-photo-34719253.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    signe: { name: "Signe L.", face: [0.5, 0.4, 1.12], photo: "https://images.pexels.com/photos/36116893/pexels-photo-36116893.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
    tomas: { name: "Tomas W.", face: [0.72, 0.5, 1.2], photo: "https://images.pexels.com/photos/39206931/pexels-photo-39206931.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=240&h=240" },
  },
  header: {
    role: { en: "Farm manager", zh: "农场经理" },
    search: { en: "Search yards, hops, people", zh: "搜索地块、品种、人员" },
    noMatch: { en: "Nothing found. Try “Yard 7”.", zh: "没有找到，试试“7 号地”。" },
    alerts: { en: "Alerts", zh: "提醒" },
    language: { en: "Language", zh: "语言" },
    alertList: [
      { en: "Yard 7 reached picking ripeness overnight.", zh: "7 号地昨夜达到采收成熟度。" },
      { en: "Rain is due on Thursday from 14:00.", zh: "周四 14:00 起有雨。" },
    ],
  },
  views: {
    label: { en: "Views", zh: "视图" },
    overview: { en: "Overview", zh: "总览" },
    map: { en: "Map", zh: "地图" },
    harvest: { en: "Harvest", zh: "采收" },
    crews: { en: "Crews", zh: "班组" },
    messages: { en: "Messages", zh: "消息" },
    orders: { en: "Orders", zh: "订单" },
  },
  layers: {
    alpha: { en: "Alpha acid", zh: "α 酸" },
    moisture: { en: "Moisture", zh: "含水率" },
  },
  status: {
    ready: { en: "Ready", zh: "可采收" },
    cutting: { en: "Cutting", zh: "采收中" },
    growing: { en: "Growing", zh: "生长中" },
    resting: { en: "Cleared", zh: "已采完" },
  },
  hops: {
    cascade: { en: "Cascade", zh: "卡斯卡特" },
    fuggle: { en: "Fuggle", zh: "法格尔" },
    saaz: { en: "Saaz", zh: "萨兹" },
  },
  yards: [
    { id: 7, hop: "cascade", status: "ready", area: 4.2, rows: 118, ripe: 96, alpha: 6.8, moisture: 76 },
    { id: 3, hop: "fuggle", status: "growing", area: 6.5, rows: 164, ripe: 71, alpha: 4.1, moisture: 81 },
    { id: 5, hop: "saaz", status: "growing", area: 3.8, rows: 97, ripe: 64, alpha: 3.2, moisture: 83 },
    { id: 1, hop: "fuggle", status: "resting", area: 2.9, rows: 82, ripe: 100, alpha: 4.4, moisture: 74 },
    { id: 9, hop: "cascade", status: "growing", area: 7.1, rows: 186, ripe: 83, alpha: 6.1, moisture: 79 },
  ],
  yard: {
    name: { en: "Yard {n}", zh: "{n} 号地" },
    size: { en: "{area} ha · {rows} rows", zh: "{area} 公顷 · {rows} 行" },
    ripe: { en: "ripe", zh: "成熟度" },
    start: { en: "Start cutting", zh: "开始采收" },
    started: { en: "Crew 2 is cutting", zh: "2 组正在采收" },
    remind: { en: "Remind me at 95%", zh: "到 95% 时提醒我" },
    reminded: { en: "Reminder set", zh: "已设提醒" },
    done: { en: "Cleared on Monday", zh: "周一已采完" },
    close: { en: "Close", zh: "关闭" },
  },
  harvest: {
    title: { en: "This week’s harvest", zh: "本周采收" },
    open: { en: "Open the daily log", zh: "打开每日记录" },
    about: { en: "About this figure", zh: "指标说明" },
    bales: { label: { en: "Bales pressed", zh: "已压包数" }, chip: { en: "On pace", zh: "进度正常" }, note: { en: "Pressed since Monday. One bale weighs 90 kg.", zh: "周一以来的总数，每包 90 公斤。" } },
    kilns: { label: { en: "Kilns lit", zh: "烘干窑" }, chip: { en: "Drying", zh: "烘干中" }, limit: { en: "Limit 8", zh: "上限 8" }, note: { en: "Kilns drying right now, out of eight.", zh: "八座烘干窑中正在使用的数量。" } },
    today: { label: { en: "Cut today", zh: "今日采收" }, unit: { en: "kg", zh: "公斤" }, chip: { en: "Up 9%", zh: "+9%" }, note: { en: "Green weight, measured before drying.", zh: "烘干前的鲜重。" } },
    grade: { label: { en: "First-grade cones", zh: "一级花占比" }, note: { en: "Share of cones that passed this week’s checks.", zh: "本周检验合格的花所占比例。" } },
  },
  log: {
    title: { en: "Daily log", zh: "每日记录" },
    head: [{ en: "Day", zh: "日期" }, { en: "Cut", zh: "采收" }, { en: "Bales", zh: "包数" }, { en: "First grade", zh: "一级花" }],
    days: [
      { day: { en: "Monday", zh: "周一" }, cut: 3110, bales: 71, grade: 89 },
      { day: { en: "Tuesday", zh: "周二" }, cut: 3460, bales: 78, grade: 90 },
      { day: { en: "Wednesday", zh: "周三" }, cut: 3720, bales: 84, grade: 92 },
      { day: { en: "Thursday", zh: "周四" }, cut: 3390, bales: 79, grade: 91 },
    ],
  },
  job: {
    code: { en: "Job K-218", zh: "作业 K-218" },
    title: { en: "Yard 7 · Cutting · Crew 2", zh: "7 号地 · 采收 · 2 组" },
    lead: { en: "Crew lead", zh: "组长" },
    about: { en: "About this job", zh: "作业说明" },
    note: { en: "Four steps: rig, cut, dry, press. Start it from Yard 7 on the map.", zh: "共四步：搭架、采收、烘干、压包。在地图的 7 号地开始。" },
    progress: { en: "Progress {n}%", zh: "进度 {n}%" },
    steps: { en: "{n} of 4", zh: "第 {n} 步，共 4 步" },
  },
  messages: {
    title: { en: "Crew messages", zh: "班组消息" },
    all: { en: "View all", zh: "查看全部" },
    now: { en: "now", zh: "刚刚" },
    started: { en: "First bines are down on Yard 7.", zh: "7 号地第一批藤已割下。" },
    list: [
      { who: "abel", text: { en: "Rig is at Yard 7, blades checked.", zh: "机器已到 7 号地，刀片已检查。" }, time: { en: "12m ago", zh: "12 分钟前" } },
      { who: "signe", text: { en: "Kiln 4 is down to 10% moisture.", zh: "4 号窑含水率降到 10%。" }, time: { en: "38m ago", zh: "38 分钟前" } },
      { who: "tomas", text: { en: "Two pallets left for the brewery.", zh: "两托盘货已发往啤酒厂。" }, time: { en: "2h ago", zh: "2 小时前" } },
      { who: "signe", text: { en: "Swapped the burlap on the press.", zh: "压包机的麻布换好了。" }, time: { en: "4h ago", zh: "4 小时前" } },
      { who: "abel", text: { en: "Yard 1 is cleared and the wires are up.", zh: "1 号地已采完，挂线也收好了。" }, time: { en: "Monday", zh: "周一" } },
    ],
  },
  planted: {
    title: { en: "Hops planted", zh: "种植品种" },
    note: { en: "Share of land by variety", zh: "各品种占地比例" },
    total: 84,
    unit: { en: "hectares", zh: "公顷" },
    share: { cascade: 48, fuggle: 31, saaz: 21 },
  },
  orders: {
    title: { en: "Brewery orders", zh: "啤酒厂订单" },
    note: { en: "Bales booked per month", zh: "每月预订包数" },
    tip: { en: "{month} · {n}k bales", zh: "{month} · {n} 千包" },
    range12: { en: "Next 12 mo", zh: "未来 12 个月" },
    range6: { en: "Next 6 mo", zh: "未来 6 个月" },
    filter: { en: "Choose a variety", zh: "选择品种" },
    all: { en: "All varieties", zh: "全部品种" },
    about: { en: "About these orders", zh: "订单说明" },
    info: { en: "Signed orders only. Quotes are left out.", zh: "只统计已签订单，不含报价。" },
    months: [
      { en: "Sep", zh: "9月" }, { en: "Oct", zh: "10月" }, { en: "Nov", zh: "11月" }, { en: "Dec", zh: "12月" },
      { en: "Jan", zh: "1月" }, { en: "Feb", zh: "2月" }, { en: "Mar", zh: "3月" }, { en: "Apr", zh: "4月" },
      { en: "May", zh: "5月" }, { en: "Jun", zh: "6月" }, { en: "Jul", zh: "7月" }, { en: "Aug", zh: "8月" },
    ],
    data: {
      cascade: [1.0, 1.3, 1.5, 1.2, 0.9, 0.8, 1.0, 1.2, 1.4, 1.5, 1.3, 1.0],
      fuggle: [0.7, 0.8, 0.9, 0.8, 0.6, 0.5, 0.6, 0.7, 0.8, 0.8, 0.7, 0.6],
      saaz: [0.5, 0.6, 0.7, 0.5, 0.4, 0.4, 0.4, 0.5, 0.6, 0.6, 0.5, 0.4],
    },
  },
};
```

## Interaction
- "Start cutting" on Yard 7 updates the whole screen: the pin says "Cutting", bales count to 318, cut today to 3,090 kg, kilns to 7, first grade to 93% (800ms each), progress goes to 50% and "2 of 4", and a new crew message appears first. Reloading resets it.
- A layer button swaps every pin's status for that reading and tints each yard by strength: amber for alpha acid, cream for moisture. A second click turns it off.
- Menus and notes close on Escape or an outside click, and Escape returns focus to the button. Dialogs use the native `<dialog>` element.
- Focus is a 2px amber outline at 2px distance.

## Load
- 0ms map; 120ms header and harvest card; 150ms rail; 230ms job; 250ms hops; 270ms messages; 290ms orders; 400ms pins; 550 to 700ms charts; 650ms outline and layer buttons; 1350ms tooltip. Cards rise 14px out of a 6px blur over 450ms with `cubic-bezier(.22,1,.36,1)`.

## Responsive
- 1440: the reference layout. 1366 and 1280: the same layout scaled by `--u`, with text held at its floor sizes. 1920 and 2560: scaled up, and the orders card takes the extra width.
- 1100px wide and below, or any window narrower than 11:10, becomes a scrolling page with the map on top.
- 1024 and 768: the map is at least 460px tall; below it two columns with 14px gaps and 20px side margins. The harvest card spans two rows on the left, job and hops sit on the right, orders and messages take the full width.
- 390×844: `--u` becomes `min(100vw, 520px) / 430`. The map is 490px tall with 20px lower corners and shows Yards 7 and 5. The search field hides, the rail lies flat at the bottom of the map with 46px buttons, the layer buttons sit above it; both hide while yard details are open. Month labels shorten to one letter (numbers in Chinese). Cards stack with 12px margins and gaps: harvest, job, hops, orders, messages.

## Reduced motion / fallback
- With `prefers-reduced-motion`, every animation and transition is off (0ms), charts and figures show their final values at once and the mist stays still.
- If a photo fails, the `#1a0f06` background keeps all text readable because every label sits on its own dark surface.

## Design constraints
- Use only browns, creams and ambers from the stylesheet. No green, blue or red in the interface.
- Amber marks what is active, chosen or measured. Do not use it for plain text.
- No white cards and no opaque panels over the map except menus, dialogs and the yard details.
- Only font weights 400, 500 and 600.
- Do not add a page title bar, a footer, extra cards or copy that is not listed above.

## Acceptance check (1440×900 and 390×844)
- 1440: nothing scrolls. Three cards stack on the left, two sit at the bottom, and the gold field with its cream outline is fully visible between them.
- The outline follows the roads and crop rows of the photo and stays aligned at every window size.
- "Start cutting" changes the pin, three figures, the progress blocks and the message list together.
- The Map view hides all five cards and shows five pins.
- 390: logo, switch, bell and portrait fit in one row; the gold field is visible above the flat rail; no text is cut.
- Content: no real brands, logos or domains.
