Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a designer's portfolio: a giant two-line serif surname pinned under a black photo square, a staggered project index and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Syne:wght@400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Bodoni Moda", "Noto Serif SC", serif;
  --font-sans: "Syne", "Noto Serif SC", sans-serif;
  --color-paper: #eeede9;
  --color-ink: #000000;
}
html { background: #eeede9; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { font-optical-sizing: none; font-variation-settings: "opsz" 24; }
@media (pointer: fine) { html, body, a, button { cursor: none; } }
::selection { background: #000000; color: #eeede9; }
```
Every serif glyph on the page (all sizes, roman and italic) is Bodoni Moda 400 at the fixed optical size 24 set above. Syne 400 is used only for the language switch, the badge numerals and the three contact lines.

2. Custom CSS Effects (paste exactly, after the block above):

2a. Surname letter-spacing (kept out of Tailwind `tracking-*` so the Chinese reset in 2f does not touch the brand name) and intro word gaps (the gap is a margin, not a space, so Chinese chunks sit flush):
```css
.name-a { letter-spacing: -0.11em; }
.name-b { letter-spacing: -0.05em; }
.intro .word { margin-right: 0.26em; }
html[lang="zh-CN"] .intro .word { margin-right: 0; }
```

2b. Scroll reveal (one class for every revealing element; `.in` is added once when the element enters the viewport):
```css
.reveal { opacity: 0; transform: translateY(20px); transition: opacity 1s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 1s cubic-bezier(0.25, 0.46, 0.45, 0.94); }
.reveal.in { opacity: 1; transform: none; }
```

2c. Custom cursor (a 15px black dot that follows the pointer 1:1 and shrinks over links and buttons):
```css
.cursor { position: fixed; left: 0; top: 0; z-index: 9999; width: 15px; height: 15px; pointer-events: none; transform: translate3d(-100px, -100px, 0); }
.cursor-dot { width: 15px; height: 15px; border-radius: 50%; background: #000000; transition: transform 0.3s cubic-bezier(0.075, 0.82, 0.165, 1), background-color 1.2s cubic-bezier(0.075, 0.82, 0.165, 1); }
.cursor.is-link .cursor-dot { transform: scale(0.66); }
@media (pointer: coarse) { .cursor, .peek { display: none; } }
```

2d. Project rows and the hover preview ("peek"):
```css
.proj { transition: color 1.2s cubic-bezier(0.645, 0.045, 0.355, 1), opacity 0.1s cubic-bezier(0.645, 0.045, 0.355, 1); }
.proj:hover { opacity: 0; }
.peek { position: fixed; left: 0; top: 0; z-index: 5; width: 22vw; aspect-ratio: 4 / 5; pointer-events: none; opacity: 0; background: #000000; transition: opacity 0.3s cubic-bezier(0.645, 0.045, 0.355, 1); }
.peek.on { opacity: 1; }
.peek img { width: 100%; height: 100%; object-fit: cover; }
```

2e. Language switch:
```css
.lang button { opacity: 0.4; transition: opacity 0.3s cubic-bezier(0.645, 0.045, 0.355, 1); }
.lang button[aria-pressed="true"] { opacity: 1; }
```

2f. Chinese and reduced-motion overrides:
```css
html[lang="zh-CN"] { font-synthesis: none; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .intro, html[lang="zh-CN"] .projects-title { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal { opacity: 1; transform: none; }
}
```

3. Main App Structure (`App.tsx`):
- `<body>` / root wrapper classes: `min-h-screen bg-paper font-display text-ink`.
- Render in this order: the cursor (section 5a), the peek (5b), the language switch (5c), the badge (5d), then `<main class="relative">` holding: Hero (6), Intro (7), Awards (8), Contact (9), Projects (10), Footer (11).
- No background image, video, gradient or texture: the page is the flat `#eeede9`.
- Reveal: one `IntersectionObserver` with `rootMargin: "0px 0px -60px 0px"`; every `.reveal` element gets `.in` the first time it intersects and is then unobserved. In React, implement it as a `Reveal` wrapper (`motion.span` or plain span with a ref) that toggles the `in` class; the transition itself is the CSS in 2b, not motion props. `useReducedMotion()` from `motion/react` returning true adds `in` immediately.
- Pointer: one `pointermove` listener on `window` sets the cursor's `transform` to `translate3d(clientX − 7.5px, clientY − 7.5px, 0)`, sets the peek's `transform` to `translate3d(calc(clientX px − 50%), calc(clientY px − 50%), 0)` and toggles `.is-link` on the cursor when `event.target.closest("a, button")` exists. No easing, no lerp: both follow the pointer 1:1.
- No smooth-scroll library, no parallax, no pinned scenes other than the sticky surname in section 6.

4. Content Wrapper:
No max-width container. Sections are full-bleed; horizontal padding is set per section (`px-4` on mobile, `md:px-[2vw]` on desktop unless stated). Breakpoint for every desktop rule is `md` (768px). All type sizes are in `vw`, so the layout scales with the window.

5. Fixed layers:

5a. Cursor: `<div class="cursor" aria-hidden="true"><div class="cursor-dot"></div></div>` (CSS 2c).

5b. Peek: `<div class="peek" aria-hidden="true"><img alt="" src="…"></div>` (CSS 2d). Its `src` is the hovered row's image (section 10). On `pointerenter` of a project link: set the image and add `.on`; on `pointerleave`: remove `.on`. Initial `src`: `https://picsum.photos/id/679/640/800?grayscale` (must be exactly this URL).

5c. Language switch: `<div role="group" aria-label="Language" class="lang fixed right-4 top-4 z-30 flex items-center gap-1 bg-paper px-2 py-1 font-sans text-[11px] uppercase leading-none md:right-[104px] md:top-[40px] md:bg-transparent">` containing `<button type="button" data-lang="en" aria-pressed>EN</button>`, `<span aria-hidden="true">/</span>`, `<button type="button" data-lang="zh" aria-pressed>中文</button>` (CSS 2e). The paper background on mobile keeps it readable over the black photo square.

5d. Badge (desktop only): `<a href="#" aria-label="Studio mark 2026" class="fixed right-[17px] top-[12px] z-[2] hidden size-[70px] md:block">` with this exact SVG:
```html
<svg viewBox="0 0 70 70" width="70" height="70" fill="none" aria-hidden="true">
  <text x="4" y="39" font-family="Syne, sans-serif" font-size="9" fill="#000000">20</text>
  <text x="52" y="39" font-family="Syne, sans-serif" font-size="9" fill="#000000">26</text>
  <circle cx="35" cy="24" r="8" fill="#000000"/>
  <path d="M25 37h20M27 42h16M29 47h12" stroke="#000000" stroke-width="1.5"/>
  <rect x="29" y="52" width="12" height="10" rx="2" fill="#000000"/>
</svg>
```

6. The Hero (sticky surname under a black photo square):
- Container: `<div class="relative z-[1] md:h-[200vh]">` (a 200vh track on desktop; normal flow on mobile).
- Photo layer: `<div class="relative z-[2] p-4 md:absolute md:inset-x-0 md:top-0 md:flex md:h-screen md:items-center md:justify-center md:p-0">` holding `<div class="relative aspect-square w-full bg-ink md:w-[47.3vw]">` with `<img class="absolute inset-0 h-full w-full object-cover" src="https://picsum.photos/id/891/1362/1362?grayscale" alt="A pale antler and a dark scarf drifting across a black starfield">` (must be exactly this URL). On desktop the square (681px at 1440) is centered in the first screen and scrolls away normally (1:1), uncovering the surname.
- Surname: `<h1 class="relative -mt-2 text-[16px] leading-none md:sticky md:top-0 md:mt-0 md:flex md:h-screen md:flex-col md:justify-end md:pb-[3vw]">`; it sits under the photo (lower z-index) and stays pinned for the rest of the 200vh track. Children:
  - `<span class="sr-only">Saga Ivenholm</span>`
  - Line 1: `<span aria-hidden="true" class="name-a block pl-[2vw] text-[15.2vw] lowercase leading-none"><i>ĭv–</i>en</span>` (italic phonetic prefix "ĭv–", then roman "en")
  - Line 2: `<span aria-hidden="true" class="name-b flex justify-end pr-[2.3vw] text-[33.75vw] uppercase leading-[0.69]">` holding one `<span class="block">` per letter: h, o, l, m (renders "HOLM", pinned to the right edge).
- Animation: enter none; scroll reveal none; hover none. The only motion is the sticky pin.

7. The Intro (one uppercase sentence, word by word):
- Container: `<div class="px-4 pt-1 md:px-[2vw] md:pt-[14px]">`
- Content: `<p class="intro text-[6.9vw] uppercase leading-[1.23] md:text-[5vw] md:leading-[0.98]">` holding one `<span class="word reveal inline-block">` per word with no whitespace between the spans (the gap comes from `.word` in 2a), word i with `transition-delay: i × 0.04s`. Words in English and the Chinese chunk each span shows in Chinese (an empty chunk renders nothing):
```json
[["Making","以"],["work","耐心"],["with","和"],["patience","胆量"],["and","做"],["nerve","设计"],["–","——"],["shaped","由"],["by","研究"],["research","与"],["and","手艺"],["craft.","塑造。"],["Queens,","纽约"],["New","皇后区。"],["York.",""]]
```
- Animation: scroll reveal per word (CSS 2b, staggered 0.04s); hover none.

8. The Awards paragraph (desktop only):
- Container: `<div class="reveal hidden px-[2vw] pt-[27px] md:block">` (the whole block reveals once, CSS 2b).
- Content: one `<p class="text-[16px] uppercase leading-6">` that reads `Awards & features • ` followed by every entry of the list below joined with ` • `. Each entry `[body, award, project]` renders as `<i class="lowercase">{body}</i>`, then ` – {award}` when award is not empty, then ` – <span>{project}</span>` when project is not empty. Italic run-ins are lowercase; everything else is uppercase.
```json
[
  ["pressfold award winner 2025","","Low Tide Grocery"],
  ["gridlines","Independent of the year nominee 2022",""],
  ["linework annual","Digital craft","Coastal Field Guide"],
  ["type ledger","Site of the day","Halden Orchards"],
  ["sightline mag","Feature","Marlow Website"],
  ["open margin","Honorable mention","Gift Greetings"],
  ["fold & form","Shortlist","Editorial Work"],
  ["kerning club","Best typography","Savings Rounds"],
  ["pressfold honoree","Interactive","Dockside"],
  ["gridlines","Site of the day","North Shore"],
  ["foundry week","Developer site","Pay Cards"],
  ["sightline mag","Feature","Open House"],
  ["paper cut awards","Honorable mention","Slow Retail"],
  ["linework annual","Merit","Chair Library"],
  ["type ledger","Website of the year finalist","Low Tide Grocery"],
  ["open margin","Site of the day","Poster Run"],
  ["kerning club","Jury pick","Hold Steady"],
  ["gridlines","Honorable mention","Coastal Field Guide"],
  ["fold & form","Feature","Halden Orchards"],
  ["foundry week","Site of the day","Editorial Work"],
  ["paper cut awards","Developer site","Marlow Website"],
  ["sightline mag","Editor's pick","North Shore"],
  ["gridlines","Honorable mention","Dockside"],
  ["pressfold","Shortlist","Savings Rounds"],
  ["type ledger","Developer site","Gift Greetings"],
  ["kerning club","Feature","Open House"],
  ["open margin","Honorable mention","Pay Cards"],
  ["linework annual","Site of the day","Low Tide Grocery"],
  ["foundry week","Web picks","Slow Retail"],
  ["type ledger","Honorable mention","Hold Steady"],
  ["fold & form","Site of the day","Chair Library"],
  ["kerning club","Developer site","Poster Run"],
  ["sightline mag","Feature","Coastal Field Guide"],
  ["open margin","Best typography","Editorial Work"]
]
```
- Animation: scroll reveal (block); hover none.

9. The Contact strip:
- Container: `<div class="mt-8 px-4 md:mt-[110px] md:px-[6.5vw]">` holding `<div class="relative flex flex-col items-center md:block">`.
- Photo strip: `<div class="mt-[37px] aspect-[150/669] w-[19.2vw] bg-ink md:mx-auto md:mt-0 md:w-[10.4vw]">` with `<img class="h-full w-full object-cover" loading="lazy" src="https://picsum.photos/id/809/300/1338?grayscale" alt="A cliff face rising out of thick white mist">` (must be exactly this URL). On desktop it is centered on the page (150 × 669px at 1440).
- Lines: `<div class="mt-6 self-end text-right font-sans text-[3.4vw] uppercase leading-[1.4] tracking-[0.03em] md:absolute md:bottom-0 md:left-[calc(50%+5.2vw+13px)] md:mt-0 md:text-left md:text-[0.9vw]">` with three `<span class="reveal block"><a href="#">…</a></span>`: "Say hello!", "@sagaivenholm", "@lowtidegrocery". On desktop the lines sit 13px right of the strip, bottom-aligned with it; on mobile they are right-aligned under it.
- Animation: scroll reveal per line; hover none.

10. The Projects index:
- Container: `<div class="mt-9 px-4 md:mt-[130px] md:px-[2vw]">`
- Title: `<h2 class="projects-title text-[16vw] uppercase leading-[0.9] md:text-[11.25vw] md:leading-[0.8]">` with `<span class="reveal block">Selected</span>` and `<span class="reveal block text-right">Projects</span>`.
- List: `<ol class="mt-[23px] leading-none md:mt-[63px]">`. Row i (0-based) is `<li class="{align}">` where align cycles `text-left`, `text-center`, `text-right` (i mod 3), holding `<span class="reveal inline-block align-top"><a href="#" class="proj block text-[6.7vw] leading-[1.26] uppercase md:text-[5.7vw]"><i class="lowercase">{category}</i> {name}</a></span>`. Preview image of row i: `https://picsum.photos/id/{N}/640/800?grayscale` with N cycling 679, 983, 546, 828, 719 (i mod 5) (must be exactly these URLs). Rows `[category, name]`:
```json
[
  ["nyc","Low Tide Grocery"],
  ["vela","Coastal Field Guide"],
  ["collab","Halden Orchards"],
  ["vela","Marlow Website"],
  ["seasonal","Gift Greetings"],
  ["select","Editorial Work"],
  ["tally","Savings Rounds"],
  ["night owl","Dockside"],
  ["monoliths","North Shore"],
  ["tally app","Pay Cards"],
  ["first light","Open House"],
  ["vela","Slow Retail"],
  ["vela","Chair Library"],
  ["inkwell","Poster Run"],
  ["vela","Hold Steady"]
]
```
- Animation: scroll reveal per row; hover: the row's link fades to `opacity: 0` in 0.1s (CSS 2d) while the 22vw-wide 4:5 grayscale peek appears centered on the pointer (opacity 0.3s), and the cursor dot scales to 0.66. Links do not navigate (`preventDefault`).

11. The Footer:
- Container: `<footer class="relative z-[-1] overflow-hidden md:mt-[45px]">`
- Content: `<p class="whitespace-nowrap text-[28.1vw] leading-none md:text-[28.9vw] md:leading-[0.85]"><span class="reveal inline-block">20<i>26</i>©</span></p>` ("20" roman, "26" italic, "©" roman, nearly edge to edge).
- Animation: scroll reveal; hover none.

12. Language (EN / 中文):
- The switch is section 5c. Default `en`; the choice is stored in `localStorage.lang` (wrap reads and writes in try/catch); switching sets `<html lang>` to `en` or `zh-CN`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `aria-label` and the document title go through `t()`. The intro uses its own word / chunk pairs (section 7).
- Kept in English: the name Saga Ivenholm, project names, the client tags nyc / vela / tally / tally app / inkwell, the award bodies (pressfold, gridlines, linework annual, type ledger, sightline mag, open margin, fold & form, kerning club, foundry week, paper cut awards) and the two handles.
- Chinese dictionary (must be exactly this):
```json
{
  "Saga Ivenholm — Design & Art Direction": "Saga Ivenholm — 设计与艺术指导",
  "Language": "语言",
  "Studio mark 2026": "工作室标记 2026",
  "A pale antler and a dark scarf drifting across a black starfield": "黑色星空里飘过一支浅色鹿角和一条深色围巾",
  "A cliff face rising out of thick white mist": "浓白雾气中升起的一面崖壁",
  "Awards & features •": "奖项与报道 •",
  "pressfold award winner 2025": "pressfold 2025 获奖",
  "pressfold honoree": "pressfold 荣誉入选",
  "– Independent of the year nominee 2022 •": "– 2022 年度独立设计师提名 •",
  "– Digital craft –": "– 数字工艺 –",
  "– Site of the day –": "– 每日最佳网站 –",
  "– Feature –": "– 专题报道 –",
  "– Honorable mention –": "– 荣誉提名 –",
  "– Shortlist –": "– 入围 –",
  "– Best typography –": "– 最佳字体设计 –",
  "– Interactive –": "– 互动类 –",
  "– Developer site –": "– 开发者网站 –",
  "– Merit –": "– 优异奖 –",
  "– Website of the year finalist –": "– 年度网站决选 –",
  "– Jury pick –": "– 评审之选 –",
  "– Editor's pick –": "– 编辑之选 –",
  "– Web picks –": "– 网页精选 –",
  "Say hello!": "打个招呼！",
  "Selected": "精选",
  "Projects": "项目",
  "collab": "合作",
  "seasonal": "节日",
  "select": "精选",
  "night owl": "夜猫",
  "monoliths": "纪念碑",
  "first light": "破晓"
}
```

13. Responsive Notes:
- Below `md`: the photo square becomes a full-width block (`p-4`) above the surname, the surname is not sticky, the awards paragraph is hidden, the badge is hidden, the language switch moves to `right-4 top-4` with a paper background, and every size uses the mobile `vw` values given above (surname 15.2vw / 33.75vw, intro 6.9vw, title 16vw, rows 6.7vw, contact 3.4vw, footer 28.1vw).
- Touch devices (`pointer: coarse`) show neither the cursor dot nor the peek.
- `prefers-reduced-motion`: reveals render visible with no transition (CSS 2f).

14. Design Constraints (do not deviate):
- Use exactly two colors: `#eeede9` and `#000000` (the language switch's inactive button is `#000000` at 0.4 opacity). Photos are grayscale only.
- Use only Bodoni Moda 400 (roman and italic) and Syne 400 for Latin, Noto Serif SC 400 for Chinese. No bold, no other weights.
- No buttons with fills or borders, no cards, no rounded corners except the 50% cursor dot, no box-shadows, no gradients, no blur.
- No navigation bar and no menu: the page is surname, intro, awards, contact, project index, footer.
- Italic is reserved for the phonetic name prefix, the lowercase category words, the award bodies and the "26" in the footer.
- No icons (`lucide-react` stays installed but no icon is rendered).
- Do not add sections, icons, captions or copy that are not listed above.
