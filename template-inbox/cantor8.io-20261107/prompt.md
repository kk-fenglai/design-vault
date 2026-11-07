Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons and `lenis` for smooth scrolling. I want to build a cobalt Web3 infrastructure site with a rotating radial-line orb, pixel-cube section seams, a pinned horizontal product track and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Work Sans 400/500, Fragment Mono 400, Noto Sans SC 400/500 for Chinese) and use Work Sans as `--font-sans`, Fragment Mono as `--font-mono`. All type sizes are viewport-relative (`vw`) on desktop and switch to mobile values below 1024px. Paste this file exactly:
```css
@import url("https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500&family=Fragment+Mono&family=Noto+Sans+SC:wght@400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Work Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cobalt: #044ab3;
  --color-ink: #151515;
  --color-paper: #ffffff;
  --color-signal: #70e3fe;
  --color-steel: #5b5b5b;
  --breakpoint-lg: 1024px;
}
html { background: #044ab3; color: #fff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #044ab3; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }

/* type scale: vw-based, scales with the viewport */
.t-h1 { font-size: 3.9vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2 { font-size: 5vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2s { font-size: 4.5vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2xl { font-size: 6vw; line-height: 1; font-weight: 400; letter-spacing: -0.02em; }
.t-h2m { font-size: 2.875vw; line-height: 1.05; font-weight: 400; letter-spacing: -0.015em; }
.t-h3 { font-size: 2.3vw; line-height: 1.02; font-weight: 400; letter-spacing: -0.015em; }
.t-h3u { font-size: 2.875vw; line-height: 1; font-weight: 400; letter-spacing: -0.015em; }
.t-card { font-size: 1.25vw; line-height: 1.05; font-weight: 400; }
.t-news { font-size: 1.4vw; line-height: 1.12; font-weight: 400; }
.t-body { font-size: 0.95vw; line-height: 1.25; font-weight: 400; }
.t-xs { font-size: 0.8vw; line-height: 1.3; }
.t-nav { font-size: 0.9vw; line-height: 1; }
.t-mono { font-family: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace; font-size: 0.82vw; line-height: 1; letter-spacing: -0.02em; text-transform: uppercase; font-weight: 400; }
.t-chip { font-family: "Fragment Mono", "Noto Sans SC", ui-monospace, monospace; font-size: 0.6vw; line-height: 1; text-transform: uppercase; letter-spacing: 0.02em; }

/* nav panels */
.nav-panel { display: flex; align-items: center; gap: 2px; padding: 3px; border-radius: 4px; background: var(--panel, rgba(3,45,110,0.75)); -webkit-backdrop-filter: blur(7px); backdrop-filter: blur(7px); transition: background-color .42s cubic-bezier(.22,1,.36,1); }
header[data-tone="ink"] { --panel: #0e0e0e; }
header[data-tone="paper"] { --panel: #044ab3; }
.nav-link { display: flex; align-items: center; height: 2.3vw; padding: 0 1vw; border-radius: 2.2px; color: #fff; transition: background-color .3s ease, color .3s ease; }
.nav-link:hover { background-color: rgba(255,255,255,0.12); }
.nav-link.is-active { background: #fff; color: #044ab3; }
.logo-link { transition: opacity .3s ease; }
.logo-link:hover { opacity: .8; }
header[data-tone="paper"] .logo-link { color: #044ab3; }

/* buttons */
.btn { display: flex; width: fit-content; align-items: center; justify-content: space-between; gap: 2.2vw; height: 3.125vw; padding: 0 0.18vw 0 0.95vw; border-radius: 2.5px; background: #fff; color: #044ab3; font-size: 0.95vw; font-weight: 500; transition: background-color .42s cubic-bezier(.22,1,.36,1); }
.btn:hover { background-color: #e6edf8; }
.btn-blue { background: #044ab3; color: #fff; }
.btn-blue:hover { background-color: #0a3f94; }
.btn-label { padding-right: 0.4vw; white-space: nowrap; }
.btn-arrow { position: relative; display: grid; place-items: center; width: 2.8vw; height: 2.8vw; border-radius: 2px; background: #044ab3; color: #fff; overflow: hidden; flex: none; }
.btn-blue .btn-arrow { background: #fff; color: #044ab3; }
.btn-nav { display: inline-flex; align-items: center; gap: 0.9vw; height: 2.3vw; padding: 0 0.15vw 0 0.6vw; border-radius: 2.2px; background: #fff; color: #044ab3; font-size: 0.82vw; font-weight: 500; transition: background-color .42s cubic-bezier(.22,1,.36,1); }
.btn-nav:hover { background-color: #e6edf8; }
.btn-nav .btn-arrow { width: 1.8vw; height: 1.8vw; }
.arrow-a, .arrow-b { position: absolute; inset: 0; display: grid; place-items: center; transition: transform .45s cubic-bezier(.22,1,.36,1); }
.arrow-b { transform: translate(-110%, 110%); }
.btn:hover .arrow-a, .btn-nav:hover .arrow-a, .card:hover .arrow-a { transform: translate(110%, -110%); }
.btn:hover .arrow-b, .btn-nav:hover .arrow-b, .card:hover .arrow-b { transform: none; }
.arrow-a svg, .arrow-b svg { width: 42%; height: 42%; }

/* language switch */
.lang-btn { font-family: "Fragment Mono", "Noto Sans SC", monospace; font-size: 0.78vw; padding: 0 0.45vw; height: 2.3vw; color: rgba(255,255,255,0.55); transition: color .3s ease; }
.lang-btn[aria-pressed="true"] { color: #fff; }
.lang-btn:hover { color: #fff; }

/* partner tiles */
.partner { display: grid; place-items: center; height: 9.24vw; border-radius: 4px; background-color: rgba(241,241,241,0.15); transition: background-color .4s ease; }
.partner:hover { background-color: rgba(241,241,241,0.07); }
.partner img { width: 80%; height: 70%; object-fit: contain; }

/* product cards */
.card { position: absolute; display: flex; flex-direction: column; border-radius: 5.4px; background: #044ab3; padding: 1.2vw; color: #fff; }
.card .btn-arrow { width: 2.5vw; height: 2.5vw; background: #fff; color: #044ab3; }
.chip { display: inline-flex; align-items: center; height: 1.4vw; padding: 0 0.45vw; border-radius: 2px; background: rgba(255,255,255,0.25); }

/* news */
.news-card { display: flex; flex-direction: column; gap: 0.95vw; padding: 1vw; background: rgba(4,74,179,0.08); color: #044ab3; transition: background-color .4s ease; }
.news-card:hover { background-color: rgba(4,74,179,0.14); }
.news-tag { display: inline-flex; align-items: center; height: 1.65vw; padding: 0 0.55vw; background: rgba(4,74,179,0.1); font-size: 0.78vw; }

/* bullets */
.sq { display: inline-block; width: 5px; height: 5px; background: currentColor; flex: none; }

/* pixel transition bands */
.cubes { position: absolute; left: 0; right: 0; top: 0; height: 0; z-index: 5; pointer-events: none; }
.cubes-grid { position: absolute; left: 0; right: 0; top: calc(var(--up) * -4vw); display: grid; grid-template-columns: repeat(25, minmax(0, 1fr)); }
.cubes-grid i { display: block; aspect-ratio: 1 / 1; }

/* orb */
.orb-spin { transform-origin: 0 0; animation: orb-spin 120s linear infinite; }
@keyframes orb-spin { to { transform: rotate(360deg); } }
.flicker { animation: flicker 1.2s ease-in-out infinite; }
@keyframes flicker { 0%, 100% { opacity: .35; } 40% { opacity: .9; } 55% { opacity: .2; } 70% { opacity: .75; } }

/* hero entrance: headline lines slide up from a mask */
.line-mask { display: block; overflow: hidden; padding-bottom: 0.08em; }
.line-in { display: block; transform: translateY(105%); animation: line-up .95s cubic-bezier(.16,1,.3,1) forwards; }
@keyframes line-up { to { transform: none; } }
.fade-in { opacity: 0; animation: fade-up .62s cubic-bezier(.22,1,.36,1) .45s forwards; }
@keyframes fade-up { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* scroll reveal */
.reveal { opacity: 0; transform: translateY(40px); transition: opacity .62s cubic-bezier(.22,1,.36,1), transform .62s cubic-bezier(.22,1,.36,1); }
.reveal.in { opacity: 1; transform: none; }
.flow path { stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; transition: stroke-dashoffset 1.8s cubic-bezier(.22,1,.36,1), opacity .6s ease; }
.flow.in path { stroke-dashoffset: 0; opacity: 1; }

/* mobile menu */
.m-menu { clip-path: inset(0 0 100% 0); transition: clip-path .5s cubic-bezier(.22,1,.36,1); }
.m-menu.open { clip-path: inset(0 0 0 0); }

@media (max-width: 1023px) {
  .t-h1 { font-size: 8.4vw; }
  .line-mask, .line-in { display: inline; }
  .line-in { transform: none; opacity: 0; animation: fade-up .62s cubic-bezier(.22,1,.36,1) forwards; }
  html[lang="zh-CN"] .line-mask, html[lang="zh-CN"] .line-in { display: block; }
  .t-h2 { font-size: 8.5vw; line-height: 1.08; }
  .t-h2s { font-size: 10vw; line-height: 1.05; }
  .t-h2xl { font-size: 15vw; }
  .t-h2m { font-size: 8vw; }
  .t-h3 { font-size: 6.5vw; line-height: 1.08; }
  .t-h3u { font-size: 7.5vw; line-height: 1.05; }
  .t-card { font-size: 5vw; }
  .t-news { font-size: 5.2vw; }
  .t-body { font-size: 3.6vw; line-height: 1.3; }
  .t-xs { font-size: 3.2vw; }
  .t-mono { font-size: 3.2vw; }
  .t-chip { font-size: 2.4vw; }
  .btn { height: 48px; width: 100%; font-size: 14px; padding: 0 4px 0 16px; }
  .btn-arrow { width: 40px; height: 40px; }
  .card { position: relative; padding: 16px; }
  .card .btn-arrow { width: 36px; height: 36px; }
  .chip { height: 18px; padding: 0 6px; }
  .partner { height: 24vw; }
  .news-card { gap: 12px; padding: 12px; }
  .news-tag { height: 22px; padding: 0 8px; font-size: 11px; }
  .lang-btn { font-size: 12px; height: 28px; padding: 0 6px; }
}

html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-h1, html[lang="zh-CN"] .t-h2, html[lang="zh-CN"] .t-h2s, html[lang="zh-CN"] .t-h2xl, html[lang="zh-CN"] .t-h2m, html[lang="zh-CN"] .t-h3, html[lang="zh-CN"] .t-h3u { line-height: 1.3; }
html[lang="zh-CN"] .t-mono { letter-spacing: 0.04em; }
html[lang="zh-CN"] .t-h1, html[lang="zh-CN"] .t-h2, html[lang="zh-CN"] .t-h2s, html[lang="zh-CN"] .t-h2xl, html[lang="zh-CN"] .t-h2m, html[lang="zh-CN"] .t-h3, html[lang="zh-CN"] .t-h3u { letter-spacing: 0; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal, .fade-in { opacity: 1; transform: none; }
  .line-in { transform: none; }
  .flow path { stroke-dashoffset: 0; opacity: 1; }
}
```

