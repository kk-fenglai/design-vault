Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, `lucide-react` for icons and `lenis` for smooth scrolling. I want to build an interior design studio site: a blush full-width fat wordmark, giant pink script marquees behind oxblood and blush section titles, a six-room grid and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Rammetto+One&family=Pinyon+Script&family=Libre+Caslon+Text:wght@400&family=Inter:wght@400&family=Noto+Serif+SC:wght@400&family=Noto+Sans+SC:wght@400&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Libre Caslon Text", "Noto Serif SC", serif;
  --font-display: "Rammetto One", "Noto Serif SC", serif;
  --font-script: "Pinyon Script", cursive;
  --color-blush: #edccbe;
  --color-wine: #331917;
  --color-pink: #fc72c4;
  --color-ink: #0e0e0e;
}
html { background: #0e0e0e; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { background: #0e0e0e; color: #331917; font-family: var(--font-sans); }
::selection { background: #fc72c4; color: #331917; }
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
```
Fonts by role: Rammetto One only for the two big words of the wordmark; Pinyon Script only for the small "of" in the wordmark and the three giant pink marquee lines; Libre Caslon Text 400 (`font-serif`) for every headline, the hero corner lines and the statement footnote, always uppercase; Inter 400 (`font-sans`) for everything else. Weight 400 everywhere.

2. Custom CSS Effects (paste exactly, after the block above):

2a. Nav chip (every nav link, the CTA, the language buttons and the privacy link share it):
```css
.chip { display: flex; height: 32px; align-items: center; background: #edccbe; padding: 0 12px; font-size: 15.7px; line-height: 1; color: #331917; border-radius: 0; transition: border-radius 0.4s cubic-bezier(0.65, 0.05, 0.36, 1), background-color 0.4s cubic-bezier(0.65, 0.05, 0.36, 1), color 0.4s cubic-bezier(0.65, 0.05, 0.36, 1); }
.chip:hover { border-radius: 25px; background-color: #fc72c4; color: #331917; }
.chip[aria-pressed="true"] { text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 4px; }
```

2b. Marquee (three giant script lines; each line is a flex row holding two identical tracks; each track slides one full width to the left forever):
```css
.marquee { display: flex; width: max-content; }
.marquee-track { flex-shrink: 0; animation: marquee var(--dur) linear infinite; }
.marquee-word { display: block; white-space: nowrap; padding-right: 0.3em; font-family: var(--font-script); font-size: 31.6vw; line-height: 1; color: #fc72c4; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
```

2c. Scroll reveal (`.in` is added once when the element enters the viewport):
```css
.reveal { opacity: 0.001; transform: translateY(16px); transition: opacity 0.9s cubic-bezier(0.65, 0.05, 0.36, 1), transform 0.9s cubic-bezier(0.65, 0.05, 0.36, 1); }
.reveal.in { opacity: 1; transform: none; }
.reveal-fade { opacity: 0.001; transition: opacity 1.2s cubic-bezier(0.65, 0.05, 0.36, 1); }
.reveal-fade.in { opacity: 1; }
```

2d. Intro curtain and hero photo:
```css
.intro { animation: intro-out 1.2s cubic-bezier(0.7, 0, 0.25, 1) 0.4s forwards; pointer-events: none; }
@keyframes intro-out { to { transform: translateY(-100%); } }
.hero-img { animation: hero-in 1.6s cubic-bezier(0.65, 0.05, 0.36, 1) 0.4s both; will-change: transform; }
@keyframes hero-in { from { transform: scale(1.07); } to { transform: scale(1); } }
```

2e. Wordmark:
```css
.wordmark { display: flex; align-items: center; justify-content: space-between; height: 15.76vw; color: #331917; }
.wordmark .big { font-family: var(--font-display); font-size: 9.72vw; line-height: 1; letter-spacing: 0; }
.wordmark .of { font-family: var(--font-script); font-size: 13.2vw; line-height: 1; transform: translateY(-0.04em); }
```

2f. Chinese and reduced motion:
```css
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .font-serif { line-height: 1.3; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; transition: none !important; }
  .reveal, .reveal-fade { opacity: 1; transform: none; }
}
```

3. Main App Structure (`App.tsx`):
- Render in this order: the intro curtain (section 5a), the fixed header (5b), the mobile menu panel (5c), then `<main>` holding Wordmark (6), Hero photo (7), Statement (8), Collaboration (9), a `<div class="flow-root bg-blush">` wrapper holding Projects heading (10), Project grid (11) and the View all row (12), a `<div class="bg-wine text-blush">` wrapper holding Journal heading (13) and Journal feature (14), then the Visit card (15); after `</main>` the `<footer>` (16).
- Smooth scroll: `import Lenis from "lenis"`; in a `useEffect` create `new Lenis()` with default options, drive it with `requestAnimationFrame((t) => { lenis.raf(t); … })`, destroy on unmount; skip it when `useReducedMotion()` is true.
- Reveal: one `IntersectionObserver` with `rootMargin: "0px 0px -10% 0px"`; every `.reveal` / `.reveal-fade` element gets `in` the first time it intersects, then it is unobserved. Delays are inline `style={{ transitionDelay: "0.1s" }}` where given.
- Hero parallax: a passive `scroll` listener sets the hero image's CSS `translate` to `0 ${Math.min(scrollY, innerHeight) * 0.25}px` (the `translate` property, so it does not fight the `hero-in` scale animation).
- No mouse parallax, no custom cursor, no pinned sections.

4. Images (all from Lorem Picsum, must be exactly these URLs; every `<img>` is `object-cover`, square corners):
- Hero: `https://picsum.photos/id/305/1920/1400` — alt "A glass vase of white blossoms on a balcony table"
- Collaboration background: `https://picsum.photos/id/1068/1920/990` — alt "A sprig in a glass on a pale blue table"
- Collaboration thumbnail: `https://picsum.photos/id/691/224/280` — alt "A green mug beside a rumpled linen bed"
- Project 1: `https://picsum.photos/id/775/960/1200` — alt "Sunlight pouring through the door of a stone barn"
- Project 2: `https://picsum.photos/id/208/960/1200` — alt "A gridded window opening onto spring trees"
- Project 3: `https://picsum.photos/id/954/960/1200` — alt "A stairwell seen through a narrow window"
- Project 4: `https://picsum.photos/id/949/960/1200` — alt "White spiral balconies under a glass dome"
- Project 5: `https://picsum.photos/id/311/960/1200` — alt "A sheer curtain and a slatted chair by a window"
- Project 6: `https://picsum.photos/id/153/960/1200` — alt "Rows of wooden benches in a sunlit hall"
- Journal: `https://picsum.photos/id/546/1920/1200` — alt "Low sun crossing a vaulted stone corridor"
- Visit background: `https://picsum.photos/id/1060/1920/990` — alt "A pour-over coffee bar with glass carafes"
- Visit thumbnail: `https://picsum.photos/id/616/224/280` — alt "An iron-and-glass hall roof above a carved kiosk"
Images below the first screen get `loading="lazy"`. No video.

5. Fixed layers:

5a. Intro curtain: `<div aria-hidden="true" class="intro fixed inset-0 z-[60] flex items-center justify-center bg-wine motion-reduce:hidden">` holding the monogram SVG below at `width="80" height="40"` with `fill="#edccbe"`. It slides up and out once (CSS 2d) and stays off-screen.

Monogram SVG (an arched doorway and a round window; used in the intro, the desktop logo pill, the mobile bar and the menu panel):
```html
<svg viewBox="0 0 40 20" width="40" height="20" fill="currentColor" aria-hidden="true">
  <path d="M0 20V8a8 8 0 0 1 16 0v12z"/>
  <path fill-rule="evenodd" d="M30 0a10 10 0 1 1 0 20a10 10 0 0 1 0-20zm0 6a4 4 0 1 0 0 8a4 4 0 0 0 0-8z"/>
</svg>
```

5b. Header (desktop only; transparent; the chips blend into the blush wordmark section at the top and float over everything below):
- `<header class="fixed inset-x-0 top-0 z-20 h-0 lg:top-2">` → `<div class="absolute inset-x-0 lg:inset-x-2">` → `<div class="hidden h-8 items-center justify-between lg:flex">`.
- Left group `<div class="flex h-8 items-center">`:
  - Logo: `<a href="#" aria-label="Rooms of Rouge" class="flex h-8 w-[54px] items-center justify-center rounded-full bg-blush text-wine">` with the monogram at 40×20.
  - `<nav class="flex h-full">` with five `<a href="#" class="chip">` links: Studio, Rooms, The Ledger, Dear Rouge, Press Notes (they touch; no gaps).
- Right group `<div class="flex h-8 items-center gap-2">`:
  - Language switch `<div role="group" aria-label="Language" class="flex">` with `<button type="button" data-lang="en" class="chip" aria-pressed>EN</button>` and `<button type="button" data-lang="zh" class="chip" aria-pressed>中文</button>` (the active one has `aria-pressed="true"`, CSS 2a).
  - CTA `<a href="#" class="chip gap-3 pr-1">Book a Visit <span class="flex size-6 items-center justify-center bg-wine/20"><ArrowRight size={14} /></span></a>`.
- Animation: enter none (the intro curtain covers it); hover per CSS 2a; scroll reveal none.

5c. Mobile menu panel (below `lg` only): `<div id="menu" class="fixed inset-0 z-50 hidden flex-col bg-blush px-2 pt-2 text-wine">`, shown as `flex` when open. Top row `flex items-start justify-between`: the monogram at 80×40 and `<button type="button" aria-label="Close menu" class="flex size-10 items-center justify-center"><X size={22} /></button>`. Then `<nav class="mt-12 flex flex-col gap-3">` with the five links (`font-serif text-[40px] uppercase leading-none tracking-[-0.02em]`) and below them `<a href="#" class="chip mt-10 w-fit gap-3 pr-1">Book a Visit` + the same arrow chip`</a>`. Escape and the close button close it; opening locks body scroll.

6. Wordmark section (first screen, blush):
- Container: `<section class="bg-blush px-2 pb-4 pt-2 text-wine lg:pb-4 lg:pt-[72px]">` (377px tall at 1440).
- Mobile bar (inside, first child): `<div class="relative mb-6 lg:hidden">` with the monogram at `width="80" height="40"` (`block`) and, pinned to its top-right corner, `<div class="absolute right-0 top-0 flex items-center gap-1">` holding the same language group as 5b and `<button type="button" aria-label="Open menu" class="flex size-10 items-center justify-center"><Menu size={22} /></button>`.
- Wordmark (a home link, not a heading): `<a href="#" aria-label="Rooms of Rouge home" class="wordmark">` with three spans: `<span class="big">ROOMS</span>`, `<span class="of">of</span>`, `<span class="big">ROUGE</span>` (CSS 2e; the two fat words fill the width, the thin script "of" sits between them and overhangs above and below).
- Desktop corner lines: `<div class="hidden items-start justify-between gap-20 lg:flex">` with two `<p class="font-serif text-[31px] uppercase leading-none tracking-[-0.02em]">`: left "Pigment, Fabric" / "& Lived-in Rooms" (two lines, `<br>`), right `text-right` "Composed" / "with Colour".
- Mobile line: `<p class="font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:hidden">Pigment, fabric &amp; lived-in rooms, composed with colour.</p>` (below the wordmark, `mt-6`).
- Animation: enter none beyond the intro curtain; scroll reveal none; hover none.

7. Hero photo:
- Container: `<section class="relative h-[80svh] overflow-hidden bg-ink lg:h-screen">`.
- Content: the hero image `<img class="hero-img absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover">` (URL in section 4).
- Animation: enter `hero-in` (scale 1.07 → 1, 1.6s, 0.4s delay); scroll parallax 0.25× (section 3); hover none.

8. Statement (oxblood, one full screen):
- Container: `<section class="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-wine px-6 py-[102px] text-center text-blush">`.
- Top block `<div class="relative z-10">`:
  - Eyebrow `<p class="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">Studio</p>`
  - Headline `<h2 class="reveal mx-auto mt-6 max-w-[1054px] font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:text-[45px]" style="transition-delay:0.1s">Rooms of Rouge is a small studio of colourists and makers who build homes that feel warm, worn-in and unmistakably yours</h2>`
- Marquee `<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2">` holding `<div class="marquee" style="--dur:112s">` with two `<div class="marquee-track"><span class="marquee-word">Rooms of Rouge</span></div>`.
- Footnote `<div class="reveal-fade relative z-10 max-w-[1054px] font-serif text-[16px] uppercase leading-[1.3] tracking-[-0.02em] lg:text-[21.5px]">We collect odd objects and keep a soft spot for the second glance</div>`.
- Animation: scroll reveal (eyebrow, headline +0.1s, footnote fade); marquee 112s; hover none.

9. Collaboration (blush card over a full-bleed photo):
- Container: `<section class="relative grid grid-cols-1 gap-4 overflow-hidden px-2 py-[64px] lg:grid-cols-12 lg:py-[102px]">` with the background image as `<img class="absolute inset-0 size-full object-cover">`.
- Card: `<div class="relative flex flex-col bg-blush p-4 text-wine lg:col-span-10 lg:col-start-2 lg:h-[378px]">`:
  - Top row `<div class="flex items-start justify-between gap-6">`: `<p class="reveal max-w-[1000px] text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">A capsule made with the Linden Loom workshop, bringing handwoven texture to garden rooms and terraces</p>` and the thumbnail `<img class="h-[140px] w-[112px] shrink-0 object-cover">`.
  - Headline `<h2 class="reveal mt-10 font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:mt-auto lg:text-[45px]" style="transition-delay:0.1s">Explore the Terrace Edit made with Linden Loom</h2>`
  - Link row `<a href="#" class="mt-[29px] flex items-center justify-between border-t border-wine pt-[10px] text-[16px] lg:text-[19.7px]">Linden Loom<span class="flex size-6 items-center justify-center bg-wine/20"><ArrowUpRight size={14} /></span></a>`
- Animation: scroll reveal (paragraph, headline +0.1s); hover none.

10. Projects heading (blush):
- Container: `<section class="relative overflow-hidden px-4 py-[165px] text-center text-wine lg:py-[264px]">`.
- `<div class="relative z-10">`: `<p class="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">Projects</p>` and `<h2 class="reveal mt-6 font-serif text-[40px] uppercase leading-none tracking-[-0.02em] lg:text-[61px]" style="transition-delay:0.1s">Rooms with Memory</h2>`.
- Marquee `<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-[52%]">` with `<div class="marquee" style="--dur:122s">` and two tracks of `<span class="marquee-word">Rooms with memory</span>`; the bottom of the script is cut off by the section edge.
- Animation: scroll reveal (eyebrow, title +0.1s); marquee 122s; hover none.

11. Project grid:
- Container: `<div class="grid grid-cols-1 gap-x-2 gap-y-[62px] px-2 lg:grid-cols-3 lg:gap-y-[96px]">`.
- Six cards, each `<a href="#" class="block">` → `<div class="aspect-[4/5] overflow-hidden bg-ink"><img class="size-full object-cover"></div>`, `<h3 class="mt-[18px] text-[16px] uppercase leading-[1.3] lg:text-[17.7px]">{name}</h3>`, `<p class="mt-2 text-[12px] leading-[1.3] text-wine/60 lg:text-[15.7px]">{coordinates}</p>`. Names and coordinates in order (images in section 4):
  1. The Lantern Barn — 43.7696° N, 11.2558° E
  2. Garden Window Loft — 52.3676° N, 4.9041° E
  3. The Glass Stair — 36.4618° N, 25.3753° E
  4. The Spiral Atrium — 34.0522° N, 118.2437° W
  5. Linen Curtain Cottage — 57.4778° N, 4.2247° W
  6. Long Table Hall — 48.8566° N, 2.3522° E
- Animation: none (no reveal, no hover change).

12. View all row: `<a href="#" class="mx-2 mb-[56px] mt-[132px] flex items-center justify-between border-t border-wine pb-1 pt-[10px] text-[16px] text-wine lg:text-[17.7px]">View All Rooms<span class="flex size-6 items-center justify-center bg-wine/20"><ArrowRight size={14} /></span></a>`. Animation none.

13. Journal heading (oxblood):
- Container: `<section class="relative overflow-hidden px-4 py-[168px] text-center lg:py-[264px]">`.
- `<div class="relative z-10">`: `<p class="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">A design column, unvarnished</p>` and `<h2 class="reveal mt-6 font-serif text-[40px] uppercase leading-none tracking-[-0.02em] lg:text-[61px]" style="transition-delay:0.1s">Dear Rouge</h2>`.
- Marquee `<div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-[38%]">` with `<div class="marquee" style="--dur:90s">` and two tracks of `<span class="marquee-word">Dear Rouge</span>`.
- Animation: scroll reveal (eyebrow, title +0.1s); marquee 90s; hover none.

14. Journal feature:
- Container: `<section class="px-2 pb-[102px]">`.
- Card `<a href="#" class="relative block h-[380px] overflow-hidden bg-ink lg:h-[901px]">`: the journal image `<img class="absolute inset-0 size-full object-cover">`, a tint `<div class="absolute inset-0 bg-wine/50"></div>`, then `<div class="relative flex h-full flex-col justify-between px-6 pb-6 pt-6">`:
  - Top: `<div class="border-t border-blush/30 pt-6">` → `<div class="flex gap-6 text-[14px] text-blush/70 lg:text-[17.7px]"><p>N°012</p><p>02 · NOV · 26</p></div>`
  - Bottom: `<div class="lg:pl-[72px]">` → `<h3 class="reveal font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:text-[45px]">How I learned to love a dark, quiet hallway</h3>` and `<p class="mt-3 text-[14px] text-blush/70 lg:text-[17.7px]">Read more</p>`
- Row below: `<a href="#" class="mx-2 mt-[72px] grid grid-cols-2 gap-6 border-t border-blush pt-[10px] text-[16px] lg:mt-[102px] lg:text-[19.7px]"><span>All Letters</span><span class="flex size-6 items-center justify-center justify-self-end bg-blush text-wine"><ArrowRight size={14} /></span></a>`
- Animation: scroll reveal on the h3; hover none.

15. Visit card (blush card over a full-bleed photo):
- Container: `<section class="relative grid grid-cols-2 gap-4 overflow-hidden px-2 py-[80px] lg:grid-cols-12 lg:py-[102px]">` with the visit background image as `<img class="absolute inset-0 size-full object-cover">`.
- Card: `<div class="relative col-span-2 flex flex-col bg-blush p-4 text-wine lg:col-span-10 lg:col-start-2 lg:h-[378px]">`:
  - Top row `<div class="flex items-start justify-between gap-6">`: `<p class="reveal text-[14px] uppercase leading-[1.3] lg:text-[17.7px]">Commissions open for spring 2027</p>` and the visit thumbnail `<img class="h-[140px] w-[112px] shrink-0 object-cover">`.
  - Headline `<h2 class="reveal mt-10 max-w-[640px] font-serif text-[24px] uppercase leading-none tracking-[-0.02em] lg:mt-auto lg:text-[45px]" style="transition-delay:0.1s">We would love to hear about your rooms</h2>`
  - Link row `<a href="#" class="mt-[29px] flex items-center justify-between border-t border-wine pt-[10px] text-[16px] lg:text-[19.7px]">Book a Visit<span class="flex size-6 items-center justify-center bg-wine/20"><ArrowRight size={14} /></span></a>`
- Animation: scroll reveal (paragraph, headline +0.1s); hover none.

16. Footer (oxblood):
- Container: `<footer class="bg-wine px-2 pb-3 pt-2 text-blush">`.
- Block 1 `<div>`:
  - Giant monogram: `<svg viewBox="0 0 1424 702" class="block h-auto w-full" fill="#edccbe" aria-hidden="true"><path d="M0 702V269a269 269 0 0 1 538 0v433z"/><path fill-rule="evenodd" d="M1074.5 1.5a349.5 349.5 0 1 1 0 699a349.5 349.5 0 0 1 0-699zm0 199.5a150 150 0 1 0 0 300a150 150 0 0 0 0-300z"/></svg>`
  - Links `<div class="mt-9 grid grid-cols-2 gap-x-4 text-[16px] leading-[1.6] lg:text-[19.7px]">` with two halves `<div class="grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-2 lg:gap-y-0">`:
    - Half 1: column "Studio", "Rooms", "The Ledger"; column "Dear Rouge", "Press Notes", "Book a Visit" (each a `<a href="#" class="block text-blush/60">`).
    - Half 2: column `<p class="flex items-center gap-2">` holding a 20px camera glyph and the word " Instagram" (`lucide-react` no longer ships brand icons, so inline this exact SVG: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`)`</p>` + `<a href="#" class="block text-blush/60">@roomsofrouge</a>`; column `<p>Careers</p>` + `<a href="#" class="block text-blush/60">studio@roomsofrouge.example</a>`.
    - Every one of these 12 text items is wrapped in `<span class="reveal-fade inline-block">` (the e-mail span also gets `max-w-full break-all` so it wraps inside its column on phones) with `transition-delay` 0s, 0.04s, 0.08s … 0.44s in reading order.
- Block 2 `<div class="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-blush/30 pt-6 text-[16px] leading-[1.6] lg:grid-cols-4 lg:text-[17.7px]">` with two addresses, `<div class="reveal-fade"><p>88 Alder Lane,<br>Hollis Bay, CA 90471</p><a href="#" class="text-blush/60">(310) 555-0142</a></div>` and `<div class="reveal-fade" style="transition-delay:0.1s"><p>14 Quarry Row,<br>Westmere, NY 12093</p><a href="#" class="text-blush/60">(518) 555-0187</a></div>` (both fade in).
- Bottom bar `<div class="mt-6 flex items-center justify-between text-[12px] uppercase lg:text-[15.5px]">`: `<span>© Rooms of Rouge 2026 · All rights reserved</span>` and `<a href="#" class="chip">Privacy Policy</a>`.
- Animation: footer link items fade in (12 items, 0.04s stagger), the two addresses fade in (0s / 0.1s); hover per CSS 2a on the privacy chip only.

17. Language (EN / 中文):
- The switch appears twice (desktop header 5b, mobile bar 6), both bound to the same state. Default `en`; the choice is stored in `localStorage.lang` (wrap reads and writes in try/catch); switching sets `<html lang>` to `en` or `zh-CN` and `document.title`.
- `LangContext` holds `{ lang, setLang }`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `alt`, `aria-label` and the document title go through `t()`.
- Kept in English: Rooms of Rouge, Linden Loom, Rouge inside "Dear Rouge", Instagram, the handle, the e-mail, phone numbers, coordinates, and the three giant pink script lines (they are `aria-hidden` decoration).
- Document title (English): "Rooms of Rouge — Interior Design Studio".
- Chinese dictionary (must be exactly this):
```json
{
  "Rooms of Rouge — Interior Design Studio": "Rooms of Rouge — 室内设计工作室",
  "Language": "语言",
  "Rooms of Rouge home": "Rooms of Rouge 首页",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Studio": "工作室",
  "Rooms": "空间",
  "The Ledger": "手记",
  "Dear Rouge": "亲爱的 Rouge",
  "Press Notes": "媒体报道",
  "Book a Visit": "预约到访",
  "Pigment, Fabric": "颜料、织物",
  "& Lived-in Rooms": "与有人味的房间",
  "Composed": "以色彩",
  "with Colour": "谱写空间",
  "Pigment, fabric & lived-in rooms, composed with colour.": "颜料、织物与有人味的房间，以色彩谱写。",
  "A sprig in a glass on a pale blue table": "淡蓝色桌上，玻璃杯里插着一枝绿叶",
  "Rooms of Rouge is a small studio of colourists and makers who build homes that feel warm, worn-in and unmistakably yours": "Rooms of Rouge 是一间由配色师与手艺人组成的小工作室，我们打造温暖、耐住、一眼就认得出是你的家",
  "We collect odd objects and keep a soft spot for the second glance": "我们收集古怪的小物件，也偏爱那些值得多看一眼的细节",
  "A glass vase of white blossoms on a balcony table": "阳台桌上插着白花的玻璃花瓶",
  "A green mug beside a rumpled linen bed": "揉皱的亚麻床边放着一只绿色马克杯",
  "A capsule made with the Linden Loom workshop, bringing handwoven texture to garden rooms and terraces": "与 Linden Loom 织坊合作的限量系列，把手织的肌理带进花园房与露台",
  "Explore the Terrace Edit made with Linden Loom": "探索与 Linden Loom 合作的露台系列",
  "Projects": "项目",
  "Rooms with Memory": "有记忆的房间",
  "The Lantern Barn": "灯笼谷仓",
  "Garden Window Loft": "花园窗阁楼",
  "The Glass Stair": "玻璃楼梯间",
  "The Spiral Atrium": "螺旋中庭",
  "Linen Curtain Cottage": "亚麻窗帘小屋",
  "Long Table Hall": "长桌大厅",
  "Sunlight pouring through the door of a stone barn": "阳光从石砌谷仓的门口倾泻进来",
  "A gridded window opening onto spring trees": "格子窗外是春天的树",
  "A stairwell seen through a narrow window": "从窄窗里望见的楼梯间",
  "White spiral balconies under a glass dome": "玻璃穹顶下的白色螺旋回廊",
  "A sheer curtain and a slatted chair by a window": "窗边的纱帘与一把板条椅",
  "Rows of wooden benches in a sunlit hall": "洒满阳光的大厅里一排排木长椅",
  "View All Rooms": "查看全部空间",
  "A design column, unvarnished": "一个不加修饰的设计专栏",
  "Low sun crossing a vaulted stone corridor": "低斜的阳光穿过拱顶石廊",
  "02 · NOV · 26": "2026 · 11 · 02",
  "How I learned to love a dark, quiet hallway": "我是如何爱上一条幽暗安静的走廊的",
  "Read more": "阅读全文",
  "All Letters": "全部来信",
  "A pour-over coffee bar with glass carafes": "摆着玻璃壶的手冲咖啡台",
  "An iron-and-glass hall roof above a carved kiosk": "铁架玻璃大厅顶棚下的雕花小亭",
  "Commissions open for spring 2027": "2027 年春季项目开放预约",
  "We would love to hear about your rooms": "很想听听你家房间的故事",
  "Careers": "加入我们",
  "88 Alder Lane,": "阿尔德巷 88 号，",
  "Hollis Bay, CA 90471": "加州霍利斯湾 90471",
  "14 Quarry Row,": "采石巷 14 号，",
  "Westmere, NY 12093": "纽约州韦斯特米尔 12093",
  "© Rooms of Rouge 2026 · All rights reserved": "© Rooms of Rouge 2026 · 版权所有",
  "Privacy Policy": "隐私政策"
}
```

18. Responsive Notes:
- Below `lg` (1024px): the header chips are hidden; the mobile bar (monogram 80×40, EN / 中文, Menu) sits at the top of the wordmark section; the corner lines become the single 24px line; the project grid is one column with 62px row gaps; the collaboration card is full width (one-column grid); the visit section is a two-column grid whose card spans both columns; headlines are 24px, section titles 40px, eyebrows 14px.
- The wordmark, the "of" and the marquee words scale with the viewport (`vw` sizes in CSS 2b and 2e), so they keep the same proportions at every width.
- `prefers-reduced-motion`: no intro curtain (`motion-reduce:hidden` on its element), no marquee movement, no Lenis, reveals visible immediately (CSS 2f).

19. Design Constraints (do not deviate):
- Use only these colors: `#edccbe`, `#331917`, `#fc72c4`, `#0e0e0e`, plus `#331917` at 50% (journal tint) and 20% (arrow chips) and `#edccbe` at 30% / 60% / 70% (rules and muted text). Pink `#fc72c4` appears only in the three script lines and the chip hover.
- No box-shadows, no gradients, no blur, no rounded corners except the round logo pill and the 25px chip hover.
- No `<h1>` and no hero headline or buttons in the first screen: the wordmark link and the photo are the whole first impression.
- Headlines are always Libre Caslon Text uppercase at weight 400 with -0.02em tracking; never bold, never italic.
- Pinyon Script is used only for the wordmark "of" and the three marquee lines; Rammetto One only for "ROOMS" and "ROUGE".
- No hover effects other than the chip hover; project cards do not zoom or change.
- Do not add sections, icons, captions or copy that are not listed above.
