# Prompt: Tillerby Plumbing "The local plumber who turns up on time" plumber site

Build a full-page **website for a fictional local plumbing company, Tillerby Plumbing**, that any plumber or home repair company can fill with its own details. The first thing a visitor sees is a navy hero with the town, one headline, a tappable phone number, an orange "Get a free quote" button and a white quote form over a photo of gloved hands fitting a pipe. Below it the page scrolls normally through services, about, steps with prices, finished jobs, reviews, questions, area with hours, a call to action and a footer. Use React with plain CSS in one style block (Tailwind CSS v4 may sit beside it, no utility classes are needed) and lucide-react for icons. No animation library. Photos are listed with exact URLs in `CONTENT.photos`. Fonts from Google Fonts: Gabarito 500, 600, 700 for headings, Hanken Grotesk 400, 500, 600 for text, Noto Sans SC 400, 500, 600, 800 for Chinese. With an EN / 中文 switch (English by default). If the user gives their own business name, phone, colors, prices or photos, use those instead of the samples.

## 1. Scene and scale
- Reference viewport 1440×900. Content sits in `.wrap`: `width: calc(100% - 48px)`, `max-width: 1280px`, centered; 16px side margins below 700px.
- Section backgrounds in order: navy `#0e396b` with photo (hero), `#f6fafd` (services, about), `#ffffff` (steps and prices), `#f6fafd` (work), `#e9f7fe` (reviews), `#f6fafd` (questions, area, call to action), `#e9f7fe` (footer).
- Every color a buyer may change is in `CONTENT.colors` and becomes a CSS variable: `navy` → `--navy`, `onAccent` → `--on-accent`. Preview pages set them on `<html>`, React sets them on the root `div.tp`.