2. Custom CSS Effects: all of them are in the file above and must be used exactly by these class names:
- `.nav-panel` + `header[data-tone]`: the two floating nav pills, `backdrop-filter: blur(7px)`, background `rgba(3,45,110,0.75)` over cobalt sections, `#0e0e0e` over ink sections, `#044ab3` over white sections; the background change transitions in `.42s cubic-bezier(.22,1,.36,1)`.
- `.btn` / `.btn-blue` / `.btn-nav` / `.btn-arrow` / `.arrow-a` / `.arrow-b`: the split button (label on the left, a 40px square arrow tile on the right, 2.5px corner radius). On hover the button background goes to `#e6edf8` (`.btn-blue`: `#0a3f94`) and the arrow inside its tile swaps: the visible arrow flies out to the top-right (`translate(110%,-110%)`) while a second arrow flies in from the bottom-left, `.45s cubic-bezier(.22,1,.36,1)`. Product cards use the same arrow swap on card hover.
- `.partner`: logo tile, `rgba(241,241,241,0.15)`, 4px radius, hover `rgba(241,241,241,0.07)` over `.4s ease`.
- `.card`, `.chip`: cobalt product card (5.4px radius) and its mono tag chip (`rgba(255,255,255,0.25)`, 2px radius).
- `.news-card`, `.news-tag`: square-cornered news card on `rgba(4,74,179,0.08)` (hover `0.14`) with square tags on `rgba(4,74,179,0.1)`.
- `.cubes` / `.cubes-grid`: the pixel seam between two sections (25 square cells per row, see section 4).
- `.orb-spin` (one rotation per 120s, linear, infinite) and `.flicker` (1.2s ease-in-out infinite opacity flicker for the orb's mono labels).
- `.line-mask` / `.line-in`, `.fade-in`, `.reveal`, `.flow`: CSS fallbacks of the motion values listed per section; in React use the motion props given in each section.
- `.m-menu`: the mobile menu opens with `clip-path: inset(0 0 100% 0) → inset(0)` over `.5s cubic-bezier(.22,1,.36,1)`.

3. Main App Structure (`App.tsx`):
- Smooth scrolling: `import Lenis from "lenis"`; on mount (skip when `prefers-reduced-motion: reduce`) create `new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 })` and drive it with a `requestAnimationFrame` loop; destroy it on unmount.
- The body background is `#044ab3`. Wrap everything after the header in `<div className="page relative">`. No external images or videos: every drawing (orb, circuit flows, pixel seams, partner wordmarks, circuit chips, towers, news pictures) is generated in code by the helpers in section 4 and rendered as inline SVG or as `<img src={dataUri}>`.
- Nav tone: on every scroll event find the element with a `data-tone` attribute (`cobalt`, `ink` or `paper`) whose box contains y = 33px and copy its value into the header's `data-tone`.
- Language: see section 15.

4. Line-art generator (put this code at the top of `App.tsx`, exactly):
```ts
// ---------- line-art generator: every drawing on the page is produced here (no image files) ----------
function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const svgUri = (s: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);

// hero orb: 220 curved spokes from the centre + 120 rim dots (viewBox -300 -300 600 600)
function orbMarkup() {
  const r = rng(7), R = 270, N = 220;
  let paths = "";
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 + r() * 0.05;
    const x = Math.cos(a) * R, y = Math.sin(a) * R;
    const bend = r() * 1.4 - 0.7;
    const ca = a + bend, cr = R * (0.35 + r() * 0.35);
    paths += `<path d="M0 0 Q${(Math.cos(ca) * cr).toFixed(1)} ${(Math.sin(ca) * cr).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}"/>`;
  }
  let dots = "";
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    dots += `<circle cx="${(Math.cos(a) * (R + 6)).toFixed(1)}" cy="${(Math.sin(a) * (R + 6)).toFixed(1)}" r="${(1.5 + r() * 1.4).toFixed(2)}"/>`;
  }
  return `<g class="orb-spin"><g fill="none" stroke="#fff" stroke-opacity=".42" stroke-width=".6">${paths}</g><g fill="#fff">${dots}</g><circle r="2.4" fill="#fff"/></g>`;
}

// double-line circuit flows with 18px rounded corners
type Pt = [number, number];
function rounded(pts: Pt[], rad: number) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1], [x, y] = pts[i], [nx, ny] = pts[i + 1];
    const r1 = Math.min(rad, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2);
    const ax = x - Math.sign(x - px) * r1, ay = y - Math.sign(y - py) * r1;
    const bx = x + Math.sign(nx - x) * r1, by = y + Math.sign(ny - y) * r1;
    d += ` L${ax} ${ay} Q${x} ${y} ${bx} ${by}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${l[0]} ${l[1]}`;
}
const FLOWS: Record<string, { color: string; lines: Pt[][] }> = {
  foundation: { color: "#fff", lines: [[[1480, 205], [1330, 205], [1330, 465], [720, 465], [720, 650], [480, 650], [480, 930], [60, 930], [-40, 930]]] },
  cases: { color: "#fff", lines: [[[-40, 150], [215, 150], [215, 420], [790, 420], [790, 640], [1010, 640], [1010, 960], [1480, 960]], [[1480, 1060], [990, 1060], [990, 1240], [300, 1240], [300, 1380]]] },
  cta: { color: "#044ab3", lines: [[[-40, 330], [200, 330], [200, 480], [430, 480], [430, 680], [905, 680], [905, 575], [1135, 575], [1135, 840], [1480, 840]], [[-40, 560], [290, 560], [290, 1180]], [[515, 1180], [515, 715], [900, 715], [900, 1180]]] },
};
function flowMarkup(name: string, labels?: [string, number, number][]) {
  const f = FLOWS[name];
  let out = "";
  f.lines.forEach((pts) => {
    out += `<path pathLength="1" d="${rounded(pts, 18)}" stroke="${f.color}" stroke-opacity=".55" stroke-width="1"/>`;
    out += `<path pathLength="1" d="${rounded(pts.map(([x, y]) => [x + 20, y + 16] as Pt), 18)}" stroke="${f.color}" stroke-opacity=".28" stroke-width="1"/>`;
  });
  if (labels) {
    out += `<g font-family="Fragment Mono, Noto Sans SC, monospace" font-size="10.5" letter-spacing=".08em" fill="${f.color}">`;
    labels.forEach(([t, x, y]) => (out += `<text x="${x}" y="${y}">${t.replace(/&/g, "&amp;")}</text>`));
    out += `</g>`;
  }
  return out;
}

// pixel seam between two sections: 25 columns of square cells.
// rows above the seam get cells in the colour of the section below (denser near the seam),
// rows below the seam get cells in the colour of the section above (sparser away from it); ~5% signal cyan
function cubeCells(up: number, down: number, above: string, below: string, seed: number) {
  const r = rng(seed), cells: string[] = [];
  for (let y = 0; y < up + down; y++) for (let x = 0; x < 25; x++) {
    const v = r();
    const p = y < up ? (y + 1) / (up + 1) : (up + down - y) / (down + 2);
    const fill = y < up ? above : below;
    cells.push(v > 0.95 ? "#70e3fe" : v < p * 0.85 ? fill : "transparent");
  }
  return cells;
}

// partner wordmarks, circuit chips, towers and news drawings
function buildArt() {
  const ART: Record<string, string> = {
    "logo-0": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="62" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="34" fill="#fff" letter-spacing="1">TORVA</text></svg>`,
    "logo-1": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" fill="none" stroke-width="1"><path d="M70 40 L100 22 L130 40 M85 31 L115 31"/><circle cx="70" cy="40" r="2" fill="#fff"/><circle cx="100" cy="22" r="2" fill="#fff"/><circle cx="130" cy="40" r="2" fill="#fff"/></g><text x="100" y="64" text-anchor="middle" font-family="Georgia, serif" font-size="17" fill="#fff" letter-spacing="1">HALDEN</text><text x="100" y="78" text-anchor="middle" font-family="Georgia, serif" font-size="7" fill="#fff" letter-spacing="2">LEDGER SOCIETY</text></svg>`,
    "logo-2": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g fill="#fff"><rect x="34" y="38" width="22" height="5"/><rect x="34" y="47" width="22" height="5" opacity=".7"/><rect x="34" y="56" width="22" height="5" opacity=".45"/></g><text x="64" y="60" font-family="Arial, sans-serif" font-size="26" fill="#fff">strata</text></svg>`,
    "logo-3": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="58" text-anchor="middle" font-family="Courier New, monospace" font-size="20" fill="#fff" letter-spacing="3">PELLAM/LABS</text></svg>`,
    "logo-4": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" stroke-width="3"><path d="M84 18v26M94 18v26M104 18v26M114 18v26"/><path d="M78 16h42M78 46h42" stroke-width="2"/></g><text x="100" y="66" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#fff" letter-spacing="2">OSTROM CAPITAL</text></svg>`,
    "logo-5": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="100" y="60" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="24" fill="#fff">Ledger Guild</text></svg>`,
    "logo-6": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><g stroke="#fff" fill="none" stroke-width="1"><path d="M60 42 L80 30 L100 38 L120 26 L140 42"/></g><text x="100" y="62" text-anchor="middle" font-family="Georgia, serif" font-size="16" fill="#fff" letter-spacing="5">WEXFORD</text><text x="100" y="74" text-anchor="middle" font-family="Arial, sans-serif" font-size="6" fill="#fff" letter-spacing="2">CHAIN SOCIETY</text></svg>`,
    "logo-7": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100"><text x="40" y="60" font-family="Arial, sans-serif" font-weight="700" font-size="28" fill="#fff">silvan</text><g fill="#fff"><circle cx="134" cy="38" r="2.4"/><circle cx="142" cy="34" r="2.4"/><circle cx="142" cy="43" r="2.4"/><circle cx="150" cy="38" r="2.4"/></g><text x="41" y="72" font-family="Arial, sans-serif" font-size="7" fill="#fff" letter-spacing="1.5">PARTNERS</text></svg>`,
  };
  // circuit chips (viewBox 300×220, white 1.2px strokes)
  const chip = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 220"><g stroke="#fff" fill="none" stroke-width="1.2" stroke-opacity=".9">${body}</g></svg>`;
  let a = `<rect x="115" y="75" width="70" height="70"/>`;
  for (let i = 0; i < 6; i++) { const o = 85 + i * 10; a += `<path d="M${o} 0 v40 h${(i - 2.5) * 6} v35"/><path d="M${o} 220 v-40 h${(2.5 - i) * 6} v-35"/><path d="M0 ${o - 5} h40 v${(i - 2.5) * 4} h75"/><path d="M300 ${o - 5} h-40 v${(2.5 - i) * 4} h-75"/>`; }
  ART["chip-0"] = chip(a);
  let b = ""; for (let i = 0; i < 5; i++) { const o = i * 7; b += `<rect x="${60 + o}" y="${40 + o}" width="${170 - o * 2}" height="${130 - o * 2}" rx="${8 - i}"/>`; }
  b += `<path d="M0 95 h60 M0 102 h60 M0 109 h60 M240 80 h60 M240 87 h60"/><rect x="40" y="88" width="14" height="14"/><rect x="226" y="40" width="14" height="14"/><rect x="226" y="150" width="14" height="14"/><rect x="128" y="160" width="14" height="14"/>`;
  ART["chip-1"] = chip(b);
  let c = ""; for (let i = 0; i < 8; i++) { const o = i * 6; c += `<rect x="${100 + o}" y="${40 + o}" width="${140 - o * 2}" height="${140 - o * 2}"/>`; }
  c += `<path d="M0 102 h100 M0 108 h100 M0 114 h100"/>`;
  ART["chip-2"] = chip(c);
  let d = ""; for (let i = 0; i < 4; i++) { const o = i * 7; d += `<path d="M${110 + o} 0 v50 h${70 - o * 2} v60 h${-60 + o} v50 h${70 - o} v60"/>`; }
  d += `<rect x="128" y="95" width="30" height="30"/><rect x="176" y="180" width="26" height="26"/>`;
  ART["chip-3"] = chip(d);
  let e = `<rect x="60" y="30" width="80" height="80"/><rect x="74" y="44" width="40" height="40"/><path d="M60 64 h80 M100 30 v80"/><rect x="110" y="80" width="120" height="110"/><rect x="140" y="105" width="65" height="65"/><path d="M110 120 h120 M165 80 v110 M135 80 v30 M190 80 v25"/>`;
  for (let i = 0; i < 4; i++) e += `<path d="M${140 + i * 8} ${64 + i * 6} H${200 + i * 8} V${80}"/><path d="M${240 + i * 7} 90 V${200 + i * 4} H${130}"/>`;
  ART["chip-4"] = chip(e);
  let f = ""; for (let i = 0; i < 5; i++) { const o = i * 9; f += `<path d="M20 ${150 + o} H${120 - o} V${90 - o} H${190 - o} V${40 - o * 0.3} H300"/><path d="M60 ${130 + o} H${150 - o} V${70 + o * 0.2} H300"/>`; }
  ART["chip-5"] = chip(f);
  let g = ""; for (let i = 0; i < 4; i++) { const o = i * 7; g += `<path d="M0 ${70 + o} H${110 - o} V${30 + o} H${230 + o} V${70 + o} H300"/><path d="M0 ${150 + o} H${100 + o} V${110 + o} H${200 - o} V${80 + o} H300"/>`; }
  ART["chip-6"] = chip(g);
  // towers and news drawings: solid #044ab3 panel + white 1.2px strokes
  const panel = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#044ab3"/><g stroke="#fff" fill="none" stroke-width="1.2" stroke-opacity=".85">${body}</g></svg>`;
  let t = "";
  ([[120, 340, 750, -60], [380, 300, 610, 20], [600, 280, 900, -40]] as number[][]).forEach(([x, w, , lean], k) => {
    const topY = 60 + k * 70, x2 = x + w, tl = x + lean + w * 0.25, tr = x2 + lean - w * 0.25;
    t += `<path d="M${x} 750 L${tl} ${topY} L${tr} ${topY} L${x2} 750"/>`;
    for (let i = 1; i < 14; i++) { const q = i / 14; t += `<path d="M${x + (tl - x) * q} ${750 - (750 - topY) * q} L${x2 + (tr - x2) * q} ${750 - (750 - topY) * q}" stroke-opacity=".35"/>`; }
    for (let i = 1; i < 6; i++) { const q = i / 6; t += `<path d="M${x + w * q} 750 L${tl + (tr - tl) * q} ${topY}" stroke-opacity=".3"/>`; }
  });
  ART.towers = panel(900, 750, t);
  const n: string[] = [];
  let s0 = ""; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 6; c2++) { const x = 50 + c2 * 70 + (r % 2) * 20, y = 90 + r * 70; s0 += `<path d="M${x} ${y} l40 0 l10 22 l-60 0 z"/><circle cx="${x + 20}" cy="${y - 16}" r="9"/>`; } n.push(s0);
  let s1 = `<path d="M256 380 V120 L246 120 L256 60 L266 120 L256 120"/><path d="M226 380 L246 150 M286 380 L266 150 M236 250 h40 M231 300 h50"/>`; for (let i = 1; i < 6; i++) s1 += `<path d="M${256 - i * 34} ${90 - i * 6} A${i * 40} ${i * 40} 0 0 1 ${256 + i * 34} ${90 - i * 6}" stroke-opacity="${1 - i * 0.15}"/>`; n.push(s1);
  let s2 = ""; for (let i = 0; i < 6; i++) { const y = 70 + i * 50; s2 += `<path d="M40 ${y} H${300 + i * 20} l20 20 l-20 20 H40"/>`; } n.push(s2);
  let s3 = `<circle cx="256" cy="200" r="150"/>`; for (let i = 1; i < 6; i++) s3 += `<ellipse cx="256" cy="200" rx="${i * 26}" ry="150"/><path d="M106 ${200 - 150 + i * 50} H406" />`; n.push(s3);
  let s4 = `<path d="M60 360 H460"/>`; [80, 120, 150, 200, 240, 290, 330].forEach((h, i) => { s4 += `<rect x="${80 + i * 54}" y="${360 - h}" width="36" height="${h}"/>`; }); n.push(s4);
  let s5 = ""; for (let i = 1; i < 9; i++) s5 += `<circle cx="256" cy="200" r="${i * 20}" stroke-opacity="${1 - i * 0.08}"/>`; n.push(s5);
  let s6 = ""; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 4 - r; c2++) s6 += `<rect x="${120 + c2 * 70 + r * 35}" y="${300 - r * 64}" width="70" height="64"/>`; n.push(s6);
  n.forEach((body, i) => (ART["news-" + i] = panel(512, 400, body)));
  const out: Record<string, string> = {};
  for (const k in ART) out[k] = svgUri(ART[k]);
  return out;
}
const ART = buildArt();
```
Pixel seams: render `cubeCells(up, down, above, below, seed)` as `<div className="cubes" aria-hidden><div className="cubes-grid" style={{ "--up": up }}>{cells.map(c => <i style={{ background: c }} />)}</div></div>` as the first child of the lower section (the grid starts `up` rows above the section's top edge; every cell is `4vw` square). The three seams are: Products top `(3, 2, "#151515", "#044ab3", 11)`, Use-cases top `(2, 2, "#044ab3", "#151515", 23)`, News top `(2, 1, "#ffffff", "#044ab3", 37)`.

5. The Navigation (`<header id="top-nav" data-tone="cobalt">`):
- Container: `fixed inset-x-0 top-0 z-50 flex h-[51px] items-center justify-between px-4 lg:h-[66px] lg:px-[28px]`
- Animation: none (the pills only change background with the tone).
- Content:
  - Logo link `logo-link flex items-center gap-[10px] text-white` (`aria-label="Halyard home"`, hover `opacity: .8`, turns `#044ab3` when the tone is `paper`): this exact SVG `<svg className="h-[22px] w-auto lg:h-[1.55vw]" viewBox="0 0 28 22" fill="currentColor"><rect x="0" y="6" width="5" height="5" opacity=".45"/><rect x="5" y="1" width="5" height="5"/><rect x="5" y="11" width="5" height="5" opacity=".7"/><rect x="10" y="6" width="5" height="10"/><rect x="15" y="1" width="5" height="5" opacity=".45"/><rect x="15" y="16" width="5" height="5"/><rect x="20" y="6" width="5" height="5" opacity=".7"/><rect x="20" y="11" width="5" height="10"/></svg>` followed by "Halyard" (`font-mono text-[15px] uppercase tracking-[0.18em] lg:text-[1.05vw]`).
  - Centre pill (`<nav aria-label="Primary">`, `nav-panel t-nav absolute left-1/2 hidden -translate-x-1/2 lg:flex`): links `nav-link` "Home" (also `is-active`: white background, cobalt text), "Products", "Partners", "News", "Blog".
  - Right pill (`nav-panel t-nav hidden lg:flex`): `nav-link` "Careers", "Company", then the CTA `<a className="btn-nav">` "Get in Touch" + arrow tile, then the language group (`border-l border-white/20 pl-1`).
  - Below `lg`: the pills are hidden; show the language group and a `<button className="burger flex items-center gap-3 pl-2 text-[15px] lg:hidden" aria-expanded aria-controls="m-menu">` with the text "Menu" and a 16px icon of four 6px squares (`<rect x="0" y="0"/> <rect x="10" y="0"/> <rect x="0" y="10"/> <rect x="10" y="10"/>`, each 6×6).
