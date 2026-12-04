# PHOSPHOR: "Compiling Culture" CRT-dive landing page (recreation prompt)

Build a single-file, three-section landing page for **PHOSPHOR**, a fictional creative community "powered by the open creative web", with an EN / 中文 language switch at the right of the navigation bar. The mood is a dark retro hacker workshop at night: graphite black, warm phosphor orange, cream type, squared monospace display caps. The page opens with a loader, then a cinematic hero in a cluttered workshop where a click (or an automatic start) dives the camera *into* a glowing CRT screen. The CRT's orange phosphor surface becomes the background of the next part: a statement decoded from binary, then a sticky split screen with a real 3D retro computer on the left that reacts to four scroll panels on the right, then a "Source Credits" section with a direction-flipping marquee and a 3D poster carousel. Every reveal of text is a binary scramble: each letter flickers through "0" and "1" before settling.

Recreate it exactly as specified below: same text, sizes, colours, positions, timings and easings. Plain HTML, CSS and JS in one file, no build step.

---

## 1. Media (use these exact URLs; all of them send `access-control-allow-origin: *`)

| Label | Use | URL | Placement |
|---|---|---|---|
| Hero loop video (10 s, 1920×1080, 25 fps, no audio) | Background of the hero, looping | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261204_052837_d9e45929-36e7-4080-b7ae-1d6e0b3612fc.mp4 | `<video id="loopv" muted loop playsinline autoplay preload="auto">`, absolutely positioned full-bleed, `object-fit: cover`. Static camera on a dark wooden workbench: a beige CRT monitor in the centre with a flickering orange screen, oscilloscope with a cyan trace on the left, beige tower PC and steaming mug on the right, warm desk lamps. |
| Hero poster still | `poster` attribute of the loop video | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_052643_7d69d62b-d00e-4d3d-b505-11c8a6880ff8.png&w=1920&q=85 | Same framing as the loop. |
| Dive transition video (6.16 s, 1920×1080, no audio) | Plays once on "enter" | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261204_052900_326755b7-0208-470f-a280-cf6feb400b92.mp4 | `<video id="divev" muted playsinline preload="auto">` (no autoplay) inside a full-bleed wrapper above the hero, `object-fit: cover`. The camera pushes into the CRT, the screen fills the frame, horizontal orange glitch streaks burst, then it settles on a flat dark-orange scanlined phosphor screen. |
| Return video (the dive played backwards, 6.16 s, 1920×1080, no audio) | Plays when the visitor scrolls back up at the top | https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/84e0f229-61cf-4457-a722-5f6e53f55f9d.mp4 | A second `<video id="backv" muted playsinline preload="auto">` in the same dive wrapper, stacked on the dive video and `visibility: hidden` until used. It starts on the flat orange screen, the glitch streaks pass, and the camera pulls back out of the CRT to the wide workshop shot. Its last frame is the same image as the loop video's first frame. |
| CRT phosphor screen still | Background of the sticky stage (about text + 3D section) | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_052834_0c2266d6-ecd0-4214-9c0f-962ee0a75f91.png&w=1920&q=85 | `background: url(...) center / cover no-repeat`. Full-frame dark burnt-orange CRT glass (average colour about rgb(59,16,0)) with fine horizontal scanlines and a dark vignette; it matches the last frame of the dive video so the cross-fade is seamless. |
| Poster sheet (2048×1360, 2×2 grid) | All carousel posters, cropped with CSS | https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261204_052646_70e44779-a76d-4d71-8b3b-22a0ff0cc17d.png&w=2048&q=85 | Pixel-art posters with big pixel titles: top-left "BIT FOREST" (rusty robot on a forest cliff at sunset), top-right "RAM RIDERS" (hover-bike rider in a neon purple city), bottom-left "SIGNAL LOST" (submarine with glowing eyes in a deep blue sea), bottom-right "NULL ISLAND" (lighthouse tower on a tiny island under a starry sky). Each card shows one tile with `background-size: 213.333% auto` and `background-position` 3.40% 3.51% (Bit Forest), 96.69% 3.51% (RAM Riders), 3.40% 94.03% (Signal Lost), 96.69% 94.03% (Null Island). Each tile is a 960×590 crop starting at x 37 / 1052 and y 27 / 724 of the sheet. |
| 3D retro computer (GLB, meshopt + WebP, 1.19 MB) | The sticky 3D object | https://cdn.jsdelivr.net/gh/MahumSamar/crt-dive-studio-model@v1/pc.glb | Loaded with three.js GLTFLoader + MeshoptDecoder. A beige 1980s all-in-one computer: CRT monitor housing with a dark curved glass screen, built-in keyboard with orange and brown keys, a floppy slot at the front right of the base, vents on the sides, two shallow recesses on the top. Model faces +Z. One mesh with one material. Raw bounds x −0.363…0.355, y 0…0.597, z −0.368…0.459. Measured by raycasting: the glass is centred at x −0.02, spans y 0.27…0.545, its dome peaks at z ≈ 0.111; the floppy slot opening is at x ≈ 0.22, y ≈ 0.05, z ≈ 0.437; the top surface above (−0.02, −0.12) is at y 0.5765. |

Libraries (all from jsDelivr): gsap@3.13.0 (`dist/gsap.min.js`, `dist/ScrollTrigger.min.js`, `dist/ScrambleTextPlugin.min.js`), lenis@1.2.3 (`dist/lenis.min.js`), flickity@2.2.1 (`dist/flickity.pkgd.min.js`), three@0.169.0 via an import map (`three` → `build/three.module.js`, `three/addons/` → `examples/jsm/`), using `loaders/GLTFLoader.js`, `libs/meshopt_decoder.module.js` and `environments/RoomEnvironment.js`. Load the gsap, Lenis and Flickity scripts with `defer`. The page script is a `type="module"` script after them; the three.js code is a second, separate module script so a failed 3D load never stops the rest of the page. They share one global object `window.PHO = { P, mobile }`.

