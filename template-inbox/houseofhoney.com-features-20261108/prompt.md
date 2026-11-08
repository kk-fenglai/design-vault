Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a full-height chocolate-brown studio manifesto block: a centered uppercase serif statement over a giant drifting pink script wordmark, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Newsreader:opsz,wght@6..72,400&family=Pinyon+Script&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Newsreader", "Noto Serif SC", Georgia, serif;
  --font-script: "Pinyon Script", cursive;
  --color-cocoa: #331917;
  --color-blush: #edccbe;
  --color-peony: #fc72c4;
}
html { background: #331917; color: #edccbe; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .manifesto { line-height: 1.3; }
```
The `#331917` page background is the area above and below the block (the preview pads the block by `10vh` top and bottom).

2. The "script drift" CSS:
Add this exact CSS. Two identical copies of the wordmark sit side by side and slide left by one copy width, forever, so the loop is seamless:
```css
@keyframes script-drift { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.script-copy { flex-shrink: 0; padding-right: 80px; white-space: nowrap; animation: script-drift 55s linear -2s infinite; }
@media (min-width: 1024px) { .script-copy { animation-duration: 112s; animation-delay: -4s; } }
@media (prefers-reduced-motion: reduce) { .script-copy { animation: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `bg-cocoa py-[10vh] font-sans text-blush`.
- No external images or videos in this block.

4. Content Wrapper:
Inside `<main>`, render one `<section>` with exactly these classes: `relative isolate h-svh min-h-[640px] overflow-hidden bg-cocoa text-blush`. It holds, in this order: the language switch, the script layer, the text column.

5. The Language Switch (EN / 中文):
- Container: `<div role="group" aria-label="Language">` with `absolute right-4 top-4 z-20 flex gap-1 lg:right-6 lg:top-6`.
- Two square buttons `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 w-11 border border-blush text-[13px] leading-none transition-colors duration-300`. Active button: `bg-blush text-cocoa`; inactive: `bg-cocoa text-blush hover:bg-blush/20`. Set `aria-pressed` on both.
- Animation: none (only the color transition).

6. The Script Layer (decorative wordmark):
- Container: `pointer-events-none absolute inset-x-0 top-[215px] -z-10 flex overflow-hidden py-20 lg:top-[101px]` with `aria-hidden="true"`.
- Content: two `<div className="script-copy font-script text-[254px] leading-none text-peony lg:text-[537px]">Peony &amp; Plume</div>` siblings (identical, never translated; the brand name stays English in both languages).
- Animation: the `script-drift` loop from section 2 (112s per copy on desktop, 55s on mobile, linear). No hover.

7. The Text Column:
- Container: `flex h-full flex-col gap-4 px-6 py-24 text-center lg:gap-6 lg:py-[102px]`.
- Animation: scroll reveal. The eyebrow and each manifesto line use `initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.65, 0.05, 0.36, 1], delay: i * 0.1 }}` (i = 0 eyebrow, 1–3 lines). The tagline uses `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}` with `duration: 0.8, ease: [0.65, 0.05, 0.36, 1]`. No hover effects.
- Content:
  - Eyebrow `<p>`: "Atelier" (`text-[16px] uppercase leading-[1.3] lg:text-[17.75px]`)
  - Manifesto `<h2>` (`manifesto font-serif text-[24.3px] uppercase leading-none tracking-[-0.01em] lg:text-[44.87px]`) holding three `<span className="inline-block lg:block">` lines separated by a single space, so mobile wraps freely and desktop keeps exactly three lines:
    - "Peony & Plume is a small band of interior"
    - "designers who shape every room around the"
    - "people who live inside it"
  - Tagline `<p>`: "We love a bold color, a soft corner and a promise kept" (`mt-auto font-serif text-[18px] uppercase leading-[1.3] tracking-[-0.01em] lg:text-[21.5px]`)

8. Language (EN / 中文):
- Default language `en`; read and write the choice in `localStorage.lang` (wrap both in try/catch); on change set `<html lang>` to `en` or `zh-CN`.
- Store `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and `aria-label` goes through `t()`. "Peony & Plume" as the script wordmark is never translated.
- The Chinese dictionary must be exactly this:
```json
{
  "Atelier": "工作室",
  "Peony & Plume is a small band of interior": "Peony & Plume 是一支小型室内设计团队，",
  "designers who shape every room around the": "我们围绕住在其中的人，",
  "people who live inside it": "去塑造每一个房间",
  "We love a bold color, a soft corner and a promise kept": "我们偏爱大胆的颜色、柔软的转角，以及说到做到",
  "Language": "语言"
}
```

9. Responsive Notes:
- Below `lg` (1024px): the section stays `h-svh`; padding `py-24 px-6`; eyebrow 16px; manifesto 24.3px and wraps across about five centered lines; tagline 18px; the script wordmark is 254px tall and its layer starts at `top-[215px]`.
- At `lg` and up: manifesto keeps its three fixed lines at 44.87px; tagline 21.5px; wordmark 537px with its layer at `top-[101px]`.
- Respect `prefers-reduced-motion`: stop the drift and render the reveal elements in their final state.

10. Design Constraints (do not deviate):
- Use exactly these colors and no others: #331917 (background), #edccbe (all text, switch border), #fc72c4 (only the script wordmark).
- Do not add box-shadows, gradients, blurs or rounded corners anywhere; every edge is square.
- Use only font weight 400 for every face; hierarchy comes from size and the uppercase serif, not weight.
- The script wordmark always sits behind the text and overflows both edges; never shrink it to fit the viewport.
- Do not add buttons, links, icons, images or copy that are not listed above.
