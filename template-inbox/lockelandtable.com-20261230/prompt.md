# Prompt: Kettleby Kitchen "Dinner cooked over fire" restaurant site

Build a full-page **website for a fictional local neighborhood restaurant, Kettleby Kitchen**, that any small restaurant can fill with its own details. The first thing a visitor sees is a near-black panel with the white capital headline "Dinner cooked over fire", the address, a white "Book a table" button and a tappable phone number, beside a large overhead photo of grilled steak on a gray plate that fades into the panel. Below it the page scrolls normally through the kitchen and its chef, a wide dining-room photo, a menu with prices and dietary notes, twelve captioned photos, group dining, reviews, questions, address and hours with a booking form, and a footer. Use React with plain CSS in one style block (Tailwind CSS v4 may sit beside it, no utility classes are needed) and lucide-react for icons. No animation library. Photos are listed with exact URLs in `CONTENT.photos`. Fonts from Google Fonts: Jost 400, 500, 700 for all English text, Noto Sans SC 400, 500, 700 for Chinese. With an EN / 中文 switch (English by default). If the user gives their own restaurant name, phone, colors, dishes, prices, hours or photos, use those instead of the samples.

## 1. Scene and scale
- Reference viewport 1440×900. Text sits in `.wrap`, at most 960px wide and never closer than 40px to either side of the window (20px below 700px). The header, the wide photo and the photo grid run the full window width with the same side padding.
- Section backgrounds in order: white `#ffffff` (header), `#171717` (hero), `#f7f7f7` (kitchen), photo, `#171717` (menu), `#f7f7f7` (photo grid, groups), `#171717` (reviews), `#f7f7f7` (questions, find us), `#171717` (footer).
- Every color a buyer may change is in `CONTENT.colors` and becomes a CSS variable of the same name (`--ink`, `--dark`, `--paper`, `--white`, `--gold`, `--rust`). Preview pages set them on `<html>`, React sets them on the root `div.kk`. Body text is 80% ink on pale sections and 80% white on dark ones, mixed from these variables, so it follows along.

## 2. Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`

