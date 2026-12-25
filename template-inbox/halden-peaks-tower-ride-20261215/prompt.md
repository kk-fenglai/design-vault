# Alpine Tower Ride: exact recreation prompt

Build a single self-contained `index.html` landing hero for a fictional alpine residence tower, **"Halden Peaks"**. The whole page is one scroll-driven elevator ride.

- It opens on a glass-and-timber tower at dusk among snowy pines.
- Scrolling flies the camera into the entrance canopy, through the double-height lobby, and up the facade while a floor counter climbs to 32.
- It continues past a sunset penthouse at level 48 to a rooftop infinity pool.
- It ends on the tower at night with a closing headline and a light line running up the tower's edge.

Everything sits on one fixed stage over a tall scroll area. The scroll position is mapped to a 10-second timeline that drives every layer. Every visible string switches between English and Chinese (section 7).

Head:
- `<html lang="en">`, `<meta charset="utf-8">`, viewport meta `width=device-width, initial-scale=1`.
- `<title>Halden Peaks Residences</title>`.
- `<link rel="icon" href="data:,">`.
- There are no external libraries except **mp4box 0.5.2**, loaded inside a worker with `importScripts('https://unpkg.com/mp4box@0.5.2/dist/mp4box.all.min.js')`.

---

## 1. Fonts

| Family | Use | Weights |
|---|---|---|
| **Playfair Display** | brand, eyebrows, headlines, rail stat | variable 400–900, only 400 is used |
| **Montserrat** | all UI text | variable 100–900; 300, 400, 500, 600 are used |
| **Noto Serif SC** | Chinese fallback for the serif | 400 |
| **Noto Sans SC** | Chinese fallback for the sans | 300, 400, 500, 600 |

- Load all four with one Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400..900&family=Montserrat:wght@100..900&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@300;400;500;600&display=swap`, with preconnects to fonts.googleapis.com and fonts.gstatic.com.
- `--serif: "Playfair Display", "Noto Serif SC", Georgia, serif`.
- `--sans: "Montserrat", "Noto Sans SC", system-ui, sans-serif`.
- Body uses `--sans` with `-webkit-font-smoothing: antialiased`.

## 2. Colours, units and reset

| Token | Value | Use |
|---|---|---|
| `--navy` | `#294477` | brand navy (reserved) |
| `--peri` | `#475787` | periwinkle (reserved) |
| `--lav` | `#b9acd8` | lavender: Book button, round button, nav underline, rail dot halo, timeline dot, solid finale CTA, focus ring |
| `--snow` | `#e8e7ee` | snow white (reserved) |
| ink on lavender | `#1f2f5c` | text on the Book button and solid CTA, round-button bars |
| page | `#1d2f57` | html/body background |
| stage | `#24396b` | stage background behind the pictures |
| `--u` | `min(calc(100vw / 1440), calc(100vh / 900))` | design unit; "N u" below means `calc(N * var(--u))` |
| `--m` | `min(calc(100vw / 390), calc(100vh / 760))` | small-screen unit, defined only in the small-screen media query; "N m" means `calc(N * var(--m))` |

Reset rules:
- `*{box-sizing:border-box;margin:0;padding:0}`.
- `a{color:inherit;text-decoration:none}`.
- `button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}`.
- `html, body`: background `#1d2f57`, colour `#fff`.
- `:focus-visible{outline:2px solid var(--lav);outline-offset:3px}`.

## 3. Assets (direct Higgsfield result links)

- **Images** load through the Higgsfield proxy: `https://images.higgs.ai/?default=1&output=webp&url=<encodeURIComponent(result URL)>&w=2400&q=85`.
- **Clips** are fetched raw from CloudFront inside the worker (`fetch(url, {mode:'cors'})`; the bucket sends `Access-Control-Allow-Origin: *`). They are H.264 (`avc1`) with the moov box first.
- **Base URL:** `CDN = https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/`

**Scene stills** (all 2688×1520, ratio 1.7684, `IMG_AR = 2688/1520`):

