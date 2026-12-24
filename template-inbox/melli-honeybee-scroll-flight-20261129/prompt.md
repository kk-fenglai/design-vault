# Melli: a 3D honeybee that flies through the scroll

Build a single, standalone landing page called "Melli — Master 3D Artistry" for a fictional 3D motion academy, with an EN / 中文 language switch in the nav. It is a lavender, full-viewport scroll story of five 100vh screens. A photoreal 3D bumblebee with flapping glassy wings (three.js) hovers above everything and, as you scroll, dives and flies to a new spot in each screen: beside "01 Explore this Universe of 3D Motion", down to the iris petal in the deep-violet "02 Claim Early Invite" screen (the nav turns white), over to the passion flower in "03 Study and Build with Us!", then front and centre in the footer. Flowers move at different scroll speeds and rotate slightly, section text fades up, and the bee leans toward the cursor.

Everything (HTML, CSS, JS) lives in ONE file. No build step, no frameworks. Use three.js 0.160.0 via an import map. Reproduce exactly the structure, copy, assets, CSS values, animations and the scroll-driven bee described below.

---

## 1. Head

- `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<title>Melli — Master 3D Artistry</title>` (the Chinese title is in section 12).
- Preconnect to https://fonts.googleapis.com and https://fonts.gstatic.com (crossorigin), then load:
  `https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Noto+Sans+SC:wght@400;500;600;700;800&display=swap`
- The whole site uses `font-family: "Poppins", "Noto Sans SC", system-ui, sans-serif`. Noto Sans SC only renders the Chinese glyphs.

## 2. Assets (use these exact URLs; all are CORS-open)

| Name | What it is | URL (must be exactly this URL) |
|---|---|---|
| HERO_BG | Soft lavender bokeh photo, 1344 × 752, CSS background | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261016_130303_301c35dd-e2d1-4b40-a396-2b53f884d787.png |
| COSMOS | Transparent PNG, purple dewy cosmos, hero bottom-left | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132919_c994332b-7f9d-43b5-933d-1e94faa91dd4.png |
| HANGING COSMOS | Transparent PNG, upside-down flower, section 01 top-left | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132924_764b726d-d37a-44cc-8eba-662d823d9a4c.png |
| S2_BG | Deep violet macro bokeh, CSS background | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132814_c3d2b090-c27d-49d1-8107-66d0cfa216c2.png |
| IRIS PETAL | Transparent PNG, section 02 bottom-right | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132926_a7892ae5-8052-4e4b-96a8-ccbdcaaaa5ad.png |
| PASSION FLOWER | Transparent PNG, section 03 left | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132921_d71538ea-5066-4372-963a-2f2d6468374f.png |
| BEE_GLB | 3D bumblebee body, 19.4 MB, one mesh of 99,268 vertices with base colour, normal, metal-roughness and emissive textures, NO wings, head points along the model's +Z axis | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132918_e8364d8f-7df2-4788-a725-dec28ec19af8.glb |
| WING_TEX | A single veined iridescent bee wing photographed on pure BLACK, 1344 × 752 (about 16:9), wing root at the left edge, pointing right | https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261017_132814_3a56ac14-47d8-4e49-a163-94234dea5639.png |

All flower `<img>` tags use `alt=""`.

## 3. Global styles (exact values)

```css
:root {
  --ink: #0d0b1a; --muted: #4a4568; --lilac: #e7e3fb; --num: #cfc6f6;
  --num-dark: rgba(214,203,255,.55); --violet: #5b3bd1; --pad: clamp(18px, 3.2vw, 46px);
}
* { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }
html { scroll-behavior: auto; }
body { font-family: "Poppins", "Noto Sans SC", system-ui, sans-serif; color: var(--ink); background: var(--lilac); overflow-x: hidden; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
section { position: relative; min-height: 100vh; height: 100vh; overflow: hidden; }
.flower { position: absolute; pointer-events: none; user-select: none; will-change: transform; }
```