This is the full stylesheet. The numbers in the sections below repeat its main values.
```css
@import url("https://fonts.googleapis.com/css2?family=Jost:wght@400;500;700&family=Noto+Sans+SC:wght@400;500;700&display=swap");
.kk, .kk * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 124px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #f7f7f7; }
.kk { --text: color-mix(in srgb, var(--ink) 80%, transparent); --pale: color-mix(in srgb, var(--white) 80%, transparent); --line: color-mix(in srgb, var(--ink) 18%, transparent); --line-dark: color-mix(in srgb, var(--white) 22%, transparent); background: var(--paper); color: var(--text); font: 400 18px/1.6 "Jost", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.kk a { color: inherit; text-decoration: none; }
.kk ul { list-style: none; }
.kk img { display: block; width: 100%; height: 100%; object-fit: cover; }
.kk button, .kk input, .kk select, .kk textarea { font: inherit; color: inherit; }
.kk button { border: 0; background: none; cursor: pointer; }
.kk svg { flex: none; }
.kk b, .kk strong { font-weight: 500; }
.kk [hidden] { display: none !important; }
.kk :focus-visible { outline: 3px solid var(--rust); outline-offset: 3px; }
.hero :focus-visible, .menu :focus-visible, .reviews :focus-visible, .foot :focus-visible { outline-color: var(--gold); }
.wrap { width: calc(100% - 80px); max-width: 960px; margin: 0 auto; }
.kk h1, .kk h2 { font-weight: 700; text-transform: uppercase; letter-spacing: -.01em; text-wrap: balance; }
.kk h1 { font-size: 60px; line-height: 1.06; }
.kk h2 { font-size: 32px; line-height: 1.2; color: var(--ink); }
.kk h3 { font-size: 22px; line-height: 1.3; font-weight: 700; color: var(--ink); }
.photo { overflow: hidden; }
.photo img { transition: transform .5s; }
.photo:hover img { transform: scale(1.02); }
.note { font-size: 16px; line-height: 1.5; }

.kk .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 56px; padding: 0 28px; border-radius: 3px; font-size: 15px; font-weight: 500; line-height: 1; letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; transition: transform .2s, background-color .2s; }
.kk .btn:hover { transform: translateY(-2px); }
.kk .btn-white { background: var(--white); color: var(--ink); }
.kk .btn-white:hover { background: var(--gold); }
.kk .btn-dark { background: var(--dark); color: var(--white); }
.kk .btn-dark:hover { background: var(--rust); }
.kk .btn-line { border: 1px solid currentColor; letter-spacing: .04em; }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }

.bar { position: sticky; z-index: 10; top: 0; background: var(--white); color: var(--ink); }
.bar-row { display: grid; grid-template-columns: 1fr auto 1fr; grid-template-rows: 28px 52px; align-items: center; gap: 6px 24px; height: 124px; padding: 0 40px; align-content: center; }
.links { grid-row: 1 / span 2; justify-self: start; display: grid; grid-template-columns: repeat(3, auto); gap: 0 26px; font-size: 15px; font-weight: 500; white-space: nowrap; }
.links a { padding: 3px 0; }
.links a, .where a, .foot a:not(.btn), .info p a, .more { transition: color .2s; }
.links a:hover, .where a:hover, .info p a:hover { color: var(--rust); }
.foot a:not(.btn):hover, .more:hover { color: var(--gold); }
.logo { grid-column: 2; grid-row: 1 / span 2; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.logo span { font-size: 17px; font-weight: 700; line-height: 1; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.lang { grid-column: 3; grid-row: 1; justify-self: end; display: flex; gap: 4px; margin-right: -8px; }
.lang button { min-width: 40px; height: 28px; padding: 0 8px; font-size: 14px; font-weight: 500; white-space: nowrap; color: var(--text); }
.lang button[aria-pressed="true"] { color: var(--ink); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.tools { grid-column: 3; grid-row: 2; justify-self: end; display: flex; align-items: center; gap: 22px; }
.where { text-align: right; font-size: 15px; line-height: 1.5; white-space: nowrap; }
.where a { display: block; }
.where a:first-child { font-weight: 700; font-size: 17px; }
.kk .bar .tools .btn { height: 52px; padding: 0 22px; font-size: 14px; }
.menu-button { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; }
.menu-button .lucide-x, .bar.open .menu-button .lucide-menu { display: none; }
.bar.open .menu-button .lucide-x { display: block; }
.panel { display: none; }
@keyframes appear { from { opacity: 0; } }

.hero, .menu, .reviews, .foot { background: var(--ink); color: var(--pale); }
.kk .hero h1, .menu h2, .reviews h2, .foot h2, .kk .hero .btn-line, .foot .logo { color: var(--white); }
.hero, .reviews { position: relative; display: flex; align-items: center; }
.hero { min-height: max(560px, calc(100vh - 124px)); min-height: max(560px, calc(100svh - 124px)); }
.kk .side-photo { position: absolute; top: 0; right: 0; width: 60%; height: 100%; -webkit-mask-image: linear-gradient(90deg, transparent, #000 34%); mask-image: linear-gradient(90deg, transparent, #000 34%); }
.hero .wrap, .reviews .wrap { position: relative; }
.kk .hero .btn-line { padding: 0 20px; }
.hero-text { width: 450px; padding: 56px 0; }
.hero-text > p { max-width: 400px; margin: 22px 0 30px; font-size: 20px; line-height: 1.5; }
.more { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; margin-top: 18px; font-weight: 500; color: var(--white); }
.more span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; }

.kitchen { padding: 112px 0; }
.kitchen .wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px; align-items: center; }
.kitchen h2 + p { margin-top: 24px; }
.kitchen p + p { margin-top: 18px; }
.kitchen .name { font-weight: 700; color: var(--ink); }
.kitchen .note { margin-top: 4px; }
.pair { position: relative; height: 560px; }
.pair .photo { position: absolute; }
.pair .photo:first-child { right: 0; top: 0; width: 80%; height: 440px; }
.pair .photo:last-child { left: 0; bottom: 0; width: 52%; height: 250px; border: 10px solid var(--paper); border-left: 0; border-bottom: 0; }

.room { height: 640px; }
.room img { object-position: 50% 60%; }

.menu { padding: 112px 0; }
.intro { max-width: 620px; }
.intro p { margin-top: 12px; }
.courses { columns: 2; column-gap: 80px; margin-top: 48px; }
.course { break-inside: avoid; }
.course + .course { margin-top: 60px; }
.kk .course h3 { padding-bottom: 12px; border-bottom: 1px solid var(--line-dark); font-size: 24px; color: var(--gold); }
.course li { padding-top: 21px; }
.dish { display: flex; justify-content: space-between; gap: 20px; }
.course h4, .course strong { font-size: 20px; line-height: 1.35; font-weight: 700; color: var(--white); }
.course strong { font-variant-numeric: tabular-nums; }
.course li p { font-size: 17px; line-height: 1.45; }
.course .diet { font-size: 15px; color: var(--gold); }
.diet span { white-space: nowrap; }
.diet span + span::before { content: "/"; margin: 0 8px; opacity: .6; }
.course.end p { margin: 14px 0 24px; }

.photos { padding: 104px 40px 84px; }
.grid { columns: 4; column-gap: 20px; margin-top: 32px; }
.grid figure { break-inside: avoid; padding-bottom: 20px; }
.grid .photo { aspect-ratio: 4 / 5; }
.grid figcaption { padding-top: 8px; font-size: 16px; line-height: 1.4; font-weight: 500; color: var(--ink); }

.groups { padding: 20px 0 112px; }
.groups .wrap { display: flex; align-items: center; gap: 64px; }
.groups .photo { flex: none; width: 380px; height: 480px; }
.groups .wrap > div:last-child { flex: 1; min-width: 0; }
.groups h2 + p { margin-top: 14px; }
.groups ul { margin: 22px 0 32px; border-top: 1px solid var(--line); }
.groups li { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 20px; padding: 13px 0 14px; border-bottom: 1px solid var(--line); line-height: 1.45; }
.groups li h3 { width: 100%; font-size: 20px; }
.groups li strong { color: var(--ink); }

.reviews { padding: 140px 0; }
.quotes { width: 500px; }
.quotes .note { margin-top: 10px; }
.quotes figure { margin-top: 48px; }
.quotes blockquote { font-size: 24px; line-height: 1.5; color: var(--white); }
.quotes figcaption { margin-top: 10px; font-size: 16px; }
.quotes figcaption b { margin-right: 10px; color: var(--gold); }
.quotes .btn { margin-top: 52px; }

.faq { padding: 112px 0 0; }
.faq .wrap { display: flex; gap: 64px; align-items: flex-start; }
.faq .wrap > div:first-child { flex: none; width: 270px; }
.faq .wrap > div:first-child p { margin: 14px 0 24px; }
.faq .wrap > div:last-child { flex: 1; min-width: 0; }
.faq details { border-bottom: 1px solid var(--line); }
.faq details:first-child { border-top: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 64px; padding: 12px 0; font-size: 20px; font-weight: 500; line-height: 1.35; color: var(--ink); cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--rust); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { padding: 0 40px 22px 0; }

.visit { padding: 112px 0; }
.visit .wrap { display: flex; gap: 64px; align-items: flex-start; }
.info { flex: 1; min-width: 0; }
.info h3 { margin: 26px 0 4px; }
.info p a { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.info .btn { margin-top: 28px; color: var(--ink); }
.kk dl div { display: flex; justify-content: space-between; gap: 16px; padding: 3px 0; }
.kk dd { white-space: nowrap; }
.info dl { max-width: 350px; }
.sheet { flex: none; width: 520px; padding: 36px; background: var(--white); border: 1px solid var(--line); border-radius: 3px; }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px 16px; }
.full { grid-column: 1 / -1; }
.sheet h2 + p { margin-top: 8px; }
.sheet label { display: block; margin-bottom: 6px; font-size: 16px; font-weight: 500; line-height: 1.35; color: var(--ink); }
.sheet input, .sheet select, .sheet textarea { display: block; width: 100%; min-width: 0; height: 52px; padding: 0 14px; border: 1px solid color-mix(in srgb, var(--ink) 55%, transparent); border-radius: 3px; background: var(--white); color: var(--ink); font-size: 17px; }
#book { scroll-margin-top: 24px; }
.sheet select { appearance: none; -webkit-appearance: none; padding-right: 36px; background-image: linear-gradient(45deg, transparent 50%, var(--ink) 50%), linear-gradient(135deg, var(--ink) 50%, transparent 50%); background-position: right 20px center, right 14px center; background-size: 6px 6px; background-repeat: no-repeat; }
.sheet textarea { height: 78px; padding: 10px 14px; line-height: 1.5; resize: vertical; }
.sheet [aria-invalid="true"] { border: 2px solid #b3261e; }
.error { margin-top: 6px; font-size: 15px; line-height: 1.4; font-weight: 500; color: #a01c15; }
.done { padding: 24px 0; color: var(--ink); }
.done > svg { color: var(--rust); }
.done h2 { margin-top: 16px; }
.done p { margin: 12px 0 24px; color: var(--text); }
.done > button { display: block; min-height: 44px; margin-top: 12px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }

.foot { padding: 72px 0 36px; font-size: 16px; }
.foot .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 32px 48px; }
.foot .wrap > div:first-child { width: 230px; }
.foot .logo { align-items: flex-start; justify-self: start; }
.foot .logo + p { margin-top: 14px; }
.foot .wrap > div:nth-child(2) { width: 290px; }
.foot dl { margin-top: 10px; }
.foot ul a, .foot .wrap > div:nth-child(2) a { display: inline-block; padding: 2px 0; }
.foot .legal { width: 100%; padding-top: 20px; border-top: 1px solid var(--line-dark); font-size: 15px; }

.reviews .side-photo { width: 52%; }
@media (max-width: 1099px) {
  html { scroll-padding-top: 88px; }
  .bar-row { grid-template-columns: 1fr auto 1fr; grid-template-rows: auto; height: 88px; padding: 0 40px; }
  .links, .where { display: none; }
  .logo, .lang, .tools { grid-row: 1; }
  .lang { grid-column: 1; justify-self: start; margin: 0 0 0 -8px; }
  .lang button { height: 44px; }
  .logo { justify-self: center; gap: 5px; }
  .logo svg { width: 40px; height: 40px; }
  .logo span { font-size: 15px; }
  .foot .logo span { font-size: 17px; }
  .tools { grid-column: 3; justify-self: end; gap: 8px; }
  .menu-button { display: flex; margin-right: -8px; }
  .kk .bar .tools .btn { height: 48px; }
  .bar.open .panel { display: flex; flex-direction: column; position: absolute; left: 0; right: 0; top: 100%; height: calc(100vh - 88px); height: calc(100dvh - 88px); overflow-y: auto; padding: 8px 40px 32px; background: var(--white); border-top: 1px solid var(--line); animation: appear .2s; }
  .panel > a { padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 21px; font-weight: 500; line-height: 1.35; }
  .panel .acts { margin-top: 24px; }
  .hero { min-height: max(560px, calc(100vh - 88px)); min-height: max(560px, calc(100svh - 88px)); }
  .kitchen .wrap, .groups .wrap, .faq .wrap, .visit .wrap { gap: 48px; }
  .grid { columns: 3; }
}
@media (max-width: 899px) {
  .kk h1 { font-size: 48px; }
  .hero-text { width: 350px; }
  .kk .side-photo { width: 52%; object-position: 46% 50%; }
  .room { height: 440px; }
  .courses { column-gap: 48px; }
  .groups .photo { width: 280px; }
  .quotes { width: 420px; }
  .faq .wrap, .visit .wrap { flex-direction: column; }
  .faq .wrap > div:first-child, .faq .wrap > div:last-child, .info, .sheet { width: 100%; }
  .info dl { max-width: 420px; }
}
@media (max-width: 699px) {
  html { scroll-padding-top: 80px; }
  .wrap { width: calc(100% - 40px); }
  .bar-row { grid-template-columns: auto 1fr auto; height: 80px; padding: 0 16px 0 20px; gap: 4px; }
  .bar .logo { grid-column: 1; justify-self: start; }
  .lang { grid-column: 2; justify-self: center; margin-left: 0; gap: 0; }
  .lang button { min-width: 32px; padding: 0 5px; }
  .logo { gap: 4px; }
  .logo svg { width: 32px; height: 32px; }
  .logo span { max-width: 80px; font-size: 13px; line-height: 1.05; letter-spacing: .06em; text-align: center; white-space: normal; }
  .foot .logo span { max-width: none; font-size: 17px; }
  .foot .logo svg { width: 44px; height: 44px; }
  .tools { gap: 2px; }
  .kk .bar .tools .btn { height: 44px; padding: 0 11px; font-size: 13px; letter-spacing: .03em; }
  .bar.open .panel { height: calc(100vh - 80px); height: calc(100dvh - 80px); padding: 4px 20px 24px; }
  .panel .acts { margin-top: 20px; }
  .acts { flex-direction: column; }
  .hero, .reviews { display: block; }
  .kk .side-photo { position: static; width: 100%; height: 320px; object-position: 50% 45%; -webkit-mask-image: none; mask-image: none; }
  .hero { min-height: 0; }
  .hero-text { width: auto; padding: 26px 0 26px; }
  .kk h1 { font-size: 36px; }
  .hero-text > p { max-width: none; margin: 10px 0 20px; font-size: 18px; }
  .more { margin-top: 8px; }
  .kk h2 { font-size: 28px; }
  .kitchen, .menu, .visit { padding: 72px 0; }
  .kitchen .wrap { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .pair { height: 460px; }
  .pair .photo:first-child { height: 370px; }
  .pair .photo:last-child { height: 200px; }
  .room { height: 300px; }
  .courses { columns: 1; margin-top: 24px; }
  .photos { padding: 72px 20px 52px; }
  .grid { columns: 2; column-gap: 14px; margin-top: 24px; }
  .grid figure { padding-bottom: 16px; }
  .groups { padding: 0 0 72px; }
  .groups .wrap { flex-direction: column; align-items: stretch; gap: 28px; }
  .groups .photo { width: 100%; height: 320px; }
  .reviews { padding: 0 0 72px; }
  .quotes { width: auto; padding-top: 44px; }
  .quotes blockquote { font-size: 21px; }
  .faq { padding-top: 72px; }
  .faq .wrap, .visit .wrap { gap: 32px; }
  .faq summary { font-size: 19px; }
  .faq details p { padding-right: 24px; }
  .sheet { padding: 26px 18px; }
  .foot .wrap { flex-direction: column; gap: 28px; }
  .foot .wrap > div:nth-child(2) { width: 100%; }
  .foot ul { columns: 2; }
  .foot ul a { padding: 6px 0; }
}
@media (max-width: 379px) { .kk h1 { font-size: 33px; } .bar-row { padding: 0 12px 0 14px; } .logo span { font-size: 12px; max-width: 72px; } .kk .bar .tools .btn { padding: 0 8px; font-size: 12px; } .sheet form { grid-template-columns: minmax(0, 1fr); } }
html[lang="zh-CN"] .kk { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] .kk :is(h1, h2, .btn) { letter-spacing: 0; }
html[lang="zh-CN"] .kk h1 { font-size: 52px; line-height: 1.3; }
html[lang="zh-CN"] .kk h2 { line-height: 1.35; }
html[lang="zh-CN"] .kk .quotes blockquote { font-size: 20px; line-height: 1.7; }
@media (max-width: 899px) { html[lang="zh-CN"] .kk h1 { font-size: 42px; } }
@media (max-width: 699px) { html[lang="zh-CN"] .kk h1 { font-size: 34px; } }
@media (prefers-reduced-motion: reduce) { .kk *, .kk *::before, .kk *::after { animation: none !important; transition: none !important; } }
```