| k | Scene | Result file (append to CDN) |
|---|---|---|
| 0 | Hero: a slim glass tower with timber balcony slabs, warm-lit windows, centred, against a lavender-to-blue dusk sky over snowy pines, snowy peaks at right | `hf_20261213_152412_901ef06a-c597-4535-8085-8ac8a08beb68.png` |
| 1 | Entrance: a wide timber canopy with downlights over a glass lobby front, flanked by snowy pines, at dusk | `hf_20261213_152503_26bcfbd7-42a8-4f87-86dd-382db13582c7.png` |
| 2 | Lobby: double-height cream lobby with a sculpted wavy ceiling, cascading glass pendant chandelier, timber feature wall, a long linear fireplace at left, cream sofas, a reception desk with a dried-branch sculpture, floor-to-ceiling windows on snowy pines at right | `hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png` |
| 3 | Facade at level 32: one glass-fronted residence framed in timber slabs, a lit living room with a ring pendant, cream sofa, stone fireplace and a small potted pine on the balcony, dusk mountains on both sides | `hf_20261213_152505_d2b56638-548d-4a55-8c4b-aac2d9bdf57e.png` |
| 4 | Penthouse at level 48: the same framing at sunset, sheer curtains drawn aside, an orange sun on the left horizon over a sea of snowy ridges | `hf_20261213_155001_c4056915-14ea-4636-9e7e-05c4fbf296a9.png` |
| 5 | Rooftop: a timber pavilion with a glass front, two cream parasols, potted pines and loungers behind a glowing turquoise infinity pool, a panorama of snowy peaks under a pink-blue dusk sky | `hf_20261213_152652_cbe78d90-364b-4c1e-869a-817819435823.png` |
| 6 | Night finale: the tower at right of frame, lit warm, standing above a dark pine valley with a twinkling town and snowy ranges under a deep blue night sky | `hf_20261213_152510_24a549a4-c8ef-4000-88b8-059e24f5d0ed.png` |

**Flight clips** (MAGI-2, 1920×1080, 25 fps, 106 frames ≈ 4.24 s each, one keyframe; each starts on still k and ends on still k+1):

| c | Flight | Result file (append to CDN) |
|---|---|---|
| 0 | Hero tower → entrance: the camera dives down past pines and pushes into the canopy | `hf_20261213_161927_b2a810dd-1463-4edd-bed7-b5499cc5327b.mp4` |
| 1 | Entrance → lobby: glides through the glass doors into the lobby | `hf_20261213_161930_d5746f74-e791-4735-910d-44fa2992512e.mp4` |
| 2 | Lobby → facade L32: tilts up and rises fast through the ceiling (motion-blurred) out to the facade residence | `hf_20261213_161933_f4aacb64-d042-490f-bf60-94f1864eed2a.mp4` |
| 3 | L32 → penthouse L48: climbs the facade floor by floor while the light turns to sunset | `hf_20261213_161937_40a0f2b6-9401-430f-86c1-5dffd58d9c66.mp4` |
| 4 | Penthouse → rooftop: rises past the roof edge to reveal the pool deck and the peaks | `hf_20261213_161940_0dd76633-2a94-49d9-abfc-fe0b5823d9f6.mp4` |

## 4. DOM, in order

1. `#stage`
   - `position:fixed; inset:0; overflow:hidden; background:#24396b`.
   - It holds seven `.layer[data-k=0..6]` divs, each wrapping one `<img alt="">` of the matching still (built from an array in script; the hero still gets `fetchpriority="high"`).
   - Then come `<canvas id="flight">`, `<div id="trace">` and `<div id="shade">`.
2. `#ui`
   - `position:fixed; inset:0; pointer-events:none; z-index:5`; its links and buttons get `pointer-events:auto`.
   - It holds the util row, `nav.main`, the phone language button, the hero copy, the dots, the Explore button, the round button, the rail, the counter, the info caption, the dashes, the residence caption, the timeline, the tags and the finale.
3. `#scroller`, `height:1600vh`: the only thing that makes the page scroll.

### Stage layers

- `.layer`: `position:absolute; left:0; top:0; width:100%; height:100%; opacity:0; will-change:transform,opacity; transform-origin:50% 50%`.
- `.layer img`: `position:absolute; left:50%; top:50%; width:var(--iw); height:var(--ih); transform:translate(-50%,-50%); display:block; max-width:none`.
- **True cover size:** on load and on resize, set `--iw` and `--ih` on `#stage` to `ceil` of the cover size:
  - if `W/H > IMG_AR`: `iw = W`, `ih = W / IMG_AR`;
  - otherwise `ih = H`, `iw = H * IMG_AR`.
- `#flight`: `position:absolute; inset:0; width:100%; height:100%; opacity:0; pointer-events:none`. Its pixel size is the viewport × `min(devicePixelRatio, 1.5)`.
- `#shade`: `position:absolute; inset:0; pointer-events:none; background:linear-gradient(180deg, rgba(20,32,66,.45) 0%, rgba(20,32,66,0) 26%, rgba(20,32,66,0) 74%, rgba(20,32,66,.5) 100%)`.
- `#trace`:
  - Box: `position:absolute; width:3u; margin-left:-1.5u; border-radius:9px; transform-origin:50% 100%; opacity:0; pointer-events:none`.
  - Fill: `background:linear-gradient(0deg, rgba(255,226,180,.25), #fff6e6 70%, #fff)`.
  - Glow: `box-shadow: 0 0 10u rgba(255,214,150,.9), 0 0 26u rgba(255,196,120,.55)`.

### Util row (`.util`, class `ld`)