Flickity's stylesheet is inlined (only these rules): `.flickity-enabled { position: relative }`, `.flickity-enabled:focus { outline: none }`, `.flickity-viewport { position: relative; height: 100% }`, `.flickity-slider { position: absolute; width: 100%; height: 100% }`, `.flickity-enabled.is-draggable { -webkit-tap-highlight-color: transparent; user-select: none }`, and `cursor: grab` / `grabbing` on the draggable viewport and `.is-pointer-down`.

A grain texture is an inline SVG data URI in the token `--grain`: a 160×160 SVG with `feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"` filling a rect.

## 2. Font

One family everywhere: **Sometype Mono** (variable, weights 400–700), linked from Google Fonts together with Noto Sans SC 400/500/700 for Chinese (`display=block`). Font stack `"Sometype Mono", "Noto Sans SC", ui-monospace, monospace`. All text is `text-transform: uppercase` except the CRT boot text. Body uses `-webkit-font-smoothing: antialiased`.

The arrow glyphs "→" and "↓" are inline SVG icons (`.ic`), not font characters: a 16×16 viewBox with paths `M2 8h11M9 4l4 4-4 4` (right) and `M8 2v11M4 9l4 4 4-4` (down), stroke currentColor, stroke-width 1.5, square caps, displayed at 1.05em, `vertical-align: -.17em`.

## 3. Head and colour tokens

Title: "PHOSPHOR | Compiling Culture". Meta description: "PHOSPHOR is a creative community building tomorrow's worlds with open tools and shared knowledge." Favicon: an inline SVG, a #101010 rounded square (rx 3) with an orange (#ff8a3d) "P" path `M4 4h5a3 3 0 0 1 0 6H6v2H4z`. Do not add a `<link rel="preload" as="video">` (Chrome rejects that `as` value); the dive video's own `preload="auto"` warms it.

| Token | Value | Use |
|---|---|---|
| --bg | #101010 | page, nav tab, pill, panels |
| --mid | #2f2b27 | reserve |
| --crt | #4a2410 | phosphor family |
| --accent | #ff8a3d | ember orange: highlights, loader bar, hovers |
| --text | #f2ede6 | cream text |
| --dim | rgba(242,237,230,.72) | secondary text |
| --line | rgba(242,237,230,.2) | hairlines and borders |
| --pad | clamp(18px, 2.2vw, 34px) | page side padding |
| --small | max(10.5px, .86vw) | all small UI labels |
| --vh | `innerHeight × 0.01` px, set by JS on load and resize | vertical rhythm in panels |

Global: `* { box-sizing: border-box; margin: 0; padding: 0 }`, `[hidden] { display: none !important }`, `body { overflow-x: clip }`, `history.scrollRestoration = "manual"` and scroll to 0 on load. Lenis CSS: `html.lenis, html.lenis body { height: auto }`, `.lenis.lenis-smooth { scroll-behavior: auto !important }`, `.lenis.lenis-stopped { overflow: clip }`.

## 4. Text splitting and the binary scramble (used everywhere)

Every translatable element carries `data-t` (its English source, see section 12). Before splitting, its text is turned into HTML: `[word]` becomes `<span class="hl">word</span>`, `|` becomes `<br>`, `{r}` becomes the right-arrow icon and `{face}` the pixel face icon. It is then split by script into words (`span.w`, inline-block, nowrap) and characters (`span.c`, inline-block, `white-space: pre`, with `data-o` holding the original character), using the token regex `/\s+|[㐀-鿿][　-〿＀-￯]*|[^\s㐀-鿿]+/g` so a Latin word stays whole but each Chinese character (with any trailing full-width punctuation) is its own word and can wrap. Inline SVG icons and `<br>` are kept as they are. Elements marked `data-dec` start with every character at `opacity: 0` until they decode; the stagger S of each element sits in `data-s`.