## 3. Header
- **Layout:** `header.bar`, sticky at the top, white, 124px tall. A 3-column grid (`1fr auto 1fr`) with 40px side padding: nine links in three rows of three on the left, the logo in the center, tools on the right.
- **Style:** links Jost 500 15px, 26px between columns. No bottom line and no shadow.
- **Content:** links "Food, Desserts, Drinks, Our kitchen, Photos, Groups, Reviews, Questions, Find us", each to its section. Logo: a 44px circle drawn with a 2.6px line and a flame inside, above "KETTLEBY KITCHEN" in Jost 700 17px capitals, tracking 0.08em. Right: the EN / 中文 switch on the first row, then the phone number (700, 17px) over the address (15px), and a 52px dark "Book a table" button.
- **Below 1100px:** 88px tall (80px below 700px). The links, phone and address give way to a menu button (lucide Menu 28, X when open). The language switch moves to the left, the "Book a table" button stays visible. Below 700px the logo moves to the left edge and the switch sits between it and the button. The menu panel fills the window under the header: nine 21px links with 1px lines between them, then "Book a table" and "Call (503) 555-0142". It closes on a link, on the button and on Escape.
- **Motion:** link color in 200ms, panel fades in over 200ms.

## 4. Hero
- **Layout:** as tall as the window minus the header, at least 560px. Text block 450px wide at the left edge of the 960px column, centered vertically. The photo is absolute, right 0, 60% of the window wide and full height, `object-fit: cover`, with a mask that goes from transparent to solid over its first 34%, so it melts into the dark panel.
- **Content:** headline 60px / 1.06, Jost 700 capitals, tracking -0.01em, white. Paragraph 20px / 1.5, 80% white, at most 400px. White "Book a table" button and outlined call button with lucide Phone 18, 12px apart. Under them the text link "See the menu" with lucide ArrowDown 18, to `#menu`.
- **Below 700px:** the photo comes first, 320px tall without a mask, then the text, then both buttons at full width. Headline 36px.
- **Motion:** none on load.

