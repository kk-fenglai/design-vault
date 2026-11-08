Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a light-grey hairline portfolio grid: a pixel-type title card, a venture counter, a pipe-and-node drawing, a sliding row of stat cards, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500&family=Roboto+Mono:wght@400;600&family=ZCOOL+QingKe+HuangYou&family=Noto+Sans+SC:wght@400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Roboto Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Pixelify Sans", "ZCOOL QingKe HuangYou", sans-serif;
  --color-paper: #e4e4e4;
  --color-surface: #f6f6f6;
  --color-line: #9e9e9e;
  --color-rule: #bebebe;
  --color-ink: #0e0e0e;
  --color-coal: #1b1b1b;
  --color-muted: #636363;
  --color-signal: #ff7120;
}
html { background: #e4e4e4; color: #0e0e0e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .t-display { line-height: 1.3; letter-spacing: 0; }
@media (min-width: 768px) { html[lang="zh-CN"] .bench-title { font-size: 96px; line-height: 1.15; } }
```
The `html` background (#e4e4e4) is also the page around the section.

2. Custom CSS Effects:
2a. The "slide arrow" CSS (the arrow cell of each project card swaps its arrow on hover: the visible arrow leaves to the right while a second one enters from the left):
```css
.slide-arrow { position: relative; width: 21px; height: 21px; overflow: hidden; }
.slide-arrow svg { position: absolute; inset: 0; transition: transform 0.3s ease; }
.slide-arrow svg + svg { transform: translateX(-120%); }
.group:hover .slide-arrow svg:first-child { transform: translateX(120%); }
.group:hover .slide-arrow svg + svg { transform: translateX(0); }
```
2b. The "track clip" and "reveal" CSS (`.track-clip` lets the card track run to the right edge of the viewport at any width: 60px past the wrapper at 1440px, further on wider screens; `.reveal` is the fade-in for the seven parts listed in section 5, opacity only, no movement):
```css
@media (min-width: 768px) { .track-clip { margin-right: min(-60px, calc((1320px - 100vw) / 2)); } }
.reveal { opacity: 0; transition: opacity 0.6s ease; }
.reveal.in { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transition: none; } .slide-arrow svg { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-paper py-[10vh] font-sans text-ink`. The `py-[10vh]` space above and below shows the #e4e4e4 page around the section.
- No external images or videos anywhere; the drawing, the venture marks and the arrows are inline SVG.

4. Content Wrapper:
Inside `<main>` place one `<section>` (the portfolio grid in section 5 below) at full width with classes `relative overflow-hidden px-[15px] md:px-[60px]`. Inside it, one wrapper `relative mx-auto max-w-[1320px]` holds, in this DOM order: the language switch, the head area, the slider area, the pipe drawing, and the column rules. Keep the slider position in React state: `const [index, setIndex] = useState(0)`.

5. The Portfolio Grid (`<section>`):
- Language switch (top-right corner of the section): a `div` with `role="group"`, `aria-label="Language"` and classes `absolute right-0 top-4 z-30 flex`, holding two buttons `EN` (`data-lang="en"`) and `中文` (`data-lang="zh"`), each `-ml-px h-[30px] border border-line px-[10px] text-[12px] leading-none transition-colors duration-300`; the active one is `bg-coal text-surface`, the other `bg-surface text-ink hover:bg-paper`.
- Head area (`relative z-10 border-t border-line pt-[64px] md:h-[472px] md:pt-[120px]`):
  - Title card (`reveal relative w-full border border-line bg-surface px-[20px] py-[28px] md:w-[528px] md:pb-[38px] md:pl-[42px] md:pr-[72px] md:pt-[38px]`):
    - Eyebrow row (`flex items-center gap-2`): an `8px` black square (`size-2 bg-black`) and an `<h3>` "Our Hardware Bets" (`text-[14px] leading-[1.4] md:text-[22px]`).
    - Title `<h2>` (`bench-title t-display mt-[6px] font-display text-[40px] uppercase leading-[0.91] tracking-[-0.06em] md:text-[120px]`) holding two spans "Work" and "Bench", each `inline md:block`, with a space between them, so it reads on two lines from `md` up and on one line below.
  - Counter row (`mt-[24px] flex items-start justify-end md:absolute md:right-0 md:top-[120px] md:mt-0`), holding two parts side by side:
    - Counter card (`reveal flex h-[44px] items-center border border-line bg-surface px-[20px] md:block md:h-[114px] md:w-[157px] md:py-[16px]`): "All Ventures" (`whitespace-nowrap text-[14px] leading-[1.4] md:text-[16px]`) and below it, from `md` up only, the number "14" (`t-display hidden font-display text-[52px] leading-none tracking-[-0.06em] md:mt-[6px] md:block`).
    - Arrow button (`reveal flex size-[44px] items-center justify-center bg-coal text-surface`, an `<a href="#">` with `aria-label="All ventures"`), holding the pixel arrow SVG below at 21px (`size-[21px]`).
- Slider area (`relative z-10 mt-[260px] md:mt-[72px]`):
  - Controls (`reveal inline-flex md:absolute md:left-[-41px] md:top-[129px]`): two buttons, each `-ml-px flex h-[44px] w-[52px] items-center justify-center border border-line bg-surface md:h-[88px] md:w-[42px]`, labelled `aria-label="Previous"` and `aria-label="Next"`. Each holds the pixel arrow at 20px; the previous one is flipped with `-scale-x-100`. No hover change on these two buttons. Previous does `setIndex(i => Math.max(0, i - 1))`, next does `setIndex(i => Math.min(13, i + 1))`.
  - Track clip (`mt-[16px] track-clip overflow-hidden md:mt-0 md:pl-[66px]`) containing the track `flex gap-[26px] transition-transform duration-500 ease-out` with `style={{ transform: \`translateX(-${index * (cardWidth + 26)}px)\` }}`, where `cardWidth` is 383 from `md` up and 235 below (read it with `matchMedia("(min-width: 768px)")`).
  - Project cards: 14 cards (data below), each an `<a href="#">` with classes `group relative flex h-[300px] w-[235px] shrink-0 flex-col border border-line bg-surface md:h-[345px] md:w-[383px]`. The first three cards also carry `reveal`.
    - Tag (`absolute -left-px -top-px border border-line px-[10px] py-[6px] text-[12px] leading-[1.35] tracking-[-0.02em]`): the card's tag text.
    - Mark area (`flex flex-1 items-center justify-center gap-[10px] text-muted`): the card's mark SVG at 28px (`size-7`, `fill="currentColor"`) followed by the venture name (`text-[18px] font-semibold tracking-[-0.04em] md:text-[22px]`).
    - Bottom (`grid h-[120px] grid-cols-[1fr_64px] border-t border-line md:h-[151px] md:grid-cols-[1fr_88px]`):
      - Stats (`grid grid-cols-1 gap-px bg-line md:grid-cols-2`): four cells, each `flex items-baseline justify-between bg-surface px-[12px] py-[8px] md:block md:p-[16px]`; on mobile the fourth cell is `hidden md:block`. Each cell has the value (`text-[15px] leading-none md:text-[20px]`) and the label (`text-[11px] leading-[1.2] text-muted md:mt-[8px] md:text-[12px]`).
      - Arrow cell (`flex items-center justify-center border-l border-line`): a `.slide-arrow` span holding the pixel arrow SVG twice.
- Pipe drawing (`pointer-events-none absolute right-0 top-[320px] z-0 h-[250px] w-full md:right-[-20px] md:top-[43px] md:h-[628px] md:w-[740px]`, `aria-hidden="true"`): this exact SVG, `viewBox="0 0 740 628"`, `preserveAspectRatio="xMidYMid meet"`, `className="h-full w-full"`:
```html
<svg viewBox="0 0 740 628" fill="none">
  <g stroke-linecap="round" stroke-linejoin="round">
    <path d="M190 0V600M190 150H700M420 40V420M190 420H600V628M40 300H190M600 260H740" stroke="#bebebe" stroke-width="26"/>
    <path d="M190 0V600M190 150H700M420 40V420M190 420H600V628M40 300H190M600 260H740" stroke="#f6f6f6" stroke-width="22"/>
    <path d="M190 0V600M190 150H700M420 40V420M190 420H600V628M40 300H190M600 260H740" stroke="#e4e4e4" stroke-width="6"/>
  </g>
  <g fill="#f6f6f6" stroke="#bebebe" stroke-width="2">
    <circle cx="190" cy="150" r="30"/><circle cx="420" cy="150" r="30"/><circle cx="190" cy="420" r="30"/>
    <circle cx="420" cy="420" r="30"/><circle cx="600" cy="420" r="30"/><circle cx="700" cy="150" r="30"/>
    <circle cx="40" cy="300" r="30"/><circle cx="600" cy="260" r="30"/>
    <rect x="282" y="127" width="46" height="46" rx="8"/><rect x="167" y="262" width="46" height="46" rx="8"/>
    <rect x="482" y="397" width="46" height="46" rx="8"/><rect x="577" y="520" width="46" height="46" rx="8"/>
  </g>
  <g fill="#ff7120"><circle cx="40" cy="300" r="9"/><circle cx="700" cy="150" r="9"/><circle cx="600" cy="420" r="9"/></g>
  <rect x="245" y="215" width="130" height="130" rx="26" fill="#ff7120"/>
  <rect x="267" y="237" width="86" height="86" rx="14" fill="#1b1b1b"/>
  <path d="M288.5 237V323M310 237V323M331.5 237V323M267 258.5H353M267 280H353M267 301.5H353" stroke="#636363" stroke-width="1"/>
  <rect x="545" y="300" width="110" height="110" rx="22" fill="#ff7120"/>
  <rect x="563" y="318" width="74" height="74" rx="12" fill="#1b1b1b"/>
  <path d="M581.5 318V392M600 318V392M618.5 318V392M563 336.5H637M563 355H637M563 373.5H637" stroke="#636363" stroke-width="1"/>
</svg>
```
- Column rules (`pointer-events-none absolute inset-y-0 left-0 right-0 z-0 hidden md:block`, `aria-hidden="true"`): five 1px vertical lines `absolute inset-y-0 w-px bg-rule` at `left: 0`, `25%`, `50%`, `75%` and `100%`.
- Pixel arrow SVG (used by the arrow button, the slider controls and every card; `viewBox="0 0 21 21"`, `fill="currentColor"`, `aria-hidden="true"`):
```html
<svg viewBox="0 0 21 21" fill="currentColor"><path d="M0 9h15v3H0zM9 3h3v3H9zM12 6h3v3h-3zM15 9h3v3h-3zM12 12h3v3h-3zM9 15h3v3H9z"/></svg>
```
- Venture marks (`viewBox="0 0 28 28"`, `fill="currentColor"`), used in this order A, B, C, D, A, B, C, D… across the 14 cards:
  - A: `<path fill-rule="evenodd" d="M2 2h24v24H2zM7 7v14h14V7z"/><rect x="11" y="11" width="6" height="6"/>`
  - B: `<path d="M14 2 27 26H1z"/>`
  - C: `<rect x="2" y="3" width="24" height="5"/><rect x="2" y="11.5" width="17" height="5"/><rect x="2" y="20" width="24" height="5"/>`
  - D: `<path fill-rule="evenodd" d="M14 1l12 7v12l-12 7-12-7V8zM14 8l-6 3.5v5L14 20l6-3.5v-5z"/>`
- Card data (name, tag, then values for "Capital Raised", "Units Shipped", "Pilot Sites", "Field Uptime"):
  1. Servora, Incubated: $4.1M, 12,400, 38, 99.2%
  2. Gripwell, Backed: Soon, Soon, Soon, Soon
  3. Torsio, Incubated: $2.6M, 3,100, 22, 98.7%
  4. Palletpilot, Incubated: $6.8M, 41,000, 64, 99.6%
  5. Lumarm, Backed: $1.9M, 860, 9, 97.4%
  6. Rovenna, Incubated: $3.3M, 5,250, 17, 98.9%
  7. Hexaply, Incubated: $5.2M, 18,900, 45, 99.1%
  8. Axlebird, Backed: $0.9M, Soon, 6, Soon
  9. Motrine, Incubated: $7.4M, 27,300, 81, 99.4%
  10. Weldwise, Incubated: $2.2M, 2,480, 14, 98.1%
  11. Sprocka, Backed: Soon, 640, 4, 96.8%
  12. Pivotra, Incubated: $4.7M, 9,900, 31, 99.0%
  13. Gantrybee, Incubated: $3.9M, 7,150, 26, 98.5%
  14. Ohmstead, Backed: $1.4M, 1,320, 11, 97.9%
- Layout: desktop head area is a 472px-tall band: title card at the left edge (528 × 351px), counter card + 44px arrow button at the top right; the slider row starts 72px below the band, with the controls hanging 41px outside the left edge and the card track starting 66px in and running past the right edge of the viewport. Mobile (`< md`): title card full width with one-line title, counter + arrow right-aligned under it, the drawing behind the next 250px, then the controls and the track of 235px cards.
- Animation:
  - Enter: none.
  - Scroll reveal: the seven `reveal` parts (title card, counter card, arrow button, controls, first three cards) fade from `opacity: 0` to `1` with no movement once the section top reaches 92% of the viewport height. Use `const inView = useInView(sectionRef, { once: true, margin: "0px 0px -8% 0px" })` from `motion/react` on the `<section>`; each `reveal` part gets the extra class `in` when `inView` is true, with `style={{ transitionDelay: \`${i * 0.08}s\` }}` where i = 0…6 in DOM order (the 0.6s ease opacity transition comes from the 2b CSS).
  - Slider: the track moves with `transition-transform duration-500 ease-out`.
  - Hover: project card arrow swap from 2a (0.3s ease); the language buttons change background. No other hover changes: cards, tags, stat cells and the slider controls stay as they are.

6. Language (EN / 中文):
- Default language is English. The choice is stored in `localStorage.lang` (`"en"` or `"zh"`; wrap every read and write in try/catch) and mirrored to `<html lang>` as `en` or `zh-CN`.
- Keep the state in a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`, and every visible string, `aria-label` included, goes through `t()`. Venture names, numbers and the "EN" / "中文" labels stay as they are.
- The Chinese dictionary must be exactly this:
```json
{
  "Language": "语言",
  "Our Hardware Bets": "我们押注的硬件",
  "Work": "孵化",
  "Bench": "名录",
  "All Ventures": "全部项目",
  "All ventures": "全部项目",
  "Previous": "上一个",
  "Next": "下一个",
  "Incubated": "孵化",
  "Backed": "投资",
  "Capital Raised": "融资额",
  "Units Shipped": "出货量",
  "Pilot Sites": "试点场地",
  "Field Uptime": "现场在线率",
  "Soon": "待公布"
}
```

7. Responsive Notes:
- Below `md` (768px): section side padding 15px; title 40px on one line; the counter card shows only "All Ventures"; the column rules are hidden; cards are 235 × 300px with three stat rows (value left, label right) and a 64px arrow cell.
- At 1440px the section is 1440px wide with 60px side padding, the inner wrapper is 1320px, and the section is about 926px tall.
- Respect `prefers-reduced-motion`: no reveal fade and no arrow slide.

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #e4e4e4, #f6f6f6, #9e9e9e, #bebebe, #0e0e0e, #1b1b1b, #636363, #000000 (eyebrow square), #ff7120 (only in the drawing).
- Every box is square-cornered: no border-radius on cards, buttons, tags or cells (only the SVG drawing has rounded nodes).
- Do not add box-shadows, gradients, blurs or glows; depth comes only from 1px #9e9e9e borders and the 1px gaps between stat cells.
- All text is Roboto Mono at weight 400 (venture names 600); only the title and the "14" use Pixelify Sans.
- Orange (#ff7120) appears only inside the pipe drawing, never on text, borders or buttons.
- Do not add sections, badges, icons or copy that are not listed above.