- Position: `position:absolute; top:10u; left:64u; right:56u; display:flex; justify-content:space-between; align-items:center`.
- Type: `font-size:11u; letter-spacing:.28em; font-weight:500; uppercase`.
- Left: "Luxury Alpine Living".
- Right (`.ic`, gap 26u, letter-spacing .06em): three 17u line icons (stroke `#fff`, width 1.6, no fill, viewBox 0 0 20 20):
  - search link (aria-label "Search"): circle cx8.5 cy8.5 r6 plus path `M13 13l5 5`;
  - account link (aria-label "Account"): circle cx10 cy6.5 r3.5 plus path `M3 18c1-4 4-6 7-6s6 2 7 6`;
  - language **button** (`.lang`, gap 6u, weight 600): globe circle r8 plus `M2 10h16M10 2c3 3 3 13 0 16M10 2c-3 3-3 13 0 16`, then the current language ("EN" or "中文"), then a 10u chevron `M4 7l6 6 6-6`. Clicking it toggles the language.

### Navigation (`nav.main`, class `ld`)

- `position:absolute; top:36u; left:64u; right:56u; height:56u; display:flex; align-items:center`.
- **Brand** `a.brand > b`: "HALDEN PEAKS", Playfair 400, 40u, letter-spacing .01em, line-height 1. It is never translated.
- **Links** `.links`:
  - `position:absolute; left:410u; display:flex; gap:41u; font-size:16u; font-weight:500`.
  - Items: Chalets (class `on`), Amenities, Architecture, Location, Gallery.
  - Each link has `padding-bottom:8u`.
  - `a.on::after` is a 2u lavender underline across the full link width at the bottom.
- **Book** `a.book` "BOOK A VIEWING":
  - Box: `position:absolute; right:0; top:4u; width:212u; height:47u`, flex centred, `padding-left:.24em`.
  - Style: lavender background, `#1f2f5c` text, 14u, letter-spacing .24em, weight 600.
- **Burger** `button.burger` (aria-label "Menu", `aria-expanded`, `aria-controls="links"`): `display:none` here, because the links are already in view. It appears on small screens (section 6).
- All `href="#"` links call `preventDefault` so clicks never jump the ride back to the top.

### Hero copy

- `.hero` sits at `left:62u; top:128u` and wraps `#heroIn` (class `ld`):
  - `.eyebrow` "Upper Valley": Playfair 28u, line-height 1.1.
  - `h1.h1` "LIVE ABOVE THE PINES.": Playfair 400, 95u, line-height .98, letter-spacing .005em, margin-top 4u, `white-space:nowrap`.
- `.dots` sit at `left:22u; top:302u` in a column with gap 19u. There are three 10u circles in `rgba(232,231,238,.55)`; the middle one (`on`) is white.
- `a.explore` "EXPLORE THE CHALETS":
  - Box: `right:124u; bottom:22u; width:232u; height:48u; white-space:nowrap`, flex centred.
  - Style: `border:1.5px solid rgba(255,255,255,.85)`, 13u, letter-spacing .2em, weight 500, `padding-left:.24em`.
- `a.round` (class `ld`, aria-label "Floor plans"):
  - Box: `right:55u; bottom:18u`, 54u circle, lavender background, a flex column centred with gap 5u.
  - Glow: `box-shadow:0 0 18u rgba(185,172,216,.45)`.
  - It holds three 18u×2u bars in `#1f2f5c` with radius 2px.

### Altitude rail (`.rail`, class `ld`, right side)

- `position:absolute; right:72u; top:158u; height:520u; width:0`. Every child is absolute.
- `.top` "02": centred on the rail, 17u, weight 600, letter-spacing .04em.
- `.line`: `top:30u` to bottom, 1.5px wide, `rgba(255,255,255,.8)`.
- `.word` "ALTITUDE": `top:178u`, `translate(-50%,-50%) rotate(-90deg)`, 14u, weight 600, letter-spacing .2em, padding 0 8u, nowrap.
- `.dot`: `top:267u`, 16u white circle centred on the line.
  - `box-shadow:0 0 0 4u rgba(185,172,216,.55), 0 0 16u rgba(255,255,255,.8)`.
- `#railLab` (`.lab`): a rolling label slot.
  - Box: `right:26u; top:267u; width:200u; translateY(-50%); height:24u; overflow:hidden; text-align:right`.
  - Spans are absolute at `right:0; top:0`, 19u, weight 600, line-height 24u, nowrap. Class `small` makes a span 12u with letter-spacing .2em.
  - Spans transition `transform .45s cubic-bezier(.2,.8,.2,1), opacity .45s`.
- `#stat` (`.stat`): "245 m²" in Playfair 22u, with a `<small>` "INTERIOR" below (Montserrat 10u, letter-spacing .24em, margin-top 3u).
  - Position: `right:24u; top:330u`, right-aligned.
  - Hidden state: `opacity 0; translateX(10u)`. Class `show` brings it in over .5s.

