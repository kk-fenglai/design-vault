# Prompt: Slackwater "Cold water, warm company" sea-swim club site

Build a one-screen **site for a fictional club that leads guided sea swims, Slackwater**. The first view is split in two: on the left, white space with a small bar at the top and a two-line 60px headline at the lower left, where the word "water," sits on a strip of green sea; on the right, a tall rounded panel with an aerial photo of one swimmer between beds of kelp. Two white ring pins mark the swimmer and the kelp; their labels open to say more. The panel's lower right corner is cut away in white for three contact icons. On phones the photo fills the screen behind the copy. Use React 19 with Tailwind CSS v4 (its reset is enough, the stylesheet below holds every rule), motion/react 12 or later for the entrances and lucide-react for icons. The image is listed with its exact URL below. Font: Plus Jakarta Sans from Google Fonts, weights 400–700, with Noto Sans SC for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- Background #FFFFFF. The page is exactly one screen: `height: 100svh`, padding `clamp(20px, 2.2vw, 56px)` (32px at 1440), nothing scrolls.
- Reference viewport 1440×900. Two columns, `1fr` and `.92fr`, 35px apart. The photo panel measures 643×836px, radius 26px.
- The panel is a size container. Inside it, `.scene` keeps the photo's 3:4 shape and covers the panel: width `max(104cqw, 78cqh)`, centred. Photo and pins are both placed in percent of that box, so each pin stays on its subject at every screen size.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap`

