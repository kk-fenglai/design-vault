Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a digital-therapeutics company site: white page, black 100px grotesk headline, editorial photography (a portrait in the hero, lifestyle and clinical photos in the colour blocks and news cards), rounded mint and sky-blue colour blocks, card carousels and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (in `index.html` or as the first `@import` of `index.css`):
`https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Noto+Sans+SC:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-charcoal: #222222;
  --color-mist: #f4f4f4;
  --color-mist-2: #e9e9e9;
  --color-mint: #5ff8c1;
  --color-sky: #accff9;
}
```
Every heading and paragraph uses weight 500 (`font-medium`); the only weight-400 text is the language switch.

2. Custom CSS Effects:
Add this exact CSS below the theme block (page base, Chinese overrides, the two-tone fill buttons, the language switch, the dotted term underline, the photo fills, the slow photo zoom, the enter and scroll-reveal states, the accordion, the header states and reduced motion):
```css
html { background: #ffffff; color: #000000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: "Inter Tight", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif; font-weight: 500; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.12 !important; }
@media (min-width: 768px) { html[lang="zh-CN"] .display { font-size: 88px; line-height: 92px !important; } }
html[lang="zh-CN"] h2, html[lang="zh-CN"] .lead { line-height: 1.3 !important; text-wrap: balance; }
html[lang="zh-CN"] p { text-wrap: pretty; }
.cta-fill { background: linear-gradient(#222222 50%, transparent 0) 0 0 / 100% 200%; color: #ffffff; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.cta-fill:hover { background-position: 0 100%; color: #000000; }
.chip-sky { background: linear-gradient(#accff9 50%, #222222 0) 0 0 / 100% 200%; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.chip-mist { background: linear-gradient(#f4f4f4 50%, #000000 0) 0 0 / 100% 200%; transition: background-position .3s cubic-bezier(.87,0,.13,1), color .3s cubic-bezier(.87,0,.13,1); }
.chip-sky:hover, .chip-mist:hover { background-position: 0 100%; color: #ffffff; }
.lang-opt { height: 28px; min-width: 36px; padding: 0 8px; border-radius: 6px; font-size: 13px; font-weight: 400; line-height: 1; color: #000000; transition: background-color .3s, color .3s; }
.lang-opt[aria-pressed="true"] { background: #000000; color: #ffffff; }
.dotted { text-decoration: underline dotted; text-decoration-thickness: 4px; text-underline-offset: 10px; cursor: help; }
@media (min-width: 768px) { .hero-rule { width: 233px !important; } }
.ph { display: block; width: 100%; height: 100%; object-fit: cover; }
.card-photo { display: block; flex-shrink: 0; width: calc(100% + 48px); max-width: none; height: 200px; margin: -24px -24px 24px; object-fit: cover; border-radius: 16px 16px 0 0; }
@media (min-width: 768px) { .card-photo { height: 280px; } }
.photo-drift { animation: photo-drift 30s ease-in-out infinite alternate; }
.photo-paused .photo-drift { animation-play-state: paused; }
@keyframes photo-drift { from { transform: scale(1); } to { transform: scale(1.08); } }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.rise { animation: rise .8s cubic-bezier(.22,1,.36,1) both; }
.slide-l { transform: translateX(-60%); transition: transform 1.2s cubic-bezier(.87,0,.13,1); }
.slide-r { transform: translateX(60%); transition: transform 1.2s cubic-bezier(.87,0,.13,1); }
.slide-panel { transform: translateX(-100%); transition: transform 1s cubic-bezier(.87,0,.13,1); }
.fade-in { opacity: 0; transition: opacity .4s ease, background-color .3s ease; }
.slide-x { opacity: 0; transform: translateX(100px); transition: opacity .6s ease, transform .6s cubic-bezier(.22,1,.36,1); }
.reveal { opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .7s cubic-bezier(.22,1,.36,1); }
.in.slide-l, .in.slide-r, .in.slide-panel, .in.reveal, .in.slide-x { transform: none; opacity: 1; }
.in.fade-in { opacity: 1; }
.track { scrollbar-width: none; } .track::-webkit-scrollbar { display: none; }
.faq-a { grid-template-rows: 0fr; }
.faq.open .faq-a { grid-template-rows: 1fr; }
.faq.open .faq-chev { transform: rotate(180deg); }
#site-header { transition: transform .4s cubic-bezier(.87,0,.13,1), background-color .3s ease; }
#site-header.is-solid { background-color: #ffffff; }
#site-header.is-hidden { transform: translateY(-100%); }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .slide-l, .slide-r, .slide-panel, .fade-in, .slide-x, .reveal { opacity: 1; transform: none; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `LangProvider` (section 19) and a `<div id="page">`; the body is `bg-white text-ink`.
- No video anywhere. Imagery is twelve Unsplash photos, each used at exactly the URL given in its section (hero portrait, Companion band, Platform panel, two phone tiles, four news-card covers, three author avatars), plus four inline SVG partner wordmarks (section 14). Every photo uses `object-cover`; decorative photos have `alt=""`.
- A single `IntersectionObserver` (`rootMargin: "0px 0px -80px 0px"`, unobserve after the first hit) adds the class `in` to every `.reveal`, `.slide-l`, `.slide-r`, `.slide-panel`, `.fade-in` and `.slide-x` element. In React implement it as a `useReveal()` hook that returns a ref callback, or one effect in `App` that queries these classes after mount.

4. Content Wrapper:
Inside `#page`, in this exact order: the fixed `<header>` (section 6), then `<main>` holding Hero, Intro, Programs, Companion, Platform, Latest, Publications, Collaborators, Contact & Q&A, Newsletter, then the `<footer>` (section 17), then the floating news widget `<aside>` (section 18). Every block spans the full viewport width; side padding is `px-4 md:px-5` (16px / 20px); there is no centred max-width container.

5. Photos: every photo is an `<img>` with `alt=""` (avatars excepted) and the class `ph` (block, 100% × 100%, `object-fit: cover`) unless stated otherwise. The Companion photo also gets `photo-drift` (scale 1 → 1.08 over 30s, alternate); adding `photo-paused` to `<body>` pauses it (section 10).