**Shared type.**
- `.num`: weight 600, line-height .8, letter-spacing −.06em, font-size clamp(110px, 15vw, 250px), colour var(--num).
- `.title`: weight 700, font-size clamp(30px, 3.4vw, 56px), line-height 1.12, letter-spacing −.02em.
- `.copy`: margin-top 22px, font-size clamp(13.5px, 1.05vw, 16px), line-height 1.6, colour var(--muted), max-width 420px.
- `.reveal`: opacity 0, translateY(40px), transition opacity 1s ease and transform 1.1s cubic-bezier(.2,.8,.15,1). `.in .reveal` goes to opacity 1 and transform none. Delays inside `.in`: `.d1` .1s, `.d2` .22s, `.d3` .34s.

**Shared button `.join`.** inline-flex, align-items center, gap 14px, margin-top 40px, weight 600, font-size clamp(15px, 1.4vw, 19px). Its `<i>` is 25 × 32 px, border 1.8px solid currentColor, border-radius 10px, grid centred, transition transform .35s ease and background .35s; the chevron SVG inside is 9 × 9. On hover the `<i>` moves translateX(4px). The label text sits in a `<span>` so it can be translated.

**SVGs.**
- 4-point star (logo and loader), viewBox "0 0 40 40": `M20 0c1.2 11.5 8.5 18.8 20 20-11.5 1.2-18.8 8.5-20 20-1.2-11.5-8.5-18.8-20-20C11.5 18.8 18.8 11.5 20 0z`
- Chevron for `.join`: viewBox "0 0 10 10", fill none, stroke currentColor, stroke-width 1.6, path `M3 1l4 4-4 4`.

## 4. Loader

`<div class="loader" id="loader">` holding the star SVG with fill #0d0b1a. Position fixed, inset 0, z-index 50, background var(--lilac), display grid, place-items center, transition opacity .8s ease and visibility .8s. `.loader.done` is opacity 0, visibility hidden. The star is 46 × 46 and spins (rotate to 360deg, 1.6s linear infinite).

## 5. Nav (fixed)

```html
<nav class="nav">
  <a class="logo" href="#top" aria-label="Home">star SVG, fill currentColor</a>
  <div class="nav__links"><a href="#about">Inside the class</a><a href="#contact">Ping us</a></div>
  <a class="nav__cta" href="#access">Buzz in!</a>
  <div class="lang" role="group" aria-label="Language">
    <button type="button" data-lang="en" aria-pressed="true">EN</button>
    <button type="button" data-lang="zh" aria-pressed="false">中文</button>
  </div>
</nav>
```

- `.nav`: position fixed, z-index 30, top/left/right 0, flex, align-items center, padding 18px var(--pad) 0, pointer-events none; `.nav > *` gets pointer-events auto.
- `.logo`: 40 × 40, grid centred, margin-right clamp(28px, 5vw, 66px). The 38 × 38 star rotates 90deg on hover with transition transform .6s cubic-bezier(.2,.8,.2,1).
- `.nav__links`: flex, gap clamp(22px, 4.5vw, 58px), 15.5px, weight 400. Each link is position relative with an `::after` underline (left 0, right 0, bottom −3px, height 1.5px, background currentColor, scaleX(0) from the left, transition transform .35s ease) that goes to scaleX(1) on hover.
- `.nav__cta`: margin-left auto, weight 600, 16px, padding-right clamp(0px, 4vw, 70px).
- `.lang` (the language switch, right after the CTA): flex, gap 2px, padding 3px, border-radius 999px, margin-left 14px, ring `box-shadow: inset 0 0 0 1.5px color-mix(in srgb, currentColor 30%, transparent)`. Each button: `all: unset`, cursor pointer, Poppins 600 12.5px line-height 1, padding 6px 10px, border-radius 999px, opacity .6, transitions on opacity, background-color and color .3s; hover and keyboard focus go to opacity 1, focus-visible adds a 2px var(--violet) outline offset 2px. The pressed button (`aria-pressed="true"`) is opacity 1 with background var(--ink) and colour var(--lilac); over the dark section (`body.on-dark`) it is background #fff with colour var(--ink).
- `.nav, .badge { transition: color .5s ease }` and `body.on-dark .nav, body.on-dark .badge { color: #fff }`.

