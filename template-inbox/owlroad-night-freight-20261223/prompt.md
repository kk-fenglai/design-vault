# Prompt: Owlroad "Loaded after dark" night freight site

Build a one-screen **site for a fictional overnight haulage company, Owlroad**. The first view is an aerial photo of a dark forest filling the window, with one white lorry on a hidden road running down the exact middle. A four-line uppercase headline sits above the lorry on the same axis, two promises stand left and right of the cab, and a red-orange clock ring beside the trailer turns slowly while the light goes from night to dawn. Use React 19 with Tailwind CSS v4 (its reset is enough, the stylesheet below holds every rule), motion/react 12 or later for the entrances and lucide-react for the arrow. The one image is listed with its exact URL. Fonts from Google Fonts: Exo 2 (800) for the headline and brand, Public Sans (400, 600, 700) for the rest, Noto Sans SC (400, 700, 900) for Chinese. With an EN / 中文 switch (English by default).

## Scene and scale
- The page is exactly one screen: `height: 100svh`, background #0A0B0C, nothing scrolls.
- Reference viewport 1440×900. One unit `--u` is `min(100svh / 900, 100vw / 806)`, so it equals 1px at 1440×900 and every size grows with the window. The copy stage is 1280 units wide, centred.
- The photo keeps its 1.7774 : 1 shape. Its height `--hs` is `max(133svh, 57vw)`. It is placed so the lorry's nose (49.4 % / 64.3 % of the photo) always lands on the vertical axis at `--front`, 77svh from the top. Copy near the cab is positioned from `--front` too, so lorry and copy stay together at every size.

## Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Exo+2:wght@800&family=Noto+Sans+SC:wght@400;700;900&family=Public+Sans:wght@400;600;700&display=swap`

