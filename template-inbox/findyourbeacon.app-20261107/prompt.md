Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a page with a navy grid hero, serif italic accent words, a live freedom-date calculator with an SVG chart and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Playfair Display 400 roman + italic for headings, Inter 300–700 for text, JetBrains Mono 400 for tiny figures, Noto Serif SC 400 and Noto Sans SC 300/400/600 for Chinese) and set Inter as `--font-sans`, Playfair Display as `--font-serif`, JetBrains Mono as `--font-mono`:
`https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;1,400&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@300;400;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Playfair Display", "Noto Serif SC", Georgia, serif;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-navy: #0d1b2e;
  --color-ink: #12172f;
  --color-indigo: #1e264c;
  --color-slate: #3f476a;
  --color-mist: #6b7394;
  --color-haze: #9aa0ba;
  --color-paper: #f4f6f8;
  --color-panel: #f6f7fa;
  --color-line: #e4e6ef;
  --color-band: #2b3467;
  --color-positive: #0e9f5e;
  --color-lavender: #a9b0e6;
}
html { background: #0d1b2e; color: #ffffff; -webkit-font-smoothing: antialiased; scroll-behavior: smooth; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
h1, h2, h3 { margin: 0; font-weight: 400; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] h3 { line-height: 1.35 !important; }
html[lang="zh-CN"] em { font-style: normal; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] h3 { text-wrap: balance; }
html[lang="zh-CN"] .wordmark { letter-spacing: 0.22em !important; }
```

2. Custom CSS Effects:

2a. The "hero-grid" and "hero-glow" CSS — two absolute layers behind the hero copy:
```css
.hero-grid { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px); background-size: 80px 80px; }
.hero-glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle 560px at 88% 14%, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 65%); }
```

2b. The "cta-rings" CSS — faint concentric rings painted by the closing CTA section's own `::before` (put the class on the `<section>`):
```css
.cta-rings::before { content: ""; position: absolute; inset: 0; pointer-events: none; background: repeating-radial-gradient(ellipse 60% 50% at 50% 55%, rgba(0,0,0,0) 0 64px, rgba(0,0,0,0.12) 64px 66px); -webkit-mask-image: radial-gradient(ellipse 55% 60% at 50% 55%, #000 30%, transparent 75%); mask-image: radial-gradient(ellipse 55% 60% at 50% 55%, #000 30%, transparent 75%); }
```

2c. The "fi-range" CSS — the calculator sliders (navy filled part via a `--p` percentage set inline):
```css
.hv-wrap { position: relative; display: grid; gap: 56px; }
@media (min-width: 1100px) { .hv-wrap { grid-template-columns: minmax(0, 1fr) 430px; align-items: center; gap: 48px; } .hv-wrap h1 { font-size: clamp(56px, 5.9vw, 88px); } }
.hv-stats { display: flex; flex-wrap: wrap; gap: 28px 0; margin-top: 40px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,0.1); max-width: 560px; }
.hv-stat { padding-right: 28px; margin-right: 28px; border-right: 1px solid rgba(255,255,255,0.1); }
.hv-stat:last-child { border-right: 0; margin-right: 0; padding-right: 0; }
.hv-stat b { display: block; font-family: "Playfair Display", "Noto Serif SC", Georgia, serif; font-size: 30px; font-weight: 400; line-height: 1; color: #ffffff; }
.hv-stat span { display: block; margin-top: 8px; font-size: 12px; line-height: 1.4; color: rgba(255,255,255,0.5); }
.hv-visual { position: relative; width: 100%; max-width: 430px; aspect-ratio: 430 / 540; justify-self: center; }
.hv-orbit { position: absolute; left: -16%; top: -12%; width: 132%; height: 124%; pointer-events: none; color: rgba(169,176,230,0.22); }
.hv-orbit .hv-spin { transform-origin: 50% 50%; animation: hvSpin 60s linear infinite; }
.hv-card { position: absolute; border-radius: 16px; border: 1px solid rgba(255,255,255,0.12); background: linear-gradient(160deg, rgba(40,51,95,0.92) 0%, rgba(20,32,58,0.94) 100%); box-shadow: 0 30px 60px -20px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.06); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.hv-main { left: 6%; right: 4%; top: 13%; padding: 22px 22px 64px; }
.hv-paths { right: -2%; top: 0; width: 56%; padding: 14px 16px; animation: hvFloat 7s ease-in-out infinite; }
.hv-rate { left: -4%; bottom: 0; width: 50%; padding: 14px 16px; animation: hvFloat 8s ease-in-out 1.2s infinite; }
.hv-label { font-size: 10px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.55); }
.hv-chip { display: inline-flex; align-items: center; gap: 6px; height: 22px; padding: 0 9px; border-radius: 9999px; background: rgba(127,212,168,0.12); color: #9fe3bf; font-size: 10px; font-weight: 600; white-space: nowrap; }
.hv-chip::before { content: ""; width: 6px; height: 6px; border-radius: 9999px; background: #7fd4a8; box-shadow: 0 0 0 3px rgba(127,212,168,0.18); }
.hv-date { margin-top: 10px; font-family: "Playfair Display", "Noto Serif SC", Georgia, serif; font-size: 46px; line-height: 1; letter-spacing: -0.01em; }
.hv-sub { margin-top: 6px; font-size: 12px; color: rgba(255,255,255,0.55); }
.hv-chart { display: block; width: 100%; height: 108px; margin-top: 14px; overflow: visible; }
.hv-chart .hv-line { stroke-dasharray: 520; stroke-dashoffset: 520; animation: hvDraw 1.8s cubic-bezier(0.22,1,0.36,1) 0.5s forwards; }
.hv-pulse { transform-box: fill-box; transform-origin: center; animation: hvPulse 2.4s ease-out infinite; }
.hv-bar { height: 6px; margin-top: 8px; border-radius: 9999px; background: rgba(255,255,255,0.1); overflow: hidden; }
.hv-bar i { display: block; height: 100%; width: 16%; border-radius: inherit; background: linear-gradient(90deg, #a9b0e6, #b9c2ff); }
.hv-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.hv-path { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 11px; color: rgba(255,255,255,0.6); }
.hv-path strong { font-size: 13px; font-weight: 600; color: #ffffff; white-space: nowrap; }
.hv-path.alt strong { color: #b9c2ff; }
.hv-gain { margin-top: 10px; padding-top: 10px; border-top: 1px dashed rgba(255,255,255,0.14); font-size: 11px; font-weight: 600; color: #9fe3bf; }
.hv-gauge { display: flex; align-items: flex-end; gap: 4px; height: 34px; margin-top: 10px; }
.hv-gauge i { flex: 1; border-radius: 2px; background: rgba(255,255,255,0.14); }
.hv-gauge i.on { background: #a9b0e6; }
@keyframes hvFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes hvSpin { to { transform: rotate(360deg); } }
@keyframes hvDraw { to { stroke-dashoffset: 0; } }
@keyframes hvPulse { 0% { transform: scale(1); opacity: 0.6; } 100% { transform: scale(3.2); opacity: 0; } }
@media (max-width: 640px) { .hv-visual { aspect-ratio: 390 / 600; } .hv-visual { margin-bottom: 64px; } .hv-main { top: 27%; left: 4%; right: 2%; } .hv-rate { bottom: -64px; } .hv-paths { width: 64%; } .hv-rate { width: 58%; } .hv-date { font-size: 38px; } .hv-stat b { font-size: 26px; } }
.fi-range { -webkit-appearance: none; appearance: none; width: 100%; height: 22px; background: transparent; cursor: pointer; }
.fi-range::-webkit-slider-runnable-track { height: 4px; border-radius: 9999px; background: linear-gradient(90deg, #1e264c var(--p), #ced2e0 var(--p)); }
.fi-range::-moz-range-track { height: 4px; border-radius: 9999px; background: linear-gradient(90deg, #1e264c var(--p), #ced2e0 var(--p)); }
.fi-range::-webkit-slider-thumb { -webkit-appearance: none; width: 18px; height: 18px; margin-top: -7px; border-radius: 9999px; background: #1e264c; border: 3px solid #f4f6f8; box-shadow: 0 0 0 1.5px #1e264c; }
.fi-range::-moz-range-thumb { width: 14px; height: 14px; border-radius: 9999px; background: #1e264c; border: 3px solid #f4f6f8; box-shadow: 0 0 0 1.5px #1e264c; }
```

