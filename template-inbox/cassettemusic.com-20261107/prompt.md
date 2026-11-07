Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a black music-curation studio site with a giant yellow wordmark, a pinned pill menu, collage blocks, five colour service bands and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=DM+Mono:wght@400&family=DM+Sans:wght@400;700&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "DM Sans", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-display: "Archivo", "Noto Sans SC", sans-serif;
  --color-ink: #19181a;
  --color-cream: #f5f4f0;
  --color-sand: #d9d7ce;
  --color-line: #272727;
  --color-yellow: #f0e226;
  --color-blue: #2896f3;
  --color-pink: #fac4f0;
  --color-tangerine: #ff8461;
  --color-green: #0db55b;
}
html { background: #19181a; color: #f5f4f0; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3 !important; }
.font-display { font-stretch: 125%; }
```

2. Custom CSS Effects:
Add this exact CSS. `.grain` lays dark film specks over light fills (yellow, the bands, the photos), `.dust` lays faint light specks over the black layers, `.halftone` is a 4px dot screen for the collage photos, `.torn-right` / `.torn-paper` cut ripped-paper edges, `.ruled-red` / `.ruled-blue` are lined-paper scraps, `.rings` is the record-groove backdrop of the contact block, `.spin-left` turns the asterisk logo, `.eq-col` steps each equaliser column between 1 and 6 visible bars, `.lang-btn` styles the language switch.
```css
.grain { position: relative; isolation: isolate; }
.grain::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 1; opacity: 0.45; mix-blend-mode: multiply;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.7 -0.6'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.dust::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: 0.18;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='d'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 2.2 -1.55'/></filter><rect width='100%' height='100%' filter='url(%23d)'/></svg>"); }
.halftone { background-image: radial-gradient(rgba(25, 24, 26, 0.5) 1px, transparent 1.5px); background-size: 4px 4px; }
.torn-right { clip-path: polygon(0 0, 100% 0, 96% 7%, 99% 14%, 95% 23%, 98% 31%, 93% 42%, 97% 53%, 92% 63%, 96% 74%, 91% 86%, 95% 100%, 0 100%); }
.torn-paper { clip-path: polygon(0 6%, 18% 0, 41% 5%, 63% 1%, 100% 4%, 97% 34%, 100% 61%, 96% 100%, 70% 95%, 44% 100%, 21% 94%, 0 98%, 3% 62%, 0 31%); }
.ruled-red { background-color: #f5f4f0; background-image: repeating-linear-gradient(180deg, transparent 0 9px, #ff8461 9px 11px); }
.ruled-blue { background-color: #f5f4f0; background-image: repeating-linear-gradient(90deg, transparent 0 7px, #2896f3 7px 8px); }
.rings { background-image: repeating-radial-gradient(circle at 50% 44%, rgba(245, 244, 240, 0.035) 0 70px, transparent 70px 140px); }
.vertical { writing-mode: vertical-rl; }
@keyframes rotate-left { to { transform: rotate(-360deg); } }
.spin-left { animation: rotate-left 8s linear infinite; }
.eq-col { clip-path: inset(52.7% 0 0 0); animation: eq-a 2.4s steps(1) infinite; }
@keyframes eq-a { 0% { clip-path: inset(52.7% 0 0 0); } 25% { clip-path: inset(17.6% 0 0 0); } 50% { clip-path: inset(35.1% 0 0 0); } 75% { clip-path: inset(0 0 0 0); } }
@keyframes eq-b { 0% { clip-path: inset(17.6% 0 0 0); } 25% { clip-path: inset(52.7% 0 0 0); } 50% { clip-path: inset(0 0 0 0); } 75% { clip-path: inset(35.1% 0 0 0); } }
@keyframes eq-c { 0% { clip-path: inset(35.1% 0 0 0); } 25% { clip-path: inset(0 0 0 0); } 50% { clip-path: inset(70.2% 0 0 0); } 75% { clip-path: inset(17.6% 0 0 0); } }
.eq-b { animation-name: eq-b; animation-duration: 2s; }
.eq-c { animation-name: eq-c; animation-duration: 2.8s; }
.lang-btn { height: 24px; padding: 0 9px; border-radius: 100vh; border: 1px solid #f0e226; background: transparent; color: #f0e226;
  font: 400 12.5px/1 "DM Mono", "Noto Sans SC", monospace; text-transform: uppercase; cursor: pointer; transition: background-color 0.2s ease, color 0.2s ease; }
.lang-btn[aria-pressed="true"] { background: #f0e226; color: #000000; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Body classes: `bg-ink text-cream font-sans`. Wrap everything in one `<div class="relative">` (no `<main>` max-width; every block is full-bleed at 1440px).
- Order inside the wrapper: Pinned Menu (desktop only, absolutely positioned), Hero, About, Clients, Team, Services, Contact footer.
- Every pill in the site uses `rounded-[100vh]` (never `rounded-full`), and all small text is `font-mono text-[12.5px] leading-[16.25px] uppercase`.
- Pill styles used below:
  - Yellow pill: `inline-flex items-center h-[32px] px-[13px] rounded-[100vh] bg-yellow text-black font-mono text-[12.5px] uppercase transition-colors duration-200 hover:bg-line hover:text-yellow`
  - Outline pill: `inline-flex items-center gap-[8px] h-[37px] px-[13px] rounded-[100vh] border border-yellow bg-yellow/0 text-yellow font-mono text-[12.5px] uppercase transition-colors duration-200 hover:bg-yellow hover:text-black` followed by lucide `ArrowUpRight size={14}`.
  - Section tag: a `w-fit font-mono text-[12.5px] leading-[24px] uppercase` box holding two stacked `<span class="block w-fit bg-cream text-ink px-[5px]">` lines.
- Logo mark (asterisk), used in the menu at 66px and on mobile at 48px, must be exactly this SVG with class `spin-left block`:
  `<svg width="66" height="66" viewBox="0 0 64 64"><g fill="currentColor"><rect x="25" y="1" width="14" height="62" rx="7"/><rect x="25" y="1" width="14" height="62" rx="7" transform="rotate(60 32 32)"/><rect x="25" y="1" width="14" height="62" rx="7" transform="rotate(120 32 32)"/></g><circle cx="32" cy="32" r="4.5" fill="#19181a"/></svg>`
- Wordmark (used in the hero and the footer, wrapped in `<div class="relative z-[2] text-yellow" role="img" aria-label="Spindle">`), must be exactly this SVG:
  `<svg class="block w-full h-auto" viewBox="0 0 1402 126"><text x="0" y="123" textLength="1402" lengthAdjust="spacingAndGlyphs" fill="currentColor" style="font-family: Archivo, sans-serif; font-weight: 900; font-stretch: 125%; font-size: 172px;">SPINDLE</text></svg>`
- No scroll-reveal animations anywhere. The only motion is the rotating asterisk, the stepping equaliser, the sticky menu and sticky section tags, and 200ms colour transitions on pills and links.

4. The Pinned Menu (`hidden md:block`):
- Container: `absolute left-[19.2px] top-[24.17vw] bottom-0 w-[420px] z-40 pointer-events-none`; inside it `<nav aria-label="Main" class="sticky top-[24px] flex items-start gap-[32px] pointer-events-auto">`, so the menu starts level with the hero headline and then stays pinned 24px from the top for the whole page.
- Animation: asterisk `.spin-left` (8s linear, counter-clockwise, infinite). No enter animation. Hover: yellow pills switch to `bg-line text-yellow`.
- Content: link `#top` (`aria-label="Spindle home"`, `block text-yellow`) holding the 66px asterisk; then a column with
  - `<div class="flex flex-wrap gap-[8px] w-[250px]">` of six yellow pills: About (`#about`), Clients (`#clients`), Team (`#team`), Services (`#services`), Contact (`#contact`), Ethos (`#about`) — they wrap into two rows of three.
  - Language switch `<div role="group" aria-label="Language" class="mt-[10px] flex gap-[6px]">` with `<button type="button" data-lang="en" class="lang-btn">EN</button>` and `<button type="button" data-lang="zh" class="lang-btn">中文</button>`.

5. The Hero (`<section id="top">`, 900px tall at 1440):
- Container: `grain relative flex flex-col h-[844px] md:h-screen md:min-h-[760px] px-[19.2px] pt-[19.2px] pb-[19.2px] bg-ink text-left md:text-right`
- Animation: no enter animation; the equaliser steps (`.eq-col`).
- Content, top to bottom:
  - The wordmark (section 3).
  - City row `relative z-[2] mt-[8px] flex justify-between max-w-[calc(100vw-38.4px)] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream`: Chicago, Miami, Berlin, Tokyo.
  - Mobile menu row (`md:hidden relative z-[3] mt-[178px] flex items-center justify-between`): the 48px asterisk link on the left; on the right `flex items-center gap-[8px]` with the same language group (without `mt-[10px]`) and `<button aria-label="Open menu" aria-expanded>` "Menu" styled as the yellow pill but `h-[48px] px-[22px]`. It toggles a panel directly below (`md:hidden relative z-[3] mt-[12px] flex flex-wrap justify-end gap-[8px]`, hidden until opened) holding the six yellow pills without hover classes; tapping a pill closes it.
  - `<h1 class="relative z-[2] mt-[36px] md:mt-[12.36vw] md:ml-auto text-[46.8px] leading-[0.9] md:text-[60.48px] md:leading-[1.2] tracking-[-0.3px]">` "Music that sounds like you."
  - Equaliser `relative z-[2] mt-auto grid grid-cols-8 gap-x-[8px] md:gap-x-[1.458vw] items-end h-[80px] md:h-[min(17vw,calc(100vh-134px-21.4vw))] max-w-[calc(100vw-38.4px)]` (`aria-hidden`): eight columns `eq-col h-full flex flex-col justify-end gap-[4px] md:gap-[0.903vw]`, each holding six bars `block flex-1 bg-yellow`. Column classes and inline `animation-delay`: 1 `eq-col` -0.4s; 2 `eq-col eq-b` -1.1s; 3 `eq-col eq-c` -0.2s; 4 `eq-col` -1.6s; 5 `eq-col eq-b` -0.6s; 6 `eq-col eq-c` -2.1s; 7 `eq-col` -1.3s; 8 `eq-col eq-b` -0.9s.

6. The About block (`<section id="about">`, about 993px tall at 1440):
- Container: `relative bg-ink md:min-h-[993px]`
- Animation: none; the tag is `md:sticky md:top-[24px]`. Hover only on the pill.
- Text column (first child): `relative z-10 px-[20px] pt-[684px] pb-[72px] md:ml-[51%] md:pl-0 md:pr-[19.2px] md:pt-[24px] md:pb-[120px]`, everything inside one wrapper `<div>`:
  - Tag `md:sticky md:top-[24px] z-10`: "About Spindle" / "A sound curation studio".
  - `<h2 class="mt-[56px] md:mt-[64px] text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2] md:w-[480px]">` "Spindle tunes how brands are heard and remembered."
  - `<div class="mt-[40px] md:w-[475px] space-y-[16.25px] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream">` with five `<p>`: "Playlists play it safe. We play it on purpose." / "As a sound curation studio, our hand-built mixes give rooms a pulse. They set the pace, frame the moments that matter, and make places easy to remember." / "Every set we build is picked by people, not feeds, to shift the mood and lift the visit. Our team spans three continents and brings years of work in records, hotels, interiors and brand strategy." / "That holds for any kind of room. Lobbies, dining rooms, flagship stores, spas, co-working floors, private clubs and more. We treat sound as a load-bearing part of how a space tells its story." / "Because it is not only about how the music sounds — it is about what the room becomes."
  - Yellow pill "Why we listen" (`#services`) with `mt-[44px]`.
- Collage layer (second child, `aria-hidden`): `absolute inset-x-0 top-0 h-[660px] grid grid-cols-[66px_1fr] md:block md:inset-0 md:h-auto overflow-hidden pointer-events-none`, holding these absolutely placed pieces:
  - Sky block `absolute left-0 top-0 w-full md:w-[37%] h-[300px] md:h-[432px] bg-blue overflow-hidden`: image `https://picsum.photos/id/38/1100/880` (must be exactly this URL, `alt=""`, `absolute inset-0 w-full h-full object-cover grayscale contrast-[1.1] mix-blend-multiply`) and the cassette SVG `absolute left-[27%] top-[30%] w-[46%] h-auto -rotate-[5deg]`, exactly: `<svg viewBox="0 0 240 150"><rect x="4" y="4" width="232" height="142" rx="10" fill="rgba(245,244,240,0.32)" stroke="#f5f4f0" stroke-width="3"/><rect x="18" y="16" width="204" height="22" rx="3" fill="rgba(245,244,240,0.5)"/><rect x="40" y="46" width="160" height="56" rx="28" fill="rgba(25,24,26,0.18)" stroke="#f5f4f0" stroke-width="2"/><circle cx="76" cy="74" r="24" fill="#19181a"/><circle cx="76" cy="74" r="10" fill="#f5f4f0"/><circle cx="76" cy="74" r="4" fill="#2896f3"/><circle cx="164" cy="74" r="24" fill="#19181a"/><circle cx="164" cy="74" r="10" fill="#f5f4f0"/><circle cx="164" cy="74" r="4" fill="#2896f3"/><path d="M62 146 L78 120 H162 L178 146" fill="rgba(245,244,240,0.25)" stroke="#f5f4f0" stroke-width="3"/><circle cx="96" cy="134" r="4" fill="#f5f4f0"/><circle cx="144" cy="134" r="4" fill="#f5f4f0"/></svg>`
  - Green tab `absolute left-0 top-[230px] md:top-[342px] w-[66px] md:w-[86px] h-[95px] bg-green`.
  - Yellow strip `grain absolute left-0 top-[325px] md:top-[437px] bottom-0 w-[66px] md:w-[86px] bg-yellow overflow-hidden` with `<span class="vertical absolute left-[2px] md:left-[6px] top-[30px] font-display font-black text-[60px] md:text-[76px] leading-none text-black">SIDE A</span>`.
  - Pink block `grain torn-right absolute left-[66px] md:left-[86px] top-[300px] md:top-[432px] w-[230px] md:w-[298px] h-[240px] md:h-[293px] bg-pink overflow-hidden`: a `absolute inset-0 bg-cover bg-center grayscale contrast-125 mix-blend-multiply opacity-80` div with `background-image: url('https://picsum.photos/id/158/600/600')` (must be exactly this URL), a `halftone absolute inset-0` div, and a disc `absolute right-[-36px] top-[34px] size-[150px] md:size-[176px] rounded-[100vh] bg-ink flex items-center justify-center` holding "B" (`font-display font-black text-[84px] md:text-[100px] leading-none text-pink`).
  - Paper scrap `torn-paper ruled-red absolute left-[34px] md:left-[44px] top-[290px] md:top-[412px] w-[64px] md:w-[76px] h-[48px] md:h-[56px] -rotate-[12deg]`.

7. The Clients block (`<section id="clients">`, about 1053px at 1440):
- Container: `relative pb-[60px] md:pb-[192px]`
- Animation: none. No hover on logos.
- Content:
  - Backdrop `dust absolute inset-0 bg-black opacity-50` (`aria-hidden`).
  - Tag row `relative h-[144px] md:h-[130px] px-[20px] pt-[24px] md:pl-[51%] md:pr-[19.2px]` with tag "Our" / "Clients".
  - `<div class="relative px-[20px] pt-[20px] md:px-[32px] md:pt-[54px]">` with `<h2 class="text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2]">` "Trusted by brands that know every note counts."
  - Logo grid `relative mt-[32px] grid grid-cols-1 md:grid-cols-4 border-t border-line text-cream`: 16 cells `h-[126px] md:h-[150px] flex items-center justify-center border-b md:border-r border-line` (cells 4, 8, 12, 16 have no `md:border-r`). Each holds a typographic wordmark of a fictional client (keep them in English):
    1. "Harbor / & Pine / Partners" (`font-sans font-bold text-[20px] leading-[0.95] text-left`, three lines)
    2. "The Saltmarsh" (`font-sans italic text-[24px] tracking-[-0.5px]`) over "est. 1931" (`font-mono text-[8px] tracking-[2px] uppercase`)
    3. "VELARO" (`font-display font-black text-[22px] tracking-[2px]`) over "resorts & casinos" (`font-mono text-[8px] tracking-[3px] uppercase`)
    4. "Otis Lane" + boxed "Kitchens" (`<b class="px-[4px] border border-cream">`, line `font-sans text-[16px] tracking-[3px] uppercase`) over "· dining rooms ·" (`mt-[4px] font-mono text-[8px] tracking-[4px] uppercase`)
    5. "Northgate" (`font-sans text-[30px] italic font-bold tracking-[-1px]`)
    6. "BELLWETHER·HOTELS·GROUP" built as `<span class="flex gap-x-[6px] w-[300px] md:w-[230px] justify-center font-sans text-[13px] uppercase" aria-label="Bellwether Hotels Group">` with one `<i class="not-italic">` per character (23 characters, the two "·" included)
    7. A `size-[64px] border border-cream font-display font-black text-[26px] leading-[64px] text-center` box "41" over "Floor 41 kitchen group" (`mt-[4px] font-mono text-[8px] uppercase`)
    8. "Copperleaf" (`font-sans font-bold text-[22px] leading-none`) over "eats & drinks" (`font-sans italic text-[15px]`)
    9. "⌂" (`font-display font-black text-[20px]`) over "Driftwood" + bold "Camps" (`font-sans text-[17px] tracking-[1px] uppercase`)
    10. "||A" (`font-bold text-[22px]`) over "Atlas Lodging" (`font-sans text-[18px] tracking-[3px] uppercase`)
    11. "Greyfield" (`font-sans text-[38px] tracking-[-1.5px]`)
    12. "bramble made" (`font-sans font-bold text-[24px] tracking-[-0.5px] lowercase`)
    13. bold "≡" + "Linden Tower" (`font-sans text-[17px] tracking-[1px] uppercase`)
    14. "Corso / Swim / Club" (`font-display font-black text-[17px] leading-[1] uppercase`, three lines)
    15. "TDW" (`font-display font-black italic text-[34px] tracking-[-1px]`)
    16. "Ridgeway" (`font-sans text-[22px] tracking-[3px] uppercase`) over "realty trust" (`font-mono text-[8px] tracking-[3px] uppercase`)

8. The Team block (`<section id="team">`, about 1490px at 1440):
- Container: `relative`
- Animation: none; the portrait is `md:sticky md:top-0` and the tag `md:sticky md:top-[24px]`. Hover only on the email link (`hover:text-yellow transition-colors duration-200`).
- Backdrop `dust absolute inset-0 bg-black opacity-50` (`aria-hidden`).
- Portrait column `relative md:absolute md:left-0 md:top-0 md:bottom-0 md:w-[41%]` holding the collage `grain md:sticky md:top-0 relative w-full aspect-square overflow-hidden bg-cream` (`aria-hidden`):
  - Image `https://picsum.photos/id/1027/1200/1200` (must be exactly this URL, `alt=""`, `loading="lazy"`, `absolute inset-0 w-full h-full object-cover grayscale contrast-[1.15]`) and `halftone absolute inset-0 opacity-60`.
  - Five yellow print blocks `absolute bg-yellow mix-blend-multiply`: `left-[12%] top-[32%] w-[25%] h-[7%]`, `left-[12%] top-[42%] w-[14%] h-[7%]`, `left-[40%] top-[42%] w-[26%] h-[7%]`, `left-[12%] top-[52%] w-[25%] h-[7%]`, `left-[46%] top-[56%] w-[30%] h-[9%]`.
  - Blue strip `absolute left-[20%] top-[26%] w-[11%] h-[52%] bg-blue overflow-hidden` with `<span class="vertical absolute left-[8%] top-[6%] font-display font-black text-[clamp(28px,4vw,58px)] leading-none text-black">MARA</span>`.
  - Paper strip `torn-paper ruled-blue absolute left-[10%] top-[38%] w-[8%] h-[58%] -rotate-[6deg]`.
  - Brush stroke `absolute left-0 bottom-[4%] w-full h-auto`, exactly: `<svg viewBox="0 0 590 150"><path d="M8 140 C 60 110, 110 86, 170 92 C 150 112, 132 124, 120 140 C 200 96, 270 74, 330 80 C 310 98, 296 110, 288 124 C 380 84, 470 64, 570 60 L 566 74 C 480 82, 410 100, 330 132 C 344 112, 356 100, 368 92 C 300 96, 230 116, 150 146 C 160 128, 170 116, 182 106 C 120 108, 70 126, 14 150 Z" fill="#f5f4f0"/></svg>`
- Text column `relative px-[20px] pt-[40px] pb-[80px] md:ml-[51%] md:pl-0 md:pr-[32px] md:pt-[24px] md:pb-[128px]`:
  - Tag `md:sticky md:top-[24px] z-10`: "Our" / "Team".
  - `<h2 class="mt-[56px] md:mt-[64px] text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2] md:w-[480px]">` "Crate diggers, brand builders and room tuners. The right ears for every room."
  - Group label `mt-[44px] pb-[10px] border-b border-line font-sans text-[15px] uppercase`: "Team".
  - Founder row `grid md:grid-cols-[349px_1fr] gap-y-[12px] py-[14px] border-b border-line`: left — `flex items-center gap-[10px] font-sans text-[15px]` with a `size-[22px] rounded-[100vh] bg-yellow text-black` circle holding lucide `ArrowDown size={14} strokeWidth={2.5}` and "Mara Ellison", then link "mara@spindle.example" (`block mt-[14px] ml-[32px] font-mono text-[12.5px] uppercase`); right — "Founder & Managing Director" (`font-sans text-[15px] text-sand`) and the bio (`mt-[14px] font-mono text-[12.5px] leading-[16.25px] uppercase text-sand`): "Mara has spent twenty years working out how music moves through a room. Before founding Spindle she ran brand partnerships for boutique hotel groups, late-night restaurants and members' clubs on two coasts. A former radio host and lifelong crate digger, she started her first background-music venture in 2011 and later sold it to a European audio firm, where she led North American operations for six years. In 2020 she started Spindle to build the studio she always wanted to hire — one that treats music as part of the design, identity and feeling of a space, not just noise in the background. She has seen enough rooms to know what works and what does not. That is what makes Spindle different."
  - Member rows `grid md:grid-cols-[349px_1fr] items-center py-[11px] border-b border-line font-sans text-[15px]`: name with a `size-[22px] rounded-[100vh] border border-yellow text-yellow` circle holding lucide `ArrowRight size={14} strokeWidth={2.5}` (`flex items-center gap-[10px]`), role `ml-[32px] md:ml-0 text-sand`: Teo Marchetti — Head of Product & Partner; Priya Valdes — Director of Operations; Jonah Okafor — Director of Music Programming; Lucía Brandt — Product Engineer; Hana Morrow — Client Experience Lead; Felix Durand — Senior Music Curator; Ivy Castellanos — Music Operations Coordinator.
  - Group label "Board" (`mt-[40px]`, otherwise as "Team"), then four member rows: Rowan Achebe — Investor & Advisor; Dell Hargrove — Touring DJ & Producer; Simone Krall — Sonic Identity Pioneer; Arlo Pennington — Engineering Advisor.

9. The Services block (`<section id="services">`, about 930px at 1440):
- Container: `relative bg-ink`
- Animation: none. No hover.
- Intro `relative px-[20px] pt-[24px] pb-[36px] md:pl-[51%] md:pr-[19.2px]`: tag "Our" / "Services"; `<h2 class="mt-[56px] md:mt-[64px] text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2]">` "We don’t “autoplay.”" `<br>` "We give your room its soundtrack."
- Five full-width bands `grain relative {bg} text-black px-[20px] pt-[22px] pb-[30px] md:pl-[51%] md:pr-[19.2px]`; each has a lucide icon (`size={32} strokeWidth={2.5}`, `relative md:absolute md:left-[32px] md:top-[30px] mb-[28px] md:mb-0`), an `<h2 class="relative z-[2] text-[24px] leading-[1.2] md:text-[37.12px] md:leading-[1.2]">` and a `relative z-[2] mt-[12px] font-mono text-[12.5px] leading-[16.25px] uppercase` line (`<br>` where shown as " / "):
  1. `bg-yellow`, `Disc3`: "Made-to-Measure Playlists" — "Your sound, cut to fit."
  2. `bg-blue`, `Copyright`: "Licensing, Handled" — "Cleared for business. Zero legal noise."
  3. `bg-pink`, `AudioLines`: "Playback That Never Drops" — "Our own players, tuned for real rooms." / "Steady, seamless and quietly reliable."
  4. `bg-tangerine`, `Zap`: "Control in One Tap" — "One app to see what is on." / "Love it or skip it — we adjust, refine, repeat."
  5. `bg-green`, `Hand`: "Real People, Around the Clock" — "Support that speaks music, day and night."

10. The Contact footer (`<footer id="contact">`, 900px at 1440):
- Container: `grain relative flex flex-col min-h-[844px] md:h-screen md:min-h-[760px] px-[19.2px] pb-[19.2px] bg-ink text-center overflow-hidden`
- Animation: none. Hover: outline pills fill yellow with black text.
- Content:
  - Backdrop `rings absolute inset-0` (`aria-hidden`).
  - Tag row `relative z-[2] pt-[24px] md:pl-[calc(51%-15px)] text-left`: tag "Contact" / "Us".
  - Centre block `relative z-[2] my-auto pt-[48px] pb-[48px]`: `<h2 class="mx-auto w-[min(100%,600px)] text-[32px] leading-[1.15] md:text-[56px] md:leading-[1.2]">` "Every visit begins with what people hear."; then `mx-auto mt-[48px] w-[min(100%,420px)] flex flex-wrap justify-center gap-[12px]` with five outline pills: "hello@spindle.example" (`mailto:`), "+1 555 014 2290" (`tel:+15550142290`), "LinkedIn", "Instagram", "Spotify".
  - The wordmark (section 3).
  - Bottom row `relative z-[2] mt-[10px] flex flex-col items-center gap-[6px] md:flex-row md:justify-between max-w-[calc(100vw-38.4px)] font-mono text-[12.5px] leading-[16.25px] uppercase text-cream`: "© 2026 Spindle Sound LLC" and "Built in-house in Chicago".

11. Responsive Notes:
- Below `md` (768px): the pinned menu is hidden and the hero shows the mobile menu row (section 5); the hero h1 is 46.8px with `leading-[0.9]` and left-aligned; every h2 is 24px (the footer h2 32px); the About collage sits above the text (660px tall, text column `pt-[684px]`); the logo grid is one column of 126px cells; the team portrait sits above the text; band icons sit above the titles; the footer bottom row stacks and centres.
- Respect `prefers-reduced-motion` (CSS in section 2 stops the asterisk and the equaliser).

12. Language (EN / 中文):
- The switch sits in the pinned menu under the pills (desktop) and in the mobile menu row (mobile), styled by `.lang-btn`; the active button has `aria-pressed="true"` (yellow fill, black text).
- Default language is English. Read and write the choice in `localStorage.lang` (`"en"` / `"zh"`), wrapping every access in try/catch. Set `<html lang>` to `en` or `zh-CN` and `document.title` to "Spindle — Sound Curation Studio" / "Spindle — 空间声音策划工作室".
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, alt, aria-label and the title go through `t()`. People's names, the email addresses, the fictional client wordmarks, platform names (LinkedIn, Instagram, Spotify), the wordmark "SPINDLE" and the collage letters ("SIDE A", "B", "MARA") stay in English.
- Chinese headings and body use Noto Sans SC 400 (already in the font stacks); Chinese h1/h2 line-height is 1.3 (section 1).
- The Chinese dictionary must be exactly this:
```json
{
  "Spindle — Sound Curation Studio": "Spindle — 空间声音策划工作室",
  "About": "关于",
  "Clients": "客户",
  "Team": "团队",
  "Services": "服务",
  "Contact": "联系",
  "Ethos": "理念",
  "Chicago": "芝加哥",
  "Miami": "迈阿密",
  "Berlin": "柏林",
  "Tokyo": "东京",
  "Menu": "菜单",
  "Music that sounds like you.": "让音乐，听起来就是你。",
  "About Spindle": "关于 Spindle",
  "A sound curation studio": "空间声音策划工作室",
  "Spindle tunes how brands are heard and remembered.": "Spindle 调校品牌被听见、被记住的方式。",
  "Playlists play it safe. We play it on purpose.": "算法歌单求稳，我们每一首都有用意。",
  "As a sound curation studio, our hand-built mixes give rooms a pulse. They set the pace, frame the moments that matter, and make places easy to remember.": "作为空间声音策划工作室，我们手工编排的曲目让空间有了心跳：定下节奏，衬托关键时刻，让一个地方叫人过耳不忘。",
  "Every set we build is picked by people, not feeds, to shift the mood and lift the visit. Our team spans three continents and brings years of work in records, hotels, interiors and brand strategy.": "每一套曲目都由真人挑选，而不是信息流推送，为的是调动情绪、提升到访体验。我们的团队分布在三大洲，在唱片、酒店、室内设计和品牌策略领域都有多年经验。",
  "That holds for any kind of room. Lobbies, dining rooms, flagship stores, spas, co-working floors, private clubs and more. We treat sound as a load-bearing part of how a space tells its story.": "无论什么空间都一样：大堂、餐厅、旗舰店、水疗馆、联合办公楼层、私人会所……我们把声音当作空间讲故事时承重的那一部分。",
  "Because it is not only about how the music sounds — it is about what the room becomes.": "因为重要的不只是音乐好不好听，而是空间因它变成了什么样。",
  "Why we listen": "我们为何倾听",
  "Our": "我们的",
  "Trusted by brands that know every note counts.": "懂得每个音符都重要的品牌，选择了我们。",
  "Crate diggers, brand builders and room tuners. The right ears for every room.": "淘碟人、品牌建设者、空间调音师——每个空间都配得上对的耳朵。",
  "Founder & Managing Director": "创始人兼董事总经理",
  "Mara has spent twenty years working out how music moves through a room. Before founding Spindle she ran brand partnerships for boutique hotel groups, late-night restaurants and members' clubs on two coasts. A former radio host and lifelong crate digger, she started her first background-music venture in 2011 and later sold it to a European audio firm, where she led North American operations for six years. In 2020 she started Spindle to build the studio she always wanted to hire — one that treats music as part of the design, identity and feeling of a space, not just noise in the background. She has seen enough rooms to know what works and what does not. That is what makes Spindle different.": "Mara 用了二十年琢磨音乐如何在空间里流动。创办 Spindle 之前，她在美国东西海岸为精品酒店集团、深夜餐厅和会员制会所负责品牌合作。她当过电台主持，也是资深淘碟人，2011 年创办了第一家背景音乐公司，后来将其出售给一家欧洲音频企业，并在那里主管北美业务六年。2020 年，她创办了 Spindle，做一家她自己一直想聘请的工作室：把音乐当作空间设计、品牌识别和氛围的一部分，而不只是背景噪音。她见过足够多的空间，知道什么管用、什么不管用。这正是 Spindle 的不同之处。",
  "Head of Product & Partner": "产品负责人兼合伙人",
  "Director of Operations": "运营总监",
  "Director of Music Programming": "音乐编排总监",
  "Product Engineer": "产品工程师",
  "Client Experience Lead": "客户体验负责人",
  "Senior Music Curator": "资深音乐策划",
  "Music Operations Coordinator": "音乐运营协调",
  "Board": "董事会",
  "Investor & Advisor": "投资人兼顾问",
  "Touring DJ & Producer": "巡演 DJ 兼制作人",
  "Sonic Identity Pioneer": "声音品牌先行者",
  "Engineering Advisor": "工程顾问",
  "We don’t “autoplay.”": "我们不搞“自动播放”。",
  "We give your room its soundtrack.": "我们为你的空间配上专属原声。",
  "Made-to-Measure Playlists": "量身定制的歌单",
  "Your sound, cut to fit.": "你的声音，按尺寸裁剪。",
  "Licensing, Handled": "版权，全部搞定",
  "Cleared for business. Zero legal noise.": "商用授权齐全，没有法律杂音。",
  "Playback That Never Drops": "从不掉线的播放",
  "Our own players, tuned for real rooms.": "自研播放设备，为真实空间调校。",
  "Steady, seamless and quietly reliable.": "稳定、无缝，默默可靠。",
  "Control in One Tap": "一点即控",
  "One app to see what is on.": "一个应用，随时看到正在播放什么。",
  "Love it or skip it — we adjust, refine, repeat.": "喜欢就留，不喜欢就跳——我们调整、打磨、再来。",
  "Real People, Around the Clock": "真人服务，全天候在线",
  "Support that speaks music, day and night.": "懂音乐的技术支持，日夜都在。",
  "Us": "我们",
  "Every visit begins with what people hear.": "每一次到访，都从耳朵开始。",
  "© 2026 Spindle Sound LLC": "© 2026 Spindle Sound LLC",
  "Built in-house in Chicago": "芝加哥团队自主设计开发",
  "Main": "主导航",
  "Spindle home": "Spindle 首页",
  "Language": "语言",
  "Open menu": "打开菜单"
}
```

13. Design Constraints (do not deviate):
- Use exactly these colors and no others: #19181a, #000000 (backdrop layers at 50% opacity and black text), #f5f4f0, #d9d7ce, #272727, #f0e226, #2896f3, #fac4f0, #ff8461, #0db55b. Yellow #f0e226 is the only interactive colour; the other four bright colours appear only in the service bands and the collages.
- Every pill is a full capsule (`rounded-[100vh]`); no other element has rounded corners except the circular icon holders and the "B" disc.
- Do not add box-shadows, glows or blurs anywhere; depth comes only from colour blocks, grain and halftone.
- Use only font weight 400 for headings and body; Archivo 900 is only for the wordmark and the collage letters, DM Sans 700 only inside client wordmarks.
- Body copy is always the 12.5px uppercase mono; never set a paragraph in DM Sans.
- Do not add scroll-reveal or enter animations; motion is limited to the asterisk rotation, the equaliser steps and colour transitions.
- Do not add sections, badges, icons or copy that are not listed above.
