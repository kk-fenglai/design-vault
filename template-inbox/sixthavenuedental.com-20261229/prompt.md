# Prompt: Pennycress Dental "Your local dentist in Wrenfield" clinic site

Build a full-page **website for a fictional local general dental clinic, Pennycress Dental**, that any family dentist can fill with its own details. The first thing a visitor sees is a dark green panel with the headline "Your local dentist" over a gold second line "in Wrenfield", a gold "Book a visit" button and a tappable phone number, beside a bright photo of the dentist shaking a patient's hand. Below it the page scrolls normally through a first-visit guide, services with prices, the team, reviews, insurance and payment, questions, contact details with a request form, an urgent-visit band and a footer. Use React with plain CSS in one style block (Tailwind CSS v4 may sit beside it, no utility classes are needed) and lucide-react for icons. No animation library. Photos are listed with exact URLs in `CONTENT.photos`. Fonts from Google Fonts: Gupter 400 for headings, Onest 400, 500, 600 for text, Noto Serif SC 500 and Noto Sans SC 400, 500, 600 for Chinese. With an EN / 中文 switch (English by default). If the user gives their own clinic name, phone, colors, prices, team or photos, use those instead of the samples.

## 1. Scene and scale
- Reference viewport 1440×900. Content sits in `.wrap`: 1200px of content, centered, with side padding of 40px below 1200px and 20px below 700px. Most sections use a 12-column grid.
- Section backgrounds in order: green `#16423b` (bar and hero), paper `#f5f8f5` (first visit), mint `#dfe9e3` (services), paper (team), green (reviews), paper (insurance, questions), mint (contact), `#10302c` (urgent band), green (footer).
- Every color a buyer may change is in `CONTENT.colors` and becomes a CSS variable of the same name (`--green`, `--deep`, `--paper`, `--mint`, `--gold`, `--ink`, `--soft`). Preview pages set them on `<html>`, React sets them on the root `div.pc`. Lines and pale text are mixed from these seven, so they follow along.

## 2. Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Gupter&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500&family=Onest:wght@400;500;600&display=swap`