- Arrow icon used in every arrow tile: lucide `ArrowUpRight` (`strokeWidth={2.4}`, 42% of the tile), twice per tile (`arrow-a` and `arrow-b`).

6. The Mobile Menu (`<div id="m-menu" className="m-menu fixed inset-x-0 top-[51px] z-40 bg-cobalt lg:hidden">`, add `open` when the burger is pressed; close on link click):
- Inner: `flex h-[calc(100svh-51px)] flex-col justify-between px-4 pb-8 pt-6`.
- Links (`flex flex-col gap-4 text-[28px] leading-none`): each `flex items-center gap-3` with a `.sq` 5px square (visible only before "Home") and the label: Home, Products, Partners, News, Blog, Careers, Company. Bottom: a full-width `.btn` "Get in Touch".

7. The Hero (`<main className="hero relative z-10" data-tone="cobalt">`):
- Container: `relative flex h-[100svh] flex-col justify-end px-4 pb-6 lg:h-screen lg:px-[28px] lg:pb-[36px]`
- Animation: the two headline lines are `<span className="line-mask"><span className="line-in">…</span></span>` and slide up with the `.line-in` CSS from index.css (`translateY(105%) → 0`, 0.95s `cubic-bezier(.16,1,.3,1)`, second line `animationDelay: .08s`); the button wrapper fades up `initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.45 }}`. Below `lg` the two lines run inline (one paragraph) and only fade up. No scroll reveal. Hover: buttons only.
- Content:
  - `<h1 className="t-h1 max-w-[95vw] lg:max-w-[45vw]">`: line 1 "Settlement-Grade Rails", line 2 "for the Strata Network".
  - Button (`mt-5 lg:mt-[1.3vw]`): `.btn lg:min-w-[13.2vw]` "Get in Touch".
  - `<small className="t-mono absolute bottom-[36px] right-[28px] hidden text-white/60 lg:block">` "Scroll down".