6. The Navigation (`<header id="site-header">`):
- Container: `fixed inset-x-0 top-0 z-50 h-[72px] border-b border-black`, transparent at the top of the page. On scroll: add `is-solid` (white background) when `scrollY > 10`; add `is-hidden` (translateY −100%, 0.4s `cubic-bezier(.87,0,.13,1)`) when `scrollY > 400` and the user scrolls down; remove it when scrolling up or while the mobile menu is open.
- Animation: enter none; hover listed per element.
- Layout: inner `flex h-full items-center justify-between gap-4 px-5`.
- Left group `flex items-center gap-8`: the logo link (`aria-label="Lumenroot home"`, `size-[45px]` text-black) with this exact SVG:
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="24" cy="24" r="22.75" stroke-width="2.5"/><path d="M16 12v17.5a5.5 5.5 0 0 0 5.5 5.5H33" stroke-width="2.5" stroke-linecap="round"/><path d="M24.5 12v11.5c0 4 2.6 6.5 6.5 6.5" stroke-width="2.5" stroke-linecap="round"/><circle cx="32" cy="14.5" r="2.4" fill="currentColor" stroke="none"/></svg>`
  then `<nav className="hidden items-center gap-8 lg:flex">` with five links "Platform", "Programs", "Companion", "Insights", "About"; each link is `group flex items-center gap-1 text-[14px] leading-[1.15]` and starts with a `size-[10px] rounded-full border border-black transition-colors duration-300 group-hover:bg-black` ring.
- Right group `flex items-center gap-2.5`: the language switch (section 19); "Partner with us" (`chip-sky hidden h-10 items-center rounded-lg p-3 text-[14px] leading-[1.15] lg:inline-flex`); "What's new?" (`chip-mist inline-flex h-10 items-center rounded-lg p-3 text-[14px] leading-[1.15]`); below `lg` a menu button (`grid size-10 place-items-center rounded-full bg-mist lg:hidden`, lucide `Menu` size 20, `aria-label` "Open menu" / "Close menu", `aria-expanded`).
- Mobile menu (below `lg`, toggled by the button; opening it also adds `is-solid`): `border-b border-black bg-white px-5 pb-6 pt-2`, the five links as `block border-b border-black/30 py-4 text-[24px] leading-[1.2]`, then "Partner with us" with the same `chip-sky` classes plus `mt-6 inline-flex`.

7. The Hero (`<section id="hero">`):
- Container: `relative overflow-hidden xl:h-[960px]`.
- Animation: each headline line and the h1 use `.rise` (0.8s `cubic-bezier(.22,1,.36,1)`, y 24 → 0, opacity 0 → 1) with delays 0.05s, 0.15s, 0.25s, 0.35s and 0.5s. In React: `initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}`. No hover.
- Headline block `relative z-10 px-4 pb-8 pt-[110px] md:px-5 md:pt-[86px]` holding a `div.display` (not a heading tag) `text-[52px] font-medium leading-[0.92] md:text-[100px] md:leading-[88px]` with four block lines: "Where", "research", "becomes", "software."; the last line adds `pl-[90px] md:pl-[180px]`.
- Photo panel `relative h-[530px] overflow-hidden xl:absolute xl:inset-y-0 xl:right-0 xl:h-auto xl:w-1/2` holding `<img className="ph md:max-xl:object-[50%_38%]" src="https://images.unsplash.com/photo-1669883444093-8a60b4a446c7?w=1100&h=1440&q=80&auto=format&fit=crop" alt="" aria-hidden="true" />` (must be exactly this URL: a woman standing in a sunlit colonnade, eyes closed).
- Tagline row `relative z-10 flex items-center justify-center px-4 py-3 xl:absolute xl:left-[300px] xl:top-[455px] xl:justify-start xl:p-0`: an `<h1>` (`text-center text-[14px] font-medium leading-[1.15] xl:text-right`) with three block lines "Programs built from research.", "Delivered on your phone.", "Guided by your care team.", then (`xl` and up only) a `hero-rule ml-1.5 h-px w-[590px] bg-black` rule (233px wide, so it ends at the photo's left edge) ending in a `size-1.5 rounded-full bg-black` dot at the photo's edge.

8. The Intro (`<div id="intro">`, not a section):
- Container: `border-b border-black/30 px-4 py-12 md:px-5`.
- Animation: the paragraph wrapper uses `.reveal` (y 24 → 0, opacity 0 → 1, 0.7s). Button hover is the `.cta-fill` swap.
- Content: one `<p>` `text-[32px] font-medium leading-[1.1] md:text-[62px] md:leading-[1.02]`: "Lumenroot builds prescription-grade software that helps people follow their care plans" + a space + `<span className="dotted" title="Care that continues outside the clinic">between visits</span>` + ". Working where behavioural science meets product design, we pair clinical rigour with the craft of great apps to open a new channel for everyday care.". Then the primary button "Read more about us" with `mt-8`.
- Primary button (used everywhere it is named): an `<a>` with `cta-fill inline-flex h-[43px] items-center gap-2 rounded-md border border-charcoal px-[11px] text-[16px] font-medium leading-none`, the label in a `<span>`, then lucide `ArrowUpRight` size 16.

9. The Programs block (`<section id="programs">`):
- Container: `flex flex-col gap-6 px-4 py-12 md:flex-row md:px-5`.
- Animation: card, heading and text group each `.reveal`.
- Left: `flex h-[420px] items-center justify-center overflow-hidden rounded-[40px] bg-mist md:h-[688px] md:flex-1` holding a `origin-center scale-[0.66] md:scale-100` wrapper with the phone mock-up.
- Phone mock-up (HTML/CSS only, `role="img" aria-label="Program screen on a phone"`): frame `relative h-[560px] w-[272px] rounded-[44px] border-[7px] border-[#1a1a1a] bg-white p-[6px]`; island `absolute left-1/2 top-[8px] h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-[#1a1a1a]`; screen `flex h-full flex-col overflow-hidden rounded-[34px] bg-white px-4 pt-3` with: "9:41" (`text-[10px]`), "What's next" (`mt-6 text-[17px]`), "This week" (`mt-1.5 text-[10px] text-black/50`); a `mt-3 grid grid-cols-2 gap-2` of two tiles (`rounded-xl border border-black/10 p-2`: an `<img className="h-[62px] w-full rounded-lg object-cover" alt="">` — `https://images.unsplash.com/photo-1496326401264-e18327e7d724?w=300&h=200&q=80&auto=format&fit=crop` then `https://images.unsplash.com/photo-1477332552946-cfb384aeaf1c?w=300&h=200&q=80&auto=format&fit=crop` (must be exactly these URLs) —, title `mt-2 text-[11px]` "Guided Lesson" / "Focus Drill", and `mt-2 flex items-center gap-1 text-[9px] text-black/60` with lucide `Timer` size 10 and "~6 min" / "~15 min"); a `mt-3 divide-y divide-black/10 text-[11px]` list of rows `flex justify-between py-2.5`: "Suggested" / "1 activity a day", "Rhythm" / "5 sessions a week", "Length" / "8 weeks" (values `text-black/70`), then "Notes" with "Each week mixes short lessons with hands-on drills." (`mt-1.5 text-[10px] leading-snug text-black/70`); and a tab bar `mt-auto grid grid-cols-4 border-t border-black/10 pb-4 pt-2 text-center text-[9px] text-black/60` with lucide `House`, `Calendar` (this one `text-[#3b6fe0]`), `BookOpen`, `BriefcaseMedical` (size 16) over "Home", "My Plan", "Learn", "Toolkit".
- Right: `flex flex-col justify-between gap-8 md:flex-1 md:pb-10`: `<h2>` "Digital programs, built for real routines." (`text-[32px] font-medium leading-[1.05] md:text-[48px]`); then a group with `<p className="lead max-w-[640px] text-[20px] leading-[1.2] md:text-[24px]">` "We design, study and bring to market software programs that clinicians can prescribe for people whose needs are still underserved." and the primary button "See the programs on our platform" (`mt-6`).

10. The Companion band (`<section id="companion">`):
- Container: `relative flex min-h-[745px] items-end overflow-hidden rounded-[20px] bg-mint md:block md:h-[790px] md:min-h-0`.
- Animation: the photo layer `.slide-l` (translateX −60% → 0, 1.2s `cubic-bezier(.87,0,.13,1)`); the white card `.reveal`.
- Photo layer `slide-l absolute inset-0` holding `<img className="ph photo-drift" src="https://images.unsplash.com/photo-1542123216-43b94383ca6a?w=2000&h=1100&q=80&auto=format&fit=crop" alt="" aria-hidden="true" style={{ objectPosition: "22% center" }} />` (must be exactly this URL: a woman on a balcony checking her phone, placed left so the white card never covers her) and a pause button `absolute left-6 top-6 z-10 grid size-10 place-items-center rounded-full border border-black bg-white transition-colors duration-300 hover:bg-mist md:top-auto md:bottom-6` (lucide `Pause` / `Play` size 16, `aria-label` "Pause animation" / "Play animation") that toggles `photo-paused` on `<body>`.
- Card wrapper `relative z-10 w-full p-4 md:absolute md:inset-y-12 md:right-5 md:w-[690px] md:p-0`; card `flex h-full flex-col rounded-[20px] bg-white p-6 md:p-10`: a tag "Companion" (tag style below, `self-start`); `<h2>` "Care plans just gained a software layer: Companion Programs." (`mt-8 text-[32px] font-medium leading-[1.05] md:mt-10 md:text-[62px] md:leading-[1.02]`); bottom group (`mt-8 md:mt-auto`) with `<p className="lead text-[20px] leading-[1.2] md:text-[24px]">` "Companion programs pair an app with an existing prescription, adding structure, reminders and coaching around the medicine a person already takes." and the primary button "Discover Companion" (`mt-6`).
- Tag style (everywhere a tag is named): `rounded-[4px] border border-charcoal px-[5px] py-[3px] text-[14px] leading-[1.15]`.

11. The Platform block (`<div id="platform">`):
- Container: `flex flex-col gap-8 border-b border-black/30 px-4 pb-12 pt-12 md:flex-row md:gap-5 md:px-5`.
- Animation: heading and text group `.reveal`; the photo layer `.slide-r` (translateX 60% → 0, 1.2s `cubic-bezier(.87,0,.13,1)`).
- Left `flex flex-col justify-between gap-8 md:w-[453px] md:shrink-0 md:py-10`: `<h2>` "One shared platform. Many ways to support care." (`text-[32px] font-medium leading-[1.05] md:text-[48px]`); group with `<p className="lead text-[20px] leading-[1.2] md:text-[24px]">` "Our modular platform approaches a condition from several directions at once, combining established behavioural methods with our own engagement engine to deliver programs designed around daily life." and the primary button "Learn more about our platform" (`mt-6`).
- Right panel `relative h-[490px] w-full overflow-hidden rounded-[20px] bg-sky md:h-[700px] md:max-w-[927px]` holding `<div className="slide-r absolute inset-0"><img className="ph" src="https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=1600&h=1200&q=80&auto=format&fit=crop" alt="" aria-hidden="true" /></div>` (must be exactly this URL: two clinicians reading a tablet).

12. Latest at Lumenroot (`<section id="latest">`):
- Container: `overflow-hidden border-b border-black/30 py-12`.
- Animation: each card `.fade-in` (opacity 0 → 1, 0.4s, delays 0s / 0.08s / 0.16s for the first three, 0.16s for the rest). Card hover: background `#f4f4f4 → #e9e9e9` over 0.3s (`hover:bg-mist-2`, transition from `.fade-in`). Arrow buttons hover `bg-charcoal → bg-black`.
- Header `mb-6 flex items-center gap-6 px-4 md:px-5`: `<h2 className="flex-1 text-[18px] font-medium leading-[1.2] md:text-[24px]">` "Latest at Lumenroot"; right `flex items-center gap-5`: link "View all" (`text-[18px] leading-[1.2] md:text-[24px]`), a `hidden h-6 w-px bg-black/30 md:block` divider, and (md and up) two buttons `grid size-10 place-items-center rounded-full bg-charcoal text-white transition-colors duration-300 hover:bg-black` with lucide `ChevronLeft` / `ChevronRight` size 18 (`aria-label` "Previous" / "Next") that scroll the track by one card width + 20px (`scrollBy`, smooth).
- Track `track flex snap-x gap-5 overflow-x-auto scroll-smooth scroll-px-4 px-4 md:scroll-px-5 md:px-5`; card (`<a>`) `card fade-in flex h-[560px] w-[330px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-mist p-6 text-charcoal hover:bg-mist-2 md:h-[624px] md:max-lg:h-[656px] md:max-lg:w-[calc(40%-8px)] lg:w-[calc((100%-40px)/3)]`.
- Card content: optional cover photo `<img className="card-photo" alt="">` (bleeds to the card edges, 200px / 280px tall, top corners rounded); meta row `flex flex-wrap items-center gap-x-2 gap-y-2`: date (`text-[14px] leading-[1.15]`), a `mx-2 h-4 w-px bg-black` bar, then the tags; `<h3 className="mt-6 text-[28px] font-medium leading-[1.1] md:text-[32px]">` title; optional author row `mt-auto flex items-center gap-2 pt-6`: avatar `size-12 rounded-full object-cover`, then two `text-[14px] leading-[1.15]` lines "By <name>" and the role.
- The ten cards, in order:
  1. cover `https://images.unsplash.com/photo-1607874963930-2edecc67a25a?w=1000&h=700&q=80&auto=format&fit=crop` (must be exactly this URL) · date "06.12.2026" · tags "Research", "Companion" · title "Why the prescriptions of tomorrow may ship with an app"
  2. no cover · date "05.28.2026" · tags "Design", "Sleep", "Digital Programs" · title "The same design patterns that keep us scrolling can be turned toward healthier daily habits"
  3. cover `https://images.unsplash.com/photo-1631980839320-77eed020776c?w=1000&h=700&q=80&auto=format&fit=crop` (must be exactly this URL) · date "05.02.2026" · tags "Companion", "Platform" · title "Software layers for medicine: what a companion program adds" · author Mara Ellison
  4. no cover · date "04.18.2026" · tags "Policy" · title "Smarter medicines are coming. Here is how software fits in." · author Theo Brandt
  5. no cover · date "03.30.2026" · tags "Policy", "Companion" · title "Could new guidance unlock software-paired therapies?" · author Lena Voss
  6. cover `https://images.unsplash.com/photo-1758691737543-09a1b2b715fa?w=1000&h=700&q=80&auto=format&fit=crop` (must be exactly this URL) · date "03.11.2026" · tags "Regulation" · title "Reading the new draft guidance on software labelling" · author Theo Brandt
  7. no cover · date "02.20.2026" · tags "Industry" · title "The real economics of prescribed digital programs" · author Mara Ellison
  8. no cover · date "01.29.2026" · tags "News" · title "Lumenroot opens its second research studio in Lisbon"
  9. cover `https://images.unsplash.com/photo-1581093577421-f561a654a353?w=1000&h=700&q=80&auto=format&fit=crop` (must be exactly this URL) · date "01.08.2026" · tags "AI", "Platform" · title "How we use machine learning to personalise program pacing" · author Lena Voss
  10. no cover · date "12.15.2025" · tags "Culture" · title "Ten years of building software that sits beside medicine" · author Mara Ellison
- Authors:
  - Mara Ellison — "Founder & CEO" — avatar `https://images.unsplash.com/photo-1768221677463-191fc4e15690?w=120&h=120&crop=faces&q=80&auto=format&fit=crop` (must be exactly this URL), alt "Portrait of Mara Ellison"
  - Theo Brandt — "Chief Science Officer" — avatar `https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=120&h=120&crop=faces&q=80&auto=format&fit=crop` (must be exactly this URL), alt "Portrait of Theo Brandt"
  - Lena Voss — "Head of Clinical Design" — avatar `https://images.unsplash.com/photo-1595085610978-b5e35eb24dcf?w=120&h=120&crop=faces&q=80&auto=format&fit=crop` (must be exactly this URL), alt "Portrait of Lena Voss"

13. Recent publications (`<section id="publications">`):
- Container, header, arrow buttons, track and animation exactly as section 12, with the heading "Recent publications".
- Card (`<a>`): `card fade-in flex h-[520px] w-[330px] shrink-0 snap-start flex-col rounded-2xl bg-mist p-6 text-charcoal hover:bg-mist-2 md:h-[556px] md:max-lg:w-[calc(40%-8px)] lg:w-[calc((100%-40px)/3)]`; meta row and `<h3>` as section 12; bottom row `mt-auto flex items-center gap-2 pt-6`: a `grid size-12 place-items-center rounded-full border border-black` badge holding the logo SVG at `size-8`, and the byline `text-[14px] leading-[1.15]`.
- The ten cards, in order:
  1. date "09.22.2026" · tags "Insomnia", "Digital Programs", "LR-210" · title "A smartphone-delivered program for sleep routines in adults: a randomized feasibility study" · byline "By Okafor et al."
  2. date "09.03.2026" · tags "LR-204", "Steady", "Peer-reviewed" · title "Design and engagement analysis of a companion app used alongside standard care for low mood" · byline "By Lindqvist et al."
  3. date "07.16.2026" · tags "LR-188", "Headache" · title "Pooled usability findings from two trials of a digital diary for headache tracking" · byline "By Haddad et al."
  4. date "06.02.2026" · tags "Patient voice" · title "What people want from prescribed apps: interviews with forty program users" · byline "By Moreau et al."
  5. date "04.21.2026" · tags "LR-204" · title "Engagement, retention and safety reporting in a twelve-week digital program" · byline "By Tanaka et al."
  6. date "03.09.2026" · tags "Oncology" · title "Feasibility of a digital support program during cancer care: a pilot protocol" · byline "By Brennan et al."
  7. date "01.27.2026" · tags "LR-156" · title "A randomized pilot of game-based attention exercises delivered on tablets" · byline "By Silva et al."
  8. date "12.10.2025" · tags "LR-204" · title "A digital companion as an add-on to usual care: trial design and rationale" · byline "By Novak et al."
  9. date "10.18.2025" · tags "LR-188" · title "First-in-class software for headache diaries: methods for a real-world study" · byline "By Adeyemi et al."
  10. date "08.05.2025" · tags "Method" · title "Building and maintaining a digital working alliance between users and an app" · byline "By Kowalski et al."

14. Collaborators (`<section id="collaborators">`):
- Container: `overflow-hidden py-12`.
- Animation: heading `.reveal`; cards `.slide-x` (opacity 0, translateX 100px → 0, 0.6s `cubic-bezier(.22,1,.36,1)`, delays 0s / 0.1s / 0.2s / 0.3s).
- Header `px-4 md:px-5`: below md only a "Collaborators" label (`mb-6 text-[18px] leading-[1.2] md:hidden`); `<h2 className="text-[32px] font-medium leading-[1.05] md:text-[62px] md:leading-[1.02]">` "By teaming up with partners who bring complementary strengths, we are opening a new chapter for everyday care."; then (md and up) `mt-6 flex justify-end` holding one `flex gap-2.5 pr-5` wrapper with the two arrow buttons from section 12.
- Track `track mt-6 flex snap-x gap-4 overflow-x-auto scroll-smooth scroll-px-4 px-4 md:mt-4 md:scroll-px-5 md:px-5`; card `slide-x relative flex h-[220px] w-[300px] shrink-0 snap-start flex-col items-center justify-center rounded-2xl bg-mist md:h-[328px] md:w-[calc((100%-48px)/3)]` holding the wordmark `<img className="h-[70px] w-auto md:h-[90px]" src={`data:image/svg+xml,${encodeURIComponent(svg)}`}>` and, `absolute bottom-8 flex items-center gap-2 text-[14px] leading-[1.15] md:bottom-10`, "Partnering on:" plus the code as a tag.
- The four partners (fictional), in order:
  1. "Averoth" · mark `blob` · code "LR-204" · alt "Averoth logo"
  2. "Brightmoor Pharma" · mark `sun` · code "LR-188" · alt "Brightmoor Pharma logo"
  3. "Calder & Wynn" · mark `serif` · code "LR-210" · alt "Calder & Wynn logo"
  4. "Norvale Health" · mark `wave` · code "LR-156" · alt "Norvale Health logo"
- Wordmark SVGs (must be exactly these):
- `blob`: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><path d="M22 14c14-6 32 0 34 15 2 13-9 21-19 24-5 1-7 5-6 10 1 6-7 9-11 4C10 55 4 46 4 35 4 25 11 18 22 14z" fill="#000"/><circle cx="25" cy="78" r="6" fill="#000"/><text x="72" y="64" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="300" fill="#000">Averoth</text></svg>`
- `sun`: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><circle cx="40" cy="45" r="31" fill="none" stroke="#000" stroke-width="3"/><g stroke="#000" stroke-width="3"><path d="M26 68V44M33 72V36M40 74V24M47 72V36M54 68V44"/></g><text x="86" y="40" font-family="Georgia, serif" font-size="27" fill="#000">Brightmoor</text><text x="86" y="72" font-family="Georgia, serif" font-size="27" fill="#000">Pharma</text></svg>`
- `serif`: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><text x="130" y="52" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="38" fill="#000">Calder &amp; Wynn</text><path d="M60 68h140" stroke="#000" stroke-width="2"/><text x="130" y="84" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="11" letter-spacing="4" fill="#000">LIFE SCIENCES</text></svg>`
- `wave`: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><g fill="none" stroke="#000" stroke-width="4" stroke-linecap="round"><path d="M6 34c8-8 16-8 24 0s16 8 24 0"/><path d="M6 48c8-8 16-8 24 0s16 8 24 0"/><path d="M6 62c8-8 16-8 24 0s16 8 24 0"/></g><text x="68" y="58" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="700" fill="#000">Norvale</text><text x="190" y="58" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="300" fill="#000">Health</text></svg>`

15. Contact & Q&A (`<div id="contact">`):
- Container: `grid border-y border-black/30 md:grid-cols-2`.
- Animation: the blue panel `.slide-panel` (translateX −100% → 0, 1s `cubic-bezier(.87,0,.13,1)`) inside an `overflow-hidden` cell. Accordion chevron rotates 180° over 0.3s; the answer opens with `grid-template-rows: 0fr → 1fr` over 0.3s.
- Left panel `slide-panel h-full bg-sky p-4 pb-10 md:p-6`: "Contact" (`text-[18px] leading-[1.2] md:text-[24px]`); `<p className="lead mt-10 text-[32px] font-medium leading-[1.05] md:mt-12 md:text-[48px] md:leading-[1.04]">` "Join us as we raise the standard of everyday care with software people can rely on."; primary button "Join us" (`mt-10`).
- Right cell `p-4 pb-10 md:p-5 md:pb-8`: "Q&A" (`mt-2 text-[18px] leading-[1.2] md:mt-3 md:text-[24px]`); a `mt-8 border-t border-black/30 md:mt-10` list of eight items `faq border-b border-black/30`, each a `<button type="button" aria-expanded>` `faq-q flex w-full text-charcoal items-center justify-between gap-6 px-4 py-6 text-left text-[16px] leading-[1.25] md:text-[18px]` with the question and lucide `ChevronDown` size 20 (`faq-chev shrink-0 transition-transform duration-300`), followed by `faq-a grid transition-[grid-template-rows] duration-300` > `overflow-hidden` > `<p className="px-4 pb-6 text-[16px] leading-[1.35] text-black/60">` answer. Only one item is open at a time (`open` class on the item).
- Questions and answers:
  1. Q "What is a prescription digital program?" — A "Software that a clinician can recommend or prescribe as part of a care plan, used by the person on their own phone."
  2. Q "What does the Companion offering include?" — A "An app paired with an existing medicine that adds structure, reminders and coaching around it."
  3. Q "How is a companion program different from a wellness app?" — A "It is built and studied with clinical teams and sits inside a care plan rather than replacing one."
  4. Q "What is software labelling guidance?" — A "Draft rules describing how software that accompanies a medicine can be described on its label."
  5. Q "How can pharma partners work with Lumenroot?" — A "We co-design programs around a partner's medicine, from early research through launch."
  6. Q "What do clinicians see in the platform?" — A "A summary of program activity that the person has chosen to share."
  7. Q "How is personal data handled?" — A "Data is encrypted, kept to the minimum needed and never sold. People can export or delete it at any time."
  8. Q "Who owns the software IP in a partnership?" — A "Each agreement sets this out; typically we keep the platform and co-own program-specific work."
- Then `mt-14 flex justify-end` with the primary button "Browse the glossary".

16. Newsletter (`<section id="newsletter">`):
- Container: `mx-4 my-12 grid items-center gap-8 rounded-2xl bg-mint px-4 py-8 md:mx-5 md:px-10 md:py-[50px] xl:grid-cols-2 xl:gap-x-[176px] xl:px-[118px]`.
- Animation: none. Submit arrow hover `translate-x-1` over 0.3s.
- Content: `<h2 className="text-[32px] font-medium leading-[1.05] md:text-[48px]">` with two block lines "Stay in the loop" and "with news and updates"; a form (no network request, `preventDefault`) with a `flex items-center gap-4 border-b-2 border-black pb-4` label holding an email input (`min-w-0 flex-1 bg-transparent text-[18px] font-medium leading-[1.2] placeholder:text-black focus:outline-none md:text-[24px]`, placeholder "Enter your email address") and a submit button (`aria-label="Subscribe"`, lucide `ArrowRight` size 32); below, `mt-4 text-[12px] leading-[1.3] text-black/45`: "By subscribing you agree to receive email updates from Lumenroot." (block), "For more information, see our privacy policy" and an underlined link "here.".

17. The Footer (`<footer>`):
- Container: `border-t border-black/30 px-4 pb-8 pt-10 text-charcoal md:px-5`.
- Animation: none; links `hover:opacity-60` over 0.3s.
- Top `flex flex-col gap-8 lg:flex-row lg:gap-5`: one `<ul className="grid grid-cols-2 gap-y-1 text-[16px] leading-[1.5] md:grid-cols-4 lg:flex lg:flex-1 lg:flex-wrap">` with fourteen `<li className="lg:w-1/4">` links in this order (rows of four on desktop): "About us", "Companion", "Insights", "Press", "Publications", "Platform", "Our programs", "Contact", "Terms of use", "Team", "Research", "Glossary", "Privacy policy", "Careers"; a `text-[16px] leading-[1.5] lg:w-[274px]` column with "Contact us:" (`mb-6`) and four underlined block links hello@lumenroot.example, partners@lumenroot.example, press@lumenroot.example, investors@lumenroot.example; a `flex items-center justify-between gap-3 md:justify-start lg:block lg:w-[133px]` column with "Follow our news" and a `flex gap-2.5 md:mt-1` row of four 18px filled social icons (LinkedIn, Instagram, Facebook, X — inline SVG paths from Simple Icons, `aria-label` = the platform name).
- Bottom `mt-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between`: the logo link (`size-[72px] md:size-[90px]` logo + `text-[30px] font-medium leading-[0.95] md:text-[36px]` two lines "Lumenroot" / "Therapeutics") and `<p className="max-w-[420px] text-[12px] leading-[1.3] text-black/45 md:text-right">` "© 2026 Lumenroot Therapeutics, Inc. Fictional company; programs shown are illustrative and not medical advice."

18. The news widget (`<aside id="news-widget">`):
- Container: `fixed bottom-4 right-4 z-40 hidden w-[303px] md:block`.
- Animation: slides rotate every 5s (no transition); close removes the widget.
- Content: close button `ml-auto mb-2 grid size-10 place-items-center rounded-full bg-white shadow-[0_4px_10px_rgba(0,0,0,0.08)] transition-colors duration-300 hover:bg-mist` (lucide `X` size 18, `aria-label="Close news"`); card `rounded-lg bg-white p-4 shadow-[0_4px_10px_rgba(0,0,0,0.08)]` showing one slide at a time — each slide an `<a>` `block min-h-[64px] rounded-lg bg-white text-[12px] leading-[1.3]` with the type line and `mt-1` headline followed by a `text-black/35` "Read more" — and a `mt-4 flex justify-center gap-3` row of three `size-2.5 rounded-full border border-black` dots (active `bg-black`, `aria-label` "Show news 1/2/3"); then `<a>` `mt-2 flex h-10 items-center justify-center rounded-lg bg-white text-[14px] leading-[1.15] shadow-[0_4px_10px_rgba(0,0,0,0.08)]` "View what's new at Lumenroot".
- Slides:
  1. "News | 10.02.2026" / "Lumenroot opens enrolment for its LR-210 sleep routine study"
  2. "News | 08.19.2026" / "Lumenroot and Brightmoor Pharma announce a multi-year research partnership"
  3. "News | 06.30.2026" / "Lumenroot joins a public working group on software labelling"

19. Language (EN / 中文):
- Default language is English. `type Lang = "en" | "zh"`. `LangContext` holds `{ lang, setLang }`; the initial value reads `localStorage.lang` inside try/catch (`"zh"` → zh, otherwise en); `setLang` writes `localStorage.lang` in try/catch, sets `document.documentElement.lang` to `en` or `zh-CN`, and sets `document.title` to "Lumenroot · Where research becomes software" or its Chinese entry.
- `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `aria-label`, `alt`, `title` and placeholder goes through `t()`; module-level copy arrays are functions of `t` or are translated where rendered. The brand (Lumenroot, Lumenroot Therapeutics), partner names, person names, codes (LR-204…), dates, "9:41", "AI", "Steady" and platform names stay English.
- The switch sits in the header's right group at every width: `<div role="group" aria-label="Language" className="lang flex items-center gap-0.5 rounded-lg bg-mist p-0.5">` with two `<button type="button" className="lang-opt" aria-pressed>` "EN" and "中文" (styles in section 2: 28px tall, 13px weight 400, the active one black with white text).
- In Chinese the stack falls back to Noto Sans SC 500, `tracking-*` resets to 0, the hero `.display` is 88px / 92px from md up (1.12 below md), and `h2` / `.lead` use line-height 1.3 with `text-wrap: balance`.
- The Chinese dictionary must be exactly this:
```json
{
  "Lumenroot · Where research becomes software": "Lumenroot · 让研究变成软件",
  "Lumenroot home": "Lumenroot 首页",
  "Platform": "平台",
  "Programs": "项目",
  "Companion": "伴随项目",
  "Insights": "洞察",
  "About": "关于我们",
  "Partner with us": "与我们合作",
  "What's new?": "最新动态",
  "Language": "语言",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Where": "让",
  "research": "研究",
  "becomes": "变成",
  "software.": "软件。",
  "Programs built from research.": "源自研究的数字项目，",
  "Delivered on your phone.": "装进你的手机，",
  "Guided by your care team.": "由你的医护团队指导。",
  "Lumenroot builds prescription-grade software that helps people follow their care plans": "Lumenroot 打造处方级软件，帮助人们在",
  "between visits": "两次就诊之间",
  ". Working where behavioural science meets product design, we pair clinical rigour with the craft of great apps to open a new channel for everyday care.": "也能跟上自己的护理计划。我们站在行为科学与产品设计的交汇处，把临床的严谨和好应用的手艺结合起来，为日常护理开辟一条新通道。",
  "Care that continues outside the clinic": "走出诊室也不中断的照护",
  "Read more about us": "进一步了解我们",
  "Digital programs, built for real routines.": "数字项目，贴合真实的日常。",
  "We design, study and bring to market software programs that clinicians can prescribe for people whose needs are still underserved.": "我们设计、研究并推出可由临床医生开具的软件项目，服务那些需求仍未被满足的人。",
  "See the programs on our platform": "查看平台上的项目",
  "9:41": "9:41",
  "What's next": "接下来",
  "This week": "本周",
  "Guided Lesson": "引导课程",
  "~6 min": "约 6 分钟",
  "Focus Drill": "专注练习",
  "~15 min": "约 15 分钟",
  "Suggested": "建议",
  "1 activity a day": "每天 1 项",
  "Rhythm": "节奏",
  "5 sessions a week": "每周 5 次",
  "Length": "周期",
  "8 weeks": "8 周",
  "Notes": "说明",
  "Each week mixes short lessons with hands-on drills.": "每周穿插简短课程和动手练习。",
  "Home": "首页",
  "My Plan": "我的计划",
  "Learn": "学习",
  "Toolkit": "工具箱",
  "Program screen on a phone": "手机上的项目界面",
  "Care plans just gained a software layer: Companion Programs.": "护理计划多了一层软件：伴随项目。",
  "Companion programs pair an app with an existing prescription, adding structure, reminders and coaching around the medicine a person already takes.": "伴随项目把一款应用和现有处方配在一起，围绕患者正在使用的药物，补上节奏安排、提醒和辅导。",
  "Discover Companion": "了解伴随项目",
  "Pause animation": "暂停动画",
  "Play animation": "播放动画",
  "One shared platform. Many ways to support care.": "一个共享平台，多种方式支持照护。",
  "Our modular platform approaches a condition from several directions at once, combining established behavioural methods with our own engagement engine to deliver programs designed around daily life.": "我们的模块化平台从多个方向同时切入同一种病症，把成熟的行为方法和自研的参与度引擎结合起来，交付围绕日常生活设计的项目。",
  "Learn more about our platform": "进一步了解平台",
  "Latest at Lumenroot": "Lumenroot 最新",
  "View all": "查看全部",
  "Previous": "上一组",
  "Next": "下一组",
  "Research": "研究",
  "Design": "设计",
  "Sleep": "睡眠",
  "Digital Programs": "数字项目",
  "Policy": "政策",
  "Regulation": "监管",
  "Industry": "行业",
  "News": "新闻",
  "AI": "AI",
  "Culture": "文化",
  "Why the prescriptions of tomorrow may ship with an app": "为什么未来的处方可能附带一款应用",
  "The same design patterns that keep us scrolling can be turned toward healthier daily habits": "让我们停不下来的设计手法，也能用来养成更健康的日常习惯",
  "Software layers for medicine: what a companion program adds": "给药物加一层软件：伴随项目带来了什么",
  "Smarter medicines are coming. Here is how software fits in.": "更聪明的药物正在到来，软件会站在哪里",
  "Could new guidance unlock software-paired therapies?": "新指南能否为软件配套疗法打开大门？",
  "Reading the new draft guidance on software labelling": "解读软件标签的新版征求意见稿",
  "The real economics of prescribed digital programs": "处方数字项目背后真实的经济账",
  "Lumenroot opens its second research studio in Lisbon": "Lumenroot 在里斯本开设第二间研究工作室",
  "How we use machine learning to personalise program pacing": "我们如何用机器学习调整每个人的项目节奏",
  "Ten years of building software that sits beside medicine": "十年来，我们一直在做陪在药物身边的软件",
  "By Mara Ellison": "作者 Mara Ellison",
  "By Theo Brandt": "作者 Theo Brandt",
  "By Lena Voss": "作者 Lena Voss",
  "Founder & CEO": "创始人兼 CEO",
  "Chief Science Officer": "首席科学官",
  "Head of Clinical Design": "临床设计负责人",
  "Portrait of Mara Ellison": "Mara Ellison 的头像",
  "Portrait of Theo Brandt": "Theo Brandt 的头像",
  "Portrait of Lena Voss": "Lena Voss 的头像",
  "Recent publications": "近期论文",
  "Insomnia": "失眠",
  "Steady": "Steady",
  "Peer-reviewed": "同行评审",
  "Headache": "头痛",
  "Patient voice": "患者心声",
  "Oncology": "肿瘤",
  "Method": "方法",
  "A smartphone-delivered program for sleep routines in adults: a randomized feasibility study": "通过智能手机提供的成人睡眠作息项目：一项随机可行性研究",
  "Design and engagement analysis of a companion app used alongside standard care for low mood": "与常规护理配合使用的情绪低落伴随应用：设计与参与度分析",
  "Pooled usability findings from two trials of a digital diary for headache tracking": "头痛记录数字日记两项试验的可用性汇总结果",
  "What people want from prescribed apps: interviews with forty program users": "人们希望处方应用是什么样：对四十位项目用户的访谈",
  "Engagement, retention and safety reporting in a twelve-week digital program": "十二周数字项目中的参与度、留存与安全报告",
  "Feasibility of a digital support program during cancer care: a pilot protocol": "癌症治疗期间数字支持项目的可行性：一项先导研究方案",
  "A randomized pilot of game-based attention exercises delivered on tablets": "平板电脑上的游戏化注意力练习：一项随机先导试验",
  "A digital companion as an add-on to usual care: trial design and rationale": "作为常规护理补充的数字伴随工具：试验设计与依据",
  "First-in-class software for headache diaries: methods for a real-world study": "首创的头痛日记软件：一项真实世界研究的方法",
  "Building and maintaining a digital working alliance between users and an app": "在用户与应用之间建立并维持数字工作联盟",
  "By Okafor et al.": "Okafor 等",
  "By Lindqvist et al.": "Lindqvist 等",
  "By Haddad et al.": "Haddad 等",
  "By Moreau et al.": "Moreau 等",
  "By Tanaka et al.": "Tanaka 等",
  "By Brennan et al.": "Brennan 等",
  "By Silva et al.": "Silva 等",
  "By Novak et al.": "Novak 等",
  "By Adeyemi et al.": "Adeyemi 等",
  "By Kowalski et al.": "Kowalski 等",
  "Collaborators": "合作伙伴",
  "By teaming up with partners who bring complementary strengths, we are opening a new chapter for everyday care.": "我们与各有所长的伙伴携手，为日常照护翻开新的一章。",
  "Partnering on:": "合作项目：",
  "Averoth logo": "Averoth 标志",
  "Brightmoor Pharma logo": "Brightmoor Pharma 标志",
  "Calder & Wynn logo": "Calder & Wynn 标志",
  "Norvale Health logo": "Norvale Health 标志",
  "Contact": "联系我们",
  "Join us as we raise the standard of everyday care with software people can rely on.": "加入我们，用值得信赖的软件抬高日常照护的标准。",
  "Join us": "加入我们",
  "Q&A": "问答",
  "Browse the glossary": "查看术语表",
  "Stay in the loop": "随时掌握",
  "with news and updates": "新闻与动态",
  "Enter your email address": "输入你的邮箱地址",
  "Subscribe": "订阅",
  "By subscribing you agree to receive email updates from Lumenroot.": "订阅即表示你同意接收 Lumenroot 的邮件动态。",
  "For more information, see our privacy policy": "详情请见我们的隐私政策",
  "here.": "点此查看。",
  "About us": "关于我们",
  "Publications": "论文",
  "Terms of use": "使用条款",
  "Privacy policy": "隐私政策",
  "Team": "团队",
  "Our programs": "我们的项目",
  "Press": "媒体",
  "Glossary": "术语表",
  "Careers": "加入团队",
  "Contact us:": "联系方式：",
  "Follow our news": "关注我们",
  "LinkedIn": "LinkedIn",
  "Instagram": "Instagram",
  "Facebook": "Facebook",
  "X": "X",
  "Therapeutics": "Therapeutics",
  "© 2026 Lumenroot Therapeutics, Inc. Fictional company; programs shown are illustrative and not medical advice.": "© 2026 Lumenroot Therapeutics, Inc. 虚构公司；页面中的项目仅作示意，不构成医疗建议。",
  "Close news": "关闭新闻",
  "Read more": "阅读全文",
  "View what's new at Lumenroot": "查看 Lumenroot 最新动态",
  "Lumenroot opens enrolment for its LR-210 sleep routine study": "Lumenroot 开放 LR-210 睡眠作息研究的报名",
  "Lumenroot and Brightmoor Pharma announce a multi-year research partnership": "Lumenroot 与 Brightmoor Pharma 宣布多年研究合作",
  "Lumenroot joins a public working group on software labelling": "Lumenroot 加入软件标签公共工作组",
  "News | 10.02.2026": "新闻 | 10.02.2026",
  "News | 08.19.2026": "新闻 | 08.19.2026",
  "News | 06.30.2026": "新闻 | 06.30.2026",
  "Show news 1": "显示第 1 条新闻",
  "Show news 2": "显示第 2 条新闻",
  "Show news 3": "显示第 3 条新闻",
  "What is a prescription digital program?": "什么是处方数字项目？",
  "Software that a clinician can recommend or prescribe as part of a care plan, used by the person on their own phone.": "由临床医生推荐或开具、纳入护理计划的软件，患者在自己的手机上使用。",
  "What does the Companion offering include?": "伴随项目包含哪些内容？",
  "An app paired with an existing medicine that adds structure, reminders and coaching around it.": "一款与现有药物配套的应用，围绕用药补上节奏安排、提醒和辅导。",
  "How is a companion program different from a wellness app?": "伴随项目和健康类应用有什么不同？",
  "It is built and studied with clinical teams and sits inside a care plan rather than replacing one.": "它与临床团队一起打造和研究，是护理计划的一部分，而不是替代它。",
  "What is software labelling guidance?": "什么是软件标签指南？",
  "Draft rules describing how software that accompanies a medicine can be described on its label.": "一份征求意见稿，规定随药物提供的软件可以怎样写进药品标签。",
  "How can pharma partners work with Lumenroot?": "药企伙伴可以怎样与 Lumenroot 合作？",
  "We co-design programs around a partner's medicine, from early research through launch.": "我们围绕伙伴的药物共同设计项目，从早期研究一直到上市。",
  "What do clinicians see in the platform?": "临床医生在平台上能看到什么？",
  "A summary of program activity that the person has chosen to share.": "患者自愿分享的项目使用概况。",
  "How is personal data handled?": "个人数据如何处理？",
  "Data is encrypted, kept to the minimum needed and never sold. People can export or delete it at any time.": "数据全程加密，只保留必要部分，绝不出售；用户随时可以导出或删除。",
  "Who owns the software IP in a partnership?": "合作中软件知识产权归谁？",
  "Each agreement sets this out; typically we keep the platform and co-own program-specific work.": "每份协议都会写明；通常平台归我们，针对具体项目的成果双方共有。"
}
```

20. Responsive Notes:
- Below `lg` (1024px) the five nav links and "Partner with us" hide and the round menu button appears; the language switch and "What's new?" stay visible.
- Below `xl` (1280px): the newsletter form sits under its headline, so the field shows its whole hint; the hero stacks headline, a 530px-tall full-width photo panel and the centred tagline (no rule), because the 100px headline only clears the photo from there on.
- Below `lg` the Latest and Publications cards scroll sideways: 330px wide on phones, `calc(40% - 8px)` between 768 and 1023, so two and a half cards show and it is clear there is more.
- Between `md` and `lg` the footer link list is four columns on its own row, with the addresses and the social icons stacked under it.
- Below `md` (768px): the hero headline is 52px; the Programs, Platform and Contact blocks stack; the Companion band keeps the photo as a full background with the white card at the bottom; carousel cards become 330px (Latest, Publications) and 300px (Collaborators) wide and stay horizontally scrollable without arrow buttons; the footer link list becomes two columns; the news widget hides.
- `html, body { overflow-x: clip }`; respect `prefers-reduced-motion` (all animation and transition off, reveal states shown).

21. Design Constraints (do not deviate):
- Use only these colours: #ffffff, #000000, #222222, #f4f4f4, #e9e9e9, #5ff8c1, #accff9, plus black at 30% / 45% / 60% / 70% for rules and secondary text and `#3b6fe0` only for the active phone tab. No other accent colours.
- Colour blocks are flat fills (mint, sky, mist, white); the only imagery is the photos listed in section 5. Do not add gradients to backgrounds, text or borders, and no glows or blurs.
- Shadows appear only on the floating news widget (`0 4px 10px rgba(0,0,0,.08)`); cards, buttons and panels have none.
- Radius scale is fixed: 4px tags, 6px primary buttons, 8px header chips and widget, 16px cards and newsletter, 20px colour bands, 40px the phone card, full circles for icon buttons. Do not mix in other radii.
- One type family (Inter Tight, Noto Sans SC for Chinese), weight 500 for all copy; sizes only 100 / 62 / 48 / 32 / 28 / 24 / 18 / 16 / 14 / 12px. No uppercase labels, no letter-spacing tweaks.
- No photos besides the three avatars; no medical outcome claims in copy; do not add sections, badges, icons or copy not listed above.