This is the full stylesheet. The numbers in the sections below repeat its main values.
```css
@import url("https://fonts.googleapis.com/css2?family=Gupter&family=Noto+Sans+SC:wght@400;500;600&family=Noto+Serif+SC:wght@500&family=Onest:wght@400;500;600&display=swap");
.pc, .pc * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; scroll-padding-top: 80px; }
html, body { overflow-x: clip; }
html:has(.bar.open) { overflow: hidden; }
body { margin: 0; background: #f5f8f5; }
.pc { --pale: color-mix(in srgb, var(--paper) 78%, transparent); --line: color-mix(in srgb, var(--ink) 16%, transparent); --line-dark: color-mix(in srgb, var(--paper) 20%, transparent); background: var(--paper); color: var(--ink); font: 400 18px/1.6 "Onest", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.pc a { color: inherit; text-decoration: none; }
.pc ul, .pc ol { list-style: none; }
.pc img { display: block; width: 100%; height: 100%; object-fit: cover; }
.pc button, .pc input, .pc select { font: inherit; color: inherit; }
.pc button { border: 0; background: none; cursor: pointer; }
.pc svg { flex: none; }
.pc em, .pc address { font-style: normal; }
.pc b { font-weight: 500; }
.pc [hidden] { display: none !important; }
.pc :focus-visible { outline: 3px solid var(--green); outline-offset: 3px; }
.bar :focus-visible, .hero :focus-visible, .reviews :focus-visible, .urgent :focus-visible, .foot :focus-visible { outline-color: var(--gold); }
.wrap { width: 100%; max-width: 1280px; margin: 0 auto; padding: 0 40px; }
.grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 40px; }
.pc h1, .pc h2, .pc h3, .pc blockquote { font-family: "Gupter", "Noto Serif SC", serif; font-weight: 400; text-wrap: balance; }
.pc h1 { font-size: 66px; line-height: 1.04; letter-spacing: -0.02em; }
.pc h2 { font-size: 56px; line-height: 1.08; letter-spacing: -0.02em; }
.pc h3 { font-size: 26px; line-height: 1.2; letter-spacing: -0.01em; }
.photo { overflow: hidden; border-radius: 6px; }

.pc .btn { display: inline-flex; align-items: center; justify-content: center; gap: 14px; height: 52px; padding: 0 24px; font-size: 16px; font-weight: 500; line-height: 1; white-space: nowrap; transition: transform .2s, background-color .2s, box-shadow .2s; }
.pc .btn:hover { transform: translateY(-2px); }
.pc .btn-main { background: var(--gold); color: var(--ink); }
.pc .btn-main:hover { background: color-mix(in srgb, var(--gold) 80%, white); }
.pc .btn-light { background: var(--paper); color: var(--ink); }
.pc .btn-light:hover { background: var(--mint); }
.pc .btn-line { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ink) 35%, transparent); }
.pc .btn-line:hover { box-shadow: inset 0 0 0 2px var(--green); }
.pc .btn-green { background: var(--green); color: var(--paper); }
.pc .btn-green:hover { background: var(--deep); }
.acts { display: flex; flex-wrap: wrap; gap: 12px; }

.bar { position: sticky; z-index: 10; top: 0; background: var(--green); color: var(--paper); }
.bar nav { display: flex; align-items: center; justify-content: space-between; gap: 24px; height: 80px; }
.logo { display: flex; align-items: center; gap: 12px; }
.logo svg { color: var(--gold); }
.logo span { max-width: 130px; font: 400 23px/1.02 "Gupter", serif; }
.links { display: flex; gap: 28px; font-size: 15px; font-weight: 500; white-space: nowrap; }
.links a, .tel, .foot li a { transition: color .2s; }
.links a:hover, .tel:hover, .foot li a:hover { color: var(--gold); }
.tools { display: flex; align-items: center; gap: 18px; font-size: 15px; }
.tel { font-weight: 500; white-space: nowrap; }
.lang { display: flex; }
.lang button { min-width: 34px; height: 40px; padding: 0 5px; font-size: 14px; font-weight: 500; white-space: nowrap; color: var(--pale); }
.lang button[aria-pressed="true"] { color: var(--paper); text-decoration: underline; text-decoration-color: var(--gold); text-decoration-thickness: 2px; text-underline-offset: 6px; }
.pc .tools .btn { height: 44px; padding: 0 20px; font-size: 15px; }
.menu { display: none; width: 44px; height: 44px; align-items: center; justify-content: center; }
.menu .lucide-x, .bar.open .menu .lucide-menu { display: none; }
.bar.open .menu .lucide-x { display: block; }
.panel { display: none; }
@keyframes appear { from { opacity: 0; } }

.hero { display: flex; align-items: center; min-height: max(620px, calc(100vh - 80px)); min-height: max(620px, calc(100svh - 80px)); padding: 48px 0; background: var(--green); color: var(--paper); }
.hero .grid { grid-template-rows: auto auto; row-gap: 36px; }
.hero-text { grid-column: 1 / span 6; align-self: end; }
.hero h1 span { display: block; }
.gold { color: var(--gold); }
.hero-text > p { max-width: 500px; margin: 24px 0 32px; color: var(--pale); }
.hero-photo { position: relative; grid-column: 7 / span 6; grid-row: 1 / span 2; height: min(620px, calc(100vh - 176px)); height: min(620px, calc(100svh - 176px)); min-height: 480px; margin-left: 40px; }
.hero-photo img { border-radius: 20px; object-position: 50% 18%; }
.badge { position: absolute; left: -28px; top: 32px; padding: 11px 22px; border-radius: 999px; background: var(--gold); color: var(--ink); font-size: 16px; font-weight: 500; line-height: 1.4; }
.facts { grid-column: 1 / span 6; display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; align-self: start; border-top: 1px solid var(--line-dark); padding-top: 24px; }
.facts a { padding-left: 24px; border-left: 1px solid var(--line-dark); transition: transform .2s; }
.facts a:first-child { padding-left: 0; border: 0; }
.facts a:hover { transform: translateY(-2px); }
.facts b { display: block; font: 400 31px/1.15 "Gupter", "Noto Serif SC", serif; }
.facts span { font-size: 15px; line-height: 1.4; color: var(--pale); }

.visit { padding: 104px 0; }
.visit .photo { grid-column: 1 / span 6; position: relative; }
.visit .photo img { position: absolute; inset: 0; transition: transform .6s; }
.visit .photo:hover img { transform: scale(1.02); }
.visit .grid > div:last-child { grid-column: 7 / span 6; padding: 8px 0 0 16px; }
.lead { margin-top: 18px; font-size: 20px; line-height: 1.5; }
.visit h3 { margin-top: 32px; }
.visit ol { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 14px; border-top: 1px solid var(--line); }
.visit ol li { padding: 16px 20px 18px 0; border-bottom: 1px solid var(--line); }
.visit ol li:nth-child(even) { padding: 16px 0 18px 24px; border-left: 1px solid var(--line); }
.visit ol span { display: block; margin-top: 3px; font-size: 16px; line-height: 1.5; color: var(--soft); }
.visit ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 24px; margin-top: 14px; font-size: 16px; line-height: 1.45; }
.visit ul li { position: relative; padding-left: 28px; }
.visit ul svg { position: absolute; left: 0; top: 3px; color: var(--green); }

.services { padding: 112px 0; background: var(--mint); }
.services .grid > div:first-child { grid-column: 1 / span 4; display: flex; flex-direction: column; align-items: flex-start; }
.services .photo { flex: 1 0 300px; position: relative; width: 100%; max-width: 330px; margin-top: 40px; }
.services .photo img { position: absolute; inset: 0; object-position: 76% 30%; }
.services .grid > div:first-child p { max-width: 330px; margin: 20px 0 28px; color: var(--soft); }
.services .grid > div:last-child { grid-column: 5 / span 8; }
.group + .group { margin-top: 48px; }
.group h3 { font-size: 30px; padding-bottom: 14px; color: var(--green); }
.group li { border-top: 1px solid var(--line); }
.group li:last-child { border-bottom: 1px solid var(--line); }
.group a { display: flex; column-gap: 24px; align-items: center; padding: 17px 0; }
.group a > div { flex: 1; min-width: 0; }
.group b { font-size: 19px; line-height: 1.35; }
.group span { display: block; margin-top: 2px; font-size: 16px; line-height: 1.5; color: var(--soft); }
.group em { text-align: right; white-space: nowrap; }
.group small { margin-right: 6px; font-size: 14px; color: var(--soft); }
.group strong { font-size: 19px; font-weight: 500; font-variant-numeric: tabular-nums; }
.group a > svg { flex: none; color: var(--green); transition: transform .2s; }
.group a:hover > svg { transform: translateX(4px); }
.group a:hover b { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }

.team { padding: 112px 0; }
.head { display: flex; align-items: end; justify-content: space-between; gap: 40px; margin-bottom: 48px; }
.head p { flex: none; max-width: 320px; font-size: 16px; color: var(--soft); }
.people { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 56px 40px; }
.people article { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 28px; align-items: center; }
.people article:first-child { grid-column: 1 / -1; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 72px; }
.people .photo { height: 300px; transition: transform .3s; }
.people article:hover .photo { transform: translateY(-3px); }
.people article:first-child .photo { height: 480px; }
.people article:first-child h3 { font-size: 40px; line-height: 1.1; }
.people p { color: var(--soft); font-size: 16px; }
.people article:first-child p { font-size: 18px; }
.people .role { margin: 4px 0 12px; color: var(--green); font-weight: 500; }
.people .btn { margin-top: 28px; }

.reviews { padding: 104px 0; background: var(--green); color: var(--paper); }
.reviews .intro { grid-column: 1 / span 4; }
.pc .reviews h2 { font-size: 44px; }
.reviews .intro p { max-width: 280px; margin-top: 16px; font-size: 16px; color: var(--pale); }
.reviews figure { grid-column: 5 / span 8; }
.reviews blockquote { font-size: 38px; line-height: 1.26; text-wrap: pretty; }
.reviews figcaption, .reviews li div { display: flex; flex-wrap: wrap; column-gap: 12px; margin-top: 22px; font-size: 16px; }
.reviews figcaption span, .reviews li span { color: var(--gold); }
.reviews ul { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 60px 0 44px; border-top: 1px solid var(--line-dark); }
.reviews li { display: flex; flex-direction: column; justify-content: space-between; padding: 30px 32px 6px; border-left: 1px solid var(--line-dark); }
.reviews li:first-child { padding-left: 0; border: 0; }
.reviews .acts { grid-column: 1 / -1; }

.faq { padding: 24px 0 112px; }
.faq .grid > div:first-child { grid-column: 1 / span 4; }
.faq .grid > div:first-child p { max-width: 300px; margin: 20px 0 28px; color: var(--soft); }
.faq .grid > div:last-child { grid-column: 5 / span 8; }
.faq details { border-top: 1px solid var(--line); }
.faq details:last-child { border-bottom: 1px solid var(--line); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 20px; min-height: 72px; padding: 14px 0; font-size: 20px; font-weight: 500; line-height: 1.35; cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--green); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { max-width: 640px; padding: 0 44px 26px 0; color: var(--soft); }

.contact { padding: 104px 0; background: var(--mint); }
.contact .grid > div:first-child { grid-column: 1 / span 5; }
.contact address { margin-top: 26px; font: 400 26px/1.25 "Gupter", "Noto Serif SC", serif; }
.contact .grid > div:first-child > p { max-width: 380px; margin-top: 8px; color: var(--soft); }
.big { display: inline-flex; align-items: center; gap: 12px; margin-top: 20px; min-height: 44px; font-size: 22px; font-weight: 500; }
.big:hover span { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 5px; }
.big svg { color: var(--green); }
.contact dl { margin: 20px 0 30px; border-top: 1px solid var(--line); }
.contact dl div { display: flex; justify-content: space-between; gap: 16px; padding: 13px 0; border-bottom: 1px solid var(--line); }
.contact dd { color: var(--soft); white-space: nowrap; }
.sheet { grid-column: 6 / span 7; margin-left: 24px; padding: 36px; border: 1px solid var(--line); border-radius: 6px; background: var(--paper); scroll-margin-top: 20px; }
.sheet h3 { font-size: 36px; }
.sheet h3 + p { margin-top: 6px; font-size: 16px; color: var(--soft); }
.sheet form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; align-items: start; }
.full { grid-column: 1 / -1; }
.field input, .field select { scroll-margin-top: 210px; }
.field label { display: block; margin-bottom: 6px; font-size: 15px; font-weight: 500; line-height: 1.3; }
.field input, .field select { display: block; width: 100%; height: 50px; padding: 0 14px; border: 1px solid #72807a; border-radius: 6px; background-color: #ffffff; font-size: 16px; }
.field select { appearance: none; padding-right: 40px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%23101a16' stroke-width='1.6'%3E%3Cpath d='M1 1.5l5 5 5-5'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 15px center; }
.field [aria-invalid="true"] { border: 2px solid #b3261e; padding-left: 13px; }
.error { margin-top: 7px; font-size: 15px; font-weight: 500; line-height: 1.35; color: #b3261e; }
.done { padding: 56px 0; text-align: center; }
.done > svg { display: block; margin: 0 auto 16px; color: var(--green); }
.done p { max-width: 440px; margin: 12px auto 26px !important; text-wrap: balance; }
.pc .done > button { display: block; margin: 14px auto 0; min-height: 44px; padding: 0 12px; font-size: 16px; font-weight: 500; text-decoration: underline; text-underline-offset: 5px; }

.insurance { padding: 104px 0 112px; }
.insurance h2 + p { margin-top: 18px; color: var(--soft); }
.insurance ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: 48px; border: 1px solid var(--line); }
.insurance li { padding: 32px 32px 36px; transition: background-color .3s, transform .3s; }
.insurance li + li { border-left: 1px solid var(--line); }
.insurance li svg { color: var(--green); }
.insurance h3 { margin: 18px 0 8px; }
.insurance li p { font-size: 16px; color: var(--soft); }

.urgent { overflow: hidden; position: relative; background: var(--deep); color: var(--paper); }
.urgent img { position: absolute; right: 0; top: 0; width: 60%; object-position: 50% 40%; }
.shade { position: absolute; inset: 0; background: linear-gradient(90deg, var(--deep) 41%, color-mix(in srgb, var(--deep) 0%, transparent) 72%); }
.urgent .wrap { position: relative; padding-top: 72px; padding-bottom: 72px; }
.urgent .grid > div { grid-column: 1 / span 6; }
.pc .urgent h2 { font-size: 50px; }
.urgent p { max-width: 470px; margin-top: 18px; color: var(--pale); }
.urgent p b { color: var(--paper); }
.urgent .acts { margin-top: 28px; }

.foot { padding: 80px 0 36px; background: var(--green); color: var(--paper); font-size: 16px; }
.foot .grid > div { grid-column: span 3; }
.foot .logo + p { max-width: 240px; margin-top: 18px; color: var(--pale); }
.pc .foot h3 { margin-bottom: 14px; font-size: 22px; color: var(--gold); }
.foot li { padding: 4px 0; }
.foot li a { display: inline-block; transition: color .2s, transform .2s; }
.foot li a:hover { transform: translateX(3px); }
.foot dl div { padding: 4px 0; }
.foot dd { font-size: 15px; color: var(--pale); }
.two { columns: 2; column-gap: 20px; }
.foot .legal { grid-column: 1 / -1; margin-top: 56px; padding-top: 22px; border-top: 1px solid var(--line-dark); font-size: 13px; color: var(--pale); }

@media (max-width: 1199px) {
  .links, .tel { display: none; }
  .menu { display: flex; }
  .bar.open .panel { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); align-content: start; column-gap: 40px; position: absolute; left: 0; right: 0; top: 100%; height: calc(100vh - 100%); height: calc(100dvh - 80px); overflow-y: auto; padding: 16px 40px 32px; border-top: 1px solid var(--line-dark); background: var(--green); animation: appear .2s; }
  .panel > a { padding: 13px 0; border-bottom: 1px solid var(--line-dark); font: 400 28px/1.25 "Gupter", "Noto Serif SC", serif; }
  .panel .acts { grid-column: 1 / -1; margin-top: 28px; }
  .grid { column-gap: 24px; }
  .pc h1 { font-size: 54px; }
  .pc h2 { font-size: 46px; }
  .hero-photo { margin-left: 28px; }
  .facts b { font-size: 26px; }
  .facts a { padding-left: 16px; }
  .facts { column-gap: 12px; }
  .visit ol, .visit ul { grid-template-columns: minmax(0, 1fr); }
  .visit ol li:nth-child(even) { padding: 16px 0 18px; border-left: 0; }
  .people article { grid-template-columns: minmax(0, 1fr); align-items: start; align-content: start; }
  .people article:first-child { gap: 40px; align-items: center; }
  .people .photo { height: 340px; }
  .people article:first-child .photo { height: 420px; }
  .reviews blockquote { font-size: 32px; }
  .sheet { margin-left: 0; padding: 28px; }
  .contact dl { font-size: 16px; }
}
@media (max-width: 899px) {
  .hero { display: block; min-height: 0; padding: 44px 0 48px; }
  .hero-text, .hero-photo, .facts, .visit .photo, .visit .grid > div:last-child, .services .grid > div:first-child, .services .grid > div:last-child, .reviews .intro, .reviews figure, .faq .grid > div:first-child, .faq .grid > div:last-child, .contact .grid > div:first-child, .sheet { grid-column: 1 / -1; }
  .hero-photo { grid-row: auto; height: 440px; min-height: 0; margin: 0; }
  .badge { left: 16px; top: 16px; }
  .visit .photo { height: 420px; }
  .visit .grid > div:last-child { padding: 36px 0 0; }
  .visit ol, .visit ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .visit ol li:nth-child(even) { padding: 16px 0 18px 24px; border-left: 1px solid var(--line); }
  .services, .team, .contact, .insurance, .reviews { padding: 80px 0; }
  .faq { padding: 0 0 80px; }
  .pc .urgent h2 { font-size: 40px; }
  .reviews ul { grid-template-columns: minmax(0, 1fr); margin: 40px 0 28px; }
  .reviews li, .reviews li:first-child { padding: 22px 0; border-left: 0; border-bottom: 1px solid var(--line-dark); }
  .reviews li div { margin-top: 10px; }
  .insurance ul { grid-template-columns: minmax(0, 1fr); margin-top: 32px; }
  .insurance li { padding: 24px 22px 26px; }
  .insurance li + li { border-left: 0; border-top: 1px solid var(--line); }
  .urgent img { width: 52%; }
  .services .photo { flex: none; max-width: none; height: 300px; margin-top: 32px; }
  .services .grid > div:last-child, .reviews figure, .faq .grid > div:last-child, .sheet { margin-top: 40px; }
  .people article:first-child { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .foot .grid > div { grid-column: span 6; margin-bottom: 32px; }
  .foot .legal { margin-top: 8px; }
}
@media (max-width: 699px) {
  html { scroll-padding-top: 72px; }
  .pc { font-size: 17px; }
  .wrap { padding: 0 20px; }
  .bar nav { height: 72px; gap: 8px; }
  .logo { gap: 8px; }
  .logo svg { width: 28px; }
  .logo span { max-width: 100px; font-size: 20px; }
  .tools { gap: 4px; }
  .lang button { min-width: 32px; padding: 0 4px; }
  .pc .tools .btn { height: 42px; margin-left: 4px; padding: 0 14px; }
  .menu { width: 40px; margin-right: -7px; }
  .bar.open .panel { grid-template-columns: minmax(0, 1fr); height: calc(100dvh - 72px); padding: 6px 20px 24px; }
  .panel > a { padding: 10px 0; font-size: 24px; }
  .panel .acts { margin-top: 20px; }
  .pc .panel .btn, .pc .hero .btn, .pc .reviews .btn, .pc .urgent .btn { width: 100%; justify-content: space-between; }
  .panel .btn > span, .hero .btn > span, .reviews .btn > span, .urgent .btn > span { flex: 1; }
  .acts { flex-direction: column; align-items: flex-start; gap: 10px; }
  .pc h1 { font-size: 43px; }
  .pc h2, .pc .reviews h2, .pc .urgent h2 { font-size: 38px; }
  .hero { padding: 30px 0 40px; }
  .hero .grid { row-gap: 26px; }
  .hero-text > p { margin: 14px 0 22px; line-height: 1.5; }
  .hero-photo { height: 370px; }
  .facts { padding-top: 0; border: 0; column-gap: 10px; }
  .facts a { padding-left: 12px; }
  .facts b { font-size: 21px; }
  .facts span { display: block; font-size: 14px; text-wrap: balance; }
  .visit { padding: 48px 0 64px; }
  .visit .photo { height: 340px; }
  .visit .grid > div:last-child { padding-top: 28px; }
  .lead { font-size: 18px; }
  .visit ol, .visit ul { grid-template-columns: minmax(0, 1fr); }
  .visit ol li, .visit ol li:nth-child(even) { padding: 14px 0 15px; border-left: 0; }
  .grid { grid-template-columns: minmax(0, 1fr); }
  .services, .team, .contact, .insurance, .reviews { padding: 64px 0; }
  .faq { padding: 0 0 64px; }
  .urgent .grid > div { grid-column: 1 / -1; }
  .services .photo { height: 230px; }
  .group a { column-gap: 14px; }
  .group em small { display: block; margin: 0 0 -4px; }
  .group b, .group strong { font-size: 18px; }
  .head { display: block; margin-bottom: 32px; }
  .head p { margin-top: 12px; }
  .people { grid-template-columns: minmax(0, 1fr); gap: 44px; }
  .people article { gap: 20px; }
  .people .photo, .people article:first-child .photo { height: 330px; }
  .people article:first-child h3 { font-size: 32px; }
  .people article:first-child p { font-size: 17px; }
  .reviews blockquote { font-size: 27px; line-height: 1.3; }
  .faq summary { min-height: 64px; font-size: 18px; }
  .faq details p { padding-right: 24px; }
  .sheet { padding: 26px 18px; }
  .sheet form { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .urgent img { width: 100%; height: 300px; }
  .shade { background: linear-gradient(180deg, color-mix(in srgb, var(--deep) 0%, transparent) 150px, var(--deep) 300px); }
  .urgent .wrap { padding-top: 280px; padding-bottom: 48px; }
  .foot { padding-top: 56px; }
  .foot .grid > div { grid-column: 1 / -1; }
}
@media (max-width: 379px) { .pc h1 { font-size: 37px; } .logo span { font-size: 18px; max-width: 88px; } .pc .tools .btn { padding: 0 10px; } .facts b { font-size: 18px; } }
html[lang="zh-CN"] .pc { word-break: keep-all; overflow-wrap: anywhere; }
html[lang="zh-CN"] .pc h1, html[lang="zh-CN"] .pc h2, html[lang="zh-CN"] .pc h3, html[lang="zh-CN"] .pc blockquote { font-weight: 500; letter-spacing: 0; line-height: 1.32; }
html[lang="zh-CN"] .pc h1 { font-size: 54px; }
html[lang="zh-CN"] .pc h2 { font-size: 46px; }
html[lang="zh-CN"] .pc .reviews h2, html[lang="zh-CN"] .pc .urgent h2 { font-size: 40px; }
html[lang="zh-CN"] .pc h3 { font-size: 24px; }
html[lang="zh-CN"] .pc .sheet h3 { font-size: 30px; }
html[lang="zh-CN"] .pc .reviews blockquote { font-size: 30px; line-height: 1.55; }
html[lang="zh-CN"] .pc .facts b { font-size: 26px; font-weight: 500; }
html[lang="zh-CN"] .pc .foot h3 { font-size: 20px; }
@media (max-width: 1199px) { html[lang="zh-CN"] .pc h1 { font-size: 44px; } html[lang="zh-CN"] .pc h2 { font-size: 38px; } html[lang="zh-CN"] .pc .facts b { font-size: 22px; } }
@media (max-width: 699px) { html[lang="zh-CN"] .pc h1 { font-size: 37px; } html[lang="zh-CN"] .pc h2, html[lang="zh-CN"] .pc .reviews h2, html[lang="zh-CN"] .pc .urgent h2 { font-size: 32px; } html[lang="zh-CN"] .pc .reviews blockquote { font-size: 22px; } html[lang="zh-CN"] .pc .facts b { font-size: 18px; } }
@media (prefers-reduced-motion: reduce) { .pc *, .pc *::before, .pc *::after { animation: none !important; transition: none !important; } }
```
- **Buttons:** 52px tall, square corners, Onest 500 16px, icon 14px after the label. Main = gold `#cfa03e` with `#101a16` text. Second = paper white. Outlined = 1px line on light backgrounds. The form's send button is green with white text. Hover changes last 200ms.
- **Corners:** 20px on the hero photo, 999px on its gold label, 6px on all other photos, the form sheet and the fields.

