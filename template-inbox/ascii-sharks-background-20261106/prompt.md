Create a React frontend using Tailwind CSS v4. No animation or icon library is needed: the motion comes from one `<canvas>` running the open-source **ascii-sharks** ocean engine (MIT, by drewdi — https://github.com/stackedlol/ascii-sharks) with a light, glyph-free renderer. I want to build a full-screen animated background component called Shoal: a white, strictly monochrome pixel ocean where schools of fish drawn as short grey bars swim, scatter from the mouse and flee four light-grey sharks built from square cells (no letters, no colour anywhere), with a small wordmark in the top-left corner, an EN / 中文 switch in the top-right corner and a floating pill picker at the bottom that swaps the shark species (classic, hammerhead, great hammerhead, tiger, zebra, mako, thresher, nurse). It is meant to sit behind other content.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Geist for Latin text, Geist Mono for the canvas font and the UI labels, Noto Sans SC for Chinese):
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
- Copy these five files from https://github.com/stackedlol/ascii-sharks (commit `a0074c1`): `src/math.ts`, `src/species.ts`, `src/world.ts`, `src/renderer.ts`, `src/engine.ts`. They can stay as separate modules, or be merged into `App.tsx` with the cross-file `import` lines removed (that is what the reference `App.tsx` does; the renderer already declares a top-level `KINDS` constant, so name the picker list `PICKER`). Keep the MIT copyright and permission notice ("Copyright (c) 2026 drewdi") in a comment above the engine code. Leave `math.ts`, `species.ts`, `world.ts` and `engine.ts` unchanged (the simulation must stay identical); change only the drawing in `renderer.ts` as listed below, and say in that comment that the renderer was modified.
- Public API used here: `new OceanEngine(canvas: HTMLCanvasElement, sharks?: SharkSpec[])`, `engine.destroy()`, and the types `SharkKind = "classic" | "hammerhead" | "zebra" | "tiger" | "greathammer" | "mako" | "thresher" | "nurse"` and `SharkSpec = { kind: SharkKind; size: number }` (size is relative to the biggest shark).
- The roster is fixed for the life of an engine. To change species, destroy the engine and create a new one: in React, give the `Ocean` component `key={kind}` so it remounts.
- What the engine already does, so do not add it again: fixed 60 fps timestep, resize via `ResizeObserver`, pauses when off screen (`IntersectionObserver`), fish flee the mouse (pointer listeners on `window`), a click inside the canvas makes a splash that scatters nearby fish, and `prefers-reduced-motion: reduce` draws one settled still frame instead of animating.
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
- Constants at the top: `PICKER` = `[{kind:"classic",label:"Classic"},{kind:"hammerhead",label:"Hammerhead"},{kind:"greathammer",label:"Great hammerhead"},{kind:"tiger",label:"Tiger"},{kind:"zebra",label:"Zebra"},{kind:"mako",label:"Mako"},{kind:"thresher",label:"Thresher"},{kind:"nurse",label:"Nurse"}]` and `SIZES = [1, 0.84, 0.77, 0.7]`. Each choice puts four sharks of that kind in the water: `SIZES.map(size => ({ kind, size }))`. Default kind: `classic`.
- One `<section>` with exactly these classes: `relative isolate h-svh min-h-[560px] w-full overflow-hidden bg-white text-neutral-900`.
- An `Ocean` component renders `<canvas aria-hidden="true" className="absolute inset-0 block h-full w-full font-mono" />`, creates `new OceanEngine(canvas, sharks)` in a `useEffect` with an empty dependency array and calls `engine.destroy()` in the cleanup. Render it as `<Ocean key={kind} sharks={...} />`.
- Overlay layers use `pointer-events-none`; only the switch and the picker turn `pointer-events-auto`, so the cursor steers the fish everywhere else.

5. Top bar:
- Wrapper: `pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-5 md:px-8`.
- Left `<p>`: `font-mono text-[13px] font-semibold lowercase tracking-[0.02em] text-neutral-900` with the text `shoal ` followed by `<span className="font-medium text-neutral-400">/ pixel ocean</span>` (rendered lowercase by the parent).
- Right: `<div className="pointer-events-auto">` holding `<div role="group" aria-label="Language" className="lang-switch">` with buttons `data-lang="en"` (`EN`) and `data-lang="zh"` (`中文`); the active one has `aria-pressed="true"`.

6. Shark picker (bottom centre):
- Wrapper: `pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center px-4 pb-6 md:pb-8`.
- Pill: `pointer-events-auto flex max-w-[calc(100vw-32px)] items-center gap-1 overflow-x-auto rounded-full border border-neutral-200 bg-white/80 p-1 backdrop-blur-sm [scrollbar-width:none]`. On narrow screens the pill scrolls sideways instead of wrapping.
- Label `<span>`: `shrink-0 pl-3 pr-1 font-mono text-[11px] uppercase tracking-[0.14em] text-neutral-400`, text "Shark".
- `<div role="group" aria-label="Shark species" className="flex gap-1">` with one `<button type="button" aria-pressed={value === kind}>` per `PICKER` entry: `h-8 shrink-0 whitespace-nowrap rounded-full px-3 font-mono text-[12px] text-neutral-500 transition-colors duration-200 hover:text-neutral-900 aria-pressed:bg-neutral-900 aria-pressed:text-white`. Clicking sets the kind, which remounts the ocean with the new roster.

7. Responsive:
- The canvas always fills the section; the engine re-grids on resize, so there are no breakpoints for the ocean itself.
- Below 768px the top bar padding is 20px and the picker sits 24px from the bottom and scrolls horizontally.

8. Language (EN / 中文):
The page defaults to English. The switch swaps every visible string to Chinese in place, sets `document.documentElement.lang` to `zh-CN` (or `en`), and remembers the choice in `localStorage` under `lang` (wrap storage access in `try/catch`). Keep the wordmark `shoal` in English. Dictionary:
| English | 中文 |
|---|---|
| pixel ocean | 像素海洋 |
| Shark | 鲨鱼 |
| Shark species | 鲨鱼种类 |
| Classic | 经典鲨 |
| Hammerhead | 锤头鲨 |
| Great hammerhead | 大锤头鲨 |
| Tiger | 虎鲨 |
| Zebra | 斑马鲨 |
| Mako | 灰鲭鲨 |
| Thresher | 长尾鲨 |
| Nurse | 铰口鲨 |
| Language | 语言 |

9. Using it as a background:
To put content on top, place it inside the section after the `Ocean` with `relative z-10` (or `absolute` + `pointer-events-none` on the wrapper and `pointer-events-auto` on interactive children). Remove the picker if the species should stay fixed.

10. License:
The ocean engine is MIT-licensed (Copyright (c) 2026 drewdi). Keep its copyright and permission notice in the source when you ship the page; the UI around it is free to change.
