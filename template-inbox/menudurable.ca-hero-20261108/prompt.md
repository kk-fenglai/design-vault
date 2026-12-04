Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a one-screen peach hero with an oversized white title and translucent geometric shapes that multiply where they overlap, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Figtree:wght@500;700&family=Noto+Sans+SC:wght@500;700&display=swap`
```css
@import url("https://fonts.googleapis.com/css2?family=Figtree:wght@500;700&family=Noto+Sans+SC:wght@500;700&display=swap");
@import "tailwindcss";
@theme inline {
  --font-sans: "Figtree", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-peach: #fee4d1;
  --color-ink: #231f20;
}
html, body { overflow-x: clip; }
html { background: #fee4d1; color: #231f20; -webkit-font-smoothing: antialiased; }
body { margin: 0; background: #fee4d1; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .hero-title { line-height: 1.3; }
```

2. The "multiply shapes" CSS:
Add this exact custom CSS for the shape artboard (the artboard has no background and no isolation, so every shape multiplies against the #fee4d1 section background and against each other):
```css
.shape-board { position: absolute; left: 0; right: 0; bottom: 0; aspect-ratio: 1440 / 430; }
.shape { position: absolute; mix-blend-mode: multiply; }
.shape-float { width: 100%; height: 100%; animation: shape-float 7s ease-in-out infinite; }
.shape-fill { width: 100%; height: 100%; }
.shape-circle, .shape-ellipse { border-radius: 50%; }
.shape-hex { clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.shape-para { clip-path: polygon(36.5% 0, 100% 0, 63.5% 100%, 0 100%); }
@keyframes shape-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .shape-float { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in `<main className="relative min-h-svh bg-peach font-sans text-ink">`.
- Background layer: a first child `<div data-s2t-ignore aria-hidden="true" className="fixed inset-0 -z-10 bg-peach" />`. No external images or videos anywhere; all color comes from the shapes in section 5.
- `LangContext` provides `{ lang, setLang }` to the whole page (see section 7).

4. The Language Switch (EN / 中文):
- Placed inside the hero as `<div data-s2t-ignore role="group" aria-label="Language" className="absolute right-4 top-4 z-20 flex rounded-full border border-ink p-[2px] md:right-8 md:top-8">`.
- Two buttons: `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `h-6 rounded-full px-2.5 text-[11px] font-medium leading-none tracking-[0.06em] transition-colors duration-200`; active: `bg-ink text-peach`; inactive: `text-ink hover:bg-ink/10`. The active one has `aria-pressed="true"`.

5. The Hero (`<section>`):
- Container: `relative h-svh min-h-[600px] overflow-hidden bg-peach`. No navigation bar.
- Animation:
  - Entrance: text none. Each shape's outer `.shape` element is a `motion.div` with `initial={{ y: "-120vh" }} animate={{ y: ["-120vh", "0vh", "-2vh", "0vh"] }} transition={{ duration: 1.1, times: [0, 0.65, 0.82, 1], ease: ["easeIn", "easeOut", "easeIn"], delay: 0.15 + i * 0.09 }}` where `i` is the shape's index in the list below (0–6). With `useReducedMotion()` true, render it with no `initial`/`animate`.
  - Loop: the middle `.shape-float` layer floats (CSS above); its `animation-delay` is `-${i * 1.1}s`.
  - Scroll reveal: none. Hover: none.
- Layout: a centered text block `absolute inset-x-0 top-[40%] z-10 mx-auto max-w-[350px] text-center md:top-[37.5%] md:max-w-[1100px]`, and the `.shape-board` artboard pinned to the bottom edge (it spans the full width; its height follows the 1440:430 ratio, 430px at 1440 wide, ≈116px at 390).
- Content:
  - Headline: `<h1 className="hero-title text-[48px] font-bold leading-none tracking-[1.88px] text-white md:-mx-[20vw] md:whitespace-nowrap md:text-[10.2vw]">` "Feed Tomorrow". On desktop the title scales with the viewport (`10.2vw`: ≈147px at 1440, ≈196px at 1920) and stays on one line; the `md:-mx-[20vw]` negative margins widen its box symmetrically so the single line stays centered even when it is wider than the 1100px column.
  - Subtitle: `<h2 className="mt-[22px] text-[24px] font-medium leading-[1.45] tracking-[1.38px] text-ink md:-mx-[20vw] md:mt-[1.53vw] md:whitespace-nowrap md:text-[2.5vw]">` "A shared guide to kinder, greener kitchens". On desktop it also scales with the viewport (`2.5vw`: 36px at 1440, 48px at 1920) with a `1.53vw` gap (22px at 1440) under the title, stays on one line on desktop, and uses the same `md:-mx-[20vw]` widening so it stays centered.
  - Shapes: inside `<div aria-hidden="true" className="shape-board">`, seven shapes in this exact order. Each one is three nested elements: outer `.shape` (absolute, positioned with the percentages below, relative to the artboard), middle `.shape-float`, inner `.shape-fill` plus the listed shape class, background color and rotation (rotation goes on the inner element only):
    0. Orange circle — `left 20.625%, top 27.21%, width 21.667%, height 72.56%`; inner `shape-circle`, `background #ff9f50`.
    1. Green bar — `left 0.104%, top 47.79%, width 65.49%, height 13.02%`; inner `background #44d19d`, `transform: rotate(-7.2deg)`.
    2. Yellow block — `left 0.347%, top 74.88%, width 30.21%, height 25.58%`; inner `background #feda3c`.
    3. Red block — `left 43.33%, top 47.91%, width 28.47%, height 39.53%`; inner `background #ff4d3c`, `transform: rotate(15.8deg)`.
    4. Blue hexagon — `left 50%, top 51.63%, width 16.46%, height 48.84%`; inner `shape-hex`, `background #7292f7`.
    5. Purple ellipse — `left 70.07%, top 0%, width 29.58%, height 49.3%`; inner `shape-ellipse`, `background #c392ff`.
    6. Green parallelogram — `left 69.79%, top 49.53%, width 29.51%, height 50.47%`; inner `shape-para`, `background #44d19d`.
  - The text block sits above the artboard (`z-10`); the white title and the subtitle overlap the top of the purple ellipse on desktop and are not blended.
- Desktop proportions at 1440×900 for reference: title box top ≈337px, title ≈147px tall, subtitle line ≈507–559px, artboard from y=470 to the bottom edge; the circle, yellow block, red block, hexagon and parallelogram are all cut off by the bottom edge.

6. Responsive Notes:
- Below `md` (768px): the title is 48px and wraps to two lines inside the 350px text column, the subtitle is 24px and wraps to two lines, the text block starts at 40% of the screen height, and the shape artboard keeps its 1440:430 ratio at full width (≈116px tall at 390). The switch moves to `right-4 top-4`.
- Respect `prefers-reduced-motion`: no drop-in and no float.

7. Language (EN / 中文):
- Default language `en`. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; the title, subtitle and the switch `aria-label` go through `t()`.
- Chinese text uses Noto Sans SC (700 for the title, 500 for the subtitle) via the font stack; in Chinese every `tracking-*` letter-spacing becomes 0 and `.hero-title` uses `line-height: 1.3`.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Feed Tomorrow": "为明天开饭",
  "A shared guide to kinder, greener kitchens": "一步步，让厨房更友善、更绿色"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #fee4d1 (page and artboard), #231f20 (subtitle, switch), #ffffff (title), and the shape fills #ff9f50, #44d19d, #feda3c, #ff4d3c, #7292f7, #c392ff. Darker tones appear only where shapes overlap through `mix-blend-mode: multiply`; do not paint them yourself.
- No photos, illustrations, icons or logos in the hero; every colored area is one of the seven flat shapes.
- Do not add box-shadows, text-shadows, outlines on the title, gradients, blurs or textures.
- Use only font weights 500 and 700.
- Do not add buttons, links, a navigation bar, badges or any copy beyond the title and subtitle.
- Shapes have no borders and no rounded corners except the circle and the ellipse.
