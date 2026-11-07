Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a five-chapter annual report: flat full-bleed blue, a four-stripe "2026" hero, giant split-fill chapter numerals, line-art stats, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75,800&family=Plus+Jakarta+Sans:wght@300;400;500&family=Noto+Sans+SC:wght@400;500;700&display=swap`. Plus Jakarta Sans is the root `--font-sans` (Noto Sans SC is the Chinese fallback in the same stack); Archivo at `font-stretch: 75%` / weight 800 is only used for the chapter numerals and the closing "Thank / You".
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-sky: #009ff7;
  --color-mint: #5bd49c;
  --color-plum: #6d2884;
  --color-navy: #01345f;
  --color-coral: #f53f61;
  --color-blush: #f994a1;
  --color-amber: #ffa12c;
  --color-fog: #9fa6ac;
  --color-paper: #f6f6f7;
}
```

2. Custom CSS (append this exact CSS to `index.css`; it holds the numeral fills, the vertical labels, the loops and the Chinese overrides):
```css
html, body { overflow-x: clip; }
html { background: #f6f6f7; color: #ffffff; -webkit-font-smoothing: antialiased; }
body { background: #f6f6f7; margin: 0; }
.chnum { font-family: "Archivo", "Noto Sans SC", sans-serif; font-weight: 800; font-stretch: 75%; line-height: .78; letter-spacing: -0.02em; color: transparent; -webkit-background-clip: text; background-clip: text; user-select: none; display: inline-block; }
.fill-1 { background-image: repeating-linear-gradient(0deg, rgba(255,255,255,0) 0 26px, rgba(255,255,255,.55) 26px 28px), linear-gradient(162deg, #5bd49c 0 46%, #ffffff 46% 100%); }
.fill-2 { background-image: linear-gradient(138deg, #ffffff 0 36%, #f994a1 36% 58%, #f53f61 58% 100%); }
.fill-3 { background-image: linear-gradient(205deg, #5bd49c 0 30%, #ffffff 30% 100%); }
.fill-4 { background-image: linear-gradient(148deg, #01345f 0 68%, #ffffff 68% 100%); }
.fill-5 { background-image: linear-gradient(135deg, #ffffff 0 16%, #f53f61 16% 52%, #01345f 52% 100%); }
.hero-digit { position: absolute; font-weight: 500; line-height: 1; letter-spacing: -0.04em; color: #ffffff; font-size: 40vw; }
@media (min-width: 768px) { .hero-digit { font-size: 29vw; } }
.vlabel { writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; }
.stat { font-weight: 300; letter-spacing: -0.03em; line-height: .9; }
.chapter { background: var(--m); }
@media (min-width: 768px) { .chapter { background: transparent; } }
.ctl { font-size: 16px; font-weight: 500; line-height: 1; color: #ffffff; background: none; border: 0; padding: 6px; cursor: pointer; transition: opacity .3s ease-in-out; }
.ctl:hover { opacity: .7; }
.lang-btn { opacity: .55; }
.lang-btn[aria-pressed="true"] { opacity: 1; text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; }
@keyframes heartbeat { 0%, 40%, 100% { transform: scale(1); } 20% { transform: scale(1.18); } }
.beat { animation: heartbeat 2s ease infinite; transform-origin: center; }
@keyframes floaty { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
.float-1 { animation: floaty 3s ease-in-out infinite; }
.float-2 { animation: floaty 3.6s ease-in-out .4s infinite; }
.float-3 { animation: floaty 4.2s ease-in-out .8s infinite; }
@keyframes marker { 0% { transform: scale(.6); opacity: .9; } 100% { transform: scale(2.4); opacity: 0; } }
.marker { transform-box: fill-box; transform-origin: center; animation: marker 2s ease-out infinite; }
@keyframes rally { 0%, 100% { transform: translate(0, 0); } 25% { transform: translate(90px, -40px); } 50% { transform: translate(180px, 0); } 75% { transform: translate(90px, 30px); } }
.ball { animation: rally 2.4s ease-in-out infinite; }
.mock { transition: transform .3s ease-in-out; }
.mock:hover { transform: translateY(-10px); }
.thumb { transition: transform .3s ease-in-out; box-shadow: 0 2px 30px rgba(1,52,95,.2); }
.thumb:hover { transform: translateY(-8px); }
.fade-list { position: relative; background: transparent; }
.fade-list::before, .fade-list::after { content: ""; position: absolute; left: 0; right: 0; height: 90px; z-index: 1; pointer-events: none; }
.fade-list::before { top: 0; background: linear-gradient(#01345f 0%, rgba(1,52,95,0) 100%); }
.fade-list::after { bottom: 0; background: linear-gradient(rgba(1,52,95,0) 0%, #01345f 100%); }
.phone { clip-path: inset(0 round 34px); background: #ffffff; }
.menu { display: none; }
.menu.open { display: flex; }
.menu a { transition: color .3s ease-in-out; }
.menu a:hover { color: #5bd49c; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .zh-title { line-height: 1.3; }
html[lang="zh-CN"] .zh-copy { line-height: 1.55; }
@media (min-width: 768px) { html[lang="zh-CN"] .ty { font-size: 220px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Root: `<div className="relative overflow-x-clip font-sans">`. The `<body>` stays `#f6f6f7` (it never shows; every block paints its own color).
- No external images or videos anywhere. Every picture on the page is either inline SVG line art (white 1px strokes, small white or mint dots, concentric circles) or an HTML/CSS mock (phones, message cards, thumbnails, initial tiles). No photos.
- Children in this exact order: fixed corner controls, chapter menu overlay, Hero `<section>`, hero line-art overlay `<div>`, the blue canvas `<div>`, then `<main>` with the five chapters and the Thank-you section.
- Blue canvas: `<div className="absolute inset-x-0 bottom-0 top-[100svh] bg-sky md:top-[100vh]" aria-hidden="true" />` — one continuous `#009ff7` field behind every chapter on desktop.
- `<main className="relative z-[1] md:pt-[60px]">`.
- Each chapter is `<article id="ch{n}" className="chapter" style={{ "--m": color }}>`; `--m` is the chapter's full-bleed color on phones only (`.chapter` turns transparent from `md`): ch1 `#009ff7`, ch2 `#6d2884`, ch3 `#01345f`, ch4 `#5bd49c`, ch5 `#ffa12c`.
- Every chapter block except the case panels is a `<section className="relative mx-auto w-full max-w-[1300px] px-6 py-16 md:h-[740px] md:px-0 md:py-0">` with a bottom margin `md:mb-[160px]` (chapter openers use `md:h-[760px] md:mb-[140px]`). Inside, every element is in normal flow on phones and `md:absolute` with the pixel offsets given below on desktop. Do not use CSS grid anywhere.
- Shared type: paragraphs `zh-copy text-[18px] font-normal leading-[1.3] text-white md:text-[23px]`; small captions `zh-copy text-[16px] leading-[1.3] text-white md:text-[19px]`; big numbers use `.stat` (weight 300, `leading-[.9]`, `tracking -0.03em`); a `%` or `$` beside a number is `<span className="relative top-[0.18em] inline-block align-top text-[0.4em] leading-none">` with `ml-1` (after) or `mr-1` (before).

