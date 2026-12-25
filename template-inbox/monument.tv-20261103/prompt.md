Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a production-company site whose scenes pin to the viewport and wipe over each other with slanted clip-path polygons as you scroll, with a video hero and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and map the families to Tailwind font variables:
`https://fonts.googleapis.com/css2?family=Anton&family=Fraunces:opsz,wght@9..144,500&family=Inter:wght@400;500&family=Noto+Sans+SC:wght@400;900&family=Noto+Serif+SC:wght@500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Anton", "Noto Sans SC", Impact, sans-serif;
  --font-serif: "Fraunces", "Noto Serif SC", Georgia, serif;
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-oxblood: #760000;
  --color-black: #020202;
  --color-cream: #eee3d1;
  --color-orange: #f85e34;
  --color-teal: #3b758b;
  --color-amber: #f8a351;
  --color-rust: #bd6623;
  --color-rail: #ce1f1a;
}
html, body { overflow-x: clip; }
html { background: var(--color-oxblood); color: var(--color-cream); -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { font-weight: 900; line-height: 1.05; }
html[lang="zh-CN"] .font-serif { line-height: 1.3; }
```
Every big headline uses `font-display` at 180px (`text-[180px] max-lg:text-[72px] md:max-lg:text-[120px]`), uppercase, `leading-[0.85] tracking-[-0.02em]`. Leads use `font-serif` 39px medium, `leading-none tracking-[-0.02em]`. Body copy is `font-sans` 16.5px, `leading-[1.2] tracking-[-0.02em]`. Button labels, rail text, card titles, footer links and menu links are `font-display` uppercase at the sizes given below.

2. Custom CSS Effects:

The "pinstripe" CSS (thin diagonal lines on the orange hero panel and on the black footer):
```css
.pinstripe-dark { background-image: repeating-linear-gradient(115deg, transparent 0 38px, rgba(2, 2, 2, 0.35) 38px 39px); }
.pinstripe-cream { background-image: repeating-linear-gradient(115deg, transparent 0 38px, rgba(238, 227, 209, 0.12) 38px 39px); }
```

The "scene" CSS (every scene is a 100vh block pinned inside a taller scroll track; tracks overlap: each track keeps its scene pinned for a while after the next track has started, so the next scene wipes in over a still-pinned previous scene; later tracks sit higher in the stack; the wipe polygons are written by the scroll loop into `--p`, a 0–1 progress value):
```css
.track { position: relative; }
.track + .track { z-index: 1; }
.track:nth-of-type(3) { z-index: 2; } .track:nth-of-type(4) { z-index: 3; } .track:nth-of-type(5) { z-index: 4; } .track:nth-of-type(6) { z-index: 5; } .track:nth-of-type(7) { z-index: 6; } .track + footer.track { z-index: 6; }
.scene { position: sticky; top: 0; height: calc(100vh / var(--z, 1)); width: 100%; overflow: hidden; }
.rail-h { height: calc(100vh / var(--z, 1) - 30px); }
:root { --keep: max(1, 1 / var(--z, 1)); }
html [class~="text-[10.5px]"] { font-size: calc(10.5px * var(--keep)); }
html [class~="text-[12px]"] { font-size: calc(12px * var(--keep)); }
html [class~="text-[13px]"] { font-size: calc(13px * var(--keep)); }
html [class~="text-[15px]"] { font-size: calc(15px * var(--keep)); }
html[lang="zh-CN"] .hero-arrow { top: 470px; }
.rail-text { writing-mode: vertical-rl; }
@media (max-width: 1023px) { .track { height: auto !important; margin-top: 0 !important; } .scene { position: relative; height: auto; min-height: 0; } }
```