## 3. Navigation
- **Layout:** sticky green bar, 80px tall (72px below 700px): name left, six links in the middle, tools right.
- **Content:** a tooth outline drawn as one SVG path in gold, "Pennycress Dental" in Gupter on two lines; First visit, Services, Our team, Insurance, Urgent visits, Contact; EN / 中文 switch; phone number as a `tel:` link; gold "Book" button 44px tall.
- **Menu panel (below 1200px):** a `lucide Menu 26` button opens a green panel that fills the window under the bar: eight links in Gupter 28px (24px on phones) with 1px lines, then "Book a visit" and "Call (541) 555-0136". The page behind stops scrolling.
- **Motion:** the panel fades in over 200ms. It closes on a link, on the button and on Escape.

## 4. Hero
- **Layout:** together with the bar one screen tall (`100svh`). Text over columns 1 to 6, photo over 7 to 12, up to 620px tall.
- **Content:** `h1` in Gupter 66px, line height 1.04, tracking -0.02em, first line paper white, second line gold; one 18px paragraph with the services and the street; "Book a visit" (gold, to `#book`) with `lucide ArrowRight 18` and "Call (541) 555-0136" (white, `tel:` link) with `lucide Phone 18`, 12px apart; then a 1px line and three linked facts: "60 minutes / for your first visit", "Same day / if you call before 11 am", "Saturdays / open 9 am to 1 pm", 31px and 15px.
- **Photo label:** gold pill "New patients welcome", 32px from the top, reaching 28px past the left edge of the photo.
- **Motion:** none on load. A fact rises 2px on hover in 200ms.