4. Content Wrapper / Animation rules:
- No entrance animations and no scroll-reveal animations anywhere (the page is static on load; do not use `whileInView`).
- Only these loops exist: `.beat` (heart, 2s), `.float-1/2/3` (floating digits and idea cards), `.marker` (pulsing rings on line-art pins), `.ball` (table-tennis rally). All are in section 2's CSS and switch off under `prefers-reduced-motion`.
- Hover: every link and button transitions over 0.3s ease-in-out — `.ctl` fades to 0.7 opacity, message mocks lift `translateY(-10px)` (`.mock`), thumbnails lift `translateY(-8px)` (`.thumb`), share tiles fade to `opacity-80`, the two filled buttons darken (`hover:bg-[#d92f50]` on coral, `hover:bg-[#02467f]` on navy).

5. Fixed corner controls (not a nav bar; there is no `<header>` or `<nav>` on the page):
- Top-left: `<button className="ctl fixed left-3 top-3 z-50" aria-label="Open chapters" aria-expanded>` with lucide `Menu` (`size={22}`); opens the chapter menu.
- Top-right: `<div className="fixed right-3 top-3 z-50 flex items-center gap-3">` holding the language switch (section 13) and `<button className="ctl" aria-label="Love this report" aria-pressed>` with lucide `Heart` (`size={22}`, class `beat`); clicking toggles `aria-pressed` and fills the heart (`fill="currentColor"`).

6. Chapter menu overlay:
- `<div role="dialog" aria-label="Chapters" className="fixed inset-0 z-[60] flex flex-col justify-center bg-navy px-8 md:px-[120px]">`, rendered only while open; Escape and any link close it.
- Close button `ctl absolute left-3 top-3` with lucide `X` (`size={22}`, `aria-label="Close chapters"`).
- Eyebrow `<p className="mb-8 text-[16px] font-medium uppercase tracking-[0.08em] text-mint">` "Chapters".
- `<ol className="space-y-4 text-[34px] font-medium uppercase leading-[1.1] text-white md:text-[50px]">` with links (`zh-title`, hover `text-mint` in 0.3s) to `#ch1`…`#ch5`: "1 Messaging", "2 Our customers", "3 The platform", "4 What kept us going", "5 What's next".

7. The Hero (`<section className="relative h-[100svh] min-h-[640px] overflow-hidden bg-sky md:h-[100vh]">`):
- Stripes: `absolute inset-0 flex` with four `flex-1` divs: `bg-sky`, `bg-mint`, `bg-plum`, `bg-navy`.
- Digits: a second `absolute inset-0 flex` with four `relative flex-1` cells, each holding one `.hero-digit` span (white, weight 500, `40vw` on phones, `29vw` from `md`) with a hard colored offset shadow:
  - "2" `left-[8%] top-[22%] md:top-[-2%]`, `text-shadow: -0.05em 0.035em 0 #5bd49c`
  - "0" `left-[-6%] top-[30%] md:left-[2%] md:top-[9%]`, `text-shadow: 0.05em 0.04em 0 #6d2884`
  - "2" `left-[-4%] top-[40%] md:left-[4%] md:top-[24%]`, `text-shadow: -0.05em 0.04em 0 #01345f`
  - "6" `left-[-14%] top-[27%] md:left-[-6%] md:top-[6%]`, `text-shadow: 0.05em 0.04em 0 #009ff7`
