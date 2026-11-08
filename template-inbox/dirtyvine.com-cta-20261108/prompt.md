Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a centered sand-panel CTA: mono eyebrow, serif headline, three green cut-paper silhouettes, a short paragraph, a filled ellipse button, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400&family=DM+Mono:wght@500&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-cloud: #f9f5ee;
  --color-earth: #3a6443;
  --color-sand: #f4ebde;
  --color-vine: #29a45a;
  --color-leaf: #2e9a4e;
}
html {
  background-color: #f9f5ee;
  color: #3a6443;
  font-family: var(--font-display);
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
.font-display { font-variation-settings: "WONK" 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .bc-title { line-height: 1.3; word-break: keep-all; }
html[lang="zh-CN"] p { text-wrap: pretty; }
```

2. The "Silhouette fade" CSS:
Add this exact CSS for the illustration fade-in and the language switch:
```css
.bc-art { opacity: 0; transition: opacity 0.3s ease-in-out; }
.bc-art.is-in { opacity: 1; }
.bc-lang[aria-pressed="true"] { background: #3a6443; color: #f9f5ee; }
@media (prefers-reduced-motion: reduce) { .bc-art { opacity: 1; transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative isolate min-h-screen py-[10vh] font-display text-earth`.
- Background layer: a first child `<div aria-hidden="true" data-s2t-ignore className="absolute inset-0 -z-10 bg-cloud" />` (solid `#f9f5ee`, no image, no gradient).

4. The CTA section (`<section>`):
- Container: `relative mx-[0.87rem] md:mx-6 min-[1920px]:mx-auto min-[1920px]:max-w-[1872px]` (1392px wide at 1440, 362px at 390; from 1920px it stops growing at 1872px and centers).
- Panel: `rounded-[8px] bg-sand px-4 py-8 text-center lg:rounded-[20px] lg:px-0 lg:py-[100px]` (sand `#f4ebde`, no border, no shadow; 812px tall at 1440).
- Content, all centered, in this order:
  - A `mx-auto max-w-[640px]` wrapper holding:
    - Eyebrow (an `<h2>`): "Monthly box" with classes `font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em]`.
    - Headline (a `<p>`, two lines at 1440, three at 390): "Chosen by hand, sent every month" with classes `bc-title mt-8 font-display text-[44px] font-normal leading-[0.89] tracking-[-0.02em] lg:mt-4 lg:text-[64px]`.
  - Illustration: `<figure className="bc-art mx-auto mt-8 w-[224px] lg:mt-10 lg:w-[384px]">` containing this exact inline SVG with `className="block h-auto w-full"` (a sprouting plant, a wine bottle and a bird in flight, filled `#2e9a4e`):
```html
<svg viewBox="0 0 384 179" fill="#2e9a4e" role="img" aria-label="A sprouting plant, a wine bottle and a bird in flight">
  <path d="M52 176 C49 150 50 118 48 66" fill="none" stroke="#2e9a4e" stroke-width="5" stroke-linecap="round"/>
  <path d="M48 70 C30 62 16 46 18 30 C20 18 32 14 40 22 C38 10 44 2 52 2 C60 2 66 10 63 22 C72 14 84 18 84 30 C84 46 68 62 48 70 Z"/>
  <path d="M50 118 C62 100 86 94 108 104 C96 122 72 130 50 118 Z"/>
  <path d="M49 150 C40 136 18 132 2 140 C12 156 34 162 49 150 Z"/>
  <path d="M164 4 C164 2 166 1 168 1 H178 C180 1 182 2 182 4 V46 C182 60 198 70 198 104 V172 C198 175 196 177 193 177 H153 C150 177 148 175 148 172 V104 C148 70 164 60 164 46 Z"/>
  <path d="M238 12 C266 2 300 6 318 30 C324 38 328 44 330 50 L382 40 C376 54 364 62 348 66 C356 98 352 136 336 168 C330 178 316 178 318 164 C322 132 316 110 302 98 L268 128 C262 112 254 96 246 80 L298 70 C286 46 264 28 238 12 Z"/>
</svg>
```
  - A `mx-auto mt-8 max-w-[480px] lg:mt-10` wrapper holding:
    - Paragraph (four lines at 1440): "Each month Bramblecup gathers three living wines from growers we know by name. Every box arrives with tasting notes, a seasonal recipe and the story behind each bottle." with classes `text-[16px] leading-[1.14] tracking-[-0.02em] lg:text-[24px]`.
    - Button (an `<a href="#">`): "Start your box" with classes `bc-btn mt-8 inline-flex h-[70px] min-w-[160px] items-center justify-center rounded-[100%] border border-vine bg-vine px-4 font-mono text-[0.87rem] font-medium uppercase leading-none tracking-[0.02em] text-cloud transition-colors duration-300 ease-in-out hover:border-earth hover:bg-transparent hover:text-earth lg:mt-5 lg:h-20 lg:min-w-[192px] lg:px-5` (a filled `#29a45a` ellipse, 192×80 at desktop, 160×70 on mobile).
- Animation:
  - No entrance animation, no scroll reveal and no parallax on any text.
  - Illustration: starts at `opacity: 0` and fades to 1 over 0.3s `ease-in-out` the first time it enters the viewport (add `is-in`). With motion: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`.
  - Hover: only the button changes (fill `vine` → transparent, border `vine` → `earth`, text `cloud` → `earth`, 0.3s ease-in-out) and the language buttons.
- Mobile (below `lg`): panel radius 8px, padding 32px 16px; eyebrow → headline gap 32px; headline 44px; illustration 224px wide; paragraph 16px; button 160×70.

5. Language (EN / 中文):
- Switch: placed after the panel inside the section, a `role="group"` with `aria-label="Language"` and attribute `data-s2t-ignore`, classes `absolute right-3 top-3 z-10 flex items-center gap-0.5 rounded-[20px] border border-earth bg-cloud p-0.5 lg:right-6 lg:top-6`, holding two `<button type="button">` with `data-lang="en"` ("EN") and `data-lang="zh"` ("中文"), each `bc-lang rounded-[20px] px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.06em] text-earth transition-colors duration-200`; the active one has `aria-pressed="true"` (filled `earth` with `cloud` text).
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string (and the SVG `aria-label`) goes through `t()`. The brand name Bramblecup stays in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Monthly box": "每月酒盒",
  "Chosen by hand, sent every month": "亲手挑选，每月寄到",
  "Each month Bramblecup gathers three living wines from growers we know by name. Every box arrives with tasting notes, a seasonal recipe and the story behind each bottle.": "每个月，Bramblecup 从熟识的酒农那里挑出三瓶自然酒。每一盒都附有品鉴笔记、一道应季食谱，以及每瓶酒背后的故事。",
  "Start your box": "开始订阅",
  "A sprouting plant, a wine bottle and a bird in flight": "发芽的植物、酒瓶和飞鸟",
  "Language": "语言",
  "Bramblecup — Monthly box CTA": "Bramblecup — 每月酒盒 CTA"
}
```

6. Design Constraints:
- Use exactly these colors and no others: `#f9f5ee` (page, button text), `#f4ebde` (panel), `#3a6443` (all text), `#29a45a` (button fill), `#2e9a4e` (silhouettes only).
- Do not add box-shadows, borders, gradients, blurs or textures to the panel; it is a flat sand rectangle with 20px corners.
- The silhouettes are flat single-color shapes with no outlines, no shading and no lucide icons.
- The button is a full ellipse (`border-radius: 100%`), not a rounded rectangle; it is the only filled element.
- Keep every serif at weight 400 and the mono labels at weight 500, uppercase; do not bold the headline.
- Do not animate any text on enter or scroll; the only motion is the silhouette fade and hover colors.