Paste this stylesheet as it is. It covers the grid, the panel, the pins, the cut corner, the bar, the copy, the drawer, the entrances, Chinese type, phones and reduced motion.
```css
:root { --ink: #111417; --soft: #5b6268; --deep: #0b2b2c; --pad: clamp(20px, 2.2vw, 56px); --ease: cubic-bezier(.16,1,.3,1); }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; overflow-x: clip; }
body { color: var(--ink); font-family: "Plus Jakarta Sans", "Noto Sans SC", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
button { font: 400 14px/1 "Plus Jakarta Sans", "Noto Sans SC", system-ui, sans-serif; color: inherit; background: none; border: 0; cursor: pointer; }
img, svg { display: block; }
:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; border-radius: 4px; }

/* one screen, two columns: copy on white, the photo in a rounded panel */
.hero { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(0,.92fr); gap: clamp(16px, 2.4vw, 64px); width: 100%; height: 100vh; height: 100svh; padding: var(--pad); overflow: hidden; }

/* photo panel */
.media { position: relative; order: 2; container-type: size; min-width: 0; overflow: hidden; border-radius: 26px 26px 0 26px; background: var(--deep); animation: slide 1.05s var(--ease) both; }
/* the scene keeps the photo's 3:4 shape and covers the panel, so the pins stay on what they name */
.scene { --w: max(104cqw, 78cqh); position: absolute; left: calc(50cqw - var(--w) * .5); top: calc(50cqh - var(--w) * .6667); width: var(--w); aspect-ratio: 3 / 4; animation: drift 26s ease-in-out 1.4s infinite alternate; }
.media:hover .scene { animation-play-state: paused; }
.scene img { width: 100%; height: 100%; object-fit: cover; animation: settle 1.35s var(--ease) .07s both; }
.pin { --r: 17px; --len: calc(var(--r) + 42px); --x: calc(var(--r) * .85 + 35px); --y: calc(var(--r) * .53 + 18px); position: absolute; color: var(--ink); }
.pin.swimmer { --r: max(24px, var(--w) * .051); left: 47.9%; top: 48.6%; }
.pin.kelp { left: 58%; top: 62%; }
.pin .line { position: absolute; left: 0; top: -1.5px; width: var(--len); height: 3px; border-radius: 2px; background: #fff; transform-origin: 0 50%; rotate: 212deg; clip-path: inset(0 0 0 var(--r)); animation: draw .55s var(--ease) 1.1s both; }
.pin.kelp .line { rotate: -32deg; animation-delay: 1.35s; }
.pin .dot { position: absolute; left: calc(var(--r) * -1); top: calc(var(--r) * -1); width: calc(var(--r) * 2); height: calc(var(--r) * 2); border: 4px solid #fff; border-radius: 50%; box-shadow: 0 2px 12px rgba(0,0,0,.28); cursor: pointer; transition: scale .4s var(--ease); animation: pop .62s var(--ease) 1s both; }
.pin.kelp .dot { animation-delay: 1.25s; }
.pin:hover .dot { scale: 1.15; }
.pin .label { position: absolute; right: var(--x); bottom: var(--y); padding: 10px 15px; border-radius: 18px; background: #fff; font-size: clamp(13px, .95vw, 20px); font-weight: 500; line-height: 16px; text-align: left; white-space: nowrap; box-shadow: 0 6px 20px rgba(0,0,0,.16); animation: rise .7s var(--ease) 1.2s both; }
.pin.kelp .label { right: auto; left: var(--x); animation-delay: 1.45s; }
.pin .more { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .5s var(--ease), opacity .25s; }
.pin .more span { width: max-content; max-width: 0; min-height: 0; overflow: hidden; font-weight: 400; line-height: 20px; color: var(--soft); transition: max-width .5s var(--ease); }
.pin:hover .more, .pin.on .more { grid-template-rows: 1fr; opacity: 1; }
.pin:hover .more span, .pin.on .more span { max-width: 15em; }

/* narrow panel: no room beside the rings, so the labels hang under them */
@container (max-width: 400px) {
  .pin .line { display: none; }
  .pin .label, .pin.kelp .label { left: auto; right: -52px; bottom: auto; top: calc(var(--r) + 8px); padding: 8px 12px; }
  .pin.swimmer .label { right: -66px; }
  .pin .more span { white-space: normal; text-wrap: balance; }
  .pin:hover .more span, .pin.on .more span { max-width: 8.4em; }
}
@container (max-width: 400px) and (max-height: 420px) {
  .pin.swimmer .label { top: auto; bottom: calc(var(--r) + 8px); }
  .pin.kelp .label { right: auto; left: calc(var(--r) + 8px); top: -16px; }
  .pin.kelp:hover .more span, .pin.kelp.on .more span { max-width: 6em; }
}

/* white corner cut into the panel, with a concave curve on both sides */
.corner { position: absolute; right: 0; bottom: 0; display: flex; gap: clamp(10px, 1.3vw, 30px); padding: clamp(8px, .9vw, 20px) 6px 0 clamp(16px, 1.7vw, 38px); border-top-left-radius: 36px; background: #fff; animation: fade .6s 1.5s both; }
.corner::before, .corner::after { content: ""; position: absolute; width: 26px; height: 26px; background: radial-gradient(circle at 0 0, transparent 25.5px, #fff 26px); }
.corner::before { right: 0; bottom: 100%; }
.corner::after { right: 100%; bottom: 0; }
.reach a { display: grid; place-items: center; width: 44px; height: 44px; transition: color .2s, translate .3s var(--ease); }
.reach a:hover { color: #1c7a62; translate: 0 -2px; }
.reach svg { width: clamp(20px, 1.5vw, 32px); height: clamp(20px, 1.5vw, 32px); }

/* copy column */
.copy { position: relative; order: 1; display: flex; flex-direction: column; min-width: 0; padding-left: clamp(4px, 1.6vw, 40px); }
.nav { display: flex; align-items: center; padding-top: clamp(0px, .4vw, 8px); }
.brand { font-size: clamp(14px, 1.15vw, 26px); font-weight: 700; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; animation: rise .82s var(--ease) .14s both; }
.links { display: flex; gap: clamp(16px, 2.3vw, 60px); margin: 0 auto 0 clamp(30px, 5.2vw, 130px); font-size: clamp(14px, 1.02vw, 23px); font-weight: 500; }
.links li { animation: rise .82s var(--ease) both; animation-delay: calc(.28s + var(--i) * .07s); }
.links a { display: block; padding: 8px 0; background: linear-gradient(currentColor, currentColor) 0 calc(100% - 5px) / 0 1.5px no-repeat; transition: background-size .4s var(--ease); }
.links a:hover { background-size: 100% 1.5px; }
.tools { display: flex; align-items: center; }
.lang { display: flex; margin-right: clamp(8px, 1.2vw, 24px); animation: fade .8s .5s both; }
.lang button { min-height: 36px; padding: 0 7px; color: var(--soft); }
.lang button[aria-pressed="true"] { color: var(--ink); font-weight: 500; text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 6px; }
.burger { display: grid; align-content: center; gap: 6px; width: 38px; height: 36px; padding-left: 8px; animation: fade .8s .56s both; }
.burger i { display: block; width: 30px; height: 2px; border-radius: 2px; background: currentColor; transition: width .45s var(--ease); }
.burger:hover i:nth-child(2) { width: 20px; }

.words { margin-top: auto; padding: clamp(16px, 4svh, 60px) 0; }
h1 { font-size: clamp(34px, min(4.2vw, 7.2svh), 120px); font-weight: 600; line-height: 1.1; letter-spacing: -.022em; white-space: nowrap; }
h1 .ln { display: block; animation: rise .82s var(--ease) .64s both; }
h1 .ln + .ln { animation-delay: .72s; }
.chip { display: inline-block; margin: 0 .04em; padding: .06em .22em .14em; border-radius: .28em; color: #fff; background: var(--deep) url("https://images.pexels.com/photos/17697830/pexels-photo-17697830.jpeg?auto=compress&cs=tinysrgb&w=700") 50% 74% / 135% no-repeat; }
.text { max-width: 45ch; margin-top: clamp(14px, 3.2svh, 44px); font-size: clamp(15px, min(1.09vw, 1.9svh), 26px); line-height: 1.85; color: var(--soft); animation: rise .82s var(--ease) .8s both; text-wrap: pretty; }
.cta { display: inline-flex; align-items: center; gap: clamp(14px, 1.5vw, 30px); margin-top: clamp(16px, 5svh, 70px); font-size: clamp(15px, 1.1vw, 26px); font-weight: 500; animation: rise .82s var(--ease) .88s both; }
.cta i { display: grid; place-items: center; width: clamp(44px, 3.6vw, 84px); aspect-ratio: 1; border: 1.5px solid rgba(17,20,23,.55); border-radius: 50%; transition: background-color .25s, color .25s, translate .3s var(--ease); }
.cta:hover i { background: var(--ink); color: #fff; translate: 4px 0; }
.cta svg { width: 44%; height: 44%; }
.words .reach { display: none; }

/* drawer */
.veil { position: fixed; z-index: 60; inset: 0; background: rgba(5,20,20,.45); opacity: 0; pointer-events: none; transition: opacity .5s var(--ease); }
.veil.open { opacity: 1; pointer-events: auto; }
.drawer { position: fixed; z-index: 70; inset: 0 0 0 auto; display: flex; flex-direction: column; width: min(100%, 460px); padding: 20px 40px 40px; overflow: auto; color: #fff; background: var(--deep); visibility: hidden; transform: translateX(100%); transition: transform .6s var(--ease), visibility 0s .6s; }
.drawer.open { visibility: visible; transform: none; transition: transform .6s var(--ease); }
.shut { flex: none; align-self: flex-end; display: grid; place-items: center; width: 44px; height: 44px; margin-right: -12px; border-radius: 50%; transition: background-color .2s; }
.shut:hover { background: rgba(255,255,255,.12); }
.shut svg { width: 24px; height: 24px; }
.menu { display: grid; margin: clamp(12px, 4svh, 40px) 0 auto; border-top: 1px solid rgba(255,255,255,.16); }
.menu a { display: flex; align-items: baseline; justify-content: space-between; padding: clamp(10px, 2.2svh, 20px) 0; border-bottom: 1px solid rgba(255,255,255,.16); font-size: clamp(22px, 4svh, 34px); font-weight: 600; letter-spacing: -.02em; transition: padding-left .4s var(--ease); }
.menu a:hover { padding-left: 10px; }
.menu a span:last-child { font-size: 14px; font-weight: 400; letter-spacing: 0; color: rgba(255,255,255,.75); }
.meet { margin: 28px 0 22px; font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.85); }
.join { align-self: flex-start; padding: 14px 24px; border-radius: 99px; color: var(--ink); background: #fff; font-size: 16px; font-weight: 600; transition: background-color .2s; }
.join:hover { background: #d5ece3; }

@keyframes rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes slide { from { opacity: 0; transform: translateX(28px); } to { opacity: 1; transform: none; } }
@keyframes settle { from { transform: scale(1.06); } to { transform: none; } }
@keyframes pop { from { opacity: 0; transform: scale(.72); } to { opacity: 1; transform: none; } }
@keyframes draw { from { transform: scaleX(0); } to { transform: none; } }
@keyframes drift { from { transform: none; } to { transform: translate(1.6%, -1.1%); } }

html[lang="zh-CN"] h1 { letter-spacing: 0; line-height: 1.24; font-weight: 700; }
html[lang="zh-CN"] .chip { padding: 0 .2em .04em; }
html[lang="zh-CN"] .text { max-width: 31.5em; }
html[lang="zh-CN"] .menu a { letter-spacing: 0; }

@media (max-width: 1080px) {
  .hero { grid-template-columns: minmax(0,1fr) minmax(0,.78fr); }
  .links { display: none; }
  .tools { margin-left: auto; }
  .pin.kelp { --r: 14px; }
  .pin .dot { border-width: 3px; }
}
/* phone: the photo fills the screen and the copy lies on its dark lower half */
@media (max-width: 768px) {
  .hero { display: block; padding: 0; color: #fff; }
  .media { position: absolute; inset: 0; border-radius: 0; }
  .media::after { content: ""; position: absolute; inset: 0; background: linear-gradient(rgba(4,24,24,.62), rgba(4,24,24,.12) 24%, rgba(4,24,24,.2) 42%, rgba(4,24,24,.86) 68%, rgba(4,24,24,.94)); }
  .scene { --w: max(104cqw, 88cqh); top: calc(35cqh - var(--w) * .648); }
  .pin, .corner { display: none; }
  .copy { height: 100%; padding: 14px 20px 20px; }
  .lang button, .lang button[aria-pressed="true"] { color: #fff; }
  .words { padding: 0; }
  h1 { font-size: clamp(30px, 9.7vw, 60px); line-height: 1.16; }
  .chip { box-shadow: inset 0 0 0 1px rgba(255,255,255,.28); }
  .text { max-width: 40ch; margin-top: 20px; font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.88); }
  .cta { margin-top: 22px; font-size: 16px; }
  .cta i { border-color: rgba(255,255,255,.7); }
  .cta:hover i { background: #fff; color: var(--ink); }
  .words .reach { display: flex; gap: 12px; margin: 14px 0 0 -11px; animation: fade .8s 1s both; }
  .words .reach a:hover { color: #a9dcc9; }
  .drawer { padding: 14px 20px 32px; }
}
@media (max-height: 480px) and (min-width: 769px) {
  h1 { font-size: clamp(26px, 8.4svh, 40px); }
  .text { font-size: 14px; line-height: 1.6; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .pin .more { grid-template-rows: 1fr; opacity: 1; }
  .pin .more span { max-width: 15em; }
}
```