The "vertical-h2" CSS (the about headline reads bottom-to-top):
```css
.vertical-h2 { writing-mode: vertical-rl; transform: rotate(180deg); }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative bg-oxblood text-cream font-sans`.
- Background: each scene paints its own solid color; there is no page-level image or gradient. No `prefers-reduced-motion` branch is needed for the wipes (they follow the scrollbar), but the video gets `autoPlay muted loop playsInline`.
- Track geometry (desktop): hero 4050px, clients 5850px (`margin-top: −2475px`), about 5490px (`margin-top: −2250px`), team 5472px (`margin-top: −2250px`), press 4608px (`margin-top: −2898px`), contact 3600px (`margin-top: −2475px`), footer 2025px (`margin-top: −2025px`); the page is 16722px tall and every scene stays pinned under the next one while it wipes in.
- Scroll engine: one `requestAnimationFrame` loop reads `window.scrollY` and, for every track, computes `p = clamp(−rect.top / (rect.height − window.innerHeight), 0, 1)` from the track's `getBoundingClientRect()` (not `offsetTop` / `offsetHeight`, which ignore the wide-screen zoom) and writes it to the track element as `style.setProperty("--p", p)`; the scene components read `--p` through `getComputedStyle` or receive it through a ref callback and set their `clip-path` / `transform` strings directly on DOM nodes (do not set React state per frame). Below `lg` the loop does nothing and every clip-path is cleared.
- Images are `<img loading="lazy" className="block h-full w-full object-cover">`, square corners, no shadows.

4. Content Wrapper:
There is no centered container. Scene content is positioned inside the 1440×900 scene with absolute pixel coordinates measured from the scene's top-left: the left rail occupies x 15–81, content starts at x=102 and ends at x=1365; the right rail occupies x 1322–1425. Below `lg` scenes become normal flow blocks with `px-6 py-16`. Track order: Nav (fixed) → Hero → Clients → About → Team → Press → Contact → Footer.

5. The Navigation (`<header>`):
- Left rail: `fixed left-[15px] top-[15px] z-50 flex rail-h w-[66px] flex-col items-center justify-between bg-rail py-[15px] max-lg:hidden`.
  - Top: the wordmark, two stacked lines "VISTA" / "REEL" (`font-display text-[13px] uppercase leading-[0.85] text-cream text-center`).
  - Middle: a hamburger `<button type="button" aria-label="Menu">` with two 28px × 3px cream bars 8px apart (`flex flex-col gap-2`), and directly under it the language switch (section 15).
  - Bottom: "Scroll for more" (`rail-text font-display text-[12px] uppercase text-cream`).
- Mobile bar (below `lg`): `fixed inset-x-0 top-0 z-50 flex h-[60px] items-center justify-between bg-rail px-6 lg:hidden` with the same wordmark (two lines, 13px), the language switch, and the hamburger.
- Menu overlay: a `<div role="dialog" aria-label="Menu">` with `fixed inset-0 z-40 bg-orange text-cream` shown while the menu is open (`motion.div` with `initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}` inside `AnimatePresence`); it lists Work, About, Team, Casting, Press (`font-display text-[105px] max-lg:text-[56px] md:max-lg:text-[88px] uppercase leading-[0.85]`, stacked `flex flex-col gap-2 pl-[102px] pt-[120px] max-lg:pl-6`) and, bottom-left at `left-[102px] bottom-[60px] max-lg:left-6`, the social links Instagram, Vimeo, LinkedIn (`font-display text-[15px] uppercase`, `flex gap-6`). Clicking the hamburger again (the bars turn into an X) or any link in the overlay closes it.
- Animation: none on the rail. Hover: none.
- Right rail (rendered inside every scene, not fixed): `absolute right-[15px] top-0 hidden h-full w-[103px] lg:flex flex-col justify-between py-[15px] text-cream`; top: the live local time in two vertical lines ("2:28 AM" and the zone "MT") (`rail-text font-serif text-[16.5px]`, updated every minute with `toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })` and the zone abbreviation from `new Intl.DateTimeFormat([], { timeZoneName: "short" }).formatToParts(new Date())` (letters only, at most 3, uppercase)); bottom: "Television that moves you" split into two vertical lines "Television" / "that moves you" (same style, `rotate-180`).