2d. The "fade-up" keyframes — the only animation on the page:
```css
@keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-navy font-sans text-white`.
- Background: solid `#0d1b2e`; the hero adds the `hero-grid` and `hero-glow` layers; the closing CTA section carries `cta-rings`. No external images or videos anywhere; every product screen is drawn with HTML, CSS and inline SVG.

4. Content Wrapper:
Sections are full-bleed (each paints its own background) and use `px-5 md:px-14` side padding, in this exact order: Nav, Hero, Method, Calculator, Features, FAQ, Closing CTA, Footer. Light sections use `bg-paper text-ink`, dark sections alternate `bg-navy` and `bg-ink`.

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0d1b2e]/[0.92] backdrop-blur-[12px]`
- Animation: entrance none; hover only on links and the button (below).
- Layout: inner `flex h-[65px] items-center justify-between px-5 md:h-[85px] md:px-14`; three groups — logo left, links centered, actions right.
- Content:
  - Logo link `flex items-center gap-2.5 text-white`: this exact SVG (`size-[26px] md:size-[30px]`): `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="currentColor" stroke-width="2"/><path d="M16 6 L18.2 13.8 L26 16 L18.2 18.2 L16 26 L13.8 18.2 L6 16 L13.8 13.8 Z" fill="currentColor"/></svg>` followed by the wordmark "FARLIGHT" (`wordmark text-[18px] font-semibold tracking-[0.22em] md:text-[21px]`).
  - Links: "How it works" (`#method`), "Calculator" (`#calculator`), "Features" (`#features`) in `hidden md:flex items-center gap-10 text-[13px] text-white/55`, each `transition-colors duration-200 hover:text-white`.
  - Right group `flex items-center gap-4 md:gap-5`: "Sign in" (`hidden text-[13px] text-white/55 transition-colors duration-200 hover:text-white md:inline`), the EN / 中文 switch (section 12), the CTA "See my date" (`hidden h-9 items-center rounded-[4px] bg-white px-[22px] text-[13px] font-semibold tracking-[0.04em] text-navy transition-opacity duration-200 hover:opacity-85 md:inline-flex`), and below `md` a menu button `md:hidden text-white` with `aria-label="Open menu"` holding lucide `Menu size={24}` (lucide `X size={24}` while open).
  - Mobile panel (open state, `md:hidden border-t border-white/10 bg-navy px-5 pb-6 pt-2`): the three links as `block py-3 text-[15px] text-white/70`, then "Sign in" the same, then "See my date" as `mt-3 flex h-12 w-full items-center justify-center rounded-[4px] bg-white text-[15px] font-semibold text-navy`. Clicking a link closes the panel.

