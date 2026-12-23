# Prompt: Vesperine "Live at altitude" residential tower site

Build a full-page **sales site for a fictional residential tower, Vesperine**. The first screen is a dusk city photo with one slim lit tower. The word ALT▮TUDE runs across the window at 1440 px and the real tower stands in the gap as the missing letter I. Scrolling pulls the camera back through a window: the skyline shrinks into the glass of a dark living room with an armchair and a lamp, then four homes and a viewing call slide over it. Use React 19 with Tailwind CSS v4 and lucide-react for one icon; the scroll scene is plain `requestAnimationFrame`, no animation library. Photos are listed below with exact URLs; the room is a transparent WebP render. Fonts: Outfit (300, 400, 500) and Pinyon Script 400 from Google Fonts, Noto Sans SC and Noto Serif SC for Chinese. An EN / 中文 switch sits in the header, English by default.

## Scene and scale
- Reference viewports: 1440×900 and 390×844. The page fills the window edge to edge at every size; there is no page max-width. Side margin 6.5vw, or 20px in portrait.
- Page background #151f3f. Stage background #6372c8, the same colour as the top of the sky.
- City photo, 2400×1600, used twice, must be exactly this URL: `https://images.pexels.com/photos/29580335/pexels-photo-29580335.jpeg?auto=compress&cs=tinysrgb&w=2400`
- Room render, transparent where the glass is: `./assets/room-wide.webp` (1680×1050) and `./assets/room-tall.webp` (780×1690, portrait). Replace with your own cut-out room image of the same ratio.
- Stills of the finished room scene for print and full-page capture: `./assets/still-wide.webp`, `./assets/still-tall.webp`.
- Scroll unit `u = scrollY / viewportHeight`. The page is about 3.2 screens tall at 1440×900.