- Background layer (sibling right after `<main>`): `<div className="hero-bg pointer-events-none absolute inset-x-0 top-[-2px] z-0 h-[calc(100svh+4px)] lg:h-[calc(100vh+4px)]" aria-hidden>` holding a square box `absolute left-1/2 top-[44%] aspect-square w-[84vw] -translate-x-1/2 -translate-y-1/2 lg:top-1/2 lg:w-[37.5vw]` with `<svg className="h-full w-full overflow-visible" viewBox="-300 -300 600 600" dangerouslySetInnerHTML={{ __html: orbMarkup() }} />` and two `t-mono flicker` labels: "Indexing..." (`absolute right-[-14%] top-[22%] text-white/50`) and "Routing..." (`absolute bottom-[-2%] left-[64%] text-white/80`, `animationDelay: .5s`).

8. Foundation + Partners (`<section id="about" className="built relative" data-tone="cobalt">`) — two blocks:
- Block A `bf-a relative px-4 pb-16 pt-16 lg:px-[28px] lg:pb-[191px] lg:pt-[191px]`:
  - Head (`bf-head relative z-10`): eyebrow `<p className="t-mono flex items-center gap-[10px] lg:inline-flex">` = `.sq` + "Foundation"; `<h2 className="t-h2 mt-5 max-w-[92vw] lg:mt-[31px] lg:max-w-[50vw]">` "Engineered for Regulated Capital".
  - Circuit layer `bf-lines pointer-events-none absolute inset-x-0 top-[180px] h-[420px] lg:top-[115px] lg:h-[67.85vw]` containing `<svg className="flow h-full w-full" viewBox="0 0 1440 977" preserveAspectRatio="xMidYMid slice" fill="none">` with `flowMarkup("foundation")`.
  - Text block `bf-exec relative z-10 mt-[300px] lg:mt-[244px] lg:pl-[54.8vw]`, inner `lg:w-[25.8vw]`: `<h3 className="t-h3">` "From minting to final settlement on one programmable stack"; `<p className="t-body mt-4 lg:mt-[1.2vw]">` "Halyard gives regulated institutions a single operating layer on Strata, joining token issuance, safekeeping and trade execution in one stack they can configure. Every module is permissioned by design, so teams set their own approval paths, roles and settlement rules while plugging into the core banking and treasury systems they already run."; `.btn lg:min-w-[13.9vw]` "About Us" (`mt-6 lg:mt-[1.6vw]`).