6. The Button (used in Clients, About, Team, Press, Contact):
`<a className="inline-flex h-[50px] items-center gap-3 px-6 font-display text-[18px] uppercase tracking-[-0.02em]">` plus one of: `bg-orange text-cream`, `bg-cream text-black`, `bg-black text-cream`, `bg-teal text-cream`. After the label, this exact arrow SVG at 18px: `<svg viewBox="0 0 187 181" width="18" height="18" fill="currentColor"><path d="M98 0l89 90-89 91-29-30 38-39H0V69h107L69 30z"/></svg>`. No border, no radius, no hover change.

7. The Hero (`<section className="track">`, track height 4050px):
- Scene container: `scene bg-oxblood`.
- Layers in this exact order:
  1. Video: `<video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline poster="https://assets.mixkit.co/videos/2385/2385-thumb-1080-0.jpg"><source src="https://assets.mixkit.co/videos/2385/2385-720.mp4" type="video/mp4" /></video>`; both URLs must be exactly these.
  2. Red panel: `absolute inset-0 bg-oxblood` with `clip-path: polygon(0 0, A 0, B 30%, C 100%, 0 100%)` where at progress 0 `A = 35%`, `B = 33%`, `C = 54%` and all three go linearly to `0%` at progress 0.29 (stay 0 after). The scene's `--p` drives it.
  3. Orange panel: `absolute inset-0 bg-orange pinstripe-dark` with `clip-path: polygon(D 0, 100% 0, 100% 100%, E 100%)` where at progress 0 `D = 60%`, `E = 80%` and both go linearly to `100%` at progress 0.29.
  4. Headline, three copies of the same `<h1>` text "Ready for TV that lands?" each `absolute left-[102px] top-[15px] w-[1201px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em] max-lg:static max-lg:w-auto max-lg:text-[72px] md:max-lg:text-[120px]`: copy A `text-cream` unclipped; copy B `text-orange` with the red panel's polygon as its own `clip-path` (same values, recomputed because the h1 box is not the scene box: use the scene-relative polygon converted with `clip-path` on a full-scene wrapper `absolute inset-0` that holds the copy); copy C `text-black` clipped to the orange panel's polygon the same way. All three `<h1>` elements (not the clipped wrappers) get `transform: translateY(−Y)` where `Y = progress × 945px`, so the headline drifts up and out while the panels wipe. Below `lg` only copy C is rendered, without the transform.
  5. Arrow: this exact SVG `<svg viewBox="0 0 187 181" width="140" height="136" fill="#020202"><path d="M98 0l89 90-89 91-29-30 38-39H0V69h107L69 30z"/></svg>` at `hero-arrow absolute left-[1091px] top-[359px]` (in Chinese the headline wraps to three lines, so `.hero-arrow` moves to `top: 470px`; below `lg`: static, 72px wide, right-aligned).
  6. Lead block at `absolute left-[218px] top-[674px] w-[331px]`: `<h2>` "Vistareel is where big stories meet careful storytelling." (`font-serif text-[39px] font-medium leading-none tracking-[-0.02em] text-orange`) then `<p className="mt-[33px] font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em] text-orange">` "From first pitch to final cut, we make television people remember."
  7. The right rail from section 5.
- Below `lg` the hero is three stacked blocks: an orange pinstriped block (`px-6 pt-[84px] pb-10`) with the black headline (72px, 120px from `md`) and the arrow; the video (`aspect-video`) with a 90px amber circle in the middle holding a `Play` icon (`lucide Play size={28}`, `text-black`); then an oxblood block with the lead and paragraph (`px-6 py-10`).

