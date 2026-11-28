# Zestwell — Citrus Season gallery hero: recreation prompt

Build a single-screen hero (one HTML file, no build step, three.js from a CDN) for a fictional art-print shop called **Zestwell**. The hero is a first-person **3D curved gallery passage** rendered in WebGL: prints hang on both walls of a ring-shaped corridor, and scrolling or dragging walks the visitor forward along the curve. Clicking a print glides the camera up to it, and Esc or a click on empty space steps back. A huge condensed "CITRUS SEASON" headline, a kicker, a call-to-action link, two round arrow buttons, a hint and an **EN / 中文** switch sit over the scene. Warm cream, butter and blush, with deep plum-ink type. There is no nav bar: the hero is one block that a page can place under its own nav.

## 1. Assets

| Asset | Exact URL | How it is used |
|---|---|---|
| Artwork sheet (one PNG, 1744 × 2336 px, 3 × 3 grid of nine portrait prints separated by thin white gutters) | Must be exactly this URL (the image proxy): https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1744&q=85 | The only image. Each print is a crop of it, set by texture offset and repeat. The proxy sends Access-Control-Allow-Origin: *, so load it with crossOrigin "anonymous". |
| three.js | https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js | ES module through an import map, with the key "three" pointing at that URL. |

**Sheet cell boxes in source pixels.** Columns run x 0–575, 585–1158 and 1168–1743. Rows run y 0–769, 779–1545 and 1555–2335. Inset every cell by 6 px on all sides to drop the white gutters. Print i (0–8) uses column i mod 3 and row floor(i / 3): x = colStart + 6, y = rowStart + 6, w = colEnd − colStart − 12, h = rowEnd − rowStart − 12.

**Texture crop.** Clone the sheet texture for each print and set repeat = (w / 1744, h / 2336) and offset = (x / 1744, 1 − (y + h) / 2336), because the v axis is flipped. Use colorSpace SRGB and anisotropy set to the renderer maximum. Until the sheet loads, the print planes are flat #F6EAD8.

**The nine prints, in sheet order.**

| i | Title | Artist | Year |
|---|---|---|---|
| 0 | Lemons on Gingham | Tova Lindqvist | 2024 |
| 1 | Oranges & Stripe | Elise Marten | 2024 |
| 2 | Pink Blooms | Soren Vale | 2023 |
| 3 | Citrus Jug | Nora Feldt | 2024 |
| 4 | Teacup & Lemon | Ada Kerrow | 2023 |
| 5 | Blood Orange Bowl | Pim Halden | 2024 |
| 6 | Lemon Tree, Window | Ines Morrow | 2022 |
| 7 | Grapefruit Halves | Juno Basset | 2024 |
| 8 | Daisies in Stripes | Wren Calloway | 2023 |

## 2. Fonts

One Google Fonts stylesheet with preconnect, display=swap:

`https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Newsreader:ital,wght@0,400;0,500;1,400&family=Noto+Serif+SC:wght@400;500;700&family=Oswald:wght@600&display=swap`

| Family | Use |
|---|---|
| Oswald 600 | The headline |
| Newsreader 500 and italic 400 | The labels painted on the 3D wall |
| DM Mono 400 | Kicker, hint, link, language switch |
| Noto Serif SC | All Chinese text (section 10) |

Stacks: serif "Newsreader", "Noto Serif SC", Georgia, serif. Mono "DM Mono", "Noto Serif SC", ui-monospace, monospace. Condensed "Oswald", "Noto Serif SC", "Arial Narrow", sans-serif.

## 3. Tokens and base

- Colours: --wall #FFF9EC (background, scene, fog), --ink #3A3550 (all text, borders, active states), --ink-60 rgba(58,53,80,.6), --ink-35 rgba(58,53,80,.35).
- Border-box sizing. html and body are 100% tall, overflow hidden, background --wall. Text --ink, antialiased. Buttons have no chrome and inherit the font. Links have no underline. Icons are inline SVG with no fill, stroke currentColor, stroke width 1.6, round caps and joins. `:focus-visible` gets a 2px --ink outline at 2px offset.
- The hero is `section.hero`: position relative, height 100vh then 100svh, overflow hidden, background --wall, touch-action none, cursor grab (grabbing while dragging, pointer over a print). The WebGL canvas fills it absolutely. A `#veil` div in --wall covers it for the load fade. An overlay `.ui` (absolute inset 0, z-index 2, pointer-events none) holds the text; only its buttons and links take pointer events, so dragging over the headline still walks.

## 4. Scaling

- One design unit, --u = min(100vw / 1440, 100vh / 900). "N u" below means calc(N × var(--u)), on a 1440 × 900 frame.
- Every font size of 20u or less is wrapped as max(11px, …). Tap targets are at least 24 px.
- Small-screen layout applies when ANY of these match: (max-width: 819px), (orientation: portrait) and (max-width: 1100px), or (orientation: landscape) and (max-height: 500px). There --u becomes 1px. JavaScript uses the same query with matchMedia.

