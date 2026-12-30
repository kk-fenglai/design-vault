Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons and `lenis` for smooth scrolling. I want to build a black SaaS landing page with a draggable wall of grainy gradient swatches, a CSS-drawn editor mock-up, a node graph, a look grid, tiered pricing and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Poppins:wght@600&family=Inter:wght@400;500;600&family=Geist+Mono:wght@400&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500;600;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Poppins", "Noto Sans SC", ui-sans-serif, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Instrument Serif", "Noto Sans SC", serif;
  --color-ink: #000000;
  --color-panel: #111418;
  --color-raised: #22272d;
  --color-ice: #d3e7ff;
  --color-frost: #e6fcff;
  --color-muted: rgba(235, 255, 255, 0.6);
  --color-line: rgba(235, 255, 255, 0.11);
}
html { background: #000000; color: #e6fcff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #000000; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```
Headings (`h1`, every `h2`, prices) use `font-display` (Poppins 600) and carry the class `display`; body copy uses `font-sans` (Inter); swatch captions and the code card use `font-mono` (Geist Mono); the wordmark "Veilcast" uses `font-serif` (Instrument Serif 400). Chinese falls back to Noto Sans SC in every stack.

2. The "grain + looks" CSS (paste exactly into `index.css`):
Every swatch is drawn with CSS gradients and an SVG fractal-noise grain; three looks use a blurred photo layer.
```css
.grain { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: overlay; opacity: .45;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.photo { position: absolute; inset: -12%; background-size: cover; background-position: center; filter: blur(9px) saturate(.85); }
.lk-1 { background: radial-gradient(circle at 1px 1px, rgba(255,255,255,.55) 1px, transparent 1.6px) 0 0/4px 4px, radial-gradient(120% 90% at 30% 20%, #f3e6f5, #c9b8d8 45%, #8f8aa8 100%); }
.lk-2 { background: #2f4a33; }
.lk-2 .photo { background-image: url("https://picsum.photos/id/177/600/600"); filter: blur(10px) saturate(.6) hue-rotate(40deg) brightness(.8); }
.lk-3 { background: repeating-linear-gradient(90deg, rgba(0,0,0,.35) 0, transparent 8px, rgba(255,255,255,.2) 20px, rgba(0,0,0,.35) 22px), linear-gradient(90deg, #ff5a1f, #e8162c 20%, #1b1446 35%, #ff3b1f 50%, #2a1a5e 62%, #ff6a2b 78%, #d71d3a); }
.lk-4 { background: #3c4630; }
.lk-4 .photo { background-image: repeating-linear-gradient(0deg, rgba(0,0,0,.35) 0 1px, transparent 1px 3px), url("https://picsum.photos/id/11/600/600"); filter: blur(5px) saturate(.7) brightness(.85); }
.lk-5 { background: radial-gradient(60% 50% at 30% 30%, #6fb6ff, transparent 70%), radial-gradient(50% 60% at 75% 70%, #1d2bff, transparent 70%), radial-gradient(30% 30% at 60% 85%, #ff2a3d, transparent 70%), #0a1a8f; }
.lk-6 { background: linear-gradient(115deg, #050508 25%, rgba(5,5,8,0) 85%), radial-gradient(circle, #8a7dff 1.1px, transparent 1.6px) 0 0/5px 5px, #1c1850; }
.lk-7 { background: radial-gradient(70% 60% at 60% 40%, #ff9a9e, transparent 70%), radial-gradient(60% 50% at 30% 75%, #b8463c, transparent 70%), linear-gradient(180deg, #f7e9ea, #c97b74); }
.lk-8 { background: repeating-linear-gradient(90deg, rgba(0,0,0,.45) 0, transparent 6px, rgba(255,255,255,.15) 14px, rgba(0,0,0,.45) 16px), linear-gradient(90deg, #14082e, #6b2bff 30%, #1a0b3d 50%, #8d4dff 70%, #120626); }
.lk-9 { background: linear-gradient(180deg, rgba(0,0,0,.3) 0 20%, rgba(0,0,0,.15) 20% 40%, transparent 40% 60%, rgba(255,255,255,.2) 60% 80%, rgba(255,255,255,.4) 80%), linear-gradient(90deg, #ff2d6f 0 25%, #ff5c8a 25% 50%, #ffc1d4 50% 75%, #fff4f7 75%); }
.lk-10 { background: #2b1d4a; }
.lk-10 .photo { background-image: url("https://picsum.photos/id/152/600/600"); filter: blur(8px) saturate(1.3); }
.lk-11 { background: radial-gradient(60% 55% at 50% 60%, #ff7a2f, #9a2a12 45%, #1a0805 80%); }
.lk-12 { background: conic-gradient(from 200deg at 50% 60%, #0b3d3a, #22c1a5, #a7ffef, #1b6d8a, #0b3d3a); }
.lk-13 { background: #1d2a1c; }
.lk-13 .photo { filter: blur(3px) saturate(.8) brightness(.8); }
```

3. The "wall, editor, graph, embed" CSS (paste exactly):
```css
.wall { cursor: grab; touch-action: none; }
.wall.dragging { cursor: grabbing; }
.swatch { position: relative; overflow: hidden; border-radius: 14px; box-shadow: 0 12px 40px rgba(0,0,0,.45); transition: transform .5s cubic-bezier(0,0,.2,1); }
.tile:hover .swatch { transform: scale(1.03); }
.hero-fade { background: linear-gradient(to top, #000000 2%, rgba(0,0,0,.6) 60%, rgba(0,0,0,0) 100%); }
.nav-fade { background: linear-gradient(#000000 0%, rgba(0,0,0,.85) 45%, rgba(0,0,0,0) 100%); }
.canvas-live { position: relative; overflow: hidden; border-radius: 8px;
  background: radial-gradient(circle, rgba(0,0,0,.55) 1.2px, transparent 1.8px) 0 0/6px 6px, linear-gradient(200deg, #9fd3b4, #4f7f5d 40%, #263b2b 75%, #121a14); }
.canvas-live::before { content: ""; position: absolute; inset: -20%; background: radial-gradient(40% 35% at 35% 30%, rgba(190,255,215,.55), transparent 70%), radial-gradient(35% 40% at 70% 70%, rgba(20,40,25,.8), transparent 70%); animation: drift 14s ease-in-out infinite alternate; }
.canvas-live::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(0,0,0,.18) 0 1px, transparent 1px 4px); mix-blend-mode: multiply; }
@keyframes drift { from { transform: translate(-6%, -4%) rotate(0deg); } to { transform: translate(6%, 5%) rotate(8deg); } }
.dots { background-image: radial-gradient(circle, rgba(235,255,255,.14) 1px, transparent 1.4px); background-size: 24px 24px; }
.edge { stroke-dasharray: 8 6; animation: edge-dash .7s linear infinite; }
@keyframes edge-dash { to { stroke-dashoffset: -14; } }
.fluted { background: repeating-linear-gradient(90deg, rgba(0,0,0,.4) 0, transparent 5px, rgba(255,255,255,.25) 12px, rgba(0,0,0,.4) 14px), linear-gradient(90deg, #f5f5f5, #a3a3a3 40%, #525252 70%, #0a0a0a); }
.live-bg { position: relative; overflow: hidden; background: linear-gradient(135deg, #0a0a0a, #262626 12%, #a3a3a3 45%, #c7c7c7 70%, #f5f5f5); }
.orb { position: absolute; border-radius: 9999px; background: radial-gradient(circle, rgba(0,0,0,.95), rgba(0,0,0,.55) 45%, transparent 70%); filter: blur(14px); animation: float 12s ease-in-out infinite alternate; }
@keyframes float { from { transform: translate(0, 0); } to { transform: translate(40px, -30px); } }
.lang-switch { display: inline-flex; height: 26px; align-items: center; gap: 2px; padding: 2px; border-radius: 8px; border: 1px solid rgba(235,255,255,.11); background: rgba(255,255,255,.05); }
.lang-switch button { white-space: nowrap; height: 20px; padding: 0 7px; border-radius: 6px; font-size: 12px; font-weight: 500; line-height: 20px; color: rgba(235,255,255,.6); transition: background-color .15s, color .15s; }
.lang-switch button[aria-pressed="true"] { background: #d3e7ff; color: #14171c; }
```

4. Main App Structure (`App.tsx`):
- On mount create `new Lenis()` with default options and drive it with `requestAnimationFrame` (`lenis.raf(t)`); destroy it on unmount.
- Render in this order, directly as siblings: `<header>` (fixed nav), `<main className="relative z-10 bg-ink">` holding sections 6–14, then `<footer>`. The footer sits behind `<main>` with `sticky bottom-0 z-0 max-lg:relative`, so on desktop the black `<main>` scrolls away and reveals it.
- Containers are `mx-auto max-w-6xl px-6` (1152px). There are no section dividers.
- Shared button classes (use exactly these strings everywhere they are named):
  - `primary`: `inline-flex h-8 items-center gap-1.5 rounded-lg bg-ice px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-ice/80`
  - `secondary`: `inline-flex h-8 items-center rounded-lg border border-line bg-white/5 px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10`
  - `raised`: `inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-raised px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10`
  - Arrow icons inside buttons are lucide `ArrowRight` / `ArrowUpRight` at `size={14}`.
- Section heads share one pattern: eyebrow `mb-3 text-[12px] font-medium uppercase tracking-wide text-muted`, an `h2` with `display font-display font-semibold tracking-[-0.02em] text-white/90`, and a lead paragraph `mt-3 text-[18px] leading-[28px] text-muted`; the head row is `flex items-end justify-between gap-8 max-md:flex-col max-md:items-start` with the button on the right.
- Scroll reveal (used wherever "Reveal" is written): `initial={{ opacity: 0, y: 24, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "0px 0px -80px 0px" }} transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}`.

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 h-16`, transparent; behind the bar an absolutely positioned `nav-fade pointer-events-none absolute inset-x-0 top-0 h-28`.
- Inner: `relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6 max-md:px-4`.
- Left group `flex items-center gap-7 max-md:gap-2`:
  - Below `md` only: a menu button `aria-label="Open menu"` (`-ml-1 flex size-8 items-center justify-center text-frost md:hidden`, lucide `Menu size={20}`) that toggles a panel under the bar: `mx-4 rounded-[14px] border border-line bg-panel p-2 md:hidden` with links Looks, Lab, Pricing, Sign in (`block rounded-lg px-3 py-2.5 text-[15px] text-frost`).
  - Logo link `flex items-center gap-2 text-white`: this exact SVG at 22×22 — `<svg viewBox="0 0 32 32" fill="none"><rect x="3" y="3" width="26" height="26" rx="8" stroke="#e6fcff" stroke-width="2"/><path d="M9 12c4-3 10-3 14 0M9 17c4-3 10-3 14 0M9 22c4-3 10-3 14 0" stroke="#e6fcff" stroke-width="2" stroke-linecap="round"/></svg>` followed by "Veilcast" (`font-serif text-[28px] leading-none max-md:text-[24px]`).
  - Links (`hidden items-center gap-6 text-[15px] text-muted md:flex`, each `transition-colors duration-150 hover:text-frost`): "Looks", "Lab" followed by a "BETA" pill (`rounded-full border border-line px-2 py-px text-[10px] font-medium tracking-wider text-muted`, link is `flex items-center gap-2`), "Pricing".
- Right group `flex items-center gap-2 max-md:gap-1.5`: the language switch (section 16), "Open workbench" (`inline-flex h-6 items-center whitespace-nowrap rounded-lg bg-ice px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-ice/80`), "Sign in" (`hidden h-6 items-center rounded-lg border border-line bg-white/5 px-2.5 text-[12px] font-medium text-frost transition-colors duration-150 hover:bg-[#e5e5e5]/10 sm:inline-flex`).
- Animation: none (no enter animation, no scroll change). Hover: link colour and button background as in the classes.

6. The Hero (`<section>`):
- Container: `relative h-screen min-h-[640px] overflow-hidden` (one full viewport tall).
- Background: the swatch wall — `div.wall absolute inset-0` containing an inner `absolute left-0 top-0` layer of `width: 2320px; height: 2240px`, starting at `translate(-470px, -330px)`.
- The wall holds 48 tiles (8 columns × 6 rows). For row `r` (0–5) and column `c` (0–7):
  - look = `LOOKS[(c * 5 + r * 3) % 12]` from this exact array of `[lookClass, name, technique]`: `[1,"Opal Lattice, Pearl","Halftone"], [2,"Moss Ghost, Fern","Photo & Grain"], [3,"Ember Organ, Rust","Ribbed Glass"], [4,"Valley Scan, Moss","Photo & Scanlines"], [5,"Ink Cloud, Cobalt","Split & Grain"], [6,"Dot Dusk, Violet","Halftone"], [7,"Petal Haze, Coral","Bloom"], [8,"Night Comb, Violet","Ribbed Glass"], [9,"Block Bloom, Rose","Pixels & Grain"], [10,"Petal Static, Plum","Photo & Grain"], [11,"Kiln Glow, Amber","Orb"], [12,"Tide Spin, Teal","Conic"]`
  - width = `[180,235,235,200,235,180,215,235][(c + r) % 8]`, height = `round(width / [1.33,1,0.8,1.33,1][(c * 2 + r) % 5])`
  - left = `c * 290 + (r % 2) * 24`, top = `r * 370 + [0,60,-20,90,30,120,10,70][c] + 40`
  - markup: `<figure class="tile absolute">` → `<div class="swatch lk-{n}" style="height">` (looks 2, 4 and 10 get an `<i class="photo">` first) + `<span class="grain">`; then `<figcaption class="mt-3 font-mono text-[11px] leading-4 text-frost">{name}</figcaption>` and `<p class="font-mono text-[10px] leading-4 text-muted">{technique}</p>`.
- Interaction: drag to pan 1:1 with pointer events (pointer capture, `.dragging` class while held). The layer is scaled by `k = max(1, wallWidth / 1900, wallHeight / 1500)` (`transform-origin: 0 0`, so wide screens never see its edge) and clamped: x between `wallWidth − 2320·k` and 0, y between `wallHeight − 2240·k` and 0; re-apply on resize. While the page scrolls the layer also moves down by `scrollY × 0.35` (it scrolls away slower than the page). Final transform: `translate(x, y + scrollY·0.35) scale(k)`. Hover on a tile: swatch `scale(1.03)` over .5s.
- Overlays: `hero-fade pointer-events-none absolute inset-x-0 bottom-0 h-[45%]`, then the copy layer `pointer-events-none absolute inset-x-0 bottom-0` → `mx-auto flex max-w-6xl items-end gap-8 px-6 pb-16 max-md:flex-col max-md:items-start max-md:gap-6 max-md:pb-10` with two `basis-1/2` halves (`pointer-events-auto`, `max-md:basis-auto`):
  - Left: badge "New: fork any look from a link" (`mb-4 inline-flex h-[26px] items-center gap-2 rounded-full border border-line bg-black/45 px-3 text-[12px] font-medium text-frost/90 backdrop-blur-sm`, lucide `Sparkles size={14}`), then h1 "Textures nobody else ships, in one drag" (`display font-display text-[48px] font-semibold leading-[1.05] tracking-[-0.02em] text-white max-md:text-[30px]`).
  - Right (`flex justify-end max-md:justify-start`) → `max-w-[290px] max-md:max-w-none`: paragraph "Mix light, glass and grain into backdrops and seamless loops for your product." (`text-[15px] leading-[20px] text-muted`), then `mt-7 flex gap-3` with "Open workbench" (`primary` + ArrowRight) and "Browse looks" (`secondary`).
- Animation: enter — badge, h1 and right block rise from `opacity 0, y 24, blur 8px` to visible over 0.8s `ease [0,0,0.2,1]`, delays 0 / 0.08 / 0.16s. No scroll reveal.

7. The Workbench mock-up (`<div>`):
- Container: `mx-auto max-w-6xl px-6 pt-20 max-md:pt-12`.
- Frame (Reveal): `overflow-hidden rounded-[18px] border border-line bg-panel` → body `flex h-[600px] max-md:h-[360px]`. Panels are separated only by `border-line` hairlines and have no radius or fill of their own:
  - Icon rail `flex w-12 flex-col items-center gap-5 border-r border-line pt-5 text-muted max-md:hidden`: lucide `Layers`, `MousePointer2`, `Bookmark`, `FolderOpen` (size 16), and at the bottom (`mt-auto mb-5 flex flex-col items-center gap-5`) `BookOpen`, `Mail`.
  - Preset panel `w-[200px] overflow-hidden border-r border-line p-4 max-lg:hidden`: four groups, each a label (`text-[12px] font-semibold text-frost`, `mt-6` from the second) and a `mt-3 grid grid-cols-4 gap-2` of `aspect-square rounded-lg` swatches: "Glass" lk-6, lk-1 (`ring-1 ring-white`), lk-12, lk-11; "Prism" lk-8, lk-5, lk-3, lk-9; "Orbs" lk-7, lk-11, lk-5, lk-1, lk-12, lk-7, lk-6, lk-9; "Ripples" lk-3, lk-11, lk-8, lk-12.
  - Center column `flex min-w-0 flex-1 flex-col`: a toolbar `flex h-10 shrink-0 items-center whitespace-nowrap border-b border-line px-4 text-[11px] text-muted opacity-40` with three `flex-1` groups (gap-4): "Snapshot", "Reset", "Shuffle" (left) · "Fit", "100%", "Loop" (centered, `max-md:hidden`: a phone has room for five words, and pinching already zooms) · "Share", "Export" (right); then `flex min-h-0 flex-1 items-center justify-center p-6 max-md:p-4` holding `canvas-live h-full w-full max-w-[420px]`; below `md` only a strip `h-20 shrink-0 grid grid-cols-6 gap-2 px-4 pb-4` of six `rounded-lg` swatches lk-6, lk-1, lk-12, lk-8, lk-5, lk-7.
  - Inspector `w-[210px] border-l border-line p-4 text-[11px] text-muted max-md:hidden`: header "Gradient" + `ChevronUp size={14}`; a `mt-4 h-6 rounded-md` bar `linear-gradient(90deg,#0a0a0a,#262626 25%,#525252 50%,#a3a3a3 75%,#f5f5f5)`; five `size-4 rounded` stops in those colours (the first `border-2 border-[#ff7a2f]`); rows `flex justify-between` (`mt-5 space-y-4`, value `text-frost`): Opacity 70%, Shape Radial, Angle 210, Warp 0.25, Drift 0.10, Scale 1.20, Contrast 1.05; then "Optics" (`mt-6 border-t border-line pt-4`) and "Light" headers with `ChevronDown size={14}`.
- Below the frame: link "Try the workbench" + ArrowRight (`mx-auto mt-8 flex w-max items-center gap-1.5 text-[13px] text-muted transition-colors duration-150 hover:text-frost`).
- Animation: frame Reveal; canvas drifts by the `drift` keyframes; no hover.

8. The Lab (node graph) — one wrapper `<div>` holding the head and the graph:
- Head (`id="graph"`, `mx-auto mt-[150px] max-w-6xl px-6`, Reveal): eyebrow "Lab"; h2 "Patch it together as nodes" (`text-[36px] leading-[40px] max-md:text-[28px]`); lead "Wire a gradient and a few effects into one output and see it render as you drag." (`max-w-[520px]`); button "Open the Lab" (`raised` + ArrowUpRight).
- Graph: `dots relative mt-10 h-[1000px] overflow-hidden max-lg:h-[800px] max-md:h-[340px]` → `relative mx-auto h-full max-w-6xl max-xl:left-1/2 max-xl:ml-[-552px] max-xl:w-[1152px] max-xl:origin-[552px_0] max-lg:h-[1000px] max-lg:scale-[0.8] max-md:scale-[0.33]`, everything absolutely positioned in px. The nodes span x 122 to 982 (centre 552), so below `xl` that centre is pinned to the middle of the window, and the graph scales to 0.8 below `lg` and 0.33 below `md`:
  - SVG `absolute inset-0 h-full w-full`, `viewBox="0 0 1152 1000" preserveAspectRatio="none"`, three `edge` paths (`stroke="rgba(235,255,255,.6)" stroke-width="2"`): `M358 250 C 470 250, 520 420, 655 440`, `M418 474 C 520 474, 560 440, 655 440`, `M478 694 C 600 694, 590 470, 655 440`.
  - Ports `size-4 rounded-full border-2 border-frost bg-ink` at (350,242), (410,466), (470,686), (647,432).
  - Node cards `w-[208px] rounded-[14px] border border-line bg-panel`, header `flex items-center justify-between border-b border-line px-3 py-2.5` (title `text-[12px] font-medium text-frost`, tag `text-[10px] uppercase tracking-wide text-muted`), body `p-3` with labels `text-[10px] text-muted` and slider tracks `relative mt-2 h-1 rounded-full bg-white/10` + fill `h-1 rounded-full bg-white/50`:
    - (122,186) "Gradient" / "Source": the gradient bar from section 7 (`h-9 rounded-md`), label "Angle", fill `w-3/5`.
    - (182,416) "Glass" / "Effect": "Refraction" `w-1/2`, "Softness" `w-2/5`.
    - (242,636) "Grain" / "Effect": "Amount" `w-1/3`.
    - (682,316) `w-[300px]` "Output" / "Preview": body `p-2` with `fluted relative h-[210px] overflow-hidden rounded-[10px]` + `grain`.
- Animation: head Reveal; the edges march with `edge-dash` (0.7s linear infinite); no hover.

9. The Looks grid (`id="looks"`, `mx-auto max-w-6xl px-6 pb-28`):
- Head (Reveal, `mb-10`): eyebrow "Fork"; h2 "Skip the empty canvas entirely" (`text-[30px] leading-[36px]`); lead "Pick any look, open it in the workbench and bend it your way."; button "Browse all looks" (`raised` + ArrowRight).
- Grid (Reveal): `grid grid-cols-4 gap-5 max-lg:grid-cols-2`.
- Card: `group relative overflow-hidden rounded-[18px] border border-line bg-panel p-2 transition-transform duration-300 hover:-translate-y-0.5`, background-image `linear-gradient(to top,#111418 0%,rgba(20,20,20,.45) 50%,rgba(0,0,0,0) 100%), linear-gradient({tint},#111418)`. Inside: a `relative aspect-[4/3] overflow-hidden rounded-[12px]` swatch with its look class + `grain`; photo looks add `<img class="photo h-[124%] w-[124%] max-w-none object-cover">` first. "PRO" badge `absolute left-2 top-2 rounded-full bg-black/70 px-1.5 py-px text-[10px] font-semibold text-frost`. Text block `px-2 pb-2 pt-3`: h3 `text-[14px] font-semibold tracking-[-0.025em] text-white`, description `mt-1 line-clamp-2 text-[12px] leading-4 text-muted`, tags `mt-3 flex flex-wrap gap-1` of `rounded-full border border-line px-1.5 py-px text-[10px] text-muted`.
- The 8 cards, exactly (look · tint · PRO · title · description · tags):
  1. lk-8 · #4a1460 · PRO + a "LAB" badge bottom-left (`absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-px text-[10px] font-medium text-frost backdrop-blur-[2px]`, lucide `Layers size={10}`) · "Violet Comb" · "Ultraviolet bars combed through ribbed glass, with a soft core of light." · Gradient, Ribbed, Glass
  2. lk-13 + photo `https://picsum.photos/id/306/600/450` (filter `blur(3px) saturate(.8) brightness(.8)`, alt "Pale water lily on dark water, blurred") · #1d2a1c · PRO · "Lily Shade" · "A pale bloom resting on dark water, pushed just past focus." · Grain
  3. lk-7 · #3a3f55 · — · "Ember Fog" · "Warm coral haze drifting over cool slate, blurred to a hush." · Grain
  4. lk-4 + photo `https://picsum.photos/id/11/600/450` (alt "Misty green valley, blurred") · #2e3d2a · PRO · "Moss Veil" · "A misty valley run through fine scanlines, green and quietly grainy." · Scanlines
  5. lk-5 · #14206b · PRO · "Cobalt Bloom" · "Deep blue ink spreading under frosted glass with a red fleck." · Glass, Grain, Split
  6. lk-3 · #5a1a12 · — · "Red Organ" · "Hot red pipes of light fluted into tall columns." · Glass, Grain
  7. lk-6 · #26205e · — · "Indigo Hush" · "A slow indigo fade printed as a fine dot screen." · Halftone
  8. lk-10 + photo `https://picsum.photos/id/152/600/450` (alt "Purple petals, blurred") · #3b1d5c · PRO · "Petal Static" · "Purple petals smeared behind glass, finished with film grain." · Glass, Grain
- Animation: head and grid Reveal; card hover lifts 2px (`-translate-y-0.5`, 300ms).

10. Ship (embed) — one wrapper `<div>` holding head and demo:
- Head (`mx-auto max-w-6xl px-6`, Reveal): eyebrow "Ship"; h2 "Export code, not a heavy video" (`text-[30px] leading-[36px]`); lead (`max-w-[560px]`) "Drop any look into React, Webflow or plain HTML as a live backdrop. It stays crisp at every size, fills any shape, loops without a video file and runs entirely on your side."; button "Try it in the workbench" (`raised` + ArrowRight).
- Demo (`mx-auto mt-11 max-w-6xl px-6`): Reveal box `live-bg h-[790px] rounded-[14px] border border-line max-md:h-[400px]` with four `orb` spans — `left-[18%] top-[6%] size-[220px]`, `left-[55%] top-[22%] size-[180px]` (delay −4s), `left-[47%] top-[40%] size-[170px]` (delay −8s), `left-[24%] top-[60%] size-[140px]` (delay −2s) — a `grain` layer, and a code card `absolute bottom-7 left-7 w-[446px] rounded-[14px] border border-white/15 bg-black/55 p-4 font-mono text-[12px] leading-[20px] text-frost backdrop-blur-[12px] max-md:inset-x-4 max-md:bottom-4 max-md:w-auto` with two lines: `import { VeilBackdrop } from "./VeilBackdrop"` and (`mt-4`) `<VeilBackdrop style={{ width: 480, height: 360 }} />`.
- Caption `mt-4 text-center text-[12px] text-muted`: "The backdrop behind this card is the exported component running live, about 40 kb instead of a big video file."
- Animation: Reveal; orbs float 12s alternate; no hover.

11. Pricing (`id="pricing"`, `px-6 py-28 text-center`) → Reveal `mx-auto max-w-3xl`:
- Head block: eyebrow "Pricing"; h2 "Free to make. Pro to ship at any size." (`mx-auto max-w-[400px] text-[36px] leading-[40px]`); paragraph "Upgrade to remove the watermark and export Small, HD, 2K and 4K with longer loops." (`mx-auto mt-4 max-w-[460px] text-[18px] leading-[28px] text-muted`).
- Body block `max-md:pb-[140px]`:
  - Billing toggle `mx-auto mt-10 flex w-max items-center gap-1 rounded-full border border-line bg-white/5 p-1` with two buttons `flex h-8 w-[168px] max-[389px]:w-[calc(50vw-31px)] items-center justify-center rounded-full text-[14px] font-medium transition-colors duration-150` — active `bg-frost text-[#14171c]`, inactive `text-muted`, and below 390px both shrink with the window so the pair stays inside the gutters: "Monthly" and "Yearly" + badge "2 months free" (`rounded-full bg-white/10 px-1.5 text-[10px] font-semibold`, button `gap-2 whitespace-nowrap`). Yearly swaps the Pro price to "$80" / "per year"; monthly shows "$8" / "per month".
  - `mt-8 grid grid-cols-2 gap-6 text-left max-md:grid-cols-1`, cards `flex flex-col rounded-[14px] bg-ink p-6` (Free `border border-line`, Pro `border border-[#e5e5e5]/60`). Name `text-[14px] font-semibold text-frost`; price row `mt-2 flex items-baseline gap-1.5` (`font-display text-[30px] font-semibold text-white` + `text-[14px] text-muted`); summary `mt-2 text-[14px] text-muted`; list `mt-6 space-y-3 text-[14px] text-frost/90`, each `flex gap-2.5` with lucide `Check size={14}` (`mt-0.5 shrink-0 text-muted`).
    - Free: "$0" "forever" · "The full workbench, yours to explore." · Every effect and every preset / PNG export at preview size, unmarked / Loop export with a small watermark / Share links and the public gallery / Keep up to 10 saved looks · button "Open workbench" (`mt-auto h-8 justify-center` with the `secondary` classes, `max-md:mt-8`).
    - Pro: "Veilcast Pro" + pill "Most picked" (`rounded-full border border-line px-2 py-0.5 text-[11px] text-muted`) · "$8" "per month" · "Everything open. Cancel whenever." · Everything in Free / Embed a look as live code for React, Webflow and HTML / Loops with no watermark / Small, HD, 2K and 4K stills and loops / Longer loops at 60 fps / Unlimited saved looks / Save node patches from the Lab / Pro looks in the gallery / Every Pro update that ships next · button "Get Veilcast Pro" (`mt-6 inline-flex h-8 items-center justify-center rounded-lg bg-[#e5e5e5] text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-[#e5e5e5]/80`).
  - Note `mt-8 inline-flex items-center gap-2 text-[12px] text-muted` with lucide `Lock size={13}`: "Secure checkout, taxes handled for you".
- Animation: Reveal; toggle colour transition 150ms; no card hover.

12. FAQ (`mx-auto max-w-6xl px-6`) → `grid grid-cols-[320px_1fr] gap-10 max-md:grid-cols-1`:
- Left (Reveal): eyebrow "FAQ"; h2 "Fair questions, straight answers." (`text-[36px] leading-[40px]`).
- Right (Reveal): `<dl className="divide-y divide-line">`, each item `py-5` (first `pb-5`, last `pt-5`) with `<dt className="text-[16px] font-medium text-frost">` and `<dd className="mt-2 text-[14px] leading-[23px] text-muted">`. Always open (not an accordion). Items, exactly:
  1. "What is free, and what needs Pro?" — "You can open the workbench and try everything without an account. Exporting asks for a free account; free exports top out at preview size, unmarked for PNG and lightly watermarked for loops. Pro lifts the watermark, adds Small, HD, 2K and 4K output and allows longer loops at higher frame rates."
  2. "Can I use my exports in client work?" — "Yes. Anything you export is yours for personal and paid projects. The only thing we ask is that you do not resell the files as stock."
  3. "Where do my photos end up?" — "Rendering runs on your own device, so nothing is uploaded while you work. Saving a look stores it, along with any photo you used and a small preview, privately in your account so you can pick it up later."
  4. "Can a teammate edit my look?" — "Save it, tap Share and switch on forking. The link opens a copy in their own workbench, photo included, while your version stays untouched. Turn the switch off and the link stops working right away."
  5. "Which loop formats can I export?" — "MP4, WebM and GIF, all seamless. Free loops carry a small watermark at preview size; Pro removes it and adds every larger size."
  6. "Is there anything to install?" — "No. Everything runs in the browser on your GPU. Open the workbench and start."
  7. "How is Pro billed?" — "Monthly, or yearly with two months free. Pro follows your account to every device, and if you cancel you keep it until the paid period ends."

13. Newsletter (`mx-auto mt-28 max-w-6xl px-6 py-28 max-md:py-16`):
- Reveal box `relative flex h-[830px] items-end justify-center overflow-hidden rounded-[14px] border border-line max-md:h-[300px] max-[389px]:h-auto max-[389px]:min-h-[300px] max-[389px]:pt-10`:
  - Photo `https://picsum.photos/id/28/1600/1200` (must be exactly this URL, `alt=""`): `absolute inset-0 h-full w-full scale-110 object-cover blur-[18px] brightness-[.55] saturate-[.8]`.
  - Overlay `absolute inset-0` with `linear-gradient(to top,rgba(0,0,0,.85) 0%,rgba(0,0,0,.65) 50%,rgba(0,0,0,.4) 100%)`, then a `grain` layer.
  - Copy `relative mb-[90px] max-w-[460px] px-6 text-center max-md:mb-10 max-[389px]:min-w-0`: h2 "Get the drop" (`text-[36px] leading-[40px] text-white`); paragraph "One short email when a new effect lands or a look is worth borrowing." (`mt-4 text-[18px] leading-[28px] text-muted`); form `mt-8 flex h-11 items-center gap-2 rounded-[12px] border border-line bg-black/80 p-1.5 pl-4` with an email input (placeholder "you@example.com", `min-w-0 flex-1 bg-transparent text-[14px] text-frost placeholder:text-muted focus:outline-none`) and "Subscribe" (`primary` + ArrowRight); note "A few emails a year. Leave with one click." (`mt-4 text-[12px] text-muted`).
- Animation: Reveal; no hover beyond the button.

14. Final CTA (`px-6 py-[116px] text-center max-md:py-20`, Reveal):
- h2 "Your next texture is one drag away." (`display mx-auto max-w-[560px] font-display text-[48px] font-semibold leading-[50px] tracking-[-0.02em] text-white max-md:text-[32px] max-md:leading-[36px]`).
- Paragraph "Open the workbench and make a backdrop nobody else ships." (`mt-5 text-[18px] leading-[28px] text-muted`).
- `mt-9 flex justify-center gap-3`: "Open workbench" (`primary` + ArrowRight), "See pricing" (`secondary`).
- Note "Free for personal and client work." (`mt-6 text-[12px] text-muted`).

15. The Footer (`<footer>`):
- Container: `sticky bottom-0 z-0 overflow-hidden bg-ink max-lg:relative`. Background photo `https://picsum.photos/id/28/1600/600` (must be exactly this URL, `alt=""`): `absolute left-[-3.5%] top-0 h-full w-[107%] max-w-none object-cover opacity-40 blur-[40px] saturate-[.7]`, then `absolute inset-0 bg-black/50`.
- Inner `relative mx-auto flex max-w-6xl flex-col px-6 pb-6 pt-[130px] max-md:pt-16`; top row `flex gap-2 max-lg:flex-col max-lg:gap-12` with two `flex-1` halves:
  - Left: the logo (same SVG + wordmark as the nav, here 28px at every width); "Original textures and seamless loops, made right in your browser." (`mt-4 max-w-[320px] text-[14px] leading-5 text-muted`); label "Product news and new looks" (`mt-6 text-[12px] font-medium text-muted`); form `mt-3 flex max-w-[320px] gap-2` with input placeholder "you@example.com" (`h-8 min-w-0 flex-1 rounded-lg border border-line bg-black/60 px-3 text-[12px] text-frost placeholder:text-muted`) and "Subscribe" (`inline-flex h-8 items-center rounded-lg bg-[#e5e5e5] px-2.5 text-[12px] font-medium text-[#14171c] transition-colors duration-150 hover:bg-[#e5e5e5]/80`).
  - Right: `flex justify-end gap-[120px] max-lg:justify-start max-md:grid max-md:grid-cols-2 max-md:gap-0 max-md:gap-y-10`, three columns; heading `text-[12px] font-medium text-muted`, list `mt-5 space-y-3 text-[14px] text-frost/90`, links `hover:text-white`: Product — Workbench, Looks, Lab, Changelog, Pricing; Help — About, Docs, Support, Privacy, Terms; Elsewhere — Instagram, X / Twitter.
- Bottom bar `mt-[120px] flex justify-between text-[12px] text-muted max-md:mt-14 max-md:flex-col max-md:items-center max-md:gap-2`: "© 2026 Veilcast · made by Mira Okafor" and "Renders on your GPU".
- Animation: none (revealed by the sticky layering).

16. Language (EN / 中文):
- The switch sits in the nav right group before "Open workbench" and stays visible at every width: `<div className="lang-switch" role="group" aria-label="Language">` with `<button data-lang="en">EN</button><button data-lang="zh">中文</button>`; the active button has `aria-pressed="true"` (ice fill, `#14171c` text).
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `alt`, `aria-label` and the document title go through `t()`. The brand "Veilcast", the person name "Mira Okafor", platform names, the code card and the email placeholder stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Veilcast · Texture Workbench": "Veilcast · 纹理工作台",
  "Looks": "灵感",
  "Lab": "实验室",
  "BETA": "测试版",
  "Pricing": "价格",
  "Open workbench": "打开工作台",
  "Sign in": "登录",
  "Opal Lattice, Pearl": "蛋白石网格 · 珍珠",
  "Halftone": "网点",
  "Dot Dusk, Violet": "暮色网点 · 紫罗兰",
  "Kiln Glow, Amber": "窑火 · 琥珀",
  "Orb": "光球",
  "Valley Scan, Moss": "山谷扫描 · 苔绿",
  "Photo & Scanlines": "照片 + 扫描线",
  "Block Bloom, Rose": "方块花影 · 玫红",
  "Pixels & Grain": "像素 + 颗粒",
  "Moss Ghost, Fern": "苔影 · 蕨绿",
  "Photo & Grain": "照片 + 颗粒",
  "Petal Haze, Coral": "花瓣薄雾 · 珊瑚",
  "Bloom": "光晕",
  "Tide Spin, Teal": "潮旋 · 青绿",
  "Conic": "锥形渐变",
  "Ink Cloud, Cobalt": "墨云 · 钴蓝",
  "Split & Grain": "色散 + 颗粒",
  "Petal Static, Plum": "花瓣噪点 · 梅紫",
  "Ember Organ, Rust": "余烬风琴 · 铁锈",
  "Ribbed Glass": "棱纹玻璃",
  "Night Comb, Violet": "夜梳 · 紫罗兰",
  "New: fork any look from a link": "新功能：一个链接就能复刻任意风格",
  "Textures nobody else ships, in one drag": "拖一下，纹理独此一份",
  "Mix light, glass and grain into backdrops and seamless loops for your product.": "把光、玻璃和颗粒混在一起，给你的产品做背景和无缝循环动画。",
  "Browse looks": "浏览灵感",
  "Snapshot": "快照",
  "Reset": "重置",
  "Shuffle": "随机",
  "Fit": "适应",
  "Loop": "循环",
  "Share": "分享",
  "Export": "导出",
  "Glass": "玻璃",
  "Prism": "棱镜",
  "Orbs": "光球",
  "Ripples": "波纹",
  "Gradient": "渐变",
  "Opacity": "不透明度",
  "Shape": "形状",
  "Radial": "径向",
  "Angle": "角度",
  "Warp": "扭曲",
  "Drift": "漂移",
  "Scale": "缩放",
  "Contrast": "对比度",
  "Optics": "光学",
  "Light": "光照",
  "Try the workbench": "试试工作台",
  "Patch it together as nodes": "用节点把效果连起来",
  "Wire a gradient and a few effects into one output and see it render as you drag.": "把一个渐变和几种效果接到同一个输出上，边拖边看实时渲染。",
  "Open the Lab": "打开实验室",
  "Source": "输入",
  "Effect": "效果",
  "Refraction": "折射",
  "Softness": "柔化",
  "Grain": "颗粒",
  "Amount": "强度",
  "Output": "输出",
  "Preview": "预览",
  "Fork": "复刻",
  "Skip the empty canvas entirely": "不用再从空白画布开始",
  "Pick any look, open it in the workbench and bend it your way.": "挑一个风格，在工作台里打开，改成你想要的样子。",
  "Browse all looks": "浏览全部灵感",
  "PRO": "专业版",
  "LAB": "实验室",
  "Violet Comb": "紫光梳",
  "Ultraviolet bars combed through ribbed glass, with a soft core of light.": "紫外色的光条穿过棱纹玻璃，中间留一团柔和的亮光。",
  "Ribbed": "棱纹",
  "Lily Shade": "睡莲暗影",
  "A pale bloom resting on dark water, pushed just past focus.": "一朵浅色的花浮在深色水面上，焦点刚好虚掉。",
  "Ember Fog": "余烬薄雾",
  "Warm coral haze drifting over cool slate, blurred to a hush.": "暖珊瑚色的雾飘过冷灰底色，虚化得很安静。",
  "Moss Veil": "苔绿薄纱",
  "A misty valley run through fine scanlines, green and quietly grainy.": "雾气山谷叠上细扫描线，一片绿，带一点颗粒。",
  "Scanlines": "扫描线",
  "Cobalt Bloom": "钴蓝晕染",
  "Deep blue ink spreading under frosted glass with a red fleck.": "深蓝墨色在磨砂玻璃下晕开，夹着一点红。",
  "Split": "色散",
  "Red Organ": "红色风琴",
  "Hot red pipes of light fluted into tall columns.": "炽红的光管被压成一根根高高的棱柱。",
  "Indigo Hush": "靛蓝低语",
  "A slow indigo fade printed as a fine dot screen.": "缓慢的靛蓝渐隐，用细网点印出来。",
  "Petal Static": "花瓣噪点",
  "Purple petals smeared behind glass, finished with film grain.": "紫色花瓣在玻璃后晕开，再加一层胶片颗粒。",
  "Ship": "嵌入",
  "Export code, not a heavy video": "导出代码，而不是沉重的视频",
  "Drop any look into React, Webflow or plain HTML as a live backdrop. It stays crisp at every size, fills any shape, loops without a video file and runs entirely on your side.": "任意风格都能作为实时背景放进 React、Webflow 或纯 HTML。任何尺寸都清晰，任何形状都能铺满，不用视频文件也能循环，而且完全在你这边运行。",
  "Try it in the workbench": "在工作台里试试",
  "The backdrop behind this card is the exported component running live, about 40 kb instead of a big video file.": "这张卡片后面的背景就是导出的组件在实时运行，大约 40 kb，而不是一个大视频文件。",
  "Free to make. Pro to ship at any size.": "免费创作，专业版任意尺寸导出。",
  "Upgrade to remove the watermark and export Small, HD, 2K and 4K with longer loops.": "升级后去掉水印，可导出小图、高清、2K 和 4K，循环也更长。",
  "Monthly": "按月",
  "Yearly": "按年",
  "2 months free": "送 2 个月",
  "Free": "免费版",
  "forever": "永久",
  "The full workbench, yours to explore.": "完整的工作台，随你探索。",
  "Every effect and every preset": "全部效果和全部预设",
  "PNG export at preview size, unmarked": "预览尺寸 PNG 导出，无水印",
  "Loop export with a small watermark": "循环动画导出，带小水印",
  "Share links and the public gallery": "分享链接和公开画廊",
  "Keep up to 10 saved looks": "最多保存 10 个风格",
  "Veilcast Pro": "Veilcast 专业版",
  "Most picked": "最多人选",
  "per month": "每月",
  "per year": "每年",
  "Everything open. Cancel whenever.": "全部功能开放，随时可取消。",
  "Everything in Free": "包含免费版的全部功能",
  "Embed a look as live code for React, Webflow and HTML": "把风格作为实时代码嵌入 React、Webflow 和 HTML",
  "Loops with no watermark": "循环动画无水印",
  "Small, HD, 2K and 4K stills and loops": "小图、高清、2K、4K 静图和循环",
  "Longer loops at 60 fps": "更长的 60 fps 循环",
  "Unlimited saved looks": "不限数量保存风格",
  "Save node patches from the Lab": "保存实验室里的节点组合",
  "Pro looks in the gallery": "画廊里的专业版风格",
  "Every Pro update that ships next": "之后上线的所有专业版更新",
  "Get Veilcast Pro": "开通 Veilcast 专业版",
  "Secure checkout, taxes handled for you": "安全结账，税费由我们处理",
  "FAQ": "常见问题",
  "Fair questions, straight answers.": "好问题，直接答。",
  "What is free, and what needs Pro?": "哪些免费，哪些要专业版？",
  "You can open the workbench and try everything without an account. Exporting asks for a free account; free exports top out at preview size, unmarked for PNG and lightly watermarked for loops. Pro lifts the watermark, adds Small, HD, 2K and 4K output and allows longer loops at higher frame rates.": "不注册也能打开工作台、试遍所有功能。导出需要一个免费账号；免费导出最大到预览尺寸，PNG 无水印，循环动画带轻微水印。专业版去掉水印，增加小图、高清、2K 和 4K 输出，还能导出更长、帧率更高的循环。",
  "Can I use my exports in client work?": "导出的作品能用在客户项目里吗？",
  "Yes. Anything you export is yours for personal and paid projects. The only thing we ask is that you do not resell the files as stock.": "可以。你导出的东西归你，个人项目和商业项目都能用。唯一的要求是不要把文件当素材转卖。",
  "Where do my photos end up?": "我的照片会存到哪里？",
  "Rendering runs on your own device, so nothing is uploaded while you work. Saving a look stores it, along with any photo you used and a small preview, privately in your account so you can pick it up later.": "渲染在你自己的设备上进行，创作时不会上传任何东西。保存风格时，它连同用到的照片和一张小预览图会私密地存在你的账号里，方便下次接着改。",
  "Can a teammate edit my look?": "队友能编辑我的风格吗？",
  "Save it, tap Share and switch on forking. The link opens a copy in their own workbench, photo included, while your version stays untouched. Turn the switch off and the link stops working right away.": "保存后点「分享」，打开「允许复刻」。链接会在对方的工作台里打开一份副本，连照片一起，你的原稿不受影响。关掉开关，链接立刻失效。",
  "Which loop formats can I export?": "循环动画能导出哪些格式？",
  "MP4, WebM and GIF, all seamless. Free loops carry a small watermark at preview size; Pro removes it and adds every larger size.": "MP4、WebM 和 GIF，都是无缝循环。免费版为预览尺寸并带小水印；专业版去掉水印，开放所有更大尺寸。",
  "Is there anything to install?": "需要安装什么吗？",
  "No. Everything runs in the browser on your GPU. Open the workbench and start.": "不需要。一切都在浏览器里用你的 GPU 运行，打开工作台就能开始。",
  "How is Pro billed?": "专业版怎么收费？",
  "Monthly, or yearly with two months free. Pro follows your account to every device, and if you cancel you keep it until the paid period ends.": "按月付，或按年付再送两个月。专业版跟着账号走，所有设备通用；取消后可用到已付周期结束。",
  "Get the drop": "第一时间收到上新",
  "One short email when a new effect lands or a look is worth borrowing.": "有新效果上线、或有值得借鉴的风格时，发你一封短邮件。",
  "Subscribe": "订阅",
  "A few emails a year. Leave with one click.": "一年只有几封，一键退订。",
  "Your next texture is one drag away.": "下一张纹理，只差拖一下。",
  "Open the workbench and make a backdrop nobody else ships.": "打开工作台，做一张别人都没有的背景。",
  "See pricing": "查看价格",
  "Free for personal and client work.": "个人和客户项目都可免费使用。",
  "Original textures and seamless loops, made right in your browser.": "原创纹理和无缝循环，直接在浏览器里做。",
  "Product news and new looks": "产品动态和新风格",
  "Product": "产品",
  "Workbench": "工作台",
  "Changelog": "更新日志",
  "Help": "帮助",
  "About": "关于",
  "Docs": "文档",
  "Support": "支持",
  "Privacy": "隐私",
  "Terms": "条款",
  "Elsewhere": "其他平台",
  "© 2026 Veilcast · made by Mira Okafor": "© 2026 Veilcast · 由 Mira Okafor 制作",
  "Renders on your GPU": "用你的 GPU 渲染",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Pale water lily on dark water, blurred": "深色水面上的浅色睡莲，虚化",
  "Misty green valley, blurred": "雾气笼罩的绿色山谷，虚化",
  "Purple petals, blurred": "紫色花瓣，虚化"
}
```

17. Responsive Notes:
- Below `lg` (1024px): the workbench hides its preset panel, so the toolbar has room beside the Gradient panel; the node graph scales to 0.8 inside an 800px band; the footer is no longer sticky and its three link columns sit under the logo and form.
- Below `md` (768px): nav links and "Sign in" hide, the menu button appears; the hero copy stacks with h1 30px; the workbench keeps only the center column (toolbar without Fit / 100% / Loop, canvas, preset strip) at 360px tall; the node graph scales to 0.33 inside a 340px band; looks grid is 2 columns below `lg`; ship demo 400px; pricing cards stack; FAQ becomes one column; newsletter box 300px (below 390px it grows with its text); the footer link columns become a 2-column grid.
- Respect `prefers-reduced-motion`: drop the enter, reveal, drift, float and edge animations.

18. Design Constraints (do not deviate):
- Use only these colours: #000000, #111418, #22272d, #d3e7ff, #e6fcff, #e5e5e5, rgba(235,255,255,.6), rgba(235,255,255,.11), white at 5–90% alpha, and the gradient stops listed inside the look, canvas, fluted and live-bg CSS. Colour lives only inside swatches, photos and previews; all chrome stays black, grey and ice.
- The only drop shadow is the swatch shadow `0 12px 40px rgba(0,0,0,.45)`; cards, panels, buttons and the nav have none — depth comes from 1px `border-line` hairlines and the `#111418` fill.
- Corner radii: 14px for swatches, nodes, pricing cards and media boxes; 18px for the workbench frame and look cards; 8px (`rounded-lg`) for buttons. Do not introduce other card radii.
- Headings use Poppins 600 only; UI text Inter 400/500/600; no other weights.
- Buttons are 32px tall (24px in the nav) with 12px/500 labels; there is exactly one filled ice button style for primary actions.
- Do not add sections, badges, icons, testimonials, logo walls or copy beyond what is listed; do not replace any CSS-drawn swatch with a photo.