8. The Clients scene (`<section className="track">`, track height 5850px, `margin-top: -2475px`):
- Scene container: `scene bg-oxblood text-orange` with `clip-path: polygon(L1 0, 100% 0, 100% 100%, L2 100%)` where at progress 0 `L1 = L2 = 100%`; `L1` goes linearly to `0%` at progress 0.27 and `L2` to `0%` at progress 0.3 (the top point leads); the finished shape is the full rectangle.
- Content:
  - `<h2>` at `absolute left-[102px] top-[15px] w-[880px] max-w-[808.5px] font-display text-[193.5px] uppercase leading-[0.85] tracking-[-0.02em]`: "Major" followed by this exact © badge inline (`inline-block align-top ml-2`, 121×147): `<svg viewBox="0 0 162 196" width="121" height="147" fill="none" stroke="currentColor" stroke-width="14"><rect x="10" y="10" width="142" height="176" rx="40"/><path d="M112 70a34 34 0 1 0 0 56" stroke-linecap="round"/></svg>` then a line break, "stories" (line break) "well told."
  - Lead at `absolute left-[1009px] top-[36px] w-[356px] font-serif text-[39px] font-medium leading-none tracking-[-0.02em]`: "We chase the stories that matter and shape them with care, craft and nerve."
  - Paragraph at `absolute left-[1009px] top-[250px] w-[295px] font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em]`: "From script to screen we believe storytelling is a force, not a format. Great stories change rooms, change minds and reach everyone."
  - Button "See our work" (orange variant) at `absolute left-[1009px] top-[468px]`.
  - Logo reel: `absolute left-[102px] top-[518px] h-[382px] w-[1263px] overflow-hidden`; inside, a `flex` track of eight `flex h-[382px] w-[382px] shrink-0 items-center justify-center font-display text-[44px] uppercase tracking-[-0.02em] text-orange` cells with these labels: NORTHCAST, RIVERLINE, PEAKVIEW, BLUEFORK, HOMEFRONT TV, ATLAS+, CANYON NETWORK, OPENAIR. The track's `transform: translateX(X)` goes linearly from `1338px` at progress 0.15 to `−1800px` at progress 0.73.
- Below `lg`: single column, `px-6 py-16`, h2 72px (120px from `md`), lead, paragraph, button, then the logo cells in a horizontally scrollable row (`flex gap-6 overflow-x-auto`, each cell `h-[160px] w-[160px] text-[24px]`).

9. The About scene (`<section className="track">`, track height 5490px, `margin-top: -2250px`):
- Scene container: `scene bg-black text-cream` with `clip-path: polygon(0 T0, X1 T1, X2 T1, 100% T0, 100% 100%, 0 100%)` where at progress 0 every T is `100%`, `X1 = 27.7%`, `X2 = 92.7%`; `T1` reaches `0%` at progress 0.25, `T0` reaches `0%` at progress 0.3, and over 0–0.3 `X1` goes to `10%` and `X2` to `75%` (linear each). The photo wrapper (the `absolute left-0 top-[-90px] h-[1080px] w-full` block) gets `transform: translateY(−progress × 225px)`.
- Content:
  - Background image `<img src="https://picsum.photos/id/247/1600/1200">` (must be exactly this URL) in an `absolute left-0 top-[-90px] h-[1080px] w-full` box, `object-cover`.
  - Two guide lines: `absolute left-[485px] top-0 h-full w-px bg-cream/40` and `absolute left-0 top-[468px] h-px w-full bg-cream/40`.
  - Vertical headline `<h2 className="vertical-h2 absolute left-[96px] top-[120px] h-[669px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em]">` "Desert born".
  - Lead at `absolute left-[485px] top-[305px] w-[590px] font-serif text-[39px] font-medium leading-none tracking-[-0.02em]`: "Rooted in a landscape that outlasts trends, we make stories built to stay."
  - © badge (the SVG from section 8 at 127×154, `stroke-width="12"`) at `absolute left-[997px] top-[494px]`.
  - Paragraph at `absolute left-[997px] top-[725px] w-[296px] font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em]`: "The desert isn't just where we live, it's how we think. Its contrast, scale and grit shape the way we tell stories: bold, direct and grounded in something real."
  - Button "About the studio" (cream variant) at `absolute left-[485px] top-[814px]`.
- Below `lg`: the image is a `relative` block with `min-h-[640px]` and the content stacked over it in `px-6 py-16` (headline horizontal, 72px, 120px from `md`, lead, paragraph, button).

