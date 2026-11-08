Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black principles section: a tiny uppercase label, four 1px-outlined squares holding hairline white SVG glyphs, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the Tailwind `--font-condensed` family (the only typeface in the section):
`https://fonts.googleapis.com/css2?family=Roboto+Condensed:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-condensed: "Roboto Condensed", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #ebffff;
  --color-haze: #d6e8ff;
  --color-night: #0a0e14;
}
html { background: #000000; color: #ebffff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
```

2. Custom CSS Effects:
2a. The "lang-switch" CSS (a hairline pill in the section's top-right corner, monospace 10px uppercase; the active language is filled #ebffff with black text):
```css
.lang-switch { position: absolute; top: 12px; right: 12px; z-index: 20; display: flex; gap: 2px; padding: 2px; border: 1px solid rgba(235, 255, 255, 0.45); border-radius: 9999px; }
.lang-switch button { height: 22px; padding: 0 9px; border: 0; border-radius: 9999px; background: transparent; color: #d6e8ff; font: 400 10px/1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; letter-spacing: 0.5px; text-transform: uppercase; cursor: pointer; transition: background-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), color 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.lang-switch button:hover { color: #ebffff; }
.lang-switch button[aria-pressed="true"] { background: #ebffff; color: #000000; }
@media (min-width: 1024px) { .lang-switch { top: 24px; right: 24px; } }
```
2b. The "twinkle" CSS (loop for the small dots inside the glyphs):
```css
@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
.twinkle { animation: blink 2.5s ease infinite; }
@media (prefers-reduced-motion: reduce) { .twinkle { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `<main>` with exactly these classes: `relative min-h-screen bg-black py-[10vh] font-condensed text-ink`.
- Background layer (first child of `<main>`, `aria-hidden`, `pointer-events-none fixed inset-0 bg-night`) holding two full-size layers: `absolute inset-0 bg-black/50` and `absolute inset-0 bg-[linear-gradient(to_top,#000000_50%,transparent_100%)]`. This is the only gradient. No external images or videos.

4. Content Wrapper:
After the background layer, `<main>` holds a single `<section>` (the principles section below). Nothing else.

5. The Principles Section (`<section aria-label="Larkspur Holdings principles">`):
- Container: `relative z-10 px-[10px] py-[72px] lg:grid lg:min-h-[900px] lg:grid-cols-12 lg:place-items-center lg:gap-x-[10px] lg:px-[10px] lg:py-0` (on desktop it is a 12-column site grid, 900px tall, content centred vertically).
- Language switch (first child): a `div` with `className="lang-switch"`, `role="group"`, `aria-label="Language"`, holding two `<button type="button">`: `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each with `aria-pressed` equal to whether it is the current language.
- Inner column: `mx-auto w-full max-w-[1124px] lg:col-span-8 lg:col-start-3`.
- Label `<h2>`: "What We Hold True" (`text-center text-[12px] font-normal leading-6 tracking-[0.6px] uppercase text-ink`).
- Layout: a `<ul>` with `mt-5 grid grid-cols-2 gap-x-[10px] gap-y-10 lg:grid-cols-4 lg:gap-y-0`; four `<li>` in this order (title → glyph):
  1. "Signal Over Noise" → glyph `ring`
  2. "Slow, Then Sudden" → glyph `spiral`
  3. "One Idea, Many Hands" → glyph `tree`
  4. "Focus by Exclusion" → glyph `target`
- Each `<li>`: a frame `flex aspect-square w-full items-center justify-center border border-ink p-6 pb-8 lg:p-8 lg:pb-10` containing the glyph `<svg viewBox="0 0 160 160" fill="none" stroke="#ebffff" stroke-width="1" aria-hidden="true" class="h-full w-full">`, then an `<h3>` with the title (`mt-3 text-left text-[12px] font-normal leading-6 tracking-[0.6px] uppercase text-ink`). The frame has no fill, no radius, no shadow, no hover state.
- Glyphs (all coordinates in the 160×160 viewBox; "draw" marks a stroke that is drawn in, "fade" marks an element that fades in, "twinkle" adds the class `twinkle`):
  - `ring`: 33 dots (`r=0.9`, fill #d6e8ff, no stroke, class `twinkle`, animation-delay = (index × 0.17s) mod 2.5s) on three rings around (80, 52): for ring k = 0, 1, 2 with radius 20 / 31 / 42 and count 10 / 14 / 18, place dot i at angle `i / count × 2π + k × 0.35`, skip it when `(i × 7 + k × 3) mod 5 === 0`, round coordinates to 0.1. Then a dashed circle (fade) `cx=80 cy=52 r=8 stroke-dasharray="1.2 2.2"`, a vertical line (draw) `M80 64 L80 128`, and a filled ball (fade) `cx=80 cy=136 r=7 fill=#ebffff stroke=none`.
  - `spiral`: one path (draw) with exactly this `d`: `M149.7 11.8 L151.5 14.5 L149.8 17.1 L144.6 19.6 L136.4 21.8 L125.6 23.7 L112.7 25.3 L98.5 26.4 L83.6 27.2 L68.8 27.5 L54.9 27.3 L42.5 26.8 L32.1 26.0 L24.4 24.9 L19.5 23.7 L17.8 22.3 L19.2 20.9 L23.7 19.7 L30.9 18.6 L40.5 17.7 L52.0 17.1 L64.7 16.9 L78.0 17.1 L91.3 17.6 L103.9 18.6 L115.2 19.8 L124.7 21.4 L131.9 23.2 L136.6 25.1 L138.5 27.2 L137.7 29.2 L134.2 31.2 L128.2 33.0 L120.1 34.6 L110.4 35.9 L99.5 36.9 L88.0 37.6 L76.6 37.9 L65.7 37.8 L55.9 37.5 L47.6 36.9 L41.3 36.0 L37.2 35.0 L35.4 33.9 L36.1 32.8 L39.0 31.8 L44.1 30.9 L51.0 30.2 L59.3 29.7 L68.6 29.5 L78.4 29.6 L88.3 30.0 L97.7 30.7 L106.2 31.7 L113.3 33.0 L118.9 34.4 L122.6 36.0 L124.2 37.6 L123.9 39.3 L121.6 40.9 L117.6 42.4 L112.0 43.8 L105.1 44.9 L97.5 45.8 L89.4 46.4 L81.2 46.8 L73.5 46.9 L66.5 46.7 L60.5 46.3 L55.9 45.7 L52.9 45.0 L51.4 44.3 L51.6 43.5 L53.3 42.7 L56.5 42.1 L60.9 41.6 L66.3 41.2 L72.3 41.1 L78.7 41.2 L85.1 41.5 L91.2 42.1 L96.6 42.9 L101.2 43.8 L104.8 45.0 L107.1 46.2 L108.2 47.5 L108.0 48.8 L106.6 50.1 L104.1 51.3 L100.7 52.4 L96.6 53.3 L92.0 54.1 L87.2 54.6 L82.4 55.0 L77.9 55.2 L73.9 55.2 L70.5 55.0 L67.9 54.7 L66.1 54.3 L65.3 53.8 L65.4 53.4 L66.3 52.9 L68.0 52.5 L70.2 52.3 L72.9 52.1 L75.8 52.1 L78.8 52.2 L81.8 52.5 L84.5 53.0 L86.8 53.6 L88.6 54.3 L89.9 55.2 L90.7 56.1 L90.8 57.0 L90.4 58.0 L89.6 58.9 L88.4 59.8 L86.9 60.6 L85.3 61.3 L83.7 61.9 L82.1 62.4 C76.1 66.4 80 64.4 80 72.4 L80 128`, then the filled ball (fade) `cx=80 cy=136 r=7 fill=#ebffff stroke=none`.
  - `tree`: a dotted halo (fade) `cx=80 cy=30 r=13 stroke-dasharray="1 2.5"`, a filled head (fade) `cx=80 cy=30 r=7 fill=#ebffff stroke=none`, one path (draw) `M80 37 L80 86 M80 86 L44 123 M80 86 L62 123 M80 86 L80 123 M80 86 L98 123 M80 86 L116 123`, and five outline circles (fade) `r=5` at y=128, x = 44, 62, 80, 98, 116.
  - `target`: an outline circle (draw) `cx=80 cy=44 r=22`, a filled disc (fade) `cx=80 cy=44 r=15 fill=#ebffff stroke=none`, a centre dot (fade) `cx=80 cy=44 r=2.5 fill=#000000 stroke=none`, a dotted line (fade) `M80 66 L80 122 stroke-dasharray="1 2.5"`, and five circles `r=5` at y=128, x = 44, 62, 80, 98, 116 — all outline (fade) except the middle one, which is filled #ebffff, no stroke, class `twinkle`.
- Animation:
  - Enter: none for the label.
  - Scroll reveal, per `<li>` (index n = 0…3, delay d = n × 0.15s), triggered once when the item enters the viewport (`viewport={{ once: true, amount: 0.3 }}`): every "draw" stroke uses `motion.path` / `motion.circle` with `initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1], delay: d }}`; every "fade" element uses `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: d + 0.9 }}`.
  - Loop: the `twinkle` dots blink forever (section 2b).
  - Hover: none (only the language buttons change colour, section 2a).

6. Language (EN / 中文):
- Default language `en`; the choice is saved in `localStorage.lang` (wrap reads and writes in try/catch) and mirrored to `<html lang>` (`en` / `zh-CN`).
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and the aria-labels go through `t()`. "Larkspur Holdings" stays in English.
- Chinese dictionary (must be exactly this):
```json
{
  "Larkspur Holdings · Principles": "Larkspur Holdings · 四条原则",
  "Larkspur Holdings principles": "Larkspur Holdings 的四条原则",
  "Language": "语言",
  "What We Hold True": "我们坚信",
  "Signal Over Noise": "信号胜过噪音",
  "Slow, Then Sudden": "慢慢积累，骤然成形",
  "One Idea, Many Hands": "一个想法，众人接力",
  "Focus by Exclusion": "懂得取舍，才有专注"
}
```
- In Chinese, `tracking-*` letter-spacing resets to 0 (section 1).

7. Responsive Notes:
- Below `lg` (1024px): the section stops being a 12-column grid, gets `px-[10px] py-[72px]`, and the four squares become two rows of two (`grid-cols-2`, 10px column gap, 40px row gap); titles may wrap to two lines.
- The language switch stays visible at every width (12px from the corner on phones, 24px on desktop).
- Respect `prefers-reduced-motion`: strokes and fades render in their final state, dots do not blink.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #000000, #0a0e14, #ebffff, #d6e8ff, plus black at 50% opacity. No accent colour.
- All type is Roboto Condensed 400 at 12px, uppercase, 0.6px tracking, 24px line height (the switch alone uses system monospace 10px). No bold, no large headings, no body paragraphs.
- Frames are square, 1px #ebffff, zero radius, no fill; do not add shadows, glows, blur or hover effects to them.
- Glyph strokes are 1px; do not thicken lines, add colour, or add icons from lucide-react (none are used).
- Do not add a headline, description text, buttons or links that are not listed above.