## 5. First visit
- **Layout:** paper, 104px above and below. Photo over columns 1 to 6, as tall as the text beside it.
- **Content:** `h2` in Gupter 56px, a 20px lead, "What happens" with four steps in a 2×2 grid split by 1px lines, "What to bring" with four items and `lucide Check 18`.
- **Motion:** the photo scales to 1.02 inside its frame on hover in 600ms.

## 6. Services and prices
- **Layout:** mint, 112px above and below. Heading, note, phone button and a photo over columns 1 to 4; the list over 5 to 12.
- **Content:** three groups with a 30px green heading: Preventive care, Restorative care, Urgent visits. Three rows each: name 19px 500, one line of 16px text, price on the right with a small "from" where needed, `lucide ArrowRight 20`. A row links to the form and selects that service there. Rows in a group with `byPhone: true` (urgent visits) dial the clinic and show `lucide Phone 20` instead. The note says prices are samples.
- **Motion:** the arrow moves 4px to the right and the name is underlined on hover in 200ms.

## 7. Team
- **Layout:** heading left and note right, then the dentist across the full width (photo 7 parts and 480px tall, text 5 parts, 72px gap), then two people side by side with 240×300px photos.
- **Content:** name in Gupter, role in green 500, two to four lines about what this person does for the patient. "Book a visit" under the dentist. The note says names and photos are samples.
- **Photo crop:** `CONTENT.crops` gives each portrait a focus point and a zoom.
- **Motion:** the photo rises 3px on hover in 300ms.