10. The Team scene (`<section className="track">`, track height 5472px, `margin-top: -2250px`):
- Scene container: `scene bg-oxblood text-cream` with `clip-path: polygon(0 U, X1 U, 100% U, 100% V, X2 V, 0 V)` where at progress 0 `U = V = 50.7%`, `X1 = 45.6%`, `X2 = 43%`, and at progress 0.3 `U = 0%`, `V = 100%`, `X1 = 35%`, `X2 = 30%` (linear each): the scene opens from a horizontal line just below the middle, upward and downward at once.
- Content:
  - `<h2>` at `absolute left-[227px] top-[53px] w-[591px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em] text-black`: "Great stories require great teams".
  - Button "Get to know the team" (black variant) at `absolute left-[734px] top-[821px]`.
  - Member list `<ul>`: not inside the pinned scene but in normal flow after it inside the track (`relative z-10 ml-[117px] mt-[1463px] w-[1248px]`), so it scrolls up over the pinned headline about 2363px into the track; six rows `grid grid-cols-[40px_1fr_1fr] items-center h-[37px] font-sans text-[24px] leading-none tracking-[-0.02em]` (number, name, role right-aligned `text-right`), in this exact order: 1 Mara Quill / President; 2 Devin Okafor / SVP, Development; 3 Lena Hartwell / CFO; 4 Tomas Reyes / VP, Production; 5 Priya Nair / Post Production Supervisor; 6 Jonah Quill / Co-founder. Hover: the hovered row stays `text-cream`, the others go `opacity-55`, and a portrait `<img src="https://picsum.photos/id/91/480/600?grayscale">` (must be exactly this URL) appears in an `absolute left-0 top-[-245px] h-[225px] w-[180px]` box relative to the list (`motion.div` `animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }} transition={{ duration: 0.25 }}`), the same image for every row.
- Below `lg`: `px-6 py-16`, headline 72px (120px from `md`), the list (`text-[24px] max-md:text-[18px]`, number / name / role on one row), button.

11. The Press scene (`<section className="track">`, track height 4608px, `margin-top: -2898px`):
- Scene container: `scene bg-cream text-black` with `clip-path: polygon(0 S0, 25% S1, 50% S2, 75% S3, 100% S4, 100% 100%, 0 100%)` (a 7-vertex shape whose top edge is a polyline through five x positions) where each S starts at `100%` and reaches `0%`: S1 over progress 0.12–0.42, S3 over 0.14–0.47, S0 over 0.15–0.45, S2 over 0.18–0.48, S4 over 0.2–0.5 (linear each).
- Content:
  - `<h2>` at `absolute left-[117px] top-[15px] w-[1127px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em]`: "Big stories." (line 1) then "Big buzz." as a second line with `text-right` (`block text-right`).
  - Eye mark at `absolute left-[117px] top-[189px]`, this exact SVG: `<svg viewBox="0 0 331 188" width="248" height="141" fill="none" stroke="#3b758b" stroke-width="16"><path d="M12 94c50-70 100-82 153-82s103 12 154 82c-51 70-101 82-154 82S62 164 12 94z"/><circle cx="165" cy="94" r="38" fill="#3b758b" stroke="none"/></svg>`.
  - Lead at `absolute left-[117px] top-[443px] w-[295px] font-serif text-[39px] font-medium leading-none tracking-[-0.02em]`: "The latest from Vistareel".
  - Paragraph at `absolute left-[117px] top-[557px] w-[295px] font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em]`: "News, press and behind-the-scenes stories worth talking about."
  - Button "Major press" (teal variant) at `absolute left-[117px] top-[814px]`.
  - Card rail at `absolute left-[555px] top-[443px] right-0 flex gap-9 overflow-x-auto pr-6` (native horizontal scroll, `scrollbar-width: none`): four `<a className="block w-[439px] shrink-0">` cards, each an image box `h-[300px] w-[439px]` then `<h3 className="mt-5 font-display text-[27px] uppercase leading-[0.85] tracking-[-0.02em]">` and `<p className="mt-3 font-sans text-[16.5px] leading-[1.2] tracking-[-0.02em]">` (the date). Cards in this exact order (image URL must be exactly as written):
    1. `https://picsum.photos/id/319/878/600` — "Host Ada Lin on the season that changed everything" — "07.10.2026"
    2. `https://picsum.photos/id/355/878/600` — "\"Second Chance Homes\" premieres this fall" — "02.09.2026"
    3. `https://picsum.photos/id/342/878/600` — "Ready, set, serve: a kitchen show with heart" — "01.09.2026"
    4. `https://picsum.photos/id/367/878/600` — "\"Stand Tall\" earns a daytime award nomination" — "28.08.2026"