- Block B `<div id="partners" className="bf-b relative px-4 pb-24 pt-10 lg:px-[28px] lg:pb-[191px] lg:pt-[191px]">`:
  - Head `bf-phead text-center`: `<h2 className="t-h2s mx-auto max-w-[90vw] lg:max-w-[33vw]">` "Backed by market builders"; `<p className="t-body mx-auto mt-5 max-w-[86vw] lg:mt-[1.6vw] lg:max-w-[29.9vw]">` "Our network reaches past the lab. We sponsor open-source tooling, fund research grants and run workshops, hackathons and meetups that bring engineers face to face with live settlement problems, so everything we ship is tested against both peer review and production load."
  - Grid `bf-grid mt-10 grid grid-cols-2 gap-[10px] lg:mt-[124px] lg:grid-cols-6 lg:gap-[1vw]` of 8 `<a className="partner">` tiles, each holding `<img src={ART["logo-n"]} alt="…">`. Desktop placement (staggered, empty cells left open): Torva `col-start-3 row-start-1`; Halden Ledger Society `1/2`; Strata `2/2`; Pellam Labs `4/2`; Ostrom Capital `5/2`; Ledger Guild `6/2`; Wexford Chain Society `3/3`; Silvan Partners `5/3` (written as `lg:col-start-X lg:row-start-Y`). The alt text is the partner name.
- Animation: eyebrow, h2, h3, paragraph and button of block A reveal with `initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -15% 0px" }} transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}`; the circuit layer draws in (every path `pathLength=1`, `strokeDashoffset 1 → 0` over 1.8s and `opacity 0 → 1` over 0.6s when the svg enters the viewport). Block B has no reveal. Hover: partner tiles, button.

9. Products (`<section id="products" className="products relative bg-ink" data-tone="ink">`), first child: the Products-top pixel seam.
- Pin wrapper `prod-pin relative pb-12 pt-[84px] lg:h-[calc(3780/1440*100vw)] lg:pb-0 lg:pt-[187px]`:
  - Head `prod-head relative px-4 lg:px-[28px]`: `<h2 className="t-h2xl lg:w-[50vw]">` "Platform" `<br/>` "Modules"; right column `mt-8 lg:absolute lg:right-[28px] lg:top-0 lg:mt-0 lg:w-[26.1vw]`: `<p className="t-body">` "A full set of configurable modules that let institutions plug into the Strata Network and its guarantees. Together they cover the whole journey of a digital asset, from compliant issuance through servicing, safekeeping and transfer." + `.btn lg:min-w-[15.6vw]` "Explore Modules" (`mt-6 lg:mt-[1.4vw]`).
  - Stage `prod-stage mt-12 overflow-hidden lg:sticky lg:top-0 lg:mt-[72px] lg:h-screen`, inside it the row `prod-row flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 lg:block lg:h-full lg:snap-none lg:gap-0 lg:overflow-visible lg:px-0` holding 7 `<a className="card">` (mobile: `w-[88vw] h-[116vw] shrink-0 snap-start`; desktop: absolute, values below). Each card: top row `flex items-start justify-between` with `<span className="chip t-chip">{tag}</span>` and an arrow tile; `<img src={ART["chip-n"]} className="mx-auto my-auto h-[52%] w-[92%] object-contain">`; `<h3 className="t-card">{title}</h3>`; `<p className="t-xs mt-2 text-white/90 lg:mt-[0.8vw]">{text}</p>`.
    | # | tag | title | text | lg:left | lg:top | lg:w | lg:h | drift |
    |---|---|---|---|---|---|---|---|---|
    | 0 | Custody | HL Vault Wallet | Self-custody wallet built for institutional desks, with policy controls and multi-party approval. | 15.4vw | 16vw | 26vw | 30.4vw | 6 |
    | 1 | Issuance | HL Mint | Compliant issuance engine for creating, servicing and governing digital assets with rules embedded in contract logic. | 45.8vw | 24.3vw | 24.8vw | 28.9vw | 10 |
    | 2 | Yield | HL Reserve | Staking and yield rails that give institutions access to compliant returns across the Strata Network. | 76.2vw | 18.9vw | 22.2vw | 25.8vw | 8 |
    | 3 | Settlement | Confidential Transfer Rails | Move digital assets with configurable privacy, selective disclosure and dependable settlement across multi-party workflows. | 106.6vw | 12vw | 23.3vw | 28.2vw | 14 |
    | 4 | Contracts | Smart Contract Engineering | Bespoke contract development so institutions can ship applications with audited logic, fine-grained control and tailored rollout. | 137vw | 20vw | 24.2vw | 28.2vw | 12 |
    | 5 | Network | Validator Operations | Strata Network infrastructure for institutional validation with steady uptime, hardened operations and fast onboarding. | 167.4vw | 27vw | 24.2vw | 28.2vw | 16 |
    | 6 | Liquidity | Swap & Exchange Kit | Swap infrastructure that lets institutions trade assets with privacy, full audit trails and final settlement. | 197.8vw | 21vw | 21.6vw | 24.2vw | 12 |
    The image alt texts are, in order: "Circuit drawing of a processor core", "Circuit drawing of nested traces with nodes", "Circuit drawing of concentric squares", "Circuit drawing of a routed bus with a gate", "Circuit drawing of overlapping register blocks", "Circuit drawing of stepped trace bundles", "Circuit drawing of two crossing trace bundles".
  - Below the row (mobile only): 7 dots `mt-5 flex justify-center gap-[10px] lg:hidden`, each `size-2 rounded-full`, the active one `bg-white`, the rest `bg-white/30`, updated from the row's `scrollLeft`.