- Caption block `absolute bottom-10 left-6 z-10 max-w-[300px] md:bottom-14 md:left-10`:
  - `<h1 className="zh-title text-[44px] font-medium uppercase leading-[1.05] tracking-[-0.01em] text-white md:text-[56px]">` "Year in review"
  - `<p className="zh-copy mt-3 text-[18px] font-normal leading-[1.3] text-white md:text-[23px]">` "The Brightwire annual report, told in five short chapters."
- Animation: none (static). Hover: none.

8. Hero line-art overlay (sibling right after the hero): `<div className="pointer-events-none absolute inset-x-0 top-[52px] z-[5] h-[420px] md:h-[calc(100vh-105px)]" aria-hidden="true">` containing one SVG `viewBox="0 0 1440 795" preserveAspectRatio="xMidYMid slice"`, `stroke="#ffffff" fill="none"`:
  - concentric circles at (490,110) r 66/50/34/18, opacity .55, and a line (440,160)→(390,230)
  - two arcs `M760 30 A280 280 0 0 1 1010 470` and `M780 70 A240 240 0 0 1 980 440` (opacity .45) plus a short navy arc `M800 60 A250 250 0 0 1 870 110` (`stroke="#01345f" stroke-width="8"`)
  - three pins rising from the bottom edge: x 1135 → top 705, x 1278 → top 740, x 1385 → top 700, each with an `r=5` ring on top
  - ten white dots (r 2–4) at (75,235) (305,140) (420,320) (676,760) (935,230) (860,330) (1302,85) (805,580) (275,640) (630,400)

9. Chapter openers (one per chapter, same skeleton, `<section … md:mb-[140px] md:h-[760px]>`):
- Chapter-name label: `<p className="vlabel absolute bottom-6 right-2 text-[14px] uppercase tracking-[0.04em] md:bottom-[40px] md:left-[-48px] md:right-auto md:text-[16px]">` "{n} | {Name}", colored: ch1 `text-mint`, ch2 `text-blush`, ch3 `text-mint`, ch4 `text-navy`, ch5 `text-navy`.
- Numeral: `<div className="relative md:absolute md:top-[80px]" aria-hidden>` (`md:left-[150px]` ch1, `md:left-[110px]` ch2, `md:left-[120px]` ch3–5) holding `<span className="chnum fill-{n} text-[300px] md:text-[780px]">{n}</span>` plus one line-art SVG on top:
  - ch1: none (the pinstripes come from `.fill-1`)
  - ch2: `absolute left-[8%] top-[52%] h-[38%] w-[60%]`, viewBox 200×200, concentric circles at (70,130) r 60/42/24/8 and the arc `M120 20 A110 110 0 0 1 190 90`, white at .6 opacity
  - ch3: `absolute bottom-[4%] left-[2%] h-[30%] w-[50%]`, viewBox 200×160, three pins (x 30 top 60, x 90 top 100 with a navy-filled r 9 ring + pulsing `.marker` r 12, x 150 top 40)
  - ch4 (placed before the numeral): `absolute left-[10%] top-[-6%] h-[40%] w-[80%]`, viewBox 300×160, three nested arcs, white .7
  - ch5: `absolute left-[30%] top-[38%] h-[18%] w-[40%]`, viewBox 160×60, six small white circles (r 4–9)
- "Chapter {n} of 5": `vlabel absolute right-2 top-16 text-[14px] uppercase tracking-[0.04em] text-white md:right-auto md:top-[330px] md:text-[18px]` with `md:left-[470px]` (ch1), `md:left-[540px]` (ch2–4), `md:left-[60px] md:top-[120px]` (ch5).
- Text: `relative mt-10 pr-8 md:absolute md:left-[740px] md:top-[230px] md:mt-0 md:w-[330px] md:pr-0` with `<h2 className="zh-title text-[38px] font-medium uppercase leading-[0.92] tracking-[-0.01em] text-white md:text-[50px]">` and two paragraphs (`mt-5`):
  - ch1 "Messaging" / "In 2026, text and push messages kept their spot as the channel customers answer first." / "Three cheers for the humble notification!"
  - ch2 "Our customers" / "Our customers kept surprising us with how much they could say in so few words." / "They also gave “open rate” a whole new meaning."
  - ch3 "The platform" / "If there was a sharper way to send a message, our team went looking for it." / "Finding a free spot on the whiteboard was the hard part."
  - ch4 "What kept us going" / "We love the work, but it wasn't all heads down and headphones on." / "Some weeks the line between work and play got a little fuzzy."
  - ch5 "What's next" / "Last but never least, here's where we're headed." / "If anyone finds the crystal ball, please return it to reception."