## 5. The 3D room (three.js)

**Renderer and camera.**
- Renderer: antialias on, pixel ratio min(devicePixelRatio, 2), output colorSpace SRGB, no tone mapping. Size it to the hero's client size (setSize with updateStyle false).
- Scene background #FFF9EC, linear fog #FFF9EC from 10 to 46.
- PerspectiveCamera with near 0.05 and far 100. The vertical FOV is 56° when width ≥ height and 70° when width < height. Update on resize.
- Every surface uses MeshBasicMaterial (unlit); the shading comes from gradient textures. A hemisphere light (0xfffdf6 / 0xe9cfa6, 1.55) and an ambient light (0xfff6e6, 0.55) are added but do nothing to basic materials.

**Geometry. Units are metres; the ring's centre is the origin.**
- Outer radius R = 18, inner radius RIN = 12.2, wall height H = 6.2. The corridor is 5.8 m wide.
- Outer wall: open CylinderGeometry(18, 18, 6.2, 160), BackSide, raised by 3.1. Texture: a 4 × 256 vertical canvas gradient 0 #F5EBD8, .2 #FBF3E3, .6 #FBF3E3, .86 #F8EDD9, 1 #EFDFC4.
- Inner pillar: open CylinderGeometry(12.2, 12.2, 6.2, 120), FrontSide, raised by 3.1. Gradient 0 #F7EEDD, .3 #FFFAF0, .8 #FDF5E6, 1 #F1E1C6.
- Floor: CircleGeometry(18, 160) rotated −90° about X. Its 1024² canvas texture is a radial gradient from radius 512 × 12.2 / 18 out to 512: 0 #EDD6B0, .55 #F3E1C3, 1 #EFDAB8.
- Ceiling: CircleGeometry(18, 160), colour #FAF1E0, BackSide, rotated −90° about X, at y = 6.2.
- All canvas textures use colorSpace SRGB.

**Prints and frame groups.**
- Each print is PW = 1.36 m wide and PH = 1.36 × 763 / 567 ≈ 1.83 m tall, centred at PY = 1.95.
- Outer (right) wall: 36 prints at angles s × 2π / 36, each group at radius 17.98 looking at the origin; print index s mod 9.
- Inner (left) wall: 24 prints at angles (k + 0.5) × 2π / 24, each group at radius 12.22 looking at twice its own position; print index (k + 4) mod 9.
- Each print plane stores { i, angle, wall } in userData.
- Each group, in local z order:
  1. Halo: plane 2.1 PW × 1.75 PH at y PY + 0.05, z 0.005. 256² radial gradient, white at 0.95 alpha to 35% radius, then fading to 0. Transparent, no depth write, fogged.
  2. Shadow: plane 1.25 PW × 1.18 PH at (0.05, PY − 0.06, 0.01). Radial gradient rgba(120,90,50,.28) to 25% radius, then fading to 0. Transparent, no depth write.
  3. Frame: box (PW + 0.07) × (PH + 0.07) × 0.06, colour #D3AA72, centred at (0, PY, 0.045).
  4. Print plane: PW × PH at z 0.077, with that print's crop.
  5. Label: plane 0.92 × (0.92 × 260 / 640) at (−PW/2 + 0.46, PY − PH/2 − 0.42, 0.02), left-aligned with the print. Its texture is a transparent 640 × 260 canvas, one per print shared by every copy: the artist in 500 58px Newsreader at (30, 82), the title in italic 400 54px Newsreader at (30, 150), and "YEAR · PRINT" in 400 30px DM Mono at 70% alpha at (30, 215), all #3A3550. Draw after document.fonts.ready. In Chinese the title is 500 50px Noto Serif SC and "PRINT" is 版画; on every language switch, `document.fonts.load()` the Noto Serif SC glyphs for those strings, redraw all nine canvases and set needsUpdate.

**Camera pose model.** A pose is (th, r, yaw, y, pitch):
- Position = (r·cos th, y, r·sin th).
- Forward is the tangent (sin th, 0, −cos th), so the ring's centre is on the left; walking forward means th decreases. The outward normal is (cos th, 0, sin th).
- View direction = cos(yaw)·tangent + sin(yaw)·normal; the camera looks at position + direction + (0, pitch, 0). Yaw 0 looks down the passage, +π/2 faces the outer wall, −π/2 the inner wall.

