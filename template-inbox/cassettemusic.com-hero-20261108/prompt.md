Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a near-black sound-studio hero: grainy full-width yellow wordmark, yellow pill links, white tagline and an animated VU meter, with an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=DM+Sans:wght@400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Archivo", "Noto Sans SC", sans-serif;
  --color-background: #19181a;
  --color-foreground: #f5f4f0;
  --color-accent: #f0e226;
  --color-ink: #000000;
  --color-lines: #272727;
}
html, body { overflow-x: clip; }
html { background: #19181a; color: #f5f4f0; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```
Exactly five colors exist: background `#19181a`, text `#f5f4f0` (cities, tagline), accent yellow `#f0e226` (wordmark, logo, pills, meter bars, language switch), ink `#000000` (pill text) and `#272727` (pill hover background only). Font weights: 400 everywhere except the wordmark (900).

2. Custom CSS Effects:
The "grain" CSS (all textures are inline SVG noise, no image files; the wordmark carries its own noise in section "wordmark"):
```css
.grain-bg { position: fixed; inset: 0; pointer-events: none; opacity: 0.1; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.4 -1.25'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.grain-speck { position: relative; isolation: isolate; }
.grain-speck::after { content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: multiply; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -7 3.55'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
.grain-speck::after { opacity: 0.6; }
```

The "wordmark" CSS (the brand name is live text in an extended black face, stretched horizontally until it fills the container exactly):
```css
.wordmark-box { width: 100%; overflow: hidden; line-height: 0; }
.wordmark { display: inline-block; font-family: var(--font-display); font-weight: 900; font-variation-settings: "wdth" 125; font-stretch: 125%; font-size: calc((100vw - 38.4px) * 0.122); line-height: 0.78; color: #f0e226; background-color: #f0e226; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.3' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -10 3.6'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; white-space: nowrap; transform-origin: 0 50%; letter-spacing: -0.01em; }
```

The "logo spin" and "meter" CSS:
```css
@keyframes spin-left { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
.spin-left { animation: spin-left 8s linear infinite; }
.meter-bar { background: #f0e226; transition: opacity 80ms linear; }
@media (prefers-reduced-motion: reduce) { .spin-left { animation: none; } .meter-bar { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: `<div data-s2t-ignore aria-hidden="true" className="grain-bg" />` as the first child of `<main>`. No external images or videos anywhere; the logo is inline SVG; no icons are imported from `lucide-react`.
- State kept in `App`: `lang` (see section 8), `menuOpen` (boolean, phones only) and `levels` (8 numbers, see section 6).

4. Content Wrapper:
No max-width container. `<main>` holds the grain layer and then the hero `<section>`. Nothing else: no navigation bar above it, no footer below it.

5. The Hero `<section>`:
- Container: `relative z-10 flex min-h-screen flex-col justify-between p-[19.2px]`. Inside it, three groups in this order: the top group, the middle group and the meter (section 6).
- Language switch (top right, below the city row): `<div data-s2t-ignore role="group" aria-label="Language" className="absolute right-[19.2px] top-[calc(19.2px+9.5vw+36px)] z-20 flex gap-1">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`. Both: `h-6 min-w-9 rounded-[100vh] border border-accent px-2 font-mono text-[12.5px] leading-none transition-colors duration-200`; active `bg-accent text-ink`, inactive `text-accent hover:bg-accent hover:text-ink`; set `aria-pressed`.
- Top group `<div>`:
  - Wordmark: `<div className="wordmark-box" role="img" aria-label="Midrange">` containing `<span ref={wordRef} className="wordmark">MIDRANGE</span>`. On mount, on `resize` and after `document.fonts.ready`, set `word.style.transform = \`scaleX(${box.clientWidth / word.offsetWidth})\``.
  - City row: `<div className="mt-2 flex justify-between font-mono text-[12.5px] uppercase leading-[16.25px] text-foreground">` with four `<span>`s: "Montreal", "Berlin", "Seoul", "Lisbon".
- Middle group `<div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">`:
  - Left cluster `<div className="flex items-start justify-between gap-8 md:items-center md:justify-start">`:
    - Logo: `<svg className="spin-left size-12 shrink-0 text-accent md:size-[66px]" viewBox="0 0 66 66" aria-hidden="true">` with exactly this content: `<g fill="currentColor"><rect x="25" y="1" width="16" height="64" rx="3"/><rect x="25" y="1" width="16" height="64" rx="3" transform="rotate(60 33 33)"/><rect x="25" y="1" width="16" height="64" rx="3" transform="rotate(120 33 33)"/><circle cx="33" cy="33" r="19"/></g><circle cx="33" cy="33" r="4.5" fill="#19181a"/>`.
    - Pill links (desktop): `<div className="hidden w-[236px] flex-wrap gap-2 md:flex">` holding six `<a>`s in this order: "Studio" (`#studio`), "Credits" (`#credits`), "Crew" (`#crew`), "Methods" (`#methods`), "Booking" (`#booking`), "FAQ" (`#faq`). Each pill: `inline-flex h-8 items-center rounded-[100vh] bg-accent px-[13px] font-mono text-[12.5px] uppercase leading-[16.25px] text-ink transition-colors duration-200 hover:bg-lines hover:text-accent`. At 1440px they sit in two rows of three.
    - Menu button (phones): `<button type="button" aria-expanded={menuOpen} aria-controls="hero-menu" className="h-[45px] rounded-[100vh] bg-accent px-[19px] font-mono text-[12.5px] uppercase text-ink transition-colors duration-200 hover:bg-lines hover:text-accent md:hidden">` showing "Menu" when closed and "Close" when open; it toggles `menuOpen`.
  - Phone menu: `<div id="hero-menu" className="flex flex-wrap gap-2 md:hidden">` rendered only while `menuOpen` is true, holding the same six pills with the same classes.
  - Tagline: `<h1 className="text-[46.8px] leading-[0.95] font-normal text-foreground md:text-right md:text-[4.2vw] md:leading-[1.2]">` "Sonic identity, tuned true."
- Animation: no enter animation and no scroll reveal. Loop: the logo spins counter-clockwise, 8s linear, infinite. Hover: pills and the menu button go to `#272727` with yellow text in 200ms.

6. The VU Meter (bottom of the section):
- Container: `<div aria-hidden="true" className="ml-auto grid w-[72%] grid-cols-6 gap-x-[7px] md:w-full md:grid-cols-8 md:gap-x-[22px]">`.
- Eight columns `<div className="flex flex-col-reverse gap-[3px] md:gap-[0.764vw]">` (index `i` 0–7). Columns 0 and 7 also get `max-md:hidden`, so phones show six.
- Each column holds eight bars (row `r` 0–7, row 0 at the bottom): `<div className="meter-bar grain-speck h-[6px] md:h-[1.806vw]" style={{ opacity: r < levels[i] ? 1 : 0 }} />`.
- Animation (loop): start with `levels = [0, 1, 6, 8, 8, 8, 6, 1]`. A `setInterval` every 160ms increments a tick `t` and sets `levels[i] = clamp(round(4.5 + 3.5 * sin(t * 0.42 - i * 0.75) + 1.5 * sin(t * 0.17 + i * 1.3)), 0, 8)`. Each bar fades its opacity in 80ms (`.meter-bar`). When `prefers-reduced-motion: reduce` matches, do not start the interval (levels stay at the start values). Hover: none.

7. Responsive Notes:
- At 1440×900 the section is exactly one screen tall: wordmark cap height about 125px across the full 1402px width, city row under it, middle group around y 345–420, meter bars 156×26 with the bottom row ending 19.2px above the bottom edge. The tagline (4.2vw = 60.48px at 1440) and the meter (bar height 1.806vw, row gap 0.764vw) grow with the viewport width; the pills, cities and logo keep fixed pixel sizes.
- Below `md` (768px): the pills are hidden behind the "Menu" pill (opened as a wrapped row under the logo row); the tagline is left-aligned at 46.8px on two lines; the meter keeps the six middle columns in the right 72% of the width with 6px bars; the wordmark keeps filling the width because its font size and scaleX follow the viewport.
- Respect `prefers-reduced-motion`: no logo spin, static meter.

8. Language (EN / 中文):
- Default language `en`. Read and write the choice in `localStorage.lang` (wrap both in try/catch). On change set `document.documentElement.lang` to `en` or `zh-CN`.
- A `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string goes through `t()`, including the `aria-label` "Language". "MIDRANGE" / "Midrange" is the brand and is never translated.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Montreal": "蒙特利尔",
  "Berlin": "柏林",
  "Seoul": "首尔",
  "Lisbon": "里斯本",
  "Studio": "工作室",
  "Credits": "作品",
  "Crew": "团队",
  "Methods": "方法",
  "Booking": "预约",
  "FAQ": "问答",
  "Menu": "菜单",
  "Close": "关闭",
  "Sonic identity, tuned true.": "把品牌的声音，调到最准。"
}
```

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#19181a`, `#f5f4f0`, `#f0e226`, `#000000`, `#272727`. Do not introduce a second accent color.
- Do not add box-shadows, glows, blurs or gradients anywhere; the only textures are the three SVG noise overlays above.
- Do not add photos, illustrations or icons; the only graphics are the wordmark text, the gear logo SVG and the meter bars.
- Every clickable element is a fully rounded pill (`rounded-[100vh]`) with 12.5px mono text; do not add underlined text links or square buttons.
- Do not add a top navigation bar, eyebrow text, a paragraph, call-to-action buttons or any copy that is not listed above.