## 2. Global styles
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Gabarito:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;800&display=swap`

This is the full stylesheet. The numbers in the sections below repeat its main values.
```css
@import url("https://fonts.googleapis.com/css2?family=Gabarito:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;800&display=swap");
.tp, .tp * { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-text-size-adjust: 100%; }
html, body { overflow-x: clip; }
body { margin: 0; background: #ffffff; }
.tp { --round: 50px; background: var(--page); color: var(--ink); font: 400 17px/1.6 "Hanken Grotesk", "Noto Sans SC", sans-serif; -webkit-font-smoothing: antialiased; text-wrap: pretty; }
.tp a { color: inherit; text-decoration: none; }
.tp ul, .tp ol { list-style: none; }
.tp img { display: block; width: 100%; height: 100%; object-fit: cover; }
.tp button, .tp input, .tp textarea { font: inherit; color: inherit; }
.tp button { border: 0; background: none; cursor: pointer; }
.tp svg { flex: none; }
.tp [hidden] { display: none !important; }
.tp :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
.tp section[id], .tp [id="quote"], .tp [id="prices"] { scroll-margin-top: 24px; }
.wrap { width: calc(100% - 48px); max-width: 1280px; margin: 0 auto; }
.tp h1, .tp h2, .tp h3, .logo { font-family: "Gabarito", "Noto Sans SC", sans-serif; text-wrap: balance; }
.tp h2 { font-size: 48px; font-weight: 600; line-height: 1.1; letter-spacing: -0.02em; }
.tp h3 { font-size: 22px; font-weight: 700; line-height: 1.2; }
.kicker { font: 600 20px/1.2 "Gabarito", "Noto Sans SC", sans-serif; color: var(--blue); }
.head { max-width: 820px; margin: 0 auto 48px; text-align: center; }
.head h2 { margin-top: 12px; }
.head p:last-child { text-wrap: balance; margin: 16px auto 0; max-width: 700px; font-size: 18px; }

.tp .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 24px; border-radius: var(--round); font-size: 16px; font-weight: 600; line-height: 1.1; white-space: nowrap; transition: background-color .3s, color .3s, transform .3s; }
.tp .btn:hover, .arrows button:hover, .card:hover { transform: translateY(-2px); }
.tp .btn-main { background: var(--accent); color: var(--on-accent); }
.tp .btn-main:hover { background: var(--accent-hover); }
.tp .btn-line { background-color: rgb(236 137 34 / 0); border: 2px solid currentColor; }
.tp .btn-line:hover { background-color: var(--accent); border-color: var(--accent); color: var(--on-accent); }
.tp .btn-blue { background: var(--blue); color: #ffffff; }
.tp .btn-blue:hover { background: var(--navy); }


.hero { position: relative; display: flex; flex-direction: column; background: var(--navy); color: #ffffff; padding: 20px 0 150px; min-height: max(848px, 100svh); }
.hero-photo { position: absolute; inset: 0 0 0 28%; }
.hero-photo img { object-position: 0 40%; }
.hero-photo::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, var(--navy) 0%, color-mix(in srgb, var(--navy) 74%, transparent) 24%, color-mix(in srgb, var(--navy) 22%, transparent) 56%, transparent 80%); }
.bar { position: relative; z-index: 3; display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 84px; padding: 12px 26px 12px 32px; border-radius: var(--round); background: #ffffff; color: var(--ink); }
.logo { display: flex; align-items: center; gap: 10px; font-size: 23px; font-weight: 700; line-height: 1.05; letter-spacing: -0.01em; white-space: nowrap; }
.bar nav { display: flex; align-items: center; gap: 20px; height: 20px; font-size: 16px; font-weight: 500; line-height: 20px; white-space: nowrap; }
.bar nav a { padding: 12px 0; transition: color .3s; }
.bar nav a:hover, .foot a:hover { color: var(--blue); }
.tools { display: flex; align-items: center; gap: 16px; }
.tel { display: flex; align-items: center; gap: 8px; font-weight: 600; white-space: nowrap; }
.tel svg { color: var(--blue); }
.lang { display: flex; padding: 3px; border-radius: var(--round); background: var(--pale); }
.lang button { min-width: 38px; height: 34px; padding: 0 9px; border-radius: var(--round); font-size: 14px; font-weight: 500; white-space: nowrap; }
.lang button[aria-pressed="true"] { background: #ffffff; box-shadow: 0 0 6px -1px rgb(31 105 174 / .35); font-weight: 600; }
.menu { display: none; }
.menu .lucide-x, .bar.open .menu .lucide-menu, .tp .nav-call { display: none; }
.bar.open .menu .lucide-x { display: block; }
.tp .hero-in { margin: auto; position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1fr) 444px; gap: 56px; align-items: center; padding: 56px 0 0; }
.tp h1 { font-size: 20px; font-weight: 600; line-height: 1.2; color: var(--sky); }
.tp .hero h2 { margin-top: 16px; font-size: 60px; line-height: 1.12; max-width: 640px; }
.mark { position: relative; display: inline-block; color: var(--sky); white-space: nowrap; }
.mark::after { content: ""; position: absolute; left: -2%; right: -2%; bottom: -.16em; height: .16em; background: var(--accent); -webkit-mask: var(--stroke) 0 0 / 100% 100% no-repeat; mask: var(--stroke) 0 0 / 100% 100% no-repeat; --stroke: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'%3E%3Cpath d='M1 10C48 4 128 1 199 4 130 5 62 8 8 13Z'/%3E%3C/svg%3E"); }
.lede { text-wrap: balance; margin-top: 28px; max-width: 600px; font-size: 24px; line-height: 1.45; }
.checks { display: flex; flex-wrap: wrap; gap: 10px 28px; margin-top: 24px; max-width: 600px; }
.checks li { display: flex; align-items: center; gap: 10px; width: 258px; font-size: 19px; }
.checks svg { fill: var(--accent); color: var(--navy); }
.acts { display: flex; flex-wrap: wrap; gap: 16px; margin-top: 34px; }
.wave { position: absolute; left: 0; bottom: -1px; width: 100%; height: 84px; }

.quote { padding: 30px 26px; border-radius: 25px; background: rgb(255 255 255 / .95); color: var(--ink); box-shadow: 2px 4px 10px rgb(0 0 0 / .22); }
.quote h2, .tp .hero .quote h2 { margin: 0; font-size: 34px; line-height: 1.15; }
.done p { text-wrap: balance; }
.quote form > p, .done p { margin-top: 8px; font-size: 18px; line-height: 1.45; }
.fields { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 18px; }
.field { width: 100%; }
.half { width: calc(50% - 7px); }
.field label { display: block; margin: 0 0 5px 4px; font-size: 15px; font-weight: 600; line-height: 1.3; }
.field input, .field textarea { display: block; width: 100%; border: 1px solid #77799a; border-radius: var(--round); background: #ffffff; padding: 0 18px; height: 44px; font-size: 16px; line-height: 1.4; }
.field textarea { height: 88px; padding: 11px 18px; border-radius: 25px; resize: none; }
.field ::placeholder { color: #66688a; opacity: 1; }
.field [aria-invalid="true"] { border: 2px solid #b3261e; }
.error { margin: 9px 0 0 4px; font-size: 14px; font-weight: 600; line-height: 1.35; color: #b3261e; }
.tp .fields .btn { width: 100%; min-height: 48px; }
.done { text-align: center; padding: 14px 8px 4px; }
.tp .done p { margin-top: 14px; }
.done > svg { color: var(--blue); margin: 0 auto 14px; display: block; }
.tp .done .btn { margin-top: 22px; }
.tp .done button { display: block; margin: 12px auto 0; padding: 10px; font-size: 16px; font-weight: 600; color: var(--blue); text-decoration: underline; text-underline-offset: 4px; }

.services { padding: 72px 0 56px; }
.cards { display: flex; gap: 20px; }
.card { flex: 1; min-width: 0; padding: 36px 24px 34px; border: 2px solid #e4ecf3; border-radius: 20px; background: #ffffff; text-align: center; transition: transform .3s; }
.card svg { display: block; margin: 0 auto 26px; color: var(--blue); }
.card p { margin-top: 8px; text-wrap: balance; font-size: 16px; line-height: 1.55; }

.about { padding: 48px 0 88px; }
.about .wrap { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 60px; align-items: center; }
.about-photo { height: 680px; border-radius: var(--round); overflow: hidden; }
.about-photo img { object-position: 52% 50%; }
.tp .about h2 { margin-top: 14px; font-size: 44px; line-height: 1.14; }
.about h2 .tint { color: #b35c00; }
.about p { margin-top: 20px; }
.about .kicker { margin-top: 0; }
.about h3 { margin-top: 26px; color: var(--blue); font-size: 20px; }
.points { display: grid; gap: 14px; margin: 18px 0 28px; }
.points li { display: flex; align-items: center; gap: 16px; font-weight: 500; line-height: 1.4; }
.points svg { color: var(--accent); }

.how { padding: 84px 0; background: #ffffff; }
.how .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 620px); gap: 72px; align-items: center; }
.tp .how h2 { margin-top: 12px; font-size: 44px; }
.steps { margin-top: 34px; }
.steps li { position: relative; display: flex; gap: 20px; padding-bottom: 30px; }
.steps li:last-child { padding-bottom: 0; }
.steps li:not(:last-child)::before { content: ""; position: absolute; left: 23px; top: 52px; bottom: 4px; width: 2px; background: var(--sky); }
.dot { display: grid; place-items: center; flex: none; width: 48px; height: 48px; border-radius: var(--round); background: var(--sky); color: var(--navy); }
.steps p { margin-top: 4px; }
.prices { padding: 36px 36px 34px; border-radius: 25px; background: var(--pale); }
.tp .prices h3 { font-size: 28px; }
.prices > p { margin-top: 8px; font-size: 16px; }
.prices dl { margin: 18px 0 26px; }
.prices dl div { display: flex; justify-content: space-between; gap: 16px; padding: 12px 0; border-bottom: 1px solid #b9d9ec; }
.prices dd { font-weight: 600; white-space: nowrap; }
.prices .acts { margin-top: 0; }

.work { padding: 84px 0 72px; }
.work .head, .reviews .head, .faq .head { margin-bottom: 36px; }
.jobs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 28px 24px; }
.job-photo { aspect-ratio: 3 / 2; border-radius: 20px; overflow: hidden; }
.jobs h3 { margin-top: 14px; font-size: 20px; font-weight: 600; }
.jobs p { font-size: 16px; }

.reviews { position: relative; padding: 104px 0 92px; background: var(--pale); }
.edge { position: absolute; left: 0; width: 100%; height: 44px; fill: var(--page); }
.edge-top { top: -1px; }
.edge-bottom { bottom: -1px; transform: rotate(180deg); }
.row { display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.row::-webkit-scrollbar { display: none; }
.review { flex: none; width: calc((100% - 48px) / 4); padding: 22px; border: 1px solid rgb(45 124 199 / .2); border-radius: 16px; background: #ffffff; scroll-snap-align: start; }
.review b { display: block; font-size: 17px; line-height: 1.3; color: #101014; }
.review small { display: block; margin-top: 2px; font-size: 15px; line-height: 1.4; color: #5f5f66; }
.stars { display: flex; gap: 2px; margin: 12px 0; color: var(--accent); }
.review p { font-size: 16px; line-height: 1.5; color: #101014; }
.arrows { display: flex; justify-content: center; gap: 12px; width: max-content; margin: 26px auto 0; }
.arrows button { display: grid; place-items: center; width: 46px; height: 46px; border-radius: var(--round); background: #ffffff; color: var(--blue); box-shadow: 0 0 10px rgb(28 127 244 / .19); transition: background-color .3s, color .3s, transform .3s; }
.arrows button:hover { background: var(--blue); color: #ffffff; }

.faq { padding: 72px 0 60px; }
.faq details { width: 100%; max-width: 764px; margin: 0 auto 12px; border: 2px solid #c9e3f3; border-radius: 16px; background: #ffffff; color: #101014; }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 52px; padding: 10px 16px; font-size: 18px; font-weight: 500; line-height: 1.35; cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary svg { color: var(--blue); transition: transform .3s; }
.faq details[open] summary svg { transform: rotate(45deg); }
.faq details p { padding: 0 52px 18px 16px; }

.area { padding: 60px 0 76px; }
.area .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 620px); gap: 72px; align-items: center; }
.tp .area h2 { margin-top: 12px; font-size: 44px; }
.area .wrap > div > p { margin-top: 16px; max-width: 520px; font-size: 18px; }
.area .wrap > div > .kicker { margin-top: 0; font-size: 20px; }
.towns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 24px; max-width: 520px; margin-top: 24px; font-weight: 500; }
.towns li { display: flex; align-items: center; gap: 10px; }
.towns svg { color: var(--blue); }
.hours { padding: 34px 36px; border: 2px solid #e4ecf3; border-radius: 25px; background: #ffffff; }
.tp .hours h3 { font-size: 28px; }
.hours dl { margin: 14px 0 18px; }
.hours dl div { display: flex; justify-content: space-between; gap: 16px; padding: 11px 0; border-bottom: 1px solid #e4ecf3; }
.hours dd { font-weight: 600; white-space: nowrap; }
.hours .tel { margin-top: 12px; font-size: 19px; }

.cta { padding: 0 0 72px; }
.panel { position: relative; overflow: hidden; border-radius: 25px; padding: 84px 32px 88px; background: linear-gradient(316deg, var(--navy) 0%, var(--blue) 69%); color: #ffffff; text-align: center; }
.panel > svg { position: absolute; inset: 0; width: 100%; height: 100%; fill: #ffffff; opacity: .07; }
.panel > div { position: relative; }
.panel .kicker { color: #ffffff; }
.panel h2 { margin-top: 12px; }
.panel p:not(.kicker) { margin: 16px auto 0; max-width: 560px; font-size: 22px; line-height: 1.45; }
.panel .acts { width: 620px; max-width: 100%; margin: 30px auto 0; justify-content: center; }
.tp .panel .acts .btn { min-width: 196px; }

.foot { position: relative; padding: 96px 0 36px; background: var(--pale); font-size: 16px; }
.cols { display: flex; justify-content: space-between; gap: 40px; }
.cols > :first-child { width: 360px; }
.cols > :last-child { width: 300px; }
.cols > :first-child > p { margin-top: 18px; }
.drops { display: grid; gap: 10px; margin-top: 20px; }
.drops li { display: flex; align-items: center; gap: 12px; }
.drops svg { color: var(--blue); fill: currentColor; }
.tp .foot h3 { font-size: 20px; font-weight: 600; padding-bottom: 10px; margin-bottom: 12px; background: linear-gradient(var(--blue), var(--blue)) 0 100% / 44px 2px no-repeat; }
.foot li a { display: inline-block; padding: 5px 0; }
.reach { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; line-height: 1.4; }
.reach b { display: block; font-weight: 600; }
.reach .dot { width: 44px; height: 44px; }
.legal { margin-top: 44px; padding-top: 20px; border-top: 1px solid #b9d9ec; font-size: 15px; }

@media (max-width: 1239px) {
  .menu { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 12px; background: var(--pale) !important; }
  .bar { flex-wrap: wrap; padding: 12px 22px; }
  .bar .tools { margin-left: auto; }
  .bar nav { display: none; }
  .bar.open { border-radius: 30px; }
  .bar.open nav { display: grid; order: 3; width: 100%; height: auto; gap: 0; padding: 4px 6px 8px; font-size: 18px; }
  .bar.open nav a { padding: 14px 0; border-top: 1px solid #e4ecf3; }
  .tp .hero-in { grid-template-columns: minmax(0, 1fr) 400px; gap: 36px; padding: 48px 0 0; }
  .tp .hero h2 { font-size: 50px; }
  .checks li { width: auto; }
  .about .wrap, .how .wrap, .area .wrap { gap: 44px; }
  .area .wrap { grid-template-columns: minmax(0, 1fr) minmax(0, 500px); }
  .review { width: calc((100% - 32px) / 3); }
  .cols > :first-child { width: 290px; }
  .cols > :last-child { width: 230px; }
}
@media (max-width: 1023px) {
  .bar { padding: 12px 18px; gap: 10px; }
  .logo { font-size: 20px; }
  .tools { gap: 10px; }
  .tp .hero-in { grid-template-columns: minmax(0, 1fr); }
  .hero-photo { inset: 0; }
  .hero-photo::after { background: linear-gradient(var(--navy) 6%, color-mix(in srgb, var(--navy) 70%, transparent) 36%, color-mix(in srgb, var(--navy) 40%, transparent)); }
  .cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .cols > :first-child { order: -2; }
  .cols > :last-child { order: -1; }
  .cards { flex-wrap: wrap; }
  .card { flex: 1 1 calc(50% - 10px); }
  .about .wrap, .how .wrap, .area .wrap { grid-template-columns: minmax(0, 1fr); }
  .about-photo { height: 520px; }
  .jobs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .review { width: calc((100% - 16px) / 2); }
}
@media (max-width: 699px) {
  .wrap { width: calc(100% - 32px); }
  .tp { font-size: 17px; }
  .tp h2, .tp .how h2, .tp .about h2, .tp .area h2 { font-size: 36px; line-height: 1.12; }
  .head { margin-bottom: 30px; }
  .hero { padding: 12px 0 110px; }
  .bar { min-height: 68px; padding: 10px 12px 10px 18px; gap: 8px; }
  .logo { font-size: 18px; gap: 8px; white-space: normal; max-width: 130px; }
  .tools { gap: 8px; }
  .tp .bar .tools .tel, .tp .bar .tools .btn { display: none; }
  .tp .bar.open .nav-call { display: flex; margin: 10px 0 6px; padding: 12px; border: 0; }
  .tp .bar .nav-call:hover { color: var(--on-accent); }
  .tp .hero-in { padding-top: 32px; }
  .tp h1 { font-size: 18px; }
  .tp .hero h2 { margin-top: 12px; font-size: 44px; line-height: 1.08; }
  .lede { margin-top: 22px; font-size: 21px; }
  .checks { flex-direction: column; gap: 8px; margin-top: 18px; }
  .checks li { font-size: 18px; }
  .acts { margin-top: 24px; gap: 12px; }
  .tp .acts .btn { width: 100%; min-height: 48px; }
  .tp .hero-in { gap: 36px; }
  .quote { padding: 26px 20px; }
  .half { width: 100%; }
  .wave { height: 46px; }
  .services { padding: 56px 0 32px; }
  .cards { flex-direction: column; gap: 14px; }
  .card { flex: none; padding: 28px 22px; }
  .card svg { margin-bottom: 16px; }
  .about { padding: 32px 0 60px; }
  .about .wrap { gap: 32px; }
  .about-photo { height: 400px; border-radius: 40px; }
  .how, .work { padding: 60px 0; }
  .prices, .hours { padding: 28px 20px; }
  .jobs { grid-template-columns: minmax(0, 1fr); gap: 26px; }
  .reviews { padding: 84px 0 76px; }
  .review { width: 100%; }
  .edge { height: 26px; }
  .faq { padding: 52px 0 36px; }
  .faq details p { padding-right: 16px; }
  .area { padding: 32px 0 60px; }
  .towns { gap: 10px 20px; }
  .cta { padding-bottom: 56px; }
  .panel { padding: 48px 20px; }
  .panel p:not(.kicker) { font-size: 19px; }
  .foot { padding-top: 72px; }
  .cols { gap: 34px 20px; }
  .cols > :first-child, .cols > :last-child { grid-column: 1 / -1; width: auto; }
  .cols > :last-child { order: 1; }
}
html[lang="zh-CN"] .tp { word-break: keep-all; overflow-wrap: break-word; }
html[lang="zh-CN"] .card p, html[lang="zh-CN"] .review p { text-wrap: balance; }
html[lang="zh-CN"] .tp .logo { word-break: normal; overflow-wrap: normal; }
html[lang="zh-CN"] .about h2 span, html[lang="zh-CN"] .hero h2 span { display: inline-block; }
html[lang="zh-CN"] .tp h1, html[lang="zh-CN"] .tp h2, html[lang="zh-CN"] .tp h3, html[lang="zh-CN"] .kicker { letter-spacing: 0; line-height: 1.3; }
html[lang="zh-CN"] .tp h2, html[lang="zh-CN"] .tp h3 { font-weight: 800; }
html[lang="zh-CN"] .mark::after { bottom: -.1em; }
@media (prefers-reduced-motion: reduce) {
  .tp *, .tp *::before, .tp *::after { animation: none !important; transition: none !important; }
  .tp .btn:hover, .arrows button:hover, .card:hover { transform: none; }
}
```

## 3. Navigation
- **Layout:** white bar inside the top of the hero, 20px from the window top, 1280px wide, 84px tall, radius 50px, `position: relative`, scrolls away with the page. Left: logo. Middle: 6 links. Right: phone, language switch, button.
- **Style:** `#ffffff`, text `#292a5f`, no shadow.
- **Content:**
  - Logo: this SVG at 38×44px, then the brand name in Gabarito 700, 23px: `<svg viewBox="0 0 38 44"><path d="M19 1C19 1 3 17.5 3 27.4A16 16 0 0 0 35 27.4C35 17.5 19 1 19 1Z" fill="var(--blue)"/><path d="M10 22h18v6h-5.7v9h-6.6v-9H10z" fill="#ffffff"/></svg>`.
  - Links "Services · Prices · Our work · Reviews · Questions · Service area", 16px, 500, 20px apart, to `#services`, `#prices`, `#work`, `#reviews`, `#questions`, `#area`; hover → `#1f69ae`, 300ms.
  - Phone: `lucide Phone 20` in `#1f69ae` and the number at 17px, 600, linked with `tel:`.
  - Button "Free quote" to `#quote`: 44px tall, radius 50px, 16px, 600, `#1b1c4a` on `#ec8922`; hover background → `#ffae5a`, 300ms.
  - Below 1240px the links hide and a 44×44px `lucide Menu 24` button named "Menu" appears and shows `lucide X 24` while open. It opens the links inside the same white bar as full-width rows with 14px vertical padding, 18px text and 1px `#e4ecf3` lines. Below 700px a full-width orange call button with the number ends the list. A link, the button or Escape closes it.
- **Motion:** none.

## 4. Hero
- **Layout:** at least 848px and at least one window tall. Two columns: text (up to 640px) and a 444px quote card, 56px apart, centered vertically.
- **Style:** the photo covers the right 72% of the hero (`left: 28%`, `object-fit: cover`, `object-position: 0 40%`) under a left-to-right gradient of navy 100% → 74% at 24% → 22% at 56% → 0 at 80%. A wave SVG in two layers, 84px tall, fills the bottom edge with `#f6fafd`; the back layer is 35% opaque.
- **Content:**
  - `h1` "Plumbers in Alder Bay and nearby towns": Gabarito 600, 20px, `#c4ebff`.
  - `h2` "The local plumber who turns up **on time**": Gabarito 600, 60px, line height 1.12, tracking -0.02em, `#ffffff`. "on time" is `#c4ebff` with a tapered `#ec8922` stroke 0.16em tall under it, drawn as a CSS mask.
  - Paragraph 24px, line height 1.45. Four checks in two columns, 19px, with a filled `lucide CircleCheck 24` in `#ec8922`.
  - Buttons 16px apart: "Get a free quote" (orange) to `#quote` and "Call (503) 555-0142" (2px `currentColor` border, `tel:` link; hover fills `#ec8922`).
  - Quote card: white at 95%, radius 25px, shadow `2px 4px 10px rgba(0,0,0,.22)`, padding 30px 26px. Title 34px. Fields with visible labels (15px, 600): name and phone side by side, email (optional), message. Inputs are 44px tall, radius 50px, 1px `#77799a`. Button "Send my request", full width, 48px, white on `#1f69ae`.
- **Motion:** none on load.

## 5. Services
- **Layout:** centered head (kicker 20px `#1f69ae`, `h2` 48px, text 18px), then 4 equal cards, 20px apart; 72px above, 56px below.
- **Style:** cards are `#ffffff`, 2px `#e4ecf3` border, radius 20px, padding 36px 24px, centered text.
- **Content:** `lucide Droplets, Toilet, Flame, ShowerHead` at 52px, stroke 1.6, `#1f69ae`; `h3` Gabarito 700, 22px; text 16px. Copy from `CONTENT.services`.
- **Motion:** none on scroll; everything is visible from the start.

## 6. About
- **Layout:** two equal columns, 60px gap. Photo left, 680px tall, radius 50px. Text right.
- **Content:** kicker, `h2` 44px whose last words are `#b35c00`, a 17px paragraph, a 20px `#1f69ae` subheading, four points with `lucide ReceiptText, Clock, Footprints, Truck` at 26px in `#ec8922`, and a blue button "See how quotes work" to `#prices`.
- **Motion:** none on scroll; everything is visible from the start.

## 7. Steps and prices
- **Layout:** two columns, text and a 620px card, 72px gap, 84px above and below.
- **Content:** left: kicker, `h2` 44px, three steps with 48px `#c4ebff` circles (`lucide MessageSquareText, ReceiptText, Wrench` at 22px, `#0e396b`) joined by a 2px `#c4ebff` line. Right: card in `#e9f7fe`, radius 25px, padding 36px, `h3` 28px, a note that prices are samples, six rows of job and price with 1px `#b9d9ec` lines, then "Get my price" (orange) and "Ask by phone" (outlined).
- **Motion:** none on scroll; everything is visible from the start.

## 8. Work
- **Layout:** centered head with a line that says the jobs are samples, then a 3×2 grid, 24px and 28px gaps.
- **Content:** six photos at 3:2, radius 20px, each with the job (Gabarito 600, 20px) and town with duration (16px).
- **Motion:** none on scroll; everything is visible from the start.

## 9. Reviews
- **Layout:** `#e9f7fe` band with a 44px wave at the top and the bottom. Centered head with a line that says the reviews are samples. One row of 9 cards, 4 visible, 16px apart, that scrolls sideways with snap; two 46px round buttons below move it by one screenful.
- **Style:** cards `#ffffff`, 1px `rgba(45,124,199,.2)`, radius 16px, padding 22px.
- **Content:** name 17px 600 `#101014`, job and town 15px `#5f5f66`, five filled `lucide Star 18` in `#ec8922`, text 16px. No portraits.
- **Motion:** the round buttons move the row with the browser's smooth scrolling.

## 10. Questions
- **Layout:** centered head, eight `<details>` rows, at most 764px wide, 12px apart.
- **Style:** `#ffffff`, 2px `#c9e3f3`, radius 16px; summary at least 52px tall, 18px, 500, `#101014`; `lucide Plus 20` turns 45° in 300ms when open.
- **Motion:** none on scroll; everything is visible from the start.

## 11. Area and hours
- **Layout:** two columns, text and a 620px card, 72px gap (500px card and 44px gap below 1240px).
- **Content:** kicker, `h2` 44px, text 18px, eight towns in two columns with `lucide MapPin 19`. Card: `#ffffff`, 2px `#e4ecf3`, radius 25px, `h3` "Opening hours" 28px, four rows, the address and the phone link at 19px.
- **Motion:** none on scroll; everything is visible from the start.

## 12. Call to action
- **Layout:** a 1280px panel, radius 25px, padding 84px 32px, centered text.
- **Style:** `linear-gradient(316deg, #0e396b 0%, #1f69ae 69%)` with two white curves at 7% opacity.
- **Content:** kicker 20px, `h2` 48px, text 22px, then "Get a free quote" (orange) and "Call (503) 555-0142" (white outline), each at least 196px wide.
- **Motion:** none on scroll; everything is visible from the start.

## 13. Footer
- **Layout:** `#e9f7fe` with the 44px wave on top; four columns: brand 360px, quick links, services, contact 270px; 96px above.
- **Content:** logo, one line, three points with filled `lucide Droplet 18`; link lists at 16px; headings 20px with a 44×2px `#1f69ae` line; phone and area rows with 44px circles; orange "Free quote"; a 15px copyright line above which runs a 1px `#b9d9ec` line.
- **Motion:** none on scroll; everything is visible from the start.

## 14. Interaction
- No scroll effects: nothing is hidden and then revealed, so a fast jump down the page never shows an empty area.
- Form: on submit check name (not empty), phone (at least 7 digits), email (only if filled), message (not empty). Each wrong field gets a 2px `#b3261e` border, `aria-invalid="true"` and its own 14px message below it, and the first wrong field takes focus. When all are right the form is replaced by a panel with `lucide CircleCheck 52`, "Your request looks good", a sentence that says nothing was sent because the form is not connected yet, the phone button and "Edit my request". Mark the place in code where the inbox gets connected.
- Hover: buttons, the round review buttons and the service cards rise 2px in 300ms.
- In-page links jump straight to the section. No scroll listeners.

## 15. Language (EN / 中文)
- The switch sits in the bar: two buttons "EN" and "中文", 34px tall, 14px, in a `#e9f7fe` pill; the active one is white. It stays visible on phones.
- Default English. A click saves `localStorage.lang` (inside try/catch). `?lang=zh` or `?lang=en` in the address wins over the saved choice. Set `<html lang>` to `en` or `zh-CN` and change the page title too.
- All copy comes from this one object through `t({ en, zh })`; `{brand}` becomes the brand name. In Chinese, put a zero-width space between words from `Intl.Segmenter` and use `word-break: keep-all`, so no word is split across lines. In sentences of 19 to 40 characters, leave clauses of up to 14 characters unmarked, so they wrap after a comma.
```js
const CONTENT = {
  brand: "Tillerby Plumbing",
  phone: "(503) 555-0142",
  phoneLink: "tel:+15035550142",
  colors: { navy: "#0e396b", ink: "#292a5f", blue: "#1f69ae", sky: "#c4ebff", accent: "#ec8922", accentHover: "#ffae5a", onAccent: "#1b1c4a", pale: "#e9f7fe", page: "#f6fafd" },
  photos: {
    hero: "https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&w=1600&h=1000&fit=crop",
    heroPhone: "https://images.pexels.com/photos/29226620/pexels-photo-29226620.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop",
    about: "https://images.pexels.com/photos/32497162/pexels-photo-32497162.jpeg?auto=compress&cs=tinysrgb&w=1000&h=1200&fit=crop",
    work1: "https://images.pexels.com/photos/31913354/pexels-photo-31913354.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
    work2: "https://images.pexels.com/photos/36777589/pexels-photo-36777589.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
    work3: "https://images.pexels.com/photos/5502226/pexels-photo-5502226.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
    work4: "https://images.pexels.com/photos/3946665/pexels-photo-3946665.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
    work5: "https://images.pexels.com/photos/7616654/pexels-photo-7616654.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
    work6: "https://images.pexels.com/photos/38483624/pexels-photo-38483624.jpeg?auto=compress&cs=tinysrgb&w=840&h=560&fit=crop",
  },
  pageTitle: { en: "{brand} | Plumbers in Alder Bay and nearby towns", zh: "{brand}｜奥德湾及周边水管维修" },
  defaultLang: "en",
  nav: {
    label: { en: "Main", zh: "主导航" },
    services: { en: "Services", zh: "服务项目" },
    prices: { en: "Prices", zh: "价格" },
    work: { en: "Our work", zh: "完工案例" },
    reviews: { en: "Reviews", zh: "客户评价" },
    questions: { en: "Questions", zh: "常见问题" },
    area: { en: "Service area", zh: "服务范围" },
    quote: { en: "Free quote", zh: "免费报价" },
    menu: { en: "Menu", zh: "菜单" },
    language: { en: "Language", zh: "语言" },
  },
  hero: {
    place: { en: "Plumbers in Alder Bay and nearby towns", zh: "奥德湾及周边城镇的水管师傅" },
    title: { en: "The local plumber who turns up ", zh: "附近的师傅，" },
    titleMark: { en: "on time", zh: "说到就到" },
    lede: { en: "Repairs, drains and water heaters for homes in Alder Bay, Foxley and Millgate.", zh: "为奥德湾、福克斯利和米尔盖特的住户修水管、通下水、装热水器。" },
    checks: [
      { en: "Leaks and burst pipes", zh: "漏水、爆管" },
      { en: "Blocked drains", zh: "下水道疏通" },
      { en: "Water heaters", zh: "热水器安装维修" },
      { en: "Faucets, toilets, showers", zh: "龙头、马桶、花洒" },
    ],
    quote: { en: "Get a free quote", zh: "免费获取报价" },
    call: { en: "Call", zh: "致电" },
  },
  form: {
    title: { en: "Get a free quote", zh: "免费获取报价" },
    lede: { en: "Tell us what is wrong. We reply the same working day.", zh: "说说问题，当个工作日回复。" },
    name: { en: "Your name", zh: "您的称呼" },
    phone: { en: "Phone", zh: "电话" },
    email: { en: "Email (optional)", zh: "邮箱（选填）" },
    message: { en: "What needs fixing?", zh: "需要修什么？" },
    messageHint: { en: "The kitchen faucet drips all night", zh: "例如：厨房龙头一直滴水" },
    send: { en: "Send my request", zh: "提交需求" },
    nameError: { en: "Please enter your name.", zh: "请填写称呼。" },
    phoneError: { en: "Please enter your number.", zh: "请填写电话号码。" },
    emailError: { en: "This email address looks incomplete.", zh: "邮箱地址好像不完整。" },
    messageError: { en: "Please tell us what needs fixing.", zh: "请简单说明要修什么。" },
    doneTitle: { en: "Your request looks good", zh: "内容填好了" },
    doneText: { en: "This is a sample form, so nothing was sent yet. Connect it to your own inbox before you go live. To reach us now, please call.", zh: "这是示例表单，内容还没有发出。上线前请接到自己的收件箱。急事请打电话。" },
    again: { en: "Edit my request", zh: "返回修改" },
  },
  services: {
    kicker: { en: "What we do", zh: "我们能做什么" },
    title: { en: "Plumbing help for the whole house", zh: "家里用水的事，都能找我们" },
    lede: { en: "From a dripping faucet to a new water heater. If it carries water, we can look at it, tell you what is wrong and give you a price.", zh: "从龙头滴水到更换热水器，只要和水有关，我们都能上门检查，讲清问题，给出价格。" },
    items: [
      { name: { en: "Leaks and pipes", zh: "漏水与管道" }, text: { en: "We find the leak, stop it and replace the damaged pipe, with as little mess as we can.", zh: "找到漏点，修好管道，尽量不弄乱您的家。" } },
      { name: { en: "Drains and toilets", zh: "下水道与马桶" }, text: { en: "Slow sinks, blocked toilets and smelly drains cleared, then checked with a camera if needed.", zh: "处理水槽、马桶堵塞和返味，必要时用内窥镜检查。" } },
      { name: { en: "Water heaters", zh: "热水器" }, text: { en: "Repairs for tank and tankless heaters, or a new one installed and the old one taken away.", zh: "储水式、即热式都能修，也能装新机，顺便带走旧机。" } },
      { name: { en: "Kitchens and baths", zh: "厨房与卫浴" }, text: { en: "Faucets, sinks, showers and tubs installed, whether it is one swap or a full new room.", zh: "安装龙头、水槽、花洒和浴缸，换一件或整间翻新都可以。" } },
    ],
  },
  about: {
    kicker: { en: "About {brand}", zh: "关于 {brand}" },
    title: { en: "One plumber, from the first call to ", zh: "从接电话到擦干地面，" },
    titleMark: { en: "the final wipe-down", zh: "同一位师傅负责" },
    text: { en: "We are a small team that lives where we work. The person who looks at your problem is the person who fixes it, so nothing gets lost between visits. We explain what we found in plain words and show you the old part.", zh: "我们是住在本地的小团队，谁来检查，就由谁动手修。换下来的旧零件，也会给您看。" },
    why: { en: "Why neighbors call us", zh: "街坊为什么找我们" },
    points: [
      { en: "You approve the price before we start", zh: "价格您先点头，我们再动工" },
      { en: "A two-hour arrival window, and a text on the way", zh: "先约两小时的时段，出发前发短信" },
      { en: "Shoe covers on, floor wiped, old parts taken away", zh: "进门穿鞋套，修完擦地，带走旧件" },
      { en: "Common parts on the van, so most jobs take one visit", zh: "常用零件随车带，多数一次修好" },
    ],
    link: { en: "See how quotes work", zh: "看看怎么报价" },
    photoAlt: { en: "A plumber kneels on a bathroom floor and checks around the base of a toilet", zh: "师傅蹲在浴室地面，检查马桶底部是否漏水" },
  },
  how: {
    kicker: { en: "How it works", zh: "上门流程" },
    title: { en: "Three steps, no surprises", zh: "三步完成，不加价" },
    steps: [
      { name: { en: "Tell us the problem", zh: "说说问题" }, text: { en: "Call or send the form. A photo of the leak helps.", zh: "打电话或填表，拍张漏水照片更好。" } },
      { name: { en: "Get a fixed price", zh: "确定价格" }, text: { en: "Small jobs by phone. Bigger jobs after a free visit.", zh: "小活电话里报价，大活先免费上门看。" } },
      { name: { en: "We fix it", zh: "上门维修" }, text: { en: "We test it with you, then you pay by card or bank transfer.", zh: "修好后当面试水，再刷卡或转账付款。" } },
    ],
  },
  prices: {
    title: { en: "Common jobs and prices", zh: "常见项目价格" },
    text: { en: "Sample prices, parts not included. Yours is agreed in writing first.", zh: "示例价格，不含零件；动工前书面确认。" },
    rows: [
      { name: { en: "Fix a dripping faucet", zh: "修理滴水龙头" }, price: { en: "from $95", zh: "$95 起" } },
      { name: { en: "Clear a blocked sink", zh: "疏通水槽" }, price: { en: "from $120", zh: "$120 起" } },
      { name: { en: "Unblock or repair a toilet", zh: "马桶疏通或维修" }, price: { en: "from $135", zh: "$135 起" } },
      { name: { en: "Find and stop a leak", zh: "查漏止漏" }, price: { en: "from $160", zh: "$160 起" } },
      { name: { en: "Install a shower or faucet", zh: "安装花洒或龙头" }, price: { en: "from $180", zh: "$180 起" } },
      { name: { en: "Replace a water heater", zh: "更换热水器" }, price: { en: "from $890", zh: "$890 起" } },
    ],
    cta: { en: "Get my price", zh: "获取我的报价" },
    call: { en: "Ask by phone", zh: "电话咨询" },
  },
  work: {
    kicker: { en: "Our work", zh: "完工案例" },
    title: { en: "Recent jobs around Alder Bay", zh: "近期完成的活" },
    note: { en: "Sample jobs and photos. Replace them with your own.", zh: "以下为示例案例和照片，请换成您自己的。" },
    items: [
      { name: { en: "New kitchen sink and faucet", zh: "厨房新水槽与龙头" }, place: { en: "Foxley, 3 days", zh: "福克斯利，3 天" }, alt: { en: "White kitchen with a gray farmhouse sink under a window", zh: "白色厨房，窗下是灰色水槽" } },
      { name: { en: "Walk-in shower with two valves", zh: "双阀门步入式淋浴间" }, place: { en: "Alder Bay, 5 days", zh: "奥德湾，5 天" }, alt: { en: "Gray stone walk-in shower with a glass screen", zh: "灰色石纹淋浴间，带玻璃隔断" } },
      { name: { en: "Freestanding tub and faucet", zh: "独立浴缸与龙头" }, place: { en: "Harrow Lake, 2 days", zh: "哈罗湖，2 天" }, alt: { en: "White oval tub in a corner between two windows", zh: "两扇窗之间的白色椭圆浴缸" } },
      { name: { en: "Double vanity, new supply lines", zh: "双盆浴室柜与新水管" }, place: { en: "Millgate, 2 days", zh: "米尔盖特，2 天" }, alt: { en: "Long dark vanity with two basins and a wide mirror", zh: "深色双盆浴室柜和宽幅镜子" } },
      { name: { en: "Pull-out faucet and drain", zh: "抽拉龙头与水槽下水" }, place: { en: "Old Ferry, 3 hours", zh: "老渡口，3 小时" }, alt: { en: "Chrome pull-out faucet over a black double sink", zh: "黑色双槽水槽上的镀铬抽拉龙头" } },
      { name: { en: "Small bathroom remodel", zh: "小浴室整间翻新" }, place: { en: "Pine Hollow, 8 days", zh: "松谷，8 天" }, alt: { en: "Small white tiled bathroom with a tub and a toilet", zh: "白砖小浴室，有浴缸和马桶" } },
    ],
  },
  reviews: {
    kicker: { en: "Reviews", zh: "客户评价" },
    title: { en: "What our customers say", zh: "客户怎么说" },
    note: { en: "Sample reviews with invented names. Replace them with words from your own customers.", zh: "以下为示例评价，姓名均为虚构。请换成您自己客户的评价。" },
    stars: { en: "5 out of 5 stars", zh: "5 星（满分 5 星）" },
    previous: { en: "Previous reviews", zh: "上一组评价" },
    next: { en: "Next reviews", zh: "下一组评价" },
    items: [
      { name: { en: "Marta L.", zh: "玛塔" }, job: { en: "Kitchen leak, Foxley", zh: "厨房漏水，福克斯利" }, text: { en: "He found the leak behind the dishwasher in ten minutes and showed me the cracked fitting.", zh: "十分钟就找到洗碗机后的漏点，还把裂开的接头给我看。" } },
      { name: { en: "Owen P.", zh: "欧文" }, job: { en: "Water heater, Alder Bay", zh: "热水器，奥德湾" }, text: { en: "Cold shower at seven, new heater by dinner. The price was the one on the quote.", zh: "早上没热水，晚饭前就装好新机。价格和报价单一样。" } },
      { name: { en: "Priya S.", zh: "普丽娅" }, job: { en: "Blocked drain, Millgate", zh: "下水道堵塞，米尔盖特" }, text: { en: "Two companies told me to dig up the yard. They cleared it with a camera and a hose.", zh: "两家都说要挖院子，他们用内窥镜和水管就通了。" } },
      { name: { en: "Glen and Ruth", zh: "格伦夫妇" }, job: { en: "New shower, Harrow Lake", zh: "新淋浴间，哈罗湖" }, text: { en: "They kept the hall covered all week and swept up every single day before leaving.", zh: "整整一周过道都铺着保护布，每天收拾好才走。" } },
      { name: { en: "Tomas R.", zh: "托马斯" }, job: { en: "Burst pipe, Old Ferry", zh: "爆管，老渡口" }, text: { en: "She talked me through shutting off the water by phone, then came and fixed the pipe.", zh: "先在电话里教我关总阀，随后就上门修好了水管。" } },
      { name: { en: "Hannah K.", zh: "汉娜" }, job: { en: "Toilet repair, Foxley", zh: "马桶维修，福克斯利" }, text: { en: "I expected to buy a new toilet. It needed one small valve, and that is all I paid for.", zh: "以为要换整个马桶，结果只收了一个小阀门的钱。" } },
      { name: { en: "Devon M.", zh: "德文" }, job: { en: "New faucet, Pine Hollow", zh: "换龙头，松谷" }, text: { en: "I got a text when he set off, and he arrived when it said he would. Tidy work.", zh: "出发前发了短信，说几点到就几点到。" } },
      { name: { en: "Ines C.", zh: "伊内丝" }, job: { en: "Bathroom remodel, Alder Bay", zh: "浴室翻新，奥德湾" }, text: { en: "One person looked after the whole job, so I never had to explain anything twice.", zh: "从头到尾都是同一位师傅，不用重复说第二遍。" } },
      { name: { en: "Walt B.", zh: "沃尔特" }, job: { en: "Outdoor faucet, Millgate", zh: "室外龙头，米尔盖特" }, text: { en: "A small job, but they treated it like a big one. The faucet has been dry all winter.", zh: "活不大，但做得很认真。整个冬天都没再漏过。" } },
    ],
  },
  faq: {
    kicker: { en: "Common questions", zh: "常见问题" },
    title: { en: "Good to know before you call", zh: "打电话前，先看这里" },
    items: [
      { q: { en: "Is the quote really free?", zh: "报价真的免费吗？" }, a: { en: "Yes. We quote small jobs by phone and visit for bigger ones. You only pay if you ask us to do the work.", zh: "是的。小活电话里报价，大活免费上门看。您决定要做，才需要付钱。" } },
      { q: { en: "How soon can you come?", zh: "最快什么时候能来？" }, a: { en: "Most repairs are booked within two working days. If water is running and you cannot stop it, call us and we will move things around.", zh: "多数维修两个工作日内能排上。水止不住时请打电话，我们优先安排。" } },
      { q: { en: "What should I do if a pipe bursts?", zh: "水管爆了怎么办？" }, a: { en: "Turn off the main valve, usually near the water meter. Open a faucet to drain the pipe, keep away from wet sockets, and call us.", zh: "先关总阀，一般在水表旁边。再打开龙头放水，远离沾水的插座，然后打电话给我们。" } },
      { q: { en: "Do you charge for travel?", zh: "收上门费吗？" }, a: { en: "Not in the towns listed on this page. Further away we agree a travel fee before we set off.", zh: "本页列出的城镇不收。更远的地方，会先和您说好路费。" } },
      { q: { en: "Can I buy my own faucet or shower?", zh: "可以自己买龙头或花洒吗？" }, a: { en: "Of course. Send us the model first so we can check that it fits your pipes.", zh: "当然可以。先把型号发来，我们确认能不能装。" } },
      { q: { en: "Do you guarantee the work?", zh: "维修有保修吗？" }, a: { en: "If a repair we made fails within twelve months, we come back and put it right at no charge.", zh: "我们修过的地方十二个月内再出问题，免费上门返修。" } },
      { q: { en: "Do you work on weekends?", zh: "周末上班吗？" }, a: { en: "We work Saturdays from 8 am to 2 pm. On Sundays we only come out for burst pipes and leaks that will not stop.", zh: "周六 8:00–14:00 上班。周日只接急修。" } },
      { q: { en: "How do I pay?", zh: "怎么付款？" }, a: { en: "By card or bank transfer once the job is done. For work over a week, we split the bill into stages.", zh: "完工后刷卡或转账。超过一周的大活，分阶段付款。" } },
    ],
  },
  area: {
    kicker: { en: "Service area and hours", zh: "服务范围与营业时间" },
    title: { en: "Close enough to come today", zh: "离得近，当天就能到" },
    text: { en: "We cover Alder Bay and every town within 25 miles. Not on the list? Call and ask.", zh: "奥德湾及 40 公里内的城镇都能去。名单上没有？打电话问问。" },
    towns: [
      { en: "Alder Bay", zh: "奥德湾" }, { en: "Foxley", zh: "福克斯利" }, { en: "Millgate", zh: "米尔盖特" }, { en: "Harrow Lake", zh: "哈罗湖" },
      { en: "Old Ferry", zh: "老渡口" }, { en: "Pine Hollow", zh: "松谷" }, { en: "Kestrel Point", zh: "红隼角" }, { en: "Upper Marsh", zh: "上马什" },
    ],
    hoursTitle: { en: "Opening hours", zh: "营业时间" },
    hours: [
      { day: { en: "Monday to Friday", zh: "周一至周五" }, time: { en: "7 am to 6 pm", zh: "7:00–18:00" } },
      { day: { en: "Saturday", zh: "周六" }, time: { en: "8 am to 2 pm", zh: "8:00–14:00" } },
      { day: { en: "Sunday", zh: "周日" }, time: { en: "Closed", zh: "休息" } },
      { day: { en: "Burst pipes", zh: "爆管急修" }, time: { en: "Any time", zh: "随时可打" } },
    ],
    address: { en: "Workshop: 18 Quay Lane, Alder Bay", zh: "门店：奥德湾码头巷 18 号" },
  },
  cta: {
    kicker: { en: "Need a plumber?", zh: "需要水管师傅？" },
    title: { en: "Tell us what is leaking", zh: "哪里漏水，告诉我们" },
    text: { en: "Send a few words or call. You get a clear price before any work starts.", zh: "写几句话，或打个电话，先给您报价。" },
    quote: { en: "Get a free quote", zh: "免费获取报价" },
    call: { en: "Call", zh: "致电" },
  },
  footer: {
    text: { en: "Plumbing repairs and installations for homes in and around Alder Bay.", zh: "为奥德湾及周边住户提供水管维修和安装。" },
    points: [
      { en: "Free quotes", zh: "免费报价" },
      { en: "Twelve-month repair guarantee", zh: "维修保修十二个月" },
      { en: "Emergency calls answered any time", zh: "急修电话随时接听" },
    ],
    links: { en: "Quick links", zh: "快速链接" },
    services: { en: "Our services", zh: "服务项目" },
    contact: { en: "Get in touch", zh: "联系我们" },
    call: { en: "Call or text", zh: "电话或短信" },
    area: { en: "Service area", zh: "服务范围" },
    areaText: { en: "Within 25 miles of Alder Bay", zh: "奥德湾及周边 40 公里" },
    rights: { en: "© 2026 {brand}. All rights reserved.", zh: "© 2026 {brand} 保留所有权利" },
  },
};
```

## 16. Load
- 0ms: everything in the first window is visible, no intro. The hero photo has `fetchpriority="high"`; every other photo has `loading="lazy"`.

## 17. Responsive
- 1366 and 1280: same layout, margins 43px and 24px.
- 1024 to 1239: menu button instead of links, form card 400px, hero headline 50px, three reviews visible.
- 768 to 1023: one column for hero, about, steps and area; cards and jobs in 2 columns; two reviews visible; quote card full width; footer in 2 columns; photo behind the whole hero with a top-to-bottom navy layer of 100% at 6% → 70% at 36% → 40%.
- 390×844: 16px margins; bar 68px with logo, switch and menu; `h1` 18px, hero headline 44px, other headings 36px; both hero buttons full width and 48px tall so the number shows on the first screen; cards, jobs and reviews one per row; footer lists in 2 columns.

## 18. Reduced motion / fallback
- With `prefers-reduced-motion`: no hover lift, no smooth scrolling in the review row, 0ms transitions.

## 19. Design constraints
- Use only the colors listed above. Orange is for the main button, checks, stars and small icons, never for large areas.
- No 3D, no video, no pinned scenes, no custom cursor, no parallax.
- No invented licenses, awards, certification logos or customer numbers.
- Do not present photographed people as reviewers.
- Shadows only on the quote card, the active language button and the round review buttons.

## 20. Acceptance check (1440×900 and 390×844)
- First window: town, headline, phone number and one orange button are readable without scrolling at both sizes.
- The phone number dials from the bar, hero, prices, hours, call to action and footer.
- Sending the empty form shows three messages and moves focus to the name field; a filled form shows the panel that says nothing was sent.
- At 390 the menu opens, closes with Escape, and no line of text touches the window edge.
- Changing `CONTENT.brand`, `phone`, `colors` or a price changes it everywhere it appears.
- Content: no real brands, logos or domains.
