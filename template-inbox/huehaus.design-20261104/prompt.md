Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons and `lenis` for smooth scrolling. I want to build a pixel-block design-studio site with pinned scroll scenes, a full-width block wordmark and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400&family=Inter:wght@400;500&family=Jacquarda+Bastarda+9&family=Work+Sans:wght@500&family=Noto+Sans+SC:wght@400;500&family=ZCOOL+QingKe+HuangYou&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-pixel: "Jacquarda Bastarda 9", "ZCOOL QingKe HuangYou", serif;
  --font-grotesk: "Work Sans", "Noto Sans SC", sans-serif;
  --color-cream: #f6f1eb;
  --color-blue: #0443b5;
  --color-ink: #000000;
  --color-sun: #fbb833;
  --color-ruby: #bd0000;
  --color-leaf: #13a37f;
  --color-stone: #e6e2dc;
}
html, body { overflow-x: clip; }
html { background: #f6f1eb; color: #000; -webkit-font-smoothing: antialiased; }
body { background: #f6f1eb; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-pixel { font-family: "ZCOOL QingKe HuangYou", serif; line-height: 1.3; }
html[lang="zh-CN"] .zh-tight { line-height: 1.3; }
```
Type scale used everywhere (classes are repeated in each section below):
- Pixel headline: `font-pixel text-[240px] font-normal leading-[192px] tracking-[-12px]`, below `xl` (1280px) it follows the window: `max-xl:text-[min(240px,20.8vw)] max-xl:leading-[0.8] max-xl:tracking-[-0.05em]`, below `md`: `max-md:text-[min(84px,calc(36.7vw-59px))] max-md:leading-none max-md:tracking-[-0.0714em]`
- Big sans headline: `text-[100px] font-medium leading-[100px] tracking-[-3px]`, below `md`: `max-md:text-[38px] max-md:leading-[38px] max-md:tracking-[-1.14px]`
- Strip headline: `font-grotesk text-[130px] font-medium leading-[143px] tracking-[-3.9px]`, below `md`: `max-md:text-[56px] max-md:leading-[61.6px] max-md:tracking-[-1.68px]`
- Card title: `text-[56px] font-medium leading-[61.6px] tracking-[-1.12px]`
- Lead: `text-[32px] font-medium leading-[38.4px] tracking-[-0.64px]`
- Body: `text-[24px] font-medium leading-[31.2px] tracking-[-0.24px]`
- Label: `font-mono text-[14px] uppercase leading-[18.2px] tracking-[-0.28px]`
Add the class `zh-tight` to every multi-line headline and paragraph that is listed with it below.

2. Custom CSS Effects (paste into `index.css`):

The "pixel glyph" CSS (letters drawn as 5×5 SVG grids, see section 4):
```css
.glyph svg { display: block; width: 100%; height: auto; shape-rendering: crispEdges; }
```

The "intro stages" CSS (three stages stacked inside the pinned intro; B and C start below the scene and are slid up by the scroll handler, `.on` only triggers their inner entrance):
```css
.stage-b, .stage-c { transform: translate3d(0, 100%, 0); visibility: hidden; will-change: transform; }
.stage-c .kern { transform: translateX(var(--kx, 60%)); transition: transform .9s cubic-bezier(.2,.8,.2,1); }
.stage-c.on .kern { --kx: 0%; }
.stage-b .spark-box { transform: scale(.92); opacity: 0; transition: transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s ease-out; }
.stage-b.on .spark-box { transform: none; opacity: 1; }
```

The "hero stage" CSS (box and labels sit right above the wordmark, whose letters are (100vw − 148px) / 7 tall; dot grid; floating pill words):
```css
@media (min-width: 768px) { .hero-box { bottom: calc((100vw - 148px) / 7 + 69px); } .hero-labels { bottom: calc((100vw - 148px) / 7 + 35px); } }
.dot-grid { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Crect x='11' y='11' width='2' height='2' fill='%23000' fill-opacity='.12'/%3E%3C/svg%3E"); }
@layer components {
.pill { position: absolute; display: flex; align-items: center; justify-content: center; height: 176px; border-radius: 88px; padding: 0 64px; font-family: "Inter", "Noto Sans SC", sans-serif; font-weight: 500; font-size: 72px; letter-spacing: -2.2px; white-space: nowrap; rotate: var(--r); animation: pill-drop 1.1s cubic-bezier(.3,1.4,.5,1) both, pill-bob 6s ease-in-out 1.2s infinite alternate; }
@media (max-width: 1279px) { .pill { height: 13.75vw; border-radius: 6.875vw; padding: 0 5vw; font-size: 5.625vw; letter-spacing: -.03em; } }
}
@keyframes pill-drop { from { opacity: 0; translate: 0 -420px; rotate: calc(var(--r) - 25deg); } to { opacity: 1; translate: 0 0; rotate: var(--r); } }
@keyframes pill-bob { from { transform: translateY(0); } to { transform: translateY(-14px); } }
```

The "twinkle", "marquee", "cut corner" and "cursor" CSS:
```css
.twinkle { animation: twinkle 2.4s steps(3, end) infinite alternate; }
@keyframes twinkle { from { opacity: 1; } to { opacity: .35; } }
.marquee { animation: marquee 30s linear infinite; }
.marquee.rev { animation-direction: reverse; }
@keyframes marquee { to { transform: translateX(-50%); } }
.tab-notch { clip-path: polygon(0 0, 78% 0, 100% 14%, 100% 100%, 6% 100%, 6% 52%, 0 52%); }
.corner-cut { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.statement-top { clip-path: polygon(0 0, 70% 0, 100% 22%, 100% 100%, 0 100%); }
.wedge-left { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.footer-wedge { clip-path: polygon(0 0, 100% 0, 100% 100%); }
.footer-panel { clip-path: polygon(0 18%, 100% 0, 100% 100%, 0 100%); }
.cursor { position: fixed; left: 0; top: 0; width: 16px; height: 16px; margin: -8px 0 0 -8px; background: #f6f1eb; mix-blend-mode: difference; pointer-events: none; z-index: 60; opacity: 0; }
@media (pointer: coarse) { .cursor { display: none; } }
.menu-panel { animation: menu-in .35s cubic-bezier(.2,.8,.2,1) both; }
@keyframes menu-in { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
.lang-btn[aria-pressed="true"] { background: #0443b5; color: #f6f1eb; }
.reveal-word { transition: opacity .25s linear; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a fragment: a cursor `<div className="cursor" aria-hidden>` first, then the fixed corner controls, the menu panel, `<main>` with the sections below, and the `<footer>`. The body background is cream.
- No external images except the four photos in section 9. Everything else (wordmark, stairs, mosaic, bands, icons) is drawn from the data arrays given below with absolutely positioned squares or inline SVG.
- Smooth scroll: `import Lenis from "lenis"`; in a `useEffect` create `new Lenis({ duration: 1, lerp: 0.1, smoothWheel: true })`, drive it with `requestAnimationFrame(t => lenis.raf(t))` in a loop, destroy on unmount; skip it when `prefers-reduced-motion: reduce`. In-page `href="#…"` links call `lenis.scrollTo(target)`.
- One shared scroll handler (window `scroll` + `resize`, passive) drives: the intro stage switch (section 6), the work title slide and photo parallax (section 9) and the closing word reveal (section 11).
- A 700ms interval increments a `tick` used for glyph colour cycling (sections 6 and 12).
- Pointer: on `pointermove` set the cursor to `opacity: 1; transform: translate(xpx, ypx)` (factor 1, no lag). A rAF loop eases `lx += ((x − innerWidth/2) × 0.04 − lx) × 0.1` (same for y) and writes `translate: lx ly` on the two hero squares marked parallax.
- Hover effects: none anywhere (links and buttons keep their colours on hover).

4. Pixel glyphs:
Each letter is an SVG `viewBox="0 0 5 5" fill="currentColor" aria-hidden` inside a `div.glyph`. For every `#` at column x / row y draw `<rect x={x} y={y} width="1.02" height="1.02"/>`; for `o` draw the same rect plus `<circle cx={x+0.5} cy={y+0.5} r="0.55" style={{ fill: "var(--hole, #f6f1eb)" }}/>`. Letter colour comes from the `text-*` class on the glyph div. Use exactly these rows:
```ts
const GLYPHS = {
  P: ["#####", "##.##", "#####", "##...", "##..."],
  O: ["#####", "#####", "##o##", "#####", "#####"],
  K: ["##.##", "####.", "###..", "####.", "##.##"],
  E: ["#####", "##...", "####.", "##...", "#####"],
  R: ["#####", "##.##", "####.", "##.##", "##.##"],
  N: ["##..#", "###.#", "#####", "##.##", "##..#"],
};
```
Pixel squares helper: every decorative square is `<span aria-hidden style={{ position: "absolute", display: "block", ... }}/>` with the left/top/width/height/background given in each section.

5. Fixed corner controls and menu (no header bar):
- Container: `fixed right-4 top-4 z-50 flex items-start gap-2`
- Language switch: `<div role="group" aria-label="Language" className="flex border border-blue bg-cream font-mono text-[12px] uppercase text-blue">` with two buttons `lang-btn h-8 px-2` labelled "EN" and "中文" (`data-lang="en" | "zh"`, `aria-pressed` on the active one).
- Menu tab: `<button aria-expanded aria-controls="menuPanel" className="tab-notch flex h-10 w-20 items-end justify-end bg-blue px-2 pb-1.5 font-mono text-[14px] uppercase text-cream">` showing "Menu", or "Close" while open; that word is also the button's accessible name.
- Menu panel: `<nav id="menuPanel" className="menu-panel fixed inset-0 z-40 grid grid-cols-2 bg-cream pt-16 lg:grid-cols-4">`, rendered only while open. Seven links, each `flex items-center justify-center border border-blue/40 text-[56px] font-medium leading-[61.6px] tracking-[-1.12px] text-blue max-md:text-[32px]` wrapping an `<h3>`: Home (`bg-blue text-cream`, → #intro), Studio (#statement), Work (#work), Pricing (#pricing), Shop (#services), Careers (#services), Contact (`col-span-2`, #contact). Clicking a link, pressing Escape or clicking the tab again closes it; Escape puts the focus back on the tab.
- Animation: menu panel uses `.menu-panel` (clip-path wipe down, 0.35s). No other enter animation.

6. Scene 0 · Intro (`<section id="intro">`, pinned):
- Track: `relative h-[2610px] max-md:h-[2200px]`; inside it one `sticky top-0 h-screen overflow-hidden bg-cream` scene holding three absolutely positioned stages `stage absolute inset-0` (`stage-a`, `stage-b`, `stage-c`).
- Animation: on scroll compute `f = (scrollY − track.offsetTop) / (track.offsetHeight − innerHeight)`; stage B slides up over stage A as `pb = clamp((f − 0.35) / 0.25, 0, 1)` and stage C over stage B as `pc = clamp((f − 0.68) / 0.25, 0, 1)`: set `transform: translate3d(0, (1 − p) × 100%, 0)` and `visibility: visible` once p > 0 (hide stage A once pb = 1), so each stage follows the wheel continuously like the rest of the page instead of popping in; B gets `on` when pb > 0.6, C when pc > 0.6 (B keeps `on` while C covers it). In React write these transforms straight to the DOM and only keep the current stage in state. Pills enter with `.pill` (section 2) and delays given below; stage B box scales in (`.spark-box`), stage C letters slide in (`.kern`). Hover: none.
- Stage A (hero):
  - Stage box: `dot-grid hero-box absolute left-[14px] right-[14px] top-[14px] overflow-hidden bg-stone max-md:bottom-[150px]`.
  - Bars: 15 absolutely positioned bars standing on the box bottom, from `[left%, width%, height%, green?]`: `[0,7,58,1] [7,6,28,0] [13,8,66,1] [21,6,38,0] [27,7,52,1] [34,6,30,0] [40,8,47,1] [48,6,26,0] [54,7,40,1] [61,6,56,0] [67,8,34,1] [75,6,50,0] [81,7,64,1] [88,6,27,0] [94,6,55,1]`; colour `#13a37f` when the flag is 1, `#000000` when 0; slanted top `clip-path: polygon(0 A%, 100% B%, 100% 100%, 0 100%)` with A = 18, B = 0 for even indexes and A = 0, B = 18 for odd indexes.
  - Pills (`pill … max-md:hidden`, style `--r`, `left`, `top`, `animationDelay` for drop and bob): "Get Popkern" `bg-sun text-ink` (−12deg, 5%, 4%, .1s/1.3s); "Make Noise" `bg-[#f19be8] text-ink` (7deg, 34%, 28%, .25s/1.5s); "Sharper" `bg-[#ff6a3d] text-ink` (−6deg, 10%, 47%, .4s/1.7s); "Be Seen" `bg-[#b8dcd9] text-ink` (10deg, 67%, 59%, .55s/1.9s); "Go Brighter" `border-[3px] border-cream bg-ink text-cream` (16deg, 58%, 8%, .7s/2.1s); "Loud & Clear" `bg-blue text-cream` (3deg, 30%, 73%, .85s/2.3s).
  - Two parallax squares: `absolute left-[30%] top-[30%] block h-[37px] w-[37px] bg-cream` and `absolute left-[82%] top-[44%] block h-[37px] w-[37px] bg-blue` (pointer factor 0.04, section 3).
  - Cut corner: `corner-cut absolute right-0 top-0 h-[112px] w-[170px] bg-cream max-md:h-[56px] max-md:w-[84px]`.
  - Labels row: `hero-labels absolute left-[14px] right-[14px] flex justify-between font-mono text-[14px] uppercase leading-[18.2px] tracking-[-0.28px] text-blue max-md:bottom-[66px] max-md:flex-wrap max-md:gap-x-4 max-md:text-[11px]` with four `<p>`: "Independent brand & web studio", "Kestrelmouth, Northland", "Port Orla" (`max-md:hidden`), "Booking spring 2027".
  - Wordmark: `<div role="img" aria-label="Popkern" className="absolute bottom-[17px] left-[14px] right-[14px] flex gap-[20px] text-blue max-md:gap-[6px]">` with seven `glyph flex-1` letters P O P K E R N.
- Stage B (`bg-cream`):
  - 46 twinkling squares: seeded random `seed = (seed × 9301 + 49297) % 233280`, value `seed / 233280`, seed starts at 11; per square x = ⌊r·24⌋, y = ⌊r·15⌋, opacity = 0.18 + r·0.7, delay = r·2 s; style `left: x×100/24 %; top: y×60px; width/height: 4.17vw; max 60px; background rgba(251,184,51,<opacity>)` (the opacity goes into the colour alpha, not the opacity property, so the twinkle keyframes stay static and run on the GPU), class `twinkle`.
  - "POP": `role="img" aria-label="Pop"`, `absolute left-[14px] top-[14px] max-lg:top-[64px] flex w-[593px] gap-[20px] max-md:w-[220px] max-md:gap-[6px]` with three `glyph flex-1` letters P O P; letter i takes `["text-blue","text-sun","text-ruby"][(i + tick) % 3]`.
  - Box: `spark-box absolute left-1/2 top-1/2 -ml-[366px] -mt-[170px] flex h-[340px] w-[732px] flex-col items-center justify-center gap-4 bg-sun px-12 text-center max-md:-ml-[calc(50vw-16px)] max-md:h-auto max-md:w-[calc(100vw-32px)] max-md:px-5 max-md:py-10` containing label "Pop — the spark" (`bg-ink px-1.5 font-mono text-[20px] uppercase leading-[26px] tracking-[-0.4px] text-sun max-md:text-[14px]`) and "We begin with the feeling your brand has to spark: Trust. Want. Hurry. Belief." (`zh-tight max-w-[520px] text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-ink max-md:text-[18px] max-md:leading-[23.4px]`).
- Stage C (`bg-blue`):
  - Copy block: `absolute left-1/2 top-[290px] flex w-[680px] -translate-x-1/2 flex-col items-center gap-4 text-center max-md:top-[160px] max-md:w-[calc(100vw-32px)]`: label "Kern — the system" (`bg-cream px-1.5 font-mono text-[20px] uppercase leading-[26px] tracking-[-0.4px] text-blue max-md:text-[14px]`) and two lines "Type. Grids. Rules." / "The framework sturdy enough to carry loud ideas." (`zh-tight text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-cream max-md:text-[18px]`, separated by `<br>`).
  - "KERN": `role="img" aria-label="Kern"`, `kern absolute bottom-[130px] right-[14px] flex w-[min(798px,calc(100vw-28px))] gap-[20px] text-cream max-md:bottom-[100px] max-md:w-[260px] max-md:gap-[6px]`, style `--hole: #0443b5`, letters K E R N.

7. Statement (`<section id="statement" className="relative bg-blue pt-[200px] max-md:pt-[96px]">`):
- Animation: none. Hover: none.
- Top box: `statement-top mx-2 bg-cream px-6 pb-[56px] pt-[150px] max-md:px-4 max-md:pb-8 max-md:pt-20` with `<h2>` "You bring the spark. We give it a shape, a sound and a stage nobody can scroll past." (big sans headline classes + `text-blue zh-tight`).
- About box: `relative ml-[148px] mr-2 bg-cream pb-[190px] pl-[290px] pr-6 pt-[130px] max-md:ml-2 max-md:pb-20 max-md:pl-4 max-md:pr-4 max-md:pt-12`; a wedge `wedge-left absolute -left-[140px] top-0 h-[60px] w-[140px] bg-cream max-md:hidden`; label `<p className="mb-3 flex items-center gap-2 font-mono text-[14px] uppercase leading-[18.2px] tracking-[-0.28px] text-blue">` with a `block h-1.5 w-1.5 bg-blue` square and "About"; `<h4 className="zh-tight max-w-[970px] text-[32px] font-medium leading-[38.4px] tracking-[-0.64px] text-blue max-md:text-[20px] max-md:leading-[24px]">` "Popkern is a seven-person studio with a soft spot for loud work, building identities and websites for teams that punch above their size. We think every business deserves to be taken seriously, so from the first sketch to launch day we sweat each pixel until your brand looks ready for the bigger stage."
- Pixel stair (down): `relative h-[12.5vw]`, cream squares on the blue section. Grid = 24 columns × 3 rows; a square at column c, row r is `left: c×100/24 %; top: r×100/3 %; width: (100/24 + 0.05)%; height: (100/3 + 0.2)%; background #f6f1eb`. Rows: `STAIR = [[0..23 all], [0,1,3,4,5,8,9,10,11,12,13,14,15,16,18,19,20,22,23], [5,9,10,12,13,19]]`.

8. Services (`<section id="services" className="bg-blue pt-[76px]">`):
- Animation: only the marquee loop below. Hover: none.
- Service card (`<article className="relative mx-4 h-[868px] max-xl:h-auto">`, `text-cream` on blue / `text-blue` on cream). Its frame is drawn with lines (L = `bg-cream/60` on blue, `bg-blue/70` on cream): top `absolute left-[80px] right-0 top-0 h-px`, left `absolute bottom-0 left-0 top-[80px] w-px`, right `absolute bottom-0 right-0 top-0 w-px`, bottom `absolute bottom-0 left-0 right-0 h-px`, and an SVG `absolute left-0 top-0 h-[80px] w-[80px]` with `<path d="M0 80 80 0" stroke="#f6f1eb" stroke-opacity=".6"/>` (blue `#0443b5` / `.7` on cream).
  - Upper row `flex h-[568px] max-xl:h-auto max-xl:flex-col`: left column `w-[469px] border-r border-cream/60 px-4 pt-6 max-xl:w-auto max-xl:border-r-0 max-xl:pl-[88px]` (border `border-blue/70` on cream) with label "Services 01"; right column `flex-1 px-[14px] pt-6 max-xl:px-4 max-xl:pb-8` with label, `<h1>` (pixel headline classes + `mt-[72px] max-md:mt-8`) and paragraph `zh-tight mt-4 max-w-[680px]` body classes `max-md:text-[16px] max-md:leading-[20.8px]`.
  - Lower row `grid h-[300px] grid-cols-3 border-t max-md:h-auto max-md:grid-cols-1`: three cells `relative flex flex-col p-4 max-md:h-[200px]` (first two `border-r`, `max-md:border-b max-md:border-r-0`), each with a lucide icon `absolute right-4 top-4` size 56 strokeWidth 1, a label row `mt-[81px] flex gap-10 max-md:mt-[60px]` (number + word, label classes) and a lead line at `mt-auto` (`zh-tight` lead classes `max-md:text-[24px] max-md:leading-[28.8px]`). The third cell is an `<a href="#contact">` whose bottom is `flex items-end justify-between`: "See pricing" (lead classes) + lucide `ArrowUpRight` size 24 strokeWidth 1.5.
- Website card (on blue, `text-cream`): label "Services 01"; right label "Your always-on shopfront"; h1 "Website"; paragraph "No-code sites built to grow with your business, giving you a fast, flexible home online without the engineering overhead."; cells: `AppWindow` · "01" "Services" · "Design & build on a no-code stack" (`max-w-[360px]`); `Hourglass` · "02" "Timeline" · "4 – 7 week turnaround"; `Tag` · "03" "From 3.6K" · "See pricing" (this `<a>` has `id="pricing"`).
- Pixel stair (up): `relative mt-[76px] h-[12.5vw]`, same cell rules, cream squares, rows `STAIR_UP = [[3,19], [0,1,4,5,8,9,10,11,13,14,15,17,18,19,23], [0,1,2,3,4,5,6,8,9,10,11,12,13,14,15,16,17,18,20,21,22,23]]`.
- Then `<div className="bg-cream pt-[76px]">` holding the Branding card (on cream, `text-blue`): label "Services 02"; right label "Your visual voice"; h1 "Branding"; paragraph "A first impression that matches the quality of what you sell and the size of what you are aiming for."; cells: first cell `overflow-hidden py-4` (no side padding) with `PenTool`, label row `px-4` "01" "Services", and at `mt-auto space-y-1` two marquee rows (body classes) `flex w-max marquee` and `flex w-max marquee rev`; each row holds the same group twice (second copy `aria-hidden`), a group is `flex shrink-0 gap-3 pr-3` with items separated by "▪": row 1 "Brand Strategy", "Visual Identity", "Naming"; row 2 "Positioning", "Copywriting", "Art Direction"; second cell `Hourglass` · "02" "Timeline" · "5 week turnaround"; third cell `Tag` · "03" "From 2.4K" · "See pricing".
- Mosaic: `relative mt-[76px] h-[50vw]`, 12 × 6 tiles. Seed 7 with the generator from section 6; for row r (0–5) and column c: `t = r()`, `p = (r + 0.5) / 6`; draw a tile only when `t < p × 1.15 − 0.1`: `background #0443b5; opacity: t < p × 0.7 ? 1 : 0.35 + r() × 0.6` (two decimals), `left: c×100/12 %; top: r×100/6 %; width (100/12 + 0.05)%; height (100/6 + 0.1)%`. For rows 0–3, if `r() < 0.3` the tile also gets `twinkle`; for those tiles put the opacity into the colour instead (`background rgba(4,67,181,<opacity>)`, no opacity property).

9. Scene 1 · Work (`<section id="work" className="relative">`, pinned, contains scene 2):
- Panel: `sticky top-[calc(100vh-5236px)] h-[5236px] overflow-hidden bg-ink max-md:top-[calc(100vh-2648px)] max-md:h-[2648px]` (it scrolls normally, then its bottom pins to the viewport while the strips in section 10 slide over it).
- Animation: title words slide: `wp = clamp((innerHeight − panel.top) / (innerHeight × 0.6), 0, 1)`; "Recent" gets `translateX(−214 × (1 − wp) px)`, "Work" `translateX(214 × (1 − wp) px)`. Photo parallax: each image `translateY((cardCenterY − innerHeight/2) × −0.12 px)` while its card is within 200px of the viewport. Hover: none.
- Title block: `relative h-[398px] px-4 pt-[150px] text-cream max-md:h-[220px] max-md:pt-[90px]` with `<h2 className="font-pixel flex items-start justify-between text-[min(240px,calc(18.3vw-33px))] font-normal leading-[0.8] tracking-[-0.05em] max-md:text-[min(13vw,calc(18.3vw-21px))] max-md:leading-none">`: span "Recent" (`mr-[0.05em] block`: the margin gives back the negative tracking after the last letter, so "k" keeps the 16px page margin), span "(honestly)" (`mt-4 font-sans text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] max-md:mt-1 max-md:text-[14px] max-md:leading-[18px]`), span "Work" (`mr-[0.05em] block`).
- Four cards `<article className="relative mx-4 mb-4 h-[1035px] overflow-hidden max-md:mb-3 max-md:h-[520px]">`, each with `<img className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover">` and a tag stack `absolute bottom-6 left-6 flex flex-col items-start gap-1 max-md:bottom-4 max-md:left-4`: label `bg-cream px-1.5` (label classes, `text-blue max-md:text-[11px]`) and `<h3 className="bg-cream px-2 text-[56px] font-medium leading-[61.6px] tracking-[-1.12px] text-blue max-md:text-[32px] max-md:leading-[38.4px]">`. Images must be exactly these URLs:
  1. `https://picsum.photos/id/134/1600/1300`, alt "Orchard Lane project", label "Website design — Branding — Print", title "Orchard Lane"
  2. `https://picsum.photos/id/164/1600/1300`, alt "Tidewell project", label "Website design — Art direction", title "Tidewell"
  3. `https://picsum.photos/id/240/1600/1300`, alt "Saltbox Hotel project", label "Brand identity", title "Saltbox Hotel"
  4. `https://picsum.photos/id/221/1600/1300`, alt "Northfield Cycle Co. project", label "In progress", title "Northfield Cycle Co."
- Closing block `relative h-[618px] max-md:h-[288px]` with `<a href="#work" className="absolute right-[128px] top-[150px] flex h-[106px] w-[300px] items-end justify-between border border-cream/70 px-4 pb-3 text-cream max-md:right-4 max-md:top-[80px] max-md:w-[240px]">`: a cut-corner SVG `absolute -left-px -top-px h-[30px] w-[30px]` (`<path d="M0 0h30L0 30z" fill="#000"/><path d="M0 30 30 0" stroke="#f6f1eb" stroke-opacity=".7"/>`), "Browse every project" (lead classes `max-md:text-[22px]`) and `ArrowUpRight` 24.

10. Scene 2 · Strips (inside `#work`, after the panel):
- Track `relative h-[3240px] max-md:h-[2560px]` → `sticky top-0 h-[3240px] bg-cream max-md:h-[2560px]` → four `<article>`s `h-[810px] bg-cream p-2 max-md:h-[640px]`: the first three are `sticky` at `top-0`, `top-[40px] max-md:top-[24px]`, `top-[80px] max-md:top-[48px]`; the fourth is `relative`. Animation: the stacking comes only from sticky; hover none.
- Each article holds a panel `relative h-full overflow-hidden [container-type:inline-size]` with: a pixel top band (30 columns; a square at column c, row r: `left: c×100/30 %; top: calc(100cqw / 30 × r); width = height = calc(100cqw / 30 + 0.5px)`), a pixel icon `<img alt="" className="absolute right-[200px] top-[140px] h-24 w-24 max-md:right-4 max-md:top-[30%] max-md:h-14 max-md:w-14">` whose `src` is an SVG data URI (`viewBox="0 0 8 8" shape-rendering="crispEdges"`, one 1×1 rect per `#`, fill = the panel's text colour), an `<h2>` (strip headline classes + `zh-tight absolute left-6 top-[265px] max-md:left-4 max-md:top-[42%]`) and a `<p>` (body classes + `zh-tight absolute left-[750px] top-[480px] max-w-[640px] max-lg:bottom-6 max-lg:left-6 max-lg:right-6 max-lg:top-auto max-md:left-4 max-md:right-4 max-md:text-[16px] max-md:leading-[20.8px]`).
  1. `bg-sun text-ink`, band colour `#000000`, rows `[[0,1,2,3,4,10,11,12,13,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29],[3,4,11,12,15,16,19,20,21,24,25],[4,12]]`, icon arrow `["...#....","...##...","#######.","########","#######.","...##...","...#....","........"]`, "Look like the leader" / "Considered design that makes a ten-person team read like an established name."
  2. `bg-ink text-cream`, band `#f6f1eb`, rows `[[0,1,2,3,6,7,10,11,12,13,14,15,20,21,22,26,27,28,29],[2,3,6,14,15,21,27]]`, icon spark `["...##...","...##...","..####..","########","########","..####..","...##...","...##..."]`, "Stories with a spine" / "Every business has a story worth hearing. We dig it out, sharpen it and shape it into words and visuals that make people lean in, remember you and come back for more."
  3. `bg-ruby text-cream`, band `#f6f1eb`, rows `[[1,2,3,4,8,9,10,11,12,13,14,15,16,17,22,23,26,27,28],[0,1,4,9,10,13,16,23,27]]`, icon tag `["#####...","##.###..","#######.","########",".#######","..######","...####.","....##.."]`, "Prices on the label" / "No guesswork and no surprise invoices. Our packages come with fixed prices tailored to the scope you need, so you always know what you are paying for before we start."
  4. `bg-blue text-cream`, band `#f6f1eb`, rows `[[0,1,2,3,4,5,8,9,10,13,14,15,16,17,19,20,21,24,25,26],[0,4,5,10,14,17,19,20,24,29],[20]]`, icon bolt `["....###.","...###..","..###...",".#######","#######.","...###..","..###...",".###...."]`, "Built to convert" / "Clients see an average 3.8× lift in enquiries within their first quarter. Win more work with design tuned to turn visits into conversations and sales."

11. Scene 3 · Contact (`<section id="contact" className="relative h-[1800px] max-md:h-[200vh]">`, pinned):
- Sticky part: `sticky top-0 flex h-screen items-center justify-center bg-cream px-4` with `<h2 className="zh-tight max-w-[1000px] text-center … text-blue">` (big sans headline classes) made of five `reveal-word` spans separated by spaces: "Ready" "to" "make" "something" "loud?" (Chinese: "准备好" "做点" "响亮的" "东西" "了吗？").
- Animation: `p3 = (scrollY − (section.offsetTop − 0.8·innerHeight)) / (0.8·innerHeight)`; word i opacity = `clamp(p3 × 5 − i + 0.4, 0.12, 1)`. Hover: none.
- Second part (scrolls over the sticky one): `relative h-screen overflow-hidden bg-blue` with frames: five centred rectangles `[width%, height%, alpha]` = `[92,74,.16] [78,60,.28] [64,46,.42] [50,32,.6] [38,20,.85]` (`left: 50 − w/2 %; top: 50 − h/2 %; background rgba(246,241,235,alpha)`), and a staircase of 4.17% × 6.67% squares at `[left%, top%]` `[76,0] [80,0] [84,0] [88,0] [80,6.7] [84,6.7] [88,6.7] [92,6.7] [88,13.3] [92,13.3] [96,13.3] [92,20] [96,20] [96,26.7]` with alpha `0.2 + (k % 4) × 0.15`. Centre label `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-cream px-3` with `<h2 className="whitespace-nowrap … text-blue">` (big sans headline classes) "Say hello".

12. The Footer (`<footer className="relative bg-cream">`):
- Animation: glyph colour cycle only. Hover: none.
- Blue band `relative h-[260px] bg-blue max-md:h-[120px]` with a pixel stair `absolute inset-x-0 bottom-0 h-[12.5vw]` (cream squares, rows `[[0..23 all], [0,3,5,9,11,13,15,18,20,23,2,21], [9,10,12,13,19]]`).
- Wedge area `relative h-[348px] max-md:h-[120px]` with `footer-wedge absolute right-0 top-0 h-[118px] w-[31%] bg-blue max-md:h-[48px]`.
- Wordmark `role="img" aria-label="Popkern" className="flex gap-[20px] px-[14px] max-md:gap-[6px]"`, letters P O P K E R N (`glyph flex-1`); letter i colour: `idx = (i − 3 + tick) mod 9` (use a positive modulo), `["text-blue","text-sun","text-ruby"][idx]` when idx < 3, otherwise `text-blue` (a sun / ruby pair walks across the word).
- Bottom row `mt-[17px] flex h-[450px] max-lg:h-auto max-lg:flex-col`:
  - Left `flex w-[432px] max-lg:w-auto`: credit strip `relative w-[100px] bg-blue max-md:w-[40px]` with `<p className="absolute bottom-4 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-mono text-[12px] uppercase tracking-[-0.24px] text-cream [writing-mode:vertical-rl]">` "Design by Popkern"; panel `relative flex flex-1 flex-col justify-end bg-blue` containing `footer-panel absolute inset-0 bg-cream` and `relative px-4 pb-4 pt-24`: label "Socials" (label classes, `text-[#757575]`), `<ul className="mt-1 text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-blue">` X / Behance / Instagram, divider `my-4 h-px bg-blue/20`, label "Email", link "hello@popkern.example" (body classes, `text-blue`), and `<p className="mt-3 font-mono text-[12px] uppercase tracking-[-0.24px] text-[#757575]">` "© 2026 Popkern Studio".
  - Right `<nav aria-label="Footer" className="grid flex-1 grid-cols-4 border-l border-t border-blue text-[24px] font-medium leading-[31.2px] tracking-[-0.24px] text-blue max-md:grid-cols-2">`, seven links `flex items-center justify-center border-b border-r border-blue max-lg:h-[96px]`: Home, Studio (`bg-blue text-cream`), Work, Pricing, Shop, Careers, Contact (`col-span-2`).

13. Language (EN / 中文):
- The switch sits in the fixed corner controls (section 5), visible at every width. Default `en`; the choice is stored in `localStorage.lang` (wrap reads/writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt text and aria-label goes through `t()`; brand, client and platform names (Popkern, Orchard Lane, Tidewell, Saltbox Hotel, Northfield Cycle Co., X, Behance, Instagram, the email) stay English. The closing headline uses its own Chinese word list (section 11). Update `document.title` ("Popkern — Brand & Web Studio") with `t()` too.
- The Chinese dictionary must be exactly this:
```json
{
  "Popkern — Brand & Web Studio": "Popkern —— 品牌与网站工作室",
  "Menu": "菜单",
  "Close": "关闭",
  "Home": "首页",
  "Studio": "工作室",
  "Work": "作品",
  "Pricing": "价格",
  "Shop": "商店",
  "Careers": "招聘",
  "Contact": "联系",
  "Get Popkern": "来点 Popkern",
  "Make Noise": "大声一点",
  "Sharper": "更锋利",
  "Be Seen": "被看见",
  "Go Brighter": "再亮一点",
  "Loud & Clear": "响亮清晰",
  "Independent brand & web studio": "独立品牌与网站工作室",
  "Kestrelmouth, Northland": "北境 · 凯斯特茅斯",
  "Port Orla": "奥拉港",
  "Booking spring 2027": "2027 春季档期开放",
  "Pop — the spark": "Pop —— 火花",
  "We begin with the feeling your brand has to spark: Trust. Want. Hurry. Belief.": "我们先想清楚品牌要点燃哪种情绪：信任、渴望、紧迫、相信。",
  "Kern — the system": "Kern —— 系统",
  "Type. Grids. Rules.": "字体、网格、规则。",
  "The framework sturdy enough to carry loud ideas.": "一套撑得起大胆想法的骨架。",
  "You bring the spark. We give it a shape, a sound and a stage nobody can scroll past.": "你带来火花，我们给它形状、声音，和一个让人停下滑动的舞台。",
  "About": "关于",
  "Popkern is a seven-person studio with a soft spot for loud work, building identities and websites for teams that punch above their size. We think every business deserves to be taken seriously, so from the first sketch to launch day we sweat each pixel until your brand looks ready for the bigger stage.": "Popkern 是一家七人工作室，偏爱响亮的作品，专为以小博大的团队做品牌识别和网站。我们相信每一门生意都值得被认真对待，所以从第一张草图到上线那天，我们把每个像素都磨到位，让你的品牌随时可以登上更大的舞台。",
  "Services 01": "服务 01",
  "Your always-on shopfront": "全天候营业的门面",
  "Website": "网站",
  "No-code sites built to grow with your business, giving you a fast, flexible home online without the engineering overhead.": "用无代码搭建、能跟着业务一起长大的网站：上线快、改起来灵活，不用背工程包袱。",
  "Services": "服务内容",
  "Design & build on a no-code stack": "无代码设计与开发",
  "Timeline": "周期",
  "4 – 7 week turnaround": "4–7 周交付",
  "From 3.6K": "3.6K 起",
  "See pricing": "查看价格",
  "Services 02": "服务 02",
  "Your visual voice": "你的视觉嗓音",
  "Branding": "品牌",
  "A first impression that matches the quality of what you sell and the size of what you are aiming for.": "让第一印象配得上你的产品品质，也配得上你想抵达的地方。",
  "Brand Strategy": "品牌策略",
  "Visual Identity": "视觉识别",
  "Naming": "命名",
  "Positioning": "定位",
  "Copywriting": "文案",
  "Art Direction": "艺术指导",
  "5 week turnaround": "5 周交付",
  "From 2.4K": "2.4K 起",
  "Recent": "近期",
  "(honestly)": "（说真的）",
  "Website design — Branding — Print": "网站设计 — 品牌 — 印刷",
  "Website design — Art direction": "网站设计 — 艺术指导",
  "Brand identity": "品牌识别",
  "In progress": "进行中",
  "Browse every project": "浏览全部项目",
  "Look like the leader": "看起来就像领跑者",
  "Considered design that makes a ten-person team read like an established name.": "用心的设计，让十人小团队看起来像一家老牌公司。",
  "Stories with a spine": "有骨架的故事",
  "Every business has a story worth hearing. We dig it out, sharpen it and shape it into words and visuals that make people lean in, remember you and come back for more.": "每门生意都有值得一听的故事。我们把它挖出来、磨锋利，变成让人凑近细看、记得住你、还会再回来的文字与画面。",
  "Prices on the label": "价格写在明处",
  "No guesswork and no surprise invoices. Our packages come with fixed prices tailored to the scope you need, so you always know what you are paying for before we start.": "不用猜，也没有意外账单。每个套餐都按你需要的范围定好固定价格，开工之前你就清楚钱花在哪里。",
  "Built to convert": "为转化而生",
  "Clients see an average 3.8× lift in enquiries within their first quarter. Win more work with design tuned to turn visits into conversations and sales.": "客户上线后的第一个季度，咨询量平均提升 3.8 倍。经过调校的设计把访问变成对话和成交，帮你拿下更多生意。",
  "Say hello": "打个招呼",
  "Design by Popkern": "Popkern 设计",
  "Socials": "社交",
  "Email": "邮箱",
  "© 2026 Popkern Studio": "© 2026 Popkern 工作室 版权所有",
  "Language": "语言",
  "Orchard Lane project": "Orchard Lane 项目",
  "Tidewell project": "Tidewell 项目",
  "Saltbox Hotel project": "Saltbox Hotel 项目",
  "Northfield Cycle Co. project": "Northfield Cycle Co. 项目",
  "Footer": "页脚"
}
```

14. Responsive Notes:
- No nav bar at any width; the language switch and the Menu tab stay fixed top-right.
- Below `md`: pills are hidden, labels wrap, h1 84px (smaller below 390px, so "Branding" stays inside its card), big headlines 38px, strip headlines 56px, service cells stack in one column (200px tall), work cards 520px, strips 640px, footer stacks with a 2-column link grid. Track heights below `md`: intro 2200px, work panel 2648px, strips 2560px, contact 200vh.
- Respect `prefers-reduced-motion`: animations and transitions off, no Lenis.

15. Design Constraints (do not deviate):
- Use exactly these colours and no others: #f6f1eb, #0443b5, #000000, #fbb833, #bd0000, #13a37f, #e6e2dc, #757575, and the three pill colours #f19be8, #ff6a3d, #b8dcd9 (pills only).
- Do not add box-shadows anywhere; depth comes only from overlapping flat panels.
- The pill words are the only rounded elements (88px radius). Every other box is square or cut diagonally with the clip-paths above; do not add rounded corners to cards, buttons, tags or images.
- Do not use gradients (no gradient backgrounds, text or overlays).
- The pixel serif is used only for the two service names and the work title; all other text is Inter, Geist Mono or Work Sans as listed.
- Do not add hover effects, scroll-reveal fades or sections, badges, icons or copy that are not listed above.