## 8. Reviews
- **Layout:** green, 104px above and below. Heading and note over columns 1 to 4, one long quote in Gupter 38px over 5 to 12, then three short reviews in a row split by 1px lines, then both buttons.
- **Content:** name 500 and the kind of visit in gold. The note says reviews and names are invented. No portraits and no star scores.
- **Motion:** none on scroll, 0ms; everything is visible from the start.

## 9. Insurance and payment
- **Layout:** heading and one line, then three cells in one 1px frame.
- **Content:** `lucide ShieldCheck`, `Wallet`, `CalendarDays` at 28px; With insurance, Without insurance, Monthly payments, two or three lines each. The payment terms are marked as samples.
- **Motion:** none on scroll, 0ms; everything is visible from the start.

## 10. Questions
- **Layout:** heading, one line and an outlined phone button over columns 1 to 4; six `<details>` rows over 5 to 12. The first one is open.
- **Content:** summaries 20px 500, at least 72px tall, 1px lines, `lucide Plus 22` in green. Topics: insurance, no insurance, nerves, X-rays, how often, changing a visit.
- **Motion:** the plus turns 45° in 300ms when a row opens.

## 11. Contact, hours and request form
- **Layout:** mint. Address over columns 1 to 5, form sheet over 6 to 12.
- **Content:** street in Gupter 26px, how to get there, phone 22px, four rows of opening hours, "Directions". Form "Book a visit": name, phone, service, been here before, day, time, insurance plan (optional), "Send my request".
- **Style:** paper sheet, 1px line, radius 6px, padding 36px. Fields 50px tall, white, 1px `#72807a`, visible 15px 500 labels, two per row, 20px apart.
- **Motion:** none on scroll, 0ms; everything is visible from the start.

## 12. Urgent band
- **Layout:** `#10302c`, photo on the right 60%, a left-to-right layer from solid at 41% to clear at 72%, text in the left half.
- **Content:** `h2` "Toothache today? Call us first", when to call, a bold line that says to call 911 for trouble breathing or swallowing, "Call (541) 555-0136" (gold) and "Ask us to call back" (white, selects "Toothache or swelling" in the form).
- **Motion:** none on scroll, 0ms; everything is visible from the start.

## 13. Footer
- **Layout:** green, four columns of three: name and one line, Visit, Hours, On this page.
- **Content:** headings Gupter 22px in gold, links 16px, a 13px copyright line under a 1px line that says the content is a sample.
- **Motion:** links move 3px to the right on hover in 200ms.

## 14. Interaction
- No scroll effects: nothing is hidden and then revealed, so a fast jump down the page never shows an empty area.
- Form: on submit check name (not empty), phone (at least 7 digits), service, day (today or later, and not a weekday listed in `CONTENT.book.closedDays`) and time. Each wrong field gets a 2px `#b3261e` border, `aria-invalid="true"` and its own 15px message below it, and the first wrong field takes focus. When all are right the form is replaced by a panel with `lucide CircleCheck 48`, "Your request looks good", a sentence that says nothing was sent because the form is not connected yet, the phone button and "Edit my request". Mark the place in code where the inbox gets connected.
- In-page links jump straight to the section and stop below the bar (`scroll-padding-top`). No scroll listeners.

