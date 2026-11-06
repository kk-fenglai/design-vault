Create a React frontend using Tailwind CSS v4. No animation or icon library is needed: the motion comes from one `<canvas>` running the open-source **ascii-sharks** ocean engine (MIT, by drewdi — https://github.com/stackedlol/ascii-sharks) with a light, glyph-free renderer, and the single arrow icon is an inline SVG. I want to build one full-screen hero for a fictional product called Undertow: a white, strictly monochrome pixel ocean where schools of fish drawn as short grey bars swim, scatter from the mouse and flee four light-grey sharks built from square cells (no letters, no colour anywhere); a big near-black headline sits in the lower-left corner over a white vignette, with two pill buttons and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Geist for Latin text, Geist Mono for the canvas font and small labels, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@500;600&family=Noto+Sans+SC:wght@400;500;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, Menlo, monospace;
}
html { background: #fff; color: #171717; -webkit-font-smoothing: antialiased; }
html, body { margin: 0; overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "lang switch" CSS:
Add this exact custom CSS.
```css
.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(0, 0, 0, 0.12); border-radius: 999px; background: rgba(255, 255, 255, 0.8); }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 500 12px/26px "Geist Mono", "Noto Sans SC", monospace; color: #737373; transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #171717; }
.lang-switch button[aria-pressed="true"] { background: #171717; color: #fff; }
@media (prefers-reduced-motion: reduce) { .lang-switch button { transition: none; } }
```

3. The ocean engine (copy, do not rewrite):
- Copy these five files from https://github.com/stackedlol/ascii-sharks (commit `a0074c1`): `src/math.ts`, `src/species.ts`, `src/world.ts`, `src/renderer.ts`, `src/engine.ts`. They can stay as separate modules, or be merged into `App.tsx` with the cross-file `import` lines removed (that is what the reference `App.tsx` does). Keep the MIT copyright and permission notice ("Copyright (c) 2026 drewdi") in a comment above the engine code. Leave `math.ts`, `species.ts`, `world.ts` and `engine.ts` unchanged (the simulation must stay identical); change only the drawing in `renderer.ts` as listed below, and say in that comment that the renderer was modified.
- Public API used here: `new OceanEngine(canvas: HTMLCanvasElement, sharks?: SharkSpec[])` and `engine.destroy()`. With no `sharks` argument the engine puts four `classic` sharks in the water at sizes 1, 0.7, 0.84 and 0.77.
- What the engine already does, so do not add it again: fixed 60 fps timestep, resize via `ResizeObserver`, pauses when the canvas is off screen (`IntersectionObserver`), fish flee the mouse (pointer listeners on `window`, so overlays on top of the canvas do not block it), a click inside the canvas makes a splash that scatters nearby fish, and `prefers-reduced-motion: reduce` draws one settled still frame instead of animating.
- Renderer changes (the light, monochrome variant — apply all of them):
  - `paintBackground()`: fill `#fff` instead of `#000`; `paintGrid()`: stroke `rgba(0,0,0,0.05)` instead of `rgba(255,255,255,0.055)`.
  - Add `function lightTone(level) { const v = 236 - (1 - level / 255) * 92; const g = clamp(Math.round(v), 0, 255); return "rgb(" + g + "," + g + "," + g + ")"; }`. It maps the original dark-theme level (bright = lit) to a neutral light grey. Ignore the per-species `tint` entirely so every species is pure grey.
  - `drawSharks()`, edge cells (`FLAG_EDGE`): instead of an edge glyph, set `globalAlpha = 0.35 + 0.35 * shade`, `fillStyle = lightTone(150 * dim)`, `fillRect(x + 1, y + 1, cw - 1, ch - 1)`, then reset `globalAlpha = 1`. Never use an accent colour.
  - `drawSharks()`, all other cells: keep the original `level` maths, then `fillStyle = flag === FLAG_EYE ? "#4a4a4a" : lightTone(level)` and `fillRect(x + 1, y + 1, cw - 1, ch - 1)`. Do not draw the glyph and do not draw any accent colour.
  - `drawFish()`: `fishStyles` become `rgba(55,55,55,a)` for each alpha in `FISH_ALPHAS`, and each fish is drawn as `fillRect(col * cw + cw * 0.22, row * ch + ch / 2 - 1, cw * 0.56, 2)` instead of a `"-"` glyph.
  - `render()`: do not call `drawDots()` (no wake dots) and do not call `drawHeat()` (no flashes). Nothing on the canvas is drawn with `fillText` any more.
  - Result: white page, faint grid, sharks as neutral grey mosaics (about `#9a9a9a` to `#ececec`) with `#4a4a4a` eyes, fish as short grey bars. No letters, no colour, no small dots.
- The renderer still sets a canvas font from `getComputedStyle(canvas).fontFamily`; nothing is drawn as text any more, but keep `font-mono` on the canvas so the cell size matches the original.

4. Main App Structure (`App.tsx`):
- One `<section>` with exactly these classes: `relative isolate h-svh min-h-[640px] w-full overflow-hidden bg-white text-neutral-900`.
- An `Ocean` component renders `<canvas aria-hidden="true" className="absolute inset-0 block h-full w-full font-mono" />`, creates `new OceanEngine(canvas)` in a `useEffect` with an empty dependency array and calls `engine.destroy()` in the cleanup.
- Directly above the canvas: a vignette `<div aria-hidden="true">` with `pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_100%,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.75)_32%,rgba(255,255,255,0)_62%)]` that whitens the lower-left corner so the copy stays readable when a shark passes behind it.
- All overlay layers use `pointer-events-none` and only the links and buttons switch back to `pointer-events-auto`, so the cursor keeps steering the fish everywhere else.

5. Header:
- `<header>`: `pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 md:px-10 md:py-7 2xl:px-14`.
- Left: wordmark link `pointer-events-auto font-mono text-[15px] font-semibold lowercase tracking-[0.02em] text-neutral-900` with the text `undertow` followed by `<span className="text-neutral-400">_</span>`.
- Right: `<div className="pointer-events-auto">` holding the language switch: `<div role="group" aria-label="Language" className="lang-switch">` with two buttons `data-lang="en"` (text `EN`) and `data-lang="zh"` (text `中文`), the active one has `aria-pressed="true"`.

6. Hero copy (lower-left):
- Wrapper: `pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-14 md:px-10 md:pb-20 2xl:px-14 2xl:pb-24`, inner `max-w-[760px] 2xl:max-w-[980px]`.
- Eyebrow `<p>`: `mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/80 px-3 py-1 font-mono text-[12px] uppercase tracking-[0.14em] text-neutral-500`, starting with a dot `<span className="h-1.5 w-1.5 rounded-full bg-neutral-900" />`, text: "Live pixel ocean".
- `<h1>`: `text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance] md:text-[76px] 2xl:text-[96px]`, text: "Something is moving beneath the surface."
- Paragraph: `mt-6 max-w-[520px] text-[16px] leading-[1.6] text-neutral-600 md:text-[18px] 2xl:max-w-[600px] 2xl:text-[20px]`, text: "Undertow tracks the slow currents in your systems — schools of small events, and the few big ones circling them."
- Button row `pointer-events-auto mt-9 flex flex-wrap gap-3`:
  - Primary link: `inline-flex h-12 items-center gap-2 rounded-full bg-neutral-900 px-6 text-[15px] font-medium text-white transition-colors duration-200 hover:bg-neutral-700`, text "Dive in" followed by a 16px arrow-right SVG (`viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"`, paths `M5 12h14` and `m12 5 7 7-7 7`).
  - Secondary link: `inline-flex h-12 items-center rounded-full border border-neutral-300 bg-white/80 px-6 text-[15px] font-medium text-neutral-900 transition-colors duration-200 hover:border-neutral-900`, text "Field notes".

7. Corner hint:
- `<p>`: `pointer-events-none absolute bottom-6 right-6 z-10 hidden font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400 md:right-10 md:bottom-8 md:block 2xl:right-14`, text: "Move to scatter the fish · click to splash". Hidden below 768px.

8. Responsive:
- Below 768px the headline is 44px, the paragraph 16px, padding 24px, and the corner hint is hidden; the ocean keeps filling the whole section (the engine re-grids on resize).
- From 1536px (`2xl`) the headline grows to 96px and the side padding to 56px, so the copy does not shrink into the corner on 1920 / 2560 screens.

9. Language (EN / 中文):
The page defaults to English. The switch in the header swaps every visible string to Chinese in place, sets `document.documentElement.lang` to `zh-CN` (or `en`), and remembers the choice in `localStorage` under `lang` (wrap storage access in `try/catch`). Keep the wordmark `undertow` in English. Dictionary:
| English | 中文 |
|---|---|
| Live pixel ocean | 实时像素海洋 |
| Something is moving beneath the surface. | 水面之下，有东西在游动。 |
| Undertow tracks the slow currents in your systems — schools of small events, and the few big ones circling them. | Undertow 追踪系统里缓慢的暗流：成群的小事件，以及在它们周围盘旋的少数大事件。 |
| Dive in | 潜下去看看 |
| Field notes | 观察笔记 |
| Move to scatter the fish · click to splash | 移动鼠标驱散鱼群 · 点击激起水花 |
| Language | 语言 |

10. License:
The ocean engine is MIT-licensed (Copyright (c) 2026 drewdi). Keep its copyright and permission notice in the source when you ship the page; the layout, copy and UI around it are free to change.
