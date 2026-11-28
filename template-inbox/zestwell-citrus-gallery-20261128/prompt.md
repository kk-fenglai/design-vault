# Zestwell — Citrus Season: recreation prompt

Build a single-file web page (one index.html, no build step) for a fictional art-print shop called **Zestwell**. The page is a first-person **3D curved gallery passage** rendered in WebGL with three.js. Prints hang on both walls of a ring-shaped corridor, and the visitor scrolls or drags to walk forward along the curve. Clicking a print glides the camera up to it, and clicking it again opens a **print product page**. That page has option chips, Add to bag, accordions, a "Get the collection" row and a **bag drawer** that slides in from the right. A **List** view shows all nine prints as cards. An **EN / 中文** switch in the nav changes every label, including the labels painted on the 3D wall. The page is warm cream, butter and blush, with deep plum-ink type.

## 1. Assets

| Asset | Exact URL | How it is used |
|---|---|---|
| Artwork sheet (one PNG, 1744 × 2336 px, 3 × 3 grid of nine portrait prints separated by thin white gutters) | Original result: https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png — load it through the image proxy (must be exactly this URL): https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_071134_02d2d6ba-ed91-4c3f-87c4-1354b61b5882.png&w=1744&q=85 | The only image on the page. Each print is cropped from it: in WebGL by texture offset and repeat; in the DOM by CSS background-size and background-position. Never slice or re-host it. The proxy sends Access-Control-Allow-Origin: *, so load it with crossOrigin "anonymous". |
| three.js | https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js | ES module through an import map, with the key "three" pointing at that URL. |

**Sheet cell boxes in source pixels.** Columns run x 0–575, 585–1158 and 1168–1743. Rows run y 0–769, 779–1545 and 1555–2335. Inset every cell by 6 px on all sides to drop the white gutters. Print i (0–8) uses column i mod 3 and row floor(i / 3). So the crop is x = colStart + 6, y = rowStart + 6, w = colEnd − colStart − 12, h = rowEnd − rowStart − 12.

**WebGL crop.** Clone the sheet texture for each print and set repeat = (w / 1744, h / 2336). Set offset = (x / 1744, 1 − (y + h) / 2336), because the v axis is flipped. Use colorSpace SRGB and anisotropy set to the renderer maximum. Until the sheet loads, the print planes are flat #F6EAD8.

**DOM crop.** Every cropped element carries `data-crop="<i>"` and the class `crop`, whose background is the sheet (a CSS variable `--art` set from JavaScript), no-repeat, over #F6EAD8. For an element of size W × H, set sx = W / w and sy = H / h. Then background-size = (1744·sx)px (2336·sy)px and background-position = (−x·sx)px (−y·sy)px. Recompute on resize and after every render. Render a view only after it is visible (display not none), otherwise W and H are 0.

**The nine prints, in sheet order.** Each description is the line below followed by ", painted in flat gouache tones. Printed on archival paper with a soft matte finish."

| i | Title | Artist | Year | Price | Description start |
|---|---|---|---|---|---|
| 0 | Lemons on Gingham | Tova Lindqvist | 2024 | $60 | A sunny tabletop of lemons, a striped jug and blue gingham |
| 1 | Oranges & Stripe | Elise Marten | 2024 | $60 | A striped bowl heaped with oranges on a candy-stripe cloth |
| 2 | Pink Blooms | Soren Vale | 2023 | $55 | Pink garden flowers in a cobalt striped jug against warm yellow |
| 3 | Citrus Jug | Nora Feldt | 2024 | $60 | Leafy lemon branches in a striped jug on a sunlit table |
| 4 | Teacup & Lemon | Ada Kerrow | 2023 | $50 | A blue-patterned teacup with a slice of lemon, all morning light |
| 5 | Blood Orange Bowl | Pim Halden | 2024 | $60 | Halved blood oranges glowing in a white bowl on deep blue |
| 6 | Lemon Tree, Window | Ines Morrow | 2022 | $65 | A potted lemon tree by an open window on a gingham table |
| 7 | Grapefruit Halves | Juno Basset | 2024 | $55 | Pink grapefruit halves on a hand-painted checked plate |
| 8 | Daisies in Stripes | Wren Calloway | 2023 | $55 | White daisies in a tall striped pitcher against blush pink |

## 2. Fonts

Load them with one Google Fonts stylesheet (with preconnect to fonts.googleapis.com and fonts.gstatic.com), display=swap:

`https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Newsreader:ital,wght@0,400;0,500;1,400&family=Noto+Serif+SC:wght@400;500;600;700&family=Oswald:wght@500;600&display=swap`

| Family | Use | Weights and styles |
|---|---|---|
| Oswald | Condensed display: the headline, the print title, "Get the collection", "Your bag", the button labels | 500 and 600 |
| Newsreader | Serif: the logo, nav links, artist names, descriptions, accordion rows, the labels on the 3D wall | 400, 500 and italic 400 |
| DM Mono | Mono micro-type: the kicker, hint, toggle, chips, prices, the pill, small meta | 400 and 500 |
| Noto Serif SC | Chinese for every role (the Chinese mode, see section 12) | 400–700 |