- Animation: none. Hover: none.

10. Chapter 1 blocks (after the opener):
- 1A · Return (`md:h-[740px] md:mb-[160px]`):
  - Line art `relative h-[300px] md:absolute md:left-[60px] md:top-[20px] md:h-[680px] md:w-[560px]`, SVG viewBox 560×680: white rings at (150,130) r 88, (360,330) r 114, (150,530) r 132 joined by lines (200,170)→(300,250) and (310,430)→(220,500); inside each, three mint rings at .35 opacity (r 66/44/22, 86/58/30, 100/68/36); white 18px labels "2024" (150,28), "2025" (380,200), "2026" (115,384); four mint dots.
  - Text `relative mt-8 md:absolute md:left-[910px] md:top-[230px] md:mt-0 md:w-[340px]`: `.stat text-[88px] text-white md:text-[120px]` "$" (prefix span) + "52"; paragraphs "Returned for every dollar sent, up from $41 in 2025." (`mt-5`) and "We'd frame that number if it weren't already on the wall." (`mt-4`).
- 1B · Mobile (`md:h-[740px] md:mb-[160px]`):
  - Text `relative md:absolute md:left-[0px] md:top-[200px] md:w-[320px]`: paragraph "Phones never left our pockets. In 2026, mobile open rates reached", then `.stat mt-4 text-[88px] md:text-[130px]` "71" + "%" suffix span.
  - Phones `relative mt-10 h-[460px] md:absolute md:left-[620px] md:top-[40px] md:mt-0 md:h-[680px] md:w-[600px]`. Phones are white `.phone` boxes (rounded by `clip-path: inset(0 round 34px)`, never `border-radius`):
    - Small phone `absolute bottom-[110px] left-0 md:bottom-[150px] md:left-[40px]`, `h-[300px] w-[150px] px-[10px] pt-[34px]`; screen `h-[226px] bg-[#f6f6f7] p-2`: "The Daily Loop" (`text-[8px] font-medium uppercase tracking-[0.08em] text-fog`), a `h-[96px] bg-navy` block, "Your morning briefing" (`text-[9px] font-medium text-navy`), "Five stories, two minutes, zero noise before coffee." (`text-[7px] text-fog`), a `h-[14px] w-[64px] bg-coral` bar. Caption below `mt-2 text-center text-[11px] uppercase text-white`: "24% opened" / "on tablet".
    - Large phone `absolute bottom-[40px] left-[170px] md:bottom-[30px] md:left-[260px]`, `h-[420px] w-[200px] px-[12px] pt-[44px] md:h-[560px] md:w-[270px] md:px-[14px] md:pt-[56px]`; screen `h-[320px] bg-[#f6f6f7] p-3 md:h-[440px]`: "Northfield Supply" (`text-[11px] uppercase tracking-[0.12em] text-fog`), a `bg-blush` promo (`h-[150px] md:h-[220px]`, centered) with "Spring drop" (white 13px uppercase), "25% off" (`text-[34px] md:text-[44px] text-coral`), "Linen shirts" (white 12px uppercase); a row of a `w-[46%] bg-navy` block and a `w-[54%] bg-[#fbd3c6]` block with "Two for" (10px fog) / "$48" (20px navy); "Shop the drop" (10px uppercase fog). Caption: "71% opened" / "on phone".
    - Floating digits: SVG overlay `absolute inset-0` viewBox 600×680, `fill="#5bd49c"`, weight 300, size 92: "2" (200,150) `.float-1`, "0" (290,70) `.float-2`, "2" (390,40) `.float-3`, "6" (500,120) `.float-1`; size 60: "2" (20,370) `.float-2`, "0" (160,330) `.float-3`.

11. Chapter 2 blocks:
- 2A · Reach (`md:h-[862px] md:mb-[38px] md:pb-[200px]`):
  - Constellation `relative h-[280px] md:absolute md:left-[520px] md:top-[0px] md:h-[600px] md:w-[740px]`, SVG viewBox 740×600: two polylines of linked white dots (r 4–7) with white .35 links, nine loose dots (r 2–3) and two pulsing `.marker` rings (r 10) on the dots at (520,120) and (230,150, delay .7s).
  - Text `relative mt-6 md:absolute md:left-[150px] md:top-[300px] md:mt-0`: `.stat text-[48px] md:text-[64px]` "1,800,000" / caption "senders at" / `.stat mt-6` "160,000" / caption "companies sent" / `zh-title mt-4 text-[72px] font-medium uppercase leading-[0.9] tracking-[0.01em] md:text-[120px]` "Billions" / caption `mt-3` "and billions of messages through Brightwire."
