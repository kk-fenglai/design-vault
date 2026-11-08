Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a gray-to-white key-figures section: three cards that flip up on scroll with rolling-digit numbers, a partner wordmark row, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;600;700&family=Inter:ital,wght@0,400;1,800&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Familjen Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #434343;
  --color-ink2: #272727;
  --color-mist: #d8d8d8;
  --color-sand: #e6e4e2;
  --color-graphite: #2f3135;
}
html {
  background-color: #d2d2d2;
  color: #434343;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"]:not(.kf-mark) { letter-spacing: 0; }
html[lang="zh-CN"] .kf-title { line-height: 1.3; }
html[lang="zh-CN"] .kf-sub { max-width: none; }
```

2. Custom CSS Effects:
Add this exact CSS for the numbers, the rolling digits, the card flip, the badge fade and the mobile marquee:
```css
.kf-num { font-family: var(--font-display); font-weight: 400; font-size: 44px; line-height: 45px; letter-spacing: -0.06em; display: inline-flex; align-items: flex-start; white-space: nowrap; }
@media (min-width: 1024px) { .kf-num { font-size: 50.4px; } }
.kf-plus { font-size: 27px; line-height: 27px; letter-spacing: -0.06em; margin-left: 1px; }
.kf-digit { display: inline-block; height: 45px; overflow: hidden; }
.kf-col { display: flex; flex-direction: column; transition: transform 1.6s cubic-bezier(.22,1,.36,1); }
.kf-col > span { height: 45px; line-height: 45px; }
.kf-card { transform-origin: 50% 0%; backface-visibility: hidden; will-change: transform, opacity; transition: transform .6s cubic-bezier(.22,1,.36,1), opacity .6s cubic-bezier(.22,1,.36,1); }
.kf-badge { position: absolute; inset: 0; opacity: 0; transition: opacity .6s ease; }
.kf-badge.is-on { opacity: 1; }
@keyframes kf-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.kf-track { animation: kf-marquee 24s linear infinite; }
@media (min-width: 1024px) { .kf-track { animation: none; } }
.kf-scroller { scrollbar-width: none; }
.kf-scroller::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) {
  .kf-track { animation: none; }
  .kf-card, .kf-col, .kf-badge { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative isolate min-h-screen py-[10vh] font-sans text-ink`.
- Background layer (first child of `<main>`, `aria-hidden`, attribute `data-s2t-ignore`): `absolute inset-0 -z-10` with `background: linear-gradient(180deg, #d2d2d2 0%, #d2d2d2 50%, #ffffff 50%, #ffffff 100%)`. It continues the section's own gradient above and below it. No external images on this layer.

4. Content Wrapper:
Inside `<main>`, render exactly one `<section>` (the key-figures block). Its direct children are full-width (no `max-w-*` on them); horizontal sizing comes from the cards themselves.

5. The Key Figures section (`<section>`):
- Container: `relative bg-[linear-gradient(180deg,#d2d2d2_0%,#ffffff_100%)] pt-[90px] pb-[80px] text-center lg:pb-[144px]`
- Layout: one plain `<div>` wrapper (no classes) holding three stacked parts, in this order: Heading, Cards, Partners; after the wrapper, the language switch (absolutely positioned, placed last in the DOM).
- Heading part (`<div class="px-6">`):
  - Title `<h2>` with classes `kf-title font-display text-[30.5px] font-normal leading-[0.88] tracking-[-0.06em] text-ink lg:text-[85.5px] lg:leading-[81px]`, text "At a glance". Render it as one `sr-only` span holding the full text plus an `aria-hidden` span that holds one inline-block span per character (spaces kept as ` `).
  - Subtitle `<p>`: "A short look at our record and reach." (`kf-sub mx-auto mt-[22px] max-w-[175px] text-[15px] leading-[1.2] text-ink lg:text-[16.2px]`)
- Cards part: a `<div>` with `kf-scroller mt-[72px] flex snap-x snap-mandatory gap-[18px] overflow-x-auto px-[8.66vw] [perspective:1400px] lg:justify-center lg:gap-[22px] lg:overflow-visible lg:px-0`. Every card shares `kf-card relative flex h-[340px] w-[78vw] shrink-0 snap-center flex-col overflow-hidden rounded-[6px] p-6 text-left lg:h-[439px] lg:w-full lg:max-w-[356px] lg:rounded-[7.2px] lg:p-9`. Card label classes: `relative font-display text-[13px] uppercase leading-none tracking-[-0.02em] lg:text-[15.3px]`. Card note classes: `text-[15px] leading-[1.2] lg:text-[16.2px]`.
  - Card 1 (photo) — extra classes `bg-ink2 text-mist`:
    - Photo: `<img>` `absolute inset-0 h-full w-full object-cover`, src must be exactly `https://picsum.photos/id/1005/720/880`, alt "Person in a scarf looking out to sea".
    - Shade: `absolute inset-0` div with `background: linear-gradient(180deg, rgba(39,39,39,0.6) 0%, rgba(39,39,39,0) 32%, rgba(39,39,39,0) 50%, rgba(39,39,39,0.9) 100%)`.
    - Label "Press & honours" at the top.
    - Bottom (`relative mt-auto`): a badge box `relative mb-5 h-[40px] w-[40px] text-white` holding five stacked SVG marks (`kf-badge`, 40×40, `viewBox="0 0 40 40"`, `fill="currentColor"`), exactly these five in this order:
      1. `<circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="20" cy="20" r="4"/>`
      2. `<path d="M20 5 L36 34 H4 Z"/>`
      3. `<path d="M20 2 L24 16 L38 20 L24 24 L20 38 L16 24 L2 20 L16 16 Z"/>`
      4. `<rect x="6" y="6" width="10" height="28"/><rect x="24" y="6" width="10" height="28" rx="5"/>`
      5. `<path d="M4 28 A16 16 0 0 1 36 28 Z"/><rect x="4" y="31" width="32" height="4"/>`
      then a row `flex items-end justify-between gap-4` with the note "Recognised by design juries on four continents." (`max-w-[200px]`) and the number `60` + plus.
  - Card 2 (disc) — extra classes `items-center bg-sand text-ink text-center`:
    - Label "Launches shipped" at the top, centered.
    - Disc: `absolute left-1/2 top-1/2 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white lg:h-[180px] lg:w-[180px]` holding the number `1.2K` + plus.
    - Note at the bottom (`relative mt-auto max-w-[240px]`): "8 in 10 partners return for their next launch."
  - Card 3 (portrait) — extra classes `bg-graphite text-mist`:
    - Label "People in the studio", right-aligned (`text-right`).
    - Photo box `flex flex-1 items-center py-4 lg:py-[30px]` with an `<img>` `aspect-[296/219] w-full rounded-[3.6px] object-cover`, src must be exactly `https://picsum.photos/id/1027/600/450`, alt "Portrait in soft window light".
    - Bottom row `flex items-end justify-between gap-4`: the note (`max-w-[110px] text-mist/60`) as two `block` spans "Many crafts." and "One bar." and the number `24` + plus.
  - Number markup (all three): `<span class="kf-num">` containing one `kf-digit` per digit (each holds a `kf-col` with ten spans 0–9) and the literal characters `.` and `K` as plain spans, followed by `<span class="kf-plus">+</span>`. Give the `kf-num` an `aria-label` with the final value (e.g. "60+").
- Partners part (`mt-[108px]`):
  - Label: "Teams we partner with" (`font-display text-[13px] uppercase leading-none tracking-[-0.02em] text-ink2 lg:text-[15.3px]`).
  - Row: outer `mt-9 overflow-hidden lg:overflow-visible`; inner track `kf-track flex w-max items-center lg:mx-auto`. Each item `flex h-[34px] shrink-0 items-center border-l border-mist px-9 text-ink` (the very first item has `border-l-0`). Exactly these five wordmarks, all `text-ink`, no images:
    1. "quorra" — `kf-mark font-display text-[24px] font-bold lowercase tracking-[-0.04em]`
    2. "HALDEN" — `kf-mark font-display text-[17px] font-semibold tracking-[0.2em]`
    3. an SVG mark (`width="14" height="32" viewBox="0 0 14 32" fill="none" stroke="currentColor" stroke-width="1.5"`: `<path d="M7 1 V31"/><circle cx="7" cy="9" r="5"/>`) followed by two lines "TESSEL" / "ATELIER" (`kf-mark ml-2 text-left text-[12px] leading-[1.15] tracking-[0.18em]`)
    4. "nimbusrow" — `kf-mark text-[20px] font-extrabold italic tracking-[-0.03em]`
    5. an SVG ring (`width="20" height="20" viewBox="0 0 20 20"`: `<circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="4"/>`) followed by "OAKVALE" (`kf-mark ml-2 font-display text-[15px] font-semibold tracking-[0.08em]`)
    After the five, repeat the same five items once more inside a wrapper `flex lg:hidden` with `aria-hidden="true"` (first repeated item keeps its `border-l`), so the mobile marquee loops seamlessly.
- Language switch: `absolute right-4 top-4 flex gap-1.5 lg:right-9 lg:top-9`, `role="group"`, `aria-label="Language"`, attribute `data-s2t-ignore`. Two buttons `data-lang="en"` "EN" and `data-lang="zh"` "中文", classes `h-[30px] rounded-full border border-ink2 px-[14.4px] font-sans text-[14.4px] leading-none transition-colors duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]`; active (`aria-pressed="true"`): `bg-ink2 text-mist hover:bg-ink2/80`; inactive: `bg-transparent text-ink2 hover:bg-ink2/80 hover:text-mist`.

6. Animation:
- Entrance on load: none.
- Title letters (scroll reveal): when the `<h2>` is 20% in view (once), every character span goes `opacity 0 → 1`, duration 0.5s, ease `cubic-bezier(.22,1,.36,1)`, stagger 0.04s per character. After a language change the letters are rebuilt from the new text and shown at once if the reveal already ran.
- Cards (scroll-scrubbed flip): on every scroll/resize, read the cards' top edge `top` (viewport px; all three share it). For card i (0,1,2) use start = `[0.87, 0.78, 0.65][i] × innerHeight` and end = `max([0.40, 0.22, 0.02][i] × innerHeight, topAtMaxScroll)`, where `topAtMaxScroll = top + scrollY − (scrollHeight − innerHeight)`. Progress `p = clamp((start − top) / (start − end), 0, 1)` (if start ≤ end, p = top ≤ end ? 1 : 0). Apply `transform: rotateX(${-92 * (1 − p)}deg)` and `opacity: p`. The `.kf-card` transition (0.6s) smooths the scrub.
- Rolling numbers: when a card's p first reaches 0.6, set each digit column's `transform: translateY(-${digit * 45}px)`, with `transition-delay` of 0.08s × digit position. Before that every column sits at 0.
- Badge cycle (card 1): the first mark has `is-on`; every 2.4s move `is-on` to the next mark (wrapping), opacity fade 0.6s.
- Mobile marquee: below `lg` the partner track runs `kf-marquee 24s linear infinite` (translateX 0 → −50%).
- Hover: only the language buttons (background → `#272727` at 80%, 0.3s). Cards, wordmarks and photos have no hover effect.
- `prefers-reduced-motion: reduce`: cards stay flat and visible (p = 1), digits show final values with no transition, letters show at once, no marquee, no badge cycling.

7. Language (EN / 中文):
- The switch sits in the section's top-right corner (see 5). Default `en`; read and write `localStorage.lang` inside try/catch; on change set `<html lang>` to `en` or `zh-CN`.
- Keep `const ZH: Record<string, string>` with the dictionary below; a `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt and aria-label goes through `t()`. Numbers, wordmarks and the brand name stay in English.
- The dictionary must be exactly this:
```json
{
  "At a glance": "一眼看懂",
  "A short look at our record and reach.": "我们的履历与影响力，一页看完。",
  "Press & honours": "媒体与奖项",
  "Recognised by design juries on four continents.": "获四大洲设计评审认可。",
  "Launches shipped": "已上线项目",
  "8 in 10 partners return for their next launch.": "八成合作方都会回头再合作。",
  "People in the studio": "工作室成员",
  "Many crafts.": "手艺各异，",
  "One bar.": "标准如一。",
  "Teams we partner with": "合作伙伴",
  "Person in a scarf looking out to sea": "围着围巾望向海面的人",
  "Portrait in soft window light": "窗光下的人像特写",
  "Language": "语言",
  "Morrowfield · Flip-up Key Figure Cards": "Morrowfield · 翻起式数据卡片"
}
```

8. Responsive Notes:
- Below `lg`: the cards become a horizontal snap scroller (`w-[78vw]`, `h-[340px]`, 18px gap, side padding 8.66vw), the title is 30.5px, numbers 44px, labels 13px, the partner row becomes the marquee.
- At `lg` and up: three cards in one centered row, each `max-w-[356px]`, 22px gap (total 1112px), partner row static and centered.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: #d2d2d2, #ffffff, #434343, #272727, #d8d8d8, #e6e4e2, #2f3135, plus the photo shade rgba(39,39,39,…) above. No accent color.
- Do not add box-shadows or card borders anywhere; cards differ only by background color.
- Titles and numbers use weight 400 only; do not bold or color the numbers.
- The partner row is gray text wordmarks with 1px `#d8d8d8` dividers; do not add logos images, icons or colors to it.
- Do not add buttons, links, icons, badges or copy that are not listed above; do not add a navigation bar.