## 5. Our kitchen
- **Layout:** padding 112px top and bottom, two equal columns with a 64px gap. Text on the left, two overlapping photos on the right in a 560px box: the chef's portrait 80% wide and 440px tall at the top right, the cook at the flames 52% wide and 250px tall at the bottom left with a 10px edge in the page color.
- **Content:** heading 32px capitals, two paragraphs of 18px, the chef's name in 700, a 16px note that names and photos are samples.
- **Motion:** photos scale to 1.02 on hover in 500ms.

## 6. Dining-room photo
- **Layout:** full window width, 640px tall (440px below 900px, 300px below 700px), `object-position: 50% 60%`. No text on it.

## 7. Menu
- **Layout:** `#171717`, padding 112px. Heading and one line at the top, then CSS `columns: 2` with an 80px gap. A course never splits across columns.
- **Content:** four courses, Starters (5), Mains (5), Desserts (3), Drinks (4), then a block "Allergies and children" with the booking button. Course titles 24px 700 in gold `#e0b04c` over a 1px line. Each dish: name and price on one line (20px, 700, white, the price at the right edge), a 17px description, and its dietary notes in words, 15px gold, separated by a slash.
- **Below 700px:** one column.
- **Motion:** none, apart from the button.

## 8. Photo grid
- **Layout:** padding 104px 40px 84px. Heading, then `columns: 4` with a 20px gap, twelve 4:5 photos (3 columns below 1100px, 2 below 700px with a 14px gap). A 16px caption under each photo names what it shows. Every dish shown is on the menu.
- **Motion:** photos scale to 1.02 on hover.

## 9. Groups and private dining
- **Layout:** photo 380×480 on the left, text on the right, 64px gap. Below 700px the photo is on top, 320px tall.
- **Content:** heading, one line about the set menu, three rows with 1px lines: name (20px), number of guests, price. Dark button "Ask about a group", which opens the form with the back room already chosen.

## 10. Reviews
- **Layout:** `#171717`, padding 140px. Same photo treatment as the hero, 52% wide and masked. Quotes in a 500px column on the left.
- **Content:** heading, a note that the reviews are invented samples, three quotes at 24px / 1.5 in white with the name in gold and the occasion after it, 48px apart, then the white booking button.
- **Below 700px:** photo first, 320px tall, quotes at 21px.