## 6. Badge (fixed bottom-right)

```html
<div class="badge"><svg viewBox="0 0 20 20" fill="currentColor">four circles r 4.2 at (6,6), (14,6) opacity .75, (6,14) opacity .75, (14,14)</svg><span>Made by <b>Melli</b></span></div>
```
Position fixed, z-index 30, right var(--pad), bottom 22px, flex, align-items center, gap 8px, 12.5px, weight 500, colour #2b2550. `.badge b` is weight 700, colour var(--violet); `body.on-dark .badge b` is #d9ccff. The SVG is 20 × 20.

## 7. Bee canvas

`<canvas id="bee">` right after the nav: position fixed, inset 0, z-index 20, 100% × 100%, pointer-events none, opacity 0, transition opacity 1.2s ease; `#bee.ready` is opacity 1. It sits above every section, so the bee flies over the text.

## 8. Sections (exact order and copy)

**Hero** `<section class="hero" id="top" data-theme="light">`
- Background `#e4e0fa url(HERO_BG) center/cover no-repeat`, overflow visible, z-index 3 (the cosmos spills into section 01).
- `<h1 data-speed="0.55">` with two lines, each `<span class="line"><span>…</span></span>`: "Imagine your next site" / "built just like this". Absolute, left/right 0, top 15.5vh, centred, weight 800, font-size min(10vw, clamp(42px, 6.25vw, 112px)) (39px at 390 wide, so the first line keeps about 20px on each side), line-height 1.04, letter-spacing −.035em, colour var(--ink), text-shadow 0 0 40px rgba(255,255,255,.35), will-change transform, z-index 2. `.line` is block, overflow hidden, padding .12em 0 .2em, margin −.12em 0 −.14em, and the second `.line` has margin-top −.26em: the clipped box needs that room or it cuts the tails of g, y and j, and the negative margins keep both lines where they are. The inner span is inline-block at translateY(140%); `.loaded` plays `rise` (to translateY(0)) 1.1s cubic-bezier(.2,.8,.15,1) forwards, the second line delayed .12s.
- `<img class="flower flower--cosmos" data-speed="-0.25" data-rot="8" src="COSMOS" alt="">`: width clamp(420px, 64vw, 1100px), left −14vw, bottom −24vw, transform-origin 60% 40%, filter drop-shadow(0 30px 40px rgba(80,50,160,.18)), z-index 1.
- `.hero__side`: absolute, right clamp(24px, 6.5vw, 120px), top 59vh, width min(260px, 80vw), z-index 2, opacity 0; `.loaded` plays `fade` (from opacity 0 and translateY(16px) to opacity 1 and none) 1s with a .7s delay, ease, forwards. It holds `<p>` "Master 3D animation in just three days with our newest program" (clamp(15px, 1.45vw, 20px), line-height 1.32, var(--muted), weight 400) and `<a class="join" href="#access">` chevron + "Buzz in!".