6. The Hero (`<section>`):
- Container: `relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-navy px-5 pb-12 pt-[100px] md:min-h-screen md:px-14 md:pb-20 md:pt-[140px]`, with `<div class="hero-grid">` and `<div class="hero-glow">` as its first children.
- Animation: on load each child plays `fadeUp` (from `opacity 0, translateY(20px)`): eyebrow `0.8s ease both`; headline `0.9s ease 0.1s both`; paragraph `0.9s ease 0.2s both`; button `0.8s ease 0.3s both`; notes `0.8s ease 0.4s both`. In App.tsx use `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration, delay, ease: "easeOut" }}` with the same numbers. No scroll reveal, no hover besides the button.
- Layout: a `hv-wrap` grid (CSS in section 2): one column below 1100px (the visual stacks under the copy), and from 1100px `minmax(0,1fr) 430px` with the headline capped at `clamp(56px, 5.9vw, 88px)`. First cell is the copy block `relative max-w-[900px]`, left aligned; second cell is the product visual `hv-visual` (fades up with the paragraph, `0.9s ease 0.2s`).
- Content:
  - Eyebrow `flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/55`: a `<span class="h-px w-7 bg-white/30">` then "Independence planner".
  - Headline `<h1 class="mt-6 font-serif text-[52px] leading-[1.02] tracking-[-0.005em] md:text-[96px]">`: "Pin down the year " then `<em class="italic text-white/60">work turns optional.</em>`
  - Paragraph `mt-8 max-w-[480px] text-base font-light leading-[1.7] text-white/60`: "An honest freedom date built from numbers you control. Tweak a figure, weigh two paths, and watch how every decision moves the finish line."
  - Button `mt-12 inline-flex h-[52px] w-full items-center justify-center rounded-[4px] bg-white px-9 text-base font-semibold text-navy transition-opacity duration-200 hover:opacity-85 md:w-auto` linking to `#calculator`: "See my date".
  - Notes `mt-5 space-y-0.5 text-[12px] leading-[1.6] text-white/45`, two lines: "Set up a private workspace in about two minutes. No planner sign-off needed." / "Your figures stay yours—never passed to an advisor, bank or broker."
  - Stat row under the notes (`hv-stats`, fades up with the notes): three items split by hairlines — "2 min" / "to your first date", "2 paths" / "compared side by side", "0 figures" / "shared with anyone" (value in Playfair 30px, label 12px white/50).
  - Product visual `hv-visual` (`aria-hidden`, 430:540 box): a slow-rotating dotted orbit with concentric rings and a four-point star behind three glass cards — the main "Freedom date" card (green "On track" chip, SEP 2042 in Playfair 46px, a growth curve that draws in over 1.8s up to a dashed "Target $1.92M" line with a pulsing end dot, a 16% progress bar and "$310k of $1.92M"); a floating "Two paths" card top-right (Current plan SEP 2042 vs Save $8k more a year MAR 2039, "3 yrs 6 mo sooner" in mint); a floating "Drawdown rate 3.75%" card bottom-left with a 10-bar gauge (first six lit). The two small cards bob 8px (7s / 8s). Below 640px the main card drops to 27% so the top card does not cover the date, and the rate card hangs 64px below the box. Use this exact markup (in App.tsx the same structure as JSX, every string through `t()`):

```html
    <div class="fu5 hv-stats">
      <div class="hv-stat"><b>2 min</b><span>to your first date</span></div>
      <div class="hv-stat"><b>2 paths</b><span>compared side by side</span></div>
      <div class="hv-stat"><b>0 figures</b><span>shared with anyone</span></div>
    </div>
  <div class="fu3 hv-visual" aria-hidden="true">
    <svg class="hv-orbit" viewBox="0 0 400 400" fill="none" aria-hidden="true"><g class="hv-spin"><circle cx="200" cy="200" r="190" stroke="currentColor" stroke-dasharray="2 6"/><circle cx="390" cy="200" r="3" fill="#a9b0e6"/></g><circle cx="200" cy="200" r="140" stroke="currentColor"/><circle cx="200" cy="200" r="92" stroke="currentColor" opacity="0.6"/><path d="M200 168 L206 194 L232 200 L206 206 L200 232 L194 206 L168 200 L194 194 Z" fill="rgba(169,176,230,0.18)"/></svg>
    <div class="hv-card hv-main">
      <div class="hv-row"><p class="hv-label">Freedom date</p><span class="hv-chip">On track</span></div>
      <p class="hv-date"><span>SEP</span> 2042</p>
      <p class="hv-sub">15 years, 10 months to go</p>
      <svg class="hv-chart" viewBox="0 0 300 108" preserveAspectRatio="none" fill="none">
        <defs><linearGradient id="hvFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c2ff" stop-opacity="0.32"/><stop offset="1" stop-color="#b9c2ff" stop-opacity="0"/></linearGradient></defs>
        <line x1="0" y1="14" x2="300" y2="14" stroke="rgba(255,255,255,0.28)" stroke-dasharray="4 5"/>
        <text x="0" y="9" fill="rgba(255,255,255,0.5)" font-size="9" font-family="JetBrains Mono, monospace">Target $1.92M</text>
        <path d="M4 98 C40 96 70 92 100 86 C130 80 150 70 175 60 C205 48 230 34 255 24 C270 18 282 16 292 14 L292 108 L4 108 Z" fill="url(#hvFill)"/>
        <path class="hv-line" d="M4 98 C40 96 70 92 100 86 C130 80 150 70 175 60 C205 48 230 34 255 24 C270 18 282 16 292 14" stroke="#b9c2ff" stroke-width="2" stroke-linecap="round"/>
        <circle class="hv-pulse" cx="292" cy="14" r="4" fill="#b9c2ff"/><circle cx="292" cy="14" r="4" fill="#ffffff"/>
      </svg>
      <div class="hv-row" style="margin-top:14px"><p class="hv-label">Progress to target</p><p style="font-size:12px;font-weight:600">16%</p></div>
      <div class="hv-bar"><i></i></div>
      <p class="hv-sub">$310k of $1.92M</p>
    </div>
    <div class="hv-card hv-paths">
      <p class="hv-label">Two paths</p>
      <div class="hv-path"><span>Current plan</span><strong><span>SEP</span> 2042</strong></div>
      <div class="hv-path alt"><span>Save $8k more a year</span><strong><span>MAR</span> 2039</strong></div>
      <p class="hv-gain">3 yrs 6 mo sooner</p>
    </div>
    <div class="hv-card hv-rate">
      <div class="hv-row"><p class="hv-label">Drawdown rate</p><p style="font-size:13px;font-weight:600">3.75%</p></div>
      <div class="hv-gauge"><i class="on" style="height:30%"></i><i class="on" style="height:42%"></i><i class="on" style="height:55%"></i><i class="on" style="height:68%"></i><i class="on" style="height:80%"></i><i class="on" style="height:92%"></i><i style="height:100%"></i><i style="height:86%"></i><i style="height:70%"></i><i style="height:56%"></i></div>
      <p class="hv-sub">Within the safe range</p>
    </div>
  </div>
```

