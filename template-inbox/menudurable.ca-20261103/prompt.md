Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build an education guide landing page with a 147px white headline over CSS geometric shapes, full-bleed color statement blocks, a ten-tile chapter grid, a dark footer with a rotating download badge and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #fee4d1;
  --color-foreground: #231f20;
  --color-coral: #ff4d3c;
  --color-orange: #ff9f50;
  --color-salmon: #ef8187;
  --color-lilac: #c392ff;
  --color-violet: #956fde;
  --color-periwinkle: #7292f7;
  --color-sky: #40b5e0;
  --color-aqua: #77d7db;
  --color-mint: #44d19d;
  --color-yellow: #feda3c;
  --color-amber: #ffc120;
  --color-muted: #8c8688;
}
html, body { overflow-x: clip; }
html { background: #fee4d1; color: #231f20; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .display { line-height: 1.3; }
```
Font weights: the hero `h1` is 700; every other heading, paragraph, button, tile label and nav link is 500; weight 400 is used only for 13px text. No other weights. Nothing on the page has a border-radius except the two circular badges, the mobile menu button and the circle / ellipse shapes. Nothing has a box-shadow, border or gradient.

2. Custom CSS Effects:

The "wedge" CSS (button hover: a coral wedge wipes diagonally across the button):
```css
.wedge { position: relative; overflow: hidden; isolation: isolate; }
.wedge::before { content: ""; position: absolute; inset: 0; background: #ff4d3c; clip-path: polygon(0 0, 0 0, 0 100%); transition: clip-path 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); z-index: -1; }
.wedge:hover::before { clip-path: polygon(0 0, 130% 0, 0 100%); }
```

The "tile" CSS (chapter tile hover: a skewed translucent panel slides in from the left and an outline mark fades in):
```css
.tile { position: relative; overflow: hidden; }
.tile-wipe { position: absolute; inset: -10% -20%; background: rgba(255,255,255,0.18); transform: translateX(-110%) skewX(-12deg); transition: transform 0.5s cubic-bezier(0.645, 0.045, 0.355, 1); pointer-events: none; }
.tile:hover .tile-wipe { transform: translateX(0) skewX(-12deg); }
.tile-mark { position: absolute; left: 40px; top: 36px; width: 64px; height: 64px; opacity: 0; transition: opacity 0.5s cubic-bezier(0.645, 0.045, 0.355, 1); color: rgba(255,255,255,0.55); }
.tile:hover .tile-mark { opacity: 1; }
```

The "spin" CSS (the ring of text on the two circular badges turns once every 10 seconds):
```css
@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 10s linear infinite; transform-origin: 50% 50%; }
```

The "shape" CSS (all illustrations are CSS shapes that multiply where they overlap):
```css
.shape { position: absolute; mix-blend-mode: multiply; }
.hexagon { clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.parallelogram { clip-path: polygon(38% 0, 100% 0, 62% 100%, 0 100%); }
.rhombus { clip-path: polygon(22% 0, 100% 15%, 78% 100%, 0 85%); }
```

The "nav-shrink" CSS (after 120px of scroll the fixed header becomes a 74px amber bar):
```css
.site-header { transition: background-color 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled { background-color: #ffc120; height: 74px; }
.site-header .logo-mark { transition: width 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled .logo-mark { width: 60px; height: 60px; }
.site-header.is-scrolled .wordmark { display: none; }
.site-header .badge { transition: width 0.35s cubic-bezier(0.645, 0.045, 0.355, 1), height 0.35s cubic-bezier(0.645, 0.045, 0.355, 1); }
.site-header.is-scrolled .badge { width: 50px; height: 50px; }
.site-header.is-scrolled .badge-ring { display: none; }
```

The "reveal" scroll animation is written with motion: `initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1] }}`. It is the only scroll animation on the page and it is applied to the inner content wrapper of sections 7 to 12.

```css
@media (prefers-reduced-motion: reduce) { .spin { animation: none; } .shape { transform: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background font-sans text-foreground`.
- Background layer: the solid `#fee4d1` from `html`. No external images or videos anywhere on the page; every illustration is a CSS shape described below.
- Mouse parallax: one `pointermove` listener on `window` stores the pointer; a `requestAnimationFrame` loop eases each `.shape` with `x += ((px − cx) × factor − x) × 0.1` and `y += ((py − cy) × factor − y) × 0.1` (`cx`, `cy` = viewport center) and writes `style.translate = "x px y px"` and `style.rotate = (base + r × factorRot) + "deg"` where `r = (px − cx) / cx` (−1 … 1), `factorRot` is the shape's `data-rot` in degrees and `base` is the shape's resting angle from `data-base` (the same value as its `[rotate:…]` class, 0 when it has none). Factors are given per shape as `data-factor` (max shift ±12px in the hero, ±40px in the stat block, clamp to those). In React do this inside one `useEffect` in `App`.
- Nav shrink: a `scroll` listener toggles the class `is-scrolled` on the header when `window.scrollY > 120`.
- All seven blocks are direct children of `<main>` in this order: Header (fixed), Hero, Statement, Stat, Mission, How-to, Chapters, Footer.

4. Content Wrapper:
Text blocks inside the statement, stat, how-to and footer sections sit in `mx-auto w-full max-w-[1100px] px-6 lg:px-0` (on a 1440px viewport that leaves 170px side margins). The hero, the mission halves and the chapter grid are full-bleed and use no container.

5. The Navigation (`<header>`):
- Container: `site-header fixed inset-x-0 top-0 z-50 flex h-[167px] items-center justify-between px-[55px] max-md:h-[88px] max-md:px-6`
- Animation: none on load. Hover on links: none (no color change, no underline).
- Layout: `flex items-center justify-between`; left cluster `flex items-center gap-[18px]`; centre cluster `hidden items-center gap-[64px] md:flex`; right cluster `flex items-center gap-8`.
- Content, left cluster:
  - Logo link (`flex items-center gap-[18px]`, `aria-label="Home"`): this exact SVG mark (`logo-mark size-[87px] max-md:size-[60px] text-foreground`): `<svg viewBox="0 0 88 88" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="44" cy="44" r="41"/><path d="M44 8v72"/><path d="M44 27a17 17 0 1 0 17 17"/><path d="M53 38l8 6 7-9"/></svg>` followed by the wordmark (`wordmark flex flex-col text-[13px] font-bold uppercase leading-[1.1] tracking-[0.6px]`) with three lines in three `<span>`s: "Field guide", "to low-waste", "kitchens".
- Content, centre cluster (`<nav aria-label="Primary">`, links `text-[18px] font-medium tracking-[0.5px] text-foreground`):
  - "Chapters", preceded by this exact SVG (`mr-3 inline-block h-5 w-9 align-middle`): `<svg viewBox="0 0 36 20" aria-hidden="true"><rect x="5" y="1" width="26" height="5" fill="#c392ff" transform="skewX(-14)"/><rect x="4" y="7.5" width="26" height="5" fill="#44d19d" transform="skewX(-14)"/><rect x="6" y="14" width="26" height="5" fill="#ff9f50" transform="skewX(-14)"/></svg>`
  - "FAQ"
  - "Resources"
  - "About"
- Content, right cluster:
  - A search button (`hidden md:inline-flex`, `aria-label="Search"`) with lucide `Search size={20} strokeWidth={2.5}`.
  - The language switch (`<div role="group" aria-label="Language" class="flex items-center gap-4">`): two `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>` with classes `h-9 text-[16px] font-medium text-foreground border-b-2 border-transparent transition-colors duration-300`; the active one gets `aria-pressed="true"` and `border-foreground`.
  - The download badge link (`badge relative hidden size-[143px] items-center justify-center rounded-full bg-foreground text-white md:flex`, `aria-label="Download the guide"`): inside, an `absolute inset-0 spin badge-ring` SVG with text on a circular path, `<svg viewBox="0 0 143 143"><defs><path id="ring-nav" d="M71.5 14a57.5 57.5 0 1 1 0 115a57.5 57.5 0 1 1 0-115"/></defs><text fill="currentColor" font-size="11.5" font-weight="700" letter-spacing="2.2"><textPath href="#ring-nav">Get the guide • Get the guide •</textPath></text></svg>`, and in the centre lucide `Download size={36} strokeWidth={2}`.
  - Below `md`: a menu button (`relative z-50 inline-flex md:hidden`, `aria-label="Open menu"`, `aria-expanded`) with lucide `Menu size={28}`; when open it turns `text-white`, shows lucide `X size={28}` and `aria-label="Close menu"`, and a `fixed inset-0 z-40 flex flex-col items-start justify-center gap-8 bg-foreground px-8 text-[36px] font-medium text-white` panel lists Chapters, FAQ, Resources, About, Download the guide.

6. The Hero (`<section>`):
- Container: `relative h-[900px] overflow-hidden md:h-[62.5vw] max-md:h-[844px]` (62.5vw = 900px at 1440px; the hero, its top padding 23.26vw, the headline 10.2vw and the subheadline 2.5vw all scale with the viewport above `md`, like the shapes stage)
- Animation: the headline wrapper `initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.645, 0.045, 0.355, 1] }}`; the shapes stage `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}` and each shape `variants={{ hidden: { opacity: 0, y: 100 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.645, 0.045, 0.355, 1] } } }}`. Pointer: every shape parallaxes with the factors below.
- Layout: single centred column (no max-width, so the headline stays on one line on wide screens): `relative z-10 mx-auto flex w-full flex-col items-center px-6 pt-[335px] text-center md:pt-[23.26vw] max-md:pt-[300px]`
- Content:
  - Headline: "Cook Forward" (`display text-[10.2vw] font-bold leading-none tracking-[1.88px] text-white max-md:text-[48px]` (10.2vw is 147px on a 1440px viewport))
  - Subheadline: "A chapter-by-chapter path to low-waste meals" (`h2`, `mt-5 text-[36px] font-medium leading-[1.45] tracking-[1.38px] text-foreground md:text-[2.5vw] max-md:text-[24px]`)
  - Shapes stage (each shape also carries `data-base` equal to its `[rotate:…]` angle, or 0): `absolute bottom-0 left-1/2 h-[420px] w-[1440px] origin-bottom -translate-x-1/2 md:[scale:calc(100vw/1440px)] max-md:scale-[0.6]` (laid out at 1440px and scaled with the viewport above `md`) holding seven `.shape` divs, positioned from the stage's top-left (stage top = page y 480):
    1. `shape left-[8px] top-[150px] h-[60px] w-[935px] [rotate:-7deg] bg-mint` data-factor 0.008 data-rot 2
    2. `shape left-0 top-[315px] h-[140px] w-[445px] bg-yellow` data-factor 0.005 data-rot 0
    3. `shape left-[380px] top-[105px] size-[310px] rounded-full bg-orange` data-factor 0.012 data-rot 0
    4. `shape left-[640px] top-[70px] h-[330px] w-[330px] [rotate:32deg] bg-coral` data-factor 0.008 data-rot 4
    5. `shape hexagon left-[698px] top-[210px] h-[215px] w-[235px] bg-periwinkle` data-factor 0.012 data-rot 0
    6. `shape parallelogram left-[955px] top-[205px] h-[215px] w-[450px] bg-mint` data-factor 0.005 data-rot 0
    7. `shape left-[1010px] top-[0px] h-[205px] w-[425px] rounded-full bg-lilac` data-factor 0.008 data-rot 3

7. The Statement (`<section>`):
- Container: `relative overflow-hidden bg-coral`
- Animation: scroll reveal on the inner wrapper (parameters in part 2). Hover: none.
- Layout: `mx-auto w-full max-w-[1100px] px-6 pt-[240px] pb-[212px] lg:px-0 max-md:py-24`
- Content:
  - Paragraph: "Every tray served in a campus dining hall shapes student health, the kitchen budget and the footprint of the whole community. This guide turns that into small, doable steps." (`max-w-[1180px] text-[52px] font-medium leading-[1.25] text-foreground max-md:text-[30px]`)
  - Mark: the logo SVG from part 5 again, `mt-24 ml-auto block size-[145px] text-foreground max-md:size-[72px] max-md:mt-10`, `stroke-width="2"`.

8. The Stat (`<section>`):
- Container: `relative overflow-hidden bg-background`
- Animation: scroll reveal on the inner wrapper. Hover: none. Pointer: the seesaw shapes parallax with the factors below (max ±40px).
- Layout: `relative mx-auto w-full max-w-[1100px] px-6 pt-[140px] pb-[80px] lg:px-0 max-md:pt-20 max-md:pb-12`
- Content:
  - Paragraph: "Campus kitchens across the country prepare close to two million meals a day, and surveys of dining halls find that roughly a third of what is cooked never reaches a plate." (`max-w-[720px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:text-[22px]`)
  - Seesaw stage: `relative mt-[60px] h-[500px] w-full max-md:mt-6 max-md:h-[260px] max-md:scale-[0.5] max-md:origin-top-left` holding six `.shape` divs positioned from the stage's top-left (the stage is as wide as the 1100px container):
    1. `shape left-[15px] top-[70px] h-[105px] w-[120px] rhombus bg-periwinkle` data-factor 0.012 data-rot 15
    2. `shape left-0 top-[180px] h-[62px] w-[1085px] [rotate:-3deg] bg-mint` data-factor 0.005 data-rot 1
    3. `shape hexagon left-[455px] top-[240px] h-[150px] w-[150px] bg-orange` data-factor 0.005 data-rot 0
    4. `shape left-[780px] top-[15px] h-[185px] w-[90px] [rotate:45deg] bg-coral` data-factor -0.0024 data-rot 6
    5. `shape left-[880px] top-[70px] size-[130px] rounded-full bg-yellow` data-factor 0.012 data-rot 0
    6. `shape left-[950px] top-[0px] h-[205px] w-[125px] [rotate:15deg] rounded-full bg-lilac` data-factor 0.0063 data-rot 10

9. The Mission (`<section>`):
- Container: `flex w-full max-md:flex-col`
- Animation: scroll reveal on each half's inner wrapper. Hover: none.
- Layout: two halves, each `w-1/2 max-md:w-full`; the inner wrapper of each half is `px-[120px] pt-[130px] pb-[110px] max-md:px-6 max-md:py-20`.
- Content:
  - Left half (`bg-periwinkle`): eyebrow "What this guide does" (`h2`, `text-[18px] font-medium uppercase tracking-[1.4px] text-foreground`) then paragraph "Give kitchen teams practical tools to plan low-waste menus, cut the climate cost of every meal and keep local growers in the loop." (`mt-[170px] max-w-[480px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-16 max-md:text-[22px]`)
  - Right half (`bg-orange`): eyebrow "Who it is for" (same classes) then paragraph "Dining managers, campus dietitians and food educators who want to rethink their menu one course at a time." (`mt-[220px] max-w-[480px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-16 max-md:text-[22px]`)

10. The How-to (`<section>`):
- Container: `relative overflow-hidden bg-mint`
- Animation: scroll reveal on the inner wrapper. Hover: the button uses the `wedge` class (coral wedge wipe, part 2).
- Layout: `relative mx-auto w-full max-w-[1100px] px-6 pt-[240px] pb-[144px] lg:px-0 max-md:py-24`
- Content:
  - Eyebrow: "How to read this guide" (`h2`, `text-[18px] font-medium uppercase tracking-[1.4px] text-foreground`)
  - Paragraph: "Each chapter stands on its own. Start with the course you serve most, try one change, measure it, and come back for the next." (`mt-[100px] max-w-[680px] text-[30px] font-medium leading-[1.33] tracking-[1.15px] text-foreground max-md:mt-12 max-md:text-[22px]`)
  - Button: "Open chapter one" (`<a>`, `wedge mt-16 inline-flex h-[60px] items-center gap-4 bg-yellow px-5 text-[16px] font-medium text-foreground`) followed by lucide `ArrowRight size={22} strokeWidth={2}`.
  - Half-ring mark, bottom-right (`absolute bottom-[100px] right-[120px] flex items-center gap-4 text-white max-md:hidden`): the word "Start" (`text-[32px] font-medium`), then this exact SVG (`h-[245px] w-[125px]`): `<svg viewBox="0 0 125 245" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M2 2v241"/><path d="M2 2a120.5 120.5 0 0 1 0 241"/><path d="M2 62a60.5 60.5 0 0 1 0 121"/></svg>`, with the word "small" (`absolute left-[22px] top-1/2 -translate-y-1/2 text-[32px] font-medium`) overlaid inside the inner ring.

11. The Chapters (`<ul aria-label="Chapters">`):
- Container: `flex w-full flex-wrap max-md:flex-col`
- Animation: scroll reveal on the `ul` as a whole. Hover: each tile uses the `tile` class (skewed panel wipe + outline mark fade, part 2).
- Layout: ten `<li>` of `w-1/5 max-md:w-full`; each holds one `<a>` with `tile flex h-[398px] items-end p-10 max-md:h-24 max-md:flex-row max-md:items-center max-md:justify-between max-md:px-6 max-md:py-0`.
- Content: ten tiles, in this order, with these exact background classes and labels (`text-[26px] font-medium leading-[1.4] text-foreground max-md:text-[22px]`):
  1. `bg-coral` "Introduction"
  2. `bg-orange` "Grains"
  3. `bg-salmon` "Produce"
  4. `bg-lilac` "Proteins"
  5. `bg-violet` "Dairy and alternatives"
  6. `bg-periwinkle` "Beverages"
  7. `bg-sky` "Snacks and desserts"
  8. `bg-aqua` "Sauces, seasonings and oils"
  9. `bg-mint` "Waste and composting"
  10. `bg-yellow` "Download the guide"
  Each tile also contains `<span class="tile-wipe"></span>` and, as the `tile-mark`, the logo SVG from part 5 with `stroke-width="1.5"`. Below `md` each tile shows lucide `ArrowRight size={28}` at the right end and hides the `tile-mark`.

12. The Footer (`<footer>`):
- Container: `bg-foreground text-white`
- Animation: scroll reveal on the inner wrapper. Hover: the subscribe button uses `wedge`. Loop: the badge ring uses `spin`.
- Layout: `mx-auto flex w-full max-w-[1200px] px-6 pt-[110px] pb-[82px] lg:px-0 max-md:flex-col max-md:pt-16 max-md:pb-12`; two halves `w-1/2 max-md:w-full`.
- Content, left half:
  - Partner row (`flex items-center gap-[70px] max-md:gap-8`): the logo SVG from part 5 (`size-[60px]`, `stroke-width="2"`) with the text "an initiative led by" (`ml-4 inline-block w-[90px] text-[16px] font-medium leading-[1.3]`), then a partner block: a 56px circle made of this exact SVG `<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="28" cy="28" r="26"/><circle cx="28" cy="28" r="17"/><circle cx="28" cy="28" r="8"/></svg>` next to "Acre Lab" (`text-[16px] font-bold uppercase tracking-[1px]`) over "Better food on campus" (`text-[11px] font-medium`).
  - Heading: "Get the latest updates about the guide" (`h2`, `mt-[110px] max-w-[360px] text-[26px] font-medium leading-[1.4] max-md:mt-12`)
  - Button: "Subscribe to updates" (`<a>`, `wedge mt-9 inline-flex h-[57px] items-center gap-5 bg-amber px-[34px] text-[16px] font-medium text-foreground`) followed by lucide `ArrowRight size={26} strokeWidth={1.75}`.
  - Contacts column, placed to the right of the heading inside the left half (`grid grid-cols-[1fr_1fr] gap-8 max-md:grid-cols-1`; the heading + button in column 1, this in column 2): "Contacts" (`h2`, `mt-[110px] text-[26px] font-medium leading-[1.4] max-md:mt-10`), under it "hello@cookforward.example" (`mt-16 block text-[13px] underline underline-offset-4 max-md:mt-6`) and two icon links `Facebook size={22}` and `Linkedin size={22}` (`ml-16 inline-flex gap-10 max-md:ml-0 max-md:mt-6`, `aria-label="Facebook"` / `aria-label="LinkedIn"`).
  - Copyright: "© 2026 – Cook Forward" (`mt-12 block text-[13px] tracking-[0.16px] text-muted max-md:mt-10`)
- Content, right half (`pl-[100px] max-md:pl-0 max-md:mt-16`):
  - Display text: "Download the guide" (`display max-w-[320px] text-[52px] font-medium leading-[1.25] text-white max-md:text-[36px]`)
  - Badge row (`mt-[70px] flex items-center gap-6 max-md:mt-10`): the badge (`<a>`, `relative flex size-[143px] shrink-0 items-center justify-center rounded-full bg-yellow text-foreground`, `aria-label="Download the guide"`) holding the same circular-path SVG as part 5 (`spin absolute inset-0`, path id `ring-footer`, text "Get the guide • Get the guide •", `font-size="11.5" font-weight="700" letter-spacing="2.2"`) and lucide `Download size={36}`; beside it two lines: "Prefer a printed copy?" and "Email us!" (each `block text-[13px] underline underline-offset-4`, `<a>`).

13. Language (EN / 中文):
- The switch is the `role="group"` in the header (part 5); below `md` it stays visible next to the menu button. Default language is `en`. Clicking a button sets `lang` in React state, writes `localStorage.lang` inside `try/catch`, and sets `document.documentElement.lang` to `en` or `zh-CN`. On load, read `localStorage.lang` inside `try/catch`.
- Implement `const LangContext = createContext<{ lang: "en" | "zh"; setLang: (l: "en" | "zh") => void }>` and `const useT = () => (s: string) => lang === "zh" ? ZH[s] ?? s : s`; every visible string (including `aria-label`s and the badge ring text) goes through `t()`. Brand names "Cook Forward" in the copyright, "Acre Lab", "Facebook", "LinkedIn" and the email address are not translated.
- Chinese headings use the same Noto Sans SC weights as the English (700 for the hero, 500 elsewhere); under `html[lang="zh-CN"]` the `.display` line-height is 1.3 and all `tracking-*` letter-spacing is zero (CSS in part 1).
- The dictionary must be exactly this:
```json
{
  "Cook Forward · Field guide to low-waste kitchens": "换个做法 · 低浪费厨房实用指南",
  "Field guide": "低浪费厨房",
  "to low-waste": "实用指南",
  "kitchens": "分章手册",
  "Home": "首页",
  "Chapters": "章节",
  "FAQ": "常见问题",
  "Resources": "资源",
  "About": "关于",
  "Search": "搜索",
  "Language": "语言",
  "Get the guide • Get the guide •": "下载指南 • 下载指南 •",
  "Download the guide": "下载指南",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Cook Forward": "换个做法",
  "A chapter-by-chapter path to low-waste meals": "一章一步，减少每一餐的浪费",
  "Every tray served in a campus dining hall shapes student health, the kitchen budget and the footprint of the whole community. This guide turns that into small, doable steps.": "食堂里端出的每一份餐，都关系到学生的健康、厨房的预算和整个社区的环境足迹。这本指南把这些大问题拆成一步步做得到的小改变。",
  "Campus kitchens across the country prepare close to two million meals a day, and surveys of dining halls find that roughly a third of what is cooked never reaches a plate.": "全国的校园厨房每天要准备近两百万份餐食，而对各地食堂的调查发现，做出来的食物大约有三分之一从未上过餐盘。",
  "What this guide does": "这本指南做什么",
  "Give kitchen teams practical tools to plan low-waste menus, cut the climate cost of every meal and keep local growers in the loop.": "给厨房团队一套实用工具：规划低浪费菜单，降低每一餐的气候成本，并把本地种植者纳入供应。",
  "Who it is for": "写给谁看",
  "Dining managers, campus dietitians and food educators who want to rethink their menu one course at a time.": "食堂经理、校园营养师和食育老师——想一道菜一道菜地重新审视菜单的人。",
  "How to read this guide": "怎么使用这本指南",
  "Each chapter stands on its own. Start with the course you serve most, try one change, measure it, and come back for the next.": "每一章都可以单独阅读。从你最常供应的那道菜开始，试一个改变，量一量效果，再回来看下一章。",
  "Open chapter one": "打开第一章",
  "Start": "从小",
  "small": "做起",
  "Introduction": "导言",
  "Grains": "谷物",
  "Produce": "果蔬",
  "Proteins": "蛋白质",
  "Dairy and alternatives": "乳制品与替代品",
  "Beverages": "饮品",
  "Snacks and desserts": "零食与甜点",
  "Sauces, seasonings and oils": "酱料、调味与油脂",
  "Waste and composting": "厨余与堆肥",
  "an initiative led by": "发起单位",
  "Better food on campus": "让校园吃得更好",
  "Get the latest updates about the guide": "订阅指南的最新动态",
  "Subscribe to updates": "订阅更新",
  "Contacts": "联系我们",
  "Prefer a printed copy?": "想要纸质版？",
  "Email us!": "给我们写邮件！"
}
```

14. Responsive Notes:
- Below `md`: the header is 88px with the logo mark at 60px, the wordmark hidden, the centre links replaced by the menu button, the search button and the 143px badge hidden, the EN / 中文 switch still visible; the hero is 844px tall with the shapes stage scaled to 0.6 and anchored to the bottom; the mission halves stack; the chapter tiles become full-width 96px rows with an `ArrowRight` icon; the footer halves stack; `h1` 48px, statement paragraph 30px, body paragraphs 22px, the footer display text 36px.
- Respect `prefers-reduced-motion`: disable the spin, the pointer parallax and the enter animations.

15. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#fee4d1`, `#231f20`, `#ffffff`, `#ff4d3c`, `#ff9f50`, `#ef8187`, `#c392ff`, `#956fde`, `#7292f7`, `#40b5e0`, `#77d7db`, `#44d19d`, `#feda3c`, `#ffc120`, `#8c8688` and `rgba(255,255,255,0.18)` / `rgba(255,255,255,0.55)` for the tile hover.
- Do not add border-radius anywhere except the two circular badges, the mobile menu button and the circle / ellipse shapes; buttons, tiles and text blocks are square-cornered.
- Do not add box-shadows, borders, dividers, gradients, blurs or background patterns; depth comes only from full-bleed solid color blocks.
- Use only font weights 500 and 700 (400 only for 13px text). No italics.
- Hover effects are only the coral wedge on buttons and the skewed wipe on tiles; do not change colors, translate or scale anything on hover; nav links have no hover state.
- Do not add photos, icons, sections, badges or copy that are not listed above; all illustrations are the CSS shapes specified.
