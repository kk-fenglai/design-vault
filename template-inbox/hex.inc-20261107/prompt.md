Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark-green studio site with a fixed left sidebar, a mint geometric banner, and a long list of colour-framed case-study cards with drawn SVG art, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter Tight 300/400/500 for Latin, Noto Sans SC 300/400/500 for Chinese) and set the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Noto+Sans+SC:wght@300;400;500&display=swap`
```css
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&family=Noto+Sans+SC:wght@300;400;500&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #031b1d;
  --color-ink2: #041c1e;
  --color-mint: #21ffbc;
  --color-mist: #ebebeb;
  --color-grey: #d9d9d9;
  --color-teal: #0e4a4d;
  --color-line: rgba(14, 90, 88, 0.21);
}
html { background: #031b1d; color: #ebebeb; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
```

2. Custom CSS Effects:
Add this exact CSS. `.contact-card` is the only box-shadow on the page (a 4px mint ring at 10% opacity, no blur). `.note-grad` is the only gradient (the fourth note card's art). `.lang-btn` styles the two language buttons; the pressed one is a light chip.
```css
.contact-card { box-shadow: 0 0 0 4px rgba(183, 255, 233, 0.1); }
.note-grad { background: radial-gradient(120% 140% at 30% 50%, #1a6fd0 0%, #0a4fa0 45%, #06306a 100%); }
.lang-btn { height: 24px; min-width: 30px; padding: 0 6px; border-radius: 4px; font-size: 12px; line-height: 24px; color: #ebebeb; background: transparent; border: 0; cursor: pointer; transition: background-color .2s, color .2s; }
.lang-btn[aria-pressed="true"] { background: #ebebeb; color: #031b1d; }
.lang-btn:hover { color: #21ffbc; }
.lang-btn[aria-pressed="true"]:hover { color: #031b1d; }
@media (prefers-reduced-motion: reduce) { * { transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in `<div className="min-h-screen bg-ink font-sans text-mist">`. Page background is the solid colour `#031b1d`; no background image, video, pattern or gradient behind the page.
- No external images or videos anywhere. Every visual (banner, wordmark, hero product mock, case art, note art, contact tile) is inline SVG drawn from the generators below.
- Animation: there are no entrance animations and no scroll-reveal animations anywhere (content is visible on load). The only motion is the contact-card pointer parallax (section 6) and 200ms colour transitions on hover.

4. Content Wrapper:
Below a fixed `<Header>`, add `<div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[460px_minmax(0,1fr)] lg:pr-5">` holding, in this exact order: `<Sidebar>` (left column) and `<main className="max-w-[1440px] px-5 pb-24 pt-[98px] lg:px-0 lg:pt-0">` (right column, 960px wide at 1440). Inside `<main>`, in this exact order: Banner + Hero, Case Studies, Partners, Rules, Notes, Reach Out, Mobile Footer.

5. The Header (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 h-[73px] border-b border-line bg-ink lg:h-[57px]`, inner `mx-auto flex h-full max-w-[1440px] items-center px-5`.
- Animation: none on load; links and the button use `transition-colors duration-200`.
- Content, left to right:
  - Logo (`<a aria-label="QUAD" className="shrink-0 lg:w-[440px]">`): a mint ring `<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="4"/></svg>` followed by the pixel wordmark `pixelMark(false)` (section 6) in an `h-[18px] w-[52px]` svg, wrapped in `flex items-center gap-1.5 text-mint`.
  - Links (`<nav className="hidden items-center lg:flex">`, starts at x = 460 so it lines up with the main column): "Home", "Work", "Clients", "About", "Web Work", "Archive", "Notes", "/Rejects". Each `rounded-lg px-2 py-1.5 text-sm transition-colors duration-200 hover:bg-[#0b2d2f]`; the first ("Home") also has `bg-[#0b2d2f]` as the active state.
  - Right group `ml-auto flex items-center gap-3`: CTA "Get in touch" (`inline-flex h-8 items-center rounded px-2 text-base text-ink bg-white ring-2 ring-[#0b2d2f] transition-colors duration-200 hover:bg-mint`; this exact class string is the primary button everywhere), then the language switch (section 14), then below `lg` a menu button `aria-label="Sections"` (`flex h-8 w-8 items-center justify-center text-mint lg:hidden`) with lucide `Menu` (size 28, strokeWidth 2).
  - The menu button toggles a panel under the bar: `border-b border-line bg-ink px-5 pb-5 lg:hidden` listing the same 8 links, each `block border-t border-line py-3 text-lg`.

6. The Sidebar (`<aside className="hidden lg:block">`):
- Container: `sticky top-0 flex h-screen flex-col px-5 pt-[57px]` (it stays in view while the right column scrolls).
- Content, top to bottom:
  - Sub links `flex flex-col pt-3`: "Work", "About", "Websites", "Archive", each `w-fit rounded-lg px-2 py-1 text-sm transition-colors duration-200 hover:bg-[#0b2d2f]`.
  - Contact card: `<a className="contact-card relative mt-[96px] block h-[236px] w-[320px] rounded-lg bg-mist text-ink">`, empty except a bottom row: "Start a project" (`absolute bottom-5 left-6 text-sm`) and a long arrow `<svg width="36" height="14" viewBox="0 0 36 14" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M0 7h34M28 1l6 6-6 6"/></svg>` (`absolute bottom-[18px] right-6`).
  - Pointer parallax on that row: track `pointermove` on window, `px = clientX - innerWidth / 2`, smooth with `useSpring(px, { stiffness: 120, damping: 20 })`; the label moves `x = v * -0.012`, the arrow `x = v * 0.012` (about ±8px at the edges, horizontal only). Off when `useReducedMotion()` is true.
  - About text `mt-auto text-sm font-light leading-[21px]`: "QUAD is an independent design studio." line break "Run by Mira Okafor."
  - Pixel wordmark `mt-5`: `pixelMark(true)` in an svg `h-[115px] w-[320px]`, `viewBox="0 0 322 112"`, `preserveAspectRatio="xMinYMid meet"`, `shapeRendering="crispEdges"`.
  - Bottom row `mb-6 mt-4 flex w-[320px] items-center justify-between border-t border-line pt-4 text-sm`: "X", "LinkedIn", "Medium", "IG", "Dribbble" (`flex gap-2`, `hover:text-mint`) and "hello@quad.studio".
- Pixel wordmark and shared SVG helpers (must be exactly this code):
```ts
type El = [string, Record<string, any>];
const PIX: Record<string, string[]> = {
  "Q": [
    ".###.",
    "#...#",
    "#...#",
    "#...#",
    "#.#.#",
    "#..#.",
    ".##.#"
  ],
  "U": [
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    ".###."
  ],
  "A": [
    ".###.",
    "#...#",
    "#...#",
    "#####",
    "#...#",
    "#...#",
    "#...#"
  ],
  "D": [
    "####.",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    "#...#",
    "####."
  ]
};
function pixelMark(rings = true): El[] {
  const out: El[] = [];
  "QUAD".split("").forEach((ch, li) => PIX[ch].forEach((row: string, y: number) => row.split("").forEach((p: string, x: number) => {
    if (p === "#") out.push(["rect", { x: (li * 6 + x) * 14, y: y * 16, width: 14.4, height: 16.4, fill: "#21ffbc" }]);
  })));
  if (rings) [[0, 1], [1, 6], [2, 3], [3, 5]].forEach(([li, y]) => {
    const cx = (li * 6 + (li === 1 ? 2 : 0)) * 14 + 7, cy = y * 16 + 8;
    out.push(["circle", { cx, cy, r: 6.5, fill: "#0e4a4d" }], ["circle", { cx, cy, r: 2.8, fill: "#21ffbc" }]);
  });
  return out;
}
function Shapes({ list }: { list: El[] }) {
  return <>{list.map(([tag, { children, ...a }], k) => createElement(tag, { key: k, ...a }, children))}</>;
}
function Svg({ vb, list, className = "", slice = false, crisp = false }: { vb: string; list: El[]; className?: string; slice?: boolean; crisp?: boolean }) {
  return (
    <svg viewBox={vb} className={className} aria-hidden="true" preserveAspectRatio={slice ? "xMidYMid slice" : "xMinYMid meet"} shapeRendering={crisp ? "crispEdges" : undefined}>
      <Shapes list={list} />
    </svg>
  );
}
```

7. Banner + Hero:
- Banner: `<div className="hidden h-[180px] overflow-hidden rounded-lg lg:block">` with `<svg viewBox="0 0 960 180" preserveAspectRatio="xMidYMid slice" className="h-full w-full">` rendering these exact shapes (mint blocks, teal rings, slanted cuts; transparent background): `const BANNER: El[] = [["rect",{"x":0,"y":0,"width":108,"height":180,"fill":"#21ffbc"}],["circle",{"cx":54,"cy":98,"r":40,"fill":"#0e4a4d"}],["circle",{"cx":54,"cy":98,"r":16,"fill":"#21ffbc"}],["rect",{"x":202,"y":0,"width":110,"height":180,"fill":"#21ffbc"}],["rect",{"x":278,"y":138,"width":34,"height":42,"fill":"#0e4a4d"}],["rect",{"x":202,"y":0,"width":34,"height":6,"fill":"#031b1d"}],["rect",{"x":360,"y":26,"width":230,"height":154,"fill":"#21ffbc"}],["rect",{"x":452,"y":0,"width":22,"height":82,"fill":"#0e4a4d"}],["circle",{"cx":408,"cy":128,"r":30,"fill":"#0e4a4d"}],["circle",{"cx":408,"cy":128,"r":12,"fill":"#21ffbc"}],["polygon",{"points":"608,180 690,0 778,0 778,180","fill":"#21ffbc"}],["circle",{"cx":712,"cy":64,"r":46,"fill":"#0e4a4d"}],["circle",{"cx":712,"cy":64,"r":18,"fill":"#21ffbc"}],["polygon",{"points":"790,0 880,0 960,180 870,180","fill":"#21ffbc"}],["polygon",{"points":"880,0 960,0 960,180","fill":"#21ffbc","fillOpacity":0.55}]];`
- Hero wrapper `flex flex-col lg:mt-8`:
  - Headline `<h1 className="text-[40px] font-normal leading-[44px] tracking-[-0.4px]">`: `<span className="text-mint">QUAD</span>` + " is a full-cycle design studio for technology companies."
  - Paragraph `mt-4 text-base font-light leading-6 lg:mt-3`: "An experimental studio shaping category-defining brands for frontier companies."
  - Product frame `mt-6 flex h-[200px] items-center justify-center rounded-lg bg-mist sm:h-[320px] lg:mt-5 lg:h-[540px]` holding `relative aspect-[685/378] w-[71%] overflow-hidden`: the svg `heroMock()` (`viewBox="0 0 685 378"`, `absolute inset-0 h-full w-full`), and on top: "Mesh, curve and surface tools. Built for speed." (`absolute left-[5%] top-[13%] w-[50%] text-[clamp(10px,2.2vw,31px)] font-light leading-[1.12] text-white`), "A modelling workflow tuned for flow: fast fillets, tidy surfaces and direct editing." (`absolute bottom-[10%] left-[5%] w-[34%] text-[clamp(5px,0.65vw,9px)] leading-[1.4] text-white/80`), "TRY IT" (`absolute bottom-[14.6%] left-[41.6%] text-[clamp(4px,0.5vw,7px)] font-medium text-ink`, sits on the mint chip drawn in the svg). Do not use flex rows inside this mock.
```ts
function heroMock(): El[] {
  const S: El[] = [["rect", { x: 0, y: 0, width: 685, height: 378, fill: "#050505" }]];
  [20, 395].forEach((x) => S.push(["line", { x1: x, y1: 0, x2: x, y2: 378, stroke: "#ffffff", strokeOpacity: 0.12 }]));
  [28, 190, 284, 350].forEach((y) => S.push(["line", { x1: 0, y1: y, x2: 685, y2: y, stroke: "#ffffff", strokeOpacity: 0.12 }]));
  S.push(["line", { x1: 20, y1: 28, x2: 395, y2: 190, stroke: "#ffffff", strokeOpacity: 0.1 }], ["line", { x1: 395, y1: 28, x2: 20, y2: 190, stroke: "#ffffff", strokeOpacity: 0.1 }]);
  const pts: number[][] = [];
  for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) pts.push([420 + col * 62 + row * -14 + (col * col) * 2, 12 + row * 88 + col * 4]);
  S.push(["polygon", { points: `${pts[6][0]},${pts[6][1]} ${pts[8][0]},${pts[8][1]} ${pts[13][0]},${pts[13][1]} ${pts[11][0]},${pts[11][1]}`, fill: "#ff6a1a", fillOpacity: 0.28 }]);
  S.push(["polygon", { points: `${pts[16][0]},${pts[16][1]} ${pts[17][0]},${pts[17][1]} ${pts[22][0]},${pts[22][1]} ${pts[21][0]},${pts[21][1]}`, fill: "#ff6a1a", fillOpacity: 0.28 }]);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) { const a = pts[row * 5 + col], b = pts[row * 5 + col + 1]; S.push(["line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#ff6a1a", strokeOpacity: 0.8 }]); }
  for (let row = 0; row < 4; row++) for (let col = 0; col < 5; col++) { const a = pts[row * 5 + col], b = pts[(row + 1) * 5 + col]; S.push(["line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#ff6a1a", strokeOpacity: 0.6 }]); }
  pts.forEach(([x, y]) => S.push(["rect", { x: x - 9, y: y - 9, width: 18, height: 18, fill: "none", stroke: "#21ffbc", strokeOpacity: 0.7 }], ["rect", { x: x - 4, y: y - 4, width: 8, height: 8, fill: "#21ffbc", transform: `rotate(45 ${x} ${y})` }]));
  S.push(["rect", { x: 276, y: 302, width: 64, height: 22, fill: "none", stroke: "#21ffbc", strokeDasharray: "2 2" }], ["rect", { x: 284, y: 307, width: 48, height: 12, fill: "#21ffbc" }]);
  return S;
}
```
  - Client logo row `mt-8 grid grid-cols-4 gap-x-2 gap-y-5 lg:flex lg:flex-wrap lg:gap-x-6 lg:gap-y-6` (wraps to 9 + 8 at 1440): 17 text wordmarks, each `flex min-w-0 items-center gap-1 whitespace-nowrap text-[12px] leading-none text-mist lg:min-w-[64px] lg:gap-1.5 lg:text-[18px]` + its style, with an 18×18 glyph svg (`h-3 w-3 shrink-0 lg:h-[18px] lg:w-[18px]`, inner markup from GLYPHS[i]) before the name.
```ts
const LOGOS = ["Arclight","Vexo","Strata","Tandem","Hollowpine","Oberon","Mirr","Nettle","Coda","Pixelfern","Brisa","Glyphworks","Ravel","Kilo","Driftly","Seastack","Norma"];
const LOGO_STYLE = ["font-medium","font-normal lowercase","font-medium tracking-wide uppercase lg:text-[15px]","font-light","font-normal","font-medium","font-light lowercase","font-medium","font-normal italic","font-light","font-medium lowercase","font-normal","font-medium uppercase lg:text-[15px] tracking-wide","font-light","font-normal italic","font-medium","font-light uppercase lg:text-[15px] tracking-wide"];
const GLYPHS = [
  "<circle cx=\"9\" cy=\"9\" r=\"7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/>",
  "<path d=\"M2 16 9 2l7 14z\" fill=\"currentColor\"/>",
  "<rect x=\"2\" y=\"2\" width=\"14\" height=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"/><rect x=\"6.5\" y=\"6.5\" width=\"5\" height=\"5\" fill=\"currentColor\"/>",
  "<path d=\"M2 4h6v10H2zM10 4h6v10h-6z\" fill=\"currentColor\"/>",
  "<path d=\"M9 1 17 9 9 17 1 9z\" fill=\"currentColor\"/>",
  "<circle cx=\"9\" cy=\"9\" r=\"8\" fill=\"currentColor\"/><circle cx=\"9\" cy=\"9\" r=\"3\" fill=\"#031b1d\"/>",
  "<path d=\"M3 15 15 3M8 15 15 8M3 10 10 3\" stroke=\"currentColor\" stroke-width=\"2.4\"/>",
  "<path d=\"M9 2v14M2 9h14\" stroke=\"currentColor\" stroke-width=\"4\"/>",
  "<path d=\"M2 9a7 7 0 0 1 14 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"2\" y=\"11\" width=\"14\" height=\"4\" fill=\"currentColor\"/>",
  "<path d=\"M2 2h7v7H2zM9 9h7v7H9z\" fill=\"currentColor\"/>",
  "<path d=\"M1 12c3-6 5-6 8 0s5 6 8 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"/>",
  "<path d=\"M2 2h14v4H6v4h8v4H6v2H2z\" fill=\"currentColor\"/>",
  "<circle cx=\"5\" cy=\"9\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"13\" cy=\"9\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>",
  "<path d=\"M2 16V2l14 14V2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\"/>",
  "<path d=\"M1 9h4l2-6 4 12 2-6h4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\"/>",
  "<path d=\"M3 16 9 2l6 14M5.5 11h7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/>",
  "<rect x=\"1\" y=\"5\" width=\"16\" height=\"8\" rx=\"4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\"/>"
];
```

8. Case Studies:
- Title `<h2 className="mt-10 text-[32px] font-normal leading-[35px] tracking-[-0.4px]">`: "selected case studies:"
- List `mt-8 flex flex-col gap-5` of 15 cards. Each card `<a className="case block rounded-lg p-4 text-ink" style={{ background: frame }}>`: art box `h-[200px] overflow-hidden rounded-lg sm:h-[340px] lg:h-[522px]` with `<svg viewBox="0 0 928 522" preserveAspectRatio="xMidYMid slice" className="h-full w-full">` rendering `art(card, index)`; then the title `<h3 className="mt-3 text-xl font-light leading-[1.1] tracking-[-0.4px] lg:text-2xl">` and the tags `<p className="mt-2 text-sm">`. Card text is always `#031b1d`, even on the blue and green frames. Hover: none (no lift, no scale, no shadow).
- Cards (frame colour rotates; the art panel gets its own colour; client names are fictional), must be exactly this data:
```ts
type Art = { client: string; bg: string; fg: string; acc: string; kind: string };
type Case = Art & { title: string; tags: string; frame: string };
const CASES: Case[] = [
  {
    "client": "Arclight",
    "title": "Arclight: giving a dense observability tool a sense of play.",
    "tags": "Brand Identity",
    "frame": "#ffffff",
    "bg": "#141414",
    "fg": "#3fc8ff",
    "acc": "#ffd000",
    "kind": "grid"
  },
  {
    "client": "Vexo",
    "title": "Building a voltage-bright identity system for Vexo",
    "tags": "Brand Identity",
    "frame": "#fafafa",
    "bg": "#0a0f2e",
    "fg": "#21ffbc",
    "acc": "#ff6ad5",
    "kind": "converge"
  },
  {
    "client": "Strata",
    "title": "Strata: borrowing the order of old libraries for a search engine",
    "tags": "Full-Cycle Rebrand",
    "frame": "#3452f1",
    "bg": "#111111",
    "fg": "#e8e8e8",
    "acc": "#3452f1",
    "kind": "nodes"
  },
  {
    "client": "Tandem",
    "title": "Tandem: a modular visual language drawn from the flow state",
    "tags": "Brand, Strategy",
    "frame": "#c3c3c3",
    "bg": "#e9e9e9",
    "fg": "#1a1a1a",
    "acc": "#ff5a1f",
    "kind": "waves"
  },
  {
    "client": "Hollowpine",
    "title": "Cells through geometry for Hollowpine",
    "tags": "Brand, Web",
    "frame": "#acd7ff",
    "bg": "#2b2f8f",
    "fg": "#acd7ff",
    "acc": "#ffffff",
    "kind": "dots"
  },
  {
    "client": "Oberon",
    "title": "Signal through noise for Oberon",
    "tags": "Brand, Strategy",
    "frame": "#ffd000",
    "bg": "#050505",
    "fg": "#ff6a1a",
    "acc": "#ffd000",
    "kind": "plot"
  },
  {
    "client": "Mirr",
    "title": "Mirr: showing code review as an oddly calming sort",
    "tags": "Brand, Strategy",
    "frame": "#00e6f6",
    "bg": "#0b4f5c",
    "fg": "#ffffff",
    "acc": "#ff3b3b",
    "kind": "bars"
  },
  {
    "client": "Nettle",
    "title": "Nettle: research software drawn by a pen plotter.",
    "tags": "Full-Cycle Revamp",
    "frame": "#d4d1c7",
    "bg": "#f4f1ea",
    "fg": "#2a2a2a",
    "acc": "#3452f1",
    "kind": "circles"
  },
  {
    "client": "Coda",
    "title": "Coda: a warmer voice for autonomous software",
    "tags": "Web, Brand",
    "frame": "#ebeae6",
    "bg": "#1f6f4a",
    "fg": "#9fe3b9",
    "acc": "#ffb020",
    "kind": "grid"
  },
  {
    "client": "Pixelfern",
    "title": "Pixelfern: rebranding a home for builders and tinkerers",
    "tags": "Brand, Strategy",
    "frame": "#ffffff",
    "bg": "#3452f1",
    "fg": "#ffffff",
    "acc": "#21ffbc",
    "kind": "waves"
  },
  {
    "client": "Brisa",
    "title": "Bringing Brisa's new identity to life with a fresh website and product story",
    "tags": "Web, Product",
    "frame": "#f7f3ef",
    "bg": "#1b1b1b",
    "fg": "#f7f3ef",
    "acc": "#ff6a1a",
    "kind": "nodes"
  },
  {
    "client": "Glyphworks",
    "title": "Glyphworks: a crisp system spun out of the spreadsheet grid",
    "tags": "Brand Identity",
    "frame": "#c9eaff",
    "bg": "#0d1b4d",
    "fg": "#c9eaff",
    "acc": "#ffd000",
    "kind": "dots"
  },
  {
    "client": "Ravel",
    "title": "Ravel: defining the visual system for agent workflows",
    "tags": "Full-Cycle Rebrand",
    "frame": "#00f701",
    "bg": "#000000",
    "fg": "#00f701",
    "acc": "#ff6ad5",
    "kind": "bars"
  },
  {
    "client": "Kilo",
    "title": "Kilo: picturing the memory layer of a brand",
    "tags": "Brand",
    "frame": "#ccfff8",
    "bg": "#24288a",
    "fg": "#ccfff8",
    "acc": "#21ffbc",
    "kind": "converge"
  },
  {
    "client": "Driftly",
    "title": "Driftly: an open invitation to let your mind wander",
    "tags": "Full-Cycle Rebrand",
    "frame": "#f1ede7",
    "bg": "#ffd000",
    "fg": "#1a1a1a",
    "acc": "#031b1d",
    "kind": "circles"
  }
];
```
- Art generator (lines, grids, waveforms, dots, rings, nodes; a fictional client wordmark in Inter Tight inside each panel), must be exactly this code:
```ts
const W = 928, H = 522;
const rng = (seed: number) => { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
// ---------- drawn art (all SVG, no images) ----------
function art(c: Art, i: number, w = W, h = H): El[] {
  const S: El[] = [["rect", { x: 0, y: 0, width: w, height: h, fill: c.bg }]];
  const r = rng(i * 97 + 13);
  const txt = (x: number, y: number, size: number, fill: string, extra: Record<string, unknown> = {}): El => ["text", { x, y, fill, fontSize: size, fontFamily: "Inter Tight, sans-serif", fontWeight: 500, letterSpacing: -1, children: c.client, ...extra }];
  if (c.kind === "grid") {
    for (let x = 58; x < w; x += 116) S.push(["line", { x1: x, y1: 0, x2: x, y2: h, stroke: c.fg, strokeOpacity: 0.22, strokeDasharray: "2 4" }]);
    for (let y = 77; y < h; y += 122) S.push(["line", { x1: 0, y1: y, x2: w, y2: y, stroke: c.fg, strokeOpacity: 0.22, strokeDasharray: "2 4" }]);
    S.push(["line", { x1: 0, y1: 261, x2: 700, y2: 261, stroke: c.fg, strokeWidth: 1.5 }]);
    [0, 470, 590].forEach((x: number) => S.push(["rect", { x, y: 249, width: 24, height: 24, fill: c.fg }]));
    S.push(["rect", { x: 648, y: 199, width: 124, height: 124, fill: "none", stroke: c.fg, strokeWidth: 1.5 }]);
    S.push(["rect", { x: 668, y: 219, width: 84, height: 84, fill: c.fg }]);
    S.push(["rect", { x: 588, y: 140, width: 60, height: 60, fill: c.acc }]);
    S.push(["rect", { x: 780, y: 332, width: 100, height: 100, fill: c.acc, fillOpacity: 0.7 }]);
    S.push(["rect", { x: 820, y: 130, width: 18, height: 18, fill: c.fg }]);
    S.push(["rect", { x: 70, y: 233, width: 330, height: 56, fill: c.bg }], ["rect", { x: 70, y: 233, width: 330, height: 56, fill: c.fg, fillOpacity: 0.16 }]);
    S.push(txt(92, 272, 30, c.fg, { letterSpacing: 4, children: c.client.toUpperCase() + " :: 01" }));
  } else if (c.kind === "converge") {
    for (let k = 0; k < 10; k++) {
      const x0 = -260 + k * 150, x1 = x0 + 96, t0 = 464 + (x0 - 464) * 0.18, t1 = 464 + (x1 - 464) * 0.18;
      S.push(["polygon", { points: `${t0},0 ${t1},0 ${x1},${h} ${x0},${h}`, fill: k % 2 ? c.fg : c.acc, fillOpacity: 0.3 + (k % 3) * 0.22 }]);
    }
    for (let k = 0; k < 4; k++) S.push(["rect", { x: 560 + k * 70, y: 90 + k * 60, width: 90, height: 60, fill: c.fg, fillOpacity: 0.5, transform: `skewX(-18)` }]);
    S.push(txt(48, 470, 64, "#ffffff"));
  } else if (c.kind === "nodes") {
    const cx = w / 2;
    for (const side of [-1, 1]) for (let j = 0; j < 7; j++) {
      const x = cx + side * (120 + j * 48), y = 40 + j * 66;
      S.push(["line", { x1: cx, y1: 130, x2: x, y2: y, stroke: c.fg, strokeOpacity: 0.7 }]);
      S.push(["line", { x1: x, y1: y, x2: side < 0 ? 0 : w, y2: y + 90, stroke: c.fg, strokeOpacity: 0.45 }]);
      S.push(["circle", { cx: x, cy: y, r: 11, fill: c.bg, stroke: c.fg }]);
    }
    S.push(["line", { x1: cx, y1: 0, x2: cx, y2: h, stroke: c.fg, strokeOpacity: 0.5 }]);
    S.push(["rect", { x: cx - 48, y: 170, width: 96, height: 150, fill: c.acc }]);
    S.push(["path", { d: `M${cx - 32} 190 L${cx + 32} 300 M${cx + 32} 190 L${cx - 32} 300 M${cx - 32} 190 H${cx + 32} M${cx - 32} 300 H${cx + 32}`, stroke: "#ffffff", strokeWidth: 8, fill: "none" }]);
    S.push(txt(cx, 440, 44, c.fg, { textAnchor: "middle" }));
  } else if (c.kind === "waves") {
    for (let k = 0; k < 8; k++) {
      const y0 = 110 + k * 46, amp = 18 + k * 4, f = 0.012 + k * 0.0015;
      const pts: string[] = [];
      for (let x = 0; x <= w; x += 8) pts.push(`${x},${(y0 + Math.sin(x * f + k) * amp).toFixed(1)}`);
      S.push(["polyline", { points: pts.join(" "), fill: "none", stroke: k === 4 ? c.acc : c.fg, strokeWidth: k === 4 ? 5 : 2 }]);
    }
    S.push(txt(48, 84, 48, c.fg));
  } else if (c.kind === "dots") {
    for (let y = 13; y < h; y += 26) for (let x = 13; x < w; x += 26) {
      const d = Math.hypot(x - 640, y - 260), rr = Math.max(1.2, 10 - d / 36);
      S.push(["circle", { cx: x, cy: y, r: rr.toFixed(1), fill: c.fg }]);
    }
    S.push(txt(56, 290, 76, c.acc, { fontWeight: 300 }));
  } else if (c.kind === "plot") {
    for (let x = 0; x < w; x += 58) S.push(["line", { x1: x, y1: 0, x2: x, y2: h, stroke: c.fg, strokeOpacity: 0.12 }]);
    for (let y = 0; y < h; y += 58) S.push(["line", { x1: 0, y1: y, x2: w, y2: y, stroke: c.fg, strokeOpacity: 0.12 }]);
    const curves = [[20, 500, 260, 60, 520, 640, 900, 120], [0, 300, 300, 520, 600, 0, 928, 380], [100, 0, 300, 400, 700, 480, 860, 0]];
    curves.forEach(([x0, y0, ax, ay, bx, by, x1, y1], k: number) => {
      const col = [c.fg, c.acc, "#ffffff"][k];
      S.push(["path", { d: `M${x0} ${y0} C${ax} ${ay} ${bx} ${by} ${x1} ${y1}`, fill: "none", stroke: col, strokeWidth: 2 }]);
      S.push(["line", { x1: x0, y1: y0, x2: ax, y2: ay, stroke: col, strokeOpacity: 0.5 }]);
      S.push(["circle", { cx: ax, cy: ay, r: 6, fill: col }]);
    });
    S.push(txt(w / 2, 300, 104, "#ffffff", { textAnchor: "middle", fontWeight: 400 }));
  } else if (c.kind === "bars") {
    const n = 116, bw = w / n;
    for (let k = 0; k < n; k++) {
      const top = 40 + (k / n) * 60 + r() * 50, bot = 30 + (k / n) * 120 + r() * 70;
      S.push(["rect", { x: (k * bw).toFixed(1), y: 0, width: (bw - 1.5).toFixed(1), height: top.toFixed(0), fill: c.fg }]);
      S.push(["rect", { x: (k * bw).toFixed(1), y: (h - bot).toFixed(0), width: (bw - 1.5).toFixed(1), height: bot.toFixed(0), fill: c.fg }]);
    }
    S.push(["rect", { x: 470, y: 0, width: 3, height: 70, fill: c.acc }]);
    S.push(txt(w / 2, 290, 84, c.fg, { textAnchor: "middle" }));
  } else if (c.kind === "circles") {
    for (let rad = 30; rad < 640; rad += 36) S.push(["circle", { cx: w / 2, cy: h / 2, r: rad, fill: "none", stroke: c.fg, strokeWidth: 9, strokeOpacity: 0.28 }]);
    [[120, 90], [760, 380], [700, 110]].forEach(([x, y]) => S.push(["rect", { x, y, width: 46, height: 46, fill: c.acc }]));
    S.push(["rect", { x: w / 2 - 170, y: h / 2 - 42, width: 340, height: 84, rx: 8, fill: c.bg }]);
    S.push(txt(w / 2, h / 2 + 18, 52, c.fg, { textAnchor: "middle" }));
  }
  return S;
}

function pixelMark(rings = true): El[] {
  const out: El[] = [];
  "QUAD".split("").forEach((ch, li) => PIX[ch].forEach((row: string, y: number) => row.split("").forEach((p: string, x: number) => {
    if (p === "#") out.push(["rect", { x: (li * 6 + x) * 14, y: y * 16, width: 14.4, height: 16.4, fill: "#21ffbc" }]);
  })));
  if (rings) [[0, 1], [1, 6], [2, 3], [3, 5]].forEach(([li, y]) => {
    const cx = (li * 6 + (li === 1 ? 2 : 0)) * 14 + 7, cy = y * 16 + 8;
    out.push(["circle", { cx, cy, r: 6.5, fill: "#0e4a4d" }], ["circle", { cx, cy, r: 2.8, fill: "#21ffbc" }]);
  });
  return out;
}

function heroMock(): El[] {
  const S: El[] = [["rect", { x: 0, y: 0, width: 685, height: 378, fill: "#050505" }]];
  [20, 395].forEach((x) => S.push(["line", { x1: x, y1: 0, x2: x, y2: 378, stroke: "#ffffff", strokeOpacity: 0.12 }]));
  [28, 190, 284, 350].forEach((y) => S.push(["line", { x1: 0, y1: y, x2: 685, y2: y, stroke: "#ffffff", strokeOpacity: 0.12 }]));
  S.push(["line", { x1: 20, y1: 28, x2: 395, y2: 190, stroke: "#ffffff", strokeOpacity: 0.1 }], ["line", { x1: 395, y1: 28, x2: 20, y2: 190, stroke: "#ffffff", strokeOpacity: 0.1 }]);
  const pts: number[][] = [];
  for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) pts.push([420 + col * 62 + row * -14 + (col * col) * 2, 12 + row * 88 + col * 4]);
  S.push(["polygon", { points: `${pts[6][0]},${pts[6][1]} ${pts[8][0]},${pts[8][1]} ${pts[13][0]},${pts[13][1]} ${pts[11][0]},${pts[11][1]}`, fill: "#ff6a1a", fillOpacity: 0.28 }]);
  S.push(["polygon", { points: `${pts[16][0]},${pts[16][1]} ${pts[17][0]},${pts[17][1]} ${pts[22][0]},${pts[22][1]} ${pts[21][0]},${pts[21][1]}`, fill: "#ff6a1a", fillOpacity: 0.28 }]);
  for (let row = 0; row < 5; row++) for (let col = 0; col < 4; col++) { const a = pts[row * 5 + col], b = pts[row * 5 + col + 1]; S.push(["line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#ff6a1a", strokeOpacity: 0.8 }]); }
  for (let row = 0; row < 4; row++) for (let col = 0; col < 5; col++) { const a = pts[row * 5 + col], b = pts[(row + 1) * 5 + col]; S.push(["line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: "#ff6a1a", strokeOpacity: 0.6 }]); }
  pts.forEach(([x, y]) => S.push(["rect", { x: x - 9, y: y - 9, width: 18, height: 18, fill: "none", stroke: "#21ffbc", strokeOpacity: 0.7 }], ["rect", { x: x - 4, y: y - 4, width: 8, height: 8, fill: "#21ffbc", transform: `rotate(45 ${x} ${y})` }]));
  S.push(["rect", { x: 276, y: 302, width: 64, height: 22, fill: "none", stroke: "#21ffbc", strokeDasharray: "2 2" }], ["rect", { x: 284, y: 307, width: 48, height: 12, fill: "#21ffbc" }]);
  return S;
}
```
- Under the list: "View more work" (`mt-2 block h-[34px] rounded bg-grey text-center text-sm leading-[34px] text-ink transition-colors duration-200 hover:bg-mist`).

9. Partners:
- Container `mt-16 grid gap-x-8 gap-y-10 border-t border-line pt-8 md:grid-cols-3`, six items. Each: wordmark `flex items-center gap-2 text-2xl` + LOGO_STYLE[g], with a 22px glyph GLYPHS[g]; then `<p className="mt-3 max-w-[290px] text-sm font-light leading-[21px]">`.
- Items as [name, text, glyph index]: [["Arclight","We led brand initiatives across product, physical spaces and live events.",0],["Strata","A library-inspired rebrand built around the idea of a perfect answer.",2],["Vexo","Fluid marketing sites and launch visuals for a fast-moving hardware team.",1],["Tandem","Landing pages, pitch decks and campaign kits across every platform.",3],["Coda","Revamps and landing pages that help enterprise teams adopt the product.",8],["Pixelfern","A full-scale brand strategy and identity for a builders' collective.",9]]

10. Rules:
- `<ol className="mt-10 flex flex-col gap-2">`, 14 rows `flex min-h-[52px] items-center justify-between gap-4 rounded-lg bg-mist px-4 py-3 text-ink`: the rule (`text-lg leading-tight lg:text-xl`) on the left, "RULE #n" (`shrink-0 text-sm lg:text-base`, n from 1) on the right.
- Rules: "A project is a mission; land it.", "Iterate until it clicks.", "If it has no purpose, it goes.", "No middle layers unless truly needed.", "Small team, full ownership.", "Speed is not the same as rushing.", "Art is good; useful design is better.", "Feedback is the whole job.", "Lean beats bloated, every time.", "Wander outside the brief; no idea is wasted.", "Be kind, and work with kind people.", "The details are the design.", "Serve the people who chose you. Give more when you can.", "Experiment by default. Try everything once."

11. Notes:
- Header `mt-12 flex items-center justify-between`: `<h2>` "notes" (same classes as the case-studies title, without mt-10) and the primary button "Read all notes".
- Grid `mt-6 grid gap-4 md:grid-cols-2`, four cards `block rounded-lg bg-mist p-3 text-ink`: art box `h-[200px] overflow-hidden rounded-lg lg:h-[250px]`, then `<h4 className="mt-3 text-xl font-medium leading-tight">` and `<p className="mt-2 text-sm">` "Process notes".
- Titles and art: "Process notes: Strata brand and website" (plot), "Designing and building the Coda website" (dots), "Inside the Driftly identity sprint" (paper), "Brand strategy and identity: Seastack Capital" (gradient). Art: plot → `art({ client: "Strata", bg: "#050505", fg: "#9fe3b9", acc: "#ff6ad5", kind: "plot" }, 20)`; dots → `art({ client: "Coda", bg: "#1a1a1a", fg: "#4a4a4a", acc: "#ffffff", kind: "dots" }, 21)`; paper → `art({ client: "Driftly", bg: "#d6bfe0", fg: "#3a1d2e", acc: "#3a1d2e", kind: "circles" }, 22)`; gradient → a `note-grad relative` box with `<svg viewBox="0 0 448 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full"><path d="M206 95h36v20h20v36h-20v20h-36v-20h-20v-36h20z" fill="none" stroke="#ffffff" strokeWidth="10"/></svg>`.

12. Reach Out:
- `mt-12`: `<h3 className="text-2xl font-normal tracking-[-0.4px]">` "Where do we start?"; `<p className="mt-4 text-base">` "send a note " + link "hello@quad.studio" (`underline underline-offset-2 hover:text-mint`).
- Tile `mt-4 h-[210px] w-[210px] overflow-hidden rounded-lg`: svg 210×210, `#0e4a4d` fill, 7×7 checkerboard of 30px `#031b1d` squares where (x + y) is odd, a mint ring (circle r46 `#21ffbc` + r18 `#0e4a4d` at 105,105), text "quad.studio" at (16, 30) and "come say hi" at (16, 192), both mint, 15px, Inter Tight 500.

13. Mobile Footer (below `lg` only, the sidebar is hidden there):
- `mt-16 border-t border-line pt-8 lg:hidden`: the about text (same copy and classes), the pixel wordmark `pixelMark(true)` (`mt-5`, svg `h-auto w-full max-w-[320px]`), and the socials + email row `mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 text-sm`.

14. Language (EN / 中文):
- Switch in the header right group, before the menu button: `<div role="group" aria-label="Language" className="flex items-center gap-0.5 rounded-md border border-line p-0.5">` with `<button className="lang-btn" data-lang="en">EN</button>` and `<button className="lang-btn" data-lang="zh">中文</button>`; `aria-pressed` marks the active one. Visible at 1440 and 390.
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string goes through `t()`, including case titles and tags (keys are the English text). Brand names, client names, "Mira Okafor", social names and the email stay in English. "RULE #n" renders `{t("RULE")} #{n}`.
- Chinese uses Noto Sans SC (already in the font stack); in Chinese, `tracking-*` is reset to 0 and h1/h2 line-height becomes 1.3 (CSS in section 1).
- The Chinese dictionary must be exactly this:
```json
{
  "QUAD — Design Studio for Technology Companies": "QUAD — 服务科技公司的设计工作室",
  "Home": "首页",
  "Work": "作品",
  "Clients": "客户",
  "About": "关于",
  "Web Work": "网站作品",
  "Archive": "素材库",
  "Notes": "笔记",
  "/Rejects": "/落选",
  "Websites": "网站",
  "Language": "语言",
  "Get in touch": "联系我们",
  "Sections": "栏目",
  "Start a project": "开始一个项目",
  "QUAD is an independent design studio.": "QUAD 是一家独立设计工作室。",
  "Run by Mira Okafor.": "由 Mira Okafor 主理。",
  "is a full-cycle design studio for technology companies.": "是一家为科技公司服务的全周期设计工作室。",
  "An experimental studio shaping category-defining brands for frontier companies.": "一家实验型工作室，为前沿公司塑造能定义品类的品牌。",
  "Mesh, curve and surface tools. Built for speed.": "网格、曲线与曲面工具，为速度而生。",
  "A modelling workflow tuned for flow: fast fillets, tidy surfaces and direct editing.": "为心流调校的建模流程：倒角快、曲面净、直接编辑。",
  "TRY IT": "试用",
  "selected case studies:": "精选案例：",
  "Arclight: giving a dense observability tool a sense of play.": "Arclight：给一款密集的可观测性工具加点玩心。",
  "Building a voltage-bright identity system for Vexo": "为 Vexo 搭一套电压般明亮的识别系统",
  "Strata: borrowing the order of old libraries for a search engine": "Strata：把老图书馆的秩序借给一款搜索引擎",
  "Tandem: a modular visual language drawn from the flow state": "Tandem：从心流状态里长出来的模块化视觉语言",
  "Cells through geometry for Hollowpine": "用几何讲细胞：Hollowpine",
  "Signal through noise for Oberon": "在噪声里找信号：Oberon",
  "Mirr: showing code review as an oddly calming sort": "Mirr：把代码审查画成一场让人平静的排序",
  "Nettle: research software drawn by a pen plotter.": "Nettle：用绘图仪画出来的科研软件。",
  "Coda: a warmer voice for autonomous software": "Coda：给自主软件一副更温暖的嗓音",
  "Pixelfern: rebranding a home for builders and tinkerers": "Pixelfern：为创造者和折腾家的大本营重塑品牌",
  "Bringing Brisa's new identity to life with a fresh website and product story": "用新网站和产品叙事，让 Brisa 的新识别真正落地",
  "Glyphworks: a crisp system spun out of the spreadsheet grid": "Glyphworks：从表格网格里抽出来的一套清爽系统",
  "Ravel: defining the visual system for agent workflows": "Ravel：为智能体工作流定下视觉系统",
  "Kilo: picturing the memory layer of a brand": "Kilo：把品牌的记忆层画出来",
  "Driftly: an open invitation to let your mind wander": "Driftly：邀请你的思绪随意漫游",
  "Brand Identity": "品牌识别",
  "Full-Cycle Rebrand": "全周期品牌重塑",
  "Brand, Strategy": "品牌、策略",
  "Brand, Web": "品牌、网站",
  "Full-Cycle Revamp": "全周期改版",
  "Web, Brand": "网站、品牌",
  "Web, Product": "网站、产品",
  "Brand": "品牌",
  "View more work": "查看更多作品",
  "We led brand initiatives across product, physical spaces and live events.": "我们主导了产品、线下空间和现场活动的整套品牌工作。",
  "A library-inspired rebrand built around the idea of a perfect answer.": "一次以图书馆为灵感的品牌重塑，核心是「完美的答案」。",
  "Fluid marketing sites and launch visuals for a fast-moving hardware team.": "为一支节奏飞快的硬件团队做流畅的营销网站和发布视觉。",
  "Landing pages, pitch decks and campaign kits across every platform.": "覆盖各个平台的落地页、路演文稿和活动物料。",
  "Revamps and landing pages that help enterprise teams adopt the product.": "用改版和落地页，帮企业团队顺利用上这款产品。",
  "A full-scale brand strategy and identity for a builders' collective.": "为一个创造者社群做完整的品牌策略与识别。",
  "A project is a mission; land it.": "项目就是任务，务必落地。",
  "Iterate until it clicks.": "反复打磨，直到对味。",
  "If it has no purpose, it goes.": "没有用处的，一律删掉。",
  "No middle layers unless truly needed.": "非必要，不加中间层。",
  "Small team, full ownership.": "团队要小，责任要满。",
  "Speed is not the same as rushing.": "快，不等于赶。",
  "Art is good; useful design is better.": "艺术很好，有用的设计更好。",
  "Feedback is the whole job.": "反馈就是全部工作。",
  "Lean beats bloated, every time.": "精简永远胜过臃肿。",
  "Wander outside the brief; no idea is wasted.": "跳出需求去想，没有白费的点子。",
  "Be kind, and work with kind people.": "待人友善，也只和友善的人合作。",
  "The details are the design.": "细节就是设计本身。",
  "Serve the people who chose you. Give more when you can.": "对选择你的人负责，力所能及就多给一点。",
  "Experiment by default. Try everything once.": "默认去实验，什么都试一次。",
  "RULE": "守则",
  "notes": "笔记",
  "Read all notes": "阅读全部笔记",
  "Process notes": "过程笔记",
  "Process notes: Strata brand and website": "过程笔记：Strata 品牌与网站",
  "Designing and building the Coda website": "Coda 网站的设计与开发",
  "Inside the Driftly identity sprint": "Driftly 识别冲刺幕后",
  "Brand strategy and identity: Seastack Capital": "品牌策略与识别：Seastack Capital",
  "Where do we start?": "从哪里开始？",
  "send a note": "写封邮件",
  "come say hi": "来打个招呼"
}
```

15. Responsive Notes:
- Below `lg` (1024px): sidebar and banner are hidden; header is 73px tall with logo, "Get in touch", the language switch and the `Menu` button; `<main>` gets `px-5 pt-[98px]`; the logo row becomes a 4-column grid with 12px names; art boxes are 200px (340px from `sm`); partners and notes stack to one column; the mobile footer appears.
- The h1 stays 40px / 44px on phones.
- `prefers-reduced-motion`: no transitions, no parallax.

16. Design Constraints (do not deviate):
- Use only these UI colours: `#031b1d` page, `#ebebeb` light text and light surfaces, `#21ffbc` mint accent (only for the logo, the "QUAD" word in the h1, the banner, the wordmark and hover states), `#0e4a4d` teal (inside drawn shapes), `#d9d9d9` "View more work", `#ffffff` buttons, `rgba(14,90,88,0.21)` hairlines. The bright colours live only inside case frames and SVG art, exactly as listed in CASES.
- Do not add box-shadows except `.contact-card`; depth comes from colour blocks, not shadows or borders.
- Do not add gradients except `.note-grad`; no glows, blurs, noise or background patterns on the page.
- Radii are only 8px (`rounded-lg`: cards, art, frame, banner, rule rows) and 4px (`rounded`: buttons, "View more work").
- Font weights only 300, 400 and 500; headlines are 400, case titles 300; never bold display type.
- Do not add entrance animations, scroll reveals, card hover lifts or marquee scrolling.
- Do not use photos or external images; every visual is drawn SVG.