7. The Method (`<section id="method">`):
- Container: `bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]`
- Animation: none (no entrance, no scroll reveal, no hover).
- Layout: header `max-w-[640px]`, then the card grid `mt-14 grid gap-4 md:grid-cols-3`.
- Content:
  - Eyebrow `flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-indigo` with a `h-px w-7 bg-indigo` line: "The method".
  - Heading `<h2 class="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">`: "Three numbers." then `<br>` and `<em class="italic text-mist">One honest plan.</em>`
  - Three cards, each `flex flex-col rounded-2xl border border-white/[0.12] p-8 text-white` with an inline background: card 1 `linear-gradient(145deg, #28335f 0%, #1a2347 100%)`, card 2 `linear-gradient(145deg, #1f4556 0%, #182844 100%)`, card 3 `linear-gradient(145deg, #34325f 0%, #211f46 100%)`. Inside each, in order: a step label `flex items-center gap-3 text-[11px] tracking-[0.12em] text-white/70` (a `h-px w-6 bg-white/40` line then "01" / "02" / "03"); a mini screen `mt-8 rounded-[10px] border border-white/[0.12] p-4`; the title `<h3 class="mt-7 font-serif text-[30px] leading-[1.05] tracking-[-0.035em]">`; the text `mt-8 text-[15px] font-light leading-[1.6] text-white/75`.
  - Card 1 mini screen: label "Where you stand" (`text-[10px] font-medium text-white/70`), then `mt-3 grid grid-cols-2 gap-2.5` with two tiles `rounded-md bg-white/[0.08] px-2.5 py-2`, each a caption (`ui-caption text-[8px] text-white/55`) and a value (`mt-1 text-[13px] font-semibold`): "Invested today" / "$310k", "Saved per year" / "$44k". Title "Start from today." Text "Add what you've invested, what you spend each year and what you put aside. Nothing is tucked out of view."
  - Card 2 mini screen: row `flex items-baseline justify-between` with "Growth curve" (`text-[10px] font-medium text-white/70`) and "6.0% growth" (`text-[12px] font-semibold`); below it this exact SVG (`mt-2 h-[70px] w-full`, `viewBox="0 0 300 70" preserveAspectRatio="none"`): `<path d="M20 62 C60 60 80 58 105 57 C130 56 140 46 160 44 C180 42 190 47 205 40 C225 30 235 24 250 22 C262 21 270 20 280 20 L280 70 L20 70 Z" fill="rgba(185,194,255,0.18)"/><path d="M20 62 C60 60 80 58 105 57 C130 56 140 46 160 44 C180 42 190 47 205 40 C225 30 235 24 250 22 C262 21 270 20 280 20" fill="none" stroke="#b9c2ff" stroke-width="2"/>`. Title "Pick your assumptions." Text "Set growth and drawdown rates, then line up the routes they open—every formula stays on the table."
  - Card 3 mini screen: "Freedom year" (`text-[10px] font-medium text-white/70`), then a row `mt-2 grid grid-cols-[auto_1fr] items-end gap-4` holding the date `text-[24px] font-bold leading-[0.85] tracking-[-0.02em]` (two block lines "SEP" and "2042") and "15 years, 10 months to go" (`ui-caption text-[8px] text-white/55`). Title "Plan the next step." Text "See your date, the figure that unlocks it, and a plan to return to whenever life or markets shift."

8. The Calculator (`<section id="calculator">`):
- Container: `bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]`
- Animation: no entrance or scroll reveal. The sliders are live: every change recomputes the right column instantly (no transition). Button hover `hover:opacity-85` with `transition-opacity duration-200`.
- Layout: `grid gap-14 lg:grid-cols-[424px_1fr]` — inputs left, results right.
- Content (left column):
  - Eyebrow (the Method eyebrow classes): "Try it live".
  - Heading `<h2 class="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">`: "Set your numbers." `<br>` `<em class="italic text-mist">See the year land.</em>`
  - Paragraph `mt-5 max-w-[320px] text-[14px] leading-[1.65] text-slate`: "Move any slider and compare outcomes. Results refresh on the spot, with every input and output in plain sight."
  - Five sliders in `mt-10 space-y-5`. Each: a row `flex items-baseline justify-between` with the label (`text-[11px] font-medium uppercase tracking-[0.14em] text-slate`) and the live value (`text-[16px] font-semibold text-indigo`), then `<input type="range" class="fi-range mt-2">` with `style="--p: <percent>%"`. Exact settings (label · min · max · step · default · value format):
    - "Current investments" · 0 · 2,000,000 · 10,000 · 310,000 · `$310K`
    - "Yearly spending (goal)" · 20,000 · 250,000 · 1,000 · 72,000 · `$72K`
    - "Yearly savings" · 0 · 200,000 · 1,000 · 44,000 · `$44K`
    - "Assumed annual growth" · 1 · 12 · 0.1 · 6.0 · `6.0%`
    - "Drawdown rate" · 2.5 · 6 · 0.05 · 3.75 · `3.75%`
  - Disclaimer `mt-10 text-[12px] leading-[1.6] text-haze`: "For illustration only—not financial advice. Assumes steady nominal growth and reflects only the figures you enter."