- 2B · Case panels: `<section className="relative flex w-full flex-col md:h-[900px] md:flex-row">` (full width, no max-width) with three `relative overflow-hidden px-6 py-8 md:w-1/3 md:px-[48px] md:pb-0 md:pt-[120px]` panels — first transparent (the blue shows), second `bg-coral`, third `bg-blush`:
  - label `text-[14px] font-medium uppercase tracking-[0.04em] text-white md:text-[16px]`; number `.stat mt-2 text-[72px] md:mt-3 md:text-[130px]`; unit word (panels 2–3) `zh-title text-[36px] font-medium uppercase leading-[0.95] md:text-[60px]`; paragraph `mt-3 max-w-[300px]` (`md:mt-[110px]` panel 1, `md:mt-[40px]` panels 2–3)
  - copy: "Harbor Ritual" / "8" / "cities sold out on a tour announced by a single text."; "Tinmouth Fest" / "80" / "Thousand" / "festival-goers found their stage times through push alerts."; "Orchard Air" / "100" / "Million" / "booking reminders sent, with zero angry replies. Almost."
  - message mock (desktop only) `mock hidden h-[230px] w-[300px] bg-white p-4 md:absolute md:bottom-[-30px] md:left-[48px] md:block`, square corners: heading `text-[12px] font-medium uppercase tracking-[0.12em] text-navy`, a `mt-3 h-[80px]` color block (`bg-plum` / `bg-amber` / `bg-sky`), line `mt-3 text-[11px] text-fog`: "Tour dates added" / "Eight new cities. Presale opens Friday at ten."; "Stage times are live" / "Tap to build your lineup before the gates open."; "Your seat is ready" / "Check in now and skip the line at the gate."
- 2C · Wall of Fame (`md:h-[900px]`, no bottom margin):
  - Strip `flex justify-center gap-[6px] md:absolute md:left-[310px] md:top-[300px] md:gap-[8px]` of nine `.thumb` cards `h-[56px] w-[36px] overflow-hidden rounded-[12px] bg-white md:h-[118px] md:w-[76px]`, each with a top color band (navy 1/2, blush 1/2, plum 2/3, mint 1/3, sky 1/2, amber 2/3, coral 1/2, navy 1/3, mint 1/2); the ninth is `hidden md:block`.
  - Caption `mt-4 text-center text-[12px] uppercase tracking-[0.08em] text-fog md:absolute md:left-[310px] md:top-[436px] md:mt-0 md:w-[748px] md:text-left`: "Wall of Fame · nine of our favorites".
  - Row `mt-12 md:absolute md:left-[150px] md:top-[620px] md:mt-0 md:flex md:items-center md:gap-8`: `.stat text-[96px] md:text-[130px]` "100", paragraph `max-w-[260px]` "messages made it into our Wall of Fame this year.", button link `btn inline-flex h-[40px] items-center rounded-[3px] bg-coral px-5 text-[16px] font-medium text-white` "Browse the wall".