### Floor counter (`#counter`, `.counter`, class `ld`, bottom left)

- `left:64u; bottom:16u; line-height:1`.
- `#cSm` (`.sm`): rolling slot, 14u, letter-spacing .2em, weight 500, height 17u, width 300u, overflow hidden. Its spans are absolutely positioned at top 0, nowrap.
- `.big`: a flex row aligned to the end with gap 12u.
  - Collapsed state: `height:0; overflow:hidden; opacity:0`, with `transition: height .55s cubic-bezier(.2,.8,.2,1), opacity .45s, margin .55s`.
  - Class `big-on` on the counter sets `height:42u; opacity:1; margin-top:8u`.
  - `#cWord` (`.bigword`): 34u, weight 300, letter-spacing .06em.
  - `#cNum` (`.num`): rolling digits, 40u, weight 400, fixed box 62u×42u, overflow hidden. Its spans are absolute at bottom-left. It is `display:none` while there is no level.
  - Counter spans transition `transform .28s cubic-bezier(.2,.8,.2,1), opacity .28s`.

### Bottom captions

- `#info` (`.info`): `right:130u; bottom:36u`, 12u, letter-spacing .22em, weight 600, flex with gap 10u, nowrap.
  - It holds a 10×14u left chevron (`M8 1L2 7l6 6`, stroke white width 2) and `#infoT`.
  - Opacity 0, with class `show` fading to 1 over .5s.
- `#dashes` (`.dashes`): centred, `bottom:40u`, gap 8u, opacity transition .5s.
  - Five 26u×2px bars in `rgba(255,255,255,.35)`.
  - The active bar (`on`) is white and 40u wide; bars transition background and width over .4s.
- `#resi` (`.resi`) "THREE-BEDROOM RESIDENCE": centred, `bottom:66u`, 12u, letter-spacing .24em, weight 600, nowrap, opacity transition .5s.
- `#tl` (`.tl`): the golden-hour timeline.
  - Box: `left:330u; right:400u; bottom:30u; height:30u`, opacity transition .5s.
  - `.ln`: 1px line at `top:9u` in `rgba(255,255,255,.55)`.
  - Four ticks at 0, 33.3, 66.7 and 100%, labelled 16:00, 17:30, 19:00 and 20:30.
    - Each tick `.tk` is 1px×9u at top 5u, `rgba(255,255,255,.7)`.
    - Each label `.tt` sits at top 17u, centred, 10u, letter-spacing .1em, opacity .8.
  - `#scrub`: a 10u lavender dot centred on the line, `box-shadow:0 0 10u rgba(185,172,216,.9)`.
  - `#now`: `bottom:22u`, centred on the scrub position, 11u, letter-spacing .14em, weight 600, nowrap.

### Scene tags (`.tag`)

Nine tags, each with a scene `k`, a point `u`/`v` in the still (0..1) and a timeline window `in`/`out`:

| Text | k | u | v | in | out |
|---|---|---|---|---|---|
| PRIVATE ARRIVAL | 1 | .305 | .70 | 2.15 | 2.62 |
| 24/7 SKI VALET | 1 | .74 | .66 | 2.25 | 2.62 |
| FIRESIDE BAR | 2 | .14 | .62 | 3.72 | 4.32 |
| CONCIERGE | 2 | .50 | .62 | 3.86 | 4.32 |
| RESIDENTS' LOUNGE | 2 | .85 | .70 | 4.0 | 4.32 |
| 32 · RESIDENCE | 3 | .55 | .42 | 5.8 | 6.45 |
| PANORAMIC RESIDENCE | 4 | .55 | .40 | 7.52 | 8.0 |
| INFINITY POOL | 5 | .38 | .80 | 8.72 | 9.02 |
| PRIVATE DINING | 5 | .84 | .62 | 8.8 | 9.02 |

Each tag is a column `span` / `i` / `b`, positioned with `left`/`top` in px and `transform:translate(-50%,-100%)`, so the dot sits on the point.
- **Span (the label):**
  - Style: `background:rgba(22,32,66,.55); backdrop-filter:blur(6px); border:1px solid rgba(255,255,255,.35); padding:6u 11u`, 11u, letter-spacing .2em, weight 600, nowrap.
  - Hidden: `translateY(8u) scale(.92)`.
  - Shown: `none`, over .5s `cubic-bezier(.2,.9,.25,1.25)` (a slight overshoot).
- **`i` (the stem):** 1px white (.8) stem whose height goes 0 → 44u over .45s with .1s delay `cubic-bezier(.2,.8,.2,1)`.
- **`b` (the dot):** 7u white dot with `box-shadow:0 0 8u rgba(255,255,255,.9)`, scale 0 → 1 over .35s with .3s delay.
- The tag itself fades in over .45s with class `show`.