- Pinned track (≥ 1024px): on scroll compute the stage's natural offset `off = head.offsetTop + head.offsetHeight + stage marginTop` (do not read the sticky stage's own `offsetTop`, it changes once stuck) and `p = clamp((-pin.top - off) / (pin.height - off - innerHeight), 0, 1)`; translate the row by `-p × innerWidth × 1.214` px on X and each card by `-p × drift × innerWidth / 100` px on Y (cards drift upward at different speeds while the row slides left).
- Sides block `prod-sides relative px-4 py-14 lg:px-[28px] lg:py-[100.8px]`: `flex flex-col gap-8 lg:flex-row lg:gap-[1.75vw]` with `<img src={ART.towers} alt="Line drawing of three office towers seen from below" className="aspect-[1.2/1] w-full lg:w-[62.5vw]">` and a column `flex flex-col justify-between gap-8 lg:w-[27.8vw]`: `<h2 className="t-h2m">` "Made for the systems markets already run on"; then `<p className="t-body">` "Halyard lets institutions run digital assets inside governed, auditable environments. From first issuance to final execution, each component is built to slot into the financial systems and processes teams rely on today." + `.btn lg:min-w-[11.6vw]` "Partners".
- Animation: h2, paragraph, button and the sides text reveal with the motion values of section 8; cards have no reveal (they move with the pinned track). Hover: cards (arrow swap), buttons.

10. Use Cases (`<section className="cutting relative bg-cobalt pb-16 pt-24 lg:pb-[80px] lg:pt-[500px]" data-tone="cobalt">`), first child: the Use-cases-top pixel seam.
- Inner `cut-inner relative px-4 lg:h-[118.9vw] lg:px-[28px]`:
  - `<h2 className="t-h2 relative z-10 max-w-[92vw] lg:w-[52vw] lg:max-w-none">` "Leading the shift to on-chain operations".
  - Circuit layer `cut-lines pointer-events-none absolute inset-x-0 top-[22vw] hidden h-[94vw] lg:block` with `<svg className="flow h-full w-full" viewBox="0 0 1440 1354" fill="none">` + `flowMarkup("cases")`.
  - Four cases in `mt-12 flex flex-col gap-12 lg:mt-0 lg:block`, each `case relative lg:absolute lg:w-[25vw]` with a `.sq` at `absolute -left-[14px] top-[2px] lg:-left-[1.25vw]`, a title `<p className="t-h3u" role="heading" aria-level={3}>` and `<p className="t-body mt-3 text-white/80 lg:mt-[1.1vw]">`:
    - `lg:left-[56.2vw] lg:top-[21vw]`: "Tokenised Securities" — "Issue and service digital securities and real-world assets with compliance, permissions and controls enforced in the contract itself. Built for layered ownership, transfer restrictions and multi-jurisdiction rules."
    - `lg:left-[22.5vw] lg:top-[52vw]`: "Treasury Management" — "Private, secure movement of cash between entities, counterparties and regions. Gives treasury teams command of liquidity, sweeps and settlement with full visibility and reporting."
    - `lg:left-[41.8vw] lg:top-[75vw]`: "Payroll & Disbursements" — "Automated payouts of digital assets to staff, suppliers and partners, with scheduled runs, approval chains and reporting tailored to institutional operations."
    - `lg:left-[22.5vw] lg:top-[104vw]`: "Trading & Clearing" — "High-throughput rails for exchange, execution and final clearing. Built for heavy volume with deterministic outcomes, audit trails and integration into existing trading venues."
- Animation: h2 and each case reveal (section 8 values); the circuit layer draws in (section 8). Hover: none.

11. News (`<section id="news" className="newsroom relative bg-white text-cobalt" data-tone="paper">`), first child: the News-top pixel seam.
- Inner `px-4 pb-24 pt-16 lg:px-[28px] lg:pb-[190.8px] lg:pt-[100.8px]`: `<h2 className="t-h2s">` "Latest News"; then `<div className="overflow-hidden">` holding the list `news-list mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto lg:mt-[1.9vw] lg:grid lg:grid-cols-3 lg:gap-x-[1vw] lg:gap-y-[2vw] lg:overflow-visible`.
- 7 `<a className="news-card w-[88vw] shrink-0 snap-start lg:w-auto">`; cards 4–7 add `lg:hidden` (desktop shows three, mobile swipes through seven). Each: `<img src={ART["news-n"]} className="aspect-[1.28/1] w-full">`, a `flex gap-1` row of two `.news-tag` spans (category, date), `<h3 className="t-news">`:
  1. Event · 10.14.26 · "Inside the largest in-person Strata builders weekend of 2026" (alt "Line drawing of a room full of laptops")
  2. Research · 06.02.26 · "Harborline settles $1.2B in tokenised repo: lessons from the pilot" (alt "Line drawing of a tower sending signal rings")
  3. Partnership · 05.19.26 · "Halyard backs a $40M mobile-money corridor with Kesho Pay" (alt "Line drawing of arrows crossing a corridor")
  4. Product · 04.08.26 · "HL Vault Wallet adds policy-based approvals for treasury desks" (alt "Line drawing of a globe with meridians")
  5. Research · 03.21.26 · "What a year of on-chain collateral taught us about intraday liquidity" (alt "Line drawing of a rising bar chart")
  6. Event · 02.12.26 · "Halyard engineers host a validator workshop for university labs" (alt "Line drawing of concentric rings")
  7. Company · 01.06.26 · "Opening our Singapore engineering office" (alt "Line drawing of stacked blocks")
- Animation: none (static section). Hover: card background.