- Content (right column, `space-y-5`):
  - Stat strip `grid overflow-hidden rounded-[10px] border border-line bg-white sm:grid-cols-3`; cells `px-5 py-6` with a label (`text-[10px] font-medium uppercase tracking-[0.16em] text-mist`) and a value (`mt-2 text-[22px] font-semibold text-indigo`). Cells: "Your target" → target formatted `$1,920,000`; "Your year" → `SEP 2042` (this middle cell is `bg-indigo` with label `text-white/60` and value `text-white`); "Time to go" → `15y 10m`.
  - Progress card `rounded-[10px] border border-line bg-white p-6`: row `flex items-baseline justify-between` with "Progress to target" (label classes) and `16.1%` (`text-[14px] font-semibold text-indigo`); track `mt-4 h-1.5 overflow-hidden rounded-full bg-[#edeef4]` with a `h-full rounded-full bg-indigo` fill at the percentage width; row `mt-2 flex justify-between font-mono text-[10px] text-mist` with `$310k today` and `$1.92M target`.
  - Chart card `rounded-[10px] border border-line bg-white p-5`: header row with "Projection" (label classes) and "From your assumptions" (`text-[12px] text-mist`), then an inline SVG `mt-4 w-full`, `viewBox="0 0 760 270"`: plot area x 64→736, y 20→236. Five horizontal grid lines `stroke="#e4e6ef"` at 0 / 25 / 50 / 75 / 100% of `yMax = target × 1.1`, labelled at x 52 (`text-anchor="end"`, `font-size="11"`, `fill="#9aa0ba"`) as `$X.XM`. Four year labels under the axis at y 258 (first year, two evenly spaced, final year; same font). The balance curve: start at today's investments and add `savings / 12` each month after growing by `(1 + growth)^(1/12) − 1`, until the balance reaches `target = spending ÷ drawdown rate` (cap 50 years); draw it as a polyline path `stroke="#1e264c" stroke-width="2.5" fill="none"` over an area path filled with a vertical gradient `#1e264c` opacity 0.14 → 0. A dashed target line `stroke="#9aa0ba" stroke-dasharray="3 4"` at the target value, the text `TARGET · $1.92M` (`font-size="11" font-weight="600" letter-spacing="1" fill="#1e264c"`, `text-anchor="end"`, 10px above the line at the right edge), a dotted vertical line `stroke="#0e9f5e" stroke-dasharray="2 3"` at the end point, an end dot `r="6" fill="#ffffff" stroke="#0e9f5e" stroke-width="2.5"`, and a green badge (`rect rx="3" fill="#0e9f5e"`, 132×22, right-aligned to the end point, 14px below the target line) reading `FREEDOM · SEP 2042` (`font-size="11" font-weight="700" fill="#ffffff"`).
  - Button `flex h-[52px] w-full items-center justify-center rounded-[4px] bg-navy text-base font-semibold text-white transition-opacity duration-200 hover:opacity-85`: "See my date".
  - Months start counting from November 2026. Month labels are upper-case three-letter English (`JAN` … `DEC`).