### Finale (`#finale`)

- `.fin` sits at `left:62u; top:128u` and holds:
  - `.eyebrow` "Summit Level";
  - `h2.h1` "WAKE ABOVE / THE CLOUDS." (with a `<br>`), `white-space:normal; line-height:1.0`;
  - `p` "Forty-eight floors of timber, glass and alpine light.": 15u, margin-top 16u, `color:rgba(255,255,255,.9)`, max-width 460u, line-height 1.55;
  - `a.pv` "BOOK A PRIVATE VIEWING": inline-block, margin-top 14u, 12u, letter-spacing .24em, weight 600, `border-bottom:1px solid rgba(255,255,255,.6)`, padding-bottom 5u.
- `.fcta` sits at `right:124u; bottom:22u`, flex with gap 12u. It holds two links, each 48u tall with padding 0 26u, 13u, letter-spacing .22em, weight 600, nowrap:
  - `.solid` "EXPLORE THE CHALETS": lavender background, `#1f2f5c` text;
  - `.ghost` "VIRTUAL TOUR": `border:1.5px solid rgba(255,255,255,.85)`.
- Every finale piece has class `fx`:
  - Hidden: `opacity:0; filter:blur(10px); transform:translateY(26u)`, each over .7s `cubic-bezier(.2,.8,.2,1)`.
  - `#finale.fin-on .fx` sets opacity 1, blur 0 and transform none.
  - Stagger: children 2, 3 and 4 of `.fin` get delays .08s, .16s and .24s; `.fcta` gets .32s.
  - The finale links have `pointer-events:none` until `fin-on`; then they take clicks.

## 5. The ride engine

### Scroll to time

- `T_END = 10`.
- `PRE = 1.2` (the hero hold before the first flight) and `PRE_SCROLL = 0.3`.
- `u = clamp(scrollY / ((scrollHeight - innerHeight) * 0.96)) * (10 - PRE + PRE_SCROLL)`; the last 4% of the scroll is a rest at the end.
- `target = u < PRE_SCROLL ? u * PRE / PRE_SCROLL : u + PRE - PRE_SCROLL`. The hero hold is squeezed into the first 0.3 units of scroll (about 4 wheel notches at 1440×900), so the camera starts moving within about a second of scrolling; the rest of the ride keeps one scroll unit per second of timeline.
- Every animation frame: `cur += (target - cur) * 0.06`, snapping to target when closer than 0.0005. Then `render(cur)`. Skip the render when `cur`, the intro factor, the decoded frames and the viewport size have not changed.
- Under reduced motion, cur equals target and all CSS transitions are off.

### Scene stills

Each layer has keys `[t, opacity, scale, panX, panY]`. Pans are fractions of the viewport width and height.

- **Easing between keys:** `ease(x) = x<.5 ? 2x² : 1 - (-2x+2)²/2`.
- **Before the first key:** opacity is 0, unless that key is at t = 0.
- **After the last key:** opacity is 0, unless that key is at t = 10.

| k | keys |
|---|---|
| 0 | [0,1,1,0,0] [1.2,1,1.0,0,0] [1.8,1,1.38,0,-.19] [2.05,0,1.5,0,-.25] |
| 1 | [1.7,0,1.22,0,.1] [2.05,1,1.1,0,-.02] [2.6,1,1.3,0,-.066] [3.2,1,1.8,0,-.40] [3.45,0,2.1,0,-.46] |
| 2 | [3.15,0,1.0,0,0] [3.45,1,1.03,0,0] [4.3,1,1.12,0,0] [4.68,0,1.45,0,.22] |
| 3 | [4.45,0,1.4,0,-.2] [4.78,1,1.3,0,-.15] [5.9,1,1.04,0,0] [6.6,1,1.08,0,0] [7.0,0,1.12,0,0] |
| 4 | [6.45,0,1.06,0,0] [7.0,1,1.08,0,0] [8.0,1,1.14,0,0] [8.5,0,1.45,0,.22] |
| 5 | [8.2,0,1.45,0,-.22] [8.55,1,1.25,0,-.12] [9.0,1,1.05,0,0] [9.3,0,1.06,0,0] |
| 6 | [9.0,0,1.1,0,0] [9.3,1,1.05,0,0] [10,1,1.0,0,0] |

- **Night-still focus:** for k = 6, when the scaled image is wider than 1.3 × the screen, add `(.5 - f) * iw * sc / W` to panX. Use `f = .7` on screens narrower than 0.6 width/height (phones) and `.645` otherwise, so the tower stays in frame on portrait screens.
- **Pan clamp:** clamp `|panX| ≤ max(0, (iw*sc - W)/2/W)` and `|panY| ≤ max(0, (ih*sc - H)/2/H)`, so no edge ever shows.
- **Applying the values:** set `opacity`, `transform: translate(panX*W px, panY*H px) scale(sc)`, and `visibility: hidden` when opacity ≤ .001. Only write a style when its value changed.
- The stills are what you see before a clip is decoded, and they stay under the flight canvas.