## 11. Common questions
- **Layout:** 270px column with heading, one line and a dark call button, then six `details` rows, first one open. Rows at least 64px tall, 1px lines, question 20px 500, lucide Plus 22 that turns 45 degrees in 300ms.

## 12. Find us and booking form
- **Layout:** address, parking, hours and contact on the left, a white 520px form panel (1px line, radius 3px, padding 36px) on the right. Stacked below 900px.
- **Content:** labels above the fields. Booking type (four choices with their guest limits), day, time, guests, name, phone, allergies or requests (optional). Fields 52px tall, 1px border, radius 3px. The selects draw their own 12px arrow, 14px from the right edge. The panel stops 24px under the header when a button jumps to it. Button "Request this booking".
- **States:** on submit, empty or wrong fields get a 2px `#b3261e` border and a message under them, and the first one takes focus. Mondays, past days and today are refused. The number of guests must fit the booking type. When all is well the form gives way to a message that says nothing was sent, that the form must be connected to a real inbox, and offers the phone number and "Edit my request", which keeps the entries.

## 13. Footer
- **Layout:** `#171717`, padding 72px 0 36px. Logo and one line, address with phone and hours, seven links, white booking button, then a 1px line and the 15px legal line.

## 14. Language (EN / 中文)
- Two buttons with `data-lang="en"` and `data-lang="zh"` in a `role="group"`, 14px, the active one underlined 2px. English by default. The choice is kept in `localStorage.lang` inside try/catch, `?lang=zh` in the address wins, `<html lang>` and the page title follow.
- Every text is an `{ en, zh }` pair in `CONTENT`, read through `t()`. In Chinese, headings drop their tracking, the headline is 52px / 1.3 (34px below 700px), and words are kept whole across lines.