**Decode** (from the original site's code): `gsap.to(chars, { duration: 0.3, stagger: S, scrambleText: { text: "{original}", speed: 0, chars: "01", tweenLength: false, revealDelay: 0.2 } })` together with `gsap.to(chars, { opacity: 1, duration: 0, stagger: S })`. Before each decode, kill running tweens on those characters and restore each one's text from `data-o`. So each letter appears in turn, shows random 0/1 for 0.2 s, then resolves to its real letter.

**Hover re-decode** (links marked `data-hover-scramble`): on mouseenter, every character re-scrambles with the same settings, each one started 20 ms after the previous (`setTimeout(…, 20 × index)`), text = its own `data-o`.

## 5. Fixed chrome (visible over every section)

**Nav** (`position: fixed; top: 0; left: 0; right: 0; z-index: 50; padding: 0 var(--pad)`, flex, space-between, top-aligned, pointer-events only on its children):
- Left (flex, centred, gap 22px, padding-top 16px): a link to the top, "PHOSPHOR" (weight 700, `clamp(20px, 1.85vw, 27px)`, letter-spacing −0.045em, line-height 1; decode stagger 0.04), then a two-line label "POWERED BY / THE OPEN CREATIVE WEB" (`max(8.5px, .68vw)`, line-height 1.35, tracking .04em, left border 1px --line, padding-left 22px; decode stagger 0.0125).
- Centre: a **MENU tab** hanging from the top edge, absolutely centred, width `clamp(108px, 8.2vw, 118px)`, height 48 px, background --bg, 1px --line border without the top edge, radius 0 0 10px 10px; content: a 9×7 burger of three 1px lines with 2px gaps, 10px gap, "MENU" (small size; decode stagger 0.04). Hovering or clicking it opens a dropdown below (top 47px, min-width 200px, same box style, padding 10px 0) with three rows (padding 9px 18px, space-between, nowrap): "/ HOME 00", "/ WHAT WE OFFER 01", "/ SOURCE CREDITS 02" (the label is translated, the number is not). When it opens, all row characters go to opacity 0, then after 400 ms each character decodes 20 ms after the previous one. Leaving the menu area, clicking the tab again, or Esc closes it. Hovered rows turn --accent. On touch devices only the click toggles it.
- Right (flex, centred, gap 18px, padding-top 16px): the language switch (section 12), then "EXPLORE →" (small size, tracking .04em, hover --accent; the word decodes with stagger 0.03) which scrolls to the first offer panel.

**Community pill** (`position: fixed; left: 50%; bottom: 16px; translateX(-50%); z-index: 45`): height 50px, padding 0 26px, gap 18px, background --bg, 1px --line border, radius 12px, small text "JOIN OUR COMMUNITY:" (decode stagger 0.0125) followed by three 17px icon links (X logo, a video-play logo, a chat-bubble logo; aria-labels "X", "Video", "Chat"), hover --accent.

**Custom cursor bubble** (`position: fixed; z-index: 90; pointer-events: none`; the native arrow cursor always stays visible). Its position follows the mouse with GSAP-ticker lerp: `dt = 1 − (1 − 0.15)^deltaRatio`, `pos += (mouse − pos) × dt` (speed 0.75 while dragging the carousel). The bubble sits 18px right and below: a pill (padding 9px 14px, 1px rgba(255,138,61,.7) border, background rgba(16,16,16,.82) with 6px backdrop blur, small text, tracking .06em), led by a 6px glowing orange dot. It is hidden (opacity 0, scale .6, transform-origin 0 0) and appears (opacity 1, scale 1; transitions .35s opacity and .45s `cubic-bezier(.2,.9,.25,1.2)` transform) while the pointer is over an element with `data-cursor-bubble-text`. Its text is set to that value (translated) and scrambles in (0.8 s, delay 0.4, speed 0.8, chars "01"). Texts: "CLICK TO ENTER" over the hero click layer, "DRAG" over the carousel. Hidden on touch devices and below 991px.

## 6. Loader (first load, timings from the original site)

Full-screen fixed layer (z 100, --bg, centred grid, `aria-hidden`). Inside, a block `min(420px, 78vw)` wide in small type, tracking .04em, starting at opacity 0:
- Row 1 (space-between, 12px below): "PHOSPHOR" (700, 1.25em, −0.02em) and an orange bold percentage "0%".
- A bar of 25 segments in a 25-column grid with 3px gaps, 12px tall, each segment --accent, `skewX(-18deg)`, opacity 0.
- A line in --dim, 12px below: "BOOTING ...".

Timeline from t = 0: the visual fades to opacity 1 (0.5 s). The number counts to 100 (starting at 0.3, duration 2.2, rounded to integers). The 25 segments switch on one by one (opacity 1, duration 0, from 0.6, stagger 0.075). The word line scrambles to "Booting creative web ..." (at 1.6, duration 0.8, speed 0.8, default characters). At 2.6 s the visual scales to 0.5 (1.4 s, power4.in). At 3.0 s the loader fades out (autoAlpha 0, 0.8 s, power2.inOut).

**Page enter** at 3.0 s: scroll is reset to 0. At 3.5 s, every `data-dec` element inside the nav, the pill and the hero decodes with its own stagger (headline 0.075, logo and menu 0.04, buttons 0.03, small copy 0.0125). 0.7 s later the CRT boot text starts typing (below).

Scrolling is stopped (Lenis `stop()`) from load until the dive ends.

## 7. Section 1: Hero (a fixed full-screen overlay above the stage)

`.home-header#top`: `position: fixed; inset: 0; z-index: 30; overflow: hidden; background: #0b0908`.

Layers, bottom to top:
1. **Loop layer** `.loop`: the loop video (full-bleed, cover) with an `::after` gradient stack: `linear-gradient(90deg, rgba(10,8,7,.72) 0%, rgba(10,8,7,.25) 42%, rgba(10,8,7,0) 60%)`, `linear-gradient(0deg, rgba(10,8,7,.85) 0%, rgba(10,8,7,0) 30%)`, `linear-gradient(180deg, rgba(10,8,7,.7) 0%, rgba(10,8,7,0) 18%)`. Grain layer: `inset: -50%`, opacity .07, `var(--grain)`, stepped jitter animation `grain 1s steps(6) infinite` (translate 0 → (−4%,3%) → (3%,−5%) → (−6%,−2%) → (5%,4%) → 0).
2. **CRT boot text** (z 1), pinned exactly onto the CRT screen in the video. The screen's inner rectangle in 1920×1080 video pixels is x 790, y 368, w 365, h 260. With cover scaling `s = max(vw/1920, vh/1080)` and offsets `ox = (vw − 1920s)/2`, `oy = (vh − 1080s)/2`, the text box is placed at left `ox + (790+30)s`, top `oy + (368+40)s`, font size `max(7px, 19s px)`. Recompute on resize. Style: no uppercase transform, line-height 1.62, colour #ffc48a, letter-spacing .01em, `white-space: pre`, glow `0 0 6px rgba(255,120,40,.85), 0 0 18px rgba(255,90,20,.45)`; the ">" prompt is #ff7a2a. It types three lines, one character every 34 ms with a 260 ms pause after each line: "> booting creative tools...", "> loading community...", "> ready.". A blinking "_" cursor (1 s, steps(1)) follows the caret and stays after the last line. The boot text stays in English in both languages (it is terminal output).
3. **Click layer** (z 2): an invisible full-screen `<button aria-label="Enter">` with `data-cursor-bubble-text="CLICK TO ENTER"`; Enter or Space trigger it natively.
4. **Headline** `<h1>` "COMPILING" / "CULTURE": absolute, left 0, right 0, top `calc(58px + 3.6vw)`, z 6, no pointer events, weight 700, 8.4vw, line-height .94, letter-spacing −0.055em, cream. Each word is its own full-width block line (padding-left `calc(var(--pad) + .2vw)`), so a ±100% xPercent move sends it fully off screen. Decode stagger 0.075.
5. **Corner copy**, bottom right: right `calc(var(--pad) + 12px)`, bottom `calc(86px + 1.6vw)`, z 6, small size, line-height 1.45, tracking .04em: "A CREATIVE COMMUNITY BUILDING / TOMORROW'S WORLDS WITH / OPEN TOOLS AND SHARED KNOWLEDGE." (decode stagger 0.0125).
6. **SKIP INTRO →**, bottom left (left --pad, bottom 44px, z 6), small, with a 1px cream line at 50% opacity running 12px under it and 40px past its right edge. A full-width 1px --line hairline sits at bottom 39px.
7. **Dive wrapper** (z 5, opacity 0, background #140602) holding the dive video, the return video and a **shade** layer: an absolute full-bleed div with exactly the same three gradients as the loop layer's `::after`, on top of both videos. The headline, corner copy, Skip link and hairline sit at z 6, above the wrapper, so they stay crisp while it fades in.

**State machine.** The hero is driven by one state value: `loading → idle → diving → landing → done → returning → idle`. Every trigger checks the state first, so a second click, a stray wheel event or an auto-start that fires late never runs a step twice.

**Enter / dive** (click, Enter, a wheel or swipe downward while idle, or automatically 4.3 s after page enter):
- The click layer is hidden and the cursor bubble scales to 0.8 and fades (0.5 s, power4.inOut); all about-text characters are set to opacity 0.
- The dive video starts from **0 s** (its first frame is the same image as the loop, so there is no jump) and plays; the return video is hidden and the shade is at opacity 1. The dive wrapper cross-fades in softly (opacity 0 → 1, 0.45 s, sine.inOut). The shade then eases out (opacity 1 → 0, 1.8 s, delay 0.35, sine.inOut) while the camera pushes in, so the hero vignette dissolves instead of popping. The CRT boot text fades out in 0.35 s.
- Headline line 1 goes xPercent 0 → −100 and line 2 goes 0 → +100 (1.5 s, power4.in).
- Corner copy, hairline and Skip link fade out (autoAlpha 0, 1.5 s, power4.in).
- 0.6 s after the wrapper's fade-in completes, the loop layer is hidden and its video paused.
- At `(videoDuration − 1.0) s` after the click (about 5.16 s; 6.16 if the duration is not known yet): the about text decodes **fast**: duration 0.15, stagger 0.015, revealDelay 0.15. The whole hero overlay fades to 0 (2 s, linear, delay 0.5) and is then hidden (`display: none`). Scrolling starts 1.5 s after the decode starts.
- Scrolling during the dive (after the video passes 3.2 s) fast-forwards it: the about text appears at once, the overlay fades out in 0.8 s (power2.inOut) and scrolling starts immediately. The page is never locked for long.
- **Back up to the hero** (reversible; the hero is never gone for good). Once scrolling has run for 0.7 s, an upward intent at the very top of the page (wheel up, a swipe down on touch, ArrowUp / PageUp / Home, or the logo / Home link after it scrolls to 0) returns to the looping hero. To keep the momentum of a fling that just reached the top from triggering it, the page must also have been at the top for 0.4 s:
  - Scrolling stops and jumps to 0. The hero overlay is shown again and fades in (0.5 s, sine.inOut). The loop layer is shown with its video paused at 0 s. Headline line 1 is set to xPercent −100 and line 2 to +100. Corner copy, Skip link, hairline and boot text are hidden.
  - The dive wrapper is at opacity 1 with the return video visible and the dive video hidden. The shade starts at 0. The return video starts at 1.0 s (skipping the flat static at its start) with `playbackRate` 1.4, so the pull-out takes about 3.7 s (rd = (duration − 1.0) / 1.4).
  - At rd − 1.7 s the shade eases back in (0 → 1, 1.6 s, sine.inOut). At rd − 0.55 s the hero lands: the loop video plays; the headline lines slide back to xPercent 0 (1.5 s, power4.out); corner copy, Skip link and hairline fade in (0.8 s) and the corner copy decodes again; the boot text fades in and types again from the start (restart it with a generation token so an old typing loop stops). The click layer comes back, and the state returns to idle. At rd − 0.45 s the wrapper fades out (0.45 s, sine.inOut), revealing the loop on the same frame.
  - From there, scrolling down dives in again, as many times as the visitor likes. Upward intent while the hero is idle does nothing. Reduced motion: skip the video, fade the hero in with the lines already in place.
- **Skip intro**: scrolling starts, and the loop layer, both headline lines, corner copy, Skip link, hairline, boot text and dive wrapper fade out (autoAlpha 0, 1 s, power4.inOut). The about text is shown in full and fades in (1 s, power4.inOut). The overlay fades out with them and is hidden after 1 s.

## 8. Section 2: the CRT stage (about statement + "What we offer" with the sticky 3D computer)

**Structure.** `.stage-wrap` (relative) contains:
- `.stage`: `position: sticky; top: 0; height: 100vh (100lvh); overflow: hidden; background: #200a02`. It holds:
  - the CRT still as the background (`.crt-bg`, cover). Its `::after` adds `repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 2px, transparent 2px 4px)` with multiply blend, rolling down (`background-position` to 0 160px over 7 s, linear, infinite);
  - a flicker glow `radial-gradient(ellipse at 50% 45%, rgba(255,120,40,.12), transparent 60%)` with opacity keyframes 0/100% .85, 47% 1, 49% .7, 52% 1 over 3.2 s, infinite;
  - the **3D scene** (`.scene`, z 2) on the left half (`left: 0; top: 0; width: 50%; height: 100%`) holding the canvas, with a faint orange radial glow behind it (`::before`, inset 10%, `radial-gradient(closest-side, rgba(255,120,40,.16), transparent)`);
  - the **about statement** (`.about`, z 3, centred grid, padding 0 --pad, no pointer events) with a `p.about-text`: weight 500, 3.75vw, line-height .95, letter-spacing −0.045em, colour #ffe6cf, glow `0 0 .18em rgba(255,110,30,.7), 0 0 .6em rgba(255,90,20,.35)`, max-width 84vw, centred. Text: "**PHOSPHOR** → TURNS OPEN [icon] CREATIVE TOOLS → INTO WORLDS ANYONE CAN BUILD." The word PHOSPHOR is #ffb36b. The arrows are the right-arrow SVG and the [icon] is an 8×8 pixel-art screen face (`shape-rendering: crispEdges`: path `M0 0h8v8H0zM1 1v6h6V1z` with evenodd fill, eye pixels at (2,2) and (5,2), mouth bar 4×1 at (2,5)), each 0.78em with 0.08em side margins, `vertical-align: -.06em`. Decode stagger 0.015;
  - the mobile **bottom track** (section 11), hidden on desktop.
- `.stage-scroll` (relative, z 4, margin-top −100vh / −100lvh so it overlaps the sticky stage; pointer-events none): a 100vh spacer (the about statement's screen), then the "how" wrapper `#offer`, exactly 500vh tall. Its children are, in order: panel 01, a 100vh gap, panels 02, 03 and 04. Each panel sits in a `display: contents` slot so all four are sticky against the same wrapper, and each later panel rises over the earlier ones and covers them. Panel: `position: sticky; top: 0; height: 100vh; margin-left: 50%; width: 50%; background: --bg; border-left: 1px solid rgba(242,237,230,.08); padding: 76px calc(var(--pad) + 2px) 0 48px`, flex column, pointer-events auto, overflow hidden.

**Panel layout** (desktop):
- "/ WHAT WE OFFER" (`clamp(12px, 1.2vw, 17px)`, tracking .03em; decode stagger 0.0125).
- 18px below: a 1px --line hairline with a **slash indicator** sitting on its right end (padding-left 14px on --bg): four parallelograms `clamp(16px,1.5vw,22px)` × `clamp(15px,1.55vw,23px)`, 2px cream border, `skewX(-28deg)`, 5px apart. The first N are filled cream for panel N.
- Right-aligned "SCROLL DOWN ↓" button (small, hover --accent; decode stagger 0.03) at `margin-top: 7.5 × --vh`, then a hairline 10px below starting at 4.3vw from the left.
- A two-column grid (4.3vw | rest): the number (01–04, `clamp(20px,2.3vw,33px)`, weight 500, margin-top `3.6 × --vh`) and the content: the giant word (weight 700, 13.4vw, line-height .86, letter-spacing −0.07em, margin-top `3.6 × --vh`, nowrap; decode stagger 0.1) and the copy (`clamp(14px,1.55vw,22px)`, line-height 1.42, tracking .02em, margin-top `4.6 × --vh`, max 30em; decode stagger 0.0125).

| # | Word | Copy |
|---|---|---|
| 01 | 64K | BUILDERS ALREADY SHIPPING / WORLDS ON OPEN CREATIVE RAILS. |
| 02 | OPEN | EVERY TOOL IS FORKABLE. / TAKE IT APART, MAKE IT YOURS. |
| 03 | 1UP | DROP A COIN, RUN ANY WORLD / THE COMMUNITY HAS BUILT. |
| 04 | CREW | 900+ MAKERS SWAPPING CODE, / SPRITES AND SOUND EVERY WEEK. |

"SCROLL DOWN" on panel i (0-based) scrolls with Lenis to `howTop + (i + 2) × innerHeight` (panel 04 goes to the credits section): duration 1 s, easeInOutQuart `x < .5 ? 8x⁴ : 1 − (−2x+2)⁴/2`, `force: true`. Panel text decodes once when the panel reaches 90% of the viewport (ScrollTrigger start "0% 90%").

**Entry (desktop ≥ 991px)**, a scrubbed timeline (scrub 0) on the how wrapper from "0% 0%" to "0% −100%": panel 01 from xPercent 110 → 0 (power1.out, duration 1); at the same time the `.about` layer from autoAlpha 1, `blur(0em)`, scale 1 to autoAlpha 0, `blur(0.5em)`, scale 0.8 (linear, duration 0.75); and the 3D scene from xPercent −100 → 0 (power1.out, duration 1). Then panels 02, 03 and 04 rise vertically over the previous one as sticky sheets.

**3D computer** (three.js on the scene canvas):
- Renderer: antialias, alpha, pixel ratio ≤ 2, sRGB output, ACES Filmic tone mapping at exposure 1.05. Environment: PMREM of `RoomEnvironment` (blur 0.04) at `environmentIntensity` 0.55.
- Lights: key directional #ffe1c4 2.4 at (−1.6, 2.4, 2.2); orange rim #ff8a3d 2.2 at (2.2, 1.2, −1.8); fill #ff9d5c 0.6 at (1.5, −0.4, 2); ambient #6b3a20 0.6.
- Camera: perspective, FOV 26, near 0.01, far 50. Desktop distance 3.05 (3.45 if the canvas aspect is below 0.75); mobile 3.0 (2.75 when the aspect is at least 1). Position (0, 0.34·dist, dist), looking at (0, −0.03, 0) (mobile −0.02). Resize with a ResizeObserver on the canvas.
- Model hierarchy: `pc` group (rotation order YXZ) ⊃ `raw` group at position (0.004, −0.2985, −0.045) so the model is centred ⊃ the GLB plus everything added in raw model coordinates.
- **Live screen**: a 640×400 canvas texture (sRGB, anisotropy 4) on a 0.43 × 0.252 plane with 24×16 segments. Each vertex (local u, v) is pushed out along local z to follow the glass dome: `z = 0.0958 − 0.66·u² − 0.87·(v + v0 + 0.028)² + 0.0035` with v0 = −0.01. The mesh is rotated −0.199 rad about X to match the glass tilt and placed at (cx, cy, 0) = (−0.02, 0.406, 0) plus v0 along its own up axis, i.e. at (−0.02, 0.406 + v0·cos(−0.199), v0·sin(−0.199)). Material: `MeshBasicMaterial`, transparent, `toneMapped: false`. An orange point light #ff6a1a (intensity 0.45, distance 1.4, decay 1.6) sits in front of the screen at (cx, cy − 0.05, 0.35); its intensity is 0.45 + 0.1·sin(7t) plus 1.2 × the glitch strength. The canvas is redrawn about 24 times a second (every 41.7 ms) and once more after the web font has loaded:
  - rounded clip (inset 6px, radius 46px); radial background #4a1a06 → #120400 (centre 320,200, radius 380); text #ffb36b with a #ff5a10 shadow blur of 14;
  - mode **load**: "> LOAD WORLD" and "> READY" in 700 42px at (104,140) and (104,200), a blinking (2 Hz) 24×8 block cursor at (106,228), and "DSK WORLD_01  64K OK" in 500 20px at 70% alpha at (106,318);
  - mode **logo**: "PHOSPHOR" centred in 700 82px at y 205, "OPEN CREATIVE WEB  v1.0" in 500 22px at 75% alpha at y 252, and four slanted 22×26 bars (shear −0.5, 34px apart) centred at y 300;
  - mode **coin**: pixel flames (22 columns of 13px cells starting at x 177, base y 300; column height in cells `round((1 − d²)·(9 + 3 sin(9t + 1.7i) + 2 sin(13.3t + 0.6i)))` with d = (i − 10.5)/10.5; the lowest 35% of a column #ffd27a, up to 70% #ff8a3d, above that #d8380c) behind a 14×13 pixel-art coin of 12px cells at (236, 116) (rim #c2500e, face #ffb347, highlight #fff0c9, a "P" mark in the rim colour), bobbing ±2px, with "1UP  CREDIT 01" in 700 26px at y 352. The coin rows are: `....rrrrrr....`, `..rrffffffrr..`, `.rfhhfffffffr.`, `.rfhfppppfffr.`, `rfhffpffpffffr`, `rfhffpffpffffr`, `rfhffppppffffr`, `rffffpfffffffr`, `rffffpfffffffr`, `.rfffpffffffr.`, `.rffffffffffr.`, `..rrffffffrr..`, `....rrrrrr....`;
  - then 1.6px rgba(0,0,0,.35) scanlines every 4px scrolling at 30px/s, a radial vignette (radius 120 → 400) to 60% black, and on a mode change a glitch of 10 random orange bars (full width, 2–16px tall, shifted ±60px, alpha 0.55 × strength) whose strength starts at 1 and decays ×0.9 per rendered frame.
- **Floppy disk** (code-built): a 0.112 × 0.0045 × 0.116 box, charcoal #1c1a19 (roughness .55). Its top face carries a 256×264 canvas label: charcoal background, a grey #9a958e metal shutter (128×86 at the top centre, with a #6f6a64 window), an orange label (212×140 at y 110) with a cream header strip reading "PHOSPHOR" (700 24px), "WORLD_01" (700 30px) and "64K  OPEN" (500 20px). The texture is rotated 180° about its centre so the shutter leads into the slot. Redraw it once the web font has loaded.
- **Coin**: a gold metal cylinder (radius 0.042, depth 0.008, 48 segments, colour #f2b84b, metalness 1, roughness .28, emissive #3a1200), turned 90° about X so it stands on its edge facing the camera, inside a group that spins about Y. **Coin slot** on top of the monitor at raw (−0.02, top + 0.002, −0.12), where the top height is found by a downward raycast at (−0.02, −0.12) once the model loads (fallback 0.5765): a 0.11 × 0.004 × 0.03 grey bezel (#8d877f) with a 0.092 × 0.005 × 0.011 black slot.
- **Scroll states.** P = −(howWrapper.top) / innerHeight, so P = 0 when the wrapper's top reaches the viewport top. Keyframes (eased between keys with smoothstep):

| P | rotY | rotX | y | scale | what happens |
|---|---|---|---|---|---|
| 0 | −0.78 | 0.16 | 0 | 0.94 | floppy floats above and in front of the slot, tilted (rotX 0.55h, rotY −0.35h, rotZ 0.12h; h = hover amount), bobbing |
| 1 | −0.55 | 0.20 | 0 | 1.00 | floppy glides to the slot mouth, half inserted (floppy progress 0 until P 0.55, then linearly to 0.5 by P 1) |
| 2 | 0.38 | 0.12 | 0 | 1.00 | floppy fully inside by P 1.6 (progress 0.5 → 1 linearly over P 1 → 1.6); screen switches to the PHOSPHOR logo at P 1.55; the body turns to the other side |
| 3 | −0.22 | 0.42 | −0.02 | 1.00 | the coin (visible from P 2.1) drops from 0.30 above the top into the slot (progress c = (P − 2.35)/0.65 clamped; y = top + 0.30 − 0.35c², spinning 6(1 − c) rad) and is hidden once c > 0.985; screen switches to the coin with flames at P 2.6; the body tips forward to show the top |
| 4.6 | −1.05 | 0.18 | 0.20 | 0.96 | turns further and drifts up as the stage scrolls away |

Floppy path in raw coordinates: x 0.205; y 0.054 + 0.13h (+ 0.008·sin(2t)·h); z 0.43 + 0.058 + 0.16h − 0.136·ins, where f is the floppy progress, h = 1 − clamp(2f) and ins = clamp(2(f − 0.5)). It is hidden once ins > 0.995. Every state value, the floppy progress and the coin progress chase their targets with frame-rate-independent damping `k = 1 − (1 − 0.085)^(dt/16.7)` (0.085 × 1.3 for floppy and coin), with dt capped at 64 ms, so motion stays soft. An idle float adds `0.012·sin(1.4t)` to y and `0.012·sin(0.9t)` to rotZ. Rendering pauses while the stage is off screen (IntersectionObserver).

## 9. Section 3: Source Credits

`section.credits#credits`: background --bg, padding `clamp(80px,10.5vw,150px) 0 140px`, overflow hidden.
- Heading "SOURCE CREDITS": centred, weight 700, 7.9vw, line-height .9, letter-spacing −0.05em, decodes on scroll (start "0% 90%", stagger 0.06).
- **Marquee** below (margin `clamp(28px,3vw,44px) var(--pad) 0`, height 46px, 1px --line rules above and below, overflow hidden): "BIT FOREST / KERNEL KIDS / NULL ISLAND / RAM RIDERS / SIGNAL LOST / BYTE HARBOR / SPRITE CLUB /". Items are `clamp(12px,1.18vw,17px)`, tracking .16em, padding 0 2.3vw; slashes at 60% opacity. These world names stay in English. The content block is cloned once. A repeating (repeat −1) linear GSAP timeline moves both copies xPercent 0 → −100 over duration = 22 × contentWidth / windowWidth (×0.5 at ≤1024px and ×0.25 at ≤540px), set to totalProgress 0.5 so it can run backwards indefinitely. It plays only while in view, and its timeScale flips to ±1 whenever the scroll direction changes. A second scrubbed tween moves the whole strip x from +10vw to −10vw as it crosses the viewport (scrub 0). Rebuild it on resize and after a language switch.
- **Poster carousel** (margin-top `clamp(28px,3vw,44px)`, `data-cursor-bubble-text="DRAG"`): Flickity with `watchCSS: true` (enabled by `.carousel::after { content: "flickity"; display: none }`), contain false, wrapAround false, dragThreshold 10, no buttons or dots, cellAlign center, selectedAttraction 0.015, friction 0.25, percentPosition true, initialIndex 1. The viewport has `overflow: visible`. Six cells, each 42.7vw wide with 1.4vw side margins: RAM RIDERS (Crew of 12), BIT FOREST (Crew of 8), SIGNAL LOST (Crew of 5), NULL ISLAND (Crew of 9), RAM RIDERS II (Crew of 15), BIT FOREST: ROOTS (Crew of 6). Each card is a 960/590 poster box (`role="img"` with the title as aria-label, radius 12px, 1px rgba(255,138,61,.4) border, background colour #1a1512, shadow `0 30px 60px -30px rgba(0,0,0,.8)`, sheet crop as in the media table) plus a meta row 14px below (title left, crew right, small, tracking .06em, --dim). The meta row shows only on the selected cell (opacity transition .4s).
- **Transformer** (port of flickity-transformer): on every Flickity `scroll` event and on resize, each cell's offset from centre is `x = flkty.x < 0 ? slide.target − |flkty.x| : slide.target + flkty.x`. Its transform is `scale(s) perspective(W px) rotateY(r deg)`, with clamped piecewise-linear maps over W = window width: scale [−W, 0, W] → [0.5, 1, 0.5] and rotateY [−W, 0, W] → [−45, 0, 45]. Side cards therefore shrink and swing away in 3D.
- **Wheel over the posters**: down selects the next card, up the previous one, with at most one switch every 0.5 s (the handler is non-passive and calls `preventDefault()` and `stopPropagation()` so Lenis does not scroll). One extra step is queued if the wheel moves mid-switch, so no gesture is lost. At either end the wheel passes through to the page. Clicking a side card selects it (`staticClick`). While dragging, the cursor bubble follows at speed 0.75.

## 10. Smooth scroll

Lenis `{ duration: 1 }`, driven by the GSAP ticker (`lenis.raf(time × 1000)`, `lagSmoothing(0)`), with `lenis.on("scroll", ScrollTrigger.update)`. Anchor links (logo → top, EXPLORE → first panel at howTop + 1 viewport, menu rows) use `scrollTo(target, { duration: 1, easing: easeInOutQuart, force: true })` and close the menu. If the hero is still showing, they first skip the intro (idle) or fast-forward the dive (diving). Refresh ScrollTrigger on load, when the fonts are ready, and 200 ms after a resize.

## 11. Tablet and mobile (≤ 990px; extra rules ≤ 560px)

- The nav hides the "powered by" label and the "EXPLORE" word (the arrow stays). The pill is 44px tall with 14px gaps (padding 0 20px), and at ≤ 560px shows icons only (padding 0 18px). The custom cursor is hidden.
- Hero: headline 12.6vw (14.6vw at ≤ 560px), top `calc(84px + 4vw)`. The corner copy moves to the left above Skip (bottom 150px; 146px and 10.5px at ≤ 560px), Skip at bottom 100px, hairline at bottom 86px. The CRT boot text keeps tracking the CRT with the same cover math.
- About statement 6.4vw (7.6vw at ≤ 560px), max-width 92vw.
- **What we offer becomes a fixed split.** The 3D canvas takes the full width of the top 50% of the stage. The four panels are moved by script into one black **bottom track** (`top: 48%` to the bottom, --bg, 1px --line top border, overflow hidden, z 4) and laid side by side in an inner flex row (each 100% wide, padding 18px --pad 0; the down button's margin-top 3 × --vh, number and word 2 × --vh, copy 2.4 × --vh). Entry is the same scrubbed range, but the black track rises from yPercent 100 → 0 instead of panel 01 sliding in, while the about text blurs away and the 3D scene slides in from the left. Then each viewport of scroll moves the inner row one panel to the left: `target = seg + smoothstep(clamp((f − 0.18)/0.64))` with seg = floor(P − 1) and f its fraction (target 0 while P < 1), clamped to 0…3. That leaves a short hold on each panel, and the value is damped with `1 − 0.88^deltaRatio`. Only the content slides; the black area never moves. Each panel's texts decode when it becomes the active one (the rounded track position, once P > 0.5). After panel 04 the page continues to the credits. Panel type: word 20vw (24vw at ≤ 560px), number column 9vw (the hairline starts at 9vw), copy 13px at ≤ 560px.
- Credits heading 11vw (12.4vw at ≤ 560px). Carousel cells 66vw (70vw at ≤ 560px). Marquee speed scales as described.
- Switching between layouts (resize across 991px) moves the panels back and forth with `gsap.matchMedia`; the revert puts each panel back in its slot.

## 12. Language (EN / 中文)

- **Switch**: `<div class="lang" role="group" aria-label="Language">` with `<button type="button" data-lang="en" aria-pressed="true">EN</button>` and `<button type="button" data-lang="zh" aria-pressed="false">中文</button>`, first item of the nav's right group. Flex, gap 2px, padding 2px, 1px --line border, pill, background rgba(16,16,16,.6). Buttons: padding 5px 8px, pill, 10px, line-height 1, tracking .06em, --dim; hover and focus-visible --text (focus-visible 1px --accent outline, offset 2px); pressed: background --text, colour --bg.
- Default English. The choice is stored in `localStorage.lang` ("en" or "zh", reads and writes in try/catch) and restored before the loader runs. Switching sets `<html lang>` to "en" or "zh-CN", updates `aria-pressed`, swaps `document.title`, re-renders and re-splits every `data-t` element (characters already decoded stay visible, pending ones stay hidden), swaps every `data-ta` aria-label, updates a visible cursor bubble, then refreshes ScrollTrigger and rebuilds the marquee. The loader's two lines and the cursor bubble texts also go through the dictionary.
- `data-t` holds the English source when the text contains tokens (`|`, `[…]`, `{r}`, `{face}`); otherwise the element's own text is the key. Not translated: PHOSPHOR, the panel words 64K and 1UP, the poster titles, the marquee names, the boot text and everything drawn on the 3D screen and floppy.
- Chinese type falls back to Noto Sans SC through the font stack. Under `html[lang="zh-CN"]`: headline, about text, panel words and the credits heading get letter-spacing 0; headline line-height 1.05; about text line-height 1.25 and 3.4vw on desktop; panel words line-height 1; panel copy line-height 1.7; corner copy and the powered-by label line-height 1.6.

The Chinese dictionary must be exactly this:

```json
{
  "PHOSPHOR | Compiling Culture": "PHOSPHOR | 编译文化",
  "Language": "语言",
  "POWERED BY|THE OPEN CREATIVE WEB": "由开放的|创作网络驱动",
  "MENU": "菜单",
  "/ HOME": "/ 首页",
  "/ WHAT WE OFFER": "/ 我们提供",
  "/ SOURCE CREDITS": "/ 源码致谢",
  "EXPLORE": "探索",
  "JOIN OUR COMMUNITY:": "加入社区：",
  "Video": "视频",
  "Chat": "聊天",
  "BOOTING ...": "启动中 ...",
  "Booting creative web ...": "正在启动创作网络 ...",
  "Enter": "进入",
  "CLICK TO ENTER": "点击进入",
  "DRAG": "拖动",
  "COMPILING": "编译",
  "CULTURE": "文化",
  "A CREATIVE COMMUNITY BUILDING|TOMORROW'S WORLDS WITH|OPEN TOOLS AND SHARED KNOWLEDGE.": "一个创作社区，|用开放工具和共享知识|搭建明天的世界。",
  "SKIP INTRO": "跳过开场",
  "3D retro computer": "3D 复古电脑",
  "[PHOSPHOR] {r} TURNS OPEN {face} CREATIVE TOOLS {r} INTO WORLDS ANYONE CAN BUILD.": "[PHOSPHOR] {r} 把开放的 {face} 创作工具 {r} 变成人人都能搭建的世界。",
  "SCROLL DOWN": "向下滚动",
  "BUILDERS ALREADY SHIPPING|WORLDS ON OPEN CREATIVE RAILS.": "位创作者已经在开放的|创作轨道上发布世界。",
  "OPEN": "开源",
  "EVERY TOOL IS FORKABLE.|TAKE IT APART, MAKE IT YOURS.": "每个工具都能分叉。|拆开它，变成你自己的。",
  "DROP A COIN, RUN ANY WORLD|THE COMMUNITY HAS BUILT.": "投一枚币，运行社区|搭建过的任何世界。",
  "CREW": "伙伴",
  "900+ MAKERS SWAPPING CODE,|SPRITES AND SOUND EVERY WEEK.": "900 多位创作者每周|交换代码、像素图和音效。",
  "SOURCE CREDITS": "源码致谢",
  "CREW OF 12": "12 人小队",
  "CREW OF 8": "8 人小队",
  "CREW OF 5": "5 人小队",
  "CREW OF 9": "9 人小队",
  "CREW OF 15": "15 人小队",
  "CREW OF 6": "6 人小队"
}
```

## 13. Reduced motion

With `prefers-reduced-motion: reduce`: no grain, scanline, flicker or boot-cursor animations; decodes and hover scrambles show text at once; the boot text appears complete; the loader hands over after 0.2 s; the dive is skipped (the hero fades out in 0.6 s and the about text is shown 0.6 s after enter); there is no automatic dive; the 3D idle float is off. The scroll-linked 3D states, panels and marquee stay, because they follow the visitor's own scrolling.

## 14. Design Constraints

- One accent colour, #ff8a3d, for highlights, the loader bar and hovers only. No other hues in the UI chrome; colour comes from the videos, the CRT still and the posters.
- One typeface family (Sometype Mono, with Noto Sans SC only for Chinese). No serif, no second display face.
- Every text reveal is the 0/1 scramble. No fade-up, slide-up or typewriter on the UI text (the CRT boot text is the only typed text).
- Hairlines are 1px --line. No drop shadows except the poster cards and the bubble's backdrop blur; no gradients on UI elements except the hero vignette stack and the glow layers.
- The native cursor is never hidden.

## 15. Acceptance checklist

- The loader counts to 100 with 25 skewed orange segments, then shrinks and fades at 2.6–3.8 s, and the hero chrome decodes from 0/1.
- The boot text types onto the CRT screen of the video and stays aligned at any window size.
- Click (or wait about 4 s, or scroll) → the dive video takes over from the loop with no visible jump, the vignette dissolves as the camera pushes in, headline lines fly apart above the video, glitch, orange screen, about text decodes fast, overlay fades. Scrolling back up at the top plays the zoom-out and lands on the playing hero loop with the headline sliding back in; scrolling down dives again. Skip intro fades straight to the about statement.
- Scrolling: the about text blurs away while panel 01 slides in from the right and the 3D computer slides in from the left. The floppy floats, then slides into the front-right slot. On panel 02 the screen shows the PHOSPHOR logo and the computer turns. On panel 03 a gold coin drops into the top slot and the screen shows a pixel coin with flames. On panel 04 it turns further and drifts up. The live screen sits on the glass with no edge hidden behind it.
- The credits heading decodes; the marquee flips with scroll direction; the posters drag, wheel-step every 0.5 s, and side cards are half size and turned ±45°.
- Mobile: the computer is fixed on the top half and the four panels slide sideways in the black bottom half, then the page continues.
- Switching to 中文 changes every listed text, keeps the hero headline lines whole, wraps the Chinese about statement normally, and is remembered after a reload.
- The native cursor is always visible, there is no horizontal scroll at 390px, 768px or 1440px, and there are no console errors.