### Flight clips (scroll-scrubbed frame cache)

- **Spans:** clip c plays across `[[1.2,2.3],[2.45,3.7],[4.3,5.75],[6.45,7.5],[8.0,8.7]][c]`, frame `round(p * (n-1))`.
  - From the end of a span until the next span starts, the canvas holds that clip's last frame, which equals the next still.
  - After clip 4 the hold lasts until 9.3.
  - Before 1.2 the canvas is hidden and the crisp hero still shows.
- **Fade:** canvas opacity is 1 until 9.0, then fades linearly to 0 at 9.3 to reveal the night still.
- **Decoding:**
  - An inline Blob worker does `fetch` → mp4box demux (`setExtractionOptions(track, null, {nbSamples:100000})`) → `VideoDecoder`.
  - The decoder config is the track codec, the coded size, and a description taken from the avcC box written to a DataStream, minus its 8-byte header.
  - Every decoded frame goes through `createImageBitmap` to one of 3 JPEG encoder workers (round robin), which draw it to an OffscreenCanvas at 1600×900 (1280×720 when the shorter screen side is under 820 px) and post `convertToBlob({type:'image/jpeg', quality:.88})` to the page.
  - The page creates the encoder workers and hands the decoder one `MessageChannel` port per encoder. An encoder answers on its port as soon as it has started the blob conversion; that answer is the back-pressure signal.
  - Back-pressure: at most 16 frames in flight and a decode queue of 6.
  - Blobs stream to the page in order of arrival. `avail` counts the contiguous frames ready.
  - Clips load two at a time in ride order: (0, 1), then (2, 3), then 4.
  - If `VideoDecoder`, `OffscreenCanvas` or `Worker` is missing, skip the clips: the stills alone carry the ride.
- **Main thread:**
  - It keeps an LRU of ImageBitmaps: 70 entries, 40 on small screens, with at most 6 `createImageBitmap` decodes in flight. Never evict the bitmap currently on the canvas.
  - It asks for every frame between the shown frame and the frame the scroll target maps to, plus 12 more, plus the first or last 8 frames of the next clip when the target is in another clip. The request list is capped at the LRU size minus 10.
  - When the exact frame isn't ready, it draws the nearest decoded neighbour within 5 frames, or else the last drawn bitmap if it belongs to the same clip. If neither exists the canvas stays transparent, so the zooming still shows instead of a frame from another scene.
  - It draws cover-fit (`s = max(W/bw, H/bh)`, centred), and only when the bitmap or the canvas size changes.
- **flightOn:** true while the canvas is showing a frame at opacity 1. While it is on, tags of scenes 1–5 map their point through the unzoomed cover still (scale 1, no pan), because the clip's hold frame is that still.

### UI per time (t = cur)

- **Hero copy:**
  - `hk = clamp((t-1.2)/.45)`.
  - `.hero`: opacity `1-hk`, `filter: blur(8hk px)`, `translateY(-30hk px)`.
  - Dots and Explore do the same, multiplied by the entrance factor `ie`, plus `(1-ie)*16px` drift.
  - Pointer events are off when hk > .5.
- **Counter:**
  - The small slot rolls between "VALLEY LEVEL" (t < 8.1) and "SUMMIT LEVEL".
  - `big-on` when t ≥ 1.7.
  - Before 4.35 the big line reads "GROUND FLOOR" with the number hidden. After that it reads "LEVEL" plus a two-digit rolling number:
    - steps at 4.35→01, 4.6→02, 4.85→03, 5.0→08, 5.12→14, 5.24→21, 5.36→27, 5.46→33, 5.56→34, 5.66→36, 5.76→32, holding 32 until 6.45;
    - then `32 + floor((t-6.45)/1.05*16)` up to 48 at 7.5.
  - Digits roll up when the level rises and down when it falls.
- **Info caption:** shown for 1.7 ≤ t < 9.25. It reads "24/7 SKI VALET" before 5.5, then "245 m² · 3 BEDROOMS".
- **Dashes:** shown for 1.7 ≤ t < 5.55. The active dash is 0 (t < 3.3), 1 (< 4.35), 2 (< 6.6), 3 (< 8.1), else 4.
- **Rail label** (rolling, direction follows the scroll):
  - "01" (normal size) before 1.7;
  - then, in the small style: ARRIVAL (< 3.4), LOUNGE (< 4.35), FACADE (< 5.6), RESIDENCE (< 6.9), PANORAMIC (< 8.3), ROOFTOP (< 9.25);
  - then "01" again.
