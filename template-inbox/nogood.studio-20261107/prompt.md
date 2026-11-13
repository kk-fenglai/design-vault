Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a neon-green and black illustrator studio site on an editorial line grid: a three-column hero with a system log, a masonry work grid, an art-book sale block, Patreon and radio panels, a merch shop, and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Pixelify+Sans:wght@400&family=JetBrains+Mono:wght@400&family=Noto+Sans+SC:wght@400&family=ZCOOL+QingKe+HuangYou&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-pixel: "Pixelify Sans", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Pixelify Sans", "ZCOOL QingKe HuangYou", "Noto Sans SC", monospace;
  --font-mono: "JetBrains Mono", "Noto Sans SC", ui-monospace, monospace;
  --color-lime: #d0fa66;
  --color-ink: #1c1c1c;
  --color-ink2: #2c2c2c;
  --color-cream: #fbfaf3;
  --color-sand: #e9e5db;
  --color-signal: #e94736;
  --color-ember: #f2762e;
  --color-slate: #677483;
  --color-moss: #4caf50;
  --color-gold: #c9a45c;
}
html { background: #d0fa66; color: #1c1c1c; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
html[lang="zh-CN"] .keep { word-break: keep-all; }
```

2. Custom CSS Effects:
Add this exact CSS. `.marquee-track` holds two identical copies of a list and slides left by half its width forever (`--dur` sets the speed). `.badge-spin` rotates the hero sticker, `.blink` drives the cursor and the on-air dots, `.soundbar` drives the three equaliser bars, `.slide-a` / `.slide-b` swap the two book pictures every 4s.
```css
.marquee-track { display: flex; width: max-content; animation: marquee var(--dur, 45s) linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }
@keyframes spin { to { transform: rotate(360deg); } }
.badge-spin { animation: spin 24s linear infinite; }
@keyframes blink { 50% { opacity: 0; } }
.blink { animation: blink 1s steps(1) infinite; }
@keyframes soundbar { 0%, 100% { transform: scaleY(0.3); } 50% { transform: scaleY(1); } }
.soundbar { transform-origin: bottom; animation: soundbar 1.6s ease-in-out infinite; }
@keyframes slide-a { 0% { opacity: 1; } 50% { opacity: 0; } }
@keyframes slide-b { 0% { opacity: 0; } 50% { opacity: 1; } }
.slide-a { animation: slide-a 8s steps(1) infinite; }
.slide-b { animation: slide-b 8s steps(1) infinite; }
.lang-btn { font-family: "Pixelify Sans", "Noto Sans SC", monospace; font-size: 16px; line-height: 16px; padding: 3px 6px; border-radius: 2px; color: #1c1c1c; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #1c1c1c; color: #d0fa66; }
.lang-btn:hover { color: #677483; }
.lang-btn[aria-pressed="true"]:hover { color: #d0fa66; }
@media (prefers-reduced-motion: reduce) {
  .marquee-track, .badge-spin, .blink, .soundbar, .slide-a, .slide-b { animation: none; }
  .slide-b { opacity: 0; }
}
```

3. Main App Structure (`App.tsx`):
- `<body>` carries `mx-auto max-w-[1728px] min-[1729px]:border-x border-ink bg-cream text-ink font-sans` (on screens wider than 1728px the page stops growing and the neon-green `html` background shows on both sides). Inside the page there is no other max-width container; every block spans the viewport and is divided by 1px `border-ink` lines (`border-ink2` inside the dark blocks). Gutters are always `p-[10px]`.
- Photos are made monochrome by an overprint: the photo box gets a solid background (`bg-lime`, `bg-ember` or `bg-sand`) and the `<img>` inside gets `grayscale contrast-125 mix-blend-multiply`. Do not add separate overlay layers.
- The only scroll reveal is on the work tiles (section 10), done with `motion.article` and `whileInView`.

4. Page Order:
Announcement marquee (`<div>`), Navigation (`<nav>`), mobile menu panel, then `<main>` containing in this exact order: Hero (`<section>`), Featured Strip (`<section>`), Project Marquee (`<div>`), Work Grid (`<section id="work">`), Book (`<div id="book">`), Patreon (`<section id="patreon">`), Radio Header (`<section id="radio">`), Radio Visual (`<div>`), Shop Marquee (`<div>`), Shop (`<div id="shop">`); then the Footer (`<footer>`).

5. Announcement Marquee:
- Container: `h-[34px] overflow-hidden bg-ink text-cream flex items-center`
- Animation: `.marquee-track` with `--dur: 45s`; no enter animation, no scroll reveal.
- Content: two identical `<ul class="flex shrink-0 items-center gap-[48px] pr-[48px] font-pixel text-[13px] uppercase tracking-[0.8px] whitespace-nowrap">` (the second one `aria-hidden="true"`), each with four `<li>` alternating: "A 240-page art book — numbered run of 300" and "Volume one is shipping now —" followed by a link "Get your copy" (`href="#book" text-lime underline underline-offset-2 hover:text-cream transition-colors`).

6. The Navigation (`<nav>`):
- Container: `h-[57px] bg-lime border-b border-ink flex items-stretch` (static, not sticky).
- Animation: none; hover on links only.
- Content, left to right:
  - Logo link (`aria-label="Offkey home"`, `flex items-center px-[10px] border-r border-ink`) holding Artwork A0.
  - Links (`hidden md:flex items-center gap-[15px] px-[20px] text-[16px]`), each `underline underline-offset-[3px] hover:text-slate transition-colors`: Work (`#work`), Sketches (`#work`), Shop (`#shop`), About (`#patreon`), Now (`#radio`).
  - Right group `ml-auto flex items-stretch`:
    - Radio pill wrapper `hidden md:flex items-center px-[20px]` with a link to `#radio`: `inline-flex items-center gap-[8px] h-[22px] px-[14px] rounded-full border border-ink font-pixel text-[12px] uppercase tracking-[0.8px] hover:bg-ink hover:text-lime transition-colors`, containing an equaliser (`flex items-end gap-[2px] h-[9px]`, three `<i class="soundbar block w-[2px] h-full bg-current">` with `animation-delay` 0s, -0.4s, -0.8s) and the text "Offkey radio".
    - Language switch `<div role="group" aria-label="Language" class="flex items-center gap-[2px] px-[10px] border-l border-ink">` with `<button type="button" data-lang="en" class="lang-btn">EN</button>` and `<button type="button" data-lang="zh" class="lang-btn">中文</button>`; the active one has `aria-pressed="true"`. Visible at every width.
    - Status panel `hidden lg:grid grid-cols-[auto_auto] content-center gap-x-[14px] gap-y-[1px] px-[12px] border-l border-ink font-mono text-[10px] leading-[14px] uppercase`: three rows, each a label with a 5px dot (`block size-[5px] rounded-[50%]`, `gap-[6px]`) and a `normal-case text-right` value: "Print queue" / "idle" (dot `bg-signal`), "Mail orders" / "paused" (dot `bg-signal`), "Offkey radio" / "online" (dot `bg-moss`).
    - Cart link `hidden md:flex items-center px-[20px] border-l border-ink font-pixel text-[16px] uppercase tracking-[0.8px] hover:text-slate transition-colors`: "Cart €0.00".
    - Menu button (below `md` only): `<button aria-label="Open menu" class="md:hidden flex items-center px-[16px] border-l border-ink">` with lucide `Menu size={22}`; it toggles the panel below and its `aria-expanded`.
- Mobile menu panel (directly after the nav, in normal flow): `md:hidden bg-lime border-b border-ink flex flex-col`, hidden until opened; links Work, Sketches, Shop, About, Now (`px-[10px] py-[12px] border-t border-ink text-[20px] underline underline-offset-[3px]`) and "Cart €0.00" (`font-pixel text-[16px] uppercase`). Clicking a link closes it.

7. The Hero (`<section>`, 979px tall at 1440px):
- Container: `grid md:grid-cols-[55%_1fr] lg:grid-cols-[50%_1fr_20%] bg-lime border-b border-ink`
- Animation: no enter animation; the sticker rotates (`.badge-spin`) and the log cursor blinks (`.blink`). No scroll reveal.
- Column 1 (`p-[10px] md:border-r border-ink`): a photo box `relative aspect-[0.73] overflow-hidden bg-sand` with the image `https://picsum.photos/id/366/800/1100` (must be exactly this URL, alt "Black and white desk with a keyboard, a mug and a hand on the mouse", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`) and Artwork A1 placed `badge-spin absolute right-[9%] bottom-[30%] w-[17%] h-auto`.
- Column 2 (`flex flex-col lg:border-r border-ink`):
  - `<h1>` inside `p-[10px]`: "Drawings built from old machines, night radio and the open internet." (`text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px] max-w-[400px]`)
  - Paragraph pushed to the bottom (`mt-[40px] md:mt-auto p-[10px] text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`): "I'm Ines, drawing as Offkey from a small studio in Lisbon. The alias started in 2020 as a place to try things out and make work that actually felt like mine."
  - System log (`border-t border-ink`): header `px-[10px] pt-[10px] pb-[28px] font-pixel text-[16px] uppercase tracking-[0.8px]` reading "System log" followed by a blinking `_` (`.blink`, `aria-hidden`); then five rows `grid grid-cols-[96px_1fr] items-center gap-[10px] h-[32px] px-[10px] border-t border-ink`, label `font-pixel text-[12.8px] uppercase tracking-[0.8px]`, value link `text-right text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors truncate`: Project → "Signal Fair Poster" (`#work`); Product → "The Offkey Book" (`#book`); Extra → "Book press pack" (`#book`); Status → "Packed, signed, posted" (`#shop`); Patreon → "Phone Wallpaper / Nov '26" (`#patreon`).
- Column 3 (`hidden lg:flex flex-col`):
  - Now block `p-[10px] border-b border-ink`: label "Now" (`font-pixel text-[16px] uppercase tracking-[0.8px]`); paragraph `mt-[4px] text-[16px] leading-[24px]`: "I opened a Patreon and, as usual, it became my newest fixation. Commissions are slow, so I'm spending the month on" + link "The Offkey Book" (underlined, `#book`) + "."; then link "Read more" (`inline-block mt-[24px] text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors`, `#patreon`).
  - Shop block `p-[10px] border-b border-ink`: label = link "Shop" (underlined) + "> Latest"; a link box `block mt-[10px] aspect-square bg-ink2 overflow-hidden` (`aria-label="The Offkey Book — €65"`) holding Artwork A2 (`w-full h-full`); caption link "The Offkey Book — €65" (`inline-block mt-[8px] text-[16px] underline underline-offset-[3px]`).
  - Supporters block `mt-auto p-[10px]`: label "Recent supporters" (`mb-[10px]`), then `<ul class="flex flex-col gap-[6px]">` of five rows `flex items-center justify-between h-[31px] px-[10px] border border-ink rounded-[2px]`, name `text-[16px]`, amount `font-pixel text-[12px] uppercase`: Juno Park — 3 coffees; teo_draws — 1 coffee; Bas — 5 coffees; Paper Moth Club — 1 coffee; rr91 — 1 coffee.

8. The Featured Strip (`<section>`, 228px tall at 1440px):
- Container: `grid md:grid-cols-2 bg-ink text-cream border-b border-ink2`
- Animation: none (hover colour on links only).
- Left `p-[10px]`: `<h3 class="font-pixel text-[24px] leading-[24px] uppercase tracking-[0.8px]">` "Featured work" / link "All work" (`#work`, `underline underline-offset-[3px] hover:text-lime transition-colors`).
- Right `flex flex-col p-[10px] md:min-h-[227px]`: `<h2 class="text-[22px] leading-[26px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px]">` "My drawings, through the patched-up gadgets and hand-wired machines they show, keep asking who gets to own, fix and share our tools."; bottom row `mt-auto pt-[24px] grid grid-cols-2 gap-[16px] items-center md:flex` with a tag "Open for commissions" (`inline-flex w-fit items-center h-[22px] px-[8px] border border-cream rounded-[2px] font-pixel text-[12.8px] uppercase tracking-[0.8px]`) and a link "hello@offkey.example" (`text-[16px] underline underline-offset-[3px] hover:text-lime transition-colors truncate`).

9. The Project Marquee (`<div aria-hidden="true">`, 66px):
- Container: `h-[66px] overflow-hidden bg-ink text-cream border-b border-ink2 flex items-center`
- Animation: `.marquee-track` with `--dur: 30s`.
- Content: two identical `<ul class="flex shrink-0 items-center gap-[56px] pr-[56px] font-display text-[52px] leading-none uppercase whitespace-nowrap">`: Low Battery, Night Shift, Signal Fair, Copper Mine, Repair Shop, Solder Sunday.

10. The Work Grid (`<section id="work">`, about 1366px tall at 1440px):
- Container: `grid md:grid-cols-3 bg-ink text-cream`; three columns `flex flex-col` (first two `md:border-r border-ink2`), two tiles per column (masonry: the image ratios differ).
- Animation: scroll reveal on every tile: `<motion.article initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay }}>` with `delay` 0 / 0.1 (column 1 top / bottom), 0.1 / 0.2 (column 2), 0.2 / 0.3 (column 3). Hover: tag background → lime (`hover:bg-lime transition-colors`).
- Tile: `<motion.article class="p-[10px] border-b border-ink2">` → image box `relative aspect-[{ratio}] overflow-hidden {bg}` → caption `flex items-center gap-[10px] pt-[10px]` with `<span class="flex-1 font-pixel text-[13px] uppercase tracking-[0.5px]">{TITLE} / <span class="font-sans normal-case tracking-normal text-[14px]">{Client}</span></span>` and a tag link `inline-flex items-center h-[18px] px-[6px] rounded-[2px] bg-cream text-ink font-pixel text-[10px] uppercase tracking-[0.5px] hover:bg-lime transition-colors`.
- Tiles (column, ratio, picture, title, client, tag):
  - Column 1 top: `aspect-[0.8] bg-ember`, photo `https://picsum.photos/id/26/920/1150` (must be exactly this URL, alt "Headphones, glasses and a watch laid out on grey felt", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`) — "Low Battery" / "Halcyon Audio" / "Ad campaign".
  - Column 1 bottom: `aspect-[0.67]`, Artwork A3 (`absolute inset-0 w-full h-full`) — "Copper Mine" / "Ferrous Radio" / "Event poster".
  - Column 2 top: `aspect-[0.84]`, Artwork A4 — "Night Shift" / "Grainline" / "Editorial".
  - Column 2 bottom: `aspect-[0.67] bg-lime`, photo `https://picsum.photos/id/60/920/1373` (must be exactly this URL, alt "Desk seen from above with a monitor, tablet, keyboard and notebook", same image classes) — "Repair Shop" / "Openbench" / "Illustration".
  - Column 3 top: `aspect-[0.67]`, Artwork A5 — "Signal Fair 5" / "Fairground Co." / "Event poster".
  - Column 3 bottom: `aspect-[0.84]`, Artwork A6 — "Solder Sunday" / "Wirehouse" / "Illustration".

11. The Book (`<div id="book">`, 871px tall at 1440px):
- Container: `flex flex-col md:flex-row bg-ink text-cream` (a flex row with unequal columns, not a grid).
- Animation: the picture box swaps Artwork A7 (`.slide-a`) and the photo (`.slide-b`) every 4s with `steps(1)`; no scroll reveal. Hover: button background → lime.
- Left `md:w-[39.5%] flex flex-col p-[10px] pb-[24px] md:pb-[10px] md:border-r border-ink2`:
  - `<h1 class="keep font-display text-[72px] leading-[64.8px] md:text-[88px] md:leading-[79.2px] uppercase text-lime">` "The Offkey Book"
  - Paragraph `mt-[64px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`: "A self-published art book collecting five years of commissions and personal work, with notes on the ideas and machines behind each piece."
  - Row `mt-[24px] grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2 font-pixel text-[16px] uppercase tracking-[0.8px]`: "Collector's edition" | "Sold out" (`text-right`).
  - Row `grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2`: "The Offkey Book" (`text-[16px]`) | "€65" (`text-right font-pixel text-[16px]`).
  - Row `grid grid-cols-2 gap-[10px] pb-[10px] font-mono text-[12px]`: "Signed & numbered — 61 / 300 left" | "+ shipping" (`text-right`).
  - Button link `flex items-center justify-center h-[30px] rounded-[2px] bg-cream text-ink font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-lime transition-colors`: "Reserve a copy" (`#shop`).
- Right `flex-1 p-[10px]`: box `relative aspect-square overflow-hidden bg-ink2` holding Artwork A7 (`slide-a absolute inset-0 w-full h-full`) and `<div class="slide-b absolute inset-0 bg-ember">` with the photo `https://picsum.photos/id/24/1200/1200` (must be exactly this URL, alt "An open book lying on a wooden table", `w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`).

12. The Patreon Block (`<section id="patreon">`, 732px tall at 1440px):
- Container: `grid md:grid-cols-[40%_35%_1fr] border-y border-ink` (cream page background shows through).
- Animation: no reveal; hover on the latest-post card zooms its photo (`transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]`); button hover background → slate.
- Left `flex flex-col p-[10px] md:border-r border-ink`:
  - `<h1 class="text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px]">` "Back Offkey on" + link "Patreon" (`underline underline-offset-[4px] hover:text-slate transition-colors`) + "and help me draw more of my own work."
  - Paragraph `mt-[32px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`: link "Patreon" (underlined) + "is where I post sketches, process notes and the long story behind each piece, plus the odd rant about the gadgets I can't stop drawing."
  - Button link `mt-[16px] flex items-center justify-center h-[30px] rounded-[2px] bg-ink text-cream font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-slate transition-colors`: "Join on Patreon".
- Middle `p-[10px] md:border-r border-ink`: box `aspect-[0.68] bg-ink overflow-hidden` holding Artwork A8 (`w-full h-full`).
- Right `hidden md:flex flex-col gap-[10px] p-[10px]`:
  - Label "Latest on Patreon" (`font-pixel text-[16px] uppercase tracking-[0.8px]`).
  - Card link `group block border border-ink rounded-[2px] p-[10px]`: photo box `relative aspect-[1.67] overflow-hidden bg-lime` with `https://picsum.photos/id/160/680/408` (must be exactly this URL, alt "A phone lying face up on a desk", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply` + the hover zoom classes); then `block mt-[18px] text-[16px] underline underline-offset-[3px]` "Phone Wallpaper / November '26"; `block mt-[18px] text-[15px] leading-[24px]` "One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version."; `block mt-[18px] font-mono text-[12px]` "02/11/2026".
  - Two row links `flex items-center gap-[12px] border border-ink rounded-[2px] p-[10px]`, each with a 48px thumbnail (Artwork A9 and A10, `size-[48px] shrink-0`), an underlined title `text-[16px]` and a date `font-mono text-[12px] mt-[4px]`: "The Monthly Notes / October '26" — "30/10/2026"; "Hello from Offkey Patreon" — "27/10/2026".

13. The Radio Header (`<section id="radio">`, 248px tall at 1440px):
- Container: `grid md:grid-cols-[30%_45%_1fr] bg-lime border-b border-ink`
- Animation: the equaliser bars run `.soundbar`; no reveal.
- Left `flex flex-col p-[10px] md:border-r border-ink md:min-h-[247px]`: `<h1 class="keep font-display text-[56px] leading-[50.4px] md:text-[88px] md:leading-[79.2px] uppercase">` "Offkey Radio"; tags `mt-[16px] md:mt-auto flex w-fit gap-[8px]`: "12 listening" (`inline-flex items-center h-[18px] px-[6px] rounded-[2px] bg-ink text-lime font-pixel text-[10px] uppercase tracking-[0.5px]`) and "Up 6 days" (same size, `border border-ink` instead of the fill).
- Middle `flex flex-col p-[10px] md:border-r border-ink`: `<h2 class="text-[22px] leading-[26px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px] max-w-[560px]">` "A round-the-clock pirate station built from spare parts, broadcasting from a cellar nobody can find."; now-playing row `mt-[20px] md:mt-auto flex items-center gap-[8px]` with an equaliser (`h-[11px]`, three `bg-ink` bars) and link "Low Tide Club — Slow Static" (`text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors`).
- Right `hidden md:flex flex-col gap-[6px] p-[10px]`: label "Latest radio tips" (`mb-[2px]`), then five rows styled like the hero supporters: Mo Okafor — 2 coffees; lena.k — 1 coffee; Pixel Pantry — 5 coffees; Dario — 1 coffee; nightowl_7 — 1 coffee.

14. The Radio Visual (`<div>`, 818px tall at 1440px):
- Container: `bg-lime p-[10px] border-b border-ink` → box `relative aspect-[0.9] md:aspect-[1.78] overflow-hidden bg-lime`.
- Animation: the on-air and live dots blink (`.blink`); no reveal. Hover: control text → lime.
- Content:
  - Photo `https://picsum.photos/id/1078/1600/900` (must be exactly this URL, alt "An office tower at night with rows of lit windows", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`).
  - Bottom shade `absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#1c1c1c]/70 to-transparent`.
  - Player window `absolute left-[12px] top-[12px] md:left-[24px] md:top-[24px] w-[calc(100%-24px)] md:w-[340px] bg-ink text-cream border border-cream`: title bar `flex items-center justify-between h-[26px] px-[10px] border-b border-cream font-pixel text-[12.8px] uppercase tracking-[0.8px]` with `<span class="flex-1">Offkey radio</span>` and a blinking 6px `bg-signal` dot + "On air"; body `p-[10px] font-mono text-[12px] leading-[18px]`: "Now playing" (`uppercase`), "Low Tide Club — Slow Static" (`text-lime`), progress track `mt-[10px] h-[6px] bg-ink2` with fill `h-full w-[38%] bg-lime`, "01:42 / 04:31" (`mt-[6px]`).
  - Controls `absolute left-[12px] right-[12px] bottom-[12px] md:left-[24px] md:right-auto md:bottom-[24px] flex gap-[2px]`, four cells `md:w-[160px] h-[44px] grid place-items-center bg-ink font-pixel text-[13px] uppercase tracking-[0.8px]`, each with an inner `inline-flex items-center gap-[8px]`: button lucide `SkipBack size={16}` + "Prev" (`hidden md:grid`, `text-cream hover:text-lime transition-colors`); button lucide `Play size={16}` + "Play" (`flex-1 md:flex-none`, visible at every width); button lucide `SkipForward size={16}` + "Next" (`hidden md:grid`); span `hidden md:grid text-lime` with a blinking 8px `bg-signal` dot + "Live".

15. The Shop Marquee (`<div aria-hidden="true">`, 77px):
- Container: `h-[77px] overflow-hidden bg-cream border-b border-ink flex items-center`
- Animation: `.marquee-track` with `--dur: 20s`.
- Content: two identical `<ul class="flex shrink-0 items-center gap-[56px] pr-[56px] font-display text-[56px] leading-none uppercase whitespace-nowrap">`, each repeating "Shop Offkey goods" three times.

16. The Shop (`<div id="shop">`, 1072px tall at 1440px):
- Container: `flex flex-col md:flex-row border-b border-ink`
- Animation: no reveal; hover zooms each product artwork (`transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]`).
- Left `md:w-[30%] p-[10px] md:border-r border-ink`: sticky paragraph `md:sticky md:top-[10px] text-[28px] leading-[32px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px]`: "Small batches, printed nearby. Packed by hand and posted from the Lisbon studio."
- Right `flex-1 grid grid-cols-1 sm:grid-cols-2 gap-[10px] p-[10px]`: four `group block` links, each a square box `aspect-square overflow-hidden` (background `bg-sand`, the third `bg-ink`) holding an artwork with the hover zoom classes, and a caption `block mt-[8px] font-pixel text-[16px] uppercase tracking-[0.8px] underline underline-offset-[3px]`:
  - Artwork A11 — "The Offkey Book — €65"
  - Artwork A12 — "Night Market Print — 50x70cm — €110"
  - Artwork A13 — "Gold Line Print — 50x70cm — Sold out"
  - Artwork A14 — "Repair Club Tee — Black — €32"

17. The Footer (`<footer>`, about 850px tall at 1440px):
- Container: `bg-lime`
- Animation: none (link hover colour only).
- Collage `p-[10px]` holding Artwork A15 (`block w-full h-auto`).
- Grid `grid md:grid-cols-[1fr_200px_288px] gap-y-[24px] px-[10px] pb-[14px]`:
  - Column 1 `flex flex-col`: `<h1 class="font-display text-[32px] leading-[32px] md:text-[48px] md:leading-[48px] uppercase max-w-[460px]">` "Freelance drawings built from old machines, night radio and the open internet."; paragraph `mt-[40px] text-[16px]`: "Say hello —" + link "hello@offkey.example" (underlined).
  - Columns 2 and 3: `<ul class="flex flex-col justify-end md:items-end gap-[2px] font-pixel text-[20px] leading-[28px] uppercase tracking-[0.8px]">`, links `underline underline-offset-[3px] hover:text-slate transition-colors`: Work, Shop, About, Now, Radio | Mastodon, Bluesky, Patreon, X, Instagram.
- Bottom bar `flex flex-wrap items-center justify-between gap-[8px] min-h-[37px] px-[10px] py-[6px] border-t border-ink text-[12.8px]`: tag "Studio node offline" (`inline-flex items-center h-[16px] px-[6px] border border-ink rounded-[2px] font-pixel uppercase tracking-[0.5px]`) and "Terms — Privacy — Stats — Offkey © 2026" (the first three are underlined links).

18. Language (EN / 中文):
- The switch sits in the navigation (section 6), styled by `.lang-btn`; the active button is `aria-pressed="true"` (ink background, lime text).
- Default language is English. Read and write the choice in `localStorage.lang` (`"en"` / `"zh"`), wrapping every access in try/catch. Set `<html lang>` to `en` or `zh-CN` and `document.title` to "Offkey — Illustration Studio" / "Offkey — 插画工作室".
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt, aria-label and the title go through `t()`. Names, handles, client names, platform names (Patreon, Mastodon, Bluesky, X, Instagram), the email and the logo/sticker text stay in English.
- The Chinese dictionary must be exactly this:
```json
{
  "Offkey — Illustration Studio": "Offkey — 插画工作室",
  "A 240-page art book — numbered run of 300": "240 页画集——限量编号 300 册",
  "Volume one is shipping now —": "第一卷现已发货——",
  "Get your copy": "立即入手",
  "Work": "作品",
  "Sketches": "速写",
  "Shop": "商店",
  "About": "关于",
  "Now": "近况",
  "Offkey radio": "Offkey 电台",
  "Print queue": "打印队列",
  "idle": "空闲",
  "Mail orders": "邮购订单",
  "paused": "暂停",
  "online": "在线",
  "Cart €0.00": "购物车 €0.00",
  "Drawings built from old machines, night radio and the open internet.": "用旧机器、深夜电台和开放互联网拼出来的画。",
  "I'm Ines, drawing as Offkey from a small studio in Lisbon. The alias started in 2020 as a place to try things out and make work that actually felt like mine.": "我是 Ines，在里斯本的小工作室里以 Offkey 之名画画。这个化名始于 2020 年，起初只是试验的地方，后来成了真正属于我自己的创作。",
  "System log": "系统日志",
  "Project": "项目",
  "Signal Fair Poster": "信号集市海报",
  "Product": "产品",
  "The Offkey Book": "Offkey 画集",
  "Extra": "附加",
  "Book press pack": "画集媒体包",
  "Status": "状态",
  "Packed, signed, posted": "已打包、签名、寄出",
  "Phone Wallpaper / Nov '26": "手机壁纸 / 26 年 11 月",
  "Phone Wallpaper / November '26": "手机壁纸 / 26 年 11 月",
  "I opened a Patreon and, as usual, it became my newest fixation. Commissions are slow, so I'm spending the month on": "我开了 Patreon，果然又成了新的执念。最近委托不多，这个月就专心推",
  ".": "。",
  "Read more": "阅读更多",
  "> Latest": "> 最新",
  "The Offkey Book — €65": "Offkey 画集 — €65",
  "Recent supporters": "最近的支持者",
  "3 coffees": "3 杯咖啡",
  "1 coffee": "1 杯咖啡",
  "5 coffees": "5 杯咖啡",
  "2 coffees": "2 杯咖啡",
  "Paper Moth Club": "纸蛾俱乐部",
  "Featured work": "精选作品",
  "All work": "全部作品",
  "My drawings, through the patched-up gadgets and hand-wired machines they show, keep asking who gets to own, fix and share our tools.": "我画里那些修修补补的小玩意和手工接线的机器，一直在追问：工具该归谁所有、由谁修理、又该怎样分享。",
  "Open for commissions": "接受委托",
  "Low Battery": "低电量",
  "Night Shift": "夜班",
  "Signal Fair": "信号集市",
  "Signal Fair 5": "信号集市 5",
  "Copper Mine": "铜矿",
  "Repair Shop": "修理铺",
  "Solder Sunday": "焊锡星期天",
  "Ad campaign": "广告企划",
  "Event poster": "活动海报",
  "Editorial": "杂志插画",
  "Illustration": "插画",
  "A self-published art book collecting five years of commissions and personal work, with notes on the ideas and machines behind each piece.": "一本自费出版的画集，收录五年来的委托与个人创作，并附上每幅画背后的想法和机器。",
  "Collector's edition": "收藏版",
  "Sold out": "已售罄",
  "Signed & numbered — 61 / 300 left": "签名编号——剩 61 / 300 册",
  "+ shipping": "+ 运费",
  "Reserve a copy": "预订一本",
  "Back Offkey on": "在",
  "and help me draw more of my own work.": "支持 Offkey，让我画更多自己想画的东西。",
  "is where I post sketches, process notes and the long story behind each piece, plus the odd rant about the gadgets I can't stop drawing.": "是我发草图、过程笔记和每幅画背后长故事的地方，偶尔也吐槽那些让我停不下笔的小玩意。",
  "Join on Patreon": "去 Patreon 加入",
  "Latest on Patreon": "Patreon 最新",
  "One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version.": "Offkey 画集里最后几幅之一，改成了明亮的手机壁纸和深色的桌面版。",
  "The Monthly Notes / October '26": "月度笔记 / 26 年 10 月",
  "Hello from Offkey Patreon": "来自 Offkey Patreon 的问候",
  "Offkey Radio": "Offkey 电台",
  "12 listening": "12 人在听",
  "Up 6 days": "已运行 6 天",
  "A round-the-clock pirate station built from spare parts, broadcasting from a cellar nobody can find.": "一座用零件拼起来的全天候海盗电台，从一个谁也找不到的地下室向外广播。",
  "Low Tide Club — Slow Static": "低潮俱乐部 — 慢静电",
  "Latest radio tips": "最新电台打赏",
  "On air": "直播中",
  "Now playing": "正在播放",
  "Prev": "上一首",
  "Play": "播放",
  "Next": "下一首",
  "Live": "直播",
  "Shop Offkey goods": "逛逛 Offkey 周边",
  "Small batches, printed nearby. Packed by hand and posted from the Lisbon studio.": "小批量，就近印制。在里斯本工作室手工打包、亲自寄出。",
  "Night Market Print — 50x70cm — €110": "夜市版画 — 50x70cm — €110",
  "Gold Line Print — 50x70cm — Sold out": "金线版画 — 50x70cm — 已售罄",
  "Repair Club Tee — Black — €32": "修理俱乐部 T 恤 — 黑色 — €32",
  "Freelance drawings built from old machines, night radio and the open internet.": "自由接案插画：用旧机器、深夜电台和开放互联网拼出来的画。",
  "Say hello —": "打个招呼 —",
  "Radio": "电台",
  "Studio node offline": "工作室节点离线",
  "Terms": "条款",
  "Privacy": "隐私",
  "Stats": "统计",
  "Offkey home": "Offkey 首页",
  "Language": "语言",
  "Open menu": "打开菜单",
  "Black and white desk with a keyboard, a mug and a hand on the mouse": "黑白桌面：键盘、马克杯和握着鼠标的手",
  "Three stacked orange copies of the art book": "三本叠放的橙色画集",
  "Headphones, glasses and a watch laid out on grey felt": "摆在灰色毛毡上的耳机、眼镜和手表",
  "Abstract poster: a cream cube split by orange lightning on black": "抽象海报：黑底上被橙色闪电劈开的米色立方体",
  "Abstract poster: a black monitor showing a pixel moon on neon green": "抽象海报：荧光绿底上显示像素月亮的黑色显示器",
  "Desk seen from above with a monitor, tablet, keyboard and notebook": "俯拍的桌面：显示器、平板、键盘和笔记本",
  "Abstract poster: a black radio mast sending rings under a green sun": "抽象海报：绿色太阳下发出同心圆的黑色电台铁塔",
  "Abstract poster: a soldering iron over circuit lines on sand": "抽象海报：沙色底上的电烙铁与电路线",
  "Eight copies of the art book stacked on a dark table": "深色桌面上叠放的八本画集",
  "An open book lying on a wooden table": "摊开在木桌上的书",
  "Line drawing of an old monitor, keyboard and speakers joined by cables": "线稿：用线缆连在一起的旧显示器、键盘和音箱",
  "A phone lying face up on a desk": "平放在桌上的手机",
  "An office tower at night with rows of lit windows": "夜里亮着一排排窗户的办公楼",
  "Three orange copies of the art book fanned out": "扇形摊开的三本橙色画集",
  "A framed green print with black squares and a ring": "装框的绿色版画，上面是黑色方块和圆环",
  "A dark framed print drawn in thin gold lines": "用细金线绘制的深色装框版画",
  "A black T-shirt with a green geometric print": "印有绿色几何图案的黑色 T 恤",
  "A collage of black stickers with green line patterns": "带绿色线条图案的黑色贴纸拼贴"
}
```

19. Artwork SVGs (paste exactly; add the classes given in each section and keep `role="img"` with the `aria-label` passed through `t()`):
- Artwork A0 — logo (, aria-hidden):
```html
<svg viewBox="0 0 80 32" width="80" height="32" aria-hidden="true"><g transform="rotate(-5 40 16)"><rect x="3" y="5" width="74" height="22" fill="#1c1c1c"/><rect x="7" y="9" width="66" height="14" fill="none" stroke="#d0fa66" stroke-width="1"/><text x="40" y="21" text-anchor="middle" font-family="Pixelify Sans, monospace" font-size="13" letter-spacing="1.5" fill="#d0fa66">OFFKEY</text></g></svg>
```
- Artwork A1 — hero sticker (aria-hidden):
```html
<svg viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>
          <circle cx="60" cy="60" r="58" fill="#1c1c1c"/>
          <text font-family="Pixelify Sans, monospace" font-size="13" letter-spacing="2.2" fill="#fbfaf3"><textPath href="#ring">OFFKEY ✶ OFFKEY ✶ OFFKEY ✶</textPath></text>
          <rect x="42" y="42" width="36" height="36" fill="#d0fa66"/>
          <rect x="49" y="50" width="6" height="6" fill="#1c1c1c"/><rect x="65" y="50" width="6" height="6" fill="#1c1c1c"/>
          <rect x="49" y="64" width="4" height="4" fill="#1c1c1c"/><rect x="53" y="67" width="14" height="4" fill="#1c1c1c"/><rect x="67" y="64" width="4" height="4" fill="#1c1c1c"/>
        </svg>
```
- Artwork A2 — shop latest — book stack thumbnail:
```html
<svg viewBox="0 0 300 300" role="img" aria-label="Three stacked orange copies of the art book">
            <rect width="300" height="300" fill="#2c2c2c"/>
            <g transform="rotate(-10 150 150)"><rect x="70" y="50" width="150" height="200" fill="#c9561f"/></g>
            <g transform="rotate(-4 150 150)"><rect x="78" y="52" width="150" height="200" fill="#e0682a"/></g>
            <g transform="rotate(3 150 150)"><rect x="86" y="54" width="150" height="200" fill="#f2762e"/><rect x="100" y="70" width="122" height="22" fill="#1c1c1c"/><circle cx="161" cy="160" r="38" fill="none" stroke="#1c1c1c" stroke-width="8"/><rect x="141" y="140" width="40" height="40" fill="#d0fa66"/><rect x="100" y="222" width="54" height="14" fill="#1c1c1c"/></g>
          </svg>
```
- Artwork A3 — poster — cube and lightning:
```html
<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract poster: a cream cube split by orange lightning on black">
            <rect width="400" height="600" fill="#1c1c1c"/>
            <polygon points="0,120 150,60 110,250 260,180 70,600 0,600" fill="#f2762e"/>
            <polygon points="400,40 300,260 380,230 280,520 400,420" fill="#f2762e"/>
            <polygon points="200,170 320,230 200,290 80,230" fill="#fbfaf3"/>
            <polygon points="80,230 200,290 200,430 80,370" fill="#e9e5db"/>
            <polygon points="320,230 200,290 200,430 320,370" fill="#2c2c2c" stroke="#fbfaf3" stroke-width="3"/>
            <circle cx="140" cy="330" r="34" fill="none" stroke="#1c1c1c" stroke-width="10"/>
            <circle cx="140" cy="330" r="10" fill="#f2762e"/>
            <rect x="228" y="300" width="70" height="10" fill="#f2762e"/><rect x="228" y="322" width="50" height="10" fill="#f2762e"/>
            <rect x="40" y="500" width="120" height="14" fill="#fbfaf3"/><rect x="40" y="524" width="80" height="14" fill="#fbfaf3"/>
            <rect x="300" y="520" width="60" height="40" fill="none" stroke="#fbfaf3" stroke-width="4"/>
          </svg>
```
- Artwork A4 — poster — pixel moon monitor:
```html
<svg viewBox="0 0 400 476" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract poster: a black monitor showing a pixel moon on neon green">
            <rect width="400" height="476" fill="#d0fa66"/>
            <rect x="60" y="70" width="280" height="210" rx="14" fill="#1c1c1c"/>
            <rect x="80" y="90" width="240" height="150" fill="#2c2c2c"/>
            <g fill="#d0fa66"><rect x="170" y="110" width="20" height="20"/><rect x="150" y="130" width="20" height="20"/><rect x="150" y="150" width="20" height="20"/><rect x="150" y="170" width="20" height="20"/><rect x="170" y="190" width="20" height="20"/><rect x="190" y="200" width="20" height="20"/><rect x="210" y="190" width="20" height="20"/></g>
            <g fill="#fbfaf3"><rect x="260" y="110" width="8" height="8"/><rect x="110" y="200" width="8" height="8"/><rect x="280" y="190" width="8" height="8"/></g>
            <rect x="180" y="280" width="40" height="40" fill="#1c1c1c"/>
            <rect x="120" y="320" width="160" height="16" fill="#1c1c1c"/>
            <rect x="70" y="360" width="260" height="60" fill="none" stroke="#1c1c1c" stroke-width="6"/>
            <g fill="#1c1c1c"><rect x="86" y="374" width="24" height="12"/><rect x="118" y="374" width="24" height="12"/><rect x="150" y="374" width="24" height="12"/><rect x="182" y="374" width="24" height="12"/><rect x="214" y="374" width="24" height="12"/><rect x="246" y="374" width="24" height="12"/><rect x="278" y="374" width="36" height="12"/><rect x="86" y="394" width="228" height="12"/></g>
          </svg>
```
- Artwork A5 — poster — radio mast:
```html
<svg viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract poster: a black radio mast sending rings under a green sun">
            <rect width="400" height="600" fill="#f2762e"/>
            <g fill="none" stroke="#1c1c1c" stroke-width="6"><circle cx="200" cy="170" r="60"/><circle cx="200" cy="170" r="100"/><circle cx="200" cy="170" r="140"/><circle cx="200" cy="170" r="180"/></g>
            <circle cx="200" cy="170" r="30" fill="#d0fa66"/>
            <polygon points="200,200 140,520 260,520" fill="#1c1c1c"/>
            <g stroke="#f2762e" stroke-width="4"><line x1="186" y1="270" x2="214" y2="270"/><line x1="172" y1="340" x2="228" y2="340"/><line x1="158" y1="410" x2="242" y2="410"/><line x1="146" y1="480" x2="254" y2="480"/><line x1="186" y1="270" x2="228" y2="340"/><line x1="214" y1="270" x2="172" y2="340"/><line x1="172" y1="340" x2="242" y2="410"/><line x1="228" y1="340" x2="158" y2="410"/></g>
            <rect y="520" width="400" height="80" fill="#1c1c1c"/>
            <g fill="#d0fa66"><rect x="30" y="548" width="24" height="24"/><rect x="64" y="548" width="24" height="24"/><rect x="98" y="548" width="24" height="24"/><rect x="300" y="548" width="70" height="24"/></g>
          </svg>
```
- Artwork A6 — poster — soldering iron:
```html
<svg viewBox="0 0 400 476" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Abstract poster: a soldering iron over circuit lines on sand">
            <rect width="400" height="476" fill="#e9e5db"/>
            <rect width="400" height="110" fill="#f2762e"/>
            <g fill="none" stroke="#1c1c1c" stroke-width="5"><path d="M40 300 H150 V200 H260"/><path d="M40 360 H210 V260 H360"/><path d="M120 430 V330 H300 V420"/></g>
            <g fill="#1c1c1c"><circle cx="40" cy="300" r="10"/><circle cx="260" cy="200" r="10"/><circle cx="360" cy="260" r="10"/><circle cx="120" cy="430" r="10"/><circle cx="300" cy="420" r="10"/></g>
            <rect x="150" y="300" width="110" height="80" fill="#1c1c1c"/>
            <g fill="#1c1c1c"><rect x="160" y="384" width="8" height="16"/><rect x="180" y="384" width="8" height="16"/><rect x="200" y="384" width="8" height="16"/><rect x="220" y="384" width="8" height="16"/><rect x="240" y="384" width="8" height="16"/></g>
            <rect x="172" y="320" width="66" height="10" fill="#d0fa66"/>
            <g transform="rotate(35 300 120)"><rect x="200" y="108" width="140" height="24" fill="#1c1c1c"/><rect x="340" y="114" width="70" height="12" fill="#fbfaf3" stroke="#1c1c1c" stroke-width="3"/></g>
          </svg>
```
- Artwork A7 — book stack (slide A):
```html
<svg viewBox="0 0 860 860" role="img" aria-label="Eight copies of the art book stacked on a dark table">
          <rect width="860" height="860" fill="#2c2c2c"/>
          <g transform="rotate(-2 430 230)"><rect x="200" y="200" width="470" height="56" fill="#fbfaf3"/><rect x="200" y="200" width="470" height="8" fill="#f2762e"/><rect x="200" y="242" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="230" y="218" width="70" height="16"/><rect x="420" y="218" width="40" height="16"/><rect x="540" y="218" width="90" height="16"/></g></g>
          <g transform="rotate(1.5 430 290)"><rect x="170" y="262" width="480" height="56" fill="#fbfaf3"/><rect x="170" y="262" width="480" height="8" fill="#f2762e"/><rect x="170" y="304" width="480" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="200" y="280" width="70" height="16"/><rect x="390" y="280" width="40" height="16"/><rect x="510" y="280" width="90" height="16"/></g></g>
          <g transform="rotate(-1 430 350)"><rect x="215" y="324" width="460" height="56" fill="#fbfaf3"/><rect x="215" y="324" width="460" height="8" fill="#f2762e"/><rect x="215" y="366" width="460" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="245" y="342" width="70" height="16"/><rect x="435" y="342" width="40" height="16"/><rect x="555" y="342" width="90" height="16"/></g></g>
          <g transform="rotate(3 430 410)"><rect x="160" y="386" width="490" height="56" fill="#fbfaf3"/><rect x="160" y="386" width="490" height="8" fill="#f2762e"/><rect x="160" y="428" width="490" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="190" y="404" width="70" height="16"/><rect x="380" y="404" width="40" height="16"/><rect x="500" y="404" width="90" height="16"/></g></g>
          <g transform="rotate(-2.5 430 470)"><rect x="205" y="448" width="470" height="56" fill="#fbfaf3"/><rect x="205" y="448" width="470" height="8" fill="#f2762e"/><rect x="205" y="490" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="235" y="466" width="70" height="16"/><rect x="425" y="466" width="40" height="16"/><rect x="545" y="466" width="90" height="16"/></g></g>
          <g transform="rotate(1 430 530)"><rect x="185" y="510" width="480" height="56" fill="#fbfaf3"/><rect x="185" y="510" width="480" height="8" fill="#f2762e"/><rect x="185" y="552" width="480" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="215" y="528" width="70" height="16"/><rect x="405" y="528" width="40" height="16"/><rect x="525" y="528" width="90" height="16"/></g></g>
          <g transform="rotate(-1.5 430 590)"><rect x="175" y="572" width="500" height="56" fill="#fbfaf3"/><rect x="175" y="572" width="500" height="8" fill="#f2762e"/><rect x="175" y="614" width="500" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="205" y="590" width="70" height="16"/><rect x="395" y="590" width="40" height="16"/><rect x="515" y="590" width="90" height="16"/></g></g>
          <g transform="rotate(0.5 430 650)"><rect x="195" y="634" width="470" height="56" fill="#fbfaf3"/><rect x="195" y="634" width="470" height="8" fill="#f2762e"/><rect x="195" y="676" width="470" height="5" fill="#d0fa66"/><g fill="#1c1c1c"><rect x="225" y="652" width="70" height="16"/><rect x="415" y="652" width="40" height="16"/><rect x="535" y="652" width="90" height="16"/></g></g>
        </svg>
```
- Artwork A8 — Patreon line drawing:
```html
<svg viewBox="0 0 484 712" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Line drawing of an old monitor, keyboard and speakers joined by cables">
          <rect width="484" height="712" fill="#1c1c1c"/>
          <g fill="none" stroke="#fbfaf3" stroke-width="3" stroke-linejoin="round">
            <rect x="112" y="150" width="260" height="210" rx="22"/>
            <path d="M190 360 L170 410 H314 L294 360"/>
            <rect x="96" y="430" width="292" height="64" rx="6"/>
            <path d="M112 452 H372 M112 472 H372 M150 430 V494 M190 430 V494 M230 430 V494 M270 430 V494 M310 430 V494 M350 430 V494"/>
            <path d="M372 280 C440 300 440 420 410 520 S330 600 300 640"/>
            <path d="M112 300 C40 330 40 480 80 560"/>
            <rect x="34" y="560" width="120" height="110" rx="4"/><circle cx="94" cy="600" r="22"/><circle cx="94" cy="648" r="10"/>
            <rect x="270" y="610" width="170" height="70" rx="4"/><circle cx="304" cy="645" r="16"/><path d="M336 630 H420 M336 645 H420 M336 660 H400"/>
            <path d="M242 150 L242 70 M242 70 L212 40 M242 70 L272 40"/>
          </g>
          <rect x="136" y="172" width="212" height="164" rx="12" fill="#d0fa66"/>
          <g fill="#1c1c1c"><rect x="196" y="220" width="16" height="16"/><rect x="272" y="220" width="16" height="16"/><rect x="190" y="270" width="12" height="12"/><rect x="202" y="282" width="80" height="12"/><rect x="282" y="270" width="12" height="12"/></g>
        </svg>
```
- Artwork A9 — Patreon thumbnail 1 (aria-hidden):
```html
<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="#f2762e"/><rect x="10" y="10" width="28" height="6" fill="#1c1c1c"/><rect x="10" y="22" width="20" height="6" fill="#1c1c1c"/><rect x="30" y="30" width="8" height="8" fill="#d0fa66"/></svg>
```
- Artwork A10 — Patreon thumbnail 2 (aria-hidden):
```html
<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" fill="#e9e5db"/><circle cx="24" cy="24" r="14" fill="none" stroke="#1c1c1c" stroke-width="4"/><rect x="18" y="18" width="12" height="12" fill="#f2762e"/></svg>
```
- Artwork A11 — product — book:
```html
<svg viewBox="0 0 500 500" role="img" aria-label="Three orange copies of the art book fanned out">
            <rect width="500" height="500" fill="#e9e5db"/>
            <g transform="rotate(-9 250 250)"><rect x="130" y="95" width="230" height="310" fill="#c9561f"/></g>
            <g transform="rotate(-4 250 250)"><rect x="140" y="95" width="230" height="310" fill="#e0682a"/></g>
            <g transform="rotate(2 250 250)"><rect x="150" y="95" width="230" height="310" fill="#f2762e"/><rect x="172" y="120" width="186" height="34" fill="#1c1c1c"/><circle cx="265" cy="255" r="58" fill="none" stroke="#1c1c1c" stroke-width="12"/><rect x="235" y="225" width="60" height="60" fill="#d0fa66"/><rect x="172" y="360" width="80" height="20" fill="#1c1c1c"/></g>
          </svg>
```
- Artwork A12 — product — framed print:
```html
<svg viewBox="0 0 500 500" role="img" aria-label="A framed green print with black squares and a ring">
            <rect width="500" height="500" fill="#fbfaf3"/>
            <rect x="110" y="55" width="280" height="390" fill="#1c1c1c"/>
            <rect x="124" y="69" width="252" height="362" fill="#fbfaf3"/>
            <rect x="150" y="95" width="200" height="310" fill="#d0fa66"/>
            <rect x="175" y="125" width="150" height="150" fill="none" stroke="#1c1c1c" stroke-width="10"/>
            <rect x="205" y="155" width="90" height="90" fill="#1c1c1c"/>
            <circle cx="250" cy="200" r="22" fill="#f2762e"/>
            <rect x="175" y="305" width="150" height="12" fill="#1c1c1c"/><rect x="175" y="327" width="100" height="12" fill="#1c1c1c"/><rect x="175" y="365" width="30" height="20" fill="#1c1c1c"/>
          </svg>
```
- Artwork A13 — product — gold line print:
```html
<svg viewBox="0 0 500 500" role="img" aria-label="A dark framed print drawn in thin gold lines">
            <rect width="500" height="500" fill="#1c1c1c"/>
            <rect x="120" y="60" width="260" height="380" fill="#2c2c2c" stroke="#111111" stroke-width="10"/>
            <g fill="none" stroke="#c9a45c" stroke-width="3"><circle cx="250" cy="190" r="70"/><circle cx="250" cy="190" r="40"/><path d="M160 300 H340 M160 330 H340 M200 360 H300"/><rect x="190" y="130" width="120" height="120"/><path d="M180 120 L320 260 M320 120 L180 260"/></g>
          </svg>
```
- Artwork A14 — product — tee:
```html
<svg viewBox="0 0 500 500" role="img" aria-label="A black T-shirt with a green geometric print">
            <rect width="500" height="500" fill="#e9e5db"/>
            <path d="M185 70 Q250 105 315 70 L420 120 L385 210 L345 192 V430 H155 V192 L115 210 L80 120 Z" fill="#1c1c1c"/>
            <rect x="195" y="160" width="110" height="130" fill="#d0fa66"/>
            <polygon points="215,270 250,180 285,270" fill="#1c1c1c"/>
            <rect x="238" y="232" width="24" height="24" fill="#d0fa66"/>
            <rect x="210" y="300" width="80" height="8" fill="#fbfaf3"/>
          </svg>
```
- Artwork A15 — footer sticker collage:
```html
<svg viewBox="0 0 1420 473" role="img" aria-label="A collage of black stickers with green line patterns">
      <rect width="1420" height="473" fill="#d0fa66"/>
      <g stroke="#d0fa66" stroke-width="5" fill="#1c1c1c">
        <g transform="rotate(-12 170 130)"><rect x="30" y="40" width="290" height="170" rx="18"/><rect x="60" y="70" width="110" height="110" rx="6" fill="none"/><path d="M200 80 H290 M200 110 H290 M200 140 H260" fill="none"/></g>
        <circle cx="690" cy="120" r="150"/><circle cx="690" cy="120" r="110" fill="none"/><path d="M660 60 V170 M690 60 V170 M720 60 V170" fill="none" stroke-width="12"/>
        <g transform="rotate(8 1000 150)"><rect x="900" y="-20" width="210" height="320" rx="14"/><path d="M920 40 L1090 200 M920 100 L1090 260 M920 160 L1040 270" fill="none"/></g>
        <g transform="rotate(4 450 330)"><rect x="300" y="250" width="320" height="180" rx="20"/><circle cx="390" cy="340" r="36" fill="none"/><circle cx="530" cy="340" r="36" fill="none"/><rect x="420" y="320" width="80" height="40" fill="none"/></g>
        <g transform="rotate(-22 700 380)"><rect x="620" y="260" width="170" height="260" rx="10"/><rect x="645" y="285" width="120" height="60" fill="none"/><path d="M650 380 h20 m15 0 h20 m15 0 h20 M650 410 h20 m15 0 h20 m15 0 h20 M650 440 h20 m15 0 h20 m15 0 h20" fill="none"/></g>
        <polygon points="1120,473 1300,180 1420,380 1420,473"/>
        <path d="M1200 420 L1300 260 L1360 360" fill="none"/>
        <g transform="rotate(14 1320 90)"><rect x="1220" y="10" width="220" height="150" rx="12"/><path d="M1245 50 H1410 M1245 85 H1380 M1245 120 H1330" fill="none"/></g>
        <circle cx="160" cy="380" r="95"/><path d="M110 380 H210 M160 330 V430" fill="none"/><circle cx="160" cy="380" r="60" fill="none"/>
        <polygon points="860,300 940,300 900,360 960,360 840,470 880,385 830,385" stroke-width="4"/>
        <g transform="rotate(-6 1070 390)"><rect x="960" y="320" width="230" height="130" rx="65"/><path d="M1000 385 H1150" fill="none" stroke-width="8"/></g>
        <polygon points="560,20 585,75 645,80 600,118 615,175 560,145 505,175 520,118 475,80 535,75" stroke-width="4"/>
      </g>
    </svg>
```

20. Responsive Notes:
- Below `md` (768px): nav links, radio pill and cart hide and the Menu button opens the stacked panel; every grid becomes one column; the hero's third column, the Patreon latest-post column and the radio tips column hide; the hero h1 is 28.8px; the book title is 72px and the radio title 56px; the radio visual becomes `aspect-[0.9]` and only the Play control shows.
- Between `md` and `lg` the hero uses two columns (`md:grid-cols-[55%_1fr]`); the third column and the status panel appear from `lg`.
- Respect `prefers-reduced-motion` with the CSS in section 2; wrap the app in `<MotionConfig reducedMotion="user">` so the tile reveal is skipped too.

21. Design Constraints (do not deviate):
- Use only these colours: #d0fa66, #1c1c1c, #2c2c2c, #fbfaf3, #e9e5db, #e94736, #f2762e, #677483, #4caf50, #c9a45c (plus the darker book-cover oranges #c9561f / #e0682a and the frame #111111 inside the artworks). Neon green is the only large accent; orange appears only in artwork, tags and status dots.
- Do not add box-shadows anywhere; structure comes only from 1px `border-ink` / `border-ink2` lines and solid blocks.
- Do not add any max-width container or side margins inside the page (the only cap is the 1728px body); every block runs edge to edge with 10px gutters.
- Radii are only `rounded-[2px]` (tags, rows, cards, buttons), `rounded-full` (radio pill) and `rounded-[50%]` (dots). No other rounding.
- Use only font weight 400 in every family. Pixelify Sans is only for uppercase labels, buttons and display titles; body copy and the h1/h2 statements use Inter.
- No gradients other than the radio visual's bottom shade; no blur, glow or texture overlays.
- Photos are always monochrome overprints (`grayscale contrast-125 mix-blend-multiply` on a lime, orange or sand box); never show a full-colour photo.
- Do not add sections, badges, icons or copy that are not listed above.