- Below `lg`: `px-6 py-16`, headline 72px, 120px from `md` (second line still right-aligned), eye at 124×70, lead, paragraph, the card rail (cards `w-[439px] max-md:w-[300px]`, image `h-[300px] max-md:h-[205px]`), button.

12. The Contact scene (`<section className="track">`, track height 3600px, `margin-top: -2475px`):
- Scene container: `scene` with `clip-path: polygon(0 F, 100% F, 100% 100%, 0 100%)` where `F` goes from `100%` at progress 0 to `0%` at progress 0.58. The bands wrapper (the `flex h-full flex-col` block) gets `transform-origin: 50% 50%` and `transform: translateY(−360px × k) scale(1 − 0.15 × k)` where `k = (clamp((progress − 0.58) / 0.42, 0, 1))²`: while the footer rises over it the contact content shrinks toward the centre and lifts.
- Layout: three stacked bands (`flex flex-col h-full`), each a `motion.div` with `animate={{ flexBasis: expanded ? "773px" : "300px" }} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}` and `overflow-hidden`; the band whose pointer is over it is expanded (none expanded by default; below `lg` every band is `min-h-[200px]` and the second line is always visible; between 768 and 1023 add `md:max-lg:!basis-auto` so each band grows to its content and the whole button shows).
- Bands, in this order (background / text color / line 1 / line 2 / button label):
  1. `bg-oxblood text-orange` — "Contact" — "Get in touch with us" — "Send a note"
  2. `bg-teal text-cream` — "Pitch us" — "Your ideas are welcome" — "Pitch an idea"
  3. `bg-amber text-rust` — "Casting" — "Want to be on television?" — "Apply to cast"
- Inside each band: a `relative h-[300px] max-lg:h-auto max-lg:px-6` header row with the line-1 `<h2>` at `absolute left-[102px] top-[60px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em] max-lg:static max-lg:text-[72px] md:max-lg:text-[120px]` and the 140×136 arrow SVG from section 7 (`fill="currentColor"`) at `absolute right-[102px] top-[82px] max-lg:hidden`; under it, the expanded content `pl-[102px] pb-[60px] max-lg:px-6`: line 2 as `<h3 className="font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em] w-[1058px] max-lg:w-auto max-lg:text-[56px] md:max-lg:text-[88px]">` and the black-variant button with the band's button label (`mt-10`).