9. The Features (`<section id="features">`):
- Container: `bg-ink px-5 py-20 text-white md:px-14 md:py-[120px]`
- Animation: none (no entrance, no scroll reveal, no card hover).
- Layout: header `max-w-[640px]`; grid `mt-14 grid gap-4 md:grid-cols-2`; then a full-width CTA band `mt-4`; then a disclaimer.
- Content:
  - Eyebrow `flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/60` with a `h-px w-6 bg-white/30` line: "Made for the long game".
  - Heading `<h2 class="mt-5 font-serif text-[40px] leading-[1.05] tracking-[-0.02em] md:text-[64px]">`: "Look past" `<br>` `<em class="italic text-lavender">your freedom date.</em>`
  - Paragraph `mt-5 max-w-[520px] text-[17px] font-light leading-[1.6] text-white/70`: "Follow the trend, test the decisions ahead of you, and see how retirement income might hold up for decades."
  - Four cards `flex flex-col rounded-2xl border border-white/10 p-8` with inline backgrounds: 1 `linear-gradient(125deg, #2e3a75 0%, #1d254d 58%, #182044 100%)`, 2 `linear-gradient(145deg, #1f4556 0%, #182844 100%)`, 3 `linear-gradient(145deg, #34325f 0%, #211f46 100%)`, 4 `linear-gradient(145deg, #1e4a45 0%, #17303a 100%)`. Inside each: a label `flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/65` with a `h-px w-6 bg-white/40` line; title `<h3 class="mt-5 max-w-[380px] font-serif text-[30px] leading-[1.02] tracking-[-0.035em] md:text-[39px]">`; text `mt-5 max-w-[380px] text-[14px] font-light leading-[1.6] text-white/70`; then a light screen `mt-10 rounded-[10px] bg-panel p-5 text-indigo shadow-[0_22px_50px_rgba(3,8,29,0.24)]` (cards 1 and 3 push it to the bottom with `mt-auto` on a wrapper `pt-10`).
  - Card 1 — label "What-if planner", title "Try the paths you're weighing.", text "Set your current course beside the moves you're considering—saving harder, stopping earlier—without losing the original plan." Screen: tabs row `flex gap-5 border-b border-line pb-3 text-[11px]` with "Current plan" (`font-semibold`) and "What-if" (`text-mist`); then `mt-3 space-y-2.5` with two rows `flex items-center gap-3 rounded-lg border border-line bg-white px-4 py-3` (second row `bg-[#eef0fb] border-[#ced2e0]`): a `size-1.5 rounded-full` dot (`bg-[#4b5fc0]` / `bg-positive`), a text stack (caption `text-[9px] text-mist`, value `text-[11px] font-semibold`) and a right figure `ml-auto text-[12px] font-semibold`: "Baseline" / "Today's course" / "2040"; "Stop by 2036" / "Monthly saving needed" / "$1,140".
  - Card 2 — label "Wealth timeline", title "Watch your net worth climb.", text "Record balances over time and follow the holdings, debts and long-run trend behind your figure." Screen: "Net worth" (`text-[10px] text-mist`), "$318,900" (`mt-1 text-[22px] font-bold tracking-[-0.02em]`), "+7.2% over 12 months" (`mt-1 text-[10px] text-positive`), then this exact SVG (`mt-4 h-[160px] w-full`, `viewBox="0 0 560 160" preserveAspectRatio="none"`): `<g stroke="#e4e6ef"><line x1="0" y1="30" x2="560" y2="30"/><line x1="0" y1="80" x2="560" y2="80"/><line x1="0" y1="130" x2="560" y2="130"/></g><path d="M0 136 C40 130 70 122 110 120 C140 118 150 122 180 112 C220 98 240 96 270 99 C300 102 320 80 350 74 C380 68 390 80 410 66 C440 44 460 42 480 44 C500 46 520 30 560 12 L560 160 L0 160 Z" fill="#e3e5f6"/><path d="M0 136 C40 130 70 122 110 120 C140 118 150 122 180 112 C220 98 240 96 270 99 C300 102 320 80 350 74 C380 68 390 80 410 66 C440 44 460 42 480 44 C500 46 520 30 560 12" fill="none" stroke="#5563c7" stroke-width="3.5"/>`.
  - Card 3 — label "Drawdown runway", title "Plan past the first year off.", text "Map withdrawals, portfolio balance and income across retirement—not only the moment you cross the line." Screen: row `flex items-baseline justify-between` with "Expected drawdown runway" (`text-[10px] text-mist`) and "38+ years" (`text-[17px] font-bold`); track `mt-3 h-2 rounded-full bg-[#e4e6ef]` with fill `h-full w-[88%] rounded-full bg-gradient-to-r from-[#5563c7] to-[#7f9bd6]`; row `mt-2 flex justify-between text-[9px] text-mist` "First year off" / "Long horizon"; divider `my-4 h-px bg-line`; row `flex justify-between text-[10px]` "Income mix" (`text-mist`) / "Withdrawals + pension" (`font-semibold`).
  - Card 4 — label "Public pension", title "See the whole retirement picture.", text "Fold an estimate of state pension income into your freedom math and your retirement cash-flow view." Screen: "Retirement income mix" (`text-[10px] text-mist`), a stacked bar `mt-4 flex h-[76px] overflow-hidden rounded-lg` of three blocks `w-[58%] bg-[#4b5fc0]`, `w-[25%] bg-[#7f9bd6]`, `flex-1 bg-[#55a986]`, then a legend `mt-3 flex gap-4 text-[9px] text-mist` with `size-1.5 rounded-full` dots: "Portfolio withdrawals" (`bg-[#4b5fc0]`), "State pension estimate" (`bg-[#55a986]`).
  - CTA band `flex flex-col gap-6 rounded-2xl border border-white/[0.12] bg-band px-6 py-7 md:flex-row md:items-center md:justify-between md:px-9 md:py-[34px]`: eyebrow (feature-label classes) "Plan backwards…", title `<h3 class="mt-2 font-serif text-[26px] leading-[1.1] tracking-[-0.03em] md:text-[34px]">` "Turn a target year into a saving plan.", text `mt-2 text-[14px] font-light text-white/70` "Pick the age or year you care about, then see what you'd need to set aside each month to reach it.", and the button `inline-flex h-[52px] shrink-0 items-center justify-center rounded-[4px] bg-white px-9 text-base font-semibold text-navy transition-opacity duration-200 hover:opacity-85`: "See my date".
  - Disclaimer `mt-6 max-w-[520px] text-[11px] leading-[1.6] text-white/80`: "Planning illustrations only. Pension estimates are not financial advice or a promise of future income."

10. The FAQ (`<section id="faq">`):
- Container: `bg-paper px-5 py-20 text-ink md:px-14 md:py-[120px]`
- Animation: none on scroll; the disclosure triangle rotates 90° when an item opens (`transition-transform duration-200`).
- Layout: `mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[368px_1fr] lg:gap-[72px]`.
- Content:
  - Left: eyebrow (Method eyebrow classes) "FAQ"; heading `<h2 class="mt-5 font-serif text-[36px] leading-[1.1] md:text-[48px]">` "Straight answers before you run the numbers."
  - Right `space-y-[15px]`: five native `<details class="group rounded-[10px] border border-line bg-white px-5">`, each `<summary class="flex cursor-pointer list-none items-center gap-3 py-[18px] text-base font-semibold text-indigo [&::-webkit-details-marker]:hidden">` starting with a 9px triangle SVG (`<svg viewBox="0 0 10 10" class="size-[9px] shrink-0 transition-transform duration-200 group-open:rotate-90"><path d="M1 0 L9 5 L1 10 Z" fill="currentColor"/></svg>`), and an answer `<p class="pb-5 pl-[21px] text-[14px] leading-[1.7] text-slate">`:
    - "Does Farlight link to my bank?" — "No. You type in the balances yourself, so no login details are stored and nothing syncs in the background."
    - "Is Farlight giving financial advice?" — "No. It is a planning tool that shows the arithmetic behind your inputs. Talk to a licensed adviser before acting on any result."
    - "Who is Farlight built for?" — "Anyone saving toward the point where investments cover living costs, from first-year savers to people a few years out."
    - "How is a freedom date worked out?" — "Your target is yearly spending divided by your drawdown rate. We grow today's balance and savings at your assumed rate until it reaches that figure."
    - "What counts as invested assets?" — "Money you hold for the long term and could draw on later: brokerage and retirement accounts, index funds and similar holdings."

