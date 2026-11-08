Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a single dark data section: a monospace caps label, a 56px black serif headline, a 2×3 reservoir ledger with count-up percentages, a floating weekly-newsletter card and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Barlow:wght@400;700&family=IBM+Plex+Mono:wght@400&family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Noto+Sans+SC:wght@400;700&family=Noto+Serif+SC:wght@700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Barlow", "Noto Sans SC", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Playfair Display", "Noto Serif SC", Georgia, serif;
  --color-page: #040c16;
  --color-panel: #07101d;
  --color-field: #08101c;
  --color-cream: #eef3ff;
  --color-amber: #faa80f;
  --color-cyan: #00c8e8;
  --color-soft: rgba(200, 225, 255, 0.78);
  --color-faint: rgba(200, 225, 255, 0.55);
  --color-line-soft: rgba(200, 225, 255, 0.06);
  --color-line-mid: rgba(200, 225, 255, 0.12);
}
html { background: #040c16; color: #eef3ff; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .ledger-title { line-height: 1.3; }
```

2. Custom CSS Effects:
The floating card's entrance and the language switch use this exact CSS:
```css
.float-card { opacity: 0; transform: translateY(16px); transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s; }
.float-card.is-shown { opacity: 1; transform: translateY(0); }
.lang-btn { font-family: "IBM Plex Mono", ui-monospace, monospace; font-size: 10px; line-height: 15px; letter-spacing: 0.1em; text-transform: uppercase; padding: 3px 8px; color: rgba(200, 225, 255, 0.55); background: transparent; border: 0; cursor: pointer; transition: color 0.15s, background-color 0.15s; }
.lang-btn:hover { color: #eef3ff; }
.lang-btn[aria-pressed="true"] { color: #040c16; background: #00c8e8; }
@media (prefers-reduced-motion: reduce) { .float-card { transition: none; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `flex min-h-screen flex-col justify-center bg-page py-[10vh] font-sans text-cream`. The 10vh top and bottom padding is preview spacing around the block.
- Background layer: none. Solid `#040c16` only. No images, videos, gradients or icons other than the one `X` close icon listed below.

4. Content Wrapper:
`<main>` holds exactly one `<section>`: `relative mx-auto w-full max-w-[1280px] px-6 md:px-10`. Inside it, in this DOM order: Label, Headline, Intro, Source line, Ledger grid, Link row, Newsletter card, Language switch.

5. The Ledger Section (`<section>`):
- Container: `relative mx-auto w-full max-w-[1280px] px-6 md:px-10`
- Animation: no fade-in and no scroll reveal on the text. Count-up: when the ledger `<ul>` is 30% in view (once), every percentage (the six reservoir figures and the `71.4` in the intro) counts from 0 to its value over 1.4s with ease-out cubic `1 - (1 - p)^3`, the six reservoirs staggered by 0.08s each; integers stay integers, `71.4` keeps one decimal. Under `prefers-reduced-motion` show the final values with no counting. Hover: listed per element.
- Layout: block flow; the ledger is `grid grid-cols-1 gap-x-10 gap-y-5 md:grid-cols-2`.
- Content:
  - Label `<div>`: "Every reservoir in the network" (`mb-3 border-b border-line-soft pb-2 font-mono text-[11px] uppercase leading-[16.5px] tracking-[0.1em] text-faint`)
  - Headline `<h2>`: "The six reservoirs that supply Fennmoor" (`ledger-title mb-3 font-display text-[28px] font-black leading-[0.94] tracking-[-0.025em] text-cream md:text-[56px]`)
  - Intro `<p>`: "Fennmoor draws nearly all of its water from six reservoirs in the Tarnby Basin supply network. Greyfell alone holds more than half of the total capacity; the two Skelly reservoirs sit closest to the city. Today the combined system stands at " followed by `<strong class="font-bold text-cream">` containing the counting number `71.4` and "%", then "." (`mb-8 max-w-3xl text-[14px] leading-[1.55] text-soft md:text-[17px]`)
  - Source line `<p>`: "Per-reservoir figures below — 8 November 2026 · Source: Fennmoor Water Board daily reading · " followed by a link "How we collect this data" (`text-cyan hover:underline`) (`mb-8 font-mono text-[10px] uppercase leading-[15px] tracking-[0.1em] text-faint opacity-[0.78]`)
  - Ledger `<ul>`: six `<li class="border-l-2 border-line-soft pl-4">`, each with:
    - `<h3 class="font-display text-[20px] font-bold leading-tight text-cream md:text-[26px]">` wrapping a link with the reservoir name (`hover:underline`)
    - `<div class="mt-1 font-mono text-[11px] uppercase leading-[16.5px] tracking-[0.1em] text-faint">`: the counting percentage number, then the text "% · {capacity} Mm³ at full · {change}% year-on-year"
    - `<p class="mt-1 text-[14px] leading-[1.5] text-soft">`: the sentence below, a space, then a link "Full page →" (`text-cyan hover:underline`)
    - The six rows, in this exact order (name / percentage / capacity / change / sentence):
      1. Greyfell Reservoir / 68 / 412 / -9 / "Fed by the Ashwell River. Currently at 68% of full storage, vs 77% in the same week last year."
      2. Mossvale Reservoir / 57 / 148 / -38 / "Fed by the Moss Water. Currently at 57% of full storage, vs 95% in the same week last year."
      3. Brackenfold Reservoir / 91 / 118 / -4 / "Fed by the Bracken River. Currently at 91% of full storage, vs 95% in the same week last year."
      4. Wenlow Reservoir / 81 / 64 / -3 / "Fed by the Wenlow Beck. Currently at 81% of full storage, vs 84% in the same week last year."
      5. Skelly Lower Reservoir / 44 / 29 / -41 / "Fed by the Skelly River. Currently at 44% of full storage, vs 85% in the same week last year."
      6. Skelly Upper Reservoir / 97 / 27 / -2 / "Fed by the Skelly River. Currently at 97% of full storage, vs 99% in the same week last year."
  - Link row `<div>` (`mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line-soft pt-4 font-mono text-[10px] uppercase leading-[15px] tracking-[0.1em]`), twelve links `text-cyan hover:underline`, exactly: "Fennmoor reservoir levels →", "Dry-day forecast →", "The water outlook to 2035 →", "How to save water →", "Why demand matters →", "What is La Niña? →", "La Niña 2026 and the reservoirs →", "Fennmoor rainfall by month →", "The 2019 drought, a data case study →", "Pumping and grid energy use →", "Supply interruptions →", "Data sources →"
  - Newsletter card `<aside>` (`float-card absolute bottom-0 right-0 z-10 hidden w-[320px] border border-t-2 border-line-mid border-t-amber bg-panel px-[22px] pb-[18px] pt-[22px] text-cream shadow-[0_12px_32px_rgba(0,0,0,0.35)] md:block`); it gets `is-shown` 600ms after the section enters view; closing it removes it:
    - Close `<button aria-label="Hide newsletter">` (`absolute right-[10px] top-[10px] flex h-[26px] w-[26px] items-center justify-center text-faint transition-colors duration-[180ms] hover:text-cream`) containing lucide `X` size 14
    - Eyebrow `<div>`: "Newsletter · Weekly" (`mb-[10px] font-mono text-[9.5px] uppercase tracking-[0.18em] text-amber`)
    - `<h3>`: "The Brimwater brief," line break "in your inbox." (`mb-2 font-display text-[22px] font-bold italic leading-[1.1] tracking-[-0.012em] text-cream`)
    - `<p>`: "One short email a week — what flowed in, what flowed out, and what the sky is bringing next." (`mb-[14px] text-[13px] leading-[1.5] text-soft`)
    - `<form>` with a row `<div class="flex border border-line-mid bg-field focus-within:border-amber">`: `<input type="email" placeholder="you@example.com" aria-label="Email address" class="min-w-0 flex-1 bg-transparent px-3 py-[10px] font-mono text-[12.5px] text-cream outline-none placeholder:text-faint">` and `<button type="submit">` "Subscribe" (`border-l border-line-mid px-[14px] font-mono text-[10px] uppercase tracking-[0.16em] text-amber transition-colors duration-[180ms] hover:bg-amber hover:text-page`); on submit (no network request) show `<p class="mt-2 font-display text-[13px] italic text-faint">` "Thanks — you're on the list."
  - Language switch: see section 7.

6. Responsive Notes:
- Below `md` (768px): the ledger is one column; the headline is 28px, reservoir names 20px, intro 14px; side padding 24px; the newsletter card is hidden (`hidden md:block`); the language switch stays visible at the top right.
- Respect `prefers-reduced-motion`: no count-up, no card slide.

7. Language (EN / 中文):
- The page ships in English with a Chinese version on the same page. Switch: `<div role="group" aria-label="Language" class="absolute right-6 top-[-4px] z-20 flex border border-line-soft bg-page md:right-10">` with two buttons `<button class="lang-btn" data-lang="en">EN</button>` and `<button class="lang-btn" data-lang="zh">中文</button>`; the active one has `aria-pressed="true"` (cyan fill `#00c8e8`, text `#040c16`). It sits on the label row at the block's top right, on desktop and mobile.
- Default `en`. Store the choice in `localStorage.lang` (wrap read and write in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `aria-label` and the placeholder go through `t()`. Numbers, reservoir names, river names, Fennmoor, Tarnby Basin and Brimwater stay in English. Chinese headings use Noto Serif SC (900 for the headline, 700 for names) and Chinese body text uses Noto Sans SC, through the font stacks above.
- The Chinese dictionary must be exactly this:
```json
{
  "Brimwater · Reservoir Ledger": "Brimwater · 水库台账",
  "Every reservoir in the network": "供水网络里的每一座水库",
  "The six reservoirs that supply Fennmoor": "为 Fennmoor 供水的六座水库",
  "Fennmoor draws nearly all of its water from six reservoirs in the Tarnby Basin supply network. Greyfell alone holds more than half of the total capacity; the two Skelly reservoirs sit closest to the city. Today the combined system stands at": "Fennmoor 几乎全部用水都来自 Tarnby Basin 供水网络里的六座水库。其中 Greyfell 一座就占了总库容的一半以上；两座 Skelly 水库离市区最近。目前全系统合计蓄水率为",
  ".": "。",
  "Per-reservoir figures below — 8 November 2026 · Source: Fennmoor Water Board daily reading ·": "以下为各水库数据 — 2026 年 11 月 8 日 · 来源：Fennmoor Water Board 每日读数 ·",
  "How we collect this data": "数据是怎么来的",
  "% · 412 Mm³ at full · -9% year-on-year": "% · 满库 4.12 亿立方米 · 同比 -9%",
  "% · 148 Mm³ at full · -38% year-on-year": "% · 满库 1.48 亿立方米 · 同比 -38%",
  "% · 118 Mm³ at full · -4% year-on-year": "% · 满库 1.18 亿立方米 · 同比 -4%",
  "% · 64 Mm³ at full · -3% year-on-year": "% · 满库 6400 万立方米 · 同比 -3%",
  "% · 29 Mm³ at full · -41% year-on-year": "% · 满库 2900 万立方米 · 同比 -41%",
  "% · 27 Mm³ at full · -2% year-on-year": "% · 满库 2700 万立方米 · 同比 -2%",
  "Fed by the Ashwell River. Currently at 68% of full storage, vs 77% in the same week last year.": "由 Ashwell River 补水。目前蓄水率 68%，去年同一周是 77%。",
  "Fed by the Moss Water. Currently at 57% of full storage, vs 95% in the same week last year.": "由 Moss Water 补水。目前蓄水率 57%，去年同一周是 95%。",
  "Fed by the Bracken River. Currently at 91% of full storage, vs 95% in the same week last year.": "由 Bracken River 补水。目前蓄水率 91%，去年同一周是 95%。",
  "Fed by the Wenlow Beck. Currently at 81% of full storage, vs 84% in the same week last year.": "由 Wenlow Beck 补水。目前蓄水率 81%，去年同一周是 84%。",
  "Fed by the Skelly River. Currently at 44% of full storage, vs 85% in the same week last year.": "由 Skelly River 补水。目前蓄水率 44%，去年同一周是 85%。",
  "Fed by the Skelly River. Currently at 97% of full storage, vs 99% in the same week last year.": "由 Skelly River 补水。目前蓄水率 97%，去年同一周是 99%。",
  "Full page →": "详情页 →",
  "Fennmoor reservoir levels →": "Fennmoor 水库水位 →",
  "Dry-day forecast →": "断水日预测 →",
  "The water outlook to 2035 →": "2035 年供水展望 →",
  "How to save water →": "怎样省水 →",
  "Why demand matters →": "为什么用水量很关键 →",
  "What is La Niña? →": "什么是拉尼娜？ →",
  "La Niña 2026 and the reservoirs →": "2026 拉尼娜与水库 →",
  "Fennmoor rainfall by month →": "Fennmoor 逐月降雨 →",
  "The 2019 drought, a data case study →": "2019 年大旱：一份数据案例 →",
  "Pumping and grid energy use →": "抽水与电网能耗 →",
  "Supply interruptions →": "停水通知 →",
  "Data sources →": "数据来源 →",
  "Newsletter · Weekly": "简报 · 每周一封",
  "The Brimwater brief,": "Brimwater 水情简报，",
  "in your inbox.": "每周送到你邮箱。",
  "One short email a week — what flowed in, what flowed out, and what the sky is bringing next.": "每周一封短邮件：进了多少水、用了多少水，接下来天上会下什么。",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Hide newsletter": "收起订阅卡",
  "Thanks — you're on the list.": "谢谢，已加入订阅名单。",
  "Language": "语言"
}
```

8. Design Constraints (do not deviate):
- Use exactly these colors and no others: #040c16, #07101d, #08101c, #eef3ff, #faa80f, #00c8e8, rgba(200,225,255,0.78), rgba(200,225,255,0.55), rgba(200,225,255,0.12), rgba(200,225,255,0.06). Cyan is only for links and the active language button; amber is only for the newsletter card.
- No border radius anywhere: every edge is square.
- The only box-shadow is the newsletter card's `0 12px 32px rgba(0,0,0,0.35)`; the ledger rows are separated only by their 2px left rule and whitespace, with no cards, fills or dividers between rows.
- Three type families with fixed jobs: Playfair Display for the headline, reservoir names and the card heading; IBM Plex Mono uppercase with 0.1em tracking for labels, figures and links in the link row; Barlow for sentences.
- No charts, progress bars, gauges or icons beside the figures; the data is set as text.
- Do not add gradients, glows, blurs, background patterns, buttons or copy that are not listed above.