```js
const CONTENT = {
  brand: "Kettleby Kitchen",
  phone: "(503) 555-0142",
  phoneLink: "tel:+15035550142",
  emailLink: "mailto:hello@kettlebykitchen.example",
  mapLink: "https://www.google.com/maps/search/?api=1&query=restaurant",
  colors: { ink: "#171717", dark: "#222222", paper: "#f7f7f7", white: "#ffffff", gold: "#e0b04c", rust: "#9a4a16" },
  photos: {
    hero: "https://images.pexels.com/photos/16444386/pexels-photo-16444386.jpeg?auto=compress&cs=tinysrgb&w=1400",
    chef: "https://images.pexels.com/photos/5737836/pexels-photo-5737836.jpeg?auto=compress&cs=tinysrgb&w=900&h=1080&fit=crop&crop=top",
    cook: "https://images.pexels.com/photos/21715780/pexels-photo-21715780.jpeg?auto=compress&cs=tinysrgb&w=700&h=760&fit=crop",
    room: "https://images.pexels.com/photos/41695288/pexels-photo-41695288.jpeg?auto=compress&cs=tinysrgb&w=1800",
    events: "https://images.pexels.com/photos/4992827/pexels-photo-4992827.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1120&fit=crop",
    reviews: "https://images.pexels.com/photos/10075346/pexels-photo-10075346.jpeg?auto=compress&cs=tinysrgb&w=1300",
    grid1: "https://images.pexels.com/photos/39022517/pexels-photo-39022517.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid2: "https://images.pexels.com/photos/38431253/pexels-photo-38431253.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid3: "https://images.pexels.com/photos/29978697/pexels-photo-29978697.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid4: "https://images.pexels.com/photos/5779781/pexels-photo-5779781.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid5: "https://images.pexels.com/photos/12318013/pexels-photo-12318013.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid6: "https://images.pexels.com/photos/5012819/pexels-photo-5012819.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid7: "https://images.pexels.com/photos/28247014/pexels-photo-28247014.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid8: "https://images.pexels.com/photos/38773978/pexels-photo-38773978.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid9: "https://images.pexels.com/photos/29843069/pexels-photo-29843069.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop&crop=bottom",
    grid10: "https://images.pexels.com/photos/34575930/pexels-photo-34575930.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid11: "https://images.pexels.com/photos/38431252/pexels-photo-38431252.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
    grid12: "https://images.pexels.com/photos/29978686/pexels-photo-29978686.jpeg?auto=compress&cs=tinysrgb&w=640&h=800&fit=crop",
  },
  pageTitle: { en: "{brand} | Neighborhood restaurant in Ashby Hill", zh: "{brand}｜阿什比山的街坊餐厅" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    food: { en: "Food", zh: "菜品" },
    desserts: { en: "Desserts", zh: "甜品" },
    drinks: { en: "Drinks", zh: "酒水" },
    kitchen: { en: "Our kitchen", zh: "我们的厨房" },
    photos: { en: "Photos", zh: "餐厅照片" },
    events: { en: "Groups", zh: "包间聚餐" },
    reviews: { en: "Reviews", zh: "客人评价" },
    questions: { en: "Questions", zh: "常见问题" },
    visit: { en: "Find us", zh: "地址时间" },
    book: { en: "Book a table", zh: "预订座位" },
    call: { en: "Call", zh: "致电" },
    see: { en: "See the menu", zh: "查看菜单" },
  },
  hero: {
    title: { en: "Dinner cooked over fire", zh: "明火现烤的晚餐" },
    text: { en: "Your neighborhood restaurant at 214 Alder Street, Ashby Hill. Open for dinner Tuesday to Sunday.", zh: "阿什比山奥尔德街 214 号的街坊餐厅，周二至周日供应晚餐。" },
    photoAlt: { en: "Grilled steak with herb cream and charred vegetables on a gray plate", zh: "灰色餐盘上的炭烤牛排，配香草奶油和炭烤蔬菜" },
  },
  kitchen: {
    title: { en: "A small kitchen with one big grill", zh: "小厨房，大烤炉" },
    text: [
      { en: "Rosa Delgado cooked in other people's kitchens for fourteen years before she opened this one on the street where she lives. She keeps the menu short, so everything on it is made here on the day.", zh: "罗莎·德尔加多在别人的厨房里做了十四年，后来在自己住的这条街上开了这家店。菜单不长，每道菜都是当天现做。" },
      { en: "Steak, fish and vegetables all go over the flames. Bread is baked each afternoon, before we open.", zh: "牛排、鱼和蔬菜都用明火烤。面包每天下午现烤，开门前出炉。" },
    ],
    name: { en: "Rosa Delgado, chef and owner", zh: "罗莎·德尔加多，主厨兼店主" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "姓名和照片均为示例，请换成您自己的团队。" },
    chefAlt: { en: "Sample portrait: the chef in a black jacket and brown apron smiles", zh: "示例照片：穿黑色厨师服、系棕色围裙的主厨微笑着" },
    cookAlt: { en: "Sample photo: a cook in a brown apron works over tall flames", zh: "示例照片：系棕色围裙的厨师在火焰前翻锅" },
  },
  room: { alt: { en: "The dining room: a long wooden table, brick walls and warm lamps", zh: "餐厅内景：长木桌、砖墙和暖色灯光" } },
  menu: {
    title: { en: "On the menu", zh: "菜单" },
    text: { en: "A short list that changes with the season. Dishes and prices are samples.", zh: "菜单不长，随季节更换。菜品和价格均为示例。" },
    diet: {
      veg: { en: "Vegetarian", zh: "素食" },
      vegan: { en: "Vegan", zh: "纯素" },
      gf: { en: "Gluten free", zh: "无麸质" },
      milk: { en: "Contains milk", zh: "含牛奶" },
      fish: { en: "Contains fish", zh: "含鱼类" },
      nuts: { en: "Contains nuts", zh: "含坚果" },
      shell: { en: "Contains shellfish", zh: "含贝类" },
      free: { en: "Alcohol free", zh: "无酒精" },
    },
    groups: [
      { id: "starters", name: { en: "Starters", zh: "前菜" }, items: [
        { name: { en: "Sourdough and salted butter", zh: "酸面包配咸黄油" }, text: { en: "Baked here every afternoon", zh: "每天下午现烤" }, price: "$7", diet: ["veg"] },
        { name: { en: "Mussels and clams", zh: "青口与蛤蜊" }, text: { en: "Tomato and pepper broth, grilled bread", zh: "番茄甜椒汤底，配烤面包" }, price: "$17", diet: ["shell"] },
        { name: { en: "Grilled squid", zh: "炭烤鱿鱼" }, text: { en: "Thick yogurt, lemon oil, herbs", zh: "浓酸奶、柠檬油、香草" }, price: "$16", diet: ["shell", "gf"] },
        { name: { en: "Goat cheese salad", zh: "山羊奶酪沙拉" }, text: { en: "Grilled cheese, beets, walnuts, leaves", zh: "烤奶酪、甜菜根、核桃、绿叶菜" }, price: "$14", diet: ["veg", "gf", "nuts"] },
        { name: { en: "Charred leeks", zh: "炭烤大葱" }, text: { en: "White beans, lemon, olive oil", zh: "白芸豆、柠檬、橄榄油" }, price: "$12", diet: ["vegan", "gf"] },
      ] },
      { id: "mains", name: { en: "Mains", zh: "主菜" }, items: [
        { name: { en: "Grilled steak", zh: "炭烤牛排" }, text: { en: "Croquettes, charred vegetables, herb cream", zh: "炸土豆球、炭烤蔬菜、香草奶油" }, price: "$36", diet: ["milk"] },
        { name: { en: "Salmon and asparagus", zh: "三文鱼配芦笋" }, text: { en: "Crispy potato cake, yellow pepper sauce", zh: "香脆土豆饼、黄椒酱" }, price: "$29", diet: ["fish"] },
        { name: { en: "Stuffed chicken breast", zh: "酿鸡胸" }, text: { en: "Spinach, green beans, peppercorn sauce", zh: "菠菜、四季豆、胡椒汁" }, price: "$26", diet: ["gf"] },
        { name: { en: "Wild mushroom risotto", zh: "野菌烩饭" }, text: { en: "Aged cheese, thyme, grilled lemon", zh: "陈年奶酪、百里香、烤柠檬" }, price: "$23", diet: ["veg", "gf"] },
        { name: { en: "Smoked squash", zh: "烟熏南瓜" }, text: { en: "Chickpeas, chard, chili oil", zh: "鹰嘴豆、瑞士甜菜、辣椒油" }, price: "$21", diet: ["vegan", "gf"] },
      ] },
      { id: "desserts", name: { en: "Desserts", zh: "甜品" }, items: [
        { name: { en: "Dark chocolate bark", zh: "黑巧克力脆片" }, text: { en: "Cocoa crumble, vanilla ice cream", zh: "可可酥粒、香草冰淇淋" }, price: "$12", diet: ["veg"] },
        { name: { en: "Baked cheesecake", zh: "烤芝士蛋糕" }, text: { en: "Biscuit crumb, vanilla ice cream", zh: "饼干碎、香草冰淇淋" }, price: "$11", diet: ["veg"] },
        { name: { en: "Red berry sorbet", zh: "红莓雪葩" }, text: { en: "White chocolate, berries, crushed cocoa", zh: "白巧克力、鲜莓、可可碎" }, price: "$10", diet: ["veg", "gf"] },
      ] },
      { id: "drinks", name: { en: "Drinks", zh: "酒水" }, items: [
        { name: { en: "House wine", zh: "招牌葡萄酒" }, text: { en: "Red or white, by the glass", zh: "红或白，按杯" }, price: "$11", diet: [] },
        { name: { en: "Red berry spritz", zh: "红莓气泡鸡尾酒" }, text: { en: "Gin, red berries, soda", zh: "金酒、红莓、苏打水" }, price: "$13", diet: [] },
        { name: { en: "Local draft beer", zh: "本地生啤" }, text: { en: "Pale ale or lager, 16 oz", zh: "淡色艾尔或拉格，约 470 毫升" }, price: "$7", diet: [] },
        { name: { en: "Apple and ginger fizz", zh: "苹果姜汁气泡饮" }, text: { en: "Pressed apple, fresh ginger, soda", zh: "鲜榨苹果、鲜姜、苏打水" }, price: "$6", diet: ["free"] },
      ] },
    ],
    allergyTitle: { en: "Allergies and children", zh: "过敏与儿童" },
    allergy: { en: "Tell us about allergies when you book. Our kitchen handles nuts, fish, shellfish, milk and gluten. Children can have half a main for half the price.", zh: "如有过敏，请在预订时告诉我们。厨房会接触坚果、鱼类、贝类、牛奶和麸质。儿童可点半份主菜，价格减半。" },
  },
  gallery: {
    title: { en: "A look at the food", zh: "看看菜品" },
    items: [
      { en: "Mussels and clams", zh: "青口与蛤蜊" },
      { en: "Grilled squid", zh: "炭烤鱿鱼" },
      { en: "Dark chocolate bark", zh: "黑巧克力脆片" },
      { en: "The grill", zh: "明火烤炉" },
      { en: "Salmon and asparagus", zh: "三文鱼配芦笋" },
      { en: "Sourdough", zh: "酸面包" },
      { en: "Stuffed chicken breast", zh: "酿鸡胸" },
      { en: "Tables set for Friday", zh: "周五晚餐开始前" },
      { en: "Goat cheese salad", zh: "山羊奶酪沙拉" },
      { en: "Red berry spritz", zh: "红莓气泡鸡尾酒" },
      { en: "Baked cheesecake", zh: "烤芝士蛋糕" },
      { en: "Red berry sorbet", zh: "红莓雪葩" },
    ],
  },
  events: {
    title: { en: "Groups and private dining", zh: "聚餐与包场" },
    text: { en: "Birthdays, work dinners and family gatherings. The set menu is a starter, a main and a dessert each.", zh: "适合生日、公司聚餐和家庭聚会。套餐每人含一道前菜、一道主菜和一份甜品。" },
    photoAlt: { en: "A long wooden table set for a group dinner with candles and glasses", zh: "为聚餐布置好的长木桌，摆着蜡烛和酒杯" },
    items: [
      { name: { en: "The long table", zh: "长桌" }, size: { en: "9 to 14 guests", zh: "9–14 位" }, price: { en: "$48 each, set menu", zh: "套餐每位 $48" } },
      { name: { en: "The back room", zh: "独立包间" }, size: { en: "10 to 24 guests", zh: "10–24 位" }, price: { en: "$55 each, set menu", zh: "套餐每位 $55" } },
      { name: { en: "The whole restaurant", zh: "全店包场" }, size: { en: "25 to 60 guests", zh: "25–60 位" }, price: { en: "from $3,200 a night", zh: "每晚 $3,200 起" } },
    ],
    ask: { en: "Ask about a group", zh: "咨询聚餐" },
  },
  reviews: {
    title: { en: "What guests say", zh: "客人怎么说" },
    note: { en: "Sample reviews with invented names. Replace them with real ones.", zh: "以下评价和姓名均为虚构示例，请换成真实评价。" },
    items: [
      { text: { en: "We came for the steak and now argue over who gets the last of the leeks. Our Thursday table is sorted for good.", zh: "本来是冲着牛排来的，现在全家抢最后一口炭烤大葱。周四的晚饭就定这儿了。" }, name: { en: "Hannah P.", zh: "汉娜" }, job: { en: "Dinner for two", zh: "两人晚餐" } },
      { text: { en: "Fourteen of us, two vegans and a nut allergy. Every plate arrived right, and all at once.", zh: "我们十四个人，两位纯素，一位坚果过敏。每盘都没上错，还是一起上的。" }, name: { en: "Marcus L.", zh: "马库斯" }, job: { en: "Birthday at the long table", zh: "长桌生日聚餐" } },
      { text: { en: "Easy to park, high chair ready, and my son finished his salmon. That never happens.", zh: "停车方便，儿童椅也备好了，儿子把三文鱼吃得一干二净，真是头一回。" }, name: { en: "Yemi A.", zh: "叶米" }, job: { en: "Sunday family dinner", zh: "周日家庭晚餐" } },
    ],
  },
  faq: {
    title: { en: "Common questions", zh: "常见问题" },
    text: { en: "Not here? Call us from 10 am on any day we are open.", zh: "没找到答案？营业日上午 10 点起可以来电。" },
    items: [
      { q: { en: "Do I need to book?", zh: "需要预订吗？" }, a: { en: "It is best to on Friday and Saturday. On other nights there is usually a table, and the seats at the bar are always first come, first served.", zh: "周五、周六最好先预订。其他晚上一般有空位，吧台座位不接受预订，先到先坐。" } },
      { q: { en: "Can you cook for allergies and special diets?", zh: "过敏或有忌口怎么办？" }, a: { en: "Yes. Vegetarian, vegan and gluten free dishes are marked on the menu. Tell us about an allergy when you book and the chef will go through the menu with you.", zh: "可以。菜单上标明了素食、纯素和无麸质菜品。预订时告诉我们过敏情况，主厨会和您逐道确认。" } },
      { q: { en: "Are children welcome?", zh: "可以带孩子吗？" }, a: { en: "Yes, all evening. We have high chairs, and children can have half a main for half the price.", zh: "欢迎，整晚都可以。店里有儿童椅，孩子可以点半份主菜，价格减半。" } },
      { q: { en: "Is there step-free access?", zh: "轮椅方便进出吗？" }, a: { en: "Yes. The front door, the dining room and one restroom are all on street level.", zh: "方便。正门、大堂和一间洗手间都在一楼，没有台阶。" } },
      { q: { en: "Can we bring our own cake or wine?", zh: "可以自带蛋糕或酒吗？" }, a: { en: "Cakes are welcome at no charge. Wine is $20 a bottle to open and serve.", zh: "自带蛋糕不收费。自带葡萄酒开瓶费每瓶 $20。" } },
      { q: { en: "How do I change or cancel?", zh: "怎么改期或取消？" }, a: { en: "Call us by noon on the day, free of charge. For groups of 9 or more, please give us three days.", zh: "当天中午 12 点前来电即可，不收费。9 位以上的聚餐请提前三天。" } },
    ],
  },
  visit: {
    title: { en: "Find us", zh: "地址与时间" },
    addressLabel: { en: "Address", zh: "地址" },
    street: { en: "214 Alder Street, Ashby Hill", zh: "阿什比山奥尔德街 214 号" },
    way: { en: "On the corner of Cooper Lane, opposite the library.", zh: "在库珀巷路口，图书馆对面。" },
    parkingLabel: { en: "Parking", zh: "停车" },
    parking: { en: "Free behind the restaurant, enter from Cooper Lane. Bus 14 stops at the door.", zh: "餐厅后面免费停车，从库珀巷进。14 路公交车就停在门口。" },
    hoursLabel: { en: "Hours", zh: "营业时间" },
    hours: [
      { day: { en: "Tuesday to Thursday", zh: "周二至周四" }, time: { en: "5 pm to 10 pm", zh: "17:00–22:00" } },
      { day: { en: "Friday and Saturday", zh: "周五、周六" }, time: { en: "5 pm to 11 pm", zh: "17:00–23:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "4 pm to 9 pm", zh: "16:00–21:00" } },
      { day: { en: "Monday", zh: "周一" }, time: { en: "Closed", zh: "休息" } },
    ],
    contactLabel: { en: "Contact", zh: "联系方式" },
    email: { en: "Email us", zh: "发邮件给我们" },
    map: { en: "Directions", zh: "查看路线" },
  },
  book: {
    closedDays: [1],
    title: { en: "Book a table", zh: "预订座位" },
    text: { en: "Send this and we call back the same day to confirm. For tonight, please call.", zh: "提交后我们当天回电确认。想订今晚的座位，请直接打电话。" },
    kind: { en: "What would you like to book?", zh: "想预订什么？" },
    kinds: [
      { name: { en: "A table, 1 to 8 guests", zh: "普通餐桌，1–8 位" }, min: 1, max: 8 },
      { name: { en: "The long table, 9 to 14 guests", zh: "长桌，9–14 位" }, min: 9, max: 14 },
      { name: { en: "The back room, 10 to 24 guests", zh: "独立包间，10–24 位" }, min: 10, max: 24 },
      { name: { en: "The whole restaurant, 25 to 60 guests", zh: "全店包场，25–60 位" }, min: 25, max: 60 },
    ],
    day: { en: "Day", zh: "日期" },
    time: { en: "Time", zh: "时间" },
    chooseTime: { en: "Choose", zh: "请选择" },
    times: [
      { en: "5:00 pm", zh: "17:00" },
      { en: "5:30 pm", zh: "17:30" },
      { en: "6:00 pm", zh: "18:00" },
      { en: "6:30 pm", zh: "18:30" },
      { en: "7:00 pm", zh: "19:00" },
      { en: "7:30 pm", zh: "19:30" },
      { en: "8:00 pm", zh: "20:00" },
    ],
    guests: { en: "Guests", zh: "人数" },
    name: { en: "Your name", zh: "姓名" },
    phone: { en: "Phone", zh: "电话" },
    note: { en: "Allergies or requests (optional)", zh: "过敏或其他要求（选填）" },
    dayError: { en: "Choose a day from tomorrow on. We are closed on Mondays.", zh: "请选明天或以后的日期，周一休息。" },
    timeError: { en: "Please choose a time.", zh: "请选择时间。" },
    guestsError: { en: "Enter a number that fits the booking above.", zh: "人数要和上面选的类型相符。" },
    nameError: { en: "Please enter your name.", zh: "请填写姓名。" },
    phoneError: { en: "Enter a phone number with at least 7 digits.", zh: "请填写至少 7 位的电话号码。" },
    send: { en: "Request this booking", zh: "提交预订" },
    doneTitle: { en: "Your request looks good", zh: "信息填写完整" },
    doneText: { en: "This is a sample form, so nothing was sent. Connect it to the restaurant's inbox before you go live. Until then, please call to book.", zh: "这是示例表单，内容没有发送。上线前请接到餐厅的收件箱，在那之前请打电话预订。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  footer: {
    text: { en: "Neighborhood restaurant in Ashby Hill. Dinner cooked over fire, Tuesday to Sunday.", zh: "阿什比山的街坊餐厅，周二至周日供应明火现烤的晚餐。" },
    rights: { en: "© 2026 {brand}. Sample content: replace names, dishes, prices and photos with your own.", zh: "© 2026 {brand}。示例内容，请换成您自己的姓名、菜品、价格和照片。" },
  },
};
```