Paste this stylesheet as it is. It covers the scene, light, mist, bar, headline, clock, promises, Chinese type, phones and reduced motion.
```css
*, *::before, *::after { box-sizing: border-box; }
html, body { height: 100%; margin: 0; overflow-x: clip; background: #0a0b0c; }
.frame {
  --u: min(100svh / 900, 100vw / 806);
  --hs: max(133svh, 57vw);
  --front: 77svh;
  position: relative; width: 100%; height: 100svh; overflow: hidden; background: #0a0b0c; color: #f9f9f9;
  font-family: "Public Sans", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased;
}
.frame a { color: inherit; text-decoration: none; }

/* The scene keeps the photo's own shape. The truck's nose always lands on --front, its axis on the middle of the window. */
.scene {
  position: absolute; width: calc(var(--hs) * 1.7774); height: var(--hs);
  left: calc(50vw - var(--hs) * .8783); top: calc(var(--front) - var(--hs) * .643);
  transform-origin: 49.4% 64%; will-change: transform; animation: drift 48s ease-in-out infinite alternate;
}
.scene img { display: block; width: 100%; height: 100%; object-fit: cover; filter: brightness(.74) saturate(.5) contrast(1.06); }
.beam {
  position: absolute; left: 49.4%; top: 64%; width: 9%; height: 17%; transform: translateX(-50%);
  background: radial-gradient(60% 100% at 50% 0, rgba(255, 226, 178, .5), rgba(255, 214, 150, .16) 55%, transparent 100%);
  clip-path: polygon(41% 0, 59% 0, 100% 100%, 0 100%);
}
.night, .dawn, .shade { position: absolute; inset: 0; pointer-events: none; }
.backdrop { position: absolute; inset: 0; overflow: hidden; }
.night { background: rgba(14, 24, 36, .3); }
.dawn { background: linear-gradient(200deg, rgba(255, 158, 96, .3), rgba(255, 178, 130, .12) 45%, transparent 78%); opacity: 0; animation: dawn 48s ease-in-out infinite alternate; }
.shade {
  background:
    radial-gradient(46% 34% at 50% 26%, rgba(6, 8, 9, .5), transparent 100%),
    radial-gradient(30% 32% at 33% 80%, rgba(6, 8, 9, .72), transparent 100%),
    radial-gradient(30% 32% at 67% 80%, rgba(6, 8, 9, .72), transparent 100%),
    linear-gradient(rgba(6, 8, 9, .5), transparent 16%);
}
.mist { position: absolute; width: 70%; height: 34%; border-radius: 50%; background: radial-gradient(closest-side, rgba(196, 208, 216, .2), transparent); pointer-events: none; }
.mist.a { left: -18%; top: 16%; animation: mist 38s ease-in-out infinite alternate; }
.mist.b { right: -22%; top: 34%; animation: mist 46s ease-in-out infinite alternate-reverse; }

.bar { position: absolute; z-index: 2; inset: 0 0 auto; display: flex; align-items: center; justify-content: space-between; padding: clamp(16px, 1.55vw, 40px) clamp(20px, 2.8vw, 64px); }
.brand { display: flex; align-items: center; gap: 10px; font: 800 calc(22 * max(var(--u), .9px))/1 "Exo 2", sans-serif; color: #f7f5ef; }
.brand svg { width: 1.5em; height: 1.1em; }
.tools { display: flex; align-items: center; gap: clamp(18px, 2vw, 40px); font-size: calc(15 * max(var(--u), .94px)); font-weight: 600; }
.book { display: flex; align-items: center; gap: 6px; min-height: 32px; white-space: nowrap; }
.book span { background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1.5px no-repeat; padding-bottom: 3px; transition: background-size .35s; }
.book svg { width: 1.1em; height: 1.1em; transition: transform .25s; }
.book:hover span { background-size: 0 1.5px; background-position: 100% 100%; }
.book:hover svg { transform: translate(2px, -2px); }
.lang { display: flex; gap: 10px; }
.lang button { all: unset; cursor: pointer; min-height: 32px; display: grid; place-items: center; color: #c9ccce; }
.lang button[aria-pressed="true"] { color: #f9f9f9; background: linear-gradient(#d6523a, #d6523a) 0 100% / 100% 1.5px no-repeat; }
.frame :is(a, button):focus-visible { outline: 2px solid #f7f5ef; outline-offset: 4px; }

.stage { position: absolute; left: 50%; top: 0; width: calc(1280 * var(--u)); height: 100%; transform: translateX(-50%); }
.eyebrow { position: absolute; top: calc(104 * var(--u)); width: 100%; margin: 0; text-align: center; font-size: calc(13.5 * max(var(--u), .9px)); line-height: 1; font-weight: 700; letter-spacing: .16em; text-indent: .16em; text-transform: uppercase; color: #f7f5ef; }
.headline { position: absolute; top: calc(134 * var(--u)); width: 100%; margin: 0; text-align: center; font: 800 calc(69.5 * var(--u))/.86 "Exo 2", "Noto Sans SC", sans-serif; letter-spacing: -.012em; text-transform: uppercase; color: #f7f5ef; text-shadow: 0 .22em .52em rgba(0, 0, 0, .5); }
.headline span { display: block; white-space: nowrap; animation: line .9s cubic-bezier(.16, 1, .3, 1) both; animation-delay: calc(.28s + var(--i) * .09s); }

.mark { position: absolute; left: calc(50% - 92 * var(--u)); top: calc(var(--front) - 172 * var(--u)); width: calc(52 * var(--u)); height: calc(52 * var(--u)); overflow: visible; fill: none; stroke: #d6523a; stroke-width: 1.7; stroke-linecap: round; }
.hand { transform-origin: 26px 26px; animation: hand 48s ease-in-out infinite alternate; }

.feature { position: absolute; top: calc(var(--front) - 90 * var(--u)); width: calc(268 * var(--u)); }
.f-left { right: calc(50% + 122 * var(--u)); text-align: right; animation: left .75s cubic-bezier(.16, 1, .3, 1) .82s both; }
.f-right { left: calc(50% + 122 * var(--u)); animation: right .75s cubic-bezier(.16, 1, .3, 1) .9s both; }
.feature svg { display: block; width: calc(40 * var(--u)); height: calc(36 * var(--u)); fill: #f9f9f9; }
.f-left svg { margin-left: auto; }
.feature h2 { margin: calc(26 * var(--u)) 0 calc(14 * var(--u)); font-size: calc(21.5 * var(--u)); line-height: 1.04; font-weight: 700; letter-spacing: -.008em; text-transform: uppercase; }
.feature h2 span { display: block; white-space: nowrap; }
.feature p { margin: 0; font-size: calc(13.75 * var(--u)); line-height: 1.45; color: #e6e8e9; text-wrap: balance; }

html[lang="zh-CN"] .headline { font-weight: 900; line-height: 1.09; letter-spacing: .04em; text-indent: .04em; top: calc(130 * var(--u)); font-size: calc(57 * var(--u)); }
html[lang="zh-CN"] .eyebrow { letter-spacing: .08em; text-indent: .08em; }
html[lang="zh-CN"] .feature h2 { letter-spacing: 0; line-height: 1.2; }
html[lang="zh-CN"] .feature p { line-height: 1.65; word-break: keep-all; }
html[lang="zh-CN"] .f-left p { margin-right: -.5em; }

@keyframes line { from { opacity: 0; transform: translateY(.26em); clip-path: inset(100% -30% 0 -30%); } to { opacity: 1; transform: none; clip-path: inset(-80% -30% -100% -30%); } }
@keyframes left { from { opacity: 0; transform: translate(-12px, 8px); } }
@keyframes right { from { opacity: 0; transform: translate(12px, 8px); } }
@keyframes drift { to { transform: scale(1.035); } }
@keyframes dawn { to { opacity: 1; } }
@keyframes mist { to { transform: translate(16%, 8%); } }
@keyframes hand { to { transform: rotate(270deg); } }

@media (max-width: 699px), (max-aspect-ratio: 1/1) {
  .frame { --u: min(100svh / 844, 100vw / 390); --hs: max(111svh, 76vw); --front: 61svh; }
  .stage { width: 100%; }
  .shade { background: linear-gradient(rgba(6, 8, 9, .6), rgba(6, 8, 9, .34) 34%, transparent 42%, transparent 54%, rgba(6, 8, 9, .82) 72%); }
  .eyebrow { top: calc(88 * var(--u)); font-size: calc(12 * var(--u)); }
  .headline { top: calc(112 * var(--u)); font-size: calc(46 * var(--u)); line-height: .88; }
  html[lang="zh-CN"] .headline { top: calc(110 * var(--u)); font-size: calc(37 * var(--u)); }
  .mark { left: calc(50% - 84 * var(--u)); top: calc(var(--front) - 96 * var(--u)); }
  .feature, .f-right { left: calc(20 * var(--u)); right: calc(20 * var(--u)); width: auto; text-align: left; padding-left: calc(56 * var(--u)); }
  .f-left { top: calc(568 * var(--u)); }
  .f-right { top: calc(702 * var(--u)); }
  .feature svg { position: absolute; left: 0; top: 0; }
  .feature h2 { margin: 0 0 calc(8 * var(--u)); font-size: calc(20 * var(--u)); }
  .feature p { font-size: calc(14.5 * var(--u)); max-width: 21em; }
}
@media (prefers-reduced-motion: reduce) {
  .frame *, .frame *::before { animation: none !important; transition: none !important; }
}
```