## 15. Language (EN / 中文)
- The switch sits in the bar: two buttons "EN" and "中文"; the active one is underlined 2px. It stays visible on phones.
- Default English. A click saves `localStorage.lang` (inside try/catch). `?lang=zh` or `?lang=en` in the address wins over the saved choice. Set `<html lang>` to `en` or `zh-CN` and change the page title too.
- All copy comes from this one object through `t({ en, zh })`; `{brand}` becomes the clinic name. In Chinese, put a zero-width space between words from `Intl.Segmenter` and use `word-break: keep-all`, so no word is split across lines. In sentences of 19 to 40 characters, leave clauses of up to 14 characters unmarked, so they wrap after a comma.
```js
const CONTENT = {
  brand: "Pennycress Dental",
  phone: "(541) 555-0136",
  phoneLink: "tel:+15415550136",
  mapLink: "https://www.google.com/maps/search/?api=1&query=dentist",
  colors: { green: "#16423b", deep: "#10302c", paper: "#f5f8f5", mint: "#dfe9e3", gold: "#cfa03e", ink: "#101a16", soft: "#52605a" },
  photos: {
    hero: "https://images.pexels.com/photos/6812577/pexels-photo-6812577.jpeg?auto=compress&cs=tinysrgb&w=1080&h=1160&fit=crop&crop=top",
    visit: "https://images.pexels.com/photos/6812510/pexels-photo-6812510.jpeg?auto=compress&cs=tinysrgb&w=1080&h=1240&fit=crop&crop=left",
    services: "https://images.pexels.com/photos/6812570/pexels-photo-6812570.jpeg?auto=compress&cs=tinysrgb&w=800",
    team1: "https://images.pexels.com/photos/6812458/pexels-photo-6812458.jpeg?auto=compress&cs=tinysrgb&w=1100",
    team2: "https://images.pexels.com/photos/6812571/pexels-photo-6812571.jpeg?auto=compress&cs=tinysrgb&w=1300",
    team3: "https://images.pexels.com/photos/6812426/pexels-photo-6812426.jpeg?auto=compress&cs=tinysrgb&w=900&h=1125&fit=crop&crop=right",
    urgent: "https://images.pexels.com/photos/6812560/pexels-photo-6812560.jpeg?auto=compress&cs=tinysrgb&w=1300",
  },
  crops: {
    team1: { focus: "40% 30%", zoom: 1 },
    team2: { focus: "82% 42%", zoom: 1.45 },
    team3: { focus: "0% 28%", zoom: 1.6 },
  },
  pageTitle: { en: "{brand} | Dentist in Wrenfield", zh: "{brand}｜雷恩菲尔德牙科诊所" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
    services: { en: "Services", zh: "诊疗项目" },
    visit: { en: "First visit", zh: "初次就诊" },
    team: { en: "Our team", zh: "诊所团队" },
    reviews: { en: "Reviews", zh: "患者评价" },
    questions: { en: "Questions", zh: "常见问题" },
    contact: { en: "Contact", zh: "联系我们" },
    insurance: { en: "Insurance", zh: "保险与付款" },
    urgent: { en: "Urgent visits", zh: "急诊" },
    book: { en: "Book", zh: "预约" },
    bookLong: { en: "Book a visit", zh: "预约就诊" },
    call: { en: "Call", zh: "致电" },
  },
  hero: {
    title: { en: "Your local dentist", zh: "您身边的牙医，" },
    place: { en: "in Wrenfield", zh: "就在雷恩菲尔德" },
    text: { en: "Checkups, fillings, crowns and urgent visits for adults and children, at 28 Mill Lane.", zh: "为大人和孩子做检查、补牙、牙冠和急诊，就在米尔巷 28 号。" },
    facts: [
      { name: { en: "60 minutes", zh: "60 分钟" }, text: { en: "for your first visit", zh: "留给初次就诊" }, href: "#visit" },
      { name: { en: "Same day", zh: "当天可约" }, text: { en: "if you call before 11 am", zh: "上午 11 点前来电" }, href: "#urgent" },
      { name: { en: "Saturdays", zh: "周六也开" }, text: { en: "open 9 am to 1 pm", zh: "9:00–13:00" }, href: "#contact" },
    ],
    badge: { en: "New patients welcome", zh: "欢迎新患者" },
    photoAlt: { en: "The dentist shakes hands with a smiling patient beside the treatment chair", zh: "牙医在诊疗椅旁与面带笑容的患者握手" },
  },
  visit: {
    title: { en: "Your first visit", zh: "初次就诊" },
    lead: { en: "Allow an hour. We check, polish and explain. Fillings and other treatment wait until you have agreed to a plan.", zh: "请预留一小时。先检查、洗牙，再讲清楚情况。补牙等治疗，等您同意方案后再做。" },
    stepsLabel: { en: "What happens", zh: "就诊过程" },
    steps: [
      { name: { en: "A short talk", zh: "先聊几句" }, text: { en: "Your health, your medicines and anything that worries you.", zh: "了解健康状况、正在吃的药，以及您担心的事。" } },
      { name: { en: "Checkup and X-rays", zh: "检查与拍片" }, text: { en: "Teeth, gums and bite. X-rays only if we need them.", zh: "检查牙齿和牙龈，必要时拍片。" } },
      { name: { en: "Scale and polish", zh: "洗牙" }, text: { en: "Usually in the same visit, about 25 minutes.", zh: "一般当次完成，约 25 分钟。" } },
      { name: { en: "A written plan", zh: "书面方案" }, text: { en: "What can wait, what cannot, and the price of each step.", zh: "写明哪些可以等、哪些要尽快做，以及每一步的价格。" } },
    ],
    bringLabel: { en: "What to bring", zh: "请带上" },
    bring: [
      { en: "Photo ID", zh: "带照片的证件" },
      { en: "Insurance card, if you have one", zh: "保险卡（如有）" },
      { en: "A list of your medicines", zh: "正在服用的药品清单" },
      { en: "X-rays from the last year", zh: "近一年的牙片" },
    ],
    photoAlt: { en: "The dentist and a patient look at a scan together in the treatment room", zh: "牙医和患者在诊室里一起看牙片" },
  },
  services: {
    title: { en: "Dental services", zh: "诊疗项目" },
    text: { en: "Choose a service to book it. Urgent visits are booked by phone. Prices are samples, before insurance.", zh: "点任意一项即可预约，急诊直接拨打电话。价格为示例，未扣除保险。" },
    photoAlt: { en: "The dentist treats a patient in the chair", zh: "牙医正在为诊疗椅上的患者治疗" },
    from: { en: "from", zh: "起价" },
    groups: [
      { name: { en: "Preventive care", zh: "预防保健" }, byPhone: false, items: [
        { name: { en: "Checkup and polish", zh: "检查与洗牙" }, text: { en: "Exam, polish and any X-rays you need. Twice a year for most.", zh: "含检查、洗牙和必要的牙片。" }, price: "$140", from: false },
        { name: { en: "Children's checkup", zh: "儿童口腔检查" }, text: { en: "For ages 1 to 17. A parent can stay in the room.", zh: "适合 1 至 17 岁，家长可以陪同。" }, price: "$85", from: false },
        { name: { en: "Sealants and fluoride", zh: "窝沟封闭与涂氟" }, text: { en: "A thin coat that helps protect back teeth from decay.", zh: "给后牙涂保护膜，预防蛀牙。" }, price: "$45", from: true },
      ] },
      { name: { en: "Restorative care", zh: "牙齿修复" }, byPhone: false, items: [
        { name: { en: "Fillings", zh: "补牙" }, text: { en: "Tooth-colored fillings, usually done in one visit.", zh: "颜色接近牙齿，一般一次补好。" }, price: "$180", from: true },
        { name: { en: "Crowns and bridges", zh: "牙冠与牙桥" }, text: { en: "For a weak or missing tooth. Two visits, two weeks apart.", zh: "用于脆弱或缺失的牙，分两次做，间隔两周。" }, price: "$1,150", from: true },
        { name: { en: "Root canal treatment", zh: "根管治疗" }, text: { en: "Treats an infected tooth so that you can keep it.", zh: "治疗感染的牙齿，尽量把牙留住。" }, price: "$790", from: true },
      ] },
      { name: { en: "Urgent visits", zh: "急诊" }, byPhone: true, items: [
        { name: { en: "Toothache or swelling", zh: "牙痛或肿胀" }, text: { en: "We find the cause and ease the pain first.", zh: "先找出原因，缓解疼痛。" }, price: "$95", from: false },
        { name: { en: "Broken tooth or lost filling", zh: "牙齿断裂或补牙脱落" }, text: { en: "Bring the piece with you if you have it.", zh: "断下来的部分请一起带来。" }, price: "$160", from: true },
        { name: { en: "Knocked-out tooth", zh: "牙齿被撞掉" }, text: { en: "Call at once. Keep an adult tooth in milk on the way.", zh: "请马上来电，恒牙泡在牛奶里。" }, price: "$210", from: true },
      ] },
    ],
  },
  team: {
    title: { en: "The people you will meet", zh: "您会见到的人" },
    note: { en: "Sample names and photos. Replace them with your own team.", zh: "以下为示例姓名和照片，请换成您自己的团队。" },
    people: [
      { name: { en: "Dr. Tomas Varga", zh: "托马斯·瓦尔加医生" }, role: { en: "Dentist and owner", zh: "牙医、诊所负责人" }, text: { en: "Tomas does the checkups, fillings, crowns and root canals himself, so you see the same dentist each time. He shows you the scan first and explains it in plain words. If you are nervous, tell him: he will stop whenever you raise a hand.", zh: "检查、补牙、牙冠和根管治疗都由他亲自做，每次来见到的都是同一位医生。他会先给您看牙片，讲清楚情况。中途您一举手，他就停。" }, alt: { en: "Sample portrait: a dentist in navy scrubs smiles beside the treatment chair", zh: "示例照片：穿藏青色工作服的牙医在诊疗椅旁微笑" } },
      { name: { en: "Lena Moreau", zh: "莱娜·莫罗" }, role: { en: "Dental hygienist", zh: "口腔卫生师" }, text: { en: "Lena does the polishing, sealants and fluoride, and helps Dr. Varga during treatment.", zh: "负责洗牙、窝沟封闭和涂氟，治疗时协助瓦尔加医生。" }, alt: { en: "Sample portrait: a hygienist in a mask and dark scrubs at work", zh: "示例照片：戴口罩、穿深色工作服的卫生师正在工作" } },
      { name: { en: "Nora Quist", zh: "诺拉·奎斯特" }, role: { en: "Front desk", zh: "前台" }, text: { en: "Nora answers the phone, finds you a time and checks your insurance before you come in.", zh: "接听电话、安排时间，并在您来之前查好保险。" }, alt: { en: "Sample portrait: the receptionist in a black shirt holds a notebook", zh: "示例照片：穿黑衬衫的前台拿着记事本" } },
    ],
  },
  reviews: {
    title: { en: "Patient reviews", zh: "患者评价" },
    note: { en: "Sample reviews with invented names. Replace them with real ones.", zh: "以下评价和姓名均为虚构示例，请换成真实评价。" },
    main: { text: { en: "I had put off the dentist for six years. Nobody lectured me. I got a clear plan, a price for each step, and I have not missed a checkup since.", zh: "六年没看牙，来了也没人说教。方案清楚，每步都写明价格。现在每次检查我都按时来。" }, name: { en: "Marian T.", zh: "玛丽安" }, job: { en: "Checkup and two fillings", zh: "检查加补两颗牙" } },
    items: [
      { text: { en: "Called at nine with a cracked tooth, sat in the chair by two.", zh: "早上九点打电话说牙裂了，下午两点就看上了。" }, name: { en: "Owen B.", zh: "欧文" }, job: { en: "Urgent visit", zh: "急诊" } },
      { text: { en: "My daughter now asks when we are going back. That says it all.", zh: "女儿现在会问什么时候再去，这就够说明问题了。" }, name: { en: "Priya S.", zh: "普里娅" }, job: { en: "Children's checkup", zh: "儿童口腔检查" } },
      { text: { en: "Nora sorted out my insurance before I arrived. The bill matched.", zh: "我到之前诺拉就查好了保险，账单和她说的一样。" }, name: { en: "Carl H.", zh: "卡尔" }, job: { en: "Crown", zh: "牙冠" } },
    ],
  },
  faq: {
    title: { en: "Common questions", zh: "常见问题" },
    text: { en: "Something else on your mind? The front desk is happy to help.", zh: "还有别的问题？前台很乐意帮忙。" },
    items: [
      { q: { en: "Do you take my insurance?", zh: "你们接受我的保险吗？" }, a: { en: "We work with most dental plans. Call with the name on your card and we will tell you what it pays before you book.", zh: "多数牙科保险都能用。来电告诉我们卡上的保险名称，预约前就知道能报多少。" } },
      { q: { en: "What if I have no insurance?", zh: "没有保险怎么办？" }, a: { en: "You pay the listed price and get a written total before we start. Larger treatments can be split into monthly payments.", zh: "按价目付款，开始前给您书面总价。费用较高的治疗可以分月付。" } },
      { q: { en: "I am nervous about the dentist. Can you help?", zh: "我怕看牙，怎么办？" }, a: { en: "Yes. Tell us when you book and we will plan a longer visit. You can stop at any time by raising a hand.", zh: "请在预约时告诉我们，我们会多留时间。过程中一举手就停。" } },
      { q: { en: "Will I need X-rays?", zh: "一定要拍片吗？" }, a: { en: "Not always. Bring any from the last year and we will use those first. New ones are included in the checkup price.", zh: "不一定。近一年拍过的牙片请带来。需要新拍的话，费用已含在检查里。" } },
      { q: { en: "How often should I have a checkup?", zh: "多久检查一次？" }, a: { en: "Twice a year suits most people. If your teeth and gums are healthy we may suggest once a year.", zh: "多数人每年两次。牙齿和牙龈都健康的话，一年一次也可以。" } },
      { q: { en: "How do I change or cancel a visit?", zh: "怎么改期或取消？" }, a: { en: "Call us at least 24 hours before and there is no charge.", zh: "提前 24 小时打电话即可，不收费。" } },
    ],
  },
  contact: {
    title: { en: "Contact and hours", zh: "地址与营业时间" },
    street: { en: "28 Mill Lane, Wrenfield", zh: "雷恩菲尔德米尔巷 28 号" },
    way: { en: "Ground floor, next to the library. Free parking behind the building.", zh: "一楼，在图书馆旁边。楼后有免费停车位。" },
    map: { en: "Directions", zh: "查看路线" },
    hours: [
      { day: { en: "Monday to Thursday", zh: "周一至周四" }, time: { en: "8 am to 6 pm", zh: "8:00–18:00" } },
      { day: { en: "Friday", zh: "周五" }, time: { en: "8 am to 3 pm", zh: "8:00–15:00" } },
      { day: { en: "Saturday", zh: "周六" }, time: { en: "9 am to 1 pm", zh: "9:00–13:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "Closed", zh: "休息" } },
    ],
  },
  book: {
    closedDays: [0],
    title: { en: "Book a visit", zh: "预约就诊" },
    text: { en: "Send this and we call you back to agree on a time. In pain? Please call instead.", zh: "提交后我们会回电确认时间。如果正在疼，请直接打电话。" },
    name: { en: "Your name", zh: "姓名" },
    phone: { en: "Phone", zh: "电话" },
    service: { en: "What do you need?", zh: "需要什么服务？" },
    choose: { en: "Choose a service", zh: "请选择项目" },
    patient: { en: "Have you been here before?", zh: "以前来过吗？" },
    patientNew: { en: "No, I am new", zh: "没有，第一次来" },
    patientBack: { en: "Yes, I have", zh: "来过" },
    day: { en: "Preferred day", zh: "希望哪天来" },
    time: { en: "Preferred time", zh: "希望的时段" },
    chooseTime: { en: "Choose a time", zh: "请选择时段" },
    times: [
      { en: "Morning", zh: "上午" },
      { en: "Midday", zh: "中午" },
      { en: "Afternoon", zh: "下午" },
    ],
    insurance: { en: "Insurance plan (optional)", zh: "保险名称（选填）" },
    nameError: { en: "Please enter your name.", zh: "请填写姓名。" },
    phoneError: { en: "Please enter a phone number with at least 7 digits.", zh: "请填写至少 7 位的电话号码。" },
    serviceError: { en: "Please choose a service.", zh: "请选择项目。" },
    dayError: { en: "Please choose a day from today on. We are closed on Sundays.", zh: "请选今天或以后的日期，周日休息。" },
    timeError: { en: "Please choose a time.", zh: "请选择时段。" },
    send: { en: "Send my request", zh: "提交预约" },
    doneTitle: { en: "Your request looks good", zh: "信息填写完整" },
    doneText: { en: "This is a sample form, so nothing was sent. Connect it to the clinic's inbox before you go live. Until then, please call us.", zh: "这是示例表单，内容没有发送。上线前请接到诊所的收件箱，在那之前请打电话预约。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  insurance: {
    title: { en: "Insurance and payment", zh: "保险与付款" },
    text: { en: "You will know your share before any treatment starts.", zh: "治疗开始之前，您就知道自己要付多少。" },
    items: [
      { name: { en: "With insurance", zh: "有保险" }, text: { en: "Bring your card. We check your plan, send the claim for you and ask you only for your share.", zh: "请带上保险卡。我们帮您查保额、提交理赔，您只付自己承担的部分。" } },
      { name: { en: "Without insurance", zh: "没有保险" }, text: { en: "Pay the listed price by card, cash or bank transfer. You get a written total first.", zh: "按价目付款，可刷卡、付现金或转账。我们先给书面总价。" } },
      { name: { en: "Monthly payments", zh: "分月付款" }, text: { en: "Split a treatment over $500 into six equal payments with no interest. Sample terms.", zh: "超过 $500 的治疗可分六个月等额付，不收利息。此为示例条款。" } },
    ],
  },
  urgent: {
    title: { en: "Toothache today? Call us first", zh: "今天牙疼？请先打电话" },
    text: { en: "Call before 11 am and we can usually see you the same day. When we are closed, the recorded message gives the number for urgent care.", zh: "上午 11 点前来电，一般当天就能看。下班后，语音留言会告诉您急诊电话。" },
    danger: { en: "Trouble breathing or swallowing? Call 911 right away.", zh: "如果呼吸或吞咽困难，请立即拨打 911。" },
    book: { en: "Ask us to call back", zh: "请诊所回电" },
    service: { en: "Toothache or swelling", zh: "牙痛或肿胀" },
  },
  footer: {
    text: { en: "A general dental clinic for adults and children in Wrenfield.", zh: "雷恩菲尔德的全科牙科诊所，大人和孩子都看。" },
    visit: { en: "Visit", zh: "地址" },
    hours: { en: "Hours", zh: "营业时间" },
    pages: { en: "On this page", zh: "本页内容" },
    rights: { en: "© 2026 {brand}. Sample content: replace names, prices and photos with your own.", zh: "© 2026 {brand}。示例内容，请换成您自己的姓名、价格和照片。" },
  },
};
```

