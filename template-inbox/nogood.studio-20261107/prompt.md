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
- Column 1 (`p-[10px] md:border-r border-ink`): a photo box `relative aspect-[0.73] overflow-hidden bg-sand` with the image `https://images.unsplash.com/photo-1635183783375-98e857771351?w=800&h=1100&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A hand sketching with a pencil", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`) and Artwork A1 placed `badge-spin absolute right-[9%] bottom-[30%] w-[17%] h-auto`.
- Column 2 (`flex flex-col lg:border-r border-ink`):
  - `<h1>` inside `p-[10px]`: "Drawings built from old machines, night radio and the open internet." (`text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px] max-w-[400px]`)
  - Paragraph pushed to the bottom (`mt-[40px] md:mt-auto p-[10px] text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`): "I'm Ines, drawing as Offkey from a small studio in Lisbon. The alias started in 2020 as a place to try things out and make work that actually felt like mine."
  - System log (`border-t border-ink`): header `px-[10px] pt-[10px] pb-[28px] font-pixel text-[16px] uppercase tracking-[0.8px]` reading "System log" followed by a blinking `_` (`.blink`, `aria-hidden`); then five rows `grid grid-cols-[96px_1fr] items-center gap-[10px] h-[32px] px-[10px] border-t border-ink`, label `font-pixel text-[12.8px] uppercase tracking-[0.8px]`, value link `text-right text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors truncate`: Project → "Signal Fair Poster" (`#work`); Product → "The Offkey Book" (`#book`); Extra → "Book press pack" (`#book`); Status → "Packed, signed, posted" (`#shop`); Patreon → "Phone Wallpaper / Nov '26" (`#patreon`).