## Photo and light
- **Layout:** one `.backdrop` fills the window and holds, back to front: scene, night wash, dawn wash, two mist clouds, reading shade. No blend modes, so the light stays cheap to animate.
- **Photo:** `https://images.pexels.com/photos/10841111/pexels-photo-10841111.jpeg?auto=compress&cs=tinysrgb&w=2600` (must be exactly this URL, 2600×1463), filter `brightness(.74) saturate(.5) contrast(1.06)`.
- **Headlight:** a wedge 9 % × 17 % of the scene from the lorry's nose downward, `rgba(255,226,178,.5)` fading to 0.
- **Night:** flat `rgba(14,24,36,.3)`. **Dawn:** a 200deg gradient from `rgba(255,158,96,.3)` at the top right, opacity 0 → 1 over 48s and back.
- **Motion:** the scene scales 1 → 1.035 around the lorry's nose over 48s and back; mist clouds slide 16 % sideways over 38s and 46s.

## Top bar
- **Layout:** absolute over the photo, 22px / 40px padding at 1440, about 77px tall, no background, no line under it.
- **Content:** left, an owl mark (two #F7F5EF rings, a #D6523A beak) and "Owlroad" (Exo 2, 22px, 800); right, "Book a run" (15px, 600, 1.5px underline) with lucide `ArrowUpRight`, linking to `mailto:nights@owlroad.example`, then the switch "EN 中文", active one #F9F9F9 with a 1.5px #D6523A underline, the other #C9CCCE.
- **Motion:** on hover the underline leaves to the right in 350ms and the arrow moves 2px up and right in 250ms.

## Headline
- **Eyebrow (104px from the top, 13.5px, 700, tracking .16em, uppercase, #F7F5EF):** "Night freight, 9pm to 6am".
- **Headline (134px from the top, Exo 2, 69.5px, 800, line-height .86, tracking −.012em, uppercase, #F7F5EF, shadow `0 .22em .52em rgba(0,0,0,.5)`):** "Loaded / after dark, / there before / you open.", four centred lines. Its foot stays about 20px above the trailer.

## Clock
- **Layout:** a 52px ring, its left edge 92px left of the axis and its top 172px above `--front`.
- **Style:** stroke 1.7px #D6523A, round caps. The ring is open: 270° drawn from the left (9 o'clock) clockwise to the bottom (6 o'clock). One 13px hand and a 2.4px centre dot.
- **Motion:** the hand turns 270° over 48s and back, in step with the dawn wash.

## Two promises
- **Layout:** each 268px wide, icon top 90px above `--front`, inner edges 122px from the axis. The left one is right aligned, the right one left aligned.
- **Style:** 40×36px solid #F9F9F9 icon; 26px gap; title 21.5px / 1.04, 700, uppercase, two lines; 14px gap; text 13.75px / 1.45, 400, #E6E8E9, balanced.
- **Left:** icon of two docks joined by three dots; "One driver, / dock to dock"; "The person who loads your pallets is the person who hands them over. No depot in between."
- **Right:** icon of three stepped speech bubbles; "Three texts / before breakfast"; "You hear from us when the doors shut, at the halfway stop and when your goods are inside."

## Language (EN / 中文)
- Default `en`; the choice is stored in `localStorage.lang` inside try/catch and mirrored to `<html lang>` (`en` / `zh-CN`). The switch stays visible at 390px.
- Every string goes through `t()`, which looks up the English text here. "Owlroad" stays in English. Switching must not replay the entrance. Chinese headline: 57px, 900, line-height 1.09, tracking .04em. Chinese body text breaks only at punctuation (`word-break: keep-all`). The Chinese dictionary must be exactly this:
```json
{
  "Owlroad · Night freight": "Owlroad · 夜间货运",
  "White articulated lorry seen from above on a narrow road through dark forest": "俯拍：一辆白色半挂货车行驶在穿过深色森林的窄路上",
  "Language": "语言",
  "Book a run": "预订一趟",
  "Night freight, 9pm to 6am": "夜间货运，晚九点到早六点",
  "Loaded": "天黑装车",
  "after dark,": "连夜赶路",
  "there before": "你开门前",
  "you open.": "货已到店",
  "One driver,": "一名司机",
  "dock to dock": "从头送到尾",
  "The person who loads your pallets is the person who hands them over. No depot in between.": "谁装的货，就由谁交到对方手上，中途不进中转仓。",
  "Three texts": "早饭之前",
  "before breakfast": "收到三条消息",
  "You hear from us when the doors shut, at the halfway stop and when your goods are inside.": "关上车厢门时、中途休息时、货物入库时，我们都会告诉你。"
}
```

## Interaction
- Pointer: only the link and the switch react (250–350ms). Keyboard focus shows a 2px #F7F5EF outline, 4px away.

## Load
- Easing `cubic-bezier(.16,1,.3,1)`. The photo, bar and eyebrow are there at 0ms. From 280ms the headline lines rise .26em out of a clip mask over 900ms, 90ms apart. At 820ms the left promise slides in from −12px / 8px over 750ms, at 900ms the right one from 12px / 8px.

## Responsive
- Below 700px wide, or when the window is taller than wide: `--u` becomes `min(100svh / 844, 100vw / 390)`, `--front` 61svh, photo height `max(111svh, 76vw)`. Eyebrow 12px at 88px, headline 46px at 112px, Chinese headline 37px.
- The promises stack below the cab at 568px and 702px, left aligned with a 20px margin, icon on the left and text 56px in; titles 20px, text 14.5px. A dark gradient (82 % from 72 % down) sits behind them.
- The clock moves to 84px left of the axis, 96px above `--front`.

## Reduced motion / fallback
- With `prefers-reduced-motion: reduce` every animation and transition is off (duration 0): night light, clock hand at 9 o'clock, all copy visible.

## Design constraints
- One accent, #D6523A, used 3 times: beak, active language, clock. No boxed buttons, cards, borders or panels.
- Nothing may cover the lorry between the headline and the promises.
- Do not add sections, badges, figures or copy that are not listed above.

## Acceptance check (1440×900 and 390×844)
- The lorry stands on the vertical middle of the window at 390, 1440 and 2560 wide, and the headline does not touch it.
- Headline, both promises, clock, link and switch are visible without scrolling.
- After 48s the forest is warmer and the clock hand points down; all copy is still readable.
- At 390 no text is cut and there is no sideways scroll.
- No real brands, logos or domains.
