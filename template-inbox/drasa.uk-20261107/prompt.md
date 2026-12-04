Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a design studio and collective site with a sticky magenta hero and a block-built wordmark, a cream content curtain, a colour-icon member grid, colour-block work cards, a dark quote carousel, a typing CTA, a fixed reveal footer, a floating bottom pill nav and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@500&family=Noto+Sans+SC:wght@400;500;600&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Geist", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-night: #0e0e0c;
  --color-canvas: #f8f7f3;
  --color-ink: #121212;
  --color-ink2: #1b1700;
  --color-muted: #5a5a58;
  --color-magenta: #ff48a4;
  --color-lavender: #ccd7ff;
  --color-lilac: #f0daff;
  --color-orange: #ff5a25;
  --color-olive: #9e8a0f;
  --color-lime: #cdff4e;
  --color-yellow: #dccb30;
  --color-peach: #e8d4c4;
  --color-stone: #efede6;
  --color-chip: rgba(17, 17, 17, 0.05);
  --color-line: rgba(18, 18, 18, 0.12);
}
:root { --margin: clamp(20px, 4vw, 56px); --gutter: clamp(16px, 1.4vw, 24px); --section-y: clamp(85px, 10.85vw, 180px); }
html { background: #0e0e0c; color: #121212; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; font-family: var(--font-sans); }
.display { font-size: clamp(48px, 7.5vw, 112px); font-weight: 500; line-height: 0.95; letter-spacing: -0.035em; max-width: 6.73em; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .display { line-height: 1.3; letter-spacing: 0; }
```

2. Custom CSS Effects:
Add this exact CSS. `.mark-in` is the hero wordmark entrance, `.caret` the typing cursor, `.card-cta` the small round arrow button that springs up from 72px below when its card is hovered, `.pop` the one scroll reveal (the CTA button), `.menu-in` the mobile menu shutter, `.skip` the skip link and `.lang-btn` the EN / 中文 buttons.
```css
@keyframes mark-in { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
.mark-in { animation: mark-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.mark-in-2 { animation-delay: 0.12s; }
@keyframes caret { 50% { opacity: 0; } }
.caret { display: inline-block; width: 0.06em; height: 0.85em; margin-left: 0.06em; vertical-align: -0.06em; background: currentColor; animation: caret 1s steps(1) infinite; }
.hero-photo { flex: 1 1 0%; min-height: 0; margin: clamp(16px, 2.2vw, 32px) 10px 10px; overflow: hidden; border-radius: 20px; background: #1b1700; }
.hero-photo img { width: 100%; height: 100%; object-fit: cover; animation: mark-in 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.24s both; }
.work-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
.group:hover .work-photo { transform: scale(1.04); }
.work-tint { position: absolute; inset: 0; mix-blend-mode: multiply; opacity: 0; transition: opacity 0.3s ease; }
.group:hover .work-tint { opacity: 0.55; }
.member-photo { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 9999px; object-fit: cover; }
.member-photo.duo { filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }
.member-photo.full { opacity: 0; transition: opacity 0.3s ease; }
.group:hover .member-photo.full { opacity: 1; }
.card-cta { opacity: 0; transform: translateY(72px); transition: transform 0.46s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1); }
.group:hover .card-cta { opacity: 1; transform: none; }
.pop { opacity: 0; transform: translateY(12px) scale(0.92); transition: opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.pop.in { opacity: 1; transform: none; }
@keyframes menu-in { from { transform: translateY(-100%); } to { transform: none; } }
.menu-in { animation: menu-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
.skip { position: absolute; left: 16px; top: -100px; z-index: 1000; transition: top 0.2s cubic-bezier(0.22, 1, 0.36, 1); }
.skip:focus { top: 16px; }
.lang-btn { border-radius: 9999px; padding: 6px 10px; font-size: 13px; font-weight: 500; line-height: 1; color: #1b1700; transition: background-color 0.22s ease, color 0.22s ease; }
.lang-btn[aria-pressed="true"] { background: #1b1700; color: #ffffff; }
.no-bar { scrollbar-width: none; }
.no-bar::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } .pop { opacity: 1; transform: none; } }
```

3. Main App Structure (`App.tsx`):
- Render, in this DOM order: the skip link, `<main>`, the fixed footer wrapper, the `<header>` pill nav, the back-to-top button and the mobile menu overlay. The header comes after the footer in the DOM on purpose (it is `fixed`, so its position in the DOM does not move it).
- Skip link: `<a href="#content" className="skip inline-flex h-[45px] items-center rounded-full bg-ink px-[18px] text-sm font-medium text-canvas">Skip to content</a>`.
- `<main id="top" className="relative z-10">` with an inline `marginBottom` equal to the measured height of the fixed footer (measure it with a `ResizeObserver` on the footer wrapper, so the footer is revealed under the page when you reach the end). No background images or videos anywhere; every colour block is a flat fill.
- Inside `<main>`: first the visually hidden heading `<h1 className="sr-only">Tondo — independent brand, type and motion studio</h1>`, then one `<div className="relative z-10">` holding the Hero (section 5) and then the content curtain `<div id="content" className="relative z-10 -mt-6 rounded-t-[24px] bg-canvas shadow-[0_-40px_80px_-30px_rgba(0,0,0,0.18)]">`, which holds sections 6–12 in this exact order: Philosophy, Founder, Collective, Labs, Work, Quotes, CTA. The CTA is the last child of the curtain; nothing follows it inside `<main>`.
- Every content section's inner wrapper uses `mx-auto max-w-[1440px] px-[var(--margin)]`.

4. The wordmark (used in the hero in black and in the footer in white):
This exact SVG, coloured with `currentColor` (a block-built "TONDO": a T with a quarter-disc under its arm, a disc with a square hole, an N with a diagonal band, a D with a half-round bowl, a square with a round hole and a stepped notch, and a small ring mark):
```html
<svg viewBox="0 0 1420 250" fill="currentColor" role="img" aria-label="Tondo" class="block h-auto w-full">
  <path d="M0 0h250v80H165v170H85V80H0z"/>
  <path d="M0 80h85a85 85 0 0 1-85 85z"/>
  <path fill-rule="evenodd" d="M405 0a125 125 0 1 1 0 250a125 125 0 1 1 0-250zM370 90v70h70V90z"/>
  <path d="M560 0h80v250h-80zM730 0h80v250h-80zM640 0l90 170v80L640 80z"/>
  <path fill-rule="evenodd" d="M840 0h125a125 125 0 0 1 0 250H840zM920 70v110h35a55 55 0 0 0 0-110z"/>
  <path fill-rule="evenodd" d="M1120 0h190v30h30v30h30v190h-250zM1245 65a60 60 0 1 1 0 120a60 60 0 1 1 0-120z"/>
  <path fill-rule="evenodd" d="M1398 4a18 18 0 1 1 0 36a18 18 0 1 1 0-36zM1398 10a12 12 0 1 0 0 24a12 12 0 1 0 0-24z"/>
  <path d="M1394 18h8v8h-8z"/>
</svg>
```

5. The Hero (`<section>`, sticky, behind the curtain):
- Container: `sticky top-0 z-0 h-[calc(min(100vw-50px,100vh)+24px)] bg-magenta text-black`.
- Animation: entrance only. The wordmark wrapper has `mark-in`; the tagline has `mark-in mark-in-2` (both from section 2). No scroll reveal, no hover.
- Layout: `flex h-full flex-col` → first child `px-[10px] pt-[10px]` holding the wordmark and the tagline; second child is the photo block `<div className="hero-photo">` (CSS in section 2: fills the remaining height, 10px side/bottom margin, 20px radius, the image fades up with `mark-in` 0.24s after the tagline) holding `<img src="https://images.unsplash.com/photo-1753164597532-43e1e15950bb?w=2000&h=1100&q=80&auto=format&fit=crop" alt="A designer pinning sketches to a studio wall" />` (must be exactly this URL).
- Content:
  - The wordmark (section 4), `block h-auto w-full`.
  - Tagline `<p className="mt-[0.18em] text-[clamp(20px,4.3vw,62px)] font-semibold uppercase leading-none tracking-[-0.02em]">Studio + Fieldwork</p>`.

6. Philosophy (`<section>`):
- Container: `py-[var(--section-y)]`.
- Animation: no entrance, no scroll reveal. Hover: the text link arrow moves `translate-x-0.5 -translate-y-0.5` (`transition-transform duration-300`).
- Layout: inner wrapper `mx-auto grid max-w-[1440px] grid-cols-12 gap-x-[var(--gutter)] gap-y-10 px-[var(--margin)]`.
- Content:
  - `<h2 className="display col-span-12 md:col-span-6">` with two lines: "A stubborn" (`block`) and "Practice." (`block text-muted`).
  - Right column `col-span-12 md:col-start-8 md:col-span-5`: paragraph "Tondo is a studio and a shared workbench. We help cultural brands find a shape of their own, using the same sketch-first methods our members trust every day." (`text-[17px] leading-[1.5] tracking-[-0.005em] md:text-lg`), then the text link "Read our working notes" (`mt-8 md:mt-[34px]`).
  - Text link (same everywhere it appears): `<a className="group inline-flex items-center gap-3 border-b-2 border-ink pb-1.5 pt-0.5 text-[clamp(20px,1.8vw,25.92px)] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">` + label + lucide `ArrowUpRight` (`size={20}`, `strokeWidth={2.25}`, `className="text-magenta transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"`).

7. Founder (`<section>`):
- Container: `pb-[var(--section-y)]`.
- Animation: none (only the text link arrow hover from section 6).
- Layout: inner wrapper `mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-x-[var(--gutter)] gap-y-10 px-[var(--margin)]`.
- Content:
  - Photo card `col-span-12 aspect-[0.8/1] overflow-hidden rounded-[24px] bg-stone md:col-span-5` with `<img src="https://images.unsplash.com/photo-1748015879337-ef95556c3749?w=1100&h=1375&q=80&auto=format&fit=crop" alt="Portrait of Margit Olander" className="size-full object-cover" />` (must be exactly this URL).
  - Text column `col-span-12 md:col-start-7 md:col-span-5`:
    - Chip `inline-flex items-center gap-2 rounded-[100px] bg-chip px-3 py-[9px] font-mono text-xs font-medium uppercase tracking-[0.1em] text-ink` with a `size-1.5 rounded-full bg-magenta` dot and the text "Our founder".
    - `<h2 className="display mt-6 md:mt-8">` "Margit" (`block`) / "Olander." (`block`).
    - Paragraph `mt-6 max-w-[552px] text-[17px] leading-[1.5] tracking-[-0.005em] md:mt-8 md:text-lg`: "A Budapest-born art director, type designer and teacher who uses drawing, systems thinking and twenty years of print work to help teams see their brand plainly and make bolder calls."
    - Text link "Read her story" (`mt-8`).

8. Collective (`<section>`):
- Container: `bg-lavender py-[var(--section-y)] text-ink2`.
- Animation: no entrance, no scroll reveal. Hover on each member card: background changes to the member colour (`hover:bg-[var(--card)]`, `transition-[background] duration-300`), the portrait cross-fades from the member-colour duotone to the full-colour photo (`.member-photo.full`, opacity 0.3s), and the `.card-cta` arrow button springs up.
- Layout: inner wrapper `mx-auto flex max-w-[1440px] flex-col gap-3 px-[var(--margin)] md:gap-4` with five direct children: the header row, then four card rows of 4, 4, 4 and 3 cards.
- Content:
  - Header row `mb-11 flex flex-wrap items-end justify-between gap-6 md:mb-[85px]`: `<h2 className="display">` "Made by" / "the truly" / "Curious." (three `block` spans, the last one `text-magenta`), and the text link "Meet the members".
  - Card row: `flex flex-wrap gap-3 md:flex-nowrap md:gap-4`. The last row (3 cards) ends with an empty spacer `<span aria-hidden="true" className="hidden md:block md:w-[calc((100%-48px)/4)]" />` so its cards keep the four-column width.
  - Member card: `<a href="#" style={{ "--card": bg }} className="group relative flex h-[171px] w-[calc(50%-6px)] flex-col justify-between overflow-hidden rounded-[20px] bg-canvas p-5 transition-[background] duration-300 hover:bg-[var(--card)] md:h-[274px] md:w-[calc((100%-48px)/4)] md:p-7">`:
    - Portrait box `relative size-14 overflow-hidden rounded-[100px] md:size-[100px]` with `style={{ backgroundColor: bg }}`, holding the same photo twice: `<img loading="lazy" decoding="async" alt={name} src={photo} className="member-photo duo" />` (grayscale, multiplied onto the member colour) and `<img loading="lazy" decoding="async" alt="" src={photo} className="member-photo full" />` (full colour, shown on hover). CSS in section 2.
    - Name `<span className="block text-[clamp(18px,1.6vw,23.04px)] font-medium leading-[1.15] tracking-[-0.02em]">`, role `<span className="mt-1.5 block font-mono text-xs font-medium uppercase tracking-[0.1em] text-[rgba(27,23,0,0.55)]">`.
    - Arrow button `card-cta absolute bottom-5 right-5 grid size-[45px] place-items-center rounded-[100px] bg-canvas text-magenta md:bottom-7 md:right-7` with lucide `ArrowUpRight` (`size={20}`, `strokeWidth={2.25}`).
  - The 15 members, in this exact order (`--card` = bg; photo URLs must be exactly these, Unsplash):

  | # | Name | Role | bg | photo |
  |---|---|---|---|---|
  | 1 | Maren | Brand Strategy | `#f0daff` | `https://images.unsplash.com/photo-1711574786585-18d57330f110?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 2 | Idris | Motion Design | `#ff48a4` | `https://images.unsplash.com/photo-1758523671918-cfe797ba54cb?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 3 | Oona | Type & Lettering | `#9e8a0f` | `https://images.unsplash.com/photo-1595085610978-b5e35eb24dcf?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 4 | Teo | Creative Code | `#ccd7ff` | `https://images.unsplash.com/photo-1674851993962-5ea73166e6dd?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 5 | Saskia | Illustration | `#cdff4e` | `https://images.unsplash.com/photo-1757348665310-0b68ed0ebc30?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 6 | Ravi | 3D & Spatial | `#ff5a25` | `https://images.unsplash.com/photo-1649433658557-54cf58577c68?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 7 | Lumi | Photography | `#ff48a4` | `https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 8 | Benedikt | Product Design | `#ff5a25` | `https://images.unsplash.com/photo-1758598497192-15ffa411c3de?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 9 | Kaia | Sound Design | `#ccd7ff` | `https://images.unsplash.com/photo-1779406338046-53c3e1061dda?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 10 | Nils | Editorial Design | `#9e8a0f` | `https://images.unsplash.com/photo-1651684215020-f7a5b6610f23?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 11 | Priya | Research & Naming | `#cdff4e` | `https://images.unsplash.com/photo-1768221677463-191fc4e15690?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 12 | Joaquin | Art Direction | `#f0daff` | `https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 13 | Hedda | Packaging | `#f0daff` | `https://images.unsplash.com/photo-1652394871044-dec10bff6158?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 14 | Femi | Engineering | `#cdff4e` | `https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |
  | 15 | Wren | Studio Operations | `#ff48a4` | `https://images.unsplash.com/photo-1694299352873-0c29d862e87a?w=240&h=240&fit=crop&crop=faces&q=80&auto=format` |

9. Labs (`<section>`):
- Container: `pb-[clamp(24px,6.5vw,110px)] pt-[var(--section-y)]`.
- Animation: none. No hover on the cards.
- Layout: inner wrapper `mx-auto flex max-w-[1440px] flex-col px-[var(--margin)]`; card grid `mt-14 grid grid-cols-1 gap-6 md:mt-[86px] md:grid-cols-2`.
- Content:
  - `<h2 className="display">` "Where we" (`block`) / "spend our hours." (`block text-muted`).
  - Two cards `<article className="rounded-[24px] border border-line bg-white p-7 md:p-[43.2px]">`, each: chip (same classes as the founder chip) → `<h3 className="mt-6 text-[clamp(24px,2.4vw,34.56px)] font-medium leading-[1.1] tracking-[-0.025em] md:mt-8">` → `<p className="mt-5 max-w-[467px] text-base leading-[1.55] text-muted">`:
    1. Chip "Identity", title "Identity & Type Lab", text "Brand systems · Custom lettering · Naming workshops · Guidelines"
    2. Chip "Motion", title "Motion & Screen Lab", text "Title sequences · Product films · Interface motion · Sound logos · Editing"

10. Work (`<section>`):
- Container: `pb-[var(--section-y)] pt-[clamp(24px,6.9vw,115px)]`.
- Animation: no entrance, no scroll reveal. Hover on each work card: the photo scales to 1.04 (`.work-photo`, 0.6s) and the card colour fades in over it as a multiply tint at 55% (`.work-tint`, 0.3s) and a 56px `.card-cta` arrow springs up in the image's bottom-right corner.
- Layout: inner wrapper `mx-auto flex max-w-[1440px] flex-col px-[var(--margin)]`; header `<header className="flex flex-wrap items-end justify-between gap-6">`; grid `mt-12 grid grid-cols-1 gap-y-14 md:mt-[72px] md:grid-cols-2 md:gap-x-[11.9%] md:gap-y-24`. All five cards are direct children of that grid.
- Content:
  - Header: `<h2 className="display">` "Recent" (`block`) / "Work." (`block text-muted`), and the text link "Full archive".
  - Work card `<a href="#" className="group block">` with placement classes: card 1 `md:col-span-2 md:w-[68.15%]`; card 2 `md:row-span-2`; cards 3 and 4 none; card 5 `md:col-span-2 md:ml-[20.7%] md:w-[68.15%]`.
    - Image box `relative overflow-hidden rounded-[20px] {aspect} bg-[{bg}]` holding `<img loading="lazy" decoding="async" alt="{alt}" src="{photo}" className="work-photo" style={{ objectPosition: "{pos}" }} />` and `<span className="work-tint" style={{ backgroundColor: "{bg}" }} />`, then the arrow `card-cta absolute bottom-6 right-6 grid size-14 place-items-center rounded-[100px] bg-canvas text-magenta` with lucide `ArrowUpRight` (`size={24}`, `strokeWidth={2.25}`).
    - Label `mt-[22px] block font-mono text-xs font-medium uppercase tracking-[0.1em] text-muted`, title `<h3 className="mt-1.5 text-[clamp(28px,3.333vw,48px)] font-medium leading-[1.05] tracking-[-0.02em]">`.
  - The five cards, in this exact order (photo URLs must be exactly these):

  | # | Label | Title | bg (tint) | aspect | photo | object-position | alt |
  |---|---|---|---|---|---|---|---|
  | 1 | Culture | Saltmarsh Gallery | `#ff5a25` | `aspect-[1.79/1]` | `https://images.unsplash.com/photo-1782879306468-8f41f4675205?w=1600&h=894&q=80&auto=format&fit=crop` | center | Gallery wall of framed black-and-white photographs |
  | 2 | Transport | Northbound Ferries | `#cdff4e` | `aspect-[0.8/1]` | `https://images.unsplash.com/photo-1750882901109-98d2db0404f6?w=900&h=1125&q=80&auto=format&fit=crop` | 65% center | Ferry crossing a grey bay |
  | 3 | Audio | Lowtide FM | `#ff48a4` | `aspect-[1.2/1]` | `https://images.unsplash.com/photo-1627667050025-be23c83837e9?w=1100&h=917&q=80&auto=format&fit=crop` | center | Studio microphone in a radio booth |
  | 4 | Publishing | Paperweight Press | `#ccd7ff` | `aspect-[1.2/1]` | `https://images.unsplash.com/photo-1670836037273-1da88ca47acd?w=1100&h=917&q=80&auto=format&fit=crop` | center | Stack of hardback books |
  | 5 | Education | Atlas Night School | `#9e8a0f` | `aspect-[1.79/1]` | `https://images.unsplash.com/photo-1757085242652-f8cd4d3de889?w=1600&h=894&q=80&auto=format&fit=crop` | center | Adults painting together at a workshop table |

11. Quotes (`<section>`):
- Container: `overflow-hidden bg-night py-[var(--section-y)] text-white`.
- Animation: no entrance, no scroll reveal. The carousel scrolls the track with `scrollBy({ left: ±(card width + 30), behavior: "smooth" })` (no transforms). Buttons: `transition-[background,color] duration-300`.
- Layout: header `mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-[var(--margin)]`; track `no-bar mt-14 flex snap-x gap-[30px] overflow-x-auto px-[var(--margin)] md:mt-[86px]`.
- Content:
  - `<h2 className="display">` "What" (`block`) / "clients say." (`block text-white/45`).
  - Buttons `flex shrink-0 gap-3`: `<button aria-label="Previous quote">` and `<button aria-label="Next quote">`, each `grid size-12 place-items-center rounded-full`; enabled = `bg-canvas text-ink`, disabled = `bg-white/10 text-white/30` (Previous is disabled at scroll 0, Next is disabled at the end). Icons lucide `ChevronLeft` / `ChevronRight` (`size={20}`).
  - Five cards `relative flex h-[380px] w-[min(730px,calc(100vw-40px))] shrink-0 snap-start flex-col justify-between rounded-[24px] bg-canvas p-8 text-ink md:p-12`, each: quote mark (top-right, `absolute right-8 top-8 h-9 w-[50px] text-magenta md:right-10 md:top-10`, this exact SVG: `<svg viewBox="0 0 50 36" fill="currentColor"><path d="M0 36V18C0 7 6 1 18 0v8c-6 1-9 5-9 10h9v18zM28 36V18C28 7 34 1 46 0v8c-6 1-9 5-9 10h9v18z"/></svg>`), `<blockquote className="pr-[72px] text-[clamp(20px,1.9vw,27.36px)] font-medium leading-[1.22] tracking-[-0.015em]">`, and the author block `pt-8` (name `block text-base font-medium`, role `block text-sm text-muted`):
  1. "Working with Margit and the members changed how our whole team talks about the gallery. They found a mark that feels like the building and the sea at once." — **Ottilie Brandt**, Director, Saltmarsh Gallery
  2. "Tondo took a timetable-heavy brand and gave it a pulse. Every screen, ticket and hull livery now speaks with one calm, confident voice." — **Kwame Asante**, Head of Brand, Northbound Ferries
  3. "They listened to hours of our shows before drawing a single line. The identity sounds like us, which is a strange thing to say about a logo." — **Mira Okafor**, Founder, Lowtide FM
  4. "Patient, sharp and genuinely funny to work with. Our new covers sold out the first print run in nine days." — **Jonas Halvorsen**, Publisher, Paperweight Press
  5. "The motion lab built us a title system our tutors actually enjoy using. Enrolment films finally look like the school feels." — **Celia Moreau**, Dean, Atlas Night School

12. CTA (`<section>`, last block of the curtain):
- Container: `py-[var(--section-y)] text-ink2` with an inline `backgroundColor` that follows the current phrase and `transition: background-color 1.2s ease`.
- Animation: a typing loop on the heading — type 70ms per character, hold 1.6s, delete 35ms per character, then move to the next phrase (wrap around); the section background changes to that phrase's colour as the new phrase starts. The phrase list follows the current language. The button wrapper has the `.pop` scroll reveal: add `.in` the first time it enters the viewport (`IntersectionObserver`, `rootMargin: "-80px"`); in motion terms `initial={{ opacity: 0, y: 12, scale: 0.92 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}`. Hover on the button: `hover:bg-ink hover:-translate-y-0.5` with `transition-[background,color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]`.
- Layout: inner wrapper `mx-auto max-w-[1440px] px-[var(--margin)]`.
- Content:
  - `<h2 className="display min-h-[3.15em] !max-w-none !leading-[1.05]">` = the typed text + `<span className="caret" />`.
  - Button wrapper `pop mt-10 inline-block` → `<a href="#" className="inline-flex h-[49px] items-center rounded-full bg-ink2 px-[22px] text-sm font-medium text-canvas …">Start a project</a>`.
  - Phrases, in this exact order (the first background is the initial one):
  1. EN "Let's make the bolder version." / ZH "一起做更大胆的那一版。" — background `#e8d4c4`
  2. EN "Let's draw your next shape." / ZH "一起画出你的下一个形状。" — background `#dccb30`
  3. EN "Let's name the next big thing." / ZH "一起给下一件大事起名。" — background `#f0daff`
  4. EN "Let's move people, literally." / ZH "一起让画面真的动起来。" — background `#ff5a25`
  5. EN "Let's start with a sketch." / ZH "从一张草图开始吧。" — background `#cdff4e`
  6. EN "Let's build something brave." / ZH "一起做点勇敢的事。" — background `#ff48a4`

13. The Footer (fixed, revealed under the page):
- Wrapper: `<div className="fixed inset-x-0 bottom-0 z-[5]">` → `<footer className="bg-night text-white">` → `<div className="mx-auto flex max-w-[1440px] flex-col px-[var(--margin)] pb-10 pt-20 md:pt-28">`.
- Animation: none. Links hover `hover:text-white/55` (`transition-colors duration-150`).
- Layout: wordmark → tagline → `mt-14 grid grid-cols-12 gap-x-[var(--gutter)] gap-y-8 md:mt-[100px]` → copyright.
- Content:
  - The wordmark (section 4) in white, then the tagline "Studio + Fieldwork" with the same classes as the hero tagline.
  - Blurb `col-span-12 max-w-[403px] text-base leading-[1.55] text-white/55 md:col-span-5`: "An independent brand, type and motion studio for teams ready to make the less timid version of the work. Run calmly, by senior makers."
  - Three columns `col-span-6 md:col-span-2` (the first one also `md:col-start-7`), each a mono heading `font-mono text-xs font-medium uppercase tracking-[0.1em] text-white/45` and a list `mt-4 flex flex-col gap-[5px]` of links `text-[13px] font-medium uppercase tracking-[0.04em] text-white`:
    - Studio: Work, Approach, Members, Start a project
    - Social: Instagram, Are.na
    - Legal: Privacy policy, Accessibility
  - Copyright `mt-14 font-mono text-xs font-medium uppercase tracking-[0.1em] text-white/45 md:mt-[100px]`: "© 2026 Tondo Studio. An independent collective of designers, animators and writers."

14. The Navigation (`<header>`, floating pill at the bottom):
- Container: `fixed bottom-6 left-1/2 z-[100] -translate-x-1/2` → pill `flex items-center gap-1 rounded-full bg-white py-1.5 pl-2 pr-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.10),0_8px_40px_rgba(0,0,0,0.26)]`.
- Animation: no entrance. The active link sits on a dark sliding pill `absolute inset-y-0 left-0 rounded-full bg-ink2` whose `width` and `translateX` follow the active link (`transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), width 0.4s cubic-bezier(0.22,1,0.36,1)`); clicking a link makes it active. Links `transition-colors duration-[220ms] ease-[cubic-bezier(0.65,0,0.35,1)]`, inactive `text-ink2 hover:text-muted`, active `text-white`.
- Content:
  - Desktop links `<nav className="relative hidden md:flex">`: Home (active), Work, Approach, Members, Start a project — each `relative z-10 rounded-full px-4 py-2 text-sm font-medium`.
  - Mobile: `<button className="px-4 py-2 text-sm font-medium text-ink2 md:hidden" aria-expanded={open}>Menu</button>` opens the overlay.
  - Divider `mx-1 h-5 w-px bg-line`, then the language switch (section 16).

15. Back-to-top button and mobile menu:
- Back to top: `<button aria-label="Back to top" className="fixed bottom-[14px] right-[26px] z-[90] grid size-[45px] place-items-center rounded-full bg-white text-ink2 shadow-[0_8px_32px_rgba(0,0,0,0.18)] transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]">` with lucide `ArrowUp` (`size={18}`). Hidden (`pointer-events-none translate-y-4 opacity-0`) until `scrollY > document height − viewport height − footer height` (the footer is showing); click scrolls to top smoothly. Hidden below `md` (`hidden md:grid`).
- Mobile menu overlay (only below `md`): `menu-in fixed inset-0 z-[110] flex flex-col bg-night p-[var(--margin)] text-white md:hidden`, rendered only while open. Top row `flex justify-end` with `<button aria-label="Close menu">` (lucide `X`, `size={28}`). Then `mt-10 flex flex-col gap-2` links Home, Work, Approach, Members, Start a project (`text-[44px] font-medium leading-[1.1] tracking-[-0.035em]`); clicking a link closes the menu.

16. Language (EN / 中文):
- The pill nav ends with `<div role="group" aria-label="Language" className="flex items-center">` holding `<button data-lang="en" className="lang-btn">EN</button>` and `<button data-lang="zh" className="lang-btn">中文</button>`; the active one has `aria-pressed="true"` (styled by `.lang-btn` in section 2). It is visible at every width.
- Default language is `en`. Save the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`. Also set `document.title` to "Tondo — Studio + Fieldwork" / "Tondo——工作室 + 田野创作".
- Keep the language in a `LangContext` (`{ lang, setLang }`); `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every component calls `const t = useT()` and passes all copy (including `alt` and `aria-label`) through `t()`. Brand, people and project names (Tondo, Margit, Olander, member names, quote authors, Saltmarsh Gallery, Northbound Ferries, Lowtide FM, Paperweight Press, Atlas Night School, Instagram, Are.na) stay in English.
- The CTA phrases come from the phrase table (section 12) in the current language; restart the typing loop when the language changes.
- `ZH` must be exactly this dictionary:
```json
{
  "Tondo — Studio + Fieldwork": "Tondo——工作室 + 田野创作",
  "Skip to content": "跳到正文",
  "Tondo — independent brand, type and motion studio": "Tondo——独立品牌、字体与动态设计工作室",
  "Studio + Fieldwork": "工作室 + 田野创作",
  "A stubborn": "一种固执的",
  "Practice.": "做法。",
  "Tondo is a studio and a shared workbench. We help cultural brands find a shape of their own, using the same sketch-first methods our members trust every day.": "Tondo 是一间工作室，也是一张共用的工作台。我们帮文化品牌找到属于自己的形状，用的就是成员们每天都在用的「先画草图」的方法。",
  "Read our working notes": "读读我们的工作笔记",
  "Portrait of Margit Olander": "Margit Olander 的肖像",
  "A designer pinning sketches to a studio wall": "设计师在工作室墙上钉草图",
  "Gallery wall of framed black-and-white photographs": "挂满黑白照片的画廊墙",
  "Ferry crossing a grey bay": "驶过灰色海湾的渡轮",
  "Studio microphone in a radio booth": "电台录音间里的话筒",
  "Stack of hardback books": "一摞精装书",
  "Adults painting together at a workshop table": "围坐在工作台边画画的成年人",
  "Our founder": "创始人",
  "A Budapest-born art director, type designer and teacher who uses drawing, systems thinking and twenty years of print work to help teams see their brand plainly and make bolder calls.": "出生于布达佩斯的艺术总监、字体设计师和老师。她用手绘、系统思维和二十年的印刷经验，帮团队把自己的品牌看清楚，再做更大胆的决定。",
  "Read her story": "读她的故事",
  "Made by": "成就它的，",
  "the truly": "是一群真正",
  "Curious.": "好奇的人。",
  "Meet the members": "认识成员",
  "Brand Strategy": "品牌策略",
  "Motion Design": "动态设计",
  "Type & Lettering": "字体与手写字",
  "Creative Code": "创意编程",
  "Illustration": "插画",
  "3D & Spatial": "三维与空间",
  "Photography": "摄影",
  "Product Design": "产品设计",
  "Sound Design": "声音设计",
  "Editorial Design": "编辑设计",
  "Research & Naming": "研究与命名",
  "Art Direction": "艺术指导",
  "Packaging": "包装设计",
  "Engineering": "工程开发",
  "Studio Operations": "工作室运营",
  "Where we": "我们把时间",
  "spend our hours.": "花在这里。",
  "Identity": "识别",
  "Identity & Type Lab": "识别与字体实验室",
  "Brand systems · Custom lettering · Naming workshops · Guidelines": "品牌系统 · 定制字体 · 命名工作坊 · 品牌规范",
  "Motion": "动态",
  "Motion & Screen Lab": "动态与屏幕实验室",
  "Title sequences · Product films · Interface motion · Sound logos · Editing": "片头字幕 · 产品短片 · 界面动效 · 声音标识 · 剪辑",
  "Recent": "近期",
  "Work.": "作品。",
  "Full archive": "全部作品",
  "Culture": "文化",
  "Transport": "交通",
  "Audio": "音频",
  "Publishing": "出版",
  "Education": "教育",
  "What": "客户",
  "clients say.": "怎么说。",
  "Previous quote": "上一条",
  "Next quote": "下一条",
  "Working with Margit and the members changed how our whole team talks about the gallery. They found a mark that feels like the building and the sea at once.": "和 Margit 及成员们合作之后，我们整个团队谈论美术馆的方式都变了。他们找到的标志，既像这栋建筑，也像门外的海。",
  "Director, Saltmarsh Gallery": "Saltmarsh Gallery 馆长",
  "Tondo took a timetable-heavy brand and gave it a pulse. Every screen, ticket and hull livery now speaks with one calm, confident voice.": "Tondo 把一个满是时刻表的品牌做出了心跳。现在每块屏幕、每张船票、每艘船的涂装，都用同一种沉稳而自信的语气说话。",
  "Head of Brand, Northbound Ferries": "Northbound Ferries 品牌负责人",
  "They listened to hours of our shows before drawing a single line. The identity sounds like us, which is a strange thing to say about a logo.": "他们先听了好几个小时我们的节目，才落下第一笔。这套识别「听起来」就像我们——拿这个词形容标志有点怪，但事实如此。",
  "Founder, Lowtide FM": "Lowtide FM 创始人",
  "Patient, sharp and genuinely funny to work with. Our new covers sold out the first print run in nine days.": "耐心、敏锐，合作起来还真的很有趣。换上新封面后，第一版印量九天就卖完了。",
  "Publisher, Paperweight Press": "Paperweight Press 出版人",
  "The motion lab built us a title system our tutors actually enjoy using. Enrolment films finally look like the school feels.": "动态实验室给我们做了一套片头系统，老师们是真心喜欢用。招生短片终于和学校给人的感觉一致了。",
  "Dean, Atlas Night School": "Atlas Night School 院长",
  "Let's make the bolder version.": "一起做更大胆的那一版。",
  "Let's draw your next shape.": "一起画出你的下一个形状。",
  "Let's name the next big thing.": "一起给下一件大事起名。",
  "Let's move people, literally.": "一起让画面真的动起来。",
  "Let's start with a sketch.": "从一张草图开始吧。",
  "Let's build something brave.": "一起做点勇敢的事。",
  "Start a project": "开始合作",
  "An independent brand, type and motion studio for teams ready to make the less timid version of the work. Run calmly, by senior makers.": "一间独立的品牌、字体与动态设计工作室，服务那些愿意把作品做得不那么保守的团队。由资深创作者从容运营。",
  "Studio": "工作室",
  "Social": "社交",
  "Legal": "法务",
  "Work": "作品",
  "Approach": "方法",
  "Members": "成员",
  "Privacy policy": "隐私政策",
  "Accessibility": "无障碍",
  "© 2026 Tondo Studio. An independent collective of designers, animators and writers.": "© 2026 Tondo Studio。一个由设计师、动画师和写作者组成的独立集体。",
  "Home": "首页",
  "Menu": "菜单",
  "Close menu": "关闭菜单",
  "Language": "语言",
  "Back to top": "回到顶部"
}
```

17. Responsive Notes:
- Below `md`: the pill nav shows only "Menu", the divider and EN / 中文; the back-to-top button is hidden; all 12-column grids become one column; member rows wrap into two cards per line (`h-[171px]`, `size-14` portraits); work cards stack in one column at their own aspect ratios; lab cards stack.
- Headings scale with `clamp(48px, 7.5vw, 112px)` and section padding with `clamp(85px, 10.85vw, 180px)`; the hero is `min(100vw - 50px, 100vh) + 24px` tall, so at 390px it is 364px.
- Respect `prefers-reduced-motion` (section 2 rule): no entrance, no typing animation (show the first phrase in full), no springs.

18. Design Constraints (do not deviate):
- Use exactly these colours and no others: #0e0e0c, #f8f7f3, #ffffff, #121212, #1b1700, #5a5a58, #ff48a4, #ccd7ff, #f0daff, #ff5a25, #9e8a0f, #cdff4e, #dccb30, #e8d4c4, #efede6, #2b2b2b, #333333, rgba(17,17,17,0.05), rgba(18,18,18,0.12), rgba(27,23,0,0.55) and white at 45% / 55% / 10% / 30%.
- Do not use gradients anywhere; every colour area is a flat fill.
- Box-shadows only on the nav pill, the curtain's top edge and the back-to-top button — nowhere else (cards have no shadow).
- Colour appears only as large flat blocks (hero, collective background, work images, member portrait circles, CTA background) and in the magenta arrows, dots, quote marks and the one magenta heading word; all text is black, grey or white.
- The hero holds only the wordmark, the tagline and empty magenta space — no photo, button or paragraph there.
- No navigation bar at the top of the page; the only navigation is the bottom pill.
- Headings use only weight 500, links 600, body 400; all section headings share the `.display` class.
- Do not add sections, badges, icons or copy that are not listed above.