Font stacks: serif "Newsreader", "Noto Serif SC", Georgia, serif. Mono "DM Mono", "Noto Serif SC", ui-monospace, monospace. Condensed "Oswald", "Noto Serif SC", "Arial Narrow", sans-serif.

## 3. Head and tokens

- **Title:** "Zestwell — Citrus Season". Use the standard viewport meta tag.
- **Colour tokens:**

| Token | Value | Use |
|---|---|---|
| --wall | #FFF9EC | page and scene background, fog |
| --floor | #F8E7D2 | reference only (the floor uses its own gradient) |
| --ink | #3A3550 | all text, dark buttons, active toggle |
| --ink-60 | rgba(58,53,80,.6) | secondary text |
| --ink-35 | rgba(58,53,80,.35) | outlines and dividers |
| --ink-15 | rgba(58,53,80,.15) | faint outlines |
| --lemon | #FBE46D | reference |
| --blush | #F7D2D1 | reference |
| --chip-on | #FCEB93 | selected chip fill |
| --drawer | #F9E3DF | bag drawer background |
| --page | #FFF9EF | print page and list background |

- **Global rules:** border-box sizing. html and body are 100% tall with overflow hidden and background --wall. Text is --ink with antialiased smoothing. Buttons have no chrome and inherit the font. Links have no underline. Icons are inline SVG with no fill, stroke currentColor, stroke width 1.6, round caps and joins. `:focus-visible` gets a 2px --ink outline at 2px offset.

## 4. Scaling system

- **Gallery UI and nav:** use one design unit, --u = min(100vw / 1440, 100vh / 900). Every measurement below written "N u" means calc(N × var(--u)), designed on a 1440 × 900 frame.
- **Print page, list and drawer:** use the width unit --w = 100vw / 1440, written "N w".
- **Minimum sizes:** every font size of 20 units or less is wrapped as max(11px, …), so no text renders below 11 px. Tap targets are at least 24 px: icons are max(24px, 26u), toggle buttons max(24px, 22u), chips max(28px, 32w), qty buttons max(24px, 24w) and accordion rows max(32px, 40w). Nav links and "Enter the collection" have min-height 24 px. On mid-size landscape screens the w unit gets small, so the frame chips keep at least 90 × 96 px, the cards 120 px, the qty box 88 px, the buy and checkout buttons 40 px tall and the drawer 300 px wide.
- **Small-screen layout:** a separate layout applies when ANY of these media conditions matches: (max-width: 819px), (orientation: portrait) and (max-width: 1100px), or (orientation: landscape) and (max-height: 500px). In it, --u and --w both become 1px. JavaScript uses the same query with matchMedia.

## 5. The 3D room (three.js)

**Renderer and camera.**
- Renderer: antialias on, pixel ratio min(devicePixelRatio, 2), output colorSpace SRGB, no tone mapping.
- Scene background #FFF9EC, linear fog #FFF9EC from 10 to 46.
- Camera: PerspectiveCamera with near 0.05 and far 100. The vertical FOV is 56° when width ≥ height and 70° when width < height. Update the aspect on resize.
- Every surface uses MeshBasicMaterial (unlit). The shading comes from gradient textures. A hemisphere light (0xfffdf6 / 0xe9cfa6, 1.55) and an ambient light (0xfff6e6, 0.55) are added but have no effect on basic materials.

**Geometry. Units are metres; the ring's centre is the origin.**
- Outer radius R = 18, inner radius RIN = 12.2 and wall height H = 6.2. The corridor between the two walls is 5.8 m wide.
- Outer wall: an open CylinderGeometry(18, 18, 6.2, 160) rendered BackSide and raised by 3.1. Its texture is a 4 × 256 vertical canvas gradient: 0 #F5EBD8, .2 #FBF3E3, .6 #FBF3E3, .86 #F8EDD9, 1 #EFDFC4.
- Inner pillar: an open CylinderGeometry(12.2, 12.2, 6.2, 120) rendered FrontSide and raised by 3.1. Its gradient: 0 #F7EEDD, .3 #FFFAF0, .8 #FDF5E6, 1 #F1E1C6.
- Floor: CircleGeometry(18, 160) rotated −90° about X. Its 1024² canvas texture is a radial gradient from radius 512 × 12.2 / 18 out to 512: 0 #EDD6B0, .55 #F3E1C3, 1 #EFDAB8.
- Ceiling: CircleGeometry(18, 160) in colour #FAF1E0, BackSide, rotated −90° about X, at y = 6.2.
- All canvas textures use colorSpace SRGB.