12. Chapters 3–5 blocks:
- 3A · Releases: full-bleed line chart `relative h-[240px] md:absolute md:left-[-70px] md:top-[100px] md:h-[300px] md:w-[1440px]`, SVG viewBox 1440×300 `preserveAspectRatio="none"`: eight vertical white .12 grid lines every 160px, a white .15 track (y 146, 8px tall) with filled segments 0–330 white, 660–990 mint, 990–1320 white, two pins (x 330 top 54, x 990 top 74) with pulsing `.marker` rings; month labels `absolute top-[64%] whitespace-nowrap text-[13px] uppercase tracking-[0.06em]` "Jan" (left 23%), "Apr" (46%), "Jul" (69%), "Oct" (92%). Stats row `relative mt-8 md:absolute md:left-[200px] md:top-[480px] md:mt-0 md:flex md:items-center`: `.stat text-[88px] md:text-[130px]` "26" + caption `w-[160px] md:ml-4` "features and integrations shipped", `.stat md:ml-14` "10,482" + caption `w-[100px] md:ml-4` "code commits".
- 3B · Awards: laurel (`md:absolute md:left-[140px] md:top-[230px]`, SVG 220×190, two white 4px curved stems with four leaves each) around `.stat text-[110px]` "14" and `text-[22px] font-medium uppercase` "Awards". List `fade-list mt-10 h-[560px] overflow-hidden md:absolute md:left-[640px] md:top-[90px] md:mt-0 md:w-[660px]` → `ul space-y-5 px-6 py-[60px] md:px-8`; each item: title `text-[24px] font-normal uppercase leading-[1] text-white md:text-[30px]` + source `mt-1 text-[12px] uppercase tracking-[0.04em] text-mint`: "Top 10 messaging platforms" / "Signal & Noise Review"; "Customers' pick" / "Stackrank Reviews"; "Best places to work, Portland" / "Rose City Business Journal"; "Best workplaces, Lisbon" / "Atlas Workplace Index"; "Top 50 business software" / "Stackrank Reviews"; "Inclusive leader of the year" / "Open Seat Awards"; "Product pioneers top 5" / "Northline Ventures"; "Volunteer team of the year" / "City Service Council"; "20 most promising API companies" / "Dev Weekly".
- 4A · Team: tiles `md:absolute md:left-[-70px] md:top-[90px] md:w-[720px]`, `flex flex-wrap` of six `flex h-[96px] w-[96px] items-center justify-center rounded-[12px] text-[28px] font-medium text-white md:h-[150px] md:w-[150px]` initials: "AM" navy, "JR" coral, "SK" amber, "LT" plum, "NO" sky, "PD" blush. Cities (`mt-6 space-y-3 md:flex md:gap-8 md:space-y-0 md:pl-[70px]`): "Portland" (`text-mint`) / "Where it all began."; "Lisbon" / "Sun, code and pastries."; "Toronto" / "Our newest home." (names 14px uppercase, lines 13px). Counts `md:absolute md:left-[760px] md:top-[100px]`: `.stat text-[80px] md:text-[100px]` "11" / "Countries", "23" / "Cities", "3" / "Hubs" (words `text-[24px] uppercase md:pl-4 md:text-[30px]`).
- 4B · Giving back: left column `md:absolute md:left-[0px] md:top-[120px] md:w-[300px]`: "2,140" / "hours volunteered in our neighborhoods.", "8,600" / "meals packed for local food banks." (`.stat text-[56px] md:text-[68px]`), "420" / "laptops refurbished for students." (`text-[72px] md:text-[110px]`). Right `md:absolute md:left-[760px] md:top-[120px] md:w-[420px]`: a `ctl !text-navy` button "Click to" (16px uppercase) / "Play" (`text-[64px] uppercase leading-[0.9]`); clicking adds a point to "You" or "Office" at random. Score row `flex justify-center gap-3 text-navy`: "You" (11px fog, Chinese 你), score "0" (40px light), "vs", score "0", "Office". Two navy paddles (circle r 22 + 8×20 handle) 260px apart and a white 14px ball with `.ball`. Then `flex gap-5`: `.stat text-[88px] md:text-[110px]` "112" + "table-tennis balls lost." / "We suspect the office plant."
- 5A · Hack week: four floating idea cards (`absolute w-[120px] bg-white p-2`, a `h-[44px]` color block + 10px uppercase fog label; `.float-1/.float-2/.float-3/.float-1`; positions 10%/0%, 48%/16%, 4%/52%, 54%/64% of a `md:left-[60px] md:top-[40px] md:h-[400px] md:w-[440px]` box): sky "Smart send", mint "Quiet hours", coral "Reply bot", plum "Live preview". Text `md:absolute md:left-[640px] md:top-[60px] md:w-[360px]`: "15" (`text-[88px] md:text-[120px]`) / "new features built during hack week." / "Late nights, cold pizza, and every idea aimed at our customers." Below `md:absolute md:left-[0px] md:top-[500px] md:w-[320px]`: "7" / "bold bets for 2027 from our product team." / button link `btn mt-5 inline-flex h-[40px] items-center rounded-[3px] bg-navy px-5 text-[16px] font-medium text-white` "Read the bets".
- 5B · Love: `aspect-square w-full max-w-[340px] bg-amber md:absolute md:left-[90px] md:top-[80px] md:w-[600px] md:max-w-none` with a centered `#f53f61` filled heart (`.beat`, 76% wide). Text `md:absolute md:left-[900px] md:top-[230px] md:w-[330px]`: "100" + "%" / "of our love, still aimed at our customers." / "Expect the same number next year."