| Pose | Desktop and landscape | Portrait small screens |
|---|---|---|
| Walk | r 15.6, yaw −0.30, y 1.92, pitch −0.12 | r 15.4, yaw −0.42, y 1.90, pitch −0.10 |
| Focus, outer-wall print | r 18 − 4.26, yaw +π/2, y PY − 0.52, pitch 0 | r 18 − 5.2, yaw +π/2, y PY − 1.05, pitch 0 |
| Focus, inner-wall print | r 12.2 + 4.26, yaw −π/2, y PY − 0.52, pitch 0 | r 12.2 + 5.2, yaw −π/2, y PY − 1.05, pitch 0 |

- Starting angle th = 0 + D. The walk offset D is 0.14 rad, or 0.14 + 0.9 × (2π / 36) on portrait small screens.
- The walk view shows a cream curved corridor with a big print near-left on the convex inner wall, a big print near-right on the concave outer wall, smaller prints receding along both walls and the beige floor sweeping in from the bottom.
- Picking raycasts the print planes plus both walls and accepts the first hit only if it is a print.
- Skip rendering while the hero is off screen (IntersectionObserver).

## 6. Overlay (desktop measurements in u)

| Element | Exact text | Position | Style |
|---|---|---|---|
| Language switch (`role="group"`, aria-label "Language") | EN / 中文 | absolute top 20u, right 27u, height 27u | 1px --ink-35 border, radius 99px, 2px padding and gap. Two buttons `data-lang="en"` and `data-lang="zh"`: DM Mono 10.5u, padding 0 9u, min-width 28px, radius 99px, --ink-60. The pressed one (`aria-pressed="true"`) is filled --ink with --wall text (.25s). |
| Arrows | aria-labels "Previous", "Next" | absolute left 27u, top 262u, column, 10u gap | 50u circles, 1.5px --ink border, 20u arrow icons (← and →). Hover fills --ink with --wall icons (.25s). |
| Hint | "Scroll or drag to walk round" / "Click a painting to look closer" | absolute right 27u, bottom 229u, right-aligned | DM Mono 10u, letter-spacing .12em, line-height 1.65, uppercase. Focused: "Click another painting to move on" / "Esc or click away to step back". |
| Caption block | | absolute left 25u, bottom 30u | |
| Kicker | You are walking past | in the caption, margin 0 0 10u 3u | DM Mono 11.5u, letter-spacing .14em, uppercase, width max-content |
| Headline (h1) | CITRUS SEASON | caption, in a position-relative row | Oswald 600, 170u, line-height .82, letter-spacing .005em, nowrap, transform scaleX(.855) from the bottom-left. It ends at about x 942 with caps about 136 px tall. |
| Link (href "#collection") | Enter the collection → | absolute left 946u, bottom 0 of the headline row, margin-bottom 9u | DM Mono 11u, letter-spacing .12em, uppercase, nowrap, min-height 24px. The inner text span has a 1px --ink bottom border and 2u padding-bottom. |

Every text line (both hint lines, kicker, headline, link) sits in an overflow-hidden mask span with an inner block span, so it can rise into view. The headline's mask has padding .08em 0 .14em and the same negative margin, so line-height .82 doesn't clip the caps.

On desktop-width portrait screens (min-width 820px and max-aspect-ratio 1/1) the headline is 150u and the link moves to left 835u.

## 7. Interactions

**Walking.**
- The wheel (non-passive, preventDefault) adds −deltaY × 0.0016 rad to the target angle; line-mode deltas × 33. Scrolling down walks forward.
- Dragging past 6 px walks: target = angle at pointerdown + (dx if |dx| > |dy|, else dy) × 0.0022 rad per px (0.0042 on small screens). Pointer capture on the hero; a pointerdown on a button or link is ignored.
- The arrow buttons and arrow keys (→ or ↓ next, ← or ↑ previous; only while the hero is on screen) snap the target to the next 2π / 36 slot: target = (round((target − D) / STEP) − d) × STEP + D, d = +1 for next.
- Each frame, th += (target − th) × (1 − e^(−dt / 0.36)), dt capped at 50 ms. The other pose components hold the walk pose. The room never moves; only the camera travels.

**Focus.**
- A click without a drag raycasts. A print on either wall starts a 0.95 s glide to its focus pose at the copy of its angle within ±π of the current th. Each component has its own easing: th quartic ease-out 1 − (1 − t)^4, yaw quadratic ease-out, r, y and pitch cubic ease-out. The print slides in from the side and settles centred with its label underneath and neighbours peeking at the edges.
- The hint switches to its focus text when the glide starts.
- While focused: a click on another print glides to it, a click on the focused print does nothing, and a click on empty space, Esc, the wheel, a drag or an arrow button steps back. Stepping back sets the walk target to the current th + D and glides to the walk pose with the same easing over 0.95 s.

## 8. Opening animation

It starts once the art texture has loaded, document.fonts.ready has resolved and the labels are drawn, with a 4 s failsafe. Until then a `pre` class on body keeps the masked lines and the language switch at opacity 0.