12. CTA (`<section id="contact" className="cta relative bg-white text-cobalt" data-tone="paper">`):
- Inner `cta-inner relative px-4 pb-14 pt-16 lg:h-[78.1vw] lg:px-[28px] lg:pb-0 lg:pt-[94px]`.
- Circuit layer `cta-lines pointer-events-none absolute inset-x-0 top-[330px] h-[300px] lg:top-0 lg:h-full` with `<svg className="flow h-full w-full" viewBox="0 0 1440 1125" preserveAspectRatio="xMidYMid slice" fill="none">` + `flowMarkup("cta", [["SAFEKEEPING", 348, 530], ["MINTING", 160, 600], ["EXECUTION", 1040, 620], ["CLEARING & VALIDATION", 930, 1080]])` (labels pass through `t()`).
- `cta-flex relative z-10`: eyebrow `<p className="t-mono flex items-center gap-[10px] lg:absolute lg:left-0 lg:top-[0.5vw] lg:inline-flex">` `.sq` + "Let's talk"; right block `mt-8 lg:ml-[48.1vw] lg:mt-0`: `<h2 className="t-h2s max-w-[92vw] lg:max-w-[34vw]">` "Ship on Strata with Halyard" + `<a className="btn btn-blue lg:min-w-[12.6vw]" href="mailto:hello@halyard.example">` "Get in Touch" (`mt-6 lg:mt-[1.4vw]`).
- `<p className="t-body relative z-10 mt-[340px] max-w-[300px] lg:absolute lg:bottom-[60px] lg:left-[28px] lg:mt-0 lg:max-w-[21vw]">` "One operating layer for institutions working at scale. Our engineers sit alongside partner teams to deliver solutions shaped around live financial systems."
- Animation: eyebrow, h2 and button reveal (section 8); circuit layer draws in. Hover: button.

13. The Footer (`<footer className="relative bg-ink text-white" data-tone="ink">`):
- `foot-main grid gap-12 px-4 pb-10 pt-14 lg:grid-cols-[48.1vw_27vw_1fr] lg:gap-0 lg:px-[28px] lg:pb-0 lg:pt-[64px]`:
  - Left: `<p className="text-[28px] leading-none lg:text-[1.95vw]">` "Speak with" `<br/>` "the Halyard team"; form `mt-6 flex flex-col gap-3 lg:mt-[1.2vw] lg:flex-row lg:gap-[0.75vw]` with `<input type="email" placeholder="Work email" aria-label="Work email" className="h-[44px] w-full rounded-[2px] border border-white/25 bg-transparent px-3 text-[14px] text-white placeholder:text-white/50 lg:h-[2.65vw] lg:w-[24.9vw] lg:px-[0.85vw] lg:text-[0.9vw]">` and `<button className="h-[44px] rounded-[2px] bg-cobalt px-6 text-[14px] font-medium transition-colors duration-300 hover:bg-[#0a3f94] lg:h-[2.65vw] lg:w-[8vw] lg:text-[0.9vw]">` "Subscribe".
  - Right (`grid grid-cols-2 gap-x-4 gap-y-10 text-[14px] leading-[1.45] lg:col-span-2 lg:grid-cols-[27vw_1fr] lg:gap-y-[4.6vw] lg:text-[0.9vw]`): four columns, heading `mb-2 text-steel lg:mb-[0.6vw]`, links `hover:text-white/60 transition-colors`: Company: Home, Products, Partners, Company, Careers, Docs · Products: HL Vault Wallet, HL Mint, HL Reserve, Confidential Transfer Rails, Smart Contract Engineering, Validator Operations, Swap & Exchange Kit · Media: News, Blog · Social: "LinkedIn, Halyard", "X, Halyard", "X, HL Vault".
- `foot-last relative flex flex-col gap-8 px-4 pb-8 pt-16 lg:flex-row-reverse lg:items-end lg:justify-between lg:px-[28px] lg:pb-[24px] lg:pt-[19vw]`: a caption row `flex justify-between gap-4 text-[12px] text-white/50 lg:contents lg:text-[0.9vw]` with "All rights reserved." (`lg:order-1`) and "©2026 Halyard" (`lg:absolute lg:bottom-[24px] lg:left-[29.4vw]`); legal list `flex flex-col gap-1 text-[13px] text-white/50 lg:absolute lg:bottom-[24px] lg:left-[50vw] lg:text-[0.9vw] lg:leading-[1.6]` (Privacy Policy, Terms of Use, Cookie Settings; hover white); the big logo link `lg:order-2 lg:mr-auto` = the nav logo SVG at `h-[44px] lg:h-[2.9vw]` + "Halyard" `font-mono text-[30px] uppercase leading-none tracking-[0.16em] lg:text-[2.1vw]`.
- Animation: none. Hover: links, Subscribe.

14. Responsive Notes:
- Breakpoint is 1024px (`lg`). Below it: nav pills hide, the "Menu" button opens the clip-path menu; every `.btn` becomes full width and 48px tall; the hero headline is one inline paragraph at `8.4vw`; the product track is a native horizontal scroll-snap carousel of `88vw` cards with dots (no pinning); the news list becomes a 7-card scroll-snap carousel; the partner grid is 2 columns; circuit layers shrink to the heights given above; the use-case flow lines are hidden.
- Respect `prefers-reduced-motion`: no Lenis, no motion, no orb rotation, everything visible immediately.