## Global styles
Load this exact stylesheet: `https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500&family=Pinyon+Script&family=Noto+Sans+SC:wght@300;400;500&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";

:root { --sky: #6372c8; --night: #151f3f; --ink: #2b2a52; --quiet: #5d5b7a; --s: 1; }
* { box-sizing: border-box; }
html { background: var(--night); -webkit-font-smoothing: antialiased; }
html, body { margin: 0; overflow-x: clip; }
body { background: var(--night); color: #fff; font-family: "Outfit", "Noto Sans SC", sans-serif; font-weight: 300; }
.vp a { color: inherit; text-decoration: none; }
.vp button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }
.vp h1, .vp h2, .vp h3, .vp p, .vp dl, .vp dd { margin: 0; }
.vp h2, .vp p { text-wrap: pretty; }
.vp :focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 6px; }

/* header */
.vp-head { position: fixed; inset: 0 0 auto 0; z-index: 20; pointer-events: none; }
.vp-head::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 150px; background: linear-gradient(#131b3a 62%, rgba(19,27,58,0)); opacity: 0; transition: opacity .4s; }
.vp-head.solid::before { opacity: 1; }
.vp-head > * { pointer-events: auto; }
.vp-brand { position: absolute; left: 6.5vw; top: 58px; transform: translateY(-50%); font-size: 22px; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; line-height: 1; }
.vp-nav { position: absolute; left: 50%; top: 58px; transform: translate(-50%, -50%); display: flex; gap: 4px; padding: 5px; border-radius: 999px; background: rgba(255,255,255,.12); border: 1px solid rgba(255,255,255,.35); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.vp-nav a { padding: 0 20px; line-height: 37px; font-size: 15px; font-weight: 400; border-radius: 999px; white-space: nowrap; transition: background-color .3s, color .3s; }
.vp-nav a:hover { background: rgba(255,255,255,.18); }
.vp-nav a.on { background: #fff; color: var(--ink); }
.vp-tools { position: absolute; right: 6.5vw; top: 58px; transform: translateY(-50%); display: flex; align-items: center; gap: 22px; }
.vp-lang { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 400; }
.vp-lang button { padding: 6px 0; opacity: .78; border-bottom: 1px solid transparent; line-height: 1.2; transition: opacity .3s; }
.vp-lang button:hover, .vp-lang button[aria-pressed="true"] { opacity: 1; }
.vp-lang button[aria-pressed="true"] { border-bottom-color: #fff; }
.vp-btn { display: inline-block; background: #fff; color: var(--ink) !important; font-size: 15px; font-weight: 400; line-height: 40px; padding: 0 21px; border-radius: 999px; white-space: nowrap; transition: background-color .3s, transform .3s; }
.vp-btn:hover { background: #ffe3dc; transform: translateY(-2px); }

/* pinned stage */
.vp-story { position: relative; }
.vp-still { position: absolute; left: 0; top: 100vh; top: 100svh; width: 100%; height: 100vh; height: 100svh; }
.vp-still img { width: 100%; height: 100%; object-fit: cover; display: block; }
.vp-stage { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; background: var(--sky); z-index: 1; }
.vp-layer { position: absolute; inset: 0; transform-origin: 0 0; will-change: transform; }
.vp-plate { position: absolute; }
.vp-plate img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.vp-city { -webkit-mask-image: linear-gradient(transparent 2%, #000 22%); mask-image: linear-gradient(transparent 2%, #000 22%); filter: brightness(1.18) saturate(1.1); }
.vp-dusk { position: absolute; inset: 0; background: linear-gradient(#6372c8 8%, rgba(104,116,202,.96) 22%, rgba(140,124,208,.92) 31%, rgba(196,134,190,.90) 40%, rgba(233,142,158,.86) 46%, rgba(247,164,136,.66) 49.6%, rgba(238,140,140,.34) 52.5%, rgba(160,96,150,.16) 58%, rgba(60,40,110,0) 66%); }
.vp-hush { position: absolute; inset: 0; mix-blend-mode: multiply; clip-path: polygon(89.95% 47%, 92.4% 46.6%, 98.2% 52%, 98.2% 56.4%, 99.4% 57%, 99.4% 68%, 94.4% 68%, 94.4% 72%, 89.95% 72%); background: linear-gradient(#a98fb8 46%, #8a78b4 56%, #8a78b4 62%, #fff 72%); }
.vp-tower { clip-path: polygon(51.23% 23.36%, 52.79% 22.55%, 55.07% 23.1%, 55.08% 60%, 51.15% 60%); filter: brightness(1.42) saturate(1.12); }
.vp-word { position: absolute; left: 0; top: 0; white-space: nowrap; font-weight: 300; line-height: 1; transform-origin: 0 0; text-shadow: 0 2px 30px rgba(60,40,120,.22); }
.vp-script { position: absolute; left: 0; top: 0; white-space: nowrap; font-family: "Pinyon Script", "Noto Serif SC", serif; font-weight: 400; line-height: 1; }
.vp-lead { position: absolute; left: 6.5vw; top: 150px; display: flex; align-items: center; gap: 28px; }
.vp-thumb { width: 121px; height: 95px; border-radius: 14px; overflow: hidden; flex: none; box-shadow: 0 6px 18px rgba(30,20,70,.35); }
.vp-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .6s; }
.vp-lead:hover .vp-thumb img { transform: scale(1.06); }
.vp-lead b { font-weight: 300; font-size: 34px; line-height: 1.1; }
.vp-para { position: absolute; right: 6.5vw; top: 158px; width: 336px; font-size: 15px; line-height: 1.5; font-weight: 400; }
.vp-room { position: absolute; left: 0; top: 0; transform-origin: 0 0; will-change: transform, opacity; opacity: 0; }
.vp-room img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.vp-room::before, .vp-room::after { content: ""; position: absolute; background: #0d1330; }
.vp-dim { position: absolute; inset: 0; background: linear-gradient(rgba(21,31,63,.80), rgba(21,31,63,.94)); opacity: 0; }
.vp-shade { display: none; }

/* entrance */
@keyframes vp-up { from { opacity: 0; transform: translateY(var(--from, 70px)); } to { opacity: 1; transform: none; } }
@keyframes vp-settle { from { transform: scale(1.08); } to { transform: none; } }
.vp-in { position: absolute; inset: 0; pointer-events: none; opacity: 0; }
.vp-in > * { pointer-events: auto; }
.vp.ready .vp-in { animation: vp-up 1.1s cubic-bezier(.2,.75,.2,1) both; animation-delay: var(--d, 0ms); }
.vp-settle { position: absolute; inset: 0; transform-origin: 42% 60%; }
.vp.ready .vp-settle { animation: vp-settle 2s cubic-bezier(.2,.75,.2,1) both; }

/* chapters that scroll over the stage */
.vp-chapters { position: relative; z-index: 2; }
.vp-view { height: 100vh; height: 100svh; min-height: 620px; width: 34vw; margin-left: 6.5vw; padding-top: 15.5vh; display: flex; flex-direction: column; }
.vp-view h2 { font-size: clamp(34px, 3.25vw, 64px); line-height: 1.08; letter-spacing: -.02em; font-weight: 300; width: 27vw; }
.vp-view p { margin-top: 24px; width: 25vw; font-size: clamp(15px, 1.1vw, 20px); line-height: 1.55; font-weight: 400; color: #dfe2f5; }
.vp-facts { margin-top: 34px !important; width: 25vw; }
.vp-facts div { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; padding: 11px 0; border-top: 1px solid rgba(255,255,255,.24); }
.vp-facts dt { font-size: 15px; font-weight: 400; color: #dfe2f5; }
.vp-facts dd { font-size: 24px; white-space: nowrap; }
.vp-homes { padding: 96px 6.5vw 0; scroll-margin-top: 40px; }
.vp-homes header { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vp-homes h2, .vp-close h2 { font-size: clamp(34px, 3.6vw, 72px); line-height: 1.08; letter-spacing: -.02em; font-weight: 300; }
.vp-homes header p { width: 330px; font-size: 15px; line-height: 1.5; font-weight: 400; color: #dfe2f5; }
.vp-cards { margin-top: 40px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
.vp-card { background: #fff; color: var(--ink); border-radius: 24px; padding: 12px 12px 18px; box-shadow: 0 14px 40px rgba(8,10,40,.35); display: flex; flex-direction: column; transition: transform .45s cubic-bezier(.2,.75,.2,1); }
.vp-card:hover { transform: translateY(-8px); }
.vp-ph { position: relative; aspect-ratio: 4 / 3; border-radius: 16px; overflow: hidden; }
.vp-ph img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .8s cubic-bezier(.2,.75,.2,1); }
.vp-card:hover .vp-ph img { transform: scale(1.05); }
.vp-ph::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(99,114,200,.34), rgba(233,142,158,.26)); mix-blend-mode: multiply; }
.vp-row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 16px 8px 0; }
.vp-card h3 { font-size: 20px; font-weight: 500; line-height: 1.2; }
.vp-card strong { font-size: 18px; font-weight: 400; white-space: nowrap; }
.vp-spec { padding: 6px 8px 0; font-size: 15px; font-weight: 400; color: var(--quiet); line-height: 1.45; }
.vp-line { margin: 14px 8px 0; padding-top: 12px; border-top: 1px solid #e6e5ee; }
.vp-ask { font-size: 15px; font-weight: 500; display: flex; justify-content: space-between; align-items: center; }
.vp-ask svg { transition: transform .3s; }
.vp-ask:hover svg { transform: translateX(4px); }
.vp-close { padding: 122px 6.5vw 38px; }
.vp-close-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 40px; }
.vp-close p { margin-top: 18px; width: 470px; font-size: 17px; line-height: 1.5; font-weight: 400; color: #dfe2f5; }
.vp-foot { margin-top: 104px; padding-top: 22px; border-top: 1px solid rgba(255,255,255,.24); display: flex; justify-content: space-between; gap: 24px; font-size: 14px; font-weight: 400; color: #dfe2f5; }

/* Chinese */
html[lang="zh-CN"] .vp [class] { letter-spacing: 0; }
html[lang="zh-CN"] .vp .vp-brand { letter-spacing: .1em; }
html[lang="zh-CN"] .vp h2 { line-height: 1.3; letter-spacing: 0; }
html[lang="zh-CN"] .vp p { line-height: 1.7; }
html[lang="zh-CN"] .vp-lead b { line-height: 1.3; font-size: 31px; }
.vp .nb { white-space: nowrap; }

@media (max-width: 1100px) and (orientation: landscape) { .vp-cards { grid-template-columns: repeat(2, 1fr); } }
@media (orientation: landscape) and (max-height: 800px) {
  .vp-lead { top: 98px; gap: 20px; }
  .vp-thumb { width: 92px; height: 70px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 26px; }
  .vp-para { top: 100px; }
}
@media (min-width: 1900px) and (orientation: landscape) {
  .vp-brand { font-size: 1.55vw; }
  .vp-nav a, .vp-lang, .vp-btn, .vp-card h3 + *, .vp-spec, .vp-ask, .vp-homes header p, .vp-facts dt { font-size: 1vw; }
  .vp-para { font-size: 1.05vw; width: 23vw; top: 17vh; }
  .vp-lead { top: 16.6vh; gap: 1.9vw; }
  .vp-thumb { width: 8.4vw; height: 6.6vw; border-radius: 18px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 2.4vw; }
  .vp-facts dd { font-size: 1.7vw; }
  .vp-card h3 { font-size: 1.4vw; }
  .vp-nav a { line-height: 2.4vw; padding: 0 1.35vw; }
  .vp-btn { height: auto; line-height: 2.6vw; padding: 0 1.4vw; }
  .vp-view p { font-size: 1.1vw; }
  .vp-foot { font-size: .85vw; }
  .vp-close p { font-size: 1.1vw; width: 31vw; }
}
@media (orientation: portrait) {
  .vp-brand { left: 20px; top: 36px; font-size: 17px; }
  .vp-tools { right: 20px; top: 36px; gap: 14px; }
  .vp-lang { gap: 8px; font-size: 14px; }
  .vp-tools .vp-btn { font-size: 14px; line-height: 36px; padding: 0 15px; }
  .vp-nav { top: 84px; }
  .vp-nav a { padding: 0 17px; line-height: 31px; font-size: 14px; }
  .vp-lead { left: 20px; top: 122px; gap: 14px; }
  .vp-thumb { width: 98px; height: 76px; border-radius: 12px; }
  .vp-lead b, html[lang="zh-CN"] .vp-lead b { font-size: 24px; }
  .vp-para { left: 20px; right: 20px; top: auto; bottom: 34px; width: auto; font-size: 14px; }
  .vp-shade { display: block; position: absolute; inset: auto 0 0 0; height: 34%; background: linear-gradient(to top, rgba(22,16,50,.86), rgba(22,16,50,0)); }
  .vp-view { width: auto; margin: 0 20px; padding: 0 0 26px; justify-content: flex-end; min-height: 0; }
  .vp-view h2 { font-size: 30px; width: auto; }
  .vp-view p { width: auto; margin-top: 10px; font-size: 14px; }
  .vp-facts { width: auto; margin-top: 16px !important; display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
  .vp-facts div { flex-direction: column-reverse; gap: 2px; padding: 10px 0 0; justify-content: flex-end; }
  .vp-facts dt { font-size: 13px; line-height: 1.3; }
  .vp-facts dd { font-size: 21px; }
  .vp-homes { padding: 72px 20px 0; }
  .vp-homes header { display: block; }
  .vp-homes header p { margin-top: 14px; width: auto; }
  .vp-cards { margin-top: 28px; grid-template-columns: 1fr; gap: 16px; }
  .vp-close { padding: 72px 20px 28px; }
  .vp-close-row { display: block; }
  .vp-close p { width: auto; font-size: 16px; }
  .vp-close .vp-btn { margin-top: 26px; }
  .vp-foot { margin-top: 48px; flex-direction: column; gap: 6px; font-size: 13px; }
}
@media (orientation: portrait) and (min-width: 700px) {
  .vp-cards { grid-template-columns: 1fr 1fr; }
  .vp-view p { width: 560px; }
}
@media (prefers-reduced-motion: reduce) {
  .vp *, .vp *::before, .vp *::after { animation: none !important; transition: none !important; }
  .vp-in { opacity: 1; }
}
```

