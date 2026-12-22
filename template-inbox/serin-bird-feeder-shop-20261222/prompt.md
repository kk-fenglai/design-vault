# Prompt: Serin "serin" hanging bird feeder shop

Build a four-screen **product site for a fictional stoneware bird feeder, Serin**. The first screen shows a giant lowercase wordmark "serin" on warm paper, with four glazed feeders hanging from the ceiling on cords at different heights; one cord passes in front of the last letter. One wheel gesture moves one whole screen. The giant word of each screen slides in as 26 vertical slices, and the feeders swing when the pointer passes over them. Use React 19 with Tailwind CSS v4 and lucide-react for icons; all motion is CSS plus one `requestAnimationFrame` loop, with no animation library. Fonts: Inter, Inter Tight and Noto Sans SC from Google Fonts. With an EN / 中文 switch (English by default). Images are six transparent WebP renders in `./assets/`, described below; replace them with your own renders of the same framing if you do not have the files.

## Scene and scale
- Background #f6f1ec, ink #21170f. No other interface colors.
- Every element is absolutely placed in a reference frame: 1440×810 in landscape, 390×844 in portrait (portrait applies when the aspect ratio is at most 21/20 or the width is below 820px).
- Units: `--x` = viewport width / frame width, `--y` = viewport height / frame height, `--s` = the smaller of the two. Left positions use `--x`, top positions use `--y`, sizes and text use `--s`, giant words use `--x` (portrait: at most 1.3 × `--s`).
- The document never scrolls. `#stage` is a 100svh scroll container with mandatory vertical snap and four 100svh screens inside: `#serin`, `#shelter`, `#parts`, `#reserve`. It fills every window edge to edge.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Inter+Tight:wght@800&family=Inter:wght@400;600;700&family=Noto+Sans+SC:wght@400;600;700;900&display=swap`
All positions (`--l` left, `--t` top, `--b` bottom or baseline, `--w` width, `--fs` giant font size) are in this stylesheet:
```css
@import "tailwindcss";