15. Language (EN / 中文):
- The page defaults to English and has an EN / 中文 switch: on desktop inside the right nav pill after the CTA, below 1024px in the header next to the "Menu" button. Markup: `<div role="group" aria-label="Language">` with `<button data-lang="en" className="lang-btn">EN</button>` and `<button data-lang="zh" className="lang-btn">中文</button>`; the active one has `aria-pressed="true"` (white text), the other `rgba(255,255,255,0.55)`, hover white.
- Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and mirror it on `<html lang>` (`en` / `zh-CN`). A `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, alt, placeholder and aria-label goes through `t()`. Brand and product names (Halyard, Strata, HL Mint, HL Reserve, Harborline, Kesho Pay, partner names) stay in English.
- Chinese type: Noto Sans SC (already in the font stack), headings line-height 1.3, letter-spacing 0 for every heading, `.t-mono` 0.04em; below 1024px the two hero lines stay on two lines in Chinese.
- The Chinese dictionary must be exactly this:
```json
{
  "Halyard — Settlement-Grade Rails for the Strata Network": "Halyard — 为 Strata 网络打造的结算级基础设施",
  "Home": "首页",
  "Products": "产品",
  "Partners": "合作伙伴",
  "News": "新闻",
  "Blog": "博客",
  "Careers": "招聘",
  "Company": "公司",
  "Get in Touch": "联系我们",
  "Menu": "菜单",
  "Settlement-Grade Rails": "为 Strata 网络打造",
  "for the Strata Network": "结算级基础设施",
  "Scroll down": "向下滚动",
  "Indexing...": "索引中...",
  "Routing...": "路由中...",
  "Foundation": "基础",
  "Engineered for Regulated Capital": "为受监管资本而生",
  "From minting to final settlement on one programmable stack": "从铸造到最终结算，一套可编程技术栈全部覆盖",
  "Halyard gives regulated institutions a single operating layer on Strata, joining token issuance, safekeeping and trade execution in one stack they can configure. Every module is permissioned by design, so teams set their own approval paths, roles and settlement rules while plugging into the core banking and treasury systems they already run.": "Halyard 为受监管机构在 Strata 上提供统一的运营层，把代币发行、资产托管与交易执行放进同一套可配置的技术栈。每个模块默认带权限控制，团队可以自定审批流程、角色与结算规则，同时接入现有的核心银行和资金系统。",
  "About Us": "关于我们",
  "Backed by market builders": "市场建设者的选择",
  "Our network reaches past the lab. We sponsor open-source tooling, fund research grants and run workshops, hackathons and meetups that bring engineers face to face with live settlement problems, so everything we ship is tested against both peer review and production load.": "我们的合作不止于实验室：赞助开源工具、资助研究课题，举办工作坊、黑客松与线下聚会，让工程师直接面对真实的结算难题。我们交付的每一项能力，都同时经过同行评审和生产负载的检验。",
  "Platform": "平台",
  "Modules": "模块",
  "A full set of configurable modules that let institutions plug into the Strata Network and its guarantees. Together they cover the whole journey of a digital asset, from compliant issuance through servicing, safekeeping and transfer.": "一整套可配置模块，让机构直接接入 Strata 网络及其保障。从合规发行到日常管理、托管与转移，覆盖数字资产的完整生命周期。",
  "Explore Modules": "查看全部模块",
  "Custody": "托管",
  "HL Vault Wallet": "HL Vault 钱包",
  "Self-custody wallet built for institutional desks, with policy controls and multi-party approval.": "为机构交易台打造的自托管钱包，支持策略控制与多方审批。",
  "Issuance": "发行",
  "Compliant issuance engine for creating, servicing and governing digital assets with rules embedded in contract logic.": "合规发行引擎：创建、管理并治理数字资产，规则直接写入合约逻辑。",
  "Yield": "收益",
  "Staking and yield rails that give institutions access to compliant returns across the Strata Network.": "质押与收益通道，让机构在 Strata 网络上获取合规回报。",
  "Settlement": "结算",
  "Confidential Transfer Rails": "保密转账通道",
  "Move digital assets with configurable privacy, selective disclosure and dependable settlement across multi-party workflows.": "以可配置的隐私、选择性披露和可靠结算，在多方流程中转移数字资产。",
  "Contracts": "合约",
  "Smart Contract Engineering": "智能合约开发",
  "Bespoke contract development so institutions can ship applications with audited logic, fine-grained control and tailored rollout.": "定制合约开发，帮助机构上线经过审计、控制精细、按需部署的应用。",
  "Network": "网络",
  "Validator Operations": "验证节点运维",
  "Strata Network infrastructure for institutional validation with steady uptime, hardened operations and fast onboarding.": "面向机构验证的 Strata 网络基础设施：稳定在线、安全运维、快速接入。",
  "Liquidity": "流动性",
  "Swap & Exchange Kit": "兑换与交易套件",
  "Swap infrastructure that lets institutions trade assets with privacy, full audit trails and final settlement.": "兑换基础设施，让机构在保护隐私、全程留痕的前提下完成交易与最终结算。",
  "Made for the systems markets already run on": "为市场正在运行的系统而设计",
  "Halyard lets institutions run digital assets inside governed, auditable environments. From first issuance to final execution, each component is built to slot into the financial systems and processes teams rely on today.": "Halyard 让机构在受治理、可审计的环境中运营数字资产。从首次发行到最终执行，每个组件都能嵌入团队今天依赖的金融系统与流程。",
  "Leading the shift to on-chain operations": "引领机构业务全面上链",
  "Tokenised Securities": "代币化证券",
  "Issue and service digital securities and real-world assets with compliance, permissions and controls enforced in the contract itself. Built for layered ownership, transfer restrictions and multi-jurisdiction rules.": "发行并管理数字证券与现实资产，合规、权限与控制直接在合约中执行。支持多层持有结构、转让限制和跨司法辖区规则。",
  "Treasury Management": "资金管理",
  "Private, secure movement of cash between entities, counterparties and regions. Gives treasury teams command of liquidity, sweeps and settlement with full visibility and reporting.": "在主体、交易对手与地区之间私密、安全地调拨资金。资金团队可以统筹流动性、归集与结算，并获得完整的可见性与报表。",
  "Payroll & Disbursements": "薪酬与付款",
  "Automated payouts of digital assets to staff, suppliers and partners, with scheduled runs, approval chains and reporting tailored to institutional operations.": "按计划向员工、供应商与合作方自动发放数字资产，审批链与报表按机构运营需求定制。",
  "Trading & Clearing": "交易与清算",
  "High-throughput rails for exchange, execution and final clearing. Built for heavy volume with deterministic outcomes, audit trails and integration into existing trading venues.": "面向兑换、执行与最终清算的高吞吐通道。为大交易量而建，结果确定、全程留痕，并能接入现有交易场所。",
  "Latest News": "最新动态",
  "Event": "活动",
  "Inside the largest in-person Strata builders weekend of 2026": "回顾 2026 年规模最大的 Strata 线下开发者周末",
  "Research": "研究",
  "Harborline settles $1.2B in tokenised repo: lessons from the pilot": "Harborline 完成 12 亿美元代币化回购结算：试点复盘",
  "Partnership": "合作",
  "Halyard backs a $40M mobile-money corridor with Kesho Pay": "Halyard 携手 Kesho Pay，支持 4000 万美元移动支付通道",
  "Product": "产品",
  "HL Vault Wallet adds policy-based approvals for treasury desks": "HL Vault 钱包为资金团队上线基于策略的审批",
  "What a year of on-chain collateral taught us about intraday liquidity": "链上抵押品运行一年，我们对日内流动性的新认识",
  "Halyard engineers host a validator workshop for university labs": "Halyard 工程师为高校实验室举办验证节点工作坊",
  "Opening our Singapore engineering office": "新加坡工程中心正式启用",
  "SAFEKEEPING": "托管",
  "MINTING": "铸造",
  "EXECUTION": "执行",
  "CLEARING & VALIDATION": "清算与验证",
  "Let's talk": "开始合作",
  "Ship on Strata with Halyard": "与 Halyard 一起在 Strata 上线",
  "One operating layer for institutions working at scale. Our engineers sit alongside partner teams to deliver solutions shaped around live financial systems.": "为规模化运营的机构准备的统一运营层。我们的工程师与合作方团队并肩工作，交付贴合真实金融系统的方案。",
  "Speak with": "与 Halyard",
  "the Halyard team": "团队聊聊",
  "Subscribe": "订阅",
  "Docs": "文档",
  "Media": "媒体",
  "Social": "社交媒体",
  "LinkedIn, Halyard": "领英 · Halyard",
  "X, Halyard": "X · Halyard",
  "X, HL Vault": "X · HL Vault",
  "All rights reserved.": "保留所有权利。",
  "©2026 Halyard": "©2026 Halyard",
  "Privacy Policy": "隐私政策",
  "Terms of Use": "使用条款",
  "Cookie Settings": "Cookie 设置",
  "Halyard home": "Halyard 首页",
  "Primary": "主导航",
  "Language": "语言",
  "Circuit drawing of a processor core": "处理器核心的电路线稿",
  "Circuit drawing of nested traces with nodes": "带节点的嵌套走线电路线稿",
  "Circuit drawing of concentric squares": "同心方框电路线稿",
  "Circuit drawing of a routed bus with a gate": "带门节点的总线走线线稿",
  "Circuit drawing of overlapping register blocks": "重叠寄存器块的电路线稿",
  "Circuit drawing of stepped trace bundles": "阶梯状走线束线稿",
  "Circuit drawing of two crossing trace bundles": "两组交错走线束线稿",
  "Line drawing of three office towers seen from below": "仰视三座写字楼的线稿",
  "Line drawing of a room full of laptops": "满屋笔记本电脑的线稿",
  "Line drawing of a tower sending signal rings": "发射信号波纹的高塔线稿",
  "Line drawing of arrows crossing a corridor": "箭头穿过通道的线稿",
  "Line drawing of a globe with meridians": "带经线的地球线稿",
  "Line drawing of a rising bar chart": "上升柱状图线稿",
  "Line drawing of concentric rings": "同心圆环线稿",
  "Line drawing of stacked blocks": "堆叠方块线稿",
  "Work email": "工作邮箱"
}
```

16. Design Constraints (do not deviate):
- Use exactly these colors: cobalt `#044ab3`, ink `#151515`, white `#ffffff`, signal cyan `#70e3fe` (only inside pixel seams), steel `#5b5b5b` (footer column headings), hover blues `#e6edf8` / `#0a3f94`, and the white/cobalt alpha tints listed above. No other accent colors.
- Do not add box-shadows or CSS gradients anywhere; depth comes only from flat color blocks, translucent tiles and 1px lines.
- Every section is a full-bleed flat color (cobalt, ink or white); section changes happen only through the pixel seams, never through fades.
- Only font weights 400 and 500 (500 only for button labels); headings are always 400.
- Corners stay square to nearly square: 2–5.4px radii only, no pills, no rounded cards beyond 5.4px; news cards and tags are square.
- No photographs, stock images or videos; every picture is white line art generated by the helpers.
- Do not add sections, badges, icons or copy that are not listed above.
