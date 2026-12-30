Create a React frontend using Tailwind CSS v4, `lucide-react` for icons and `lenis` for smooth scrolling (all motion is plain CSS keyframes and transitions; no animation library). I want a playful studio site: white rounded panels on black, colour-block card marquees, mixed serif/sans headlines, scalloped review cards and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet (Inter for everything, Instrument Serif for the accent words, Noto Sans SC / Noto Serif SC as the Chinese fallbacks):
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&family=Instrument+Serif&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Serif+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-ink: #000000;
  --color-panel: #ffffff;
  --color-chip: #f0f0f0;
  --color-sun: #fff570;
  --color-sky: #a3daf5;
  --color-ocean: #0088cc;
  --color-bubble: #ffade4;
  --color-leaf: #25a750;
  --color-clay: #ab6349;
  --color-peach: #ffa970;
  --color-mint: #b4e4db;
  --color-ember: #e95935;
  --color-berry: #d747a7;
}
html { background: #000; color: #000; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
body { font-family: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif; }
.font-serif-d { font-family: "Instrument Serif", "Noto Serif SC", serif; font-weight: 400; }
.panel { background: #fff; border-radius: 32px; overflow: hidden; }
.review-strip { scrollbar-width: thin; scrollbar-color: #000 transparent; }
.toast { opacity: 0; transform: translate(-50%, 8px); transition: opacity .2s, transform .2s; pointer-events: none; }
.toast.show { opacity: 1; transform: translate(-50%, 0); }
.lang-btn[aria-pressed="true"] { background: #000; color: #fff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .wordmark { letter-spacing: -.07em !important; }
html[lang="zh-CN"] .hero-title, html[lang="zh-CN"] .cta-title { line-height: 1.3; }
html[lang="zh-CN"] .word-gap { margin: 0; }
@media (min-width: 1024px) { html[lang="zh-CN"] .hero-title { font-size: 96px; } }
```

2. Custom CSS Effects (add exactly):
The "marquee" loop. Every marquee is a `flex w-max` row holding two identical groups; each group gets `.marquee` (or `.marquee .marquee-rev`) and slides by its own width, so the two groups loop seamlessly. The duration comes from a `--dur` custom property set on the row.
```css
@keyframes slide { from { transform: translateX(0); } to { transform: translateX(-100%); } }
.marquee { animation: slide var(--dur) linear infinite; }
.marquee-rev { animation-direction: reverse; }
```
The "float-badge" bob used by the hero "Say hi" badge:
```css
@keyframes floating { 0%, 100% { transform: translate(-50%, 0) rotate(-3deg); } 50% { transform: translate(-50%, -14px) rotate(2deg); } }
.float-badge { animation: floating 5s ease-in-out infinite; }
```
The "scallop" review card (wavy edge drawn by a mask on a pseudo-element; the card colour comes from `--c`):
```css
.scallop { isolation: isolate; --r: 22px; }
.scallop::before { content: ""; position: absolute; inset: 0; z-index: -1; padding: var(--r); background: var(--c);
  -webkit-mask: linear-gradient(#000 0 0) content-box, radial-gradient(circle closest-side, #000 97%, #0000) 0 0 / calc(2 * var(--r)) calc(2 * var(--r)) round;
          mask: linear-gradient(#000 0 0) content-box, radial-gradient(circle closest-side, #000 97%, #0000) 0 0 / calc(2 * var(--r)) calc(2 * var(--r)) round; }
@media (prefers-reduced-motion: reduce) { .marquee, .float-badge { animation: none !important; } * { transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- `<body>` is black (`bg-black text-black`). A fixed `<header>` sits on top; below it a `<main id="top">` with exactly these classes: `flex flex-col gap-[3px] pt-[74px] lg:pt-[82px]`. Every section is a white `panel` card, so the 3px gaps between panels show the black page as thin black seams.
- Smooth scrolling: `import Lenis from "lenis"`; in a `useEffect` create `new Lenis({ duration: 1.2 })`, drive it with `requestAnimationFrame((t) => lenis.raf(t))` in a loop, and `lenis.destroy()` on unmount.
- No background images or videos. No scroll-reveal animations anywhere (content is visible on load); the only motion is the marquee loops, the floating badge, and the hover transitions listed per section.
- Shared drawings (write each as a small component / function):
  - **Logo mark** (`Bloom`): `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="15" r="14" fill="#d747a7"/><circle cx="49" cy="32" r="14" fill="#d747a7"/><circle cx="32" cy="49" r="14" fill="#d747a7"/><circle cx="15" cy="32" r="14" fill="#d747a7"/><circle cx="32" cy="32" r="9" fill="#fff570"/></svg>` (size by class).
  - **Zigzag ring** (`Zigzag`): `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon fill="#25a750" points="…"/></svg>` where the points are a 24-spike star: for i = 0…47, angle = π·i/24 − π/2, radius = 50 when i is even and 44 when i is odd, point = (50 + radius·cos(angle), 50 + radius·sin(angle)), each coordinate rounded to 2 decimals.
  - **Laptop mock** (`laptopSrc(i)`): an `<img alt="">` whose `src` is `"data:image/svg+xml," + encodeURIComponent(svg)` of this exact SVG, with `{s}`, `{ink}`, `{acc}` taken from palette entry `i % 7` of `[["#fdf6e3","#1a1a1a","#e95935"],["#e8f3ff","#0b2540","#0088cc"],["#1d1d1d","#f5f5f5","#fff570"],["#ffeef8","#3a1030","#d747a7"],["#eafbf1","#0f3d22","#25a750"],["#fff4e8","#3d1f0f","#ffa970"],["#eef8fd","#0d2a3a","#a3daf5"]]`:
    ```
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 190'><rect x='40' y='6' width='220' height='142' rx='10' fill='#111'/><rect x='48' y='14' width='204' height='126' rx='3' fill='{s}'/><rect x='58' y='24' width='40' height='6' rx='3' fill='{ink}'/><rect x='200' y='24' width='42' height='6' rx='3' fill='{ink}' opacity='.45'/><rect x='58' y='44' width='110' height='14' rx='3' fill='{ink}'/><rect x='58' y='64' width='80' height='14' rx='3' fill='{ink}'/><rect x='58' y='88' width='60' height='9' rx='4.5' fill='{acc}'/><circle cx='212' cy='86' r='30' fill='{acc}'/><rect x='58' y='108' width='184' height='22' rx='4' fill='{ink}' opacity='.12'/><path d='M14 150H286L272 172Q270 176 262 176H38Q30 176 28 172Z' fill='#1b1b1b'/><rect x='14' y='147' width='272' height='7' rx='3.5' fill='#2c2c2c'/><rect x='126' y='150' width='48' height='4' rx='2' fill='#0b0b0b'/></svg>
    ```
  - **Book-a-call pair** (`BookCall`, takes an extra class string): `flex items-center` wrapper holding two sibling links to `#contact`: a pill `flex h-[52px] items-center rounded-[200px] border-2 border-black px-4 text-[24px] font-medium tracking-[-0.04em] transition-colors duration-200 hover:bg-[#0088cc]` with the text "Book a call", and a circle `flex size-[52px] items-center justify-center rounded-full border-2 border-black transition-colors duration-200 hover:bg-[#0088cc]` with `aria-label="Book a call"` containing lucide `ArrowUpRight size={22} strokeWidth={2.5}`.
- Images are Lorem Picsum photos and must be exactly these URLs: hero badge avatar `https://picsum.photos/id/64/200/200`; studio photo circles `https://picsum.photos/id/1/1110/1110`, `https://picsum.photos/id/4/1110/1110`, `https://picsum.photos/id/129/1110/1110`; review avatars `https://picsum.photos/id/64/200/200`, `https://picsum.photos/id/1005/200/200`, `https://picsum.photos/id/996/200/200`, `https://picsum.photos/id/1027/200/200`; CTA portrait `https://picsum.photos/id/1027/600/600`. Every photo uses `alt=""` (decorative).

4. Content Wrapper:
There is no centred max-width container: every panel spans the full viewport width and handles its own side padding (`px-4` on mobile, `lg:px-8` from `lg`). Panels in this exact order: Hero, Clients, Story (statement + Since badge + photo strip), Services, Work, Reviews, CTA, Links & Contact, then a footer made of two panels (copyright ticker, giant wordmark).

5. The Navigation (`<header>`):
- Container: `fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between rounded-b-[32px] bg-white px-4 lg:h-20`
- Animation: entrance none; hover only on the links and the Book-a-call pair.
- Content (left → right):
  - Logo link `href="#top"` `aria-label="Bloomtack home"` `flex items-center gap-1.5`: logo mark `h-8 w-8 lg:h-9 lg:w-9` + wordmark "Bloomtack" `wordmark text-[min(26px,calc(16.6vw-40px))] font-black uppercase leading-none tracking-[-0.06em] lg:text-[32px]`.
  - Centre (`relative lg:absolute lg:left-1/2 lg:top-4 lg:-translate-x-1/2`): a toggle `<button>` with `aria-expanded` and `aria-controls="siteLinks"`, classes `flex size-12 items-center justify-center gap-3 rounded-[200px] bg-[#f0f0f0] text-[24px] font-medium tracking-[-0.04em] lg:h-12 lg:w-auto lg:px-4`, containing `<span class="sr-only lg:not-sr-only">Menu</span>` and a two-line icon `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h16"/><path d="M4 15h16"/></svg>` (so it is a round icon button on phones and a "Menu" pill on desktop).
  - Right `flex items-center gap-3`: the language switch (see section 15), then `BookCall("hidden lg:flex")`.
  - Dropdown: `<nav id="siteLinks">` shown only while open, `absolute left-1/2 top-[84px] w-[calc(100vw-32px)] -translate-x-1/2 rounded-[32px] bg-white p-8 lg:top-[88px] lg:w-[480px]`, with a `<ul class="flex flex-col gap-2 text-[48px] font-medium leading-none tracking-[-0.05em]">` of links Work (#work), Services (#services), Reviews (#reviews), Clients (#clients), Contact (#contact), each `text-black/[.48] transition-colors hover:text-black`. Clicking a link or pressing Escape closes it.

6. The Hero (`<section class="hero-section panel relative lg:min-h-[900px]">`):
- Animation: card marquee `--dur: 70s` (left); floating badge 5s; card hover reveals a pill (below). No entrance animation.
- Layout & content:
  - Marquee wrapper `pt-4 lg:pt-8` → marquee row with two groups of 21 work cards. Card `i` (0–20): `group relative flex h-[250px] w-[330px] shrink-0 items-center justify-center rounded-[32px] lg:h-[360px] lg:w-[481px] lg:rounded-[40px]`, background from `["#ab6349","#ffa970","#0088cc","#ffade4","#25a750","#fff570","#a3daf5"][i % 7]`, containing a laptop mock `laptopSrc(i)` (`w-[110px] lg:w-[150px]`) and a link "View case study" (`#work`) `absolute bottom-6 left-1/2 flex h-[57px] -translate-x-1/2 items-center rounded-[200px] border-2 border-black px-4 text-[24px] font-medium tracking-[-0.04em] opacity-0 transition duration-200 group-hover:opacity-100 hover:bg-[#0088cc]`.
  - Floating badge (desktop only) `float-badge pointer-events-none absolute left-1/2 top-[300px] z-10 hidden items-center lg:top-[118px] lg:flex`: a black pill link "Say hi" (`#contact`) `pointer-events-auto flex h-16 items-center rounded-[200px] bg-black px-6 text-[24px] font-medium tracking-[-0.04em] text-white lg:h-24 lg:px-8 lg:text-[48px]`, then `relative -ml-2 block size-16 lg:size-24` holding a zigzag ring (`absolute inset-0 size-full`) and the avatar photo `absolute inset-[12%] size-[76%] rounded-full object-cover`.
  - Text block `px-4 pb-4 lg:px-8 lg:pb-8`:
    - Paragraph `ml-[28%] mt-6 text-[14px] font-medium leading-[1.1] tracking-[-0.02em] text-black/[.64] lg:ml-[calc(50%-16px)] lg:mt-8 lg:w-[min(640px,50%)] lg:text-[24px] lg:leading-[24px]`: "Sharp design, smart strategy and work that actually ships. At Bloomtack we turn rough sketches into sites people remember. Let's make something bright together."
    - Phone only: `mt-8 flex justify-center lg:hidden` with a black "Say hi" pill `flex h-16 items-center rounded-[200px] bg-black px-7 text-[24px] font-medium tracking-[-0.04em] text-white`.
    - `<h1 class="hero-title mt-10 text-[64px] font-normal leading-[0.84] tracking-[-0.06em] lg:mt-[136px] lg:text-[120px] lg:leading-[96px]">` made of three spans with no spaces between them: "Sites" (`font-serif-d tracking-[-0.03em]`), "so bright, your rivals will need" (`word-gap mx-[0.22em] font-medium`), "shades." (`font-serif-d tracking-[-0.03em]`).

7. The Clients panel (`<section id="clients" class="client-section panel relative h-[344px] pt-4 lg:h-[432px] lg:pt-8">`):
- Animation: marquee `--dur: 40s` (left). No hover.
- Content: label `<p class="px-4 text-[24px] font-medium tracking-[-0.04em] lg:px-8 lg:text-[48px] lg:leading-[48px]">Clients</p>`; then `mt-[150px] lg:mt-[192px]` → marquee with two groups of 15 pills. Each pill is a bare `<p>` (text only, no child elements) `flex h-[110px] shrink-0 items-center rounded-[200px] px-10 text-[32px] font-medium leading-[0.8] tracking-[-0.04em] lg:h-40 lg:px-16 lg:text-[48px]` with these names and backgrounds: Tidewell #fff570, Northbeam #0088cc, Copperleaf #ffade4, Plumline #a3daf5, Ostara Labs #ffa970, Fennick #b4e4db, Quill & Co #ab6349, Marrowby #25a750, Lumen Dock #fff570, Bramblecart #0088cc, Seastack #ffade4, Ninefold #a3daf5, Pebblework #ffa970, Kitebird #b4e4db, Hollin #ab6349.

8. The Story panel (`<section class="story-section panel relative">`):
- Animation: photo marquee `--dur: 20s` (left). Statement and badge are static.
- Content:
  - Statement row `flex gap-6 px-4 pb-16 pt-4 lg:h-[496px] lg:justify-between lg:px-8 lg:pb-0 lg:pt-8`: "///" (`text-[24px] font-medium italic tracking-[-0.04em] lg:text-[48px] lg:leading-[48px]`) and a column `lg:w-[672px]` with the paragraph `text-[26px] font-medium leading-[1.12] tracking-[-0.04em] text-black/[.64] lg:text-[48px] lg:leading-[48px]`: "At Bloomtack, ideas get louder with every sketch, every late-night coffee and a little help from our studio dog. We're designers and builders who sweat the details, shipping bold work with care and craft, one pixel at a time." followed by `BookCall("mt-6")`.
  - Since badge `relative mx-auto my-6 flex h-[150px] w-[340px] items-center justify-center lg:my-0 lg:mb-[60px] lg:mt-[60px] lg:h-[260px] lg:w-[640px]`: this SVG behind (`absolute inset-0 size-full`): `<svg viewBox="0 0 640 260" fill="none" stroke="#000" stroke-width="1.6"><ellipse cx="320" cy="128" rx="300" ry="112"/><ellipse cx="322" cy="122" rx="292" ry="100" transform="rotate(-2 322 122)"/><path d="M70 70l-26-18M96 52l-14-22M560 70l26-18M544 52l14-22M70 196l-26 16M570 196l26 16"/><path id="ovalArc" d="M150 214 Q320 268 490 214" stroke="none"/><text font-family="Inter, Noto Sans SC, sans-serif" font-size="18" font-weight="500" fill="#000" stroke="none" text-anchor="middle"><textPath href="#ovalArc" startOffset="50%">Still sketching</textPath></text></svg>`; in front `<p class="relative text-[56px] leading-none lg:text-[120px]">` with "Since" (`font-serif-d tracking-[-0.03em]`), a space, and "2019" (`font-bold tracking-[-0.06em]`).
  - Photo strip `pb-8` → marquee with two groups of three circles `relative size-[300px] shrink-0 lg:size-[555px]`, each an `<img class="size-full rounded-full object-cover">` (photos 1, 4, 129) plus a flat shape: circle 1 and 3 get a yellow #fff570 note `absolute bottom-[18%] left-[-4%] h-[80px] w-[110px] -rotate-12 lg:h-[110px] lg:w-[150px]`; circle 2 gets a pink #ffade4 triangle `absolute bottom-[20%] right-[2%] h-[90px] w-[80px] lg:h-[124px] lg:w-[110px]` with `clip-path: polygon(0 0,100% 50%,0 100%)`.

9. The Services panel (`<section id="services" class="services-section panel relative pb-4 pt-4 lg:h-[848px] lg:pb-8 lg:pt-8">`):
- Animation: on row hover a round arrow slides in (`transition duration-300 ease-out`, from `opacity-0 -translate-x-8` to `opacity-100 translate-x-0`). No entrance.
- Content: label `<p class="mb-16 px-4 text-[24px] font-medium tracking-[-0.04em] lg:mb-[192px] lg:px-8 lg:text-[48px] lg:leading-[48px]">What We Make</p>`, then four rows directly in the section. Row: `group flex flex-col lg:flex-row lg:items-center` containing
  - a stripe `w-[85%] rounded-r-[48px] p-4 lg:w-[534px] lg:rounded-r-[72px] lg:p-8` (square left edge) with `<h2 class="text-[48px] font-medium leading-[0.92] tracking-[-0.05em] lg:text-[80px] lg:leading-[80px]">`
  - a circle `hidden size-36 items-center justify-center rounded-full opacity-0 -translate-x-8 transition duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100 lg:flex` in the same colour with lucide `ArrowUpRight size={56} strokeWidth={2.5}`
  - a phone-only description `px-4 pb-16 pt-6 text-[16px] font-medium leading-[1.2] tracking-[-0.02em] text-black/[.64] lg:hidden`.
  Rows: "Web Design" #ffade4 — "Websites that look sharp, load fast and turn visitors into regulars."; "Branding" #ab6349 — "Logos, colours and a voice that make your brand easy to spot."; "Low-Code" #fff570 — "Fast custom builds on Webflow and Framer, no heavy code needed."; "Development" #e95935 — "Responsive front-end code, tested and built to grow with you."

10. The Work panel (`<section id="work" class="work-section panel relative pb-4 pt-4 lg:h-[632px] lg:pb-8 lg:pt-8">`):
- Animation: card marquee `--dur: 70s`, reversed (`marquee marquee-rev`); same card hover pill as the hero.
- Content: header `flex flex-col gap-2 px-4 lg:flex-row lg:px-8` with "Work" (`text-[24px] font-medium tracking-[-0.04em] lg:w-1/2 lg:text-[48px] lg:leading-[48px]`) and "Client work stays private until you say it can go public." (`text-[14px] font-medium leading-[1.1] tracking-[-0.02em] text-black/[.64] lg:w-1/2 lg:text-[24px] lg:leading-[24px]`); then `relative mt-[160px] lg:mt-[192px]` → marquee with two groups of 21 work cards built exactly like the hero cards, but backgrounds `["#0088cc","#ffade4","#25a750","#fff570","#ab6349","#ffa970","#a3daf5"][i % 7]` and laptop mock `laptopSrc(i + 3)`.

11. The Reviews panel (`<section id="reviews" class="reviews-section panel relative pb-12 pt-4 lg:pb-0 lg:pt-8">`):
- Animation: none (cards are static and tilted; no hover).
- Content: label "Kind Words" (`px-4 text-[24px] font-medium tracking-[-0.04em] lg:px-8 lg:text-[48px] lg:leading-[48px]`); then a strip `review-strip relative mt-[120px] lg:mt-[132px] lg:overflow-x-auto lg:overflow-y-hidden` (`role="region" aria-label="Kind Words" tabIndex={0}`, so it scrolls sideways by touch, wheel, scrollbar or arrow keys) with one row `lg:relative lg:h-[648px] lg:w-[2642px]` holding five `<figure>` cards. Card classes: `scallop relative mx-auto flex h-[400px] w-[340px] flex-col p-8 pb-12 {mobileTilt} lg:absolute lg:mx-0 lg:mt-0 lg:h-[480px] lg:w-[480px] lg:pb-8 {desktopPos}` with `style={{ "--c": colour }}`; cards 2–5 also get `-mt-6` (stacked with a small overlap on phones; from `lg` the row is 2642px wide, so the third card is cut by the window and invites scrolling). Inside: `<blockquote class="text-[18px] font-medium leading-[1.1] tracking-[-0.02em] lg:text-[24px] lg:leading-[24px]">` with the quote wrapped in “ ”, the avatar `mx-auto mt-10 size-[72px] rounded-full object-cover lg:mt-16 lg:size-[88px]`, and `<figcaption class="mt-auto">` with the name `<h3 class="text-[24px] font-medium leading-none tracking-[-0.04em] lg:text-[32px]">` and the role `mt-2 block text-[16px] font-medium`.
  1. #fff570, avatar 64, `rotate-[-6deg]`, `lg:left-[72px] lg:top-[80px] lg:-rotate-12` — “From kickoff to launch the team was quick, honest and sharp. The new site beat every target we set.” — Maya Hollis, Founder
  2. #ab6349, avatar 1005, `rotate-[5deg]`, `lg:left-[612px] lg:top-[80px]` — “Their design looks great and it works hard too. Sign-ups doubled in the first month.” — Jonas Reyes, CEO
  3. #ffade4, avatar 996, `rotate-[-4deg]`, `lg:left-[1122px] lg:top-[80px] lg:-rotate-12` — “They got our brand faster than we did. Every screen feels like us, only louder.” — Priya Anand, Product Lead
  4. #25a750, avatar 1027, `rotate-[6deg]`, `lg:left-[1592px] lg:top-[120px] lg:rotate-[8deg]` — “Clear process, zero drama and a launch that landed on time. We are already planning round two.” — Leo Martens, COO
  5. #a3daf5, avatar 64, `rotate-[-5deg]`, `lg:left-[2102px] lg:top-[80px] lg:-rotate-6` — “Bold ideas, tidy files and fast replies. Working with them felt like adding a team.” — Ines Calder, Marketing Lead

12. The CTA panel (`<section class="cta-section panel relative">`):
- Animation: none besides the Book-a-call hover.
- Layout: one inner row `flex w-full flex-col items-center gap-4 p-4 lg:flex-row lg:justify-between lg:gap-0 lg:p-8`.
- Content:
  - Left badge `relative size-[340px] shrink-0 lg:size-[288px]`: zigzag ring (`absolute inset-0 size-full`) + `absolute inset-[12%] flex items-center justify-center rounded-full bg-[#a3daf5]` holding lucide `ArrowDownRight size={120} strokeWidth={2.5}` in black.
  - Centre pill `flex min-h-[340px] w-full flex-col items-center justify-center rounded-[100px] bg-[#ffa970] px-6 py-7 text-center lg:min-h-[418px] lg:w-[800px] lg:py-8 lg:rounded-[400px]`: heading `<p role="heading" aria-level={2} class="cta-title text-[56px] font-medium leading-[0.84] tracking-[-0.05em] lg:text-[80px] lg:leading-[64px]">` with three lines "Let's" (`font-serif-d tracking-[-0.02em]`), "make your", "mark." separated by `<br>`; sub-line `mt-8 w-[260px] text-[14px] font-medium leading-[1.05] tracking-[-0.04em] text-black/[.64] lg:mt-10 lg:w-[340px] lg:text-[16px] lg:leading-[16px]`: "Catch the eye. Grow the business. Bloomtack makes it happen."; then `BookCall("mt-6 lg:mt-8")`.
  - Right badge: same frame as the left badge, inner circle `absolute inset-[12%] overflow-hidden rounded-full bg-[#a3daf5]` with the CTA portrait `size-full object-cover`.

13. The Links & Contact panel (`<section id="contact" class="links-section panel relative">`):
- Animation: social marquee `--dur: 40s` (desktop only); links `transition-colors duration-200 hover:text-black`.
- Content:
  - Link grid `grid gap-10 px-4 pt-4 lg:h-[360px] lg:grid-cols-2 lg:gap-0 lg:px-8 lg:pt-8`, two columns. Each: heading `<p class="text-[24px] font-medium tracking-[-0.04em] lg:text-[48px] lg:leading-[48px]">` and `<ul class="mt-4 flex flex-col text-[24px] font-medium leading-[1.17] tracking-[-0.04em] lg:mt-8 lg:text-[48px] lg:leading-[56px]">` whose links are `text-black/[.48] transition-colors duration-200 hover:text-black`. "Quick Links": Home (#top), Work (#work), Reviews (#reviews), Services (#services), Clients (#clients). "Studio": "Capabilities Deck" (link is `inline-flex items-center gap-3`, followed by `flex size-8 items-center justify-center rounded-lg bg-[#d747a7] text-[#fff570] lg:size-11 lg:rounded-xl` with lucide `ArrowDown size={20} strokeWidth={2.5}`), Careers, Privacy Policy, Terms of Use.
  - Desktop socials `mt-16 hidden lg:mt-[160px] lg:block` → marquee with two groups of six circle links (text directly inside the link, no child element) `flex size-[464px] shrink-0 items-center justify-center rounded-full text-[48px] font-medium tracking-[-0.04em]`: X #ab6349, Dribbble #0088cc, Pinterest #ffade4, Instagram #fff570, LinkedIn #a3daf5, Behance #25a750.
  - Phone socials `mt-16 grid grid-cols-2 px-4 md:grid-cols-3 lg:hidden`: the same six as `flex aspect-square items-center justify-center rounded-full text-[24px] font-medium tracking-[-0.04em]`.
  - Contact block `relative flex flex-col px-4 pt-16 lg:h-[645px] lg:px-8 lg:pt-[161px]`: `<h2 class="text-[64px] font-medium leading-none tracking-[-0.06em] lg:text-[120px] lg:leading-[120px]">Email</h2>`; a copy button `mt-3 flex items-center gap-4 text-left text-[24px] font-medium tracking-[-0.04em] lg:mt-4 lg:text-[48px] lg:leading-[48px]` with lucide `ArrowRight size={40}` and "hello@bloomtack.example"; `<h2>` "Phone" with the same classes plus `mt-10 lg:mt-[80px]`; a copy button for "+1 (415) 555-0142". Clicking a copy button writes its text to the clipboard (wrap in try/catch) and shows the toast for 1.6s. Then the illustration `<img alt="" class="mx-auto mt-10 w-full max-w-[600px] lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[min(600px,calc(100vw-680px))]">` whose src is `"data:image/svg+xml," + encodeURIComponent(svg)` of this exact SVG:
    ```
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 640' fill='none' stroke='#000' stroke-width='9' stroke-linecap='round' stroke-linejoin='round'><path d='M190 640C200 540 250 470 330 440C380 425 440 420 500 430C560 445 600 500 600 560V640Z' fill='#000'/><path d='M330 445C280 420 230 360 200 300L150 320C175 400 230 480 300 520Z' fill='#000'/><path d='M150 322C128 300 112 262 116 236C118 222 132 220 140 232L150 252L142 196C140 182 156 176 162 190L176 240L174 180C174 166 192 164 194 180L198 238L206 192C208 178 226 180 224 196L218 262C226 248 242 248 240 266C236 292 222 312 200 302' fill='#fff'/><path d='M410 300L404 432M466 300L470 428' /><path d='M430 110C496 104 530 150 528 220C526 286 488 326 440 326C392 326 360 284 362 218C364 156 384 114 430 110Z' fill='#fff'/><path d='M372 160C380 104 430 78 486 92C522 102 538 130 534 158C480 140 420 142 372 160Z' fill='#fff'/><path d='M380 150C340 140 300 140 286 150C300 166 340 168 384 162' fill='#fff'/><path d='M526 214C546 206 560 222 552 240C546 252 534 256 524 252' fill='#fff'/><path d='M418 214V222M470 210V218M410 196C416 190 426 190 430 194M462 192C468 186 478 186 482 192' /><path d='M444 222C440 244 436 256 448 258' /><path d='M424 280C440 292 462 292 478 278' /><path d='M420 520C440 500 476 500 492 512V600C476 614 438 614 420 600Z' fill='#fff'/><path d='M492 530C518 528 522 574 492 580' /><path d='M446 486C436 470 458 460 448 444M470 486C460 470 482 460 472 444' stroke-width='6'/><path d='M500 600C530 590 560 560 580 540' stroke='#fff' stroke-width='6'/></svg>
    ```
  - Toast `<p role="status" class="toast fixed bottom-6 left-1/2 z-50 rounded-xl bg-white px-4 py-2 text-[14px] font-medium shadow-[0_4px_15px_rgba(0,0,0,0.64)]">Copied to clipboard</p>` (add `show` while visible). This is the only shadow on the page.

14. The Footer (`<footer class="flex flex-col gap-[3px]">`):
- Ticker panel `panel flex h-[64px] items-center overflow-hidden lg:h-[88px]` → marquee row (`text-[18px] font-medium tracking-[-0.05em] lg:text-[24px]`, `--dur: 30s`) whose group repeats this item 4 times: `flex shrink-0 items-center gap-10 pr-10` with "© 2026 Bloomtack Studio. All rights reserved." and a logo mark `size-7`.
- Wordmark panel `panel flex items-center gap-4 px-4 py-6 lg:h-[269px] lg:gap-8 lg:px-8 lg:py-8`: logo mark `h-[64px] w-[64px] shrink-0 lg:h-[200px] lg:w-[200px]` and `<span aria-label="Bloomtack" class="wordmark text-[10.5vw] font-black uppercase leading-[0.8] tracking-[-0.07em] lg:text-[min(12.6vw,calc((100vw-296px)/6))]">Bloomtack</span>`.

15. Language (EN / 中文):
- In the header, `role="group" aria-label="Language"` wrapper `flex items-center gap-1 rounded-[200px] bg-[#f0f0f0] p-1` with two buttons `lang-btn h-10 whitespace-nowrap rounded-[200px] bg-white px-2 text-[16px] font-medium lg:px-3` labelled "EN" and "中文"; the active one has `aria-pressed="true"` (black fill, white text from the `.lang-btn` rule). Visible at every width.
- Default language is English. Read/write the choice in `localStorage.lang` (wrap both in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Keep `const ZH: Record<string, string>` (below), a `LangContext` holding `{ lang, setLang }`, and `useT()` returning `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `aria-label`, the "Still sketching" SVG text and `document.title` go through `t()`. Brand names, people's names, client names, platform names, the email address and the phone number stay in English.
- Chinese dictionary (must be exactly this):
```json
{
  "Bloomtack — Bright Web & Brand Studio": "Bloomtack —— 明亮系网站与品牌工作室",
  "Bloomtack home": "Bloomtack 首页",
  "Language": "语言",
  "Menu": "菜单",
  "Book a call": "预约通话",
  "Work": "作品",
  "Services": "服务",
  "Reviews": "评价",
  "Clients": "客户",
  "Contact": "联系",
  "View case study": "查看案例",
  "Say hi": "打个招呼",
  "Sharp design, smart strategy and work that actually ships. At Bloomtack we turn rough sketches into sites people remember. Let's make something bright together.": "设计够锋利，策略够聪明，做出来的东西真能上线。在 Bloomtack，我们把潦草的草图变成让人记得住的网站。一起做点亮眼的东西吧。",
  "Sites": "网站",
  "so bright, your rivals will need": "亮到让对手都得",
  "shades.": "戴墨镜。",
  "At Bloomtack, ideas get louder with every sketch, every late-night coffee and a little help from our studio dog. We're designers and builders who sweat the details, shipping bold work with care and craft, one pixel at a time.": "在 Bloomtack，每一张草图、每一杯深夜咖啡，再加上工作室狗狗的一点帮忙，都让想法变得更响亮。我们是抠细节的设计师和开发者，用心打磨每一件大胆的作品，一个像素一个像素地来。",
  "Since": "始于",
  "Still sketching": "还在画草图",
  "What We Make": "我们做什么",
  "Web Design": "网站设计",
  "Branding": "品牌形象",
  "Low-Code": "低代码搭建",
  "Development": "前端开发",
  "Websites that look sharp, load fast and turn visitors into regulars.": "好看、加载快、能把访客变成常客的网站。",
  "Logos, colours and a voice that make your brand easy to spot.": "Logo、配色和说话的语气，让人一眼认出你的品牌。",
  "Fast custom builds on Webflow and Framer, no heavy code needed.": "用 Webflow 和 Framer 快速定制搭建，不用写一堆代码。",
  "Responsive front-end code, tested and built to grow with you.": "响应式前端代码，测试到位，跟着你的业务一起成长。",
  "Client work stays private until you say it can go public.": "客户的作品，没有你点头，我们不会公开。",
  "Kind Words": "客户怎么说",
  "“From kickoff to launch the team was quick, honest and sharp. The new site beat every target we set.”": "“从启动到上线，团队反应快、说话实在、做事利落。新网站超额完成了我们定的每个目标。”",
  "“Their design looks great and it works hard too. Sign-ups doubled in the first month.”": "“设计好看，也真能干活。上线第一个月注册量就翻了一倍。”",
  "“They got our brand faster than we did. Every screen feels like us, only louder.”": "“他们比我们自己更快读懂了我们的品牌。每个页面都像我们，只是更响亮。”",
  "“Clear process, zero drama and a launch that landed on time. We are already planning round two.”": "“流程清楚，没有折腾，准时上线。我们已经在筹备第二期了。”",
  "“Bold ideas, tidy files and fast replies. Working with them felt like adding a team.”": "“想法大胆，文件整齐，回复飞快。跟他们合作就像多了一个团队。”",
  "Founder": "创始人",
  "CEO": "首席执行官",
  "Product Lead": "产品负责人",
  "COO": "首席运营官",
  "Marketing Lead": "市场负责人",
  "Let's": "一起",
  "make your": "做出你的",
  "mark.": "代表作。",
  "Catch the eye. Grow the business. Bloomtack makes it happen.": "抓住眼球，做大生意。Bloomtack 帮你做到。",
  "Quick Links": "快速链接",
  "Home": "首页",
  "Studio": "工作室",
  "Capabilities Deck": "能力介绍",
  "Careers": "加入我们",
  "Privacy Policy": "隐私政策",
  "Terms of Use": "使用条款",
  "Email": "邮箱",
  "Phone": "电话",
  "Copied to clipboard": "已复制到剪贴板",
  "© 2026 Bloomtack Studio. All rights reserved.": "© 2026 Bloomtack 工作室，保留所有权利。"
}
```

16. Responsive Notes:
- Below `lg` (1024px), tablets included: the header shows logo, the round icon toggle and the language switch (Book-a-call is hidden); cards shrink to 330×250; the hero paragraph is indented 28% at 14px, a black "Say hi" pill sits centred under it and the h1 drops to 64px over four lines; the statement is 26px; the Since badge is 340×150; photo circles are 300px; service stripes are 85% wide with their descriptions shown; review cards stack vertically with alternating tilts; the CTA stacks badge / orange block (`rounded-[100px]`) / badge; link columns stack; socials become a 2-column grid of circles (3 columns from `md`); Email / Phone are 64px and the illustration sits under them, at most 600px wide.
- Respect `prefers-reduced-motion` (marquees and the badge stop; transitions off).

17. Design Constraints (do not deviate):
- Use only these colours: #000000, #ffffff, #f0f0f0, #fff570, #a3daf5, #0088cc, #ffade4, #25a750, #ab6349, #ffa970, #b4e4db, #e95935, #d747a7, plus black text at 64% and 48% opacity. No gradients anywhere.
- Every section is a white panel with 32px corners separated by 3px black seams; never add borders or shadows to panels. The single shadow on the page is the copy toast.
- Pills and buttons use `rounded-[200px]`; the service stripes keep a square left edge and a rounded right edge.
- Only Inter (400/500/700/900) and Instrument Serif; the serif is used only for single accent words ("Sites", "shades.", "Since", "Let's").
- Text is black or black at 64% / 48%; never colour text with the accent palette.
- No scroll-triggered reveal animations, no parallax, no custom cursor; motion is limited to the marquees, the floating badge and the hover transitions listed above.
- Do not add sections, badges, icons or copy that are not listed above.