| Element | From → to | Delay | Duration | Easing |
|---|---|---|---|---|
| Veil | opacity 1 → 0 | 0 | 900 ms | ease-out |
| Camera | from the walk pose with th + 0.16 and r − 0.35 to the walk pose | 0 | 1400 ms | expo out 1 − 2^(−10t) on every component |
| Masked lines (hint 1, hint 2, kicker, headline, link), then the language switch | translateY(105%) → 0; the switch fades 0 → 1 | 250 ms + index × 60 ms | 1000 ms | cubic-bezier(.2,.7,.2,1), fill backwards |

## 9. Small screens (px)

- Language switch top 16, right 16, height 30, 11 px buttons.
- Hint top 62, left and right 16, left-aligned, 11 px.
- Caption left 14, right 14, bottom 100. Kicker 11 px. Headline min(23.5vw, 19vh), wrapping onto CITRUS / SEASON with line-height .84. The link stacks under it (position static, 12 px above).
- Arrows bottom-left (left 16, bottom 24), in a row, 44 px circles, 18 px icons.
- Landscape phones (landscape and height ≤ 500): caption bottom 18, headline min(13vw, 26vh) on one line, hint hidden, arrows bottom-right (right 16, bottom 18).

## 10. Language (EN / 中文)

- English is the default. The choice is saved in `localStorage.lang` (wrapped in try/catch) and restored on load. Switching sets `<html lang>` to "en" or "zh-CN" and updates `aria-pressed`.
- `t(s)` returns `ZH[s] ?? s` in Chinese. Static text nodes carry `data-t`: remember the English the first time and set `textContent = t(en)`. Elements with a translatable aria-label carry `data-ta`; the hero's own aria-label ("Citrus Season gallery") is translated too. `document.title` uses `t("Zestwell — Citrus Season")`. The hint lines are re-set with `t()` and the wall labels redrawn (section 5).
- Artist names stay in English.
- Chinese styling: every letter-spacing becomes 0. The headline drops the scaleX and uses Noto Serif SC 700 at 140u, line-height 1.08; the headline row becomes a flex row (align-items flex-end, gap 30u) with the link static inside it. Small screens: min(18vw, 15vh) and the row goes back to block. Landscape phones: min(10vw, 20vh).
- The dictionary must be exactly this:

```json
{
  "Zestwell — Citrus Season": "Zestwell · 柑橘时节",
  "Citrus Season gallery": "柑橘时节画廊",
  "Language": "语言",
  "Previous": "上一幅",
  "Next": "下一幅",
  "Scroll or drag to walk round": "滚动或拖动，沿走廊漫步",
  "Click a painting to look closer": "点击画作，走近细看",
  "Click another painting to move on": "点另一幅画，继续往前看",
  "Esc or click away to step back": "按 Esc 或点空白处退回",
  "You are walking past": "你正走过",
  "CITRUS SEASON": "柑橘时节",
  "Enter the collection →": "进入系列 →",
  "PRINT": "版画",
  "Lemons on Gingham": "格纹布上的柠檬",
  "Oranges & Stripe": "橙子与条纹",
  "Pink Blooms": "粉色花束",
  "Citrus Jug": "柠檬枝与水罐",
  "Teacup & Lemon": "茶杯与柠檬",
  "Blood Orange Bowl": "一碗血橙",
  "Lemon Tree, Window": "窗边的柠檬树",
  "Grapefruit Halves": "切半的西柚",
  "Daisies in Stripes": "条纹罐里的雏菊"
}
```

## 11. Reduced motion

With prefers-reduced-motion: reduce, CSS transitions and animations are off, glides and the intro take 0 ms, walking applies the target instantly and the text lines skip their rise.

## 12. Acceptance checklist

- The first frame shows the cream curved passage with framed prints and serif labels on both walls, the floor sweeping in from the bottom, round arrows at the left, the hint at the right and the huge "CITRUS SEASON" with "ENTER THE COLLECTION →" beside it at the bottom.
- Scrolling down walks forward and glides on for about 0.8 s after release.
- Clicking any print glides to it in about 0.95 s; Esc steps back.
- 中文 switches every label, including the wall labels; the choice survives a reload.
- From 320 px phones to 2560 px desktops nothing overflows or overlaps, text is at least 11 px and tap targets are at least 24 px.

## Design Constraints

- One image only: every print is a crop of the artwork sheet. No other photos, no icon fonts, no emoji.
- Unlit materials only. No real-time shadows, no lights doing the shading, no post-processing.
- The room never animates on its own: no auto-walk, no idle drift, no parallax.
- No nav bar, logo or buttons beyond the arrows, the link and the language switch.
- No colour beyond the cream tokens and the ink.
