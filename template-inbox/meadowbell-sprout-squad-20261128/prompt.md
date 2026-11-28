# Meadowbell — Plucky Sprout Squad hero: recreation prompt

Build a single-file **landing hero for an animated kids' farming series**, "Hollyoak's Plucky Sprout Squad", from a fictional studio, **Meadowbell**, in plain HTML, CSS and vanilla JS (no framework, no build step), with an **EN / 中文** switch.

The look is a sunny, hand-painted anime afternoon: a boy and his beagle lie on a grassy hillside looking up at a big blue sky full of cumulus clouds, with a green valley far off on the right. Centred white display type sits in the sky, and a row of three chapter cards sits on the grass.

## 1. Document

- `lang="en"`, title `Meadowbell — Hollyoak’s Plucky Sprout Squad`, viewport `width=device-width, initial-scale=1, viewport-fit=cover`.
- Border-box sizing, margins zeroed. html and body have `overflow-x: clip`; the page scrolls vertically.
- Body background `#69a83e` (the plate's bottom grass, for overscroll), text white, antialiased.
- Links have no underline. Buttons have no chrome and inherit font and colour. `:focus-visible` gets a 2px white outline at 3px offset.

## 2. Scene (nothing in the scene is drawn or animated in code)

Each URL must be exactly as written.

- **Plate:** ONE 9:8 background image, 2160×1920: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3ca5d10d-ea2f-4907-876f-33bde169469e.jpg
  - A deep-to-light blue sky fills the top 60%, with a tall cumulus cloud on the left, another on the right, and wispy streaks top-right.
  - The boy (messy brown hair, white shirt, blue shorts, hands behind his head) and a brown-and-white beagle lie at the left, looking up.
  - Grass and wildflowers fill the bottom third, softly blurred at the very bottom.
  - `<img class="plate" alt="" fetchpriority="high">` filling the stage (`object-fit: cover`), plus `<link rel="preload" as="image">`.
- **Video:** `meadow-loop-1920.mp4`, shipped next to the HTML (in the template download and in `preview.zip`), referenced by that relative path.
  - 1920×1920 H.264, 24 fps, 5.04 s, muted, about 4.7 MiB; loops, and the first frame equals the last.
  - It is a 2× lanczos upscale with mild sharpening of the original 960×960 render, which is still available at https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/d2cb5bef-f92b-4e91-ae93-8dc6555e56ac.mp4. The original is used at 1.35× (3× on Retina) and looks soft next to the 2160 plate. To rebuild the file: `ffmpeg -i <original>.mp4 -vf "scale=1920:1920:flags=lanczos,unsharp=5:5:0.85:5:5:0" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -movflags +faststart -an meadow-loop-1920.mp4`.
  - The grass ripples in steady waves, daisies nod, the boy's hair and shirt flutter, the dog's ears lift, and the clouds drift right.
  - It was rendered square from the plate, mirror-padded 120/1920 at the top and bottom. Lay it over the plate at **left 0, top −6.25%, width 100%, height 112.5%, `object-fit: fill`** so its middle sits exactly on the plate.
  - The video alone is feathered into the still with `mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent), linear-gradient(180deg, transparent 5.6%, #000 13%)` and `mask-composite: intersect` (`-webkit-mask-composite: source-in`). The still under it is not masked.
  - Markup: `<video muted loop playsinline preload="none" data-src="…">`. JS sets `src` from `data-src`, sets `preload="auto"` and calls `play()`, unless reduced motion is on, in which case the video never loads and the plate shows alone.
- **Zoomed out to 90%:** the scene is not full-bleed. Structure: `.scene` (aria-hidden, absolute, inset 0, overflow hidden, background `#3d8fd6`) > `.view` (absolute, left 5%, top 10%, width 90%, height 90%) > five mirror tiles plus `.stage` (absolute, inset 0, overflow hidden) holding the plate and the video.
  - The five tiles are the same plate (`object-fit: cover`, 100% × 100% of the view, no blur), mirrored so every seam continues the edge it touches:
    - left: `left: −100%; scaleX(−1)`;
    - right: `left: 100%; scaleX(−1)`;
    - top: `top: −100%; scaleY(−1)`;
    - top-left and top-right corners: `scale(−1,−1)`.
  - The bottom edge of the view sits on the frame's bottom edge, so the boy, dog and hillside read 10% smaller while the UI stays at its coordinates.

## 3. Frame and scaling

- **Frame:** the hero is **one 1440×1280 frame** (9:8) that scales with the viewport width: `--u: calc(100vw / 1440)`, height `1280u`, overflow hidden.
- **Placement:** every element below is absolutely positioned in frame units (`calc(var(--u) * N)`). Every font size is also in u.
- **On a 1440×900 screen:** the headline, buttons, boy and dog show first, and the chapters row sits just below the fold.

## 4. Type and colour

- One Google Fonts stylesheet (preconnect to fonts.googleapis.com and fonts.gstatic.com):
  `https://fonts.googleapis.com/css2?family=Grandstander:wght@900&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;500&family=ZCOOL+KuaiLe&display=swap`
- **Display:** **Grandstander 900**, a rounded, slightly bouncy face, all white, line-height 1, no wrap. Used for the logo, the kicker, the headline and the section title. Stack `"Grandstander","ZCOOL KuaiLe",system-ui,sans-serif`.
- **Text:** **Inter** 400/500. Stack `"Inter","Noto Sans SC",system-ui,sans-serif`.
- **Chinese (`html[lang="zh-CN"]`):** the display stack becomes `"ZCOOL KuaiLe","Grandstander",…` at weight 400. The logo stays Grandstander.
- **Colours:** text is white. The headline carries `text-shadow: 0 4u 18u rgba(28,70,120,.28)`. Button text green is `#5b875c`.
- **Grandstander metrics** (for cap-top placement): ascent .73, descent .27, cap height .66. With line-height L, the cap top sits `(L − fs)/2 + .07·fs` below the line box top.

## 5. Layout (1440×1280 frame; x, y are box top-left in u)

**Nav**
- **Logo** (link): "Meadowbell", Grandstander 29.5u, letter-spacing −.005em, at (31, 23). It is preceded by an 8u gap and a 30u white two-leaf sprout SVG (viewBox 32):
  `<path d="M15 29V17.5c0-4.2-2.6-7.3-7.4-7.9-2-.25-3.9.1-4.9.5.2 4.6 3 8.2 8 8.6 1.1.1 2.3 0 3.3-.3"/><path d="M17 29V15.5c.3-4.9 3.4-8.4 8.6-9 1.6-.2 3.4 0 4.4.4-.2 5.3-3.4 9.3-8.9 9.8-1.2.1-2.6 0-3.6-.3"/><rect x="15" y="15" width="2" height="15" rx="1"/>`, fill #fff.
- **Nav pill** (`<nav aria-label="Main">` holding a `<ul>`): 546×50 at (443, 13), radius 25u, background `rgba(173,196,174,.45)`, `backdrop-filter: blur(14u)`.
  - Inside: Farm · Gear · Chapters · Our Crew, Inter 500 19.5u, flex with 54u gaps, starting 49u in, vertically centred.
- **Language switch** (section 8): a pill at (1199, 14), 45u tall, in the same sage glass.
- **Join us:** a white pill, 105×45 at (1311, 14), green Inter 500 18.5u.

**Copy (centred on the frame)**
- **Kicker:** "HOLLYOAK’S", Grandstander 40.5u, letter-spacing .01em. Box top 200.2u, so the cap top lands at y = 203.
- **Headline** (h1): **"PLUCKY / SPROUT SQUAD"**, Grandstander 143.5u, letter-spacing −.005em, each line a block span 118u tall on a 118u line pitch. Box top 263.7u, so the first cap top lands at y = 261.
- **Subline:** Inter 400 21.2u / 27u, top 502u, three block lines: "Learn the Ways of the Meadow with" / "Hollyoak’s Plucky Sprout Squad! Each chapter is" / "packed with play, chores, and wonder."
- **Join us:** white pill, 144×59 at (550, 617), green Inter 500 22u.
- **Watch preview:** translucent mint pill `rgba(204,218,173,.6)` with `backdrop-filter: blur(14u)`, 184×58 at (707, 619). It holds a white rounded play triangle (18×20u, 10u gap) and white Inter 500 19.5u text. The triangle path (viewBox 18 20): `M3.5 1.6C2.2.8.5 1.7.5 3.3v13.4c0 1.6 1.7 2.5 3 1.7l11.3-6.7c1.3-.8 1.3-2.6 0-3.4z`.

**Chapters row** (`<section aria-label="Chapters">`)
- **Title** (h2): "CHAPTERS", Grandstander 36u, letter-spacing .01em, at (137, 866), with `text-shadow: 0 2u 12u rgba(30,70,40,.22)`.
- **Link:** "browse all chapters" plus a "›" chevron (6u gap), Inter 400 22u, top 873u, right edge at x = 1308 (`right: 132u`), with `text-shadow: 0 1u 8u rgba(30,70,40,.25)`.
- **Cards:** three 378×273 links at x = 133, 531, 929 (20u gaps), y = 913, radius 15u, overflow hidden.
  - Shadow `0 18u 40u −14u rgba(24,60,30,.45), 0 2u 6u rgba(24,60,30,.12)`.
  - Each has a 30×34u white rounded play triangle (same path) 20u in from the bottom-left, with `drop-shadow(0 2u 6u rgba(0,0,0,.25))`.
  - Each card has an aria-label (section 8).
  - Card art (756×546 WebP, `object-fit: cover`, `loading="lazy"`):
    1. a vegetable garden with tomato stakes and a cottage: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/cd2d844f-ae3f-4fa9-8067-b077530b6e71.webp
    2. a boy and dog on a hill path among sheep above the sea: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48f5b97e-c27c-4afd-9427-eb35aebd1751.webp
    3. a girl in a straw hat flying a kite on a breezy hill: https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/cde5384e-ce4d-423f-925a-451b779066e0.webp

## 6. Motion (UI only)

**Entrance:** Web Animations, run once on load, each with `fill: "backwards"` so nothing flashes before its turn and nothing stays pinned afterwards (hover transitions still work). Distances are `max(n·u, n·0.5)` px.

| Group (in DOM order) | Keyframes | Duration, easing | Delays |
|---|---|---|---|
| drop: logo, nav pill, language switch, Join us | opacity 0, translateY(−26) → none | 700 ms, `(.2,.8,.2,1)` | 80, 160, 240, 320 ms |
| blur: kicker | opacity 0, blur(14) → blur(0) | 900 ms, `(.2,.8,.2,1)` | 300 ms |
| spring: each headline line | opacity 0, translateY(55%) scale(.94), blur(16) → none | 950 ms, `(.34,1.56,.64,1)` | 420, 580 ms (0.16 s apart) |
| rise: subline, Join us, Watch preview, chapters title, browse link, card 1–3 | opacity 0, translateY(30) → none | 800 ms, `(.2,.8,.2,1)` | 760 ms + 80 ms each |

**Hover:**
- Cards lift −8u (.45s `(.2,.8,.2,1)`) and their art zooms to 1.05 (.7s).
- Pills and nav links rise −2u (.3s).
- The chevron nudges 4u right (.3s).

**Reduced motion:** no video, no entrance animations, `transition: none` everywhere.

## 7. Phones (≤ 820px)

- **Hero:** `height: auto; min-height: max(100svh, 920px)`, a flex column with padding 16px 0 28px. Every absolutely placed element becomes `position: relative` in flow.
- **Scene:** the 9:8 plate and video sit in one box with `height: 100%; aspect-ratio: 9/8`, `left: 18%; transform: translateX(−18%)`, so the boy and dog stay in view. On phones the view fills that box (inset 0), the mirror tiles are hidden and the video has no mask.
- **Nav:** a 16px-padded row with an 8px gap.
  - The logo is 22px (22px sprout) and pushes the rest right.
  - The nav pill is hidden.
  - The language switch is 36px tall with 12.5px text.
  - Join us is 36px tall, 16px padding, 14px text.
- **Copy:** a centred column, margin-top 56px, 16px side padding.
  - The kicker is 19px.
  - The headline is 51px on a 47px pitch (46px in Chinese), margin-top 10px.
  - The subline is 15/21px, max 340px. Its lines run inline: English adds a space between them via `span+span::before`; Chinese doesn't.
  - Kicker and subline get `text-shadow: 0 1px 10px rgba(28,70,120,.55), 0 0 2px rgba(28,70,120,.35)` because they cross the white cloud.
  - The buttons sit in a row with a 12px gap, margin-top 22px, 46px tall, 22px padding, 16px text.
- **Chapters:** pushed to the bottom (`margin-top: auto`), a grid with the title (22px) left and the link (14px) right.
  - Below them, a swipeable row of cards: `overflow-x: auto`, `scroll-snap-type: x mandatory`, hidden scrollbar, 12px gaps, bleeding to the screen edges with 16px padding.
  - Cards are `min(76vw, 320px)` wide at the 378/273 ratio, radius 12px, with a 22×26px play icon 14px from the corner.

## 8. Language (EN / 中文)

- **Switch:** a `role="group"` (aria-label "Language") pill holding two buttons, `EN` and `中文`, with `data-lang` and `aria-pressed`. Desktop: 5u padding, 2u gap, buttons 11u padding, Inter 500 15.5u, white. The pressed one is a white pill with green text (.25s transition).
- Default `en`. Read and write `localStorage.lang` inside try/catch. On change, set `<html lang>` to `en` or `zh-CN` and update `document.title`.
- **Translation:** `t(s) = lang === "zh" ? ZH[s] ?? s : s`. Text elements carry `data-t` (the English is remembered in `data-en` on first run). aria-labels carry `data-ta` with the English label. "Meadowbell" stays English.
- **Chinese headline:** 112u, box top 252u, because ZCOOL KuaiLe glyphs fill more of the em box than Grandstander capitals.

The dictionary must be exactly this:

```json
{
  "Farm": "农场", "Gear": "装备", "Chapters": "章节", "Our Crew": "伙伴们", "Join us": "加入我们", "Main": "主导航", "Language": "语言",
  "HOLLYOAK’S": "霍利奥克村的", "PLUCKY": "勇敢的", "SPROUT SQUAD": "小芽探险队",
  "Learn the Ways of the Meadow with": "跟着霍利奥克村的勇敢小芽队，",
  "Hollyoak’s Plucky Sprout Squad! Each chapter is": "学会草地上的生活之道！每一章都",
  "packed with play, chores, and wonder.": "装满了游戏、农活和惊奇。",
  "Watch preview": "观看预告", "CHAPTERS": "章节", "browse all chapters": "浏览全部章节",
  "Chapter 1: The Garden Plot": "第 1 章：小菜园", "Chapter 2: The Hill Path": "第 2 章：山间小路", "Chapter 3: Kite Weather": "第 3 章：放风筝的好天气",
  "Meadowbell — Hollyoak’s Plucky Sprout Squad": "Meadowbell — 霍利奥克村的勇敢小芽队"
}
```

## 9. Acceptance check (1440×1280)

- Logo (31, 23), nav pill 546×50 at (443, 13), Join us 105×45 at (1311, 14), Join us 144×59 at (550, 617), Watch preview 184×58 at (707, 619), CHAPTERS at (137, 866), browse link ending at x = 1308, cards 378×273 at x = 133 / 531 / 929, y = 913.
- The grass visibly ripples, the boy's hair and the dog's ears move, and the clouds drift.
- The video lines up exactly with the still: the first frame and the plate are indistinguishable side by side.

## 10. Design constraints

- Keep every string, coordinate and URL as listed.
- The scene is the plate, its mirror tiles and the video, nothing else: no CSS or canvas clouds, grass, particles or parallax.
- All type is white; the only coloured text is the green on white pills.
- Glass is used only for the nav pill, the language switch and Watch preview; there are no other panels or overlays on the scene.
