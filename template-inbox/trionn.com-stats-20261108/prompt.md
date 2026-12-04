Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a gray-to-white key-figures section: a serif display title with an inline photo pill, three cards with photo elements that flip up on scroll with rolling-digit numbers, a partner wordmark row, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,wght@0,400;0,600;1,800&family=Noto+Sans+SC:wght@400&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Instrument Serif", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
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
.kf-num { font-family: var(--font-display); font-weight: 400; font-size: 46px; line-height: 45px; letter-spacing: -0.02em; display: inline-flex; align-items: flex-start; white-space: nowrap; }
@media (min-width: 1024px) { .kf-num { font-size: 52px; } }
h2.kf-title { font-size: 40px; line-height: 0.95; letter-spacing: -0.035em; }
@media (min-width: 1024px) { h2.kf-title { font-size: 104px; line-height: 92px; } }
.kf-it { font-style: italic; }
.kf-pill { display: inline-block; width: 1.15em; height: 0.6em; margin: 0 0.14em 0 0.04em; border-radius: 999px; overflow: hidden; vertical-align: 0.02em; background: #bdbdbd; opacity: 0; transition: opacity .6s ease .3s; }
.kf-pill img { display: block; width: 100%; height: 100%; object-fit: cover; }
.kf-title.in .kf-pill { opacity: 1; }
.kf-ring { position: absolute; left: 50%; top: 50%; width: 184px; height: 184px; transform: translate(-50%, -50%); border-radius: 50%; object-fit: cover; }
.kf-card .kf-disc { width: 124px; height: 124px; }
@media (min-width: 1024px) { .kf-ring { width: 216px; height: 216px; } .kf-card .kf-disc { width: 150px; height: 150px; } }
.kf-avatars { position: absolute; left: 24px; top: 17px; display: flex; }
.kf-avatars img { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #2f3135; object-fit: cover; }
.kf-avatars img + img { margin-left: -8px; }
@media (min-width: 1024px) { .kf-avatars { left: 36px; top: 29px; } }
.kf-mark.kf-serif { font-size: 29px; font-weight: 400; }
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
- Cards part: a `<div>` with `kf-scroller mt-[72px] flex snap-x snap-mandatory gap-[18px] overflow-x-auto px-[8.66vw] [perspective:1400px] lg:justify-center lg:gap-[22px] lg:overflow-visible lg:px-0`. Every card shares `kf-card relative flex h-[340px] w-[78vw] shrink-0 snap-center flex-col overflow-hidden rounded-[6px] p-6 text-left lg:h-[439px] lg:w-full lg:max-w-[356px] lg:rounded-[7.2px] lg:p-9`. Card label classes: `relative font-sans text-[13px] uppercase leading-none tracking-[-0.02em] lg:text-[15.3px]`. Card note classes: `text-[15px] leading-[1.2] lg:text-[16.2px]`.
  - Card 1 (photo) — extra classes `bg-ink2 text-mist`:
    - Photo: `<img>` `absolute inset-0 h-full w-full object-cover`, src must be exactly `https://images.unsplash.com/photo-1650055679692-204bc4a243d7?w=720&h=880&fit=crop&q=75&auto=format`, alt "Person in a hooded coat looking out to sea".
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
    - Disc: `absolute left-1/2 top-1/2 flex h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white lg:h-[180px] lg:w-[180px]` holding the number `1.2K` + plus. The disc also has the class `kf-disc` (124px, 150px on desktop). Directly before it, a ring photo `<img class="kf-ring" src="https://images.unsplash.com/photo-1565371557106-c2abcc6fb36a?w=440&h=440&fit=crop&q=75&auto=format" alt="" loading="lazy" />` (must be exactly this URL; curved grey concrete architecture): a 184px / 216px circle centred behind the disc, so the photo shows as a ring around the white disc.
    - Note at the bottom (`relative mt-auto max-w-[240px]`): "8 in 10 partners return for their next launch."
  - Card 3 (portrait) — extra classes `bg-graphite text-mist`:
    - Label "People in the studio", right-aligned (`text-right`).
    - Avatar stack `<div class="kf-avatars" aria-hidden="true">` in the top-left corner on the label row, three 28px round black-and-white portraits overlapping by 8px, `alt=""`, must be exactly these URLs in this order: `https://images.unsplash.com/photo-1612928414075-bc722ade44f1?w=96&h=96&fit=crop&q=75&auto=format`, `https://images.unsplash.com/photo-1653914900849-beb53df7f5ea?w=96&h=96&fit=crop&q=75&auto=format`, `https://images.unsplash.com/photo-1598897516650-e4dc73d8e417?w=96&h=96&fit=crop&q=75&auto=format`.
    - Photo box `flex flex-1 items-center py-4 lg:py-[30px]` with an `<img>` `aspect-[296/219] w-full rounded-[3.6px] object-cover`, src must be exactly `https://images.unsplash.com/photo-1637325262485-5cf1abb98c05?w=600&h=450&fit=crop&q=75&auto=format`, alt "Portrait in soft window light".
    - Bottom row `flex items-end justify-between gap-4`: the note (`max-w-[110px] text-mist/60`) as two `block` spans "Many crafts." and "One bar." and the number `24` + plus.
  - Number markup (all three): `<span class="kf-num">` containing one `kf-digit` per digit (each holds a `kf-col` with ten spans 0–9) and the literal characters `.` and `K` as plain spans, followed by `<span class="kf-plus">+</span>`. Give the `kf-num` an `aria-label` with the final value (e.g. "60+").
- Partners part (`mt-[108px]`):
  - Label: "Teams we partner with" (`font-sans text-[13px] uppercase leading-none tracking-[-0.02em] text-ink2 lg:text-[15.3px]`).
  - Row: outer `mt-9 overflow-hidden lg:overflow-visible`; inner track `kf-track flex w-max items-center lg:mx-auto`. Each item `flex h-[34px] shrink-0 items-center border-l border-mist px-9 text-ink` (the very first item has `border-l-0`). Exactly these five wordmarks, all `text-ink`, no images:
    1. "quorra" — `kf-mark kf-serif font-display italic lowercase tracking-[-0.04em]` (29px serif italic)
    2. "HALDEN" — `kf-mark font-sans text-[17px] font-semibold tracking-[0.2em]`
    3. an SVG mark (`width="14" height="32" viewBox="0 0 14 32" fill="none" stroke="currentColor" stroke-width="1.5"`: `<path d="M7 1 V31"/><circle cx="7" cy="9" r="5"/>`) followed by two lines "TESSEL" / "ATELIER" (`kf-mark ml-2 text-left text-[12px] leading-[1.15] tracking-[0.18em]`)
    4. "nimbusrow" — `kf-mark text-[20px] font-extrabold italic tracking-[-0.03em]`
    5. an SVG ring (`width="20" height="20" viewBox="0 0 20 20"`: `<circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="4"/>`) followed by "OAKVALE" (`kf-mark ml-2 font-sans text-[15px] font-semibold tracking-[0.08em]`)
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
  "Person in a hooded coat looking out to sea": "穿连帽外套望向海面的人",
  "Portrait in soft window light": "窗光下的人像特写",
  "Language": "语言",
  "Morrowfield · Flip-up Key Figure Cards": "Morrowfield · 翻起式数据卡片"
}
```

8. Responsive Notes:
- Below `lg`: the cards become a horizontal snap scroller (`w-[78vw]`, `h-[340px]`, 18px gap, side padding 8.66vw), the title is 30.5px, numbers 44px, labels 13px, the partner row becomes the marquee.
- At `lg` and up: three cards in one centered row, each `max-w-[356px]`, 22px gap (total 1112px), partner row static and centered.

9. Design Constraints (do not deviate):
- Use exactly these colors and no others: #d2d2d2, #ffffff, #434343, #272727, #d8d8d8, #e6e4e2, #2f3135, plus the photo shade rgba(39,39,39,…) above and the pill placeholder #bdbdbd. No accent color; the only other colour comes from the photographs.
- Do not add box-shadows or card borders anywhere; cards differ only by background color.
- Titles and numbers are Instrument Serif at weight 400 only (the last word of the title in italic); labels, notes and buttons are DM Sans. Do not bold or color the numbers.
- Exactly seven photos: the two card photos, the title pill, the ring behind the disc and the three avatars. Do not add others.
- The partner row is gray text wordmarks with 1px `#d8d8d8` dividers; do not add logos images, icons or colors to it.
- Do not add buttons, links, icons, badges or copy that are not listed above; do not add a navigation bar.