13. The Footer (`<footer className="track">`, track height 2025px, `margin-top: -2025px`):
- Scene container: `scene bg-black pinstripe-cream text-cream text-[12px]` (12px is the footer base size; every child sets its own) with `clip-path: polygon(0 G0, 33% G1, 66% G2, 100% G3, 100% 100%, 0 100%)` (a 6-vertex shape whose top edge is a polyline through four x positions) where each G goes 100%→0%: G1 over progress 0.4–0.95, G0 over 0.45–1, G3 over 0.45–1, G2 over 0.5–1 (linear each). Everything inside the scene except the right rail sits in one `absolute inset-0` content block that gets `transform: translateY(G0 × 14.4px)` (G0 as the 0–100 number), so the content hangs below the rising edge and settles into place at progress 1. The four labels Address, Explore, Follow us, Say hello are `<h3>` elements (`font-sans text-[16.5px] font-normal`).
- Content:
  - Wordmark `absolute left-[102px] top-[55px] font-display text-[180px] uppercase leading-[0.85] tracking-[-0.02em]`: "Vista" (line break) "Reel".
  - Right column `absolute left-[899px] top-[36px] w-[505px]`: "Address" (`font-sans text-[16.5px]`), then "410 West Canyon Road, Suite 200, Moab, UT 84532" (`mt-3 font-display text-[27px] uppercase leading-[0.85] tracking-[-0.02em]`); `mt-[70px] grid grid-cols-[215px_1fr]`: column 1 "Explore" (`font-sans text-[16.5px]`) over Work, About, Team, Casting, Press (`mt-3 flex flex-col font-display text-[27px] uppercase leading-[0.85]`); column 2 "Follow us" over Instagram, Vimeo, LinkedIn (same classes).
  - "Say hello" at `absolute left-[720px] top-[793px] font-sans text-[16.5px]` (far enough left that the address clears the right rail) and "hello@vistareel.example" directly under it (`font-display text-[54px] uppercase leading-[0.85] tracking-[-0.02em] max-md:text-[32px]`, 12px lower on tablets with `md:max-lg:mt-3 md:max-lg:inline-block`).
  - Bottom-left `absolute left-[102px] bottom-[18px] flex gap-[75px] font-sans text-[10.5px] font-medium`: "Copyright © Vistareel 2026" and "Privacy".
- Below `lg`: `px-6 py-16`, wordmark 72px (120px from `md`), then the columns stacked (`mt-10`), email 54px (32px below `md`), copyright row.

14. Responsive Notes:
- Below `lg`: no scene is pinned (`.scene` becomes `position: relative; height: auto`), every track's height is `auto`, every clip-path and transform written by the scroll loop is cleared, headlines drop to 72px (120px between 768 and 1023), leads and paragraphs are capped at 560px wide on tablets, the left rail is replaced by the 60px top bar, the right rail is hidden, and scenes stack with `px-6 py-16`.
- From 1024px up the whole 1440×900 layout scales to fit the window, down as well as up; without it a laptop screen cuts the bottom of the headlines and the role column. On load and on resize set `k = width >= 1024 ? max(0.7, min(width / 1440, height / 900)) : 1`, then `document.documentElement.style.zoom = k` and `--z: k` on the same element (`.scene` and `.rail-h` divide `100vh` by `--z` so they still fill the viewport). Type under 16px (10.5, 12, 13 and 15px) must not shrink with it: the one `--keep` rule in the CSS above divides the zoom back out while k is below 1 and does nothing at k ≥ 1. Give any other size under 16px a line in that rule. At 1366×768 k = 0.853, at 1280×800 k = 0.889, at 1440×900 k = 1, at 1920×1080 k = 1.2 (headline 216px), at 2560×1440 k = 1.6 (headline 288px).
- Respect `prefers-reduced-motion`: the menu overlay opens without the clip animation (`duration: 0`) and the video keeps its poster (`autoPlay` is not set).