## Header
- **Layout:** fixed, `z-index: 20`, every item absolutely positioned, items centred on y = 58px. In portrait: brand and tools at y = 36px, the link pill at y = 84px.
- **Content:** brand "Vesperine" as `h1`, 22px, weight 500, tracking 0.1em, uppercase. Link pill with "The tower" (#top), "The view" (#view), "Homes" (#homes), 15px, each 37px tall. Tools: "EN" and "中文" (15px, the active one underlined 1px), button "Book a viewing" (40px tall, radius 999px, #2b2a52 on #fff).
- **Style:** pill rgba(255,255,255,.12), 1px border rgba(255,255,255,.35), blur 10px, 5px padding. The active link is #2b2a52 on #fff.
- **Motion:** the active link follows the scroll: tower below u = 0.55, view below 1.45, homes after that. Past u = 1.04 a #131b3a fade, 150px tall, sits behind the header (400ms). Button hover: #ffe3dc and 2px up in 300ms.

## Hero: the tower is a letter
- **Layout:** a sticky stage, 100svh tall. Layers from back to front: city photo with a dusk gradient, the split word, the tower cut-out, script line and copy, room, dimmer.
- **Plate:** scale `k = max(H / 1219, (0.58 × W + 6) / 1124.5, 0.42 × W / 1275.5)`, in portrait `H / 1480` replaces `H / 1219`. The plate is 2400k × 1600k and placed so photo x = 1275.5 lands on 42% of the window width. The top is `min(0, 0.165H − 361k)`, in portrait `H − 1480k`.
- **Tower cut-out:** the same photo on the same plate, `clip-path: polygon(51.23% 23.36%, 52.79% 22.55%, 55.07% 23.1%, 55.08% 60%, 51.15% 60%)`, brightness 1.42.
- **Shade:** a violet multiply polygon (`.vp-hush`) covers only the pale building at 90–99% of the photo width, so the last letter stays readable.
- **Word:** "ALT" ends and "TUDE" starts 1.1vw (2.2vw in portrait) from the tower edges. Outfit 300, #fff, cap height 16.8% of the window height (16% in portrait; Chinese 24%), reduced until both halves fit, then stretched with `scaleX` up to 1.3. Baseline at 61.5% of the height, never lower than photo y = 930, and 3.5% lower in Chinese; 44% in portrait.
- **Script:** "Live at" in Pinyon Script 400, 0.72 × the word size (0.64 in portrait), left-aligned with the word, dipping into the top of its capitals. In Chinese it is Noto Serif SC 400 at 0.29 × the word size (0.5 in portrait), sitting above the word.
- **Copy:** left at 6.5vw, y = 150px: thumbnail 121×95px (98×76px in portrait), radius 14px (`https://images.pexels.com/photos/19399818/pexels-photo-19399818.jpeg?auto=compress&cs=tinysrgb&w=480`), 28px gap, "Homes from the / 41st floor up" 34px / 1.1. Right at 6.5vw, y = 158px, 336px wide: "One slim tower on the east side of the park. Four homes are left, from $1.9m to $7.6m, and every living room looks west at sunset." 15px / 1.5, weight 400.
- **Motion:** see Load and Interaction.

## The view: a room around the skyline
- **Layout:** a 100svh chapter over the stage. Text column 34vw wide, starting 6.5vw from the left and 15.5vh from the top, on the dark wall left of the window. In portrait it sits on the floor at the bottom, 20px margins.
- **Content:** `h2` "You buy the window. The flat comes with it." clamp(34px, 3.25vw, 64px) / 1.08, tracking -0.02em. Paragraph "From the 41st floor nothing stands level with you. The sun goes down behind the park, the lamps come on below, and the chair is already facing the right way." clamp(15px, 1.1vw, 20px) / 1.55, #dfe2f5. Facts, each a row with a 1px rgba(255,255,255,.24) top line: "Floors with homes 41–88", "Glass height 3.1 m", "Homes for sale 4". Values 24px, labels 15px. In portrait the 3 facts share one row.
- **Style:** the room wall and floor are part of the render: navy wall, dark planks, rust armchair seen from behind, round side table, brass floor lamp.
- **Motion:** the text scrolls with the page at normal speed and fades in over u 0.76 → 0.9 (0.5 → 0.86 in portrait), when the dark wall is behind it. Header links glide to their chapter with `scrollIntoView`, instantly under reduced motion; the page has no CSS `scroll-behavior`.

## Homes
- **Layout:** padding 96px 6.5vw 0. Heading row, then a 4-column grid with an 18px gap (1 column in portrait, 2 from 700px).
- **Content:** `h2` "Four homes left" clamp(34px, 3.6vw, 72px). Note "Prices include a parking space, a storage room and the lamp by the window." 15px, 330px wide. Cards: The Reading Flat, $1.9m, floor 52, 2 bedrooms, 96 m² (`https://images.pexels.com/photos/18470967/pexels-photo-18470967.jpeg?auto=compress&cs=tinysrgb&w=900`); The Corner Flat, $3.2m, floor 63, 3 bedrooms, 148 m² (`https://images.pexels.com/photos/19399818/pexels-photo-19399818.jpeg?auto=compress&cs=tinysrgb&w=900`); The Long Flat, $4.1m, floor 74, 3 bedrooms, 171 m² (`https://images.pexels.com/photos/20259352/pexels-photo-20259352.jpeg?auto=compress&cs=tinysrgb&w=900`); The Last Light, $7.6m, floor 86, 4 bedrooms, 236 m² (`https://images.pexels.com/photos/39829383/pexels-photo-39829383.jpeg?auto=compress&cs=tinysrgb&w=900`). Each ends with a link "Ask about floor 52" and `lucide ArrowRight` 18px.
- **Style:** the fourth photo uses `object-position: 100% 50%`, which crops away its left edge. Card #fff, text #2b2a52, radius 24px, padding 12px 12px 18px, shadow 0 14px 40px rgba(8,10,40,.35). Photo 4:3, radius 16px, with a violet-to-rose multiply gradient so all four match the dusk.
- **Motion:** card hover: 8px up in 450ms, photo scale 1.05 in 800ms.

## Closing and footer
- **Layout:** padding 122px 6.5vw 38px. Text left, button right, footer row 104px below with a 1px top line.
- **Content:** "Come at dusk" (same size as the homes heading), "Viewings run Tuesday to Saturday and start forty minutes before sunset, one household at a time." 17px, 470px wide, button "Book a viewing". Footer 14px: "© 2026 Vesperine Residences", "18 Ferrier Street, sales suite on floor 41", "Room and view are illustrations".
- **Motion:** none.

## Interaction
All values are functions of an eased `u` (time constant 110ms).
- Headline: u 0.03 → 0.24, 70px up, opacity 1 → 0. Copy: 0.02 → 0.18, 40px up, fades.
- The scroll value follows with real elapsed time: `eased += (u − eased) × (1 − exp(−dt / 0.11))`, dt in seconds and not capped, so a slow device settles as fast as a quick one.
- Room scale: `S = exp(lerp(ln(1.7 × S0), 0, q))`, `S0 = max(W / glassW, H / glassH)`, `q = smoothstep(0.2, 0.95, u)`. The centre of the glass moves from the window centre to its place in the room image. Room opacity 0 → 1 over u 0.2 → 0.42.
- Clear glass as fractions of the room image: wide x 0.394–0.873, y 0.138–0.655; tall x 0.122–0.878, y 0.137–0.453.
- City and tower share one transform: they always cover the part of the glass on screen, times `1 + 0.2 × push × (1 − q) + 0.03 × q`, with `push = smoothstep(0, 0.4, u)`.
- Dimmer: linear-gradient(rgba(21,31,63,.80), rgba(21,31,63,.94)), opacity 0 → 1 over u 1.08 → 1.6.

## Load
- 0ms: skyline and tower settle from scale 1.08 to 1 in 2000ms, `cubic-bezier(.2,.75,.2,1)`.
- Each entrance wrapper fills the stage (`position: absolute; inset: 0`), so the copy inside keeps its place while it moves.
- 150ms: the word rises 90px from behind the tower in 1100ms. 420ms: script, 60px. 650ms: thumbnail line, 24px. 780ms: paragraph, 24px.
- Switching language never replays these.

## Language (EN / 中文)
- `t(s)` returns the Chinese text for an English key, English by default. The choice is stored in `localStorage.lang` inside try/catch and sets `<html lang>` to `en` or `zh-CN`.
- In Chinese the word becomes 云端▮灯火里. `|` in a value marks a phrase break: each phrase is a `white-space: nowrap` span, so no line ends with a lone character. The dictionary must be exactly this:
```json
{
 "Main": "主导航",
 "Language": "语言",
 "The tower": "大楼",
 "The view": "窗外",
 "Homes": "房源",
 "Book a viewing": "预约看房",
 "City at dusk with one slim lit tower": "黄昏的城市，一座细长的塔楼亮着灯",
 "Live at altitude": "住在云端灯火里",
 "ALT": "云端",
 "TUDE": "灯火里",
 "Live at": "住在",
 "Homes from the": "四十一层",
 "41st floor up": "以上的家",
 "One slim tower on the east side of the park. Four homes are left, from $1.9m to $7.6m, and every living room looks west at sunset.": "公园东侧的一座细长塔楼。|只剩四套，$1.9m 到 $7.6m，|每间客厅都朝西，正对日落。",
 "Dark living room with an armchair facing a wide window": "昏暗的客厅，一把扶手椅正对着宽大的窗",
 "You buy the window. The flat comes with it.": "买下这扇窗，|房子是附带的。",
 "From the 41st floor nothing stands level with you. The sun goes down behind the park, the lamps come on below, and the chair is already facing the right way.": "四十一层以上，再没有楼与你齐平。|太阳落到公园后面，|脚下的灯一盏盏亮起，|椅子早已朝对了方向。",
 "Floors with homes": "住宅楼层",
 "Glass height": "玻璃高度",
 "Homes for sale": "在售房源",
 "41–88": "41–88 层",
 "3.1 m": "3.1 米",
 "4": "4 套",
 "Four homes left": "还剩四套",
 "Prices include a parking space, a storage room and the lamp by the window.": "房价包含一个车位、|一间储藏室，和窗边那盏灯。",
 "The Reading Flat": "读书的家",
 "The Corner Flat": "转角的家",
 "The Long Flat": "长厅的家",
 "The Last Light": "最后一缕光",
 "Come at dusk": "黄昏时来看房",
 "Viewings run Tuesday to Saturday and start forty minutes before sunset, one household at a time.": "周二至周六开放看房，|日落前四十分钟开始，|每次只接待一家人。",
 "© 2026 Vesperine Residences": "© 2026 Vesperine 公寓",
 "18 Ferrier Street, sales suite on floor 41": "费里尔街 18 号，售楼处在 41 层",
 "Room and view are illustrations": "室内与窗景均为示意图"
}
```
- Spec lines: `Floor 52 · 2 bedrooms · 96 m²` becomes `52 层 · 2 间卧室 · 96 平方米`; `Ask about floor 52` becomes `咨询 52 层`.

## Responsive
- Portrait: header in two rows, the paragraph moves to 34px from the bottom over a 34% tall dark gradient, the room uses the tall render, cards stack in 1 column.
- Landscape under 800px tall: copy at y = 98px, thumbnail 92×70px, lead line 26px. From 1900px wide the copy scales with the window: header and small text 1vw, lead line 2.4vw, thumbnail 8.4×6.6vw.
- Landscape below 1100px: cards in 2 columns.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce`: no entrance animation, no easing on `u`, no hover transitions. The scroll position alone sets the scene; all text is visible at 0ms.

## Design constraints
- Colours only: #6372c8, #151f3f, #ffffff, #2b2a52, #5d5b7a, #dfe2f5, #ffe3dc and the dusk gradient. No other accent.
- Only Outfit 300, 400 and 500 plus one line of Pinyon Script. No bold headline.
- No border or shadow on text blocks; only cards, the thumbnail and the link pill have an edge.
- The tower is never covered by the headline.

## Acceptance check
- 1440×900: the lit tower stands exactly between ALT and TUDE and reads as the letter I.
- At u = 1 the whole room is visible: skyline inside 3 panes, armchair, lamp, text on the wall to the left.
- No sky-coloured gap shows around the glass at any scroll position.
- 390×844: the word fits in one line, all 3 links are visible, buttons stay on 1 line.
- Switching to 中文 leaves no English except the brand name.