- **Stat:** shown for 4.75 ≤ t < 5.6.
- **Residence caption:** shown for 5.6 ≤ t < 8.1.
- **Timeline:** shown for 5.6 ≤ t < 9.25.
  - Progress `f = clamp((t-5.6)/3.65)` positions the scrub dot and the now label at `f*100%`.
  - The label reads `HH:MM · PHASE`: the time is 16:00 + round(f × 270) minutes, and PHASE is GOLDEN HOUR (t < 7.0), SUNSET (< 8.2) or DINING.
- **Tags:**
  - Each frame, map (u, v) of scene k to the screen: `x0 = (W-iw)/2 + u*iw`, `y0 = (H-ih)/2 + v*ih`, then `x = W/2 + (x0-W/2)*sc + panX*W`, `y = H/2 + (y0-H/2)*sc + panY*H`, using the layer's current values.
  - Clamp x to `[tagWidth/2 + 8, W - tagWidth/2 - 8]` so labels never leave the screen. Measure tag widths on load, on resize and after a language switch.
  - `show` when inside the tag's window and the layer opacity is above .4.
- **Finale:** `fin-on` when t ≥ 9.25.
- **Light trace:**
  - While the night still is visible, place `#trace` from point (.7715, .17) to (.7715, .875) of scene 6: left = x, top = top y, height = the difference.
  - `scaleY(ease(tk))` with `tk = clamp((t-9.5)/.5)`, opacity `min(1, 3tk)`.
- **Roller slots:**
  - A new span starts at `translateY(±100%)` with opacity 0. Two rAFs later it moves to `none` and opacity 1.
  - The old span leaves to `∓100%` with opacity 0 and is removed after 320 ms.

### Load entrance (once)

The `.ld` pieces start at opacity 0. When the hero image has decoded (failsafes at 2.5 s and 4 s), add `ready` to `<body>` (`.ready .ld{opacity:1}`) and play WAAPI animations: `duration 1000ms`, easing `cubic-bezier(.2,.8,.2,1)`, `fill:'backwards'`, from `opacity 0, translateY(y)` to none. Elements that rise more than 20 px also start at `blur(10px)`. Under reduced motion, skip the animations.

| Element | Delay | y |
|---|---|---|
| `.util` | 0 | -14px |
| `nav.main` | 50ms | -14px |
| `#heroIn` (eyebrow + headline) | 180ms | 28px, with blur |
| `#rail` | 350ms | 0 |
| `#counter` | 550ms | 16px |
| `.round` | 600ms | 16px |

The dots and the Explore button fade in from the render loop: `ik = clamp((now - introAt - 450)/900)`, `ie = 1-(1-ik)³`. This keeps scroll scrubbing in control of them.

## 6. Small screens

The media query is `(max-width:820px), (orientation:portrait) and (max-width:1024px)`. It defines `--m` and changes:

- **Hidden:** `.util`, `.links` (until the menu is open) and `.dots`.
- **Language:** a text button `.lang-m` "EN / 中文" (reads "中文 / EN" in Chinese) appears at `top:66m; right:20m`, 10m, letter-spacing .14em, weight 600, opacity .9. It toggles the language like the util-row button.
- **Nav:** `top:18m; left/right:20m; height:44m`.
  - Brand: left-aligned, 21m.
  - Book: `right:42m; top:7m`, auto width, height 32m, padding 0 10m, 9m type, letter-spacing .14em, nowrap.
  - Burger: `position:absolute; right:0; top:11m`, 24×20m, a flex column with space-between holding three white `<i>` bars, each 2px tall. An `::after` with `inset:-12m -9m` enlarges the tap area.
- **Menu:** the burger toggles class `open` on `nav.main` (with `z-index:1`, so it sits above the hero) and its own `aria-expanded`.
  - Open, the same five `.links` show as a column panel under the bar: `left:0; right:0; top:68m; padding:8m 20m 14m`, 17m type, no gap, `#162042` with a `1px solid rgba(255,255,255,.35)` border. Each link has `padding:13m 0 9m`; the active one keeps its lavender underline.
  - The burger becomes an X: the outer bars move to the middle and rotate ±45°, the middle bar has opacity 0.
  - Opening moves focus to the first link. The burger, a click on a link, or Escape closes it; Escape also returns focus to the burger. No animation.
- **Hero and finale:** `left/right:20m; top:92m`.
  - Eyebrow 19m.
  - `.h1` 46m, wrapping, line-height 1.02.
  - Finale paragraph 13m with no max width, margin-top 10m; `.pv` 11m.
- **Explore:** moves under the headline at `left:20m; top:232m`, 214×42m, 11m type.
- **Round button:** `right:20m; bottom:20m`, 46m, bars 16m, gap 4m.
- **Rail:** `right:24m; bottom:150m; height:300m`.
  - Top label 13m; line from 22m.
  - Word at 100m, 11m.
  - Dot at 180m, 12m.
  - Label at 180m with `right:18m`, width 160m, height 20m, spans 14m (small 10m).
  - Stat at 220m, 17m (small 9m).