## 16. Load
- 0ms: everything in the first window is visible, no intro. The hero photo has `fetchpriority="high"`; every other photo has `loading="lazy"`.

## 17. Responsive
- 1280 and 1366: same layout, the photo gets shorter with the window.
- 900 to 1199: 40px margins, menu button instead of links, `h1` 54px, `h2` 46px, first-visit steps in one column.
- 700 to 899: hero text above the photo, services and form in one column, reviews and insurance as rows, footer in 2 columns.
- 390×844: 20px margins; bar with name, switch, "Book" and menu icon; `h1` 43px, `h2` 38px; both hero buttons full width above a 370px photo; every group in one column; the urgent photo on top with the text below. `h1` 37px below 380px.

## 18. Reduced motion / fallback
- With `prefers-reduced-motion`: 0ms transitions and no panel fade. Without scripts the whole English page is still there.

## 19. Design constraints
- Use only the colors listed above. Gold is for main buttons, small headings on green and the second headline line, never for large areas.
- No 3D, no video, no pinned scenes, no custom cursor, no parallax, no shadows.
- No invented licenses, awards, certification logos or patient numbers.
- Do not present photographed people as reviewers. Say that team portraits are samples.

## 20. Acceptance check (1440×900 and 390×844)
- First window: what the clinic does, the town, the phone number and one gold button are readable without scrolling at both sizes.
- The phone number dials from the bar, menu, hero, services, reviews, questions, contact, urgent band and footer.
- A preventive or restorative row opens the form with that service selected; an urgent row dials the clinic.
- Sending the empty form shows five messages and moves focus to the name field; a filled form shows the panel that says nothing was sent.
- At 390 the menu opens, closes with Escape, and no line of text touches the window edge.
- Changing `CONTENT.brand`, `phone`, `colors` or a price changes it everywhere it appears.
- Content: no real brands, logos or domains.