## 15. Interaction
- Buttons rise 2px and change color in 200ms: white turns gold, dark turns rust `#9a4a16`.
- "Book a table" sets the booking type to a normal table, "Ask about a group" sets it to the back room, then both jump to the form. Jumps are instant, with `scroll-padding-top` equal to the header height.

## 16. Responsive
- 1366 and 1280: same as 1440, text column 960px with 203px and 160px on each side.
- 1024: phone-style header 88px tall, text column 944px, photo grid in 3 columns.
- 768: headline 48px, menu still in 2 columns with a 48px gap, questions and find us stacked, 40px side padding.
- 390×844: everything in one column except the photo grid (2 columns), headline 36px, headings 28px, section padding 72px, 20px side padding.

## 17. Reduced motion / fallback
- With `prefers-reduced-motion`, all transitions and the menu fade are off. No content is ever hidden while it waits for scrolling, 0 elements start transparent.

## 18. Design constraints
- Use only the six colors in `CONTENT.colors` and mixes of them, plus `#b3261e` and `#a01c15` for form errors. Gold only appears on dark sections.
- No shadows, no pills, no rounded photos. Radius is 3px on buttons and fields and 0 on photos.
- No scroll effects, no video, no carousel.
- No awards, ratings, licence numbers or guest counts. Reviews stay labeled as samples.

## 19. Acceptance check (1440×900 and 390×844)
- 1440: headline on three lines at the left, whole plate visible on the right, no hard edge between photo and panel, both buttons above the fold.
- 390: plate photo, headline, address, both buttons and the menu link fit in the first 844px.
- The booking button stays visible in the header while scrolling, and is in the phone menu.
- An empty form shows five messages, a Monday is refused, 9 guests at a normal table are refused.
- Switching to 中文 changes every text and leaves no single character alone on a line.
- Content: no real brands, logos or domains.