- Column 3 (`hidden lg:flex flex-col`):
  - Now block `p-[10px] border-b border-ink`: label "Now" (`font-pixel text-[16px] uppercase tracking-[0.8px]`); paragraph `mt-[4px] text-[16px] leading-[24px]`: "I opened a Patreon and, as usual, it became my newest fixation. Commissions are slow, so I'm spending the month on" + link "The Offkey Book" (underlined, `#book`) + "."; then link "Read more" (`inline-block mt-[24px] text-[16px] underline underline-offset-[3px] hover:text-slate transition-colors`, `#patreon`).
  - Shop block `p-[10px] border-b border-ink`: label = link "Shop" (underlined) + "> Latest"; a link box `relative block mt-[10px] aspect-square bg-ember overflow-hidden` (`aria-label="The Offkey Book — €65"`) holding the photo `https://images.unsplash.com/photo-1693513190160-53065d2b982c?w=600&h=600&q=80&auto=format&fit=crop` (must be exactly this URL, alt "An old writing desk under framed sketches", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`); caption link "The Offkey Book — €65" (`inline-block mt-[8px] text-[16px] underline underline-offset-[3px]`).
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
  - Column 1 top: `aspect-[0.8] bg-ember`, photo `https://images.unsplash.com/photo-1484704849700-f032a568e944?w=920&h=1150&q=80&auto=format&fit=crop` (must be exactly this URL, alt "Vintage headphones on a desk", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`) — "Low Battery" / "Halcyon Audio" / "Ad campaign".
  - Column 1 bottom: `aspect-[0.67] bg-lime`, photo `https://images.unsplash.com/photo-1509281373149-e957c6296406?w=920&h=1373&q=80&auto=format&fit=crop` (must be exactly this URL, alt "An old television on a stool against a brick wall", same image classes) — "Copper Mine" / "Ferrous Radio" / "Event poster".
  - Column 2 top: `aspect-[0.84] bg-lime`, photo `https://images.unsplash.com/photo-1688039763740-9036cb5d566e?w=920&h=1095&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A studio microphone lit up at night", same image classes) — "Night Shift" / "Grainline" / "Editorial".
  - Column 2 bottom: `aspect-[0.67] bg-ember`, photo `https://images.unsplash.com/photo-1676630444903-163fe485c5d1?w=920&h=1373&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A repairer soldering a circuit board under a magnifier", same image classes) — "Repair Shop" / "Openbench" / "Illustration".
  - Column 3 top: `aspect-[0.67] bg-ember`, photo `https://images.unsplash.com/photo-1764151825324-4be510cd1e0f?w=920&h=1373&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A radio mast rising out of the haze", same image classes) — "Signal Fair 5" / "Fairground Co." / "Event poster".
  - Column 3 bottom: `aspect-[0.84] bg-sand`, photo `https://images.unsplash.com/photo-1581090465980-58ea88b43443?w=920&h=1095&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A soldering iron tip with a wisp of smoke", same image classes) — "Solder Sunday" / "Wirehouse" / "Illustration".

11. The Book (`<div id="book">`, 871px tall at 1440px):
- Container: `flex flex-col md:flex-row bg-ink text-cream` (a flex row with unequal columns, not a grid).
- Animation: the picture box swaps the two photos (`.slide-a` and `.slide-b`) every 4s with `steps(1)`; no scroll reveal. Hover: button background → lime.
- Left `md:w-[39.5%] flex flex-col p-[10px] pb-[24px] md:pb-[10px] md:border-r border-ink2`:
  - `<h1 class="keep font-display text-[72px] leading-[64.8px] md:text-[88px] md:leading-[79.2px] uppercase text-lime">` "The Offkey Book"
  - Paragraph `mt-[64px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`: "A self-published art book collecting five years of commissions and personal work, with notes on the ideas and machines behind each piece."
  - Row `mt-[24px] grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2 font-pixel text-[16px] uppercase tracking-[0.8px]`: "Collector's edition" | "Sold out" (`text-right`).
  - Row `grid grid-cols-2 gap-[10px] py-[8px] border-t border-ink2`: "The Offkey Book" (`text-[16px]`) | "€65" (`text-right font-pixel text-[16px]`).
  - Row `grid grid-cols-2 gap-[10px] pb-[10px] font-mono text-[12px]`: "Signed & numbered — 61 / 300 left" | "+ shipping" (`text-right`).
  - Button link `flex items-center justify-center h-[30px] rounded-[2px] bg-cream text-ink font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-lime transition-colors`: "Reserve a copy" (`#shop`).
- Right `flex-1 p-[10px]`: box `relative aspect-square overflow-hidden bg-ink2` holding `<div class="slide-a absolute inset-0 bg-lime">` with the photo `https://images.unsplash.com/photo-1456456496250-d5e7c0a9b44d?w=1200&h=1200&q=80&auto=format&fit=crop` (must be exactly this URL, alt "Pulling a screen print by hand", `w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`) and `<div class="slide-b absolute inset-0 bg-ember">` with the photo `https://images.unsplash.com/photo-1670830977838-d56c4af8e97e?w=1200&h=1200&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A desk under a wall of animal sketches", `w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`).

12. The Patreon Block (`<section id="patreon">`, 732px tall at 1440px):
- Container: `grid md:grid-cols-[40%_35%_1fr] border-y border-ink` (cream page background shows through).
- Animation: no reveal; hover on the latest-post card zooms its photo (`transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]`); button hover background → slate.
- Left `flex flex-col p-[10px] md:border-r border-ink`:
  - `<h1 class="text-[28.8px] leading-[28.8px] md:text-[48px] md:leading-[48px] tracking-[-0.48px]">` "Back Offkey on" + link "Patreon" (`underline underline-offset-[4px] hover:text-slate transition-colors`) + "and help me draw more of my own work."
  - Paragraph `mt-[32px] md:mt-auto text-[16px] leading-[24px] md:text-[20.8px] md:leading-[30.4px] tracking-[-0.16px]`: link "Patreon" (underlined) + "is where I post sketches, process notes and the long story behind each piece, plus the odd rant about the gadgets I can't stop drawing."
  - Button link `mt-[16px] flex items-center justify-center h-[30px] rounded-[2px] bg-ink text-cream font-pixel text-[16px] uppercase tracking-[0.8px] hover:bg-slate transition-colors`: "Join on Patreon".
- Middle `p-[10px] md:border-r border-ink`: box `relative aspect-[0.68] bg-sand overflow-hidden` holding the photo `https://images.unsplash.com/photo-1593472807861-5bb884af28f6?w=900&h=1324&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A pencil portrait drawing in a sketchbook", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`).
- Right `hidden md:flex flex-col gap-[10px] p-[10px]`:
  - Label "Latest on Patreon" (`font-pixel text-[16px] uppercase tracking-[0.8px]`).
  - Card link `group block border border-ink rounded-[2px] p-[10px]`: photo box `relative aspect-[1.67] overflow-hidden bg-lime` with `https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=680&h=408&q=80&auto=format&fit=crop` (must be exactly this URL, alt "A cassette tape with loose ribbon on orange", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply` + the hover zoom classes); then `block mt-[18px] text-[16px] underline underline-offset-[3px]` "Phone Wallpaper / November '26"; `block mt-[18px] text-[15px] leading-[24px]` "One of the last pieces from The Offkey Book, reworked as a bright phone wallpaper and a dark desktop version."; `block mt-[18px] font-mono text-[12px]` "02/11/2026".
  - Two row links `flex items-center gap-[12px] border border-ink rounded-[2px] p-[10px]`, each with a 48px photo thumbnail (`https://images.unsplash.com/photo-1501618669935-18b6ecb13d6d?w=96&h=96&q=80&auto=format&fit=crop` and `https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=96&h=96&q=80&auto=format&fit=crop`, `alt=""`, `size-[48px] shrink-0 object-cover grayscale contrast-125`), an underlined title `text-[16px]` and a date `font-mono text-[12px] mt-[4px]`: "The Monthly Notes / October '26" — "30/10/2026"; "Hello from Offkey Patreon" — "27/10/2026".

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
  - Photo `https://images.unsplash.com/photo-1633294666093-ab54f43a947a?w=1600&h=900&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.5&fp-y=0.8` (must be exactly this URL, alt "A wall stacked with vintage radios", `absolute inset-0 w-full h-full object-cover grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`).
  - Bottom shade `absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-[#1c1c1c]/70 to-transparent`.
  - Player window `absolute left-[12px] top-[12px] md:left-[24px] md:top-[24px] w-[calc(100%-24px)] md:w-[340px] bg-ink text-cream border border-cream`: title bar `flex items-center justify-between h-[26px] px-[10px] border-b border-cream font-pixel text-[12.8px] uppercase tracking-[0.8px]` with `<span class="flex-1">Offkey radio</span>` and a blinking 6px `bg-signal` dot + "On air"; body `p-[10px] font-mono text-[12px] leading-[18px]`: "Now playing" (`uppercase`), "Low Tide Club — Slow Static" (`text-lime`), progress track `mt-[10px] h-[6px] bg-ink2` with fill `h-full w-[38%] bg-lime`, "01:42 / 04:31" (`mt-[6px]`).
  - Controls `absolute left-[12px] right-[12px] bottom-[12px] md:left-[24px] md:right-auto md:bottom-[24px] flex gap-[2px]`, four cells `md:w-[160px] h-[44px] grid place-items-center bg-ink font-pixel text-[13px] uppercase tracking-[0.8px]`, each with an inner `inline-flex items-center gap-[8px]`: button lucide `SkipBack size={16}` + "Prev" (`hidden md:grid`, `text-cream hover:text-lime transition-colors`); button lucide `Play size={16}` + "Play" (`flex-1 md:flex-none`, visible at every width); button lucide `SkipForward size={16}` + "Next" (`hidden md:grid`); span `hidden md:grid text-lime` with a blinking 8px `bg-signal` dot + "Live".

15. The Shop Marquee (`<div aria-hidden="true">`, 77px):
- Container: `h-[77px] overflow-hidden bg-cream border-b border-ink flex items-center`
- Animation: `.marquee-track` with `--dur: 20s`.
- Content: two identical `<ul class="flex shrink-0 items-center gap-[56px] pr-[56px] font-display text-[56px] leading-none uppercase whitespace-nowrap">`, each repeating "Shop Offkey goods" three times.

16. The Shop (`<div id="shop">`, 1072px tall at 1440px):
- Container: `flex flex-col md:flex-row border-b border-ink`
- Animation: no reveal; hover zooms each product photo (`transition-transform duration-[400ms] ease-in-out group-hover:scale-[1.03]`).
- Left `md:w-[30%] p-[10px] md:border-r border-ink`: sticky paragraph `md:sticky md:top-[10px] text-[28px] leading-[32px] md:text-[32px] md:leading-[35.2px] tracking-[-0.32px]`: "Small batches, printed nearby. Packed by hand and posted from the Lisbon studio."
- Right `flex-1 grid grid-cols-1 sm:grid-cols-2 gap-[10px] p-[10px]`: four `group block` links, each a square box `aspect-square overflow-hidden` (backgrounds `bg-sand`, `bg-lime`, `bg-ember`, `bg-sand`) holding a photo (`w-full h-full object-cover grayscale contrast-125 mix-blend-multiply` + the hover zoom classes, `loading="lazy"`), and a caption `block mt-[8px] font-pixel text-[16px] uppercase tracking-[0.8px] underline underline-offset-[3px]`:
  - photo `https://images.unsplash.com/photo-1483546416237-76fd26bbcdd1?w=1000&h=1000&q=80&auto=format&fit=crop` (alt "A sketchbook and pencil on a wooden table") — "The Offkey Book — €65"
  - photo `https://images.unsplash.com/photo-1452457005517-a0dd81caca2a?w=1000&h=1000&q=80&auto=format&fit=crop` (alt "Two framed prints on a white wall") — "Night Market Print — 50x70cm — €110"
  - photo `https://images.unsplash.com/photo-1558882224-dda166733046?w=1000&h=1000&q=80&auto=format&fit=crop` (alt "A framed grid of yellow artworks") — "Gold Line Print — 50x70cm — Sold out"
  - photo `https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?w=1000&h=1000&q=80&auto=format&fit=crop` (alt "A plain black T-shirt") — "Repair Club Tee — Black — €32"

17. The Footer (`<footer>`, about 850px tall at 1440px):
- Container: `bg-lime`
- Animation: none (link hover colour only).
- Collage `p-[10px]` holding the photo `https://images.unsplash.com/photo-1436918898788-ebce04d38e46?w=2840&h=946&q=80&auto=format&fit=crop` (alt "Wooden letterpress type spread across a table", `width=1420 height=473`, `block w-full h-auto grayscale contrast-125 mix-blend-multiply`, `loading="lazy"`) so it prints lime on the footer.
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
  "A hand sketching with a pencil": "握着铅笔画速写的手",
  "An old writing desk under framed sketches": "挂满装框速写的老式书桌",
  "Vintage headphones on a desk": "桌上的复古耳机",
  "An old television on a stool against a brick wall": "砖墙前小凳上的老电视",
  "A studio microphone lit up at night": "夜里亮着灯的录音棚话筒",
  "A repairer soldering a circuit board under a magnifier": "戴着放大镜焊电路板的维修师",
  "A radio mast rising out of the haze": "从薄雾里升起的广播塔",
  "A soldering iron tip with a wisp of smoke": "冒着细烟的电烙铁头",
  "Pulling a screen print by hand": "手工刷丝网印刷",
  "A desk under a wall of animal sketches": "贴满动物速写的墙下的工作台",
  "A pencil portrait drawing in a sketchbook": "速写本里的铅笔肖像",
  "A cassette tape with loose ribbon on orange": "橙色背景上散开磁带的卡带",
  "A wall stacked with vintage radios": "堆满一整面墙的老收音机",
  "A sketchbook and pencil on a wooden table": "木桌上的速写本和铅笔",
  "Two framed prints on a white wall": "白墙上的两幅装框画",
  "A framed grid of yellow artworks": "装框的黄色格子装饰画",
  "A plain black T-shirt": "一件黑色 T 恤",
  "Wooden letterpress type spread across a table": "摊满桌面的木活字"
}
```

19. Logo and sticker SVGs (paste exactly; every other image slot is a real Unsplash photo given in its section, all shown black and white through `grayscale contrast-125`, and multiplied onto the lime / orange / sand box behind it except the Patreon thumbnails; add the classes given in each section and keep `role="img"` with the `aria-label` passed through `t()`):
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

20. Responsive Notes:
- Below `md` (768px): nav links, radio pill and cart hide and the Menu button opens the stacked panel; every grid becomes one column; the hero's third column, the Patreon latest-post column and the radio tips column hide; the hero h1 is 28.8px; the book title is 72px and the radio title 56px; the radio visual becomes `aspect-[0.9]` and only the Play control shows.
- Between `md` and `lg` the hero uses two columns (`md:grid-cols-[55%_1fr]`); the third column and the status panel appear from `lg`.
- Respect `prefers-reduced-motion` with the CSS in section 2; wrap the app in `<MotionConfig reducedMotion="user">` so the tile reveal is skipped too.

21. Design Constraints (do not deviate):
- Use only these colours: #d0fa66, #1c1c1c, #2c2c2c, #fbfaf3, #e9e5db, #e94736, #f2762e, #677483, #4caf50, #c9a45c. Neon green is the only large accent; orange appears only as a photo duotone, tags and status dots.
- Do not add box-shadows anywhere; structure comes only from 1px `border-ink` / `border-ink2` lines and solid blocks.
- Do not add any max-width container or side margins inside the page (the only cap is the 1728px body); every block runs edge to edge with 10px gutters.
- Radii are only `rounded-[2px]` (tags, rows, cards, buttons), `rounded-full` (radio pill) and `rounded-[50%]` (dots). No other rounding.
- Use only font weight 400 in every family. Pixelify Sans is only for uppercase labels, buttons and display titles; body copy and the h1/h2 statements use Inter.
- No gradients other than the radio visual's bottom shade; no blur, glow or texture overlays.
- Photos are always monochrome overprints (`grayscale contrast-125 mix-blend-multiply` on a lime, orange or sand box); never show a full-colour photo.
- Do not add sections, badges, icons or copy that are not listed above.