**Prints and frame groups.**
- Each print is 1.36 m wide and 1.36 × 763 / 567 ≈ 1.83 m tall, with its centre at height PY = 1.95.
- **Outer (right) wall:** 36 prints at angles s × 2π / 36. Each group sits at radius 17.98 and looks at the origin. The print index is s mod 9.
- **Inner (left) wall:** 24 prints at angles (k + 0.5) × 2π / 24. Each group sits at radius 12.22 and looks outward, at twice its own position. The print index is (k + 4) mod 9.
- Each print plane stores { i, angle, wall } in userData for picking.
- **Each group contains, in local z order:**
  1. **Halo:** a plane 2.1 × PW by 1.75 × PH at y PY + 0.05, z 0.005. Its 256² radial gradient is white at 0.95 alpha out to 35% radius, then fades to 0. It is transparent, does not write depth, and is fogged.
  2. **Shadow:** a plane 1.25 × PW by 1.18 × PH at (0.05, PY − 0.06, 0.01). Its radial gradient is rgba(120,90,50,.28) out to 25% radius, then fades to 0. Transparent, no depth write.
  3. **Frame:** a box (PW + 0.07) × (PH + 0.07) × 0.06 in colour #D3AA72, centred at (0, PY, 0.045).
  4. **Print plane:** PW × PH at z 0.077, textured with that print's crop.
  5. **Label:** a plane 0.92 wide by 0.92 × 260 / 640 tall at (−PW/2 + 0.46, PY − PH/2 − 0.42, 0.02). Its left edge lines up with the print's left edge. Its texture is a transparent 640 × 260 canvas (one per print, shared by all its copies): the artist in 500 58px Newsreader at (30, 82), the title in italic 400 54px Newsreader at (30, 150), and "YEAR · PRINT" in 400 30px DM Mono at 70% alpha at (30, 215). All three are in #3A3550, drawn after document.fonts.ready. In Chinese the title is drawn in 500 50px Noto Serif SC and "PRINT" becomes 版画; redraw all nine canvases (and set needsUpdate) whenever the language changes, after `document.fonts.load()` has fetched the Noto Serif SC glyphs for those strings.

**Camera pose model.** A pose is (th, r, yaw, y, pitch):
- Camera position = (r·cos th, y, r·sin th).
- Forward along the passage is the tangent (sin th, 0, −cos th), so the centre of the ring is always on the left. Walking forward means th decreases.
- The outward normal is (cos th, 0, sin th).
- View direction = cos(yaw)·tangent + sin(yaw)·normal. The camera looks at position + direction + (0, pitch, 0). Yaw 0 looks straight down the passage, +π/2 faces the right (outer) wall and −π/2 faces the left (inner) wall.

| Pose | Desktop and landscape | Portrait small screens |
|---|---|---|
| Walk | r 15.6, yaw −0.30, y 1.92, pitch −0.12 | r 15.4, yaw −0.42, y 1.90, pitch −0.10 |
| Focus, outer-wall print | r 18 − 4.26, yaw +π/2, y PY − 0.52, pitch 0 | r 18 − 5.2, yaw +π/2, y PY − 1.05, pitch 0 |
| Focus, inner-wall print | r 12.2 + 4.26, yaw −π/2, y PY − 0.52, pitch 0 | r 12.2 + 5.2, yaw −π/2, y PY − 1.05, pitch 0 |

- **Starting angle:** th = 0 + D. The walk offset D is 0.14 rad, or 0.14 + 0.9 × (2π / 36) on portrait small screens. This puts print 0 just ahead on the right.
- **What the walk view shows:** a cream curved corridor with a big print near-left on the convex inner wall and a big print near-right on the concave outer wall. Smaller prints recede along both walls toward the curve's far end. The beige floor sweeps in from the bottom.
- **Picking:** raycast against the print planes plus both walls, and accept the first hit only if it is a print, so prints hidden behind the pillar can't be clicked.
- Stop rendering 400 ms after the print page or list has covered the room, and resume when it is uncovered.

## 6. DOM in order (desktop measurements in u, 1440 × 900 frame)

1. **Nav** (`header.nav`): fixed at the top, 58u tall, flex row centred, side padding 27u, z-index 30.
   - **Logo:** "Zestwell", Newsreader 500, 21u, letter-spacing −0.01em, 36u right margin. It goes to the gallery.
   - **Links:** Index, Shop, Info, Auctions, Help in Newsreader 13.5u, gap 22u, opacity 0.85 (1 on hover). Index goes to the gallery and Shop to the list. The others do nothing.
   - **Right group** (margin-left auto, gap 14u):
     - **Language switch:** a pill (`role="group"`, aria-label "Language") with the same 1px --ink-35 border and 27u height as the other pills, 2px padding and gap. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", DM Mono 10.5u, padding 0 9u, min-width 28px, radius 99px, colour --ink-60. The pressed one (`aria-pressed="true"`) is filled --ink with --wall text (.25s transition).
     - Search pill: 159u × 27u (min width 120px), 1px --ink-35 border, radius 99px, padding 0 6u 0 11u, 12u text "Search…" in --ink-60, a 12u magnifier icon and a "⌘K" kbd (DM Mono 9u, 1px --ink-15 border, radius 4px, --ink-35).
     - Currency pill: "USD" plus an 8px chevron, 27u tall, DM Mono 10.5u, same border.
     - Three 26u outline icons (account, heart, bag) at 18u with stroke 1.6. The bag button carries a count badge: --ink circle, min 17px, DM Mono 500 11px, hidden until the bag has items.
   - When a page or the list is open, the nav gets background --page and a 1px --ink-15 bottom hairline (0.3s background transition).
