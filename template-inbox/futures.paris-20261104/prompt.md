Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with a deep-violet festival site: a dot-cloud wordmark hero frame, offset grainy gradient blocks, uppercase heavy type, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Barlow for everything, Spectral for the thin serif accents, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Barlow:wght@400;700;900&family=Spectral:ital,wght@0,200;1,200&family=Noto+Sans+SC:wght@400;700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Barlow", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Spectral", "Noto Sans SC", ui-serif, Georgia, serif;
  --color-page: #180b51;
  --color-ink: #0f0e0d;
  --color-night: #08031f;
  --color-bar: #100f14;
  --color-signal: #ef2521;
  --color-coral: #f2545b;
  --color-cream: #fef6df;
}
html, body { overflow-x: clip; }
html { background: #180b51; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { background: #180b51; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
.vertical { writing-mode: vertical-rl; }
```

2. Custom CSS Effects. Add this exact CSS to `index.css`:

2a. The "grain" overlay (every colour panel gets it; children that must sit above the noise use `relative z-[2]`):
```css
.grain { position: relative; isolation: isolate; }
.grain::after { content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: .5; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.2 -0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
```

2b. The "glow" blobs (absolute divs inside an `overflow-hidden` panel; position and size are given per section):
```css
.glow { position: absolute; pointer-events: none; filter: blur(40px); }
.glow-red { background: radial-gradient(closest-side, #ff0a0a 0%, rgba(228, 9, 7, .75) 45%, rgba(228, 9, 7, 0) 100%); }
.glow-coral { background: radial-gradient(closest-side, #ff8a93 0%, #f2545b 40%, rgba(242, 84, 91, 0) 100%); }
.glow-violet { background: radial-gradient(closest-side, #5b1fd1 0%, rgba(58, 0, 144, .8) 50%, rgba(58, 0, 144, 0) 100%); }
.drift { animation: drift 18s ease-in-out infinite alternate; }
@keyframes drift { from { transform: translate(0, 0) scale(1); } to { transform: translate(40px, -30px) scale(1.12); } }
```

2c. The "btn-sweep" hover (the only button style on the page):
```css
.btn-sweep { position: relative; isolation: isolate; overflow: hidden; }
.btn-sweep::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #ffffff; transform: scaleX(0); transform-origin: left center; transition: transform .5s cubic-bezier(0.19, 1, 0.22, 1); }
.btn-sweep:hover::before, .btn-sweep:focus-visible::before { transform: scaleX(1); }
```

2d. Dot fields, badge and loops:
```css
.float-a { animation: float-a 7s ease-in-out infinite alternate; }
.float-b { animation: float-b 9s ease-in-out infinite alternate; }
.float-c { animation: float-c 11s ease-in-out infinite alternate; }
@keyframes float-a { to { transform: translate(6px, -10px); } }
@keyframes float-b { to { transform: translate(-8px, 6px); } }
@keyframes float-c { to { transform: translate(5px, 8px); } }
.spin-120 { animation: spin 120s linear infinite; }
.spin-90 { animation: spin 90s linear infinite; }
.spin-24 { animation: spin 24s linear infinite; transform-origin: 100px 100px; }
@keyframes spin { to { transform: rotate(360deg); } }
.wink { animation: wink 4s ease-in-out infinite; }
@keyframes wink { 0%, 45% { opacity: 1; } 55%, 90% { opacity: .2; } 100% { opacity: 1; } }
.blob-morph { background: radial-gradient(60% 60% at 50% 45%, #3a0090 0%, #3a0090 55%, rgba(58, 0, 144, 0) 100%); border-radius: 46% 54% 52% 48% / 55% 45% 55% 45%; animation: morph 14s ease-in-out infinite alternate; }
@keyframes morph { to { border-radius: 58% 42% 44% 56% / 46% 58% 42% 54%; transform: translate(20px, 14px); } }
.lang-btn[aria-pressed="true"] { background: #ffffff; color: #08031f; }
@media (prefers-reduced-motion: reduce) {
  .drift, .float-a, .float-b, .float-c, .spin-120, .spin-90, .spin-24, .wink, .blob-morph { animation: none !important; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `LangProvider` (section 17). Inside it render, in this order: the Header, the fixed scroll Nav, the Mobile Menu (only while open), then `<main id="top" className="relative">`.
- Background: the page colour is `#180b51` from `index.css`. No background images or videos. The colour comes from the glow panels inside the sections.
- The first child of `<main>` is a decorative line layer: `<svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1440 7700" preserveAspectRatio="none" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1">` containing these exact paths, each with `vectorEffect="non-scaling-stroke"`:
  `M210 0 C 260 80, 300 140, 340 200` · `M0 140 C 60 150, 90 190, 100 200` · `M650 860 C 700 1150, 640 1400, 720 1650` · `M930 860 C 920 1100, 960 1350, 1000 1650` · `M1250 860 C 1270 1050, 1350 1200, 1440 1280` · `M380 1350 C 430 1450, 460 1520, 480 1600` · `M1340 2120 L 1440 2060` · `M1340 2200 L 1440 2150` · `M0 5880 C 120 5860, 200 5900, 280 5960` · `M0 6010 C 180 5980, 260 6080, 330 6360` · `M710 6380 C 690 6560, 760 6700, 900 6720 C 1100 6740, 1300 6680, 1410 6570` · `M970 6380 C 960 6560, 1000 6650, 1060 6670 C 1200 6680, 1330 6630, 1420 6530` · `M0 6460 C 120 6560, 300 6700, 500 6820`.

4. Content Wrapper:
`<main>` holds these blocks as direct children, top to bottom with no gaps unless stated: Hero frame, Intro, Recap still, On Tour, Themes + Programme, White band, News, Newsletter label strip, Newsletter, Partners, Footer. Sections are full width; their content aligns to a centred 1240px frame (x100–1340 at 1440px) or to a centred `max-w-[1110px] px-[30px]` container (content edge x195 at 1440px). Colour panels bleed to one viewport edge with `calc(50% ± n)` offsets.

5. Dot fields (shared code, put it at the top of `App.tsx`):
```ts
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type Dot = { x: number; y: number; r: number; g: number };
const GLYPHS: Record<string, string[]> = {
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  F: ["11111", "10000", "10000", "11110", "10000", "10000", "10000"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  W: ["10001", "10001", "10101", "10101", "10101", "10101", "01010"],
  ".": ["00", "00", "00", "00", "00", "11", "11"],
};
// Wordmark: 1240×800 box, cell 24px, origin (236, 208); line "AFTER" at col 0 row 0, line ".NOW" at col 12 row 9; glyph advance = glyph width + 1.
function wordmarkDots() {
  const r = rng(20261104), cell = 24, ox = 236, oy = 208;
  const letters: Dot[] = [];
  for (const line of [{ text: "AFTER", col: 0, row: 0 }, { text: ".NOW", col: 12, row: 9 }]) {
    let col = line.col;
    for (const ch of line.text) {
      const g = GLYPHS[ch];
      g.forEach((bits, gy) => [...bits].forEach((b, gx) => {
        if (b !== "1") return;
        letters.push({ x: ox + (col + gx + 0.5) * cell + (r() - 0.5) * cell * 0.3, y: oy + (line.row + gy + 0.5) * cell + (r() - 0.5) * cell * 0.3, r: cell * (0.34 + r() * 0.2), g: 0 });
      }));
      col += g[0].length + 1;
    }
  }
  const halo: Dot[] = [];
  for (let i = 0; i < 140; i++) {
    const a = r() * Math.PI * 2, k = 1 + r() * 0.3;
    halo.push({ x: 620 + Math.cos(a) * 440 * k, y: 400 + Math.sin(a) * 300 * k, r: 6 + r() * 9, g: i % 3 });
  }
  return { letters, halo };
}
// Themes sphere: 999×787 box.
function sphereDots() {
  const r = rng(7), out: Dot[] = [];
  for (let i = 0; i < 170; i++) {
    const a = r() * Math.PI * 2, d = 290 * Math.sqrt(r());
    out.push({ x: 500 + Math.cos(a) * d, y: 393 + Math.sin(a) * d * 0.95, r: 8 + r() * 9, g: i % 3 });
  }
  return out;
}
// Programme card 3 ring: 630×374 box.
function ringDots() {
  const r = rng(11), out: Dot[] = [];
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2 + (r() - 0.5) * 0.15, rr = 140 + (r() - 0.5) * 40;
    out.push({ x: 315 + Math.cos(a) * rr, y: 187 + Math.sin(a) * rr * 0.9, r: 9 + r() * 8, g: i % 3 });
  }
  return out;
}
```
Render rule for a dot list inside an `<svg>`: three `<g>` groups with classes `float-a`, `float-b`, `float-c` holding the dots whose `g` is 0, 1, 2; each dot is `<circle cx cy r fill="#ffffff" />` with values rounded to 1 decimal. Wordmark letters are one plain `<g>` (no float). Compute all lists once at module level.

6. The Header (`<header>`), absolute on desktop, fixed bar on mobile:
- Container: `fixed inset-x-0 top-0 z-50 h-14 bg-page lg:absolute lg:z-[5] lg:h-[428px] lg:bg-transparent`
- Animation: no entrance. The panel glows marked `drift` loop (2b). No hover effects on header links.
- Content:
  - `<h1 className="sr-only">Afternow — festival of digital and sustainable innovation</h1>`
  - Mobile bar (`relative flex h-14 items-center justify-between lg:hidden`):
    - Menu button: `<button type="button" aria-expanded={open} aria-controls="mobile-menu" className="ml-[20px] flex size-11 items-center justify-center text-white">` with `<span className="sr-only">Menu</span>` and lucide `Menu` (size 30, strokeWidth 1.5). Opens the Mobile Menu.
    - Right block: `grain relative flex h-14 w-[58%] items-center justify-end gap-[12px] overflow-hidden bg-ink pr-[12px]` with two glows: `glow glow-coral -left-[40px] -top-[60px] h-[160px] w-[200px]` and `glow glow-violet left-[90px] top-[10px] h-[120px] w-[160px]`; then, in `relative z-[2] flex items-center gap-[12px]`: a link `aria-label="My agenda"` holding the plus circle (`flex size-[21px] items-center justify-center rounded-full bg-white text-signal`, lucide `Plus` size 13 strokeWidth 3), a link "Tickets" (`flex items-center gap-[6px] text-[12px] font-black uppercase`, lucide `Ticket` size 16 before the text), and the Language switch.
  - Desktop gradient panel: `grain pointer-events-none absolute inset-y-0 left-[calc(50%+112px)] right-0 hidden overflow-hidden bg-ink lg:block` with glows `glow glow-coral drift -left-[80px] -top-[140px] h-[360px] w-[520px]`, `glow glow-red drift left-[180px] top-[140px] h-[340px] w-[460px]`, `glow glow-violet left-[60px] top-[260px] h-[260px] w-[360px]`.
  - Desktop utility bar: `relative z-[2] hidden h-[60px] items-center justify-end lg:flex lg:px-[max(30px,calc(50%-620px))]`:
    - "My agenda" link: `mr-[35px] flex items-center gap-[5px] text-[12px] font-black uppercase` with the same plus circle before the text.
    - `<nav aria-label="Festival links" className="flex items-center gap-x-[14px]">` links (`text-[12px] font-black uppercase`): 10 years!, Afternow On Tour, Afternow Fringe, Journal, Contact.
    - Language switch with `ml-[24px]`.
  - Vertical date: `<div className="vertical absolute right-[max(30px,calc(50%-670px))] top-[279px] z-[2] hidden whitespace-nowrap text-[16px] font-black uppercase leading-none lg:block">18 — 19 Sept 2027 · The Foundry Hall · Calder Bay</div>`

7. The fixed scroll Nav (`<nav aria-label="Main navigation">`, desktop only):
- Container: `fixed inset-x-0 top-0 z-40 hidden h-20 bg-bar transition-transform duration-500 ease-[cubic-bezier(0.755,0.05,0.855,0.06)] lg:block` plus `-translate-y-full` while `window.scrollY <= 400` and `translate-y-0` after (scroll listener, passive).
- Content: a gradient strip `grain pointer-events-none absolute inset-y-0 left-0 w-[calc(50%-120px)] overflow-hidden` with `glow glow-coral left-[40%] -top-[60px] h-[200px] w-[340px]` and `glow glow-violet left-[10%] top-[20px] h-[140px] w-[300px]`; then a row `relative z-[2] flex h-20 items-center lg:px-[max(30px,calc(50%-620px))]`:
  - Logo link `href="#top" aria-label="Afternow home" className="mr-[60px] block text-[22px] font-black uppercase leading-[0.95]"`: `<span className="block">After</span><span className="block pl-[46px]">.now</span>`
  - Links `flex gap-x-[29px] text-[12px] font-black uppercase`: Programme, Getting here, About.
  - Right: `ml-auto flex items-center gap-[24px]`: the "My agenda" link (plus circle + text, `flex items-center gap-[5px] text-[12px] font-black uppercase`) and the Language switch.

8. The Mobile Menu (`<div id="mobile-menu">`, only rendered while open, below `lg`):
- Container: `fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night px-[25px] pb-[40px] pt-[6px] lg:hidden`
- Animation: `initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, ease: "linear" }}`
- Content: close button `<button type="button" className="flex size-11 items-center justify-start">` with `<span className="sr-only">Close menu</span>` and lucide `X` (size 30, strokeWidth 1.5); `<nav aria-label="Mobile navigation" className="mt-[32px] flex flex-col gap-[18px] text-[24px] font-black uppercase leading-[1.05]">` links: Programme, Getting here, About, 10 years!, Afternow On Tour, Afternow Fringe, Journal, Contact (each closes the menu); then the "My agenda" link with plus circle (`mt-[40px] flex items-center gap-[8px] text-[12px] font-black uppercase`). Escape key also closes it.

9. The Hero frame (first child of `<main>` after the svg):
- Container: `relative z-10 mx-[25px] mt-[53px] h-[440px] lg:mx-auto lg:mt-[60px] lg:h-[800px] lg:max-w-[1240px]`
- Animation: no entrance; dot halo floats and orbits, badge ring spins (2d). No hover.
- Content:
  - Background: `grain absolute inset-0 overflow-hidden bg-black` with glows `glow glow-red drift left-[-12%] top-[40%] h-[75%] w-[50%]`, `glow glow-red left-[30%] top-[-15%] h-[70%] w-[50%]`, `glow glow-violet drift left-[60%] top-[25%] h-[80%] w-[45%]`, `glow glow-coral left-[84%] top-[15%] h-[55%] w-[28%]`, `glow glow-violet left-[38%] top-[78%] h-[40%] w-[30%]`.
  - In-frame nav: `<nav aria-label="Primary" className="absolute left-[20px] top-[20px] z-20 hidden gap-x-[14px] lg:flex">` links (`px-[10px] py-[3px] text-[16px] font-black uppercase`): Programme, Getting here, About.
  - Wordmark: `<svg viewBox="0 0 1240 800" className="absolute inset-0 z-10 h-full w-full" role="img" aria-label="Afternow">` with the halo (from `wordmarkDots().halo`) inside `<g className="spin-120" style={{ transformOrigin: "620px 400px" }}>` using the float groups, then the letters `<g>`.
  - Badge: `<svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -bottom-[50px] -right-[6px] z-20 size-[110px] lg:-bottom-[110px] lg:right-[75px] lg:size-[200px]">` with `<defs><path id="ring" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>`, `<g className="spin-24"><text fill="#ffffff" fontSize="25" fontWeight="900" fontFamily="Barlow, 'Noto Sans SC', sans-serif"><textPath href="#ring" textLength="470" lengthAdjust="spacing">10 YEARS · 10 YEARS · 10 YEARS ·</textPath></text></g>` and `<text x="100" y="128" textAnchor="middle" fill="#fef6df" fontSize="84" fontWeight="900" fontStyle="italic" fontFamily="Barlow, sans-serif">10</text>`.

10. The Intro (`<div>`):
- Container: `relative lg:h-[688px]`
- Animation: none (no entrance, no scroll reveal). Button hover = btn-sweep.
- Content:
  - Desktop dark panel (starts behind the hero): `grain absolute left-0 top-[-660px] hidden h-[1148px] w-[calc(50%-240px)] overflow-hidden bg-ink lg:block` with glows `glow glow-red -left-[120px] top-[60px] h-[520px] w-[300px]`, `glow glow-violet -left-[40px] top-[700px] h-[380px] w-[380px]`, `glow glow-coral -left-[160px] top-[600px] h-[420px] w-[420px]`.
  - Row: `relative mx-auto flex max-w-[1240px] flex-col px-[30px] pb-[60px] pt-[80px] lg:flex-row lg:px-0 lg:pb-0 lg:pt-[65px]`
  - Left column `relative lg:w-[470px] lg:shrink-0`:
    - Mobile-only panel: `grain absolute -left-[30px] -right-[30px] -top-[100px] bottom-[-30px] overflow-hidden bg-ink lg:hidden` with `glow glow-coral -left-[60px] top-[40px] h-[220px] w-[260px]` and `glow glow-violet left-[120px] top-[120px] h-[200px] w-[260px]`.
    - `<h2 className="display relative z-[2] text-[16px] font-black uppercase leading-[1.172] lg:w-[280px] lg:text-[36px]">The festival of digital and sustainable innovation</h2>`
    - Social row `relative z-[2] mt-[28px] flex w-fit gap-[16px] lg:mt-[195px]`: links with aria-labels YouTube, Twitter, Facebook, Instagram, each holding an inline stroke icon (current lucide-react no longer ships brand icons, so draw them): `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">` with these exact inner elements —
      - YouTube: `<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" /><path d="m10 15 5-3-5-3z" />`
      - Twitter: `<path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />`
      - Facebook: `<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />`
      - Instagram: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />`
  - Right column `relative mt-[60px] lg:mt-0 lg:w-[620px]`:
    - `<h3 className="text-[16px] font-black uppercase leading-[1.055] lg:text-[24px]">Thank you all!</h3>`
    - `<p className="mt-[10px] font-serif text-[18px] font-extralight leading-[1] lg:text-[26px] lg:leading-[0.8]">A full house for Afternow 2026!</p>`
    - `<p className="mt-[30px] text-[14px] leading-[1.523] lg:mt-[49px] lg:text-[16px]">A huge thank-you to every visitor, exhibitor and partner who made this tenth edition a success. See you very soon to keep exploring the future of digital and sustainable innovation, here and on tour!</p>`
    - Button `<a href="#news" className="btn-sweep mt-[30px] inline-flex h-12 items-center border-2 border-white px-[36px] text-[12px] font-bold uppercase transition-colors duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:text-night lg:mt-[49px] lg:text-[14px]">All our news</a>`

11. The Recap still (`<div>`):
- Container: `relative mx-[25px] h-[219px] bg-black lg:mx-auto lg:h-[698px] lg:max-w-[1240px]`
- Animation: scroll reveal on the image and the play link: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.3, ease: "linear" }}`. No hover.
- Content:
  - `<motion.img src="https://picsum.photos/id/158/1240/698" alt="Festival crowd under white stage lights" className="absolute inset-0 h-full w-full object-cover" />` (must be exactly this URL)
  - `<motion.a href="#recap" className="absolute left-1/2 top-1/2 flex size-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white lg:size-[134px]">` with `<span className="sr-only">Watch the 2026 recap</span>` and lucide `Play` (size 44 on desktop / 24 on mobile via `className="ml-[5px] size-6 lg:size-11"`, strokeWidth 1.25).

12. The On Tour block (`<div>`):
- Container: `relative bg-night lg:h-[843px]`
- Animation: none; button hover = btn-sweep.
- Content:
  - Left violet panel: `absolute left-0 top-0 hidden h-[751px] w-[calc(50%-249px)] bg-page lg:block`
  - Right panel: `grain absolute inset-y-0 left-[calc(50%-249px)] right-0 hidden overflow-hidden bg-ink lg:block` with glows `glow glow-red -left-[60px] -top-[120px] h-[520px] w-[640px]`, `glow glow-red left-[120px] top-[200px] h-[300px] w-[360px]`, `glow glow-violet left-[520px] top-[520px] h-[420px] w-[520px]`, `glow glow-coral left-[640px] top-[640px] h-[300px] w-[360px]`, `glow glow-violet -left-[80px] top-[640px] h-[260px] w-[420px]`.
  - Mobile panel: `grain absolute inset-0 overflow-hidden bg-ink lg:hidden` with `glow glow-red -left-[80px] top-[40px] h-[320px] w-[360px]` and `glow glow-violet left-[160px] top-[520px] h-[320px] w-[320px]`.
  - Row: `relative z-[2] mx-auto flex max-w-[1110px] flex-col gap-[30px] px-[30px] py-[60px] lg:h-full lg:flex-row lg:gap-[75px] lg:py-0 lg:pt-[170px]`
    - `<h2 className="display text-[24px] font-black uppercase leading-none lg:w-[450px] lg:shrink-0 lg:text-[67px]">See you at Afternow On Tour 2027.</h2>`
    - Text column `text-[14px] leading-[1.523] lg:w-[350px] lg:text-[16px]`:
      - `<p>`Free and open to all, Afternow is the festival of digital and sustainable innovation. Convinced that the ecological transition is the next horizon for technology, Afternow gives a voice to every innovator working for the common good.`</p>`
      - `<p className="mt-[25px]">`Since 2019, Afternow has travelled to meet the cities that innovate with Afternow On Tour.`</p>`
      - `<p className="mt-[25px] font-bold">`Next stop: Port Ellery!`</p>`
      - `<p className="mt-[25px]">`Join the third Afternow On Tour in Port Ellery on 9 & 10 October 2027. Meet the founders and makers rethinking their cities, and imagine with them the future of inclusive, sustainable neighbourhoods.`</p>`
      - Button (same classes as the Intro button, `mt-[40px] lg:mt-[60px]` instead of its margins): "Discover Afternow On Tour", `href="#tour"`.

13. Themes + Programme (one `<div>` wrapper):
- Container: `relative bg-night lg:-mt-[22px]`
- Animation: each programme card: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ opacity: { duration: 0.2, ease: "linear" }, default: { duration: 1.6, ease: "easeInOut" } }}`. Theme links, labels: none. No hover effects.
- Content, in this order:
  - Sphere (desktop): `pointer-events-none absolute left-[calc(50%-444px)] top-0 hidden h-[787px] w-[999px] lg:block` containing `<svg viewBox="0 0 999 787" className="h-full w-full" aria-hidden="true">` with `sphereDots()` inside `<g className="spin-90" style={{ transformOrigin: "500px 393px" }}>` using the float groups.
  - Right strip: `absolute right-0 top-0 hidden h-[787px] w-[calc(50%-620px)] bg-page lg:block`
  - Programme panel: `grain pointer-events-none absolute bottom-0 left-[calc(50%-249px)] right-0 hidden h-[1422px] overflow-hidden bg-ink lg:block` with glows `glow glow-red left-[240px] top-[120px] h-[760px] w-[700px]`, `glow glow-red left-[420px] top-[360px] h-[360px] w-[380px]`, `glow glow-coral left-[560px] top-[880px] h-[420px] w-[520px]`, `glow glow-violet left-[300px] top-[940px] h-[380px] w-[480px]`, `glow glow-coral -left-[60px] top-[1220px] h-[260px] w-[420px]`.
  - White corner: `absolute bottom-0 left-0 hidden h-[500px] w-[calc(50%-249px)] bg-white lg:block`
  - Themes column: `relative px-[30px] pb-[40px] pt-[60px] lg:ml-[max(30px,calc(50%-525px))] lg:h-[787px] lg:w-[420px] lg:px-0 lg:pb-0 lg:pt-0`:
    - `<h2 className="text-[16px] font-black uppercase leading-[1.055] lg:text-[24px]">Themes</h2>`
    - `<ul className="mt-[30px] flex flex-col gap-[20px] lg:mt-[164px] lg:gap-[27px]">` items `<a className="block text-[24px] font-black uppercase leading-[1.15] lg:w-[260px] lg:text-[36px]">`: Sustainable cities, Open cultures, Tech care, Learning societies.
    - Mobile sphere: `<svg viewBox="0 0 999 787" className="mt-[30px] h-[250px] w-full lg:hidden" aria-hidden="true">` with the same sphere groups.
  - Programme header: `relative px-[30px] pt-[40px] lg:ml-[max(30px,calc(50%-525px))] lg:flex lg:h-[160px] lg:w-[630px] lg:items-start lg:px-0 lg:pt-[70px]`:
    - Coral band (desktop): `grain absolute left-[276px] top-0 hidden h-[160px] w-[354px] overflow-hidden bg-coral lg:block` with `glow glow-violet left-[160px] -top-[40px] h-[240px] w-[300px]` and `glow glow-coral -left-[40px] top-[60px] h-[160px] w-[200px]`.
    - `<h2 className="relative z-[2] text-[16px] font-black uppercase leading-[1.055] lg:w-[276px] lg:shrink-0 lg:text-[24px]">Programme</h2>`
    - `<a href="#programme" className="relative z-[2] mt-[14px] inline-block text-[12px] font-black uppercase underline underline-offset-2 lg:ml-[104px] lg:mt-[5px]">Full programme</a>`
    - Shuffle button: `<button type="button" aria-label="Shuffle the programme" className="relative z-[2] ml-auto hidden size-[36px] items-center justify-center border-2 border-white lg:-mt-[6px] lg:flex">` with lucide `RefreshCw` (size 18). Clicking rotates the card order by one (last card moves to the top).
  - Cards list: `relative flex flex-col gap-[10px] px-[30px] pb-[60px] pt-[30px] lg:mx-auto lg:max-w-[1110px] lg:pb-[120px] lg:pt-0`; each card is a `motion.a` with `className="relative block lg:flex lg:h-[374px] lg:items-start"`:
    - Media box `relative h-[200px] w-full overflow-hidden bg-night lg:h-[374px] lg:w-[630px] lg:shrink-0` with `<img className="h-full w-full object-cover" loading="lazy">`
    - Text `relative bg-ink px-[25px] pb-[30px] pt-[25px] lg:ml-[100px] lg:w-[320px] lg:bg-transparent lg:px-0 lg:pb-0 lg:pt-[35px]`: `<h3 className="text-[16px] font-black uppercase leading-[1.15] lg:text-[36px]">`, `<p className="mt-[16px] text-[14px] leading-[1.523] lg:mt-[25px] lg:text-[16px]">`, `<span className="mt-[24px] inline-block text-[12px] font-black uppercase lg:mt-[42px]">`.
    - Card 1: image `https://picsum.photos/id/758/630/374` (alt "Close-up of a woven wool blanket in pink and teal"), "Woven Signals", "Please touch! Woven Signals explores new ways of telling stories through contemporary textile. Discover Threads 2026, a series of relics found during a…", "> Find out more".
    - Card 2: image `https://picsum.photos/id/1027/630/374` (alt "Portrait of a woman with curly hair"), "Mara Lindqvist", "Researcher, architect and delegate to the regional council for education, she founded the Open Ground Award in 2014, which each year rewards five…", "> See her talk".
    - Card 3: no image; the media box holds `glow glow-red -inset-[10%]` and `<svg viewBox="0 0 630 374" className="absolute inset-0 h-full w-full" aria-hidden="true">` with `ringDots()` in float groups; "The Idea Crossroads", "Afternow gives you the floor — take it! This year Afternow puts civic action at the heart of its programme. Find The Idea Crossroads in the demo gallery, to…", "> Find out more".
    - All image URLs must be exactly these.

14. White band, News, Newsletter:
- White band: `<div aria-hidden="true" className="h-[140px] bg-white lg:h-[210px]" />`
- News `<div id="news">`:
  - Container: `relative z-[1] lg:h-[877px]` (sits above the newsletter blob)
  - Animation: image boxes use the programme-card reveal; the two text blocks use `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.3, ease: "linear" }}`. No hover.
  - Content:
    - White panel `absolute inset-x-0 top-0 h-[90px] bg-white lg:h-[292px]`; dark panel `grain absolute inset-y-0 left-[calc(50%-234px)] right-0 hidden overflow-hidden bg-ink lg:block` with glows `glow glow-violet left-[160px] -top-[60px] h-[240px] w-[640px]`, `glow glow-coral left-[300px] -top-[80px] h-[260px] w-[420px]`, `glow glow-red left-[40px] top-[520px] h-[420px] w-[620px]`, `glow glow-violet -left-[60px] top-[760px] h-[220px] w-[380px]`, `glow glow-coral -left-[20px] top-[800px] h-[160px] w-[240px]`; mobile panel `grain absolute inset-x-0 bottom-0 top-[90px] overflow-hidden bg-ink lg:hidden` with `glow glow-red -left-[60px] top-[300px] h-[360px] w-[360px]`.
    - Header `relative mx-auto block max-w-[1240px] px-[30px] pt-[30px] lg:flex lg:h-[160px] lg:items-baseline lg:px-[100px] lg:pt-[70px]`: `<h2 className="text-[16px] font-black uppercase leading-[1.055] text-night lg:w-[380px] lg:text-[24px]">News</h2>` and `<a href="#journal" className="mt-[6px] inline-block text-[12px] font-black uppercase text-night underline underline-offset-2 lg:mt-0 lg:text-white">All news</a>`.
    - Cards `relative mt-[50px] flow-root lg:mt-0 lg:pl-[max(0px,calc(50%-520px))]`; each `<article className="relative lg:float-left lg:w-[min(620px,50%)]">`: media `motion.div` `relative h-[220px] overflow-hidden bg-night lg:h-[368px]` with `<img className="h-full w-full object-cover" loading="lazy">`; text `motion.div` `relative px-[30px] pb-[50px] pt-[30px] lg:h-[349px] lg:px-[90px] lg:pb-0 lg:pt-[42px]`: date `<span className="font-serif text-[16px] font-extralight italic leading-[1.5]">`, `<h3 className="mt-[9px] text-[16px] font-black uppercase leading-[1.25] lg:h-[120px] lg:text-[24px]">`, link `<a className="mt-[17px] inline-block text-[12px] font-black uppercase underline underline-offset-2">> Read</a>`.
      - Card 1: `https://picsum.photos/id/1078/620/368` (alt "Office tower windows lit at night"), "25.07.2026", "Afternow: the 2026 impact report in one page".
      - Card 2: `https://picsum.photos/id/1026/620/368` (alt "Rail yard at sunset"), "04.07.2026", "The regional rail network goes zero-waste".
- Newsletter label strip:
  - Container: `relative z-10 h-[90px] lg:-mb-[100px] lg:h-[131px]` with inner `mx-auto h-full max-w-[1110px] px-[30px]`
  - Animation: the h2 has class `wink` (2d).
  - Content: `<h2 className="wink pt-[50px] text-[16px] font-black uppercase leading-[1.06] lg:w-[220px] lg:pt-[80px] lg:text-[24px]">Live from the festival</h2>`
- Newsletter `<div id="newsletter">`:
  - Container: `relative pb-[60px] lg:h-[457px] lg:pb-0`
  - Animation: the blob reveals with `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "linear" }}` and morphs (2d). Submit button hover = btn-sweep.
  - Content:
    - Blob `motion.div` `blob-morph grain pointer-events-none absolute left-[calc(50%-675px)] top-[-192px] hidden h-[659px] w-[578px] overflow-hidden lg:block` containing `glow glow-violet left-[170px] top-[150px] h-[280px] w-[285px]`.
    - Inner `relative z-[2] mx-auto max-w-[1110px] px-[30px]`:
      - `<h3 className="display text-[24px] font-black uppercase leading-[1.17] lg:w-[300px] lg:text-[36px]"><span className="block">The latest</span><span className="block lg:mt-[58px]">Afternow news</span></h3>`
      - `<p className="mt-[20px] text-[14px] leading-[1.523] lg:w-[300px] lg:text-[16px]">Sign up to the Afternow newsletter so you don't miss a thing about the 2027 edition.</p>`
      - Form `mt-[30px] flex max-w-[500px] lg:mt-[50px]` (submit is prevented and the input is cleared): `<input type="email" required aria-label="Email address" placeholder="My email address…" className="h-14 min-w-0 flex-1 border-2 border-white bg-transparent px-[26px] text-[14px] font-bold text-white placeholder:text-white/70 focus:outline-none lg:w-[350px] lg:flex-none" />` and `<button type="submit" className="btn-sweep h-14 w-[100px] shrink-0 border-2 border-l-0 border-white text-[12px] font-bold uppercase transition-colors duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:text-night lg:w-[150px] lg:text-[14px]">Sign me up</button>`

15. Partners and Footer:
- Partners: Container `relative bg-night px-[30px] py-[60px] lg:h-[637px] lg:px-0 lg:py-0`; inner `mx-auto max-w-[1110px] lg:px-[30px] lg:pt-[70px]`. Animation: none.
  - Organiser row `flex flex-col gap-[24px] border-b border-white pb-[30px] lg:flex-row lg:items-center lg:gap-0 lg:pb-0`: left cell `lg:w-[286px] lg:shrink-0 lg:border-r lg:border-white lg:py-[25px]` holding `<div className="flex h-[72px] w-[205px] items-center justify-center bg-signal text-[26px] font-black lowercase tracking-[-0.02em] lg:ml-[20px]">Northwind Lab</div>`; then `<p className="text-[16px] font-black uppercase leading-[1.04] lg:ml-[72px] lg:w-[680px] lg:text-[24px]">Afternow is organised by Northwind Lab with the essential support of the Calder Bay Region, the City of Calder Bay and the National Design Trust</p>`.
  - Logo row 1 `mt-[50px] flex flex-col items-start gap-[18px] lg:mt-[70px] lg:flex-row lg:items-center lg:justify-between lg:px-[20px]`: `<span className="text-[26px] font-black text-signal">✶ Calder Region</span>`, `<span className="text-[26px] font-bold uppercase tracking-[0.04em]">City of Calder</span>`, `<span className="text-[22px] font-black uppercase leading-[0.9]">Smart<br />Weeks</span>`, `<span className="text-[22px] font-normal uppercase tracking-[0.06em]">National Design Trust</span>`.
  - Logo row 2 `mt-[30px] flex flex-col items-start gap-[18px] lg:mt-[50px] lg:flex-row lg:items-center lg:justify-center lg:gap-[40px]`: spans (`text-[20px]`) "Globex" (`font-black`), "Lumen" (`font-bold uppercase tracking-[0.2em] text-coral`), "Orbitel" (`bg-[#ff7900] px-[8px] py-[4px] font-bold text-white`), "Wave.tv" (`font-bold`), "24 Hours" (`font-black uppercase`), "Radio Field" (`border-2 border-white px-[8px] py-[2px] font-bold`).
  - `<a href="#partners" className="mt-[50px] inline-block text-[12px] font-black uppercase underline underline-offset-2">All our partners</a>`
- Footer `<footer className="bg-signal px-[30px] py-[40px] lg:h-[181px] lg:px-0 lg:py-0">`, inner `mx-auto flex max-w-[1110px] flex-col gap-[24px] lg:flex-row lg:items-start lg:px-[30px] lg:pt-[45px]`:
  - Left `lg:w-[298px] lg:shrink-0`: `<a href="#top" className="block text-[26px] font-black uppercase leading-none">Afternow</a>` and a row `mt-[12px] flex items-center gap-[5px]` with `<span className="mr-[4px] text-[12px] font-black uppercase">Get the app</span>` and two links `flex size-[35px] items-center justify-center border-2 border-white` (aria-labels "Android app" with lucide `Play` size 14, "iOS app" with lucide `Smartphone` size 14).
  - `<nav aria-label="Footer" className="flex flex-wrap gap-x-[19px] gap-y-[10px] text-[12px] font-black uppercase lg:mt-[24px]">`: Press, Archives, Newsletter, Our partners, Privacy policy, Legal notice.

16. Responsive Notes:
- Below `lg` (1024px): header becomes the fixed 56px mobile bar, the fixed scroll Nav and the line svg are hidden, every row stacks to one column, panels switch to the mobile panels listed above, the news cards stack, logo rows become columns.
- Type below `lg`: intro h2 16px, On Tour h2 24px, h3 16px, theme links 24px, body 14px, buttons 12px.
- `prefers-reduced-motion`: loops stop (2d); wrap the app in `<MotionConfig reducedMotion="user">` so reveals render visible.

17. Language (EN / 中文):
- The page defaults to English. A Language switch sits in the desktop utility bar, in the fixed scroll Nav and in the mobile bar: `<div role="group" aria-label="Language" className="flex border-2 border-white">` with two `<button type="button" data-lang="en|zh" aria-pressed={…} className="lang-btn h-[24px] px-[7px] text-[13px] font-bold uppercase leading-none">` labelled `EN` and `中文` (the pressed one is white with `#08031f` text via `.lang-btn[aria-pressed="true"]`).
- `LangContext` holds `{ lang, setLang }`; read `localStorage.lang` on mount and write it on change (both inside try/catch); set `document.documentElement.lang` to `en` / `zh-CN` and `document.title` to `Afternow — Digital & Sustainable Innovation Festival` / `Afternow：数字与可持续创新节`.
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `aria-label` and `placeholder` goes through `t()`. Brand and person names stay English (Afternow, Northwind Lab, Mara Lindqvist, Port Ellery, Calder Bay and the partner wordmarks).
- `ZH` must be exactly this:
```json
{
  "Afternow — festival of digital and sustainable innovation": "Afternow：数字与可持续创新节",
  "My agenda": "我的日程",
  "10 years!": "十周年！",
  "Afternow On Tour": "Afternow 巡回站",
  "Afternow Fringe": "Afternow 外围场",
  "Journal": "日志",
  "Contact": "联系我们",
  "Programme": "节目单",
  "Getting here": "交通指南",
  "About": "关于我们",
  "Menu": "菜单",
  "Close menu": "关闭菜单",
  "Tickets": "门票",
  "Language": "语言",
  "Festival links": "节展链接",
  "Main navigation": "主导航",
  "Primary": "主导航",
  "Mobile navigation": "移动端导航",
  "Afternow home": "Afternow 首页",
  "18 — 19 Sept 2027 · The Foundry Hall · Calder Bay": "2027 年 9 月 18—19 日 · 铸造厅 · Calder Bay",
  "10 YEARS · 10 YEARS · 10 YEARS ·": "十周年 · 十周年 · 十周年 · 十周年 ·",
  "The festival of digital and sustainable innovation": "数字与可持续创新的年度节展",
  "Thank you all!": "谢谢每一位！",
  "A full house for Afternow 2026!": "Afternow 2026 场场爆满！",
  "A huge thank-you to every visitor, exhibitor and partner who made this tenth edition a success. See you very soon to keep exploring the future of digital and sustainable innovation, here and on tour!": "感谢每一位观众、参展方和合作伙伴，让第十届圆满落幕。我们很快再见，继续一起探索数字与可持续创新的未来——在这里，也在巡回路上！",
  "All our news": "全部动态",
  "Festival crowd under white stage lights": "白色舞台灯光下的节展人群",
  "Watch the 2026 recap": "观看 2026 回顾片",
  "See you at Afternow On Tour 2027.": "2027 年，巡回站见。",
  "Free and open to all, Afternow is the festival of digital and sustainable innovation. Convinced that the ecological transition is the next horizon for technology, Afternow gives a voice to every innovator working for the common good.": "Afternow 免费向所有人开放，是一场关于数字与可持续创新的节展。我们相信生态转型是技术的下一个地平线，因此把舞台交给每一位为公共利益而创新的人。",
  "Since 2019, Afternow has travelled to meet the cities that innovate with Afternow On Tour.": "自 2019 年起，Afternow 通过巡回站走进那些正在创新的城市。",
  "Next stop: Port Ellery!": "下一站：Port Ellery！",
  "Join the third Afternow On Tour in Port Ellery on 9 & 10 October 2027. Meet the founders and makers rethinking their cities, and imagine with them the future of inclusive, sustainable neighbourhoods.": "2027 年 10 月 9—10 日，第三届 Afternow 巡回站落地 Port Ellery。来见见那些重新思考城市的创业者与创作者，和他们一起想象包容、可持续的街区未来。",
  "Discover Afternow On Tour": "了解 Afternow 巡回站",
  "Themes": "主题",
  "Sustainable cities": "可持续城市",
  "Open cultures": "开放文化",
  "Tech care": "科技关怀",
  "Learning societies": "学习型社会",
  "Full programme": "完整节目单",
  "Shuffle the programme": "换一批节目",
  "Close-up of a woven wool blanket in pink and teal": "粉色与青色羊毛织毯的特写",
  "Woven Signals": "织物信号",
  "Please touch! Woven Signals explores new ways of telling stories through contemporary textile. Discover Threads 2026, a series of relics found during a…": "请上手触摸！「织物信号」探索用当代织物讲故事的新方式。来看看《丝线 2026》——一组在一次……中发现的遗物",
  "> Find out more": "> 了解更多",
  "Portrait of a woman with curly hair": "卷发女性的肖像",
  "Researcher, architect and delegate to the regional council for education, she founded the Open Ground Award in 2014, which each year rewards five…": "研究者、建筑师、地区教育委员会代表。她在 2014 年创立了「开放地面奖」，每年表彰五个……",
  "> See her talk": "> 观看她的演讲",
  "The Idea Crossroads": "创意十字路口",
  "Afternow gives you the floor — take it! This year Afternow puts civic action at the heart of its programme. Find The Idea Crossroads in the demo gallery, to…": "Afternow 把话筒交给你，请接住！今年我们把公民行动放在节目的核心。在演示长廊找到「创意十字路口」，一起……",
  "News": "动态",
  "All news": "全部新闻",
  "Office tower windows lit at night": "夜里亮着灯的办公楼窗户",
  "Afternow: the 2026 impact report in one page": "Afternow：一页看懂 2026 影响力报告",
  "> Read": "> 阅读",
  "Rail yard at sunset": "日落时分的铁路编组站",
  "The regional rail network goes zero-waste": "地区铁路网迈向零废弃",
  "Live from the festival": "节展现场直击",
  "The latest": "最新",
  "Afternow news": "Afternow 资讯",
  "Sign up to the Afternow newsletter so you don't miss a thing about the 2027 edition.": "订阅 Afternow 通讯，2027 届的消息一条不落。",
  "Email address": "邮箱地址",
  "My email address…": "我的邮箱地址……",
  "Sign me up": "订阅",
  "Afternow is organised by Northwind Lab with the essential support of the Calder Bay Region, the City of Calder Bay and the National Design Trust": "Afternow 由 Northwind Lab 主办，Calder Bay 大区、Calder Bay 市政府与国家设计信托基金会鼎力支持",
  "All our partners": "全部合作伙伴",
  "Get the app": "下载 App",
  "Android app": "安卓 App",
  "iOS app": "iOS App",
  "Footer": "页脚",
  "Press": "媒体中心",
  "Archives": "往届回顾",
  "Newsletter": "订阅通讯",
  "Our partners": "合作伙伴",
  "Privacy policy": "隐私政策",
  "Legal notice": "法律声明"
}
```

18. Design Constraints (do not deviate):
- Use only these colours: #180b51, #0f0e0d, #08031f, #100f14, #ef2521, #f2545b, #ff0a0a, #e40907, #ff8a93, #5b1fd1, #3a0090, #fef6df, #ffffff, #000000, plus `#ff7900` for the one partner wordmark. Red, coral and violet appear only inside glows, the coral band, the partner wordmarks and the red footer; all text is #ffffff except the News label/link on white (#08031f).
- Do not add box-shadows or rounded corners anywhere. The only round elements are the plus circles and the play link (`rounded-full`); the newsletter blob uses its own border-radius morph.
- Use only font weights 900 (headings, nav, small links), 700 (buttons, inputs), 400 (body) and Spectral 200 for the serif accents.
- Use exactly one button style (2px white border, transparent fill, btn-sweep hover). Do not add hover effects to nav links, cards or images.
- Do not add entrance animations to the hero or text blocks; the only scroll reveals are the ones listed (recap still, programme cards, news images and texts, newsletter blob).
- Do not add photos to the hero; it is glows + dots only. Do not add sections, badges, icons or copy that are not listed above.