- **Counter:** `left:20m; bottom:20m`.
  - Small line 11m, height 14m, width 220m.
  - Big line 32m tall, margin 6m; word 24m; number 46×32m at 30m.
- **Info:** `right:20m; bottom:80m`, 10m type, gap 6m, chevron 8×11m.
- **Dashes:** `bottom:132m`; bars 18m wide, active 28m.
- **Tags:** span 9m with padding 5m 8m; stem 30m; dot 6m.
- **Residence caption:** `bottom:188m`, 10m.
- **Timeline:** `left/right:20m; bottom:116m`; tick labels 9m; now label 10m.
- **Finale CTAs:** `left:20m; top:330m`, wrapping; height 40m, padding 0 14m, 10m type.
- **Trace:** 3m wide.

## 7. Language (EN / 中文)

Clicking the util-row language button or the phone `.lang-m` button swaps every visible string, every tag and every aria-label, and sets `<html lang>` to `zh-CN` or `en`. The choice is saved in `localStorage.lang` (inside try/catch). "HALDEN PEAKS", "245 m²", the digits and the clock times stay as they are. In Chinese, `.h1` gets letter-spacing .04em, and the util row and tag labels get letter-spacing .12em. After a switch, reset the rolling slots so they show the new language, and re-measure the tag widths.

| Key | EN | 中文 |
|---|---|---|
| Util row | Luxury Alpine Living | 阿尔卑斯奢华居所 |
| Language label | EN | 中文 |
| Links | Chalets / Amenities / Architecture / Location / Gallery | 木屋 / 配套 / 建筑 / 位置 / 图集 |
| Book | BOOK A VIEWING | 预约看房 |
| Hero | Upper Valley / LIVE ABOVE THE PINES. | 上谷 / 住在松林之上。 |
| Explore | EXPLORE THE CHALETS | 探索木屋 |
| Rail | ALTITUDE / INTERIOR | 海拔 / 室内面积 |
| Rail labels | ARRIVAL, LOUNGE, FACADE, RESIDENCE, PANORAMIC, ROOFTOP | 抵达、大堂、立面、住宅、全景、屋顶 |
| Counter | VALLEY LEVEL / SUMMIT LEVEL / GROUND FLOOR / LEVEL | 谷底层 / 峰顶层 / 首层 / 楼层 |
| Info | 24/7 SKI VALET / 245 m² · 3 BEDROOMS | 全天候滑雪管家 / 245 m² · 三居室 |
| Residence | THREE-BEDROOM RESIDENCE | 三居室住宅 |
| Phases | GOLDEN HOUR / SUNSET / DINING | 黄金时刻 / 日落 / 晚餐 |
| Tags | PRIVATE ARRIVAL, 24/7 SKI VALET, FIRESIDE BAR, CONCIERGE, RESIDENTS' LOUNGE, 32 · RESIDENCE, PANORAMIC RESIDENCE, INFINITY POOL, PRIVATE DINING | 私密抵达、全天候滑雪管家、壁炉酒吧、礼宾、住户会客厅、32 · 住宅、全景住宅、无边泳池、私人餐厅 |
| Finale | Summit Level / WAKE ABOVE<br>THE CLOUDS. / Forty-eight floors of timber, glass and alpine light. / BOOK A PRIVATE VIEWING | 峰顶层 / 在云层之上<br>醒来。 / 四十八层的木、玻璃与高山光线。 / 预约私人看房 |
| Finale CTAs | EXPLORE THE CHALETS / VIRTUAL TOUR | 探索木屋 / 虚拟导览 |
| aria-labels | Search, Account, Language: switch to Chinese, Menu, Floor plans | 搜索、账户、语言：切换到英文、菜单、户型图 |

## 8. Acceptance checklist

- At the top, the hero still is crisp and still. The headline, nav, rail and counter come in with the staggered entrance, and the dots and Explore follow.
- Scrolling down plays one continuous camera flight, forwards and backwards with the scroll and with a soft lag: tower → canopy → lobby → facade (counter 01 → 36 → settles on 32, with the 245 m² stat) → climb to 48 at sunset → rooftop pool → fade to the night tower.
- Tags pop in only while their scene holds still, and sit on the right spot.
- At the bottom, "WAKE ABOVE THE CLOUDS." and its line, link and two buttons rise out of a blur one after another, and a warm light line grows up the tower's edge.
- No edge of a picture ever shows. On a portrait phone the night tower stays in view, and no label leaves the screen.
- 中文: every string in section 7 switches, including the tags, the rolling labels and the timeline phase.
- There are no console errors, no failed requests, and both Latin font families are loaded.