13. Language (EN / 中文):
- Default English. `<div role="group" aria-label="Language" className="flex items-center gap-1">` with two `<button type="button" className="ctl lang-btn">` "EN" and "中文" separated by a `text-[16px] text-white/60` "/"; the active one has `aria-pressed="true"` (full opacity + 2px underline offset 6px), the other sits at .55 opacity. Visible at every width in the fixed top-right group.
- `LangContext` holds `{ lang, setLang }`; read and write `localStorage.lang` inside try/catch; set `<html lang>` to `en` / `zh-CN`. `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string and `aria-label` goes through `t()`. Brand and publication names (Brightwire, Northfield Supply, Harbor Ritual, Tinmouth Fest, Orchard Air, the award sources) and the initials stay English. The score label "You" uses "你" in Chinese while the closing "You" uses "你们".
- Chinese uses Noto Sans SC (400 copy, 500 headings), `letter-spacing: 0`, headings at line-height 1.3 (`.zh-title`), copy at 1.55 (`.zh-copy`), and the closing words at 220px on desktop (`.ty`).
- The Chinese dictionary must be exactly this:
```json
{
  "Brightwire 2026 Year in Review": "Brightwire 2026 年度回顾",
  "Chapters": "章节",
  "1 Messaging": "1 消息触达",
  "2 Our customers": "2 我们的客户",
  "3 The platform": "3 产品平台",
  "4 What kept us going": "4 撑住我们的事",
  "5 What's next": "5 下一步",
  "Year in review": "年度回顾",
  "The Brightwire annual report, told in five short chapters.": "Brightwire 年度报告，五个短章讲完。",
  "1 | Messaging": "1 | 消息触达",
  "Chapter 1 of 5": "第 1 章 / 共 5 章",
  "Messaging": "消息触达",
  "In 2026, text and push messages kept their spot as the channel customers answer first.": "2026 年，短信和推送依旧是客户最先回应的渠道。",
  "Three cheers for the humble notification!": "为不起眼的通知栏欢呼三声！",
  "Returned for every dollar sent, up from $41 in 2025.": "每投入 1 美元的回报，2025 年还是 $41。",
  "We'd frame that number if it weren't already on the wall.": "要不是它早就挂在墙上，我们真想把这个数字裱起来。",
  "Phones never left our pockets. In 2026, mobile open rates reached": "手机从没离开过口袋。2026 年，移动端打开率达到",
  "The Daily Loop": "每日速览",
  "Your morning briefing": "你的早间简报",
  "Five stories, two minutes, zero noise before coffee.": "五条新闻，两分钟，咖啡前不添乱。",
  "24% opened": "24% 打开于",
  "on tablet": "平板",
  "Northfield Supply": "Northfield Supply",
  "Spring drop": "春季上新",
  "25% off": "七五折",
  "Linen shirts": "亚麻衬衫",
  "Two for": "两件只要",
  "Shop the drop": "去逛新品",
  "71% opened": "71% 打开于",
  "on phone": "手机",
  "2 | Our customers": "2 | 我们的客户",
  "Chapter 2 of 5": "第 2 章 / 共 5 章",
  "Our customers": "我们的客户",
  "Our customers kept surprising us with how much they could say in so few words.": "客户总能用寥寥几个字说清一大堆事，一次次让我们惊讶。",
  "They also gave “open rate” a whole new meaning.": "他们还让「打开率」有了全新的含义。",
  "senders at": "位发送者，来自",
  "companies sent": "家公司，一共发出",
  "Billions": "数十亿",
  "and billions of messages through Brightwire.": "条经由 Brightwire 送达的消息。",
  "Harbor Ritual": "Harbor Ritual",
  "cities sold out on a tour announced by a single text.": "座城市的巡演门票，一条短信宣布后全部售罄。",
  "Tour dates added": "巡演场次已更新",
  "Eight new cities. Presale opens Friday at ten.": "新增八座城市，周五十点开启预售。",
  "Tinmouth Fest": "Tinmouth Fest",
  "Thousand": "千",
  "festival-goers found their stage times through push alerts.": "位乐迷靠推送提醒找到了自己要看的舞台时间。",
  "Stage times are live": "舞台时间表已上线",
  "Tap to build your lineup before the gates open.": "入场前点一下，排好你的观演清单。",
  "Orchard Air": "Orchard Air",
  "Million": "百万",
  "booking reminders sent, with zero angry replies. Almost.": "条订票提醒发出，零投诉回复。差不多吧。",
  "Your seat is ready": "你的座位已备好",
  "Check in now and skip the line at the gate.": "现在值机，登机口不用排队。",
  "Wall of Fame · nine of our favorites": "名人堂 · 我们最爱的九条",
  "messages made it into our Wall of Fame this year.": "条消息今年登上了我们的名人堂。",
  "Browse the wall": "去看名人堂",
  "3 | The platform": "3 | 产品平台",
  "Chapter 3 of 5": "第 3 章 / 共 5 章",
  "The platform": "产品平台",
  "If there was a sharper way to send a message, our team went looking for it.": "只要还有更好的发送方式，我们的团队就会去把它找出来。",
  "Finding a free spot on the whiteboard was the hard part.": "最难的，是在白板上找到一块空地方。",
  "Jan": "1 月",
  "Apr": "4 月",
  "Jul": "7 月",
  "Oct": "10 月",
  "features and integrations shipped": "项功能和集成上线",
  "code commits": "次代码提交",
  "Awards": "项奖项",
  "Top 10 messaging platforms": "十佳消息平台",
  "Customers' pick": "用户之选",
  "Best places to work, Portland": "波特兰最佳雇主",
  "Best workplaces, Lisbon": "里斯本最佳职场",
  "Top 50 business software": "商业软件 50 强",
  "Inclusive leader of the year": "年度包容领导者",
  "Product pioneers top 5": "产品先锋五强",
  "Volunteer team of the year": "年度志愿团队",
  "20 most promising API companies": "20 家最具潜力 API 公司",
  "4 | What kept us going": "4 | 撑住我们的事",
  "Chapter 4 of 5": "第 4 章 / 共 5 章",
  "What kept us going": "撑住我们的事",
  "We love the work, but it wasn't all heads down and headphones on.": "我们热爱这份工作，但也不是整天埋头戴着耳机。",
  "Some weeks the line between work and play got a little fuzzy.": "有些星期，工作和玩乐的界线有点模糊。",
  "Portland": "波特兰",
  "Where it all began.": "一切开始的地方。",
  "Lisbon": "里斯本",
  "Sun, code and pastries.": "阳光、代码和蛋挞。",
  "Toronto": "多伦多",
  "Our newest home.": "最新的落脚点。",
  "Countries": "个国家",
  "Cities": "座城市",
  "Hubs": "个办公室",
  "hours volunteered in our neighborhoods.": "小时，在社区里做志愿服务。",
  "meals packed for local food banks.": "份餐食，打包送往本地食物银行。",
  "laptops refurbished for students.": "台笔记本翻新后送给学生。",
  "Click to": "点一下",
  "Play": "开打",
  "You": "你们",
  "vs": "比",
  "Office": "办公室",
  "table-tennis balls lost.": "个乒乓球不知所踪。",
  "We suspect the office plant.": "我们怀疑是办公室那盆绿植干的。",
  "5 | What's next": "5 | 下一步",
  "Chapter 5 of 5": "第 5 章 / 共 5 章",
  "What's next": "下一步",
  "Last but never least, here's where we're headed.": "最后但同样重要：我们接下来要去哪儿。",
  "If anyone finds the crystal ball, please return it to reception.": "谁捡到了水晶球，请交还前台。",
  "Smart send": "智能发送",
  "Quiet hours": "免打扰时段",
  "Reply bot": "自动回复",
  "Live preview": "实时预览",
  "new features built during hack week.": "个新功能，诞生在黑客周。",
  "Late nights, cold pizza, and every idea aimed at our customers.": "熬夜、冷披萨，每个点子都瞄准客户。",
  "bold bets for 2027 from our product team.": "个产品团队对 2027 年的大胆押注。",
  "Read the bets": "看看押注",
  "of our love, still aimed at our customers.": "的心意，依旧全给了客户。",
  "Expect the same number next year.": "明年这个数字也不会变。",
  "Thank": "谢谢",
  "Messages your customers actually open.": "客户真的会点开的消息。",
  "© 2026 Brightwire Inc. All rights reserved.": "© 2026 Brightwire Inc. 保留所有权利。",
  "Open chapters": "打开章节目录",
  "Language": "语言",
  "Love this report": "喜欢这份报告",
  "Close chapters": "关闭章节目录",
  "Share": "分享",
  "Copy link": "复制链接",
  "Email": "邮件",
  "Download PDF": "下载 PDF"
}
```

14. The Thank-you (`<section className="relative mx-auto w-full max-w-[1300px] overflow-hidden px-6 pb-16 pt-10 md:h-[900px] md:px-0 md:pb-0 md:pt-[80px]">`):
- `<p className="zh-title ty chnum bg-white text-[104px] uppercase leading-[0.82] md:text-[300px]" style={{ fontStretch: "100%" }}>` "Thank", then a share row `relative z-10 my-[-10px] flex md:my-[-60px] md:ml-[110px]` of four tiles `flex h-[80px] flex-1 items-center justify-center text-white md:h-[150px] md:w-[180px] md:flex-none` (`bg-sky` lucide `Share2`, `bg-mint` `Link`, `bg-plum` `Mail`, `bg-coral` `Download`, all `size={44}`; aria-labels "Share", "Copy link", "Email", "Download PDF"), then the same `<p>` with "You".
- `<footer className="mt-10 flex flex-col gap-2 md:absolute md:bottom-[110px] md:left-[560px] md:mt-0">`: logo `<svg width="28" height="28" viewBox="0 0 32 32"><rect x="2" y="6" width="28" height="20" fill="#ffffff"/><path d="M2 6 L16 18 L30 6" fill="none" stroke="#009ff7" stroke-width="3"/><circle cx="26" cy="7" r="5" fill="#5bd49c"/></svg>` + "Brightwire" (`text-[24px] font-medium tracking-[-0.01em]`), "Messages your customers actually open." (14px), "© 2026 Brightwire Inc. All rights reserved." (`text-[12px] text-white/70`).

15. Responsive Notes:
- Below `md` every `md:absolute` block falls back to normal flow inside `px-6 py-16`, chapters take their own full-bleed `--m` color, the case panels stack (`flex-col`, mocks hidden), the Wall of Fame shows eight thumbnails, and the vertical labels sit on the right edge (text blocks get `pr-8`).
- `html, body { overflow-x: clip }`; no horizontal scroll at 390px.

16. Design Constraints (do not deviate):
- Use only these colors: #009ff7, #5bd49c, #6d2884, #01345f, #f53f61, #f994a1, #ffa12c, #9fa6ac, #ffffff, #f6f6f7 (plus #fbd3c6 inside the phone mock and the two button hover shades).
- Desktop is one continuous #009ff7 field; color only arrives as solid blocks (hero stripes, case panels, amber square, share tiles) and numeral fills. Do not add gradients other than the hard-stop numeral fills and the navy list fades.
- Big numbers are always weight 300; headings weight 500; never bold the body copy.
- The only box-shadow is the thumbnail shadow `0 2px 30px rgba(1,52,95,.2)`. Phones are rounded with `clip-path`, mocks and tiles keep square or 12px corners; buttons use `rounded-[3px]`.
- No photos, no stock images, no third-party logos; all illustration is white line-art SVG or HTML/CSS mocks.
- No entrance or scroll-reveal animations, no sticky header, no smooth-scroll library, no cursor effects.