**Section 01** `<section class="s1" id="about" data-theme="light">`, background linear-gradient(180deg, #e4e0fa 0%, #ece9fc 100%), z-index 2.
- `<img class="flower flower--hang" data-speed="0.35" data-rot="-6" src="HANGING COSMOS" alt="">`: width clamp(380px, 46vw, 820px), left −9vw, top −14vw, transform-origin 50% 0%.
- `<div class="num reveal">01</div>`: absolute, left 6vw, top 50vh.
- `.text` (absolute, left 50vw, top 41vh, width min(520px, 44vw)) holds `<h2 class="title reveal d1">Explore this<br>Universe of<br>3D Motion</h2>` and `<p class="copy reveal d2">Every lesson is crafted by studio veterans to equip you with the newest methods and software in 3D animation. Whether you're just starting or already a pro, our program will sharpen your skills fast.</p>`.

**Section 02** `<section class="s2" id="access" data-theme="dark">`, background `#3a1f8c url(S2_BG) center/cover no-repeat`, colour #fff, z-index 3. A `::before` covers it with linear-gradient(90deg, rgba(25,10,70,.45) 0%, rgba(25,10,70,0) 55%).
- `.text` (absolute, left 6vw, top 22vh, width min(500px, 46vw)) holds `<div class="num reveal">02</div>` (colour var(--num-dark), position relative), `<h2 class="title reveal d1">Claim Early<br>Invite</h2>` (margin-top 22px) and `<p class="copy reveal d2">Get early entry to our all-new 3D animation lessons! Add your name to the waitlist and you'll be first to enroll with VIP pricing.</p>` (colour rgba(240,234,255,.82)).
- `<img class="flower flower--iris" data-speed="-0.3" data-rot="10" src="IRIS PETAL" alt="">`: width clamp(380px, 46vw, 820px), right −8vw, bottom −20vw, transform-origin 30% 30%, filter drop-shadow(0 40px 60px rgba(20,0,60,.45)), z-index 2.

**Section 03** `<section class="s3" data-theme="light">`, background linear-gradient(180deg, #ece9fc 0%, #e7e3fb 100%), z-index 1.
- `<img class="flower flower--passion" data-speed="-0.2" data-rot="-10" src="PASSION FLOWER" alt="">`: width clamp(360px, 42vw, 760px), left −10vw, top 6vh, transform-origin 40% 50%.
- `.text` (absolute, left 54vw, top 26vh, width min(500px, 40vw)) holds `<div class="num reveal">03</div>`, `<h2 class="title reveal d1">Study and<br>Build with Us!</h2>` (margin-top 24px) and `<p class="copy reveal d2">Become part of a lively hive of artists. Ship real work, get notes from expert mentors and see your concepts come alive in vivid 3D depth.</p>`.

**Footer** `<section class="foot" id="contact" data-theme="light">`, background #e7e3fb, height 100vh, z-index 1.
- `.cta` (absolute, left 50%, top 18vh, translateX(−50%), centred): `<h2 class="title reveal">Prepared to fly high?</h2>` at clamp(30px, 3.6vw, 60px), then `<a class="join reveal d1" href="#access">` chevron + "Buzz in!".
- `.brand reveal` (absolute, left var(--pad), bottom 80px): `<strong>Melli_Motion</strong>` (block, clamp(30px, 3vw, 46px), weight 700, letter-spacing −.02em) and `<span>A 3D motion academy</span>` (14px, var(--muted)).
- `.cols reveal d1` (absolute, right calc(var(--pad) + 120px), bottom 80px, flex, gap 64px, 14.5px, weight 500): column one YouTube, LinkedIn, Instagram; column two Facebook, Dribbble. Each is a block `<a href="#">` with line-height 1.9 that turns var(--violet) on hover.

## 9. DOM scroll effects (JavaScript)

- IntersectionObserver (threshold .3) on every `main > section`: add class `in` when it intersects, never removed. This triggers the `.reveal` fade-ups.
- On scroll (passive), on resize, and once at start, for every `[data-speed]` element: `sec` = closest section; `p = -sec.getBoundingClientRect().top / innerHeight`; `el.style.transform = translate3d(0, p*speed*innerHeight px, 0) rotate(p*rot deg)` where rot = data-rot or 0.
- Nav theme: find the section whose rect spans y = innerHeight × .06 and toggle `body.on-dark` when its data-theme is "dark".

## 10. Load

- setTimeout 2500 ms: add `done` to #loader and `loaded` to body (fallback so the page shows while the 19 MB GLB streams).
- On GLB load success or error: the same; on success also add `ready` to the canvas.

## 11. The bee (three.js)

Import map:
```json
{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
               "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/" } }
```
A `<script type="module">` imports THREE, GLTFLoader (three/addons/loaders/GLTFLoader.js) and RoomEnvironment (three/addons/environments/RoomEnvironment.js).

**Scene.**
- WebGLRenderer({ canvas: #bee, antialias: true, alpha: true }); pixelRatio min(devicePixelRatio, 2); outputColorSpace SRGB; toneMapping ACESFilmic; exposure 1.15.
- scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture.
- PerspectiveCamera(fov 30, near .1, far 100) at (0, 0, 10). On resize: renderer.setSize(innerWidth, innerHeight, false), update aspect and the projection matrix.
- Lights: HemisphereLight(0xf2eeff, 0x7a62c9, 1.3); DirectionalLight(0xfff1d6, 2.6) at (3, 5, 6); DirectionalLight(0xc8b8ff, 2.2) at (−5, 2, −4).
- Hierarchy: scene > flight (Group: world position, scale, yaw) > beeRoot (Group: roll and pitch) > holder (the model) + the wing groups. In the beeRoot frame +X is the head, +Y is up, +Z is the bee's right side.

**Model load and normalisation.**
- Load BEE_GLB. For each mesh: frustumCulled = false, material.envMapIntensity = .7.
- holder = new Group; holder.add(model); model.rotation.set(0, Math.PI/2, 0) (turns the head from +Z to +X).
- Box3 of holder, then scale the model by 1 / max(size.x, size.y, size.z); recompute the box; model.position.sub(box centre); recompute the box.
- Wing hinge anchor: x = box.min.x + (box.max.x − box.min.x) × 0.66, y = box.max.y × 0.86, z = (box.max.z − box.min.z) × 0.05. Build the right side at that anchor, then the left side at the same anchor in a group with scale.z = −1 (mirror).

**Procedural wings (the GLB has no wings).**
- Texture: load WING_TEX into an Image (crossOrigin "anonymous") and draw it into a 1024 × 576 canvas. For every pixel: l = (r × .3 + g × .59 + b × .11) / 255; alpha = clamp((l − .035) × 4.2, 0, 1) × 255; then brighten r = min(255, r × 1.5 + 30), g = min(255, g × 1.5 + 30), b = min(255, b × 1.5 + 40). putImageData and use the canvas as a THREE.CanvasTexture (SRGB), setting needsUpdate after processing.
- Material: MeshBasicMaterial({ map, transparent: true, opacity, side: DoubleSide, depthWrite: false, color: 0xffffff, blending: NormalBlending }).
- Geometry(span): PlaneGeometry(span, span × 9/16); translate(span/2 − span × .03, 0, 0) (hinge at the root); rotateX(−PI/2) (flat); rotateY(−PI/2) (span points along +Z).
- Per side, two wings: forewing { span .72, sweep −.42, phase 0, lift .02 }, hindwing { span .52, sweep −.95, phase −.5, lift −.01 }. For each, a sweep Group (rotation.y = sweep, position.y = lift) containing three flap Groups with one mesh each: [phase offset 0, opacity .95], [+.55, .28], [−.55, .28]. The two faint copies fake motion blur. Store each flap group with phase = wing phase + offset.

**Scroll-driven flight path.** One keyframe per section; x and y in viewport units −1…1, s = size multiplier, yaw in degrees (0 faces right, 180 faces left, 90 faces the camera).

| Section | Desktop | Mobile (innerWidth < 760) |
|---|---|---|
| Hero | x −.03, y −.12, s 1.00, yaw 150, pitch 6, roll −4 | x .05, y −.02, s .75, yaw 150, pitch 6, roll −4 |
| 01 | x −.30, y −.04, s 1.00, yaw 125, pitch 10, roll 6 | x .10, y .12, s .8, yaw 125, pitch 10, roll 6 |
| 02 | x .22, y −.30, s 1.00, yaw 40, pitch −6, roll −8 | x .15, y −.20, s .75, yaw 40, pitch −6, roll −8 |
| 03 | x −.22, y .02, s .96, yaw 160, pitch 8, roll 4 | x .25, y .20, s .72, yaw 160, pitch 8, roll 4 |
| Footer | x .02, y −.08, s .92, yaw 105, pitch 4, roll 0 | x 0, y .1, s .7, yaw 105, pitch 4, roll 0 |

- ease(t) = t < .5 ? 4t³ : 1 − (−2t + 2)³ / 2. lerpAngle(a, b, t): d = ((b − a + 540) % 360) − 180; return a + d × t.
- targetAt(): p = scrollY / innerHeight (0 if not finite), clamped to [0, K.length − 1]; i = min(K.length − 2, floor(p)); f = p − i; t = ease(clamp((f − .12) / .76, 0, 1)) so the bee holds still at each section and flies in between; dive = sin(tπ) × −.22. It returns x = lerp, y = lerp + dive, s = lerp × (1 + sin(tπ) × .12), yaw = lerpAngle, pitch and roll = lerp, moving = sin(tπ). The keyframe set is chosen by innerWidth on every call.

**Animation loop (requestAnimationFrame).**
- dt = min(clock.getDelta(), .05); t = elapsed time.
- Smooth follow: k = 1 − exp(−dt × 3.2) for x, y, s, pitch and roll; yaw uses lerpAngle with 1 − exp(−dt × 2.6). The bee lags behind the scroll and flies to its spot.
- Velocity: vx, vy = change in cur.x / cur.y divided by dt (0 when dt is 0).
- Mouse: track the pointer (pointermove) in NDC (−1…1, y up), smoothed with 1 − exp(−dt × 2).
- halfH = tan(fov/2) × camera.z; halfW = halfH × aspect; hover = sin(t × 2.1) × .045 + sin(t × 3.7) × .015.
- flight.position = (cur.x × halfW + sin(t × 1.3) × .04 + mouse.sx × .12, cur.y × halfH + hover × halfH × .5 + mouse.sy × .08, sin(t × .9) × .15).
- flight.scale = halfH × 2 × .30 × cur.s (the bee is about 30% of the viewport height).
- flight.rotation.set(0, −(cur.yaw + mouse.sx × 12) in radians, 0).
- pitch = cur.pitch − clamp(vy × 22, −28, 28) + sin(t × 2.1 + 1) × 3 + mouse.sy × 6; roll = cur.roll + clamp(vx × 18, −30, 30) + sin(t × 1.7) × 4; beeRoot.rotation.set(roll rad, 0, pitch rad, "YZX").
- Wing beat: freq = 2π × (17 + moving × 5); for each flap group a = sin(t × freq + phase); rotation.x = −.25 + a × .95; rotation.y = a × .18.
- Render only once the GLB has loaded.

## 12. Language (EN / 中文)

- The switch is the `.lang` group in the nav (section 5). Default language is English. The choice is saved in `localStorage.lang` ("en" or "zh"; wrap reads and writes in try/catch) and restored on load. Switching sets `<html lang>` to "en" or "zh-CN", updates `aria-pressed` on both buttons, and swaps `document.title`.
- Every translatable element carries `data-t`; on start, store its English innerHTML and use that string as the dictionary key (keys keep their `<br>` and `<b>` tags). In Chinese, set innerHTML to `ZH[key] ?? key`; back in English, restore the stored HTML. Elements with `data-ta="…"` get their aria-label swapped the same way (the logo "Home" and the switch group "Language").
- The hero line spans, nav links, CTA, every `.join` label span, the side paragraph, all titles and copy, the brand subline and the badge span are translatable. "Melli", "Melli_Motion", the numbers and the social platform names stay in English.
- Chinese type: Noto Sans SC through the font stack. Under `html[lang="zh-CN"]`: the hero h1 is clamp(34px, 6vw, 104px), letter-spacing 0, line-height 1.2; `.title` letter-spacing 0, line-height 1.25; the footer title does not wrap (`white-space: nowrap`); `.hero__side p` line-height 1.5; `.copy` line-height 1.75.

The Chinese dictionary must be exactly this:

```json
{
  "Melli — Master 3D Artistry": "Melli · 掌握 3D 动画艺术",
  "Home": "首页",
  "Language": "语言",
  "Inside the class": "课程内容",
  "Ping us": "联系我们",
  "Buzz in!": "嗡嗡加入！",
  "Imagine your next site": "想象你的下一个网站",
  "built just like this": "就这样做出来",
  "Master 3D animation in just three days with our newest program": "跟着我们最新的课程，三天学会 3D 动画",
  "Explore this<br>Universe of<br>3D Motion": "探索这片<br>3D 动态<br>宇宙",
  "Every lesson is crafted by studio veterans to equip you with the newest methods and software in 3D animation. Whether you're just starting or already a pro, our program will sharpen your skills fast.": "每一节课都由工作室资深从业者打磨，带你掌握 3D 动画最新的方法和软件。无论你刚入门还是已经是专业人士，这套课程都能让你的技能快速精进。",
  "Claim Early<br>Invite": "领取<br>抢先邀请",
  "Get early entry to our all-new 3D animation lessons! Add your name to the waitlist and you'll be first to enroll with VIP pricing.": "抢先体验全新的 3D 动画课程！加入候补名单，你会第一个报名，并享受 VIP 价格。",
  "Study and<br>Build with Us!": "和我们一起<br>学习与创作！",
  "Become part of a lively hive of artists. Ship real work, get notes from expert mentors and see your concepts come alive in vivid 3D depth.": "加入一个热闹的艺术家蜂巢。做真实的作品，听资深导师点评，看你的构想在鲜活的 3D 纵深里动起来。",
  "Prepared to fly high?": "准备好高飞了吗？",
  "A 3D motion academy": "一所 3D 动态学院",
  "Made by <b>Melli</b>": "<b>Melli</b> 出品"
}
```

## 13. Responsive (max-width 760px)

```css
.nav__links { display: none; }
.hero h1 { top: 14vh; }
.hero__side { top: auto; bottom: 14vh; right: 18px; width: 62vw; }
.hero .flower--cosmos { width: 110vw; left: -38vw; bottom: -55vw; }
.s1 .num { top: 16vh; left: auto; right: 6vw; }
.s1 .text, .s3 .text { left: 18px; right: 18px; width: auto; top: auto; bottom: 10vh; }
.s2 .text { left: 18px; right: 18px; width: auto; top: 14vh; }
.s3 .flower--passion { width: 90vw; }
.foot .cols { right: 18px; bottom: 236px; gap: 30px; }
.foot .brand { bottom: 150px; }
```
The social columns sit at bottom 236px so they stack above "Melli_Motion" instead of colliding with it at 390px wide. The logo, CTA and language switch stay on the top row. The bee switches to the mobile keyframes.

## 14. Reduced motion

Under `prefers-reduced-motion: reduce`: the hero lines show at translateY(0) with no animation, `.hero__side` is opacity 1 with no animation, `.reveal` has no transition and is visible, the loader star does not spin. In the loop, the idle terms (hover bob, the sin(t × 1.3) drift, the sin(t × .9) depth sway and the sin terms in pitch and roll) are multiplied by 0. Scroll flight, cursor lean and the wing beat stay.

## 15. Design Constraints

- One accent family only: lilac, violet and ink. No other hues besides the photographs and the bee.
- Do not add a menu, a hamburger, a form or extra sections. The page is exactly five 100vh screens.
- No borders, cards or shadows on the text blocks. Text sits directly on the backgrounds.
- The bee is never clipped by a section: it lives on one fixed full-screen canvas above everything with pointer-events none.
- Do not ease the scroll itself (no smooth-scroll library, `scroll-behavior: auto`). Only the bee lags behind the scroll.
- Do not draw wings into the model or swap the wing photo for a flat shape. Wings are the processed photo on planes with two faint blur copies.

## 16. Acceptance check

- The loader spins, then fades by 2.5 s at the latest; the headline rises line by line and the side text fades up .7 s later.
- The bee appears at about 30% of the viewport height near the centre of the hero, facing left and slightly toward the camera, wings beating fast with a blur.
- Scrolling one screen makes the bee dip down mid-flight and glide up to the left of "Explore this Universe of 3D Motion"; it holds still while the scroll position is within the first and last 12% of each screen.
- At section 02 the nav, switch and badge turn white and the bee turns to face right above the iris petal.
- Flowers drift at different speeds and rotate a few degrees while scrolling; section text fades up once.
- Moving the cursor shifts and turns the bee slightly toward it.
- 中文 switches all copy, the title and aria-labels, persists across reloads, and EN restores the original text.
- At 390px wide: no horizontal scroll, nav links hidden, footer columns above the brand, the bee follows the mobile path.