2. **Gallery** (`main#gallery`): fixed, fills the screen, touch-action none, cursor grab (grabbing while dragging, pointer over a print). It holds the WebGL canvas (opacity transition 0.3s) and a #veil div in --wall used for the load fade.
3. **Gallery UI** (`.gui`): fixed full screen, z-index 20, pointer-events none; only its buttons and links take pointer events, so dragging over the headline still walks. It fades out over 0.3s (then visibility hidden) whenever the page or list is open.
   - **Arrows:** absolute at left 27u, top 262u, a column with 10u gap. Two 50u circles with a 1.5px --ink border holding 20u arrow icons (← previous, → next). Hover fills them --ink with --wall icons over 0.25s.
   - **Hint:** absolute at right 27u, bottom 229u, right-aligned. DM Mono 10u, letter-spacing 0.12em, line-height 1.65, uppercase. Line 1 "Scroll or drag to walk round", line 2 "Click a painting to look closer". In focus state the lines read "Click the painting to open it" and "Esc or click away to step back".
   - **Toggle:** absolute at right 29u, bottom 174u. A pill with a 1px --ink-35 border, 2u padding and 2u gap, holding "Gallery" and "List" in DM Mono 9.5u uppercase, letter-spacing 0.12em, 22u tall, 14u side padding, radius 99px. The active one is filled --ink with --wall text.
   - **Caption block:** absolute at left 25u, bottom 30u.
     - Kicker "You are walking past": DM Mono 11.5u uppercase, letter-spacing 0.14em, width max-content, margin 0 0 10u 3u.
     - Headline row (position relative): h1 "CITRUS SEASON" in Oswald 600 at 170u, line-height 0.82, letter-spacing 0.005em, nowrap, transform scaleX(0.855) from the bottom-left. It ends at about x 942 and its caps are about 136 px tall.
     - Link "Enter the collection →": absolute at left 946u, bottom 0, DM Mono 11u uppercase, letter-spacing 0.12em, 9u bottom margin; the inner text span has a 1px --ink bottom border with 2u padding-bottom. It opens the list.
   - Every text line (kicker, headline, link, both hint lines) sits inside an overflow-hidden mask span, so it can rise into view. The headline's mask has padding .08em 0 .14em and the same negative margin, so the line-height 0.82 doesn't clip the caps.