:root {
  --paper: #f6f1ec;
  --ink: #21170f;
  --cream: #efe6da;
  --x: calc(100vw / 1440);
  --y: calc(100svh / 810);
  --s: min(100vw / 1440, 100svh / 810);
  --head: "Inter Tight", "Noto Sans SC", sans-serif;
}
html, body { margin: 0; height: 100%; overflow: hidden; background: var(--paper); color: var(--ink); }
body { font-family: "Inter", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
#stage { height: 100vh; height: 100svh; overflow: hidden auto; scroll-snap-type: y mandatory; scrollbar-width: none; overscroll-behavior: contain; }
#stage::-webkit-scrollbar { display: none; }
.screen { position: relative; height: 100vh; height: 100svh; overflow: hidden; scroll-snap-align: start; scroll-snap-stop: always; }
:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
#stage:focus-visible { outline: none; }

.at { position: absolute; left: calc(var(--l) * var(--x)); top: calc(var(--t) * var(--y)); }
.copy { width: calc(var(--w) * var(--s)); font-size: max(13px, 17 * var(--s)); line-height: 1.53; }
.copy p + p { margin-top: calc(22 * var(--s)); }
.btn { display: inline-flex; align-items: center; justify-content: space-between; box-sizing: border-box;
  min-width: calc(178 * var(--s)); height: max(44px, 48 * var(--s)); padding: 0 max(16px, 18 * var(--s)); gap: max(20px, 28 * var(--s));
  border: 1.5px solid var(--ink); font-size: max(15px, 18 * var(--s)); font-weight: 700; letter-spacing: -.01em; white-space: nowrap;
  cursor: pointer; transition: background .25s, color .25s; }
.btn svg, .cue svg { width: max(16px, 18 * var(--s)); height: auto; }
.btn:hover, .btn[data-done="true"] { background: var(--ink); color: var(--paper); }
.tap { font-size: max(13px, 17 * var(--s)); }

.word { position: absolute; left: calc(var(--l) * var(--x)); top: calc(var(--b) * var(--y) - var(--fs) * 1.05); font-family: var(--head);
  font-size: var(--fs); font-weight: 800; line-height: 1.16; letter-spacing: -.032em; white-space: nowrap; clip-path: inset(0 -3% 0 -3%); }
.word.brand, #reserve .word { letter-spacing: -.016em; }
.word .ghost { visibility: hidden; }
.on .word .ghost { visibility: visible; transition: visibility 0s 1.1s; }
.slice { position: absolute; inset: 0; clip-path: inset(0 calc(100% - (var(--i) + 1) * 3.8462% - .5%) 0 calc(var(--i) * 3.8462%));
  transform: translateY(105%); transition: transform .33s cubic-bezier(.6, 0, .8, .4); transition-delay: calc(var(--r) * .2s); }
.slice:first-of-type { clip-path: inset(0 calc(100% - 3.97%) 0 -4%); }
.slice:last-of-type { clip-path: inset(0 -4% 0 96.15%); }
.past .slice { transform: translateY(-105%); }
.on .slice { transform: none; visibility: hidden; transition: transform .45s cubic-bezier(.22, .8, .3, 1) calc(var(--r) * .26s + .35s), visibility 0s 1.1s; }
#serin.on .slice { transition-delay: calc(var(--r) * .26s), 1.1s; }

.exit { position: absolute; inset: 0; pointer-events: none; }
.hang { position: absolute; top: 0; left: calc(var(--l) * var(--x) - var(--w) * var(--s) / 2); width: calc(var(--w) * var(--s)); height: calc(var(--b) * var(--y));
  transform: rotate(var(--a, 0deg)); transform-origin: 50% 0; filter: blur(calc(var(--blur, 0) * var(--s))); }
.hang img, .hang svg { position: absolute; left: 0; bottom: 0; width: 100%; height: auto; display: block; max-width: none; }
.cord { position: absolute; left: 50%; top: -40px; width: calc(var(--w) * var(--s) * .024); bottom: calc(var(--w) * var(--s) * var(--ratio) * var(--cap)); transform: translateX(-50%);
  background: linear-gradient(90deg, rgba(33, 23, 15, .3), rgba(255, 255, 255, .22) 38%, rgba(33, 23, 15, .36)), repeating-linear-gradient(-32deg, rgba(33, 23, 15, .16) 0 1.5px, transparent 1.5px 4px), var(--c); }
.line { fill: none; stroke: var(--ink); stroke-linejoin: round; stroke-linecap: round; }
.line path { vector-effect: non-scaling-stroke; stroke-width: max(1.1px, 1.3 * var(--s)); }
.line .fill { fill: var(--paper); }
.hang .wire { position: absolute; left: 50%; top: -40px; width: max(5px, var(--w) * var(--s) * .022); bottom: calc(var(--w) * var(--s) * 1.1 * .985); transform: translateX(-50%); border: solid var(--ink); border-width: 0 max(1px, 1.2 * var(--s)); box-sizing: border-box; }
.glaze { opacity: 0; transition: opacity .45s; }
.glaze[data-on="true"] { opacity: 1; }

.spec { width: calc(var(--w) * var(--s)); font-size: max(12px, 16 * var(--s)); line-height: 1.5; }
.copy p { text-wrap: pretty; } .spec { text-wrap: balance; }
.spec::before { content: ""; position: absolute; left: calc(-13 * var(--s)); top: .62em; width: max(3px, 4 * var(--s)); height: max(3px, 4 * var(--s)); border-radius: 50%; background: var(--ink); }
.part { --k: var(--s); position: absolute; left: calc(980 * var(--x) + var(--dx) * var(--k)); top: calc(786 * var(--y) - var(--up) * var(--k)); display: flex; align-items: center; gap: calc(12 * var(--s)); font-size: max(12px, 15 * var(--s)); line-height: 1.3; white-space: nowrap; transform: translateY(-50%); }
.part::before { content: ""; width: calc(var(--w) * var(--k)); height: 1px; background: var(--ink); }
.swatch { width: max(44px, 40 * var(--s)); height: max(44px, 40 * var(--s)); padding: 0; border: 0; background: none; cursor: pointer; }
.swatch::before { content: ""; display: block; box-sizing: border-box; width: 78%; height: 78%; margin: 11%; border-radius: 50%; background: var(--c); border: 1px solid rgba(33, 23, 15, .35); outline: 1.5px solid transparent; outline-offset: 0; }
.swatch[aria-pressed="true"]::before { outline-color: var(--ink); outline-offset: 3px; }
[data-lang] { opacity: 1; text-decoration: none; text-underline-offset: .35em; text-decoration-thickness: 1.5px; }
[data-lang][aria-pressed="true"] { text-decoration-line: underline; }

@keyframes grow { from { transform: translateX(calc(50vw - var(--l) * var(--x) - 17.25%)) scale(.345); } to { transform: none; } }
@keyframes drop { from { translate: 0 -108%; } to { translate: 0 0; } }
@keyframes show { from { opacity: 0; } to { opacity: 1; } }
#serin .word { transform-origin: 0 calc(var(--fs) * 1.05); animation: grow .75s cubic-bezier(.65, 0, .35, 1) .45s both; }
#serin .hang { animation: drop .75s cubic-bezier(.33, 1, .68, 1) calc(.55s + var(--n) * .09s) both; }
.late { animation: show .35s linear .8s both; }

.lang { right: calc(60 * var(--x)); top: calc(33 * var(--y)); } .title { font-size: max(24px, 46 * var(--s)); }
.logo { --l: 60; --t: 38; } .links { --l: 144; --t: 33; }
#serin .word { --l: 48; --b: 424; --fs: calc(301 * var(--x)); }
#serin .h-sand { --l: 1068; --b: 322; --w: 262; } #serin .h-coral { --l: 1262; --b: 648; --w: 300; }
#serin .h-umber { --l: 884; --b: 512; --w: 296; } #serin .h-clay { --l: 700; --b: 792; --w: 344; }
#serin .price { --l: 58; --t: 505; } #serin .copy { --l: 190; --t: 508; --w: 308; } #serin .btn { --l: 190; --t: 664; } #serin .cue { --t: 738; left: auto; right: calc(60 * var(--x)); }
#shelter .word { --l: 36; --b: 756; --fs: calc(330 * var(--x)); }
#shelter .h-main { --l: 452; --b: 562; --w: 446; } #shelter .h-near { --l: 1010; --b: 128; --w: 280; --blur: 9; } #shelter .h-low { --l: 1420; --b: 892; --w: 430; --blur: 12; }
#shelter .copy { --l: 822; --t: 214; --w: 372; }
#parts .copy { --l: 133; --t: 168; --w: 430; } #parts .btn { --l: 133; --t: 332; } #parts .specs { --l: 133; --t: 492; }
#parts .s1 { --l: 147; --t: 540; --w: 160; } #parts .s2 { --l: 333; --t: 540; --w: 160; } #parts .s3 { --l: 538; --t: 540; --w: 160; }
#parts .s4 { --l: 147; --t: 640; --w: 160; } #parts .s5 { --l: 333; --t: 640; --w: 160; } #parts .s6 { --l: 538; --t: 640; --w: 160; }
#parts .h-parts { --l: 980; --b: 786; --w: 350; }
#reserve .head { --l: 108; --t: 122; } #reserve .btn { --l: 109; --t: 212; } #reserve .pick { --l: 109; --t: 312; } #reserve .swatches { --l: 104; --t: 336; gap: 4px; }
#reserve .h-line { --l: 846; --b: 452; --w: 262; } #reserve .h-photo { --l: 1236; --b: 684; --w: 344; }
#reserve .word { --l: 44; --b: 704; --fs: calc(294 * var(--x)); } #reserve .foot { --l: 60; --t: 764; }

@media (max-aspect-ratio: 21/20), (max-width: 819px) {
  :root { --x: calc(100vw / 390); --y: calc(100svh / 844); --s: min(100vw / 390, 100svh / 844); }
  .copy { font-size: max(13px, 15 * var(--s)); line-height: 1.47; }
  .copy p + p { margin-top: calc(12 * var(--s)); }
  .btn { min-width: calc(156 * var(--s)); height: 44px; font-size: max(14px, 16 * var(--s)); }
  .tap { font-size: max(13px, 14 * var(--s)); }
  .spec { font-size: max(12px, 13 * var(--s)); line-height: 1.4; } .copy p { text-wrap: pretty; } .spec { text-wrap: balance; }
.spec::before { left: -9px; }
  .part { --k: calc(.503 * var(--s)); left: calc(168 * var(--x) + var(--dx) * var(--k)); top: calc(446 * var(--y) - var(--up) * var(--k)); gap: 8px; font-size: max(12px, 13 * var(--s)); }
  #shelter .h-near, #shelter .h-low { display: none; }
  .hang { -webkit-mask-image: linear-gradient(transparent 52px, #000 84px); mask-image: linear-gradient(transparent 52px, #000 84px); }
  .lang { right: 20px; top: calc(18 * var(--y)); } .title { font-size: calc(27 * var(--s)); }
  .logo { --l: 20; --t: 22; } .links { --l: 58; --t: 18; }
  #serin .word { --l: 14; --b: 552; --fs: calc(156 * min(var(--x), 1.3 * var(--s))); }
  #serin .h-sand { --l: 280; --b: 172; --w: 88; } #serin .h-umber { --l: 206; --b: 300; --w: 126; }
  #serin .h-coral { --l: 332; --b: 408; --w: 106; } #serin .h-clay { --l: 100; --b: 424; --w: 160; }
  #serin .price { --l: 20; --t: 572; } #serin .copy { --l: 20; --t: 622; --w: 350; } #serin .btn { --l: 20; --t: 734; } #serin .cue { --t: 734; right: 20px; }
  #shelter .h-main { --l: 195; --b: 424; --w: 300; }
  #shelter .copy { --l: 20; --t: 450; --w: 350; } #shelter .word { --l: 12; --b: 794; --fs: calc(116.5 * min(var(--x), 1.3 * var(--s))); }
  #parts .h-parts { --l: 168; --b: 446; --w: 176; }
  #parts .copy { --l: 20; --t: 474; --w: 350; } #parts .btn { --l: 20; --t: 570; } #parts .specs { --l: 20; --t: 640; }
  #parts .s1 { --l: 30; --t: 682; --w: 104; } #parts .s2 { --l: 154; --t: 682; --w: 104; } #parts .s3 { --l: 274; --t: 682; --w: 104; }
  #parts .s4 { --l: 30; --t: 734; --w: 104; } #parts .s5 { --l: 154; --t: 734; --w: 104; } #parts .s6 { --l: 274; --t: 734; --w: 104; }
  #reserve .h-line { --l: 72; --b: 226; --w: 104; } #reserve .h-photo { --l: 240; --b: 412; --w: 248; }
  #reserve .head { --l: 20; --t: 440; } #reserve .btn { --l: 20; --t: 536; } #reserve .pick { --l: 20; --t: 486; }
  #reserve .swatches { --l: 16; --t: 252; flex-direction: column; gap: 0; } .swatch { width: max(32px, 42 * var(--s)); height: max(32px, 42 * var(--s)); }
  #reserve .word { --l: 12; --b: 756; --fs: calc(105 * min(var(--x), 1.3 * var(--s))); } #reserve .foot { --l: 20; --t: 796; }
}

html[lang="zh-CN"] .copy, html[lang="zh-CN"] .spec { line-height: 1.7; }
html[lang="zh-CN"] p, html[lang="zh-CN"] .spec { word-break: keep-all; line-break: strict; overflow-wrap: anywhere; text-wrap: pretty; }
html[lang="zh-CN"] .btn, html[lang="zh-CN"] .title { letter-spacing: 0; }
html[lang="zh-CN"] :is(#shelter, #reserve) .word { font-weight: 900; letter-spacing: -.03em; --fs: calc(258 * var(--x)); }
@media (max-aspect-ratio: 21/20), (max-width: 819px) { html[lang="zh-CN"] :is(#shelter, #reserve) .word { --fs: calc(93 * min(var(--x), 1.3 * var(--s))); } }

@media (prefers-reduced-motion: reduce) {
  .word .ghost { visibility: visible; }
  .slice, .on .slice, .past .slice { visibility: hidden; transition: none; }
  #serin .word, #serin .hang, .late { animation: none; }
  .glaze, .btn { transition: none; }
}
```

## Images
Six WebP files with transparent background, one object each, lit by a large soft light from the upper left, camera 7° above the horizon with a long lens.
- The object: an egg-shaped wheel-thrown stoneware bird feeder, wider at the bottom, 24 cm wide and 26 cm tall, matte speckled glaze, bare clay below a slightly wavy dip line at 82% of the height, a thin dark seam at 28% where the lid sits, a round door half as wide as the body with a rounded edge, mixed sunflower seed and millet behind it, a short round beech perch under the door, and a brass cap on top.
- `feeder-clay.webp` (720×792, door turned 16° to the right), `feeder-chalk.webp` (600×660, 14° to the left), `feeder-umber.webp` (640×704, 24° to the right), `feeder-coral.webp` (640×704, 18° to the left). Lit glaze colors, also used for cords and swatches: #ecb48c, #eae1cd, #8f7465, #ee9a76.
- `feeder-close.webp` (1000×1100): the chalk feeder, door turned 28° to the right.
- `feeder-parts.webp` (740×1540): the clay feeder taken apart on one vertical axis: brass cap with threaded rod and nut, lid with collar, empty body, bare clay tray full of seed, horizontal beech dowel.
- The brass cap starts 3% below the top edge of each feeder image and is centred, so the CSS cord ends inside it.

## Header
- **Layout:** one header above the stage, transparent, 0px tall wrapper, `z-20`. Logo left 60, links left 144, language switch right 60, all near top 33 (portrait: 20 / 58 / 20, top 18).
- **Style:** text 17px in ink (portrait 14px). No bar, no border.
- **Content:** logo is an egg silhouette 24×26 in ink with a 4.7-radius round hole in paper color. Links "Specs" → `#parts`, "Story" → `#shelter`, "Reserve" → `#reserve`, 28px apart, weight 400, underline on hover. Switch: "EN" and "中文", weight 700, 14px apart, the active one underlined 1.5px.
- **Motion:** opacity 0 → 1, 350ms, 800ms after load.

## Screen 1 · serin
- **Layout:** word left 48, baseline 424, 301px font size, tracking -0.016em (about 690px wide). Feeders by centre x / foot y / width: chalk 1068 / 322 / 262, umber 884 / 512 / 296, coral 1262 / 648 / 300, clay 700 / 792 / 344. Chalk and coral hang behind the word, umber and clay in front of it.
- **Style:** each feeder hangs on a twisted cord in its own glaze color, 2.4% of the feeder width, running past the top edge of the screen.
- **Content:** price "$148" at 58 / 505 (30px, 700, superscript dollar sign at half size). Paragraph at 190 / 508, 308px wide, 17px / 1.53: "Serin is a hanging bird feeder thrown in stoneware, with one wide round door, a lid that lifts off, and a beech perch sized for small birds." Button "Reserve yours" with `ArrowRight` 18 at 190 / 664: 48px tall, at least 178px wide, square corners, 1.5px ink border, 18px weight 700; hover fills ink with paper text in 250ms. Link "Scroll" with `ArrowDown` 16 60px from the right edge, top 738.
- **Motion:** see Load.

## Screen 2 · shelter
- **Layout:** word "shelter" left 36, baseline 756, 330px font size (about 1020px wide). Close-up feeder centre 452, foot 562, width 446, standing in front of the word. Two out-of-focus feeders: umber at 1010 / 128 / 280 blurred 9px and coral at 1420 / 892 / 430 blurred 12px, cut by the screen edges. Portrait hides these two.
- **Content:** two paragraphs at 822 / 214, 372px wide, 17px / 1.53, 22px apart: "We began with a hollow in an old tree: one round opening, a dry floor, and a roof that sheds the rain." and "Each body is thrown on the wheel in one piece, dipped in matte glaze down to the foot, then fired at 1,240 °C so that frost cannot crack it."
- **Motion:** the word slices in when the screen becomes active; all three feeders swing.

## Screen 3 · parts
- **Layout:** left half text, right half the exploded feeder, centre 980, foot 786, width 350.
- **Content:** paragraph at 133 / 168, 430px wide: "Serin comes apart by hand. Unscrew the brass hanger, lift the lid, and rinse the tray under the tap. Any piece can be replaced on its own." Button "Reserve yours" at 133 / 332. Label "Specs" (18px, 700) at 133 / 492. Six specs in three columns (147, 333, 538) and two rows (540, 640), 16px / 1.5, 160px wide, each with a 4px round bullet 13px to its left: "Holds 900 g of mixed seed", "Frost-proof stoneware", "24 cm wide, 26 cm tall", "Round door, 12 cm across", "Perch in solid beech", "3 m of waxed cotton cord". Five callouts, 15px, each after a 1px ink line that starts at the part: "Brass hanger", "Lid", "Body", "Seed tray", "Beech perch"; each is offset from the feeder's foot (980 / 786), right / up in `--s` units: 46 / 683, 146 / 562, 172 / 329, 112 / 110, 94 / 46, with lines 148, 48, 22, 82 and 100px long. Portrait keeps the callouts at 0.503 scale beside the feeder, whose centre moves to 168.
- **Motion:** the exploded feeder swings as one piece.

## Screen 4 · reserve
- **Layout:** word "reserve" left 44, baseline 704, 294px font size, tracking -0.016em. Line drawing of the feeder centre 846, foot 452, width 262. Photo feeder centre 1236, foot 684, width 344.
- **Content:** heading "Reserve yours for $148" (46px, 600, -0.025em) at 108 / 122. Button "Reserve now" at 109 / 212; after a click it reads "Reserved" and stays filled. Glaze picker: at 109 / 312 the label "Glaze" plus the current name, and at 104 / 336 four round 31px swatches Clay, Chalk, Umber, Coral in 40px buttons; the chosen one has a 1.5px ring 3px outside. Line at 60 / 764, 14px: "© 2026 Serin Stoneware. Fired in small batches." The line drawing is this exact SVG with a non-scaling 1.3px stroke, hanging on two 1.2px lines:
```html
<svg viewBox="0 0 220 242" className="line" aria-hidden="true">
  <path d="M98.9 5.5v13.5M121.1 5.5v13.5M98.9 5.5c0 2.6 22.2 2.6 22.2 0s-22.2-2.6-22.2 0M94 18.5c0 3.4 32 3.4 32 0" />
  <path d="M9.6 130.3Q9.6 126 10.0 121.2Q10.4 116.3 11.4 111.3Q12.3 106.4 13.8 101.5Q15.2 96.6 17.5 90.7Q19.8 84.7 22.1 79.8Q24.5 74.9 26.9 70.7Q29.3 66.4 32.0 62.1Q34.8 57.7 38.0 53.4Q41.2 49.1 45.0 44.8Q48.7 40.5 52.5 36.8Q56.4 33 60.3 29.9Q64.2 26.8 69.2 23.7Q74.1 20.6 79.7 20.2Q85.2 19.8 90.2 19.7Q95.3 19.6 105.7 19.6Q116 19.5 123.0 19.6Q130.1 19.7 136.8 19.9Q143.4 20.2 147.7 22.2Q151.9 24.2 157.8 28.6Q163.6 33 167.4 36.8Q171.3 40.5 174.6 44.2Q177.8 47.9 181.5 52.8Q185.2 57.7 187.9 62.1Q190.7 66.4 193.1 70.7Q195.5 74.9 197.8 79.8Q200.2 84.7 202.5 90.7Q204.8 96.6 206.2 101.5Q207.7 106.4 208.6 111.3Q209.6 116.3 210.0 121.2Q210.4 126 210.2 132.1Q210 138.2 209.2 143.1Q208.5 148 207.2 152.8Q206 157.7 204.2 162.6Q202.5 167.4 200.4 171.6Q198.4 175.8 195.4 180.6Q192.4 185.3 189.6 188.9Q186.8 192.5 183.6 195.9Q180.3 199.4 176.3 202.9Q172.3 206.3 167.4 209.5Q162.6 212.7 158.2 214.5Q153.8 216.3 146.8 218.1Q139.8 219.8 134.8 220.5Q129.7 221.2 123.9 221.6Q118.1 222 112.0 222.1Q105.9 222.1 100.0 221.8Q94 221.5 88.7 220.9Q83.3 220.3 78.8 219.4Q74.3 218.6 69.1 217.1Q63.9 215.5 58.8 213.1Q53.8 210.6 48.6 206.8Q43.5 202.9 39.9 199.4Q36.3 196 33.3 192.4Q30.3 188.9 27.4 184.8Q24.4 180.6 22.0 176.4Q19.7 172.2 17.6 167.4Q15.6 162.6 14.2 158.3Q12.9 154 11.9 149.2Q10.8 144.3 10.2 139.4Q9.7 134.6 9.6 130.3Z" />
  <path d="M27.7 69.1L28.1 70.3L31.8 71.5L38.6 72.7L48.6 73.7L61.3 74.6L76.2 75.3L92.7 75.7L110 75.8L127.3 75.7L143.8 75.3L158.7 74.6L171.4 73.7L181.4 72.7L188.2 71.5L191.9 70.3L192.3 69.1" />
  <path d="M25.7 180.2L26.1 183.2L29.8 186.1L36.8 188.8L47 191.3L60 193.4L75.3 195L92.2 195.9L110 196.3L127.8 195.9L144.7 195L160 193.4L173 191.3L183.2 188.8L190.2 186.1L193.9 183.2L194.3 180.2" />
  <path className="fill" d="M132.6 159.6Q133 153.7 132.2 147.7Q131.3 141.7 129.2 135.9Q127 130.2 123.8 125.0Q120.5 119.8 116.2 115.3Q111.9 110.9 106.8 107.5Q101.8 104.1 96.2 101.9Q90.7 99.8 84.9 98.9Q79.1 98 73.4 98.5Q67.8 99 62.5 100.8Q57.3 102.6 52.6 105.6Q48 108.6 44.2 112.6Q40.4 116.6 37.7 121.4Q35 126.3 33.5 131.8Q31.9 137.2 31.6 142.9Q31.3 148.7 32.2 154.4Q33.2 160.2 35.3 165.7Q37.4 171.2 40.6 176.2Q43.9 181.2 48.0 185.4Q52.2 189.7 57.1 193.0Q62 196.3 67.4 198.5Q72.8 200.7 78.4 201.7Q84 202.7 89.5 202.4Q95.1 202.2 100.4 200.6Q105.7 199.1 110.4 196.3Q115.1 193.5 118.9 189.7Q122.8 185.8 125.7 181.1Q128.6 176.3 130.3 170.9Q132.1 165.4 132.6 159.6Z" />
  <path className="fill" d="M82.8 211L55.1 227.2L64.4 227.8L91.6 211.6" />
  <path className="fill" d="M64.1 229.0Q64.4 227.8 64.1 226.6Q63.7 225.4 62.9 224.4Q62 223.5 60.9 223.1Q59.7 222.6 58.5 222.8Q57.4 223.1 56.5 223.9Q55.7 224.8 55.4 226.0Q55.1 227.2 55.4 228.4Q55.7 229.7 56.5 230.6Q57.4 231.6 58.5 232.0Q59.7 232.4 60.9 232.2Q62.1 231.9 63.0 231.1Q63.8 230.2 64.1 229.0Z" />
</svg>
```
- **Motion:** choosing a glaze cross-fades the photo feeder and its cord in 450ms.

## Interaction
- **Screen stepping:** one wheel gesture, arrow, Page or Space key, or header link moves the stage to the target screen in 1200ms with ease-in-out cubic. Snap is turned off during the move and restored after it. Wheel events are ignored while moving, and while a decaying inertia tail continues (less than 140ms apart and smaller than the previous delta). Home and End jump to the first and last screen. Touch uses the native scroll snap.
- **Giant words:** the word is drawn 26 times in the same box, each copy clipped to 1/26 of the width plus 0.5% overlap. Inactive copies sit at `translateY(105%)`, copies of a passed screen at `translateY(-105%)`. When a screen becomes active its copies move to 0 in 450ms `cubic-bezier(.22,.8,.3,1)`, each with a fixed pseudo-random delay of 0–260ms, starting 350ms after the step begins. 1100ms after activation the copies are hidden and one unsliced word takes their place, so the letter edges have no seams. The word box clips them. The copies are `aria-hidden`; the box is the heading with an `aria-label`.
- **Swing:** each feeder box runs from the ceiling to the foot of the feeder and rotates around its top centre. Angle follows a damped spring: acceleration = (rest − angle) × 9 − speed × 0.9, where rest is a 0.45° sine with a period of 9.4s and a different phase per feeder. Moving the pointer across a feeder changes its speed by −0.12 × movementX degrees per second, limited to ±9.
- **Exit:** the feeders of screen 1 move up an extra 0.82px for every scrolled pixel, so they leave 1.82 times faster than the page.

## Load
- 0ms: the slices of "serin" rise in the middle of the screen at 34.5% scale.
- 450ms: the word grows from its baseline and moves to its place, 750ms `cubic-bezier(.65,0,.35,1)`.
- 550ms: the feeders drop from above the screen on their cords, 750ms `cubic-bezier(.33,1,.68,1)`, 90ms apart: chalk, umber, coral, clay.
- 800ms: header, price, paragraph, button and scroll link fade in over 350ms. Everything is still at 1600ms.
- Switching the language does not replay any of this.

## Language (EN / 中文)
- Default English. The choice is stored in `localStorage.lang` inside try/catch, and `<html lang>` becomes `en` or `zh-CN`. Every string goes through `t()`, which returns the dictionary value in Chinese and the English key otherwise. The brand word "serin" stays Latin.
- Chinese uses Noto Sans SC: 400 for text, 700 for buttons, 900 for the giant words at 258px (portrait 93 units). Chinese lines break only at punctuation and spaces.
- The dictionary must be exactly this:
```json
{
  "Serin · Hanging stoneware bird feeder": "Serin · 悬挂式陶制喂鸟器",
  "Specs": "规格",
  "Story": "故事",
  "Reserve": "预订",
  "Main": "主导航",
  "Language": "语言",
  "Serin home": "Serin 首页",
  "Serin is a hanging bird feeder thrown in stoneware, with one wide round door, a lid that lifts off, and a beech perch sized for small birds.": "Serin 是一款手工拉坯的悬挂式喂鸟器，开一扇宽大的圆门，盖子可以取下，山毛榉栖木的粗细正适合小鸟站立。",
  "Reserve yours": "立即预订",
  "Scroll": "向下",
  "shelter": "遮风避雨",
  "We began with a hollow in an old tree: one round opening, a dry floor, and a roof that sheds the rain.": "灵感来自老树上的一个树洞：一个圆洞口，一块干燥的地面，一片挡雨的屋顶。",
  "Each body is thrown on the wheel in one piece, dipped in matte glaze down to the foot, then fired at 1,240 °C so that frost cannot crack it.": "每只器身都在转盘上一次拉成，浸哑光釉至足部，再经 1,240 °C 烧制，寒冬也不会冻裂。",
  "Serin comes apart by hand. Unscrew the brass hanger, lift the lid, and rinse the tray under the tap. Any piece can be replaced on its own.": "Serin 徒手就能拆开：拧下黄铜挂件，取下盖子，把食盘放在水下冲洗。零件都能单独更换。",
  "Holds 900 g of mixed seed": "容量 900 克",
  "Frost-proof stoneware": "抗冻炻器陶土",
  "24 cm wide, 26 cm tall": "宽 24 厘米，高 26 厘米",
  "Round door, 12 cm across": "圆门直径 12 厘米",
  "Perch in solid beech": "实心山毛榉栖木",
  "3 m of waxed cotton cord": "3 米长打蜡棉绳",
  "Brass hanger": "黄铜挂件",
  "Lid": "顶盖",
  "Body": "器身",
  "Seed tray": "食盘",
  "Beech perch": "山毛榉栖木",
  "Reserve yours for $": "预订价 $",
  "Glaze": "釉色",
  "Clay": "陶土",
  "Chalk": "白垩",
  "Umber": "深褐",
  "Coral": "珊瑚",
  "Reserve now": "现在预订",
  "Reserved": "已预订",
  "reserve": "现在预订",
  "© 2026 Serin Stoneware. Fired in small batches.": "© 2026 Serin 陶器，小批量烧制。",
  "Back to top": "回到顶部",
  "Clay-coloured stoneware bird feeder filled with seed": "装满谷物的陶土色喂鸟器",
  "Chalk-white stoneware bird feeder": "白垩色喂鸟器",
  "Dark brown stoneware bird feeder": "深褐色喂鸟器",
  "Coral stoneware bird feeder": "珊瑚色喂鸟器",
  "Chalk-white feeder seen close, with seed behind its round door": "白垩色喂鸟器近景，圆门里装着谷物",
  "The feeder taken apart: brass hanger, lid, body, seed tray and perch": "拆开的喂鸟器：黄铜挂件、顶盖、器身、食盘和栖木",
  "The feeder in the chosen glaze": "所选釉色的喂鸟器",
  "Bird feeder shop": "喂鸟器商店"
}
```

## Responsive
- At 390×844: header text is 14px; the word "serin" sits under the feeders with its baseline at 552; paragraphs are 350px wide at 15px; buttons are 44px tall; the four swatches stack in one column at 16 / 252 beside the photo feeder and the glaze label sits above the button; cords fade out between 84px and 52px from the top so they never cross the header.
- Text never goes below 12px, whatever the window size.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce`: 0 animations. Words are shown in place, the feeders hang still, screens change without a transition.

## Design constraints
- Use only #f6f1ec and #21170f for the interface. Glaze colors appear only on feeders, cords and swatches.
- Do not add box-shadows, cards, rounded buttons, borders around sections or background gradients.
- Do not give the header a background or a blur.
- Do not use more than one giant word per screen, and do not cover more than one letter with a feeder.
- Only font weights 400, 600, 700, 800 (giant words) and 900 (Chinese giant words).
- Do not add sections, badges, icons or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- Screen 1 at 1440×900: "serin" spans from 48px to about 740px, and four feeders hang to its right, the clay one lowest with its cord in front of the letter n.
- One wheel notch moves exactly one screen, and the next word arrives in vertical slices.
- Moving the pointer quickly across a feeder makes it swing from the ceiling and settle within about 5 seconds.
- Picking Umber on screen 4 changes the photo feeder and its cord together.
- At 390×844 no text overlaps a feeder or a cord, and no screen scrolls sideways.
- In Chinese no word is split across two lines.
- Content: no real brands, logos or domains.