11. The Closing CTA (`<section>`) and Footer (`<footer>`):
- CTA container: `relative overflow-hidden bg-navy px-5 py-24 text-center md:px-14 md:py-[140px]` plus the class `cta-rings` on the same `<section>`. Animation: none besides button hover. Layout: `relative mx-auto max-w-[460px]`. Content: heading `<h2 class="font-serif text-[48px] leading-[1.03] md:text-[80px]">` "Swap the guesswork for a date."; button `mt-8 inline-flex h-[52px] items-center justify-center rounded-[4px] bg-white px-9 text-base font-semibold text-navy transition-opacity duration-200 hover:opacity-85` "See my date"; notes `mt-5 space-y-0.5 text-[12px] leading-[1.6] text-white/45` with the two hero note lines.
- Footer container: `border-t border-white/10 bg-navy px-5 py-10 md:px-14`; layout `flex flex-col gap-6 md:flex-row md:items-center md:justify-between`; content: the logo SVG (`size-[22px]`) + "FARLIGHT" (`text-[16px] wordmark font-semibold tracking-[0.22em]`) in `flex items-center gap-2 text-white/45`; "© 2026 Farlight. Freedom, plotted in plain sight." (`text-[12px] text-white/45`); links `flex flex-wrap items-center gap-5 text-[12px] text-white/85` — "About", "Journal", "Privacy", "Terms", "Contact" (each `transition-colors duration-200 hover:text-white`) and a lucide `Linkedin size={18}` icon link with `aria-label="LinkedIn"`.