4. **Pill** "Open the print": fixed, background #1e1b2b, white DM Mono 10u uppercase, letter-spacing 0.14em, padding 7u 13u, radius 99px, opacity 0 (0.12s transition), pointer-events none, translate(−50%, −50%). It is centred on the cursor while a mouse is over the focused print. On small screens it shows automatically at the print's centre, 55% of the way down, once the focus glide ends (and again on resize).
5. **Print page** (`section#page`): fixed full screen, z-index 15, background --page, scrolls vertically (overscroll contained), hidden by default. Measurements in w.
   - **Wrapper:** padding-top 96w. Grid columns 712w and 638w.
   - **Left column:** a sticky box (top 96w, padding-left 184w, width 544w) holding:
     - The print: 360w wide, aspect 3 / 4.08, with a 10w #F6EAD8 mat (as a box-shadow spread) and a soft shadow (0 2w 10w 10w rgba(58,53,80,.06)).
     - A meta row 360w wide, 34w below, space-between: "1/1", a cube icon with "View in room", and a bookmark icon button, all in DM Mono 11w with 17w icons.
   - **Right column, top to bottom:**
     - Title: Oswald 600, 46w, uppercase, line-height 1.
     - Artist: Newsreader italic 19w, 6w above.
     - Description: 14.5w, line-height 1.55, --ink-60, max-width 560w, margin 18w 0.
     - Price "$ 60.00": DM Mono 15w.
     - Tax line "Prices include VAT. Shipping calculated at checkout.": DM Mono 10w, --ink-60, 24w above.
     - Four option groups, 21w apart (the first 28w below the tax line). Each has a label (DM Mono 10w uppercase, letter-spacing 0.1em, 10w below it the chips) followed by the current choice in --ink-60, not uppercase, 0.8em to the right. The chips are DM Mono 10.5w, 32w tall, 14w side padding, 1px --ink-35 border, radius 2px, 13w gap. A selected chip has fill --chip-on and an --ink border, and `aria-pressed="true"`.
       - **Paper:** Art Paper, Fine Art Paper, Recycled Paper.
       - **Size:** 11.7 × 16.5" (A3), 16.5 × 23.4" (A2), 23.4 × 33.1" (A1), 33.1 × 46.8" (A0).
       - **Signature:** Unsigned, Signed and Numbered.
       - **Frame:** three thumbnail chips (Unframed, Classic Frame, Framed Canvas), each 121w × 126w with a 1px --ink-15 border and rgba(255,255,255,.35) fill, a column with the thumbnail 12w above the name. Each shows a 38w 3:4 print crop: plain, with a 4w #C99A63 frame ring, or with a 5w #1d1b24 frame ring (box-shadow spreads).
     - Buy row, 42w above, gap 26w: a qty stepper (100w × 50w, 1px --ink-35 border, "− 1 +", DM Mono 13w, 12px stroke icons) and a full-width "Add to bag" button (--ink fill, white Oswald 500 16w uppercase, letter-spacing 0.12em, 50w tall, hover #2a2640).
     - Accordion, 36w above: rows separated by 1px --ink-35 lines (top line included), each 40w tall, Newsreader 15w, with a DM Mono "+" on the right that rotates 45° when the row is open. The body height animates from 0 to its scrollHeight over 0.3s; its text is 13.5w, line-height 1.55, --ink-60, 14w bottom padding.
       - **Paper & Sizes:** "Art Paper is a smooth 200 gsm matte stock. Fine Art Paper is a 310 gsm cotton rag with a soft texture. Recycled Paper is 100% post-consumer fibre."
       - **Delivery Info:** "Prints are made to order and ship rolled in a tube within 3–5 working days. Framed pieces ship flat within 7–10 working days."
       - **Returns Policy:** "Unframed prints can be returned within 30 days in their original tube. Signed editions are final sale."
   - **Collection band:** 70w below, background #FBF3E4, padding 36w 0 80w 48w.
     - "Get the collection" in Oswald 600 38w uppercase, margin-left −15w.
     - Four cards (the current print plus the next three, wrapping round) with 87w gaps, 30w below the heading. Each card is a button 168w wide with a 3:4 crop and a 7w #F6EAD8 mat (box-shadow spread). Under it: the title in Newsreader 500 14w (18w above), the artist in italic 13.5w, and the price in DM Mono 11w. On hover the image lifts 4w (0.35s cubic-bezier(.2,.7,.2,1)).
6. **List** (`section#list`): fixed, z-index 14, --page background, scrolls, fades over 0.3s. "Citrus Season — All prints" in Oswald 600 38w uppercase, then all nine cards (same card as above) wrapping with a 46w row gap and 87w column gap, 40w below. Padding 110w 48w 80w.
7. **Drawer** (`aside.drawer`): fixed on the right, full height, 387w wide, z-index 40, background --drawer, padding 28w 28w 28w 32w, flex column, hidden off-canvas with `aria-hidden="true"`.
   - Header: "Your bag" in Oswald 600 26w uppercase, with a 32px × close button.
   - Items (scrolling flex: 1 area): a grid of a 66w 3:4 thumbnail, then the title (Newsreader 500 14w), the artist (italic 13w), the size (DM Mono 11w, --ink-60), a bordered "− q +" stepper and a trash button. Rows are separated by 1px --ink-15 lines. Empty state: "Your bag is empty", DM Mono 11w uppercase, centred, 120w down.
   - Footer: a 1px --ink-35 top rule with "Subtotal" on the left and "$ total.00" (DM Mono) on the right. Below it, a full-width "Checkout →" button (--ink, Oswald 500 17w uppercase, 50w tall).

## 7. Interactions and timings

**Walking.**
- The wheel adds −deltaY × 0.0016 rad to the target angle, so scrolling down walks forward. Line-mode wheel deltas are multiplied by 33. The listener is non-passive and calls preventDefault.
- Dragging past a 6 px threshold also walks: the target becomes the angle at pointerdown + (dx if |dx| > |dy|, else dy) × 0.0022 rad per px (0.0042 on small screens). Dragging left or swiping up walks forward. Use pointer capture.
- The ← / → buttons and the arrow keys (→ or ↓ = next, ← or ↑ = previous) snap the target to the next 2π / 36 slot along the passage. The formula is target = (round((target − D) / STEP) − d) × STEP + D, where d = +1 for next. The keys are ignored while the page or list is open.
- Smoothing: each frame, th += (target − th) × (1 − e^(−dt / 0.36)), with dt capped at 50 ms. This exponential follow (time constant 0.36 s) leaves a soft glide tail of about 0.8 s after input stops. The walls and prints never move; only the camera travels along the ring.
- While a print is focused, any wheel or drag first steps back.

**Focus glide.**
- Clicking without dragging raycasts the print planes. A click on any print, on either wall, starts a glide from the current pose to that print's focus pose at the print's angle. Pick the copy of the angle within ±π of the current th, so the camera goes the short way round.
- The glide lasts 0.95 s. Each pose component has its own easing so the camera travel leads and the turn lags: th uses quartic ease-out 1 − (1 − t)^4, yaw uses quadratic ease-out 1 − (1 − t)^2, and r, y and pitch use cubic ease-out. As a result the print slides in from the side and settles centred and upright with its label under it, and the neighbouring prints peek in at the screen edges.
- The hint switches to its focus text when the glide starts.
- In focus, clicking the focused print opens the print page, clicking another print glides to it, and clicking empty space, Esc, the wheel, a drag or an arrow button steps back. Stepping back sets the walk angle to the current th + D and glides back to the walk pose with the same easing over 0.95 s.

**Opening the print.**
- The print page becomes visible at opacity 0 and fades to 1 over 0.3s, covering the room.
- A flyer div showing the print crop (with the same mat) is placed at the page's image box. It animates with the Web Animations API from translate + scale matching the print's projected screen rectangle (the bounding box of the projected corners of the print plane) to none, transform-origin 0 0, over 300 ms, easing cubic-bezier(.25,.75,.25,1). The real image stays hidden until the flyer lands.
- The right column, the meta row and the collection band appear 1000 ms after the click with a 0.15s opacity fade.

**On the print page.**
- Each time a print opens, the options reset to the first chip of each group and the quantity to 1.
- Chips select instantly and update their group label.
- The quantity runs from 1 to 9.
- Accordions animate their height.
- A collection card opens that print the same way: smooth scroll to top, flyer from the card's image to where the page image will sit at scrollTop 0, details at 1.0 s. A list card opens its print with a flyer from the card.

**Bag.**
- "Add to bag" adds the current print with the selected size and quantity, or increases the quantity of a matching line (same print and size, capped at 9).
- The drawer then slides in: translateX(101%) to 0 over 0.45s with cubic-bezier(.1,.85,.2,1). About 90% of the travel happens in the first 0.2 s.
- A new item row fades and rises 6w into place 0.75 s after the click (a 0.4s animation with a 0.75s delay, fill backwards). The subtotal and badge update.
- The drawer steppers run 1–9; the trash button removes the line.
- The × button or Esc slides the drawer out. The bag icon opens it at any time.

**Back to the room.** Gallery, Index or the logo closes any page or list (0.3s fade). If a print was opened before, the camera is put on the walk pose at the outer-wall copy of the last print nearest the current angle (th = angle + D), and then glides to focus on it.

**List view.** List, Shop or "Enter the collection" opens the list (0.3s fade) and closes the page if it is open. The toggle shows LIST as active.

## 8. Opening animation

The entrance starts once the art texture has loaded, document.fonts.ready has resolved and the wall labels are drawn. A failsafe starts it after 4 s regardless. Until it starts, the masked lines and nav children are at opacity 0 (a `pre` class on body).

| Element | From → to | Delay | Duration | Easing |
|---|---|---|---|---|
| Veil over the canvas | opacity 1 → 0 | 0 | 900 ms | ease-out |
| Camera | starts at the walk pose with th + 0.16 (slightly behind) and r − 0.35, then eases to the walk pose: a gentle step forward into the passage | 0 | 1400 ms | expo out, 1 − 2^(−10t), on every pose component |
| Each masked text line (both hint lines, kicker, headline, link, in DOM order), then each nav child | text rises from translateY(105%) to 0; nav items fade from opacity 0 to 1 | 250 ms + index × 60 ms | 1000 ms | cubic-bezier(.2,.7,.2,1), fill backwards |

All three rows run only once.

## 9. Small-screen layout

These rules apply when the small-screen query matches. All values are in px.

- **Nav:** 52 tall with 16 side padding. Logo 19 px. Links, search, currency and the account and heart icons are hidden; the language switch (30 tall, 11 px buttons) and the bag icon (32 × 32, 20 px icon) stay, 10 apart.
- **Hint:** at top 62, left and right 16, left-aligned, 11 px.
- **Caption:** left 14, right 14, bottom 100. Kicker 11 px. Headline min(23.5vw, 19vh), wrapping onto two lines (CITRUS / SEASON) with line-height 0.84. The link stacks under the headline (position static) with a 12 gap.
- **Arrows:** bottom-left (left 16, bottom 24), side by side, 44 px circles with 18 px icons.
- **Toggle:** bottom-right (right 16, bottom 30), 26 px buttons at 11 px.
- **Landscape phones** (orientation landscape and height ≤ 500): headline min(13vw, 26vh) on one line, caption bottom 18. The link sits under the headline, the hint is hidden, the arrows move to the bottom-right (right 16, bottom 18) and the toggle to the top-right under the nav (top 60).
- **Desktop-width portrait screens** (width ≥ 820 and aspect ≤ 1): the headline drops to 150u and the link moves to left 835u.
- **Print page:** wrapper padding 64 20 0, single column, max-width 680, centred. The image is not sticky (width 100% − 16, max 420, centred, 8 px mat). Meta row max 420, 28 below. Title 36, artist 18, description 14.5, chips 36 tall at 11 px with 8 px gaps. Frame chips are min((100vw − 60) / 3, 190) wide and 118 tall. Buy row: qty 100 × 50, button 50 tall at 16 px. Accordion rows 46 tall.
- **Collection band:** padding 30 0 60, left padding max(20, (100vw − 640) / 2), heading 30 px with no negative margin. Cards 150 wide in a horizontally scrolling row with x-mandatory snap and 16 px gaps.
- **List:** padding 80 16 60, heading 28, a 2-column grid (30 row gap, 22 column gap) with auto-width cards.
- **Drawer:** min(88vw, 380) wide with 22 / 20 padding, heading 24.

## 10. Reduced motion

With prefers-reduced-motion: reduce, all CSS transitions and animations are disabled. Camera glides and the intro take 0 ms, so the camera cuts instead of moving. Walking applies the target instantly. The flyer, the details delay and the bag item delay are all 0, and the text lines skip their rise.

## 11. Implementation shape

- State: `cam` (the current pose), `thTarget`, `glide` ({ from, to, t0, dur, eases, done } or null), `mode` ("walk" | "focus"), `focused` (the print mesh), `covered` (page or list open), `cur` (the open print), `opt` ({ paper, size, sig, frame } indices), `qty`, `bag` ([{ i, size, q }]).
- Each frame: if a glide runs, interpolate every pose component with its own easing and call `done` at the end; otherwise in walk mode follow `thTarget` and hold the other components at the walk pose.
- The print page's right column, the collection cards, the list and the bag are rendered from data with template strings; clicks are handled by delegation on #page, #list and the bag list.

## 12. Language (EN / 中文)

- The switch sits in the nav's right group, before the search pill (section 6), and stays visible on small screens. English is the default. The choice is saved in `localStorage.lang` (reads and writes wrapped in try/catch) and restored on load. Switching sets `<html lang>` to "en" or "zh-CN" and updates `aria-pressed` on both buttons.
- `t(s)` returns `ZH[s] ?? s` in Chinese and `s` in English. Static text nodes carry a `data-t` attribute: remember the English text the first time, then set `textContent = t(en)`. Elements with a translatable aria-label carry `data-ta` and get the same treatment. `document.title` uses `t("Zestwell — Citrus Season")`.
- Rendered parts (the print page, the list, the bag, the hint lines) call `t()` while rendering and are re-rendered on a switch. A description is `t(start) + t(suffix)`. The wall labels are redrawn (section 5).
- Artist names, "Zestwell", "USD", "⌘K", prices and the paper sizes stay as they are.
- Chinese styling: every `letter-spacing` becomes 0. The headline drops the scaleX and uses Noto Serif SC 700 at 140u with line-height 1.08; the headline row becomes a flex row (align-items flex-end, gap 30u) and the link sits in it statically. On small screens the Chinese headline is min(18vw, 15vh) and the row goes back to block; on landscape phones it is min(10vw, 20vh). The page title, band heading and list heading use line-height 1.3.
- The dictionary must be exactly this:

```json
{
  "Zestwell — Citrus Season": "Zestwell · 柑橘时节",
  "Index": "目录",
  "Shop": "选购",
  "Info": "关于",
  "Auctions": "拍卖",
  "Help": "帮助",
  "Search…": "搜索…",
  "Language": "语言",
  "Account": "账户",
  "Wishlist": "收藏",
  "Bag": "购物袋",
  "Previous": "上一幅",
  "Next": "下一幅",
  "View": "视图",
  "Scroll or drag to walk round": "滚动或拖动，沿走廊漫步",
  "Click a painting to look closer": "点击画作，走近细看",
  "Click the painting to open it": "再点一次，打开这幅画",
  "Esc or click away to step back": "按 Esc 或点空白处退回",
  "Gallery": "画廊",
  "List": "列表",
  "You are walking past": "你正走过",
  "CITRUS SEASON": "柑橘时节",
  "Enter the collection →": "进入系列 →",
  "Open the print": "打开这幅版画",
  "Print": "版画",
  "All prints": "全部版画",
  "View in room": "放进房间看看",
  "Save": "收藏",
  "Prices include VAT. Shipping calculated at checkout.": "价格已含增值税，运费在结账时计算。",
  "Paper": "纸张",
  "Size": "尺寸",
  "Signature": "签名",
  "Frame": "画框",
  "Art Paper": "艺术纸",
  "Fine Art Paper": "纯棉艺术纸",
  "Recycled Paper": "再生纸",
  "Unsigned": "无签名",
  "Signed and Numbered": "签名并编号",
  "Unframed": "不装框",
  "Classic Frame": "经典木框",
  "Framed Canvas": "装框画布",
  "Quantity": "数量",
  "Decrease": "减少",
  "Increase": "增加",
  "Remove": "移除",
  "Close": "关闭",
  "Add to bag": "加入购物袋",
  "Paper & Sizes": "纸张与尺寸",
  "Delivery Info": "配送说明",
  "Returns Policy": "退货政策",
  "Art Paper is a smooth 200 gsm matte stock. Fine Art Paper is a 310 gsm cotton rag with a soft texture. Recycled Paper is 100% post-consumer fibre.": "艺术纸是 200 克的光滑哑光纸；纯棉艺术纸是 310 克的棉浆纸，手感柔软；再生纸由 100% 消费后回收纤维制成。",
  "Prints are made to order and ship rolled in a tube within 3–5 working days. Framed pieces ship flat within 7–10 working days.": "版画按订单制作，卷进纸筒，3–5 个工作日内发货。装框作品平放包装，7–10 个工作日内发货。",
  "Unframed prints can be returned within 30 days in their original tube. Signed editions are final sale.": "未装框的版画可在 30 天内装回原纸筒退货。签名版售出后不退不换。",
  "Get the collection": "收齐这个系列",
  "Citrus Season — All prints": "柑橘时节 · 全部版画",
  "Your bag": "购物袋",
  "Your bag is empty": "购物袋还是空的",
  "Subtotal": "小计",
  "Checkout →": "去结账 →",
  "PRINT": "版画",
  "Lemons on Gingham": "格纹布上的柠檬",
  "Oranges & Stripe": "橙子与条纹",
  "Pink Blooms": "粉色花束",
  "Citrus Jug": "柠檬枝与水罐",
  "Teacup & Lemon": "茶杯与柠檬",
  "Blood Orange Bowl": "一碗血橙",
  "Lemon Tree, Window": "窗边的柠檬树",
  "Grapefruit Halves": "切半的西柚",
  "Daisies in Stripes": "条纹罐里的雏菊",
  "A sunny tabletop of lemons, a striped jug and blue gingham": "阳光下的桌面上，摆着柠檬、条纹水罐和蓝色格纹布",
  "A striped bowl heaped with oranges on a candy-stripe cloth": "条纹碗里堆满橙子，下面铺着糖果色条纹桌布",
  "Pink garden flowers in a cobalt striped jug against warm yellow": "钴蓝条纹罐里插着粉色园中花，背景是暖黄色",
  "Leafy lemon branches in a striped jug on a sunlit table": "阳光照着桌上的条纹罐，罐里插着带叶的柠檬枝",
  "A blue-patterned teacup with a slice of lemon, all morning light": "蓝色花纹茶杯里浮着一片柠檬，满是清晨的光",
  "Halved blood oranges glowing in a white bowl on deep blue": "深蓝桌面上，白碗里切开的血橙透着光",
  "A potted lemon tree by an open window on a gingham table": "敞开的窗边，格纹桌上摆着一盆柠檬树",
  "Pink grapefruit halves on a hand-painted checked plate": "手绘格子盘上，放着切开的粉色西柚",
  "White daisies in a tall striped pitcher against blush pink": "腮红粉的背景前，高高的条纹水罐里插着白色雏菊",
  ", painted in flat gouache tones. Printed on archival paper with a soft matte finish.": "，以平涂水粉绘成。印在档案级纸张上，柔和哑光。"
}
```

## 13. Acceptance checklist

- The first frame shows the cream curved passage, with framed prints and serif labels on both walls and a floor that sweeps in from the bottom.
- The nav sits top-left and top-right. Round arrows are at the left, the hint, toggle and huge condensed "CITRUS SEASON" sit at the bottom, and "ENTER THE COLLECTION →" is to the right of the headline.
- Scrolling down walks forward: prints approach along both walls and pass by. On release the motion glides on for about 0.8 s. Nothing in the room moves on its own.
- Clicking any print glides the camera to it in about 0.95 s. Hovering shows the OPEN THE PRINT pill, and Esc steps back.
- Opening a print flies its image into the left column in 0.3 s, and the details fade in at about 1.0 s. Chips, quantity and accordions work.
- ADD TO BAG slides the 387w drawer in over 0.45 s, the item appears about 0.75 s after the click, and the badge counts it.
- LIST shows all nine prints, and GALLERY returns you to the room in front of the last print.
- 中文 switches every label, including the wall labels, and EN switches back; the choice survives a reload.
- At every size from 320 px phones to 2560 px desktops, nothing overflows or overlaps, text is at least 11 px and tap targets are at least 24 px.

## Design Constraints

- One image only: every print, thumbnail, card and flyer is a crop of the artwork sheet. No other photos, no icons from a font, no emoji.
- Unlit materials only. No real-time shadows, no lights doing the shading, no post-processing.
- The room never animates on its own: no auto-walk, no idle camera drift, no parallax.
- No drop shadows on UI chrome other than the print mat shadow; outlines are 1px ink at 15% or 35%.
- No accent colour beyond the cream, butter and blush tokens and the ink; selected states use --chip-on or --ink, nothing else.