## Navigation
- **Layout:** in the flow at the top of the left column, about 42px tall, no background.
- **Content:** "SLACKWATER" (16.6px, 700, tracking 0.06em); links "Swims", "Tides", "Safety", "Journal" (14.7px, 500, 33px apart); at the right end the switch "EN 中文" (14px, active one #111417 with a 1.5px underline, the other #5B6268) and a button of three 30×2px bars, 6px apart.
- **Motion:** hovered link draws a 1.5px underline from the left in 400ms; on hover the middle bar shortens to 20px in 450ms.

## Copy
- **Layout:** pinned to the bottom of the left column, 36px bottom padding, starts 55px from the left edge.
- **Headline (60px, 600, line-height 1.1, tracking −0.022em, #111417):** "Cold water, / warm company". The word "water," is an inline block in #FFFFFF, padding .06em .22em .14em, radius .28em, filled with the same photo at `background: 50% 74% / 135%`.
- **Paragraph (15.7px / 1.85, #5B6268, max 45ch, 29px below):** "We lead small groups into the sea in the hour when the tide stands still. You bring a towel. We bring the safety kayak, a bright float and something hot for afterwards."
- **Action (45px below):** "Join a swim" (15.8px, 500) and, 21px to its right, a 52px circle with a 1.5px `rgba(17,20,23,.55)` outline and lucide `ArrowRight`. Hover: circle fills #111417, arrow turns white, circle moves 4px right in 250ms.

## Photo panel
- **Photo:** `https://images.pexels.com/photos/17697830/pexels-photo-17697830.jpeg?auto=compress&cs=tinysrgb&w=1400` (1400×1867). Placeholder colour #0B2B2C.
- **Pins:** ring of 4px white; a 3px white line leaves the ring's edge at 212° (label up left) or −32° (label up right); label is a white box, radius 18px, padding 10px 15px, 13.7px weight 500, shadow `0 6px 20px rgba(0,0,0,.16)`.
  - Swimmer: at 47.9 % / 48.6 % of the scene, ring 68px wide around the whole body (its radius is 5.1 % of the scene width, so it grows with the photo), label "You, on day one", second line "14 °C, about twelve minutes".
  - Kelp: at 58 % / 62 %, ring 34px wide, label "Kelp bed", second line "Float over it, feet up".
- **Pin behaviour:** hovering a pin grows its ring to 1.15 and opens the second line (#5B6268, 400) by animating the row from `0fr` to `1fr` and the text's `max-width` from 0 to 15em in 500ms, so the label grows in width and height. A click keeps it open and closes the other one (`aria-expanded` follows).
- **Cut corner:** white block at the lower right of the panel, about 193×57px, top left radius 36px, with a 26px concave curve above its right end and another to the left of its foot (radial gradients). It holds lucide `Phone`, `Mail`, `MapPin` at 21.6px in 44px targets; hover → #1C7A62 and 2px up.
- **Motion:** the whole scene, pins included, drifts 1.6 % right and 1.1 % up over 26s and back, and pauses while the pointer is over the panel.

## Drawer
- **Layout:** 460px wide #0B2B2C panel from the right over a `rgba(5,20,20,.45)` veil; slides in over 600ms.
- **Content:** close button (44px circle, lucide `X` 24px); rows "Swims / Five a week", "Tides / Slack at 07:40", "Safety / One guide to six", "Journal / Monthly" (34px weight 600, notes 14px white at 75 %, 1px white lines at 16 %); "Meet at the blue hut, north end of the beach. / Kettle on from seven." (15px / 1.7); white pill "Join a swim" (hover #D5ECE3).
- **Behaviour:** Escape, the veil, the close button or a link closes it and focus returns to the three-bar button. The page behind is `inert`.

## Language (EN / 中文)
- Default `en`; the choice is stored in `localStorage.lang` inside try/catch and mirrored to `<html lang>` (`en` / `zh-CN`). The switch stays visible at 390px.
- Every string goes through `t()`, which looks up the English text here. "Slackwater" stays in English. Switching must not replay the entrance. The Chinese dictionary must be exactly this:
```json
{
  "Slackwater · Guided sea swims": "Slackwater · 有人带队的海泳",
  "Main": "主导航",
  "Menu": "菜单",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Language": "语言",
  "Swims": "海泳",
  "Tides": "潮汐",
  "Safety": "安全",
  "Journal": "日志",
  "One swimmer seen from above in a green channel between beds of kelp": "俯瞰海藻床之间的绿色水道，一个人正在游泳",
  "You, on day one": "第一天的你",
  "14 °C, about twelve minutes": "水温 14 °C，大约十二分钟",
  "Kelp bed": "海藻床",
  "Float over it, feet up": "抬起脚，漂过去",
  "Call us": "打电话",
  "Write to us": "写邮件",
  "Find the beach": "海滩位置",
  "Cold": "一片",
  "water,": "冷水，",
  "warm company": "一群热心人",
  "We lead small groups into the sea in the hour when the tide stands still. You bring a towel. We bring the safety kayak, a bright float and something hot for afterwards.": "潮水停住的那一小时，我们带着小队下海。你带毛巾就好，护航皮艇、醒目的浮标和上岸后的热饮，都由我们准备。",
  "Join a swim": "报名下水",
  "Five a week": "每周五场",
  "Slack at 07:40": "07:40 平潮",
  "One guide to six": "一名教练带六人",
  "Monthly": "每月一篇",
  "Meet at the blue hut, north end of the beach.": "在海滩北头的蓝色小屋集合。",
  "Kettle on from seven.": "七点起就有热水。"
}
```

## Interaction
- Pins: hover opens a label in 500ms, a click (or Enter / Space on the label button) keeps it open, at most 1 stays open. Links, action, icons and the three bars react on hover within 200–450ms as listed above.

## Load
- Easing `cubic-bezier(.16,1,.3,1)`. 0ms the panel fades in 28px from the right over 1050ms while the photo settles from 1.06 to 1. From 140ms brand, links, headline lines, paragraph and action fade up 18px over 820ms, 70ms apart. From 1000ms the swimmer's ring pops from 0.72, its line draws outward, its label rises; the kelp pin follows 250ms later; the cut corner's icons fade in at 1500ms.

## Responsive
- Below 1080px the four links hide (they live in the drawer), columns become `1fr` and `.78fr`, the kelp ring shrinks to 28px. When the panel is 400px wide or less the lines hide, the labels hang 8px under their rings and the second line wraps at 8.4em.
- Below 769px: the photo is the full-screen background with the swimmer in the upper half, under a dark green gradient that reaches 94 % at the bottom; pins and cut corner hide; copy turns white; headline 9.7vw (38px at 390); paragraph 15px / 1.7; the three icons sit under the action.
- Every size stays one screen tall and fills the full width; above 1440px type grows with the window.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce` all entrances, the 26s drift and transitions are off (duration 0) and both pin labels are open from the start.

## Design constraints
- Use only #FFFFFF, #111417, #5B6268 and #0B2B2C, plus #1C7A62, #A9DCC9 and #D5ECE3 for hover. Colour comes from the photo.
- The upper left stays empty; do not fill it.
- Do not add sections, badges or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- Headline, paragraph, action, both pins and three icons are visible without scrolling at 1440.
- The 68px ring encloses the swimmer and the small ring lies on the dark kelp at 1024, 1440 and 1920.
- The cut corner has smooth concave curves with no hairline.
- At 390 the swimmer is visible above the headline, the switch is visible, no text wraps inside buttons and there is no sideways scroll.
- No real brands, logos or domains.
