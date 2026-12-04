Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a dark two-column stats section: thin-serif headline left, a blueprint-framed three-row ledger with counting numbers right, plus an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300&family=Inter:wght@300;600&family=IBM+Plex+Mono:wght@300&family=Noto+Serif+SC:wght@300&family=Noto+Sans+SC:wght@300&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Cormorant Garamond", "Noto Serif SC", ui-serif, Georgia, serif;
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-ink: #0f0a07;
  --color-bone: #fafafa;
}
html {
  background-color: #0f0a07;
  color: #fafafa;
  -webkit-font-smoothing: antialiased;
}
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .sg-title { line-height: 1.3; font-weight: 300; }
.sg-title span:last-child { font-style: italic; }
html[lang="zh-CN"] .sg-title span:last-child { font-style: normal; }
html[lang="zh-CN"] p, html[lang="zh-CN"] span { text-wrap: pretty; }
```

2. The "Blueprint frame" CSS:
Add this exact CSS for the eyebrow type, the hairline frame, the fading hairline extensions past each end of every rule, the square corner nodes and their fading vertical ticks:
```css
.sg-eyebrow { font-family: var(--font-mono); font-size: 14px; font-weight: 300; line-height: 1.2; letter-spacing: 0.08em; text-transform: uppercase; }
.sg-num { font-variant-numeric: lining-nums; }
.sg-frame { position: relative; border-top: 1px solid rgba(250,250,250,0.25); }
.sg-row { position: relative; border-bottom: 1px solid rgba(250,250,250,0.25); }
.sg-ext { position: absolute; display: none; width: 40px; height: 1px; pointer-events: none; }
.sg-ext.t { top: -1px; }
.sg-ext.b { bottom: -1px; }
.sg-ext.l { right: 100%; background: linear-gradient(to left, rgba(250,250,250,0.25), rgba(250,250,250,0)); }
.sg-ext.r { left: 100%; background: linear-gradient(to right, rgba(250,250,250,0.25), rgba(250,250,250,0)); }
@media (min-width: 1024px) { .sg-ext { display: block; } }
.sg-node { position: absolute; z-index: 2; width: 7px; height: 7px; box-sizing: border-box; border: 1px solid rgba(250,250,250,0.25); background: #0f0a07; }
.sg-node.l { left: -4px; }
.sg-node.r { right: -4px; }
.sg-node.t { top: -4px; }
.sg-node.b { bottom: -4px; }
.sg-node.mid { border-color: #242424; background: #000000; }
.sg-node::before, .sg-node::after { content: ""; position: absolute; left: 2px; width: 1px; height: 40px; pointer-events: none; display: none; }
@media (min-width: 1024px) { .sg-node::before, .sg-node::after { display: block; } }
.sg-node::before { bottom: 100%; background: linear-gradient(to top, rgba(250,250,250,0.2), rgba(250,250,250,0)); }
.sg-node::after { top: 100%; background: linear-gradient(to bottom, rgba(250,250,250,0.2), rgba(250,250,250,0)); }
.sg-node.t::after { display: none !important; }
.sg-node.end::before { display: none !important; }
.sg-lang-btn[aria-pressed="true"] { background: rgba(250,250,250,0.12); color: #fafafa; }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative isolate min-h-screen py-[10vh] font-sans text-bone`.
- Background layer (first child of `<main>`, `aria-hidden`, attribute `data-s2t-ignore`): `absolute inset-0 -z-10 bg-ink`. Solid `#0f0a07`, the same color as the section, so the section sits centered with 10vh of the same dark brown-black above and below. No external images or videos anywhere in this template.

4. Content Wrapper:
Inside `<main>`, render exactly one `<section>` (the stats block). It is full width up to 1920px (`mx-auto max-w-[1920px]`, centered beyond that); its own horizontal padding is the only gutter.

5. The Stats section (`<section>`):
- Container: `relative mx-auto max-w-[1920px] bg-ink px-6 py-16 text-bone lg:px-12 lg:py-24`
- Layout: one `<div>` with `grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24` holding the Copy column then the Ledger column; after that grid, the language switch (absolutely positioned, last in the DOM, direct child of the section).
- Copy column (`<div>`):
  - Headline `<h2>`: `sg-title mb-8 font-display text-[clamp(2.5rem,5.4vw,5.25rem)] font-light leading-[1] tracking-[-0.02em]`, two lines, each a `<span class="block">`: "When data is trusted," / "usage compounds" (the second line is set in Cormorant Garamond Light Italic in English and upright in Chinese).
  - Body `<p>`: `m-0 max-w-[560px] text-[20px] font-light leading-[1.35] text-bone/70`, text: "Figures from teams on the catalog every day: company-wide access in weeks, pipelines audited by default, and queries that climb once approvals stop queueing."
  - Link `<a href="#">`: `sg-eyebrow mt-10 inline-block text-bone underline decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-70`, text "Read the Brisa story" (rendered uppercase by the class).
- Ledger column (`<div class="lg:pl-[4.8%] lg:pt-1.5">`) holding one `<div class="sg-frame">`:
  - First children of the frame: two hairline extensions `<span class="sg-ext t l" aria-hidden="true">` and `<span class="sg-ext t r" aria-hidden="true">`, then two corner nodes `<span class="sg-node t l" aria-hidden="true">` and `<span class="sg-node t r" aria-hidden="true">`.
  - Then three rows, each `<div class="sg-row py-8 pl-6 lg:pl-8">`, each row containing, in order:
    - Two bottom hairline extensions `<span class="sg-ext b l" aria-hidden="true">` and `<span class="sg-ext b r" aria-hidden="true">`.
    - Two bottom corner nodes: rows 1 and 2 use `sg-node b l mid` and `sg-node b r mid`; row 3 uses `sg-node b l end` and `sg-node b r end`.
    - Number `<p>`: `sg-num m-0 font-display text-[clamp(3.25rem,4.6vw,4.75rem)] font-light leading-none tracking-[-0.02em]`.
    - Label `<p>`: `sg-eyebrow mt-4 text-bone/50`.
    - Client line `<div>`: `mt-2.5 flex items-center gap-1.5 text-[16px] font-light leading-6 text-bone/70` = the client wordmark (`shrink-0`, `h-6`, `opacity-90`, `text-bone`, `inline-flex items-center`) followed by a `<span>` with the sentence.
  - Row data, exactly:
    1. value 100, suffix "%"; label "Analysts with self-serve access"; wordmark HALCYNE; sentence "opened the warehouse to every analyst."
    2. value 48, suffix "K"; label "Queries audited per day"; wordmark Brisa; sentence "traces every query back to an owner."
    3. value 300, suffix "%"; label "Pipeline growth year over year"; wordmark Kelpie; sentence "now ships pipelines without a review queue."
  - Wordmarks (fictional clients, text plus these exact inline SVGs):
    - HALCYNE: text only, `font-display text-[15px] font-medium uppercase tracking-[0.06em]`.
    - Brisa: `<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="7" cy="9" r="5"/><circle cx="13.5" cy="3" r="2"/></svg>` then "Brisa" in `ml-1 font-sans text-[15px] font-semibold tracking-[-0.02em]`.
    - Kelpie: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M3.5 12.5 L12.5 3.5" stroke="#0f0a07" stroke-width="2"/></svg>` then "Kelpie" in `ml-1 font-sans text-[15px] font-semibold tracking-[-0.02em]`.
- Animation:
  - Count-up: each number is rendered at its final value (e.g. "100%") on first paint. When the number first enters the viewport (`once: true`, 50% visible), it animates from 0 to its value over 1.6s with ease `[0.25, 1, 0.5, 1]` (easeOutQuart), showing `Math.round(current) + suffix` on every frame. Use motion's `useInView` + `animate(0, value, { duration: 1.6, ease: [0.25, 1, 0.5, 1], onUpdate })`. With `prefers-reduced-motion: reduce`, skip the count and keep the final value.
  - No entrance, fade or slide animation on any other element; no scroll reveal; no parallax.
  - Hover: only the link (opacity 1 → 0.7, 200ms) and the language buttons (text `bone/60` → `bone`, 200ms). Rows and numbers have no hover state.
- Mobile (below `lg`): the two columns stack (copy, then ledger); the hairline extensions and vertical ticks are hidden (only the rules and square nodes remain), rows keep `pl-6`; the client sentence wraps next to its wordmark.

6. Language (EN / 中文):
- Switch: a `role="group"` with `aria-label="Language"` and attribute `data-s2t-ignore`, classes `absolute right-4 top-4 z-10 flex items-center gap-0.5 rounded-full border border-bone/30 p-0.5 lg:right-6 lg:top-6`, holding two `<button type="button">` with `data-lang="en"` ("EN") and `data-lang="zh"` ("中文"), each `sg-lang-btn rounded-full px-2.5 py-1 font-mono text-[11px] uppercase leading-none tracking-[0.08em] text-bone/60 transition-colors duration-200 hover:text-bone`; the active one has `aria-pressed="true"` (styled by `.sg-lang-btn[aria-pressed="true"]`).
- Default language is English. Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string goes through `t()`. Brand and client names (Sablegate, HALCYNE, Brisa, Kelpie) and the numbers stay as they are.
- The Chinese dictionary must be exactly this:
```json
{
  "When data is trusted,": "数据一旦可信，",
  "usage compounds": "用量就会滚雪球",
  "Figures from teams on the catalog every day: company-wide access in weeks, pipelines audited by default, and queries that climb once approvals stop queueing.": "数字来自每天都在用数据目录的团队：几周内全公司开放取数，管道默认留痕审计；审批不再排队，查询量随之上涨。",
  "Read the Brisa story": "阅读 Brisa 的故事",
  "Analysts with self-serve access": "分析师自助取数覆盖率",
  "Queries audited per day": "每日审计查询数",
  "Pipeline growth year over year": "数据管道同比增长",
  "opened the warehouse to every analyst.": "为每位分析师开放了数仓。",
  "traces every query back to an owner.": "每条查询都能追溯到负责人。",
  "now ships pipelines without a review queue.": "上线新管道再也不用排队等审批。",
  "Language": "语言",
  "Sablegate — Stats ledger": "Sablegate — 数据展示"
}
```

7. Design Constraints:
- Do not add border-radius, box-shadow, cards or filled panels to the ledger; the only structure is the 1px `rgba(250,250,250,0.25)` hairlines, the 7px square nodes and their fading ticks.
- Do not use any accent color; only `#0f0a07` and `#fafafa` at 100% / 70% / 50% (plus the `#242424` / `#000000` middle nodes).
- Do not bold the headline or the numbers; both stay at weight 300 Cormorant Garamond with -0.02em tracking; the only italic is the second headline line.
- Do not turn the link into a button; it stays a mono uppercase underlined text link.
- Do not animate anything except the number count-up and the two hover states.