15. Language (EN / 中文):
- The switch is a `<div role="group" aria-label="Language">` with `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>`, each `font-display text-[12px] uppercase leading-none text-cream/60`, the active one `text-cream` with `aria-pressed="true"`. In the left rail the two buttons stack (`flex flex-col gap-2 mt-6`); in the mobile bar they sit inline before the hamburger (`flex gap-3 mr-4`).
- Default `en`; the choice is stored in `localStorage.lang` (reads and writes in `try/catch`); on change set `document.documentElement.lang` to `"en"` or `"zh-CN"`.
- `LangContext` with `{ lang, setLang }` and `useT()` returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string goes through `t()` except the wordmark, people's names, the email, the address, the logo cell labels, the dates and "EN" / "中文".
- The dictionary `ZH` must be exactly this:
```json
{
  "Scroll for more": "继续下滑",
  "Television": "做让人",
  "that moves you": "心动的电视",
  "Work": "作品",
  "About": "关于",
  "Team": "团队",
  "Casting": "选角",
  "Press": "新闻",
  "Instagram": "Instagram",
  "Vimeo": "Vimeo",
  "LinkedIn": "LinkedIn",
  "Ready for TV that lands?": "准备好做一部打动人的节目了吗？",
  "Vistareel is where big stories meet careful storytelling.": "Vistareel 是大故事与细致讲述相遇的地方。",
  "From first pitch to final cut, we make television people remember.": "从第一次提案到最后一刀剪辑，我们做的是让人记住的电视。",
  "Major": "重大",
  "stories": "故事",
  "well told.": "讲得好。",
  "We chase the stories that matter and shape them with care, craft and nerve.": "我们追逐真正重要的故事，用心、手艺和胆量把它们讲出来。",
  "From script to screen we believe storytelling is a force, not a format. Great stories change rooms, change minds and reach everyone.": "从剧本到屏幕，我们相信讲故事是一种力量，而不是一种格式。好故事能改变房间里的气氛，改变想法，抵达每一个人。",
  "See our work": "看作品",
  "Desert born": "生于荒漠",
  "Rooted in a landscape that outlasts trends, we make stories built to stay.": "扎根于一片比潮流更长久的土地，我们做的是能留下来的故事。",
  "The desert isn't just where we live, it's how we think. Its contrast, scale and grit shape the way we tell stories: bold, direct and grounded in something real.": "荒漠不只是我们生活的地方，更是我们思考的方式。它的反差、尺度和粗粝塑造了我们讲故事的方式：大胆、直接，扎根于真实。",
  "About the studio": "关于工作室",
  "Great stories require great teams": "好故事需要好团队",
  "Get to know the team": "认识团队",
  "President": "总裁",
  "SVP, Development": "高级副总裁，开发",
  "CFO": "首席财务官",
  "VP, Production": "副总裁，制作",
  "Post Production Supervisor": "后期制作总监",
  "Co-founder": "联合创始人",
  "Big stories.": "大故事。",
  "Big buzz.": "大动静。",
  "The latest from Vistareel": "Vistareel 最新动态",
  "News, press and behind-the-scenes stories worth talking about.": "值得一聊的新闻、报道和幕后故事。",
  "Major press": "媒体报道",
  "Host Ada Lin on the season that changed everything": "主持人 Ada Lin 谈改变一切的那一季",
  "\"Second Chance Homes\" premieres this fall": "《重生之家》今秋首播",
  "Ready, set, serve: a kitchen show with heart": "预备，开始，上菜：一档有温度的厨房节目",
  "\"Stand Tall\" earns a daytime award nomination": "《挺直腰杆》获日间奖提名",
  "Contact": "联系",
  "Get in touch with us": "和我们聊聊",
  "Send a note": "发个消息",
  "Pitch us": "提案",
  "Your ideas are welcome": "欢迎你的点子",
  "Pitch an idea": "提交点子",
  "Want to be on television?": "想上电视吗？",
  "Apply to cast": "报名选角",
  "Address": "地址",
  "Explore": "浏览",
  "Follow us": "关注我们",
  "Say hello": "打个招呼",
  "Copyright © Vistareel 2026": "版权所有 © Vistareel 2026",
  "Privacy": "隐私"
}
```

16. Design Constraints (do not deviate):
- Use exactly these colors and no others: `#760000`, `#020202`, `#eee3d1`, `#f85e34`, `#3b758b`, `#f8a351`, `#bd6623`, `#ce1f1a`, plus `rgba(238,227,209,0.4)` for the two about guide lines and the two pinstripe rgba values. Do not introduce additional accent colors.
- Every scene has one flat background color and one text color; no gradients, no shadows, no border-radius anywhere (the © badge's rounded rectangle is the only curve), no blur.
- Scene transitions are clip-path wipes driven by scroll progress only; do not add fades, slides or scroll-reveal animations to text.
- Headlines are 180px (120px on tablets, 72px below `md`) in the display font and nothing else is larger than 193.5px (the clients headline); do not add a second display face.
- Buttons are flat 50px rectangles with the arrow; do not add hover states, outlines or rounded corners.
- Do not add sections, badges, icons, images or copy that are not listed above; the client logos are text cells, not images.
