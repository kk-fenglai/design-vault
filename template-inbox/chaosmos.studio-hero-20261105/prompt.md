Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build one full-screen hero: a giant lowercase wordmark drawn from hundreds of coloured dots that assemble, swirl away from the mouse and settle back, a small grey tagline that decodes letter by letter, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Geist for all Latin text, Noto Sans SC for Chinese):
`https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-page: #fbfbfd;
  --color-ink: #1d1d1f;
  --color-muted: #6e6e73;
  --color-line: rgba(29, 29, 31, 0.2);
  --color-coral: #ff6b6b;
  --color-teal: #22b5a6;
  --color-amber: #ffb020;
  --color-violet: #7b6cf6;
  --color-sky: #6ec8ff;
}
html { background: #fbfbfd; color: #1d1d1f; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. The "lang switch" and "decode" CSS:
Add this exact custom CSS.
```css
.lang-switch { display: inline-flex; gap: 2px; padding: 3px; border: 1px solid rgba(29, 29, 31, 0.2); border-radius: 999px; background: #fbfbfd; }
.lang-switch button { height: 26px; min-width: 44px; padding: 0 10px; border-radius: 999px; font: 500 12.5px/26px "Geist", "Noto Sans SC", sans-serif; color: #6e6e73; transition: background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), color 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.lang-switch button:hover { color: #1d1d1f; }
.lang-switch button[aria-pressed="true"] { background: #1d1d1f; color: #fbfbfd; }
.decode-noise { color: #7b6cf6; }
@media (prefers-reduced-motion: reduce) { .lang-switch button { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-page py-[10vh] font-sans text-ink`. The hero sits in the middle of this page with 10vh of `#fbfbfd` above and below it.
- No external images or videos. The only drawing surface is one `<canvas>` inside the hero.

4. Content Wrapper:
The `<main>` holds exactly one element: the Hero `<section>` below. There is no navigation bar and no other section.

5. The Hero (`<section>`):
- Container: `relative flex h-screen min-h-[640px] flex-col items-center justify-center gap-6 overflow-hidden bg-page`
- Language switch: absolutely positioned at `absolute right-5 top-5 z-20`, a `<div role="group" aria-label="Language" className="lang-switch">` with two `<button>`s: `data-lang="en"` text "EN" and `data-lang="zh"` text "中文" (see section 7).
- Headline: `<h1>` with the brand wordmark "tumbolo" (all lowercase), classes `relative z-0 w-full select-none text-center font-bold leading-none tracking-[-0.035em] text-transparent text-[18vw] md:text-[min(16.667vw,240px)]`. The letters are transparent: the `<h1>` keeps the text for screen readers and sets the size and position; the visible wordmark is drawn as dots on the canvas.
- Tagline: `<p>` "Small, thoughtful games." with classes `relative z-10 px-5 text-center text-[16.8px] leading-[1.55] text-muted md:text-[21.6px]`. Its text decodes on load (see Animation).
- Canvas: `<canvas aria-hidden="true">` with classes `pointer-events-none absolute inset-0 z-10 size-full`, sized to the section and scaled by `devicePixelRatio`.
- Layout: the `<h1>` and the tagline are stacked and centred both ways with `gap-6`; at 1440×900 the wordmark is 240px tall with its top at about y = 301px and the tagline sits 24px below it.
- Animation:
  - Dot wordmark (enter + pointer):
    - After `document.fonts.ready`, draw "tumbolo" into an offscreen canvas the size of the `<h1>` box with `ctx.font = "700 {fontSize}px Geist"`, `ctx.letterSpacing = "{-0.035 × fontSize}px"`, `textAlign = "center"`, `textBaseline = "middle"`, at (width / 2, height / 2 + 0.04 × fontSize). `fontSize` is the computed font size of the `<h1>`.
    - Sample that canvas on a square grid with `step = fontSize × 0.0362` (8.7px at 240px), starting at step / 2. Every grid point whose alpha is above 128 becomes one dot. Its home position is that point plus the `<h1>` offset inside the section.
    - Dot radius `step × 0.4` (3.5px at 240px). Each dot gets one colour picked at random from exactly `#ff6b6b`, `#22b5a6`, `#ffb020`, `#7b6cf6`, `#6ec8ff`, fully opaque, drawn with `ctx.arc` and `fill()`.
    - Intro: every dot starts at a random x across the section and at `home.y + (Math.random() − 0.5) × 420`, with zero velocity, and springs home: each frame `vx = (vx + (homeX − x) × 0.045) × 0.84`, `vy` the same, `x += vx`, `y += vy`. The word reads after about 1.2s.
    - Mouse swirl: listen to `pointermove` on the section and use it only when `event.pointerType === "mouse"` (no custom cursor; the system cursor stays as it is). For each dot within `R = 120px` of the pointer, with `d` the distance and `f = 1 − d / R`, add `(dx / d) × f × 2.2 − (dy / d) × f × 1.6` to `vx` and `(dy / d) × f × 2.2 + (dx / d) × f × 1.6` to `vy` (dx, dy = dot minus pointer). Dots get pushed out and around in a curl, then the same spring brings them back. Clear the pointer on `pointerleave`.
    - Rebuild the dots (keeping the intro off) on `resize` and when the `<html lang>` attribute changes.
  - Tagline decode (enter): over 900ms the tagline resolves from left to right. Character `i` locks in at `i / length × 900ms`; the next 3 unresolved characters show random glyphs from `abcdefghijklmnopqrstuvwxyz#%&*+=?` (in Chinese from `安静聪明游戏慢点圆球方格滚动轻巧`) in a `<span className="decode-noise">` (`#7b6cf6`), changing every 40ms; the characters after those stay hidden. Restart the decode when the language changes.
  - Scroll reveal: none. Hover: only the language buttons (colour, 0.2s).
  - Reduced motion: with `prefers-reduced-motion: reduce`, draw the dots at their home positions once, skip the swirl, and show the tagline without decoding.

6. Responsive Notes:
- Below `md` (390×844): the section is 100vh (844px); the wordmark font size is `18vw` (70.2px at 390px) so the dot grid step is about 2.5px and the dot radius 1px; the tagline is 16.8px. The wordmark stays on one line and never overflows horizontally.
- At `md` and up the wordmark is `min(16.667vw, 240px)`: 240px at 1440px and wider.

7. Language (EN / 中文):
- The page defaults to English. The switch is two `<button>`s inside `role="group"` at the top-right corner of the hero (`absolute right-5 top-5`), styled by `.lang-switch`. The active button has `aria-pressed="true"`.
- The chosen language is stored in `localStorage.lang` (`"en"` or `"zh"`, reads and writes wrapped in try/catch) and mirrored to `<html lang>` as `en` or `zh-CN`.
- Keep the English strings as written above. Use a `LangContext` holding `{ lang, setLang }` and a `useT()` hook that returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string goes through `t()`. The brand "tumbolo" stays in English in both languages.
- The Chinese dictionary must be exactly this:
```json
{
  "Small, thoughtful games.": "安静又聪明的小游戏。",
  "Language": "语言"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colours: page `#fbfbfd`, ink `#1d1d1f`, muted `#6e6e73`, line `rgba(29,29,31,0.2)`, and the five dot colours `#ff6b6b`, `#22b5a6`, `#ffb020`, `#7b6cf6`, `#6ec8ff`. The dot colours appear only in the dots and the decode noise.
- The wordmark is only dots: do not draw solid letters, outlines, shadows or glows behind it, and do not add box-shadows anywhere in the section.
- Do not add gradients, background patterns, images, buttons or extra copy; the hero is the wordmark, the tagline and the language switch.
- The tagline is the only visible text; use weights 400 (tagline) and 700 (wordmark) only.
- Do not add a custom cursor or any effect that runs without real mouse movement besides the intro and the decode.