12. Language (EN / 中文):
- The page defaults to English. The switch sits in the navigation right group at every width: a `role="group" aria-label="Language"` wrapper `flex overflow-hidden rounded-[4px] border border-white/20` holding `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`, each `h-7 px-2.5 text-[12px] font-semibold leading-none transition-colors duration-200`; the active one is `bg-white text-navy` with `aria-pressed="true"`, the inactive one `text-white/55 hover:text-white`.
- Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep a `LangContext` with `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every static string goes through `t()`. Brand name Farlight, LinkedIn and the money figures stay as written.
- Live calculator strings are formatted by language: month `SEP 2042` → `2042 年 9 月`; time to go `15y 10m` → `15 年 10 个月`; `$310k today` → `今天 $310k`; `$1.92M target` → `目标 $1.92M`; `TARGET · $1.92M` → `目标 · $1.92M`; `FREEDOM · SEP 2042` → `自由 · 2042 年 9 月`.
- The Chinese dictionary must be exactly this:
```json
{
  "Farlight · Financial Independence Date Planner": "Farlight · 财务自由日期规划",
  "How it works": "运作方式",
  "Calculator": "计算器",
  "Features": "功能",
  "Sign in": "登录",
  "See my date": "算出我的日期",
  "Open menu": "打开菜单",
  "Language": "语言",
  "Independence planner": "财务自由规划",
  "2 min": "2 分钟",
  "to your first date": "算出第一个日期",
  "2 paths": "2 条路线",
  "compared side by side": "并排对比",
  "0 figures": "0 条数据",
  "shared with anyone": "外传给任何人",
  "Freedom date": "自由日期",
  "On track": "进度正常",
  "Target $1.92M": "目标 192 万美元",
  "$310k of $1.92M": "31 万 / 192 万美元",
  "Two paths": "两条路线",
  "Save $8k more a year": "每年多存 8 千美元",
  "MAR": "3 月",
  "3 yrs 6 mo sooner": "提前 3 年 6 个月",
  "Within the safe range": "处在稳健区间",
  "Pin down the year": "算准那一年：",
  "work turns optional.": "工作从此变成可选项。",
  "An honest freedom date built from numbers you control. Tweak a figure, weigh two paths, and watch how every decision moves the finish line.": "一个诚实的自由日期，完全由你掌握的数字算出。改一个数、比两条路，看清每个决定怎样推动终点线。",
  "Set up a private workspace in about two minutes. No planner sign-off needed.": "大约两分钟建好私人工作台，无需理财顾问审批。",
  "Your figures stay yours—never passed to an advisor, bank or broker.": "你的数字只属于你——不会交给顾问、银行或券商。",
  "The method": "方法",
  "Three numbers.": "三个数字，",
  "One honest plan.": "一份诚实的计划。",
  "Where you stand": "你的起点",
  "Invested today": "已投资金额",
  "Saved per year": "每年储蓄",
  "Start from today.": "从今天出发。",
  "Add what you've invested, what you spend each year and what you put aside. Nothing is tucked out of view.": "填入已投资的金额、每年的开销和储蓄额。每一项都摆在明处。",
  "Growth curve": "增长曲线",
  "6.0% growth": "年增长 6.0%",
  "Pick your assumptions.": "选定你的假设。",
  "Set growth and drawdown rates, then line up the routes they open—every formula stays on the table.": "设定增长率和提取率，把它们带来的路径并排比较——每条公式都摊开给你看。",
  "Freedom year": "自由之年",
  "SEP": "9 月",
  "15 years, 10 months to go": "还有 15 年 10 个月",
  "Plan the next step.": "规划下一步。",
  "See your date, the figure that unlocks it, and a plan to return to whenever life or markets shift.": "看到你的日期、解锁它的那个数字，以及一份生活或市场变化时随时可以回看的计划。",
  "Try it live": "现场试算",
  "Set your numbers.": "输入你的数字，",
  "See the year land.": "看着日期浮现。",
  "Move any slider and compare outcomes. Results refresh on the spot, with every input and output in plain sight.": "拖动任意滑块，比较不同结果。数字即时刷新，每项输入和结果都一目了然。",
  "Current investments": "当前投资",
  "Yearly spending (goal)": "每年开销（目标）",
  "Yearly savings": "每年储蓄",
  "Assumed annual growth": "假设年增长率",
  "Drawdown rate": "提取率",
  "For illustration only—not financial advice. Assumes steady nominal growth and reflects only the figures you enter.": "仅作示意，不构成理财建议。模型假设名义增长率恒定，只反映你输入的数字。",
  "Your target": "你的目标",
  "Your year": "你的年份",
  "Time to go": "剩余时间",
  "Progress to target": "目标进度",
  "Projection": "走势预测",
  "From your assumptions": "基于你的假设",
  "Made for the long game": "为长远打算",
  "Look past": "看得比",
  "your freedom date.": "自由日期更远。",
  "Follow the trend, test the decisions ahead of you, and see how retirement income might hold up for decades.": "跟踪趋势，检验眼前的决定，看看退休收入能否撑过几十年。",
  "What-if planner": "假设规划",
  "Try the paths you're weighing.": "试走你正在权衡的路。",
  "Set your current course beside the moves you're considering—saving harder, stopping earlier—without losing the original plan.": "把当前路线和你考虑中的选择放在一起——多存一点、早点停下——原计划始终保留。",
  "Current plan": "当前计划",
  "What-if": "假设方案",
  "Baseline": "基准",
  "Today's course": "现在的路线",
  "Stop by 2036": "2036 年前停工",
  "Monthly saving needed": "每月需储蓄",
  "Wealth timeline": "资产时间线",
  "Watch your net worth climb.": "看着净资产一路向上。",
  "Record balances over time and follow the holdings, debts and long-run trend behind your figure.": "定期记录余额，追踪数字背后的持仓、负债和长期走势。",
  "Net worth": "净资产",
  "+7.2% over 12 months": "近 12 个月 +7.2%",
  "Drawdown runway": "提取跑道",
  "Plan past the first year off.": "规划退休第一年之后。",
  "Map withdrawals, portfolio balance and income across retirement—not only the moment you cross the line.": "铺开整个退休期的提取额、组合余额和收入——不只是越过终点线的那一刻。",
  "Expected drawdown runway": "预计可提取年限",
  "38+ years": "38 年以上",
  "First year off": "退休第一年",
  "Long horizon": "长期视角",
  "Income mix": "收入构成",
  "Withdrawals + pension": "提取 + 养老金",
  "Public pension": "公共养老金",
  "See the whole retirement picture.": "看清完整的退休图景。",
  "Fold an estimate of state pension income into your freedom math and your retirement cash-flow view.": "把国家养老金的估算并入你的自由测算和退休现金流视图。",
  "Retirement income mix": "退休收入构成",
  "Portfolio withdrawals": "组合提取",
  "State pension estimate": "国家养老金估算",
  "Plan backwards…": "倒推规划…",
  "Turn a target year into a saving plan.": "把目标年份变成储蓄计划。",
  "Pick the age or year you care about, then see what you'd need to set aside each month to reach it.": "选一个你在意的年龄或年份，看看每月要存多少才能按时到达。",
  "Planning illustrations only. Pension estimates are not financial advice or a promise of future income.": "以上仅为规划示意。养老金估算不构成理财建议，也不保证未来收入。",
  "FAQ": "常见问题",
  "Straight answers before you run the numbers.": "开算之前，先把问题讲清楚。",
  "Does Farlight link to my bank?": "Farlight 会连接我的银行账户吗？",
  "No. You type in the balances yourself, so no login details are stored and nothing syncs in the background.": "不会。余额由你自己填写，不保存任何登录信息，也不会在后台同步。",
  "Is Farlight giving financial advice?": "Farlight 提供理财建议吗？",
  "No. It is a planning tool that shows the arithmetic behind your inputs. Talk to a licensed adviser before acting on any result.": "不提供。它是规划工具，只展示你输入背后的算式。依据结果行动前，请先咨询持牌顾问。",
  "Who is Farlight built for?": "Farlight 适合谁？",
  "Anyone saving toward the point where investments cover living costs, from first-year savers to people a few years out.": "适合所有为「投资收益覆盖生活开销」而储蓄的人，无论刚起步还是只差几年。",
  "How is a freedom date worked out?": "自由日期是怎么算出来的？",
  "Your target is yearly spending divided by your drawdown rate. We grow today's balance and savings at your assumed rate until it reaches that figure.": "目标金额等于每年开销除以提取率。我们按你假设的增长率滚动今天的余额和储蓄，直到达到这个数字。",
  "What counts as invested assets?": "哪些算作投资资产？",
  "Money you hold for the long term and could draw on later: brokerage and retirement accounts, index funds and similar holdings.": "你长期持有、日后可以动用的钱：证券账户、退休账户、指数基金及类似资产。",
  "Swap the guesswork for a date.": "告别猜测，拿到日期。",
  "© 2026 Farlight. Freedom, plotted in plain sight.": "© 2026 Farlight。把自由清楚地画出来。",
  "About": "关于",
  "Journal": "专栏",
  "Privacy": "隐私",
  "Terms": "条款",
  "Contact": "联系我们"
}
```

13. Responsive Notes:
- Below `md`: nav height 65px, links, "Sign in" and the CTA hide, the menu button and the language switch stay; hero headline `text-[52px]`, hero button full width; section padding `py-20`; all grids collapse to one column (stat strip below `sm`).
- Below `lg`: the calculator and FAQ stack (inputs above results, heading above questions).
- Respect `prefers-reduced-motion`: disable the fade-up animation.

14. Design Constraints (do not deviate):
- Use exactly these colors: #0d1b2e, #12172f, #1e264c, #3f476a, #6b7394, #9aa0ba, #f4f6f8, #f6f7fa, #e4e6ef, #2b3467, #0e9f5e, #a9b0e6, #ffffff, the card gradient stops listed above and the chart blues #4b5fc0 / #5563c7 / #7f9bd6 / #55a986 / #b9c2ff. Do not introduce another accent color; green #0e9f5e appears only on positive figures and the freedom badge.
- Headings are Playfair Display 400 only; emphasis is always the italic of the same face in a lighter tone (white/60, #6b7394 or #a9b0e6) — never bold, never colored gradients.
- Buttons are 4px-radius rectangles: white on navy, navy on paper; hover only lowers opacity to 0.85. No pill buttons, no outlines, no icons inside buttons.
- Shadows exist only on the light mini screens inside the feature cards (`0 22px 50px rgba(3,8,29,0.24)`); dark cards get depth from their gradient and a 1px white/10–12 border only.
- The only motion is the hero fade-up on load. Do not add scroll reveals, card hover lifts, parallax or looping animations.
- Do not use photos, illustrations or stock images; every product screen is HTML, CSS or inline SVG.
- Do not add sections, badges, icons or copy that are not listed above.
