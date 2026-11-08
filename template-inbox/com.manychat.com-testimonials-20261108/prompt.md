Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black testimonials carousel: one giant uppercase monospace quote, a marquee pill under it, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
}
html {
  background: #000000;
  color: #ffffff;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .quote-text { line-height: 1.3; }
html[lang="zh-CN"] .quote-text .sep { display: none; }
```

2. Custom CSS Effects (add to `index.css`):
```css
/* pill text fades out at both ends of its window */
.pill-mask {
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 90%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 7%, #000 90%, transparent 100%);
}
/* the pill text slides left until its end is visible, then back (ping-pong) */
@keyframes pill-yoyo {
  from { transform: translateX(0); }
  to { transform: translateX(var(--dist, 0px)); }
}
.pill-track { animation: pill-yoyo var(--dur, 10s) ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) { .pill-track { animation: none; } }
```
`--dist` is set from JS to `-(track.scrollWidth - mask.clientWidth)px` and `--dur` to `max(6, distance / 40)s` (40px per second); recompute it when the slide changes, the language changes and on resize.

3. Main App Structure (`App.tsx`):
- Provide `LangContext` (see section 7) around everything.
- Page: `<main className="py-[10vh] font-mono font-normal uppercase text-white">`. The black `html` background plus the 10vh above and below only frames the block; `<main>` holds exactly one child, the Testimonials section.
- No images or videos; the only icon is lucide `ArrowRight`.

4. The Testimonials (`<section>`):
- Container: `<section aria-roledescription="carousel" aria-label="Client quotes" className="testimonials relative">`.
- Inner wrapper: `<div className="mx-auto w-full max-w-[calc(100vw-32px)] pt-[50px] pb-[100px] lg:max-w-[87.5vw] lg:pt-[3.125vw] lg:pb-[6.25vw]">` (358px wide on a 390 phone with 50px / 100px padding; 1260px wide at 1440 with 45px / 90px padding).
- Three slides; only the active one is rendered/visible. Each slide is `<figure className="contents">` (no box of its own) containing:
  - `<blockquote className="py-[50px] lg:py-[3.125vw]">` with `<p className="quote-text -mx-4 px-4 text-center text-[12vw] leading-[1.1] tracking-[-0.04em] lg:-mx-[6.25vw] lg:px-[1vw] lg:text-[8vw]">`. The negative margin makes the quote run the full viewport width (1440px at 1440, 115.2px type). The paragraph holds four line spans, each `<span className="line inline lg:block lg:whitespace-nowrap">`, separated by `<span className="sep"> </span>` (a space that is hidden in Chinese, where lines join without spaces). On `lg` each line is its own row; below `lg` the lines flow inline and wrap naturally, still centered. The opening “ is the first character of line 1 and the closing ” the last character of line 4, so in a monospace face line 1 sticks out one character to the left of the other rows (hanging punctuation) and long rows may overflow the 1260px wrapper toward the viewport edge.
  - `<figcaption className="flex justify-center">` with the pill button (below).
- Slide texts (write them in sentence case; `<main>`'s `uppercase` capitalises them), in order:
  1. Lines: "“They took our noise" / "and gave it a beat" / "we still hum it at" / "every meeting.”" — pill: "From" · "rough sketches, second guesses, and patient edits" · "for" · "Mara Okonkwo, Northbeam Coffee"
  2. Lines: "“We came for a logo." / "We left with a way" / "of seeing the work" / "we do every day.”" — pill: "From" · "three workshops, one rename, and a lot of tea" · "for" · "Jonas Rehn, Fieldnote Bikes"
  3. Lines: "“Nobody asked us why" / "until Ostinato did" / "and now the answer" / "is on every box.”" — pill: "From" · "shelf audits, long arguments, and a packaging system" · "for" · "Léa Marchetti, Solène Pantry"
- Pill: `<button type="button" aria-label="Next quote" className="pill inline-flex uppercase items-center rounded-[100px] border border-white/10 py-[4px] pl-[14px] pr-[14px] text-[15px] leading-[1.5] transition-colors duration-150 hover:bg-white hover:text-black lg:py-[0.25vw] lg:pl-[0.875vw] lg:pr-[0.875vw] lg:text-[0.9375vw]">` containing:
  - `<span className="pill-mask block w-[286px] overflow-hidden lg:w-[17.83vw]">` → `<span className="pill-track inline-flex gap-[0.6em] whitespace-nowrap">` with four spans: "From" (`opacity-30`), the work line, "for" (`opacity-30`), the client name.
  - Arrow: `<span aria-hidden="true" className="-mr-[9px] grid size-[22px] place-items-center rounded-[100px] lg:size-[1.5278vw]"><ArrowRight size={12} strokeWidth={2} /></span>`.
  - `uppercase` is repeated on the button because buttons do not inherit `text-transform`.
  - Measured result: 328×32px on phones, 295×29px at 1440. The pill is black with a 1px white/10 ring; on hover it turns white with black text (150ms).
- Behaviour: clicking the pill shows the next slide (3 → 1 wraps). Slides also advance on their own every 9 s; the timer pauses while the pointer is over the section or focus is inside it, and is off under `prefers-reduced-motion`.
- Language switch: last child of the section, `absolute right-4 top-3 z-10 lg:right-[1.25vw] lg:top-[1.25vw]` (see section 7).
- Animation:
  - Line reveal (runs when the section first scrolls into view and again every time a slide becomes active): each line span goes from `opacity: 0, y: 20, rotateX: -20` to `opacity: 1, y: 0, rotateX: 0`, duration 0.7s, ease `[0.23, 1, 0.32, 1]`, delay `lineIndex * 0.1`s. Use `motion.span` keyed by slide index so it replays. Below `lg` the spans are inline, so only the opacity part shows.
  - Pill marquee: the ping-pong `pill-track` animation from section 2.
  - No entrance animation on load, no hover effect other than the pill colors, no pointer or parallax effects.

5. Responsive Notes:
- `lg` and up: quote 8vw (115.2px at 1440) / line-height 1.1 / tracking -0.04em, four fixed rows; pill text 0.9375vw (13.5px at 1440), pill window 17.83vw.
- Below `lg`: quote 12vw (46.8px at 390), lines wrap freely and stay centered (about 7 rows); section padding 50px / 100px, blockquote padding 50px; pill text 15px, window 286px.
- Respect `prefers-reduced-motion`: lines visible without the reveal, no marquee, no auto-advance.

6. Typography details:
- One typeface: JetBrains Mono 400 for everything (quote, pill, switch). Chinese falls back to Noto Sans SC 400 with letter-spacing 0 and quote line-height 1.3.
- Monospace widths matter: each English line has 18–20 characters so the four rows end at nearly the same x.

7. Language (EN / 中文):
- Switch: `<div role="group" aria-label="Language" className="flex items-center gap-[2px] rounded-[100px] border border-white/60 p-[2px] text-[11px] leading-none">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`. Each button: `rounded-[100px] px-[8px] py-[4px] transition-colors duration-150`; active `bg-white text-black` with `aria-pressed="true"`, inactive `text-white hover:bg-white/10`. Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` / `zh-CN` on change.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and aria-label goes through `t()`; the slide list is a function `slides(t)`. Brand and client names stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "“They took our noise": "“他们收下我们的噪音",
  "and gave it a beat": "把它调成了节拍，",
  "we still hum it at": "到现在我们开会时",
  "every meeting.”": "还会哼上两句。”",
  "“We came for a logo.": "“本来只想做个标志，",
  "We left with a way": "走时却多了一种",
  "of seeing the work": "看待自己每天",
  "we do every day.”": "手上活计的眼光。”",
  "“Nobody asked us why": "“没人问过我们为什么，",
  "until Ostinato did": "直到遇见 Ostinato。",
  "and now the answer": "如今那个答案，",
  "is on every box.”": "印在每一只盒子上。”",
  "From": "来自",
  "for": "致",
  "rough sketches, second guesses, and patient edits": "粗糙的草图、反复的犹豫，还有耐心的修改",
  "three workshops, one rename, and a lot of tea": "三场工作坊、一次改名，外加好多壶茶",
  "shelf audits, long arguments, and a packaging system": "货架调研、漫长的争论，和一整套包装系统",
  "Next quote": "下一条引语",
  "Client quotes": "客户评价",
  "Language": "语言",
  "Ostinato · Monospace Quote Carousel": "Ostinato · 等宽大字引语轮播"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors: #000000 (page, section, pill fill) and #ffffff (all text), plus white at 10% (pill ring), 30% ("From" / "for") and 60% (switch outline). Do not add grays, accent colors or tinted backgrounds.
- Use JetBrains Mono 400 only; every Latin letter uppercase. Do not add bold, italics or a second Latin typeface.
- The quote is the only large element: no heading, eyebrow, author photo, star rating, logo, dots or arrows beside the quote; attribution lives only inside the pill.
- No shadows, no cards or boxes around the quote, no background images; the only radius is the 100px pill shape.
- Keep exactly one quote visible at a time and center every row on the viewport.
