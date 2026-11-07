Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream-and-tomato retro-poster wine shop page with a full-width red hero block, drawn bottles, starburst stickers, a 36-bottle grid and an EN / 中文 language switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Bowlby+One&family=Leckerli+One&family=Schibsted+Grotesk:wght@400;500&family=Young+Serif&family=Noto+Sans+SC:wght@400;500;700;900&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Schibsted Grotesk", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Young Serif", "Noto Sans SC", serif;
  --font-display: "Bowlby One", "Noto Sans SC", sans-serif;
  --font-script: "Leckerli One", "Noto Sans SC", cursive;
  --color-cream: #ffecbd;
  --color-tomato: #ff3409;
  --color-marigold: #f8a500;
  --color-honey: #eba900;
  --color-sofa: #f37121;
  --color-ink: #1a1a1a;
}
html, body { overflow-x: clip; }
html { background: #ffecbd; color: #000000; -webkit-font-smoothing: antialiased; }
```
Font roles: Schibsted Grotesk 400 / 500 for all UI text, Young Serif 400 only for the promo bar and the footer copyright line, Bowlby One for poster lettering and sticker text, Leckerli One for the hero script word and the logo.

2. Custom CSS Effects (add all of these exactly to `index.css`):
```css
/* paper grain laid over the whole page */
.grain { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); opacity: 0.16; mix-blend-mode: multiply; }
/* stacked-shadow poster lettering */
.poster-type { -webkit-text-stroke: 3px #1a1a1a; paint-order: stroke fill; text-shadow: 1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 5px 5px 0 #1a1a1a, 6px 6px 0 #1a1a1a, 7px 7px 0 #1a1a1a, 8px 8px 0 #1a1a1a; }
.poster-type-sm { -webkit-text-stroke: 2px #1a1a1a; paint-order: stroke fill; text-shadow: 1px 1px 0 #1a1a1a, 2px 2px 0 #1a1a1a, 3px 3px 0 #1a1a1a, 4px 4px 0 #1a1a1a; }
.script-type { -webkit-text-stroke: 3px #1a1a1a; paint-order: stroke fill; text-shadow: 2px 2px 0 #1a1a1a, 4px 4px 0 #1a1a1a, 6px 6px 0 #1a1a1a, 8px 8px 0 #1a1a1a; }
/* orange corduroy sofa: two button tufts, a seat seam at 71% and vertical ribs */
.corduroy { background-color: #f37121; background-image: radial-gradient(circle at 22% 24%, rgba(0,0,0,0.28) 0 7px, transparent 8px), radial-gradient(circle at 78% 24%, rgba(0,0,0,0.28) 0 7px, transparent 8px), linear-gradient(180deg, transparent 0 71%, rgba(0,0,0,0.22) 71% 72%, rgba(0,0,0,0.08) 72% 100%), repeating-linear-gradient(90deg, rgba(0,0,0,0.10) 0 3px, rgba(255,255,255,0.07) 3px 9px); }
/* marquees */
@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.marquee-a { animation: ticker 30s linear infinite; }
.marquee-b { animation: ticker 32s linear infinite; }
/* load fades */
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.promo-in { animation: fadeIn 0.6s ease-in-out both; }
.hero-in { animation: fadeIn 0.4s ease-out both; }
/* product card hovers */
.cart-btn:hover { background-color: #eba900; border-color: #1a1a1a; text-decoration: none; }
.stage:hover { background-color: #fcecc2; }
/* EN / 中文 switch */
.lang button { height: 30px; padding: 0 9px; border: 1px solid #000000; border-radius: 9999px; font-size: 14px; line-height: 28px; background: transparent; color: #000000; }
.lang button[aria-pressed="true"] { background: #1a1a1a; color: #ffecbd; }
@media (max-width: 1023px) { .lang button { height: 28px; padding: 0 7px; font-size: 13px; line-height: 26px; } }
/* Chinese typography */
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .poster-type, html[lang="zh-CN"] .poster-type-sm, html[lang="zh-CN"] .script-type { line-height: 1.15; font-weight: 900; }
html[lang="zh-CN"] .script-type { font-family: "Noto Sans SC", sans-serif; font-size: 64px; margin-top: 8px; }
@media (min-width: 1024px) { html[lang="zh-CN"] .script-type { font-size: 108px; } }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Root: `<div className="relative min-h-screen bg-[#ffecbd] font-sans text-[20px] text-black">`. Its first child is the grain layer `<div className="grain pointer-events-none absolute inset-0 z-[60]" aria-hidden="true" />` (covers the full page height).
- Then, in this exact order: Header, PromoBar, `<main>` (Hero, Marquee A, Categories, Big Cards row 1, Big Cards row 2, Marquee B, Best Sellers heading, Product Grid, Newsletter, FAQ), Footer, Cart Drawer, Chat button.
- All sections are full-bleed 1440px rows separated by 1px black borders (`border-black`); there is no centred max-width wrapper except the footer (`max-w-[1420px]`).
- Two React contexts: `LangContext { lang, setLang }` and `CartContext { count, add, open, setOpen }`. `add()` increments `count` and opens the drawer.
- Scroll reveal helper `Reveal` (used on every photo and drawn bottle below the hero): `<motion.div initial={{ opacity: 0, scale: zoom ? 0.9 : 1 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.2, ease: "easeInOut" }}>`; product bottles use `zoom`, photos and the big-card bottles do not.
- Images: only these two photos, must be exactly these URLs: wood wall `https://picsum.photos/id/307/640/640` (category cards) and coffee cup `https://picsum.photos/id/63/1360/1360` (newsletter). Every bottle, can, sticker, logo and the sofa are drawn in code (section 4); no other images.

4. Drawn Art (copy exactly):
- Bottle shapes (`viewBox="0 0 120 360"`, path `fill={glass}`, `stroke="#1a1a1a"`, `strokeWidth={2}`; capsule = `rect x={nx-1} y={top} width={nw+2} height={cap} rx={2}` filled with `cap`; highlight = `rect x={L+8} y={172} width={5} height={150} rx={2.5} fill="#ffffff" opacity={0.28}`):
```ts
const SHAPES = {
  bordeaux: { d: "M50,20 H70 V115 C70,135 98,140 98,165 V342 Q98,352 88,352 H32 Q22,352 22,342 V165 C22,140 50,135 50,115 Z", nx: 50, nw: 20, top: 20, L: 22, R: 98, cap: 62 },
  burgundy: { d: "M51,20 H69 V100 C69,160 100,170 100,215 V342 Q100,352 90,352 H30 Q20,352 20,342 V215 C20,170 51,160 51,100 Z", nx: 51, nw: 18, top: 20, L: 20, R: 100, cap: 58 },
  flute: { d: "M48,20 H72 V105 C72,165 102,170 102,220 V342 Q102,354 90,354 H30 Q18,354 18,342 V220 C18,170 48,165 48,105 Z", nx: 48, nw: 24, top: 20, L: 18, R: 102, cap: 90 },
  hock: { d: "M53,10 H67 V110 C67,165 92,175 92,215 V344 Q92,352 84,352 H36 Q28,352 28,344 V215 C28,175 53,165 53,110 Z", nx: 53, nw: 14, top: 10, L: 28, R: 92, cap: 60 },
};
```
- Labels (`bw = R - L`, main shape `fill={labelColor}` with a 1.5px `#1a1a1a` stroke, details `fill={labelAccent}`):
  - `rect`: rect `x=L+8 y=230 w=bw-16 h=88 rx=3`; details: rect `x=L+16 y=246 w=bw-32 h=8`, rect `x=L+16 y=262 w=(bw-32)*0.6 h=6`, circle `cx=60 cy=296 r=10`
  - `arch`: path `M{L+8},318 V262 A{r},{r} 0 0 1 {R-8},262 V318 Z` with `r=(bw-16)/2`; details: circle `cx=60 cy=264 r=12`, rect `x=L+18 y=292 w=bw-36 h=6`
  - `circle`: circle `cx=60 cy=272 r=min(bw/2-6, 38)`; details: ring circle `r*0.55` (`fill="none" strokeWidth={4}` in labelAccent), rect `x=48 y=269 w=24 h=6`
  - `oval`: ellipse `cx=60 cy=274 rx=bw/2-8 ry=46`; details: rect `x=60-(rx-12) y=268 w=2*(rx-12) h=10`, circle `cx=60 cy=246 r=6`
  - `band`: rect `x=L y=236 w=bw h=70`; details: rects `y=248` and `y=290` (full width, h=6), circle `cx=60 cy=271 r=9`
  - `diamond`: polygon `60,224 {R-6},274 60,324 {L+6},274`; detail polygon `60,250 {60+(R-66)/2},274 60,298 {60-(54-L)/2},274`
- Four-pack can (`kind: "can"`, `viewBox="0 0 240 220"`): three cans at x = 16, 88, 160 (`rect y=50 w=64 h=150 rx=8` in `glass`, 2px ink stroke), label band `rect y=104 h=46` in `labelColor`, accent dot `circle cx=x+32 cy=127 r=11`, highlight `rect x=x+8 y=62 w=5 h=128 rx=2.5 #ffffff 0.3`, cardboard carrier `rect x=8 y=36 w=224 h=30 rx=6 fill="#c99a5b"` with handle `rect x=100 y=44 w=40 h=12 rx=6` in ink.
- Starburst sticker (`viewBox="0 0 100 100"`, group `rotate(-12 50 50)`): polygon of 40 points alternating radius 50 / 41 around (50, 50) starting at the top (`ang = PI*i/20 - PI/2`), `fill="#1a1a1a"`; three centred `font-display` texts in `#f8a500`: "25%" (`y=44`, size 21), "OFF" (`y=63`, size 17), "ANY SIX" (`y=77`, size 9).
- Logo: `<svg viewBox="0 0 104 40" className="h-[34px] w-auto lg:h-[40px]"><text x="2" y="17" className="font-script" fontSize="18" fill="#1a1a1a">Now &amp;</text><text x="24" y="37" className="font-script" fontSize="20" fill="#1a1a1a">Often</text></svg>`
- Cart star: `<svg viewBox="0 0 48 48" className="absolute inset-0 m-auto h-[40px] w-[40px] lg:h-[52px] lg:w-[52px]"><path d="M24 2 L29 19 L46 24 L29 29 L24 46 L19 29 L2 24 L19 19 Z" fill="#f37121" stroke="#1a1a1a" strokeWidth="1.5" strokeLinejoin="round" /></svg>`

5. The Header (`<header>`, static, not sticky):
- Container: `flex h-[52px] items-center border-b border-black bg-[#ffecbd] lg:h-[60px]`; contains a visually hidden `<h1 className="sr-only">Now & Often, an independent online wine shop</h1>`.
- Animation: none (no entry, no scroll, no hover on links).
- Left: logo link `flex h-full shrink-0 items-center px-3 lg:px-5`.
- Centre: `<nav className="hidden flex-1 items-center justify-center gap-[26px] text-[16px] font-medium lg:flex">` with links Spring Release, Red, White, Orange, Rosé, Sparkling, Zero-Proof, Mixed Sixes, Journal, Account; "Spring Release" and "Mixed Sixes" are `text-[#e63946]`.
- Right: `ml-auto flex h-full items-stretch`, a row of 1px `border-l border-black` cells: Search button (`hidden w-[60px] ... text-[20px] lg:flex`, lucide `Search` size 22 strokeWidth 2.25, aria-label "Search"), Wishlist link (`w-[44px] lg:w-[60px]`, lucide `Heart` 22, aria-label "Wishlist"), Cart button (`relative w-[44px] lg:w-[60px] text-[20px]`, cart star + count `relative text-[16px] lg:text-[20px]`, aria-label "Cart", opens the drawer), the EN / 中文 group (section 18), and below `lg` a text button "Menu" (`flex items-center border-l border-black px-3 text-[16px] font-medium lg:hidden`, no aria-label) that toggles a panel `absolute inset-x-0 top-[52px] z-40 flex flex-col border-b border-black bg-[#ffecbd] text-[18px] font-medium` listing the same ten links (`border-b border-black px-5 py-3`).

6. The Promo Bar:
- Container: `flex h-[42px] items-center justify-center whitespace-nowrap border-b border-black bg-[#f8a500] px-2 text-center font-serif text-[12px] lg:px-4 lg:text-[18px]`.
- Content: `<span className="promo-in">Free shipping on every order over $99, Australia-wide*</span>` (fades in 0.6s on load). No hover.

7. The Hero (`<section className="px-3 pt-3 lg:px-5 lg:pt-5">`):
- Block: `relative flex h-[480px] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-[#ff3409] lg:h-[clamp(580px,40.3vw,724px)]` (580px at 1440 wide, grows with the viewport, capped at 724px).
- Animation: `.hero-in` (opacity 0 → 1, 0.4s ease-out) on the lettering group and the button; no scroll reveal; button hover `hover:bg-[#d29700]` with `transition-colors duration-300`.
- Lettering group `hero-in relative flex min-w-[260px] flex-col items-center text-center lg:min-w-[560px]`:
  - "SPRING" and "RELEASE": `poster-type font-display text-[56px] leading-[0.9] text-[#f8a500] lg:text-[110px]` (two lines)
  - "Party": `script-type font-script -mt-1 -rotate-6 text-[96px] leading-none text-[#fff3dc] lg:-mt-3 lg:text-[170px]`
  - Sticker `absolute -bottom-8 -right-12 h-[78px] w-[78px] lg:-right-20 lg:bottom-0 lg:h-[160px] lg:w-[160px]`
- Button link "Shop the New Release": `hero-in mt-4 flex h-[42px] w-[300px] items-center justify-center rounded-full border-2 border-black bg-[#f8a500] text-[18px] font-medium tracking-[-0.02em] lg:mt-6 lg:w-[364px] lg:text-[22px]`.

8. Marquee A:
- Container: `mt-5 flex h-[42px] items-center overflow-hidden border-y border-black bg-[#ff3409]`; track `marquee-a flex shrink-0 whitespace-nowrap font-medium uppercase text-[22px] lg:text-[26px]` rendering the list twice (so `translateX(-50%)` loops seamlessly).
- Items, each `<span className="px-4">` followed by a `★` span: OVER 900 BOTTLES, NEW DROPS EVERY FRIDAY, MIX ANY SIX, SAVE 25%, FREE TASTING NOTES, SMALL GROWERS FIRST.
- Animation: 30s linear infinite scroll to the left; no hover.

9. Categories (`<section className="flex flex-wrap border-b border-black">`):
- Four links, `w-1/2 p-3 lg:w-1/4 lg:p-5` with right borders between columns (`border-r` on 1 and 3, `lg:border-r` on 2; columns 1–2 also `border-b lg:border-b-0` for the mobile 2 × 2 grid).
- Card art `relative aspect-square overflow-hidden rounded-[20px]` (transparent, no border, no shadow), layers in order: wood photo (`Reveal` fade, `absolute inset-0`, `object-cover`), tint `absolute inset-0 bg-[#b4581f] opacity-60 mix-blend-multiply`, yellow table `absolute inset-x-0 bottom-0 h-[28%] border-t border-black/30 bg-[#f2d21b]`, bottle `absolute bottom-[10%] left-1/2 h-[66%] w-auto -translate-x-1/2`, label `poster-type-sm font-display absolute inset-x-0 top-[52%] -translate-y-1/2 text-center text-[30px] leading-none text-[#f8a500] lg:text-[54px]`, sticker `absolute right-2 top-2 h-[58px] w-[58px] lg:right-3 lg:top-3 lg:h-[100px] lg:w-[100px]`.
- Below: `<h3 className="mt-4 text-[15px] font-medium uppercase leading-none lg:mt-5 lg:text-[25px]">` and `<span className="mt-4 block text-[15px] leading-none">→ → →</span>`.
- Data (label / caption / bottle): RED / RED WINE / `bordeaux #2b1a1f cap #d9a400 rect #2f9d8f + #f8a500`; WHITE / WHITE WINE / `hock #e9d27c cap #f6efe0 arch #ffffff + #2f6fd6`; ROSÉ / ROSÉ WINE / `bordeaux #f2a08a cap #d9a400 oval #f6efe0 + #1a1a1a`; BUBBLY / SPARKLING WINE / `flute #1d1a17 cap #1a1a1a band #cce499 + #1a1a1a`.
- Animation: photo fades in (Reveal); no hover.

10. Big Cards (two rows): row 1 `<section className="flex flex-col border-b border-black lg:flex-row">`, row 2 `<section className="flex flex-col lg:flex-row">`.
- Each card link `border-black p-3 lg:w-1/2 lg:p-5`; the left card adds `border-b lg:border-b-0 lg:border-r`.
- Art `relative aspect-square overflow-hidden rounded-[20px]`: `corduroy absolute inset-0` sofa, bottle in `Reveal` (`absolute bottom-[6%] left-1/2 h-[72%] -translate-x-1/2`), title `poster-type font-display absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[52px] leading-[0.92] lg:text-[112px]` (one `block` span per line, colour inline), sticker `absolute right-[5%] top-[4%] h-[110px] w-[110px] lg:h-[190px] lg:w-[190px]`.
- Below: `<h2 className="mt-4 text-[15px] font-medium uppercase leading-none lg:mt-5 lg:text-[25px]">` and `<span className="mt-2 block text-[13px] font-medium uppercase lg:text-[15px]">SHOP NOW</span>`.
- Data (lines / caption / colour / bottle): ["CULT","PICKS"] / CULT PICKS / `#1f9d45` / `burgundy #e3cf8a cap #1a1a1a arch #f6efe0 + #7a1020`; ["UNDER","$50"] / WINES → UNDER FIFTY / `#9b5de5` / `bordeaux #1d1a17 cap #d72d1f band #e63946 + #ffecbd`; ["UNDER","$30"] / WINES → UNDER THIRTY / `#f8a500` / `hock #e6dc8a cap #f6efe0 circle #cce499 + #1f9d45`; ["ORGANIC"] / ORGANIC WINES / `#1f9d45` / `flute #1d1a17 cap #1a1a1a rect #5ab0c8 + #f8a500`.
- Animation: bottle fades in; no hover.

11. Marquee B: same container classes without `mt-5`; track `marquee-b flex shrink-0 whitespace-nowrap font-medium uppercase text-[18px] tracking-[0.08em] lg:text-[22px]`, separator `✦`, 32s linear infinite. Items: PICKED BY HUMANS, SHIPPED IN 2–4 DAYS, LOCAL & IMPORTED, TASTING BAR OPEN THURSDAYS, NO CODE NEEDED.

12. Best Sellers heading: `<h2 className="p-5 text-[32px] font-medium leading-[60px] tracking-[-0.02em] lg:text-[52px]">Best Sellers This Week</h2>` (exactly 100px tall).

13. Product Grid (`<section className="flex flex-wrap border-t border-black">`, 36 cards, 4 per row on desktop, 2 on mobile):
- Card `<article className="relative flex h-[400px] w-1/2 flex-col border-b border-r border-black p-3 lg:h-[651px] lg:w-1/4 lg:p-5">`:
  - Name `<h4 className="pr-7 text-[13px] font-medium leading-[1.25] lg:text-[16px]">`
  - Prices `mt-1 flex gap-2 text-[13px] lg:text-[16px]`: `<s className="opacity-60">{was}</s><span className="font-medium">{now}</span>`
  - Tag pill `mt-2 self-start rounded-full border border-black px-2 text-[11px] leading-[18px] lg:text-[12px]`, background: Lo-fi / Natural `#cce499`, Classic `#fcecc2`, Fresh Pick and Zero-Proof `#ffffff`
  - Wishlist toggle `absolute right-3 top-[58px] lg:right-5 lg:top-[66px]`, lucide `Heart` 18, filled and stroked `#e63946` when saved, aria-label "Save to wishlist"
  - Stage `stage relative mt-2 flex flex-1 items-center justify-center rounded-[20px] transition-colors duration-300` (hover tint `#fcecc2`): sticker `absolute left-0 top-1 h-[52px] w-[52px] lg:h-[88px] lg:w-[88px]`; when `lastFew`, pill "Last few!" `absolute right-0 top-2 rotate-6 rounded-full border border-black bg-[#e63946] px-2.5 py-1 font-display text-[11px] uppercase leading-none text-[#ffecbd] lg:text-[13px]`; bottle inside `Reveal zoom` sized `h-[230px] lg:h-[400px]` (cans `h-[150px] lg:h-[260px]`)
  - "Add to Cart" button `cart-btn mx-auto mt-2 h-[47px] rounded-[30px] border border-transparent px-[15px] text-[15px] underline underline-offset-4 transition-colors duration-300 lg:h-[62px] lg:rounded-[40px] lg:px-5 lg:text-[20px]` (hover fills `#eba900` with an ink border, no underline); click calls `add()`.
- Data, must be exactly this:
```json
[
  {"name": "Paddock Lane Skin-Contact Riesling 2025", "was": "$34.00", "now": "$25.50", "tag": "Lo-fi / Natural", "kind": "hock", "glass": "#e8c66a", "cap": "#e9e2c8", "label": "arch", "labelColor": "#ffffff", "labelAccent": "#ff3409", "lastFew": false},
  {"name": "Copperhill Adelaide Hills Chardonnay 2024", "was": "$42.00", "now": "$31.50", "tag": "Classic", "kind": "burgundy", "glass": "#e3cf8a", "cap": "#1a1a1a", "label": "oval", "labelColor": "#f6efe0", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Little Comet Sparkling Brut NV", "was": "$48.00", "now": "$36.00", "tag": "Classic", "kind": "flute", "glass": "#2f3b22", "cap": "#d9a400", "label": "rect", "labelColor": "#d72d1f", "labelAccent": "#f8a500", "lastFew": false},
  {"name": "Tidewater Pinot Noir 2025", "was": "$31.00", "now": "$23.25", "tag": "Fresh Pick", "kind": "burgundy", "glass": "#1d1a17", "cap": "#ff7a1a", "label": "band", "labelColor": "#ff8a1f", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Juniper Row Grenache Rosé 2025", "was": "$28.00", "now": "$21.00", "tag": "Lo-fi / Natural", "kind": "bordeaux", "glass": "#f2a08a", "cap": "#f6efe0", "label": "circle", "labelColor": "#9b5de5", "labelAccent": "#ffecbd", "lastFew": true},
  {"name": "Mossgate Field Blend 2024", "was": "$36.00", "now": "$27.00", "tag": "Fresh Pick", "kind": "burgundy", "glass": "#4f5f2a", "cap": "#1a1a1a", "label": "diamond", "labelColor": "#cce499", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Sundial Fiano 2025", "was": "$30.00", "now": "$22.50", "tag": "Fresh Pick", "kind": "bordeaux", "glass": "#e9d27c", "cap": "#f8a500", "label": "rect", "labelColor": "#2f6fd6", "labelAccent": "#ffecbd", "lastFew": false},
  {"name": "Hollow Oak Shiraz 2023", "was": "$45.00", "now": "$33.75", "tag": "Classic", "kind": "bordeaux", "glass": "#1d1a17", "cap": "#7a1020", "label": "oval", "labelColor": "#f6efe0", "labelAccent": "#7a1020", "lastFew": false},
  {"name": "Bluebell Pét-Nat Rosé 2025", "was": "$33.00", "now": "$24.75", "tag": "Lo-fi / Natural", "kind": "flute", "glass": "#f39a86", "cap": "#2f6fd6", "label": "arch", "labelColor": "#2f6fd6", "labelAccent": "#ffffff", "lastFew": false},
  {"name": "Stonefruit Club Sauvignon Blanc 2025", "was": "$24.00", "now": "$18.00", "tag": "Fresh Pick", "kind": "bordeaux", "glass": "#e7dc8e", "cap": "#cce499", "label": "band", "labelColor": "#f8a500", "labelAccent": "#ff3409", "lastFew": false},
  {"name": "Marigold Orange Pinot Gris 2025", "was": "$38.00", "now": "$28.50", "tag": "Lo-fi / Natural", "kind": "hock", "glass": "#e5902f", "cap": "#1a1a1a", "label": "circle", "labelColor": "#ffecbd", "labelAccent": "#e5902f", "lastFew": false},
  {"name": "Night Heron Nebbiolo 2022", "was": "$64.00", "now": "$48.00", "tag": "Classic", "kind": "burgundy", "glass": "#1d1a17", "cap": "#1a1a1a", "label": "rect", "labelColor": "#14213d", "labelAccent": "#f8a500", "lastFew": false},
  {"name": "Ferris Wheel Lambrusco NV", "was": "$26.00", "now": "$19.50", "tag": "Fresh Pick", "kind": "flute", "glass": "#1d1a17", "cap": "#e63946", "label": "circle", "labelColor": "#e63946", "labelAccent": "#ffffff", "lastFew": false},
  {"name": "Saltbush Vermentino 2025", "was": "$29.00", "now": "$21.75", "tag": "Fresh Pick", "kind": "hock", "glass": "#e3d98c", "cap": "#3a8f5c", "label": "diamond", "labelColor": "#ffffff", "labelAccent": "#3a8f5c", "lastFew": false},
  {"name": "Red Kite Cabernet Sauvignon 2022", "was": "$52.00", "now": "$39.00", "tag": "Classic", "kind": "bordeaux", "glass": "#1d1a17", "cap": "#1a1a1a", "label": "rect", "labelColor": "#f6efe0", "labelAccent": "#d72d1f", "lastFew": false},
  {"name": "Lemon Grove Spritz Can 4-Pack", "was": "$18.00", "now": "$13.50", "tag": "Fresh Pick", "kind": "can", "glass": "#f6d23a", "cap": "#ffffff", "label": "band", "labelColor": "#ffffff", "labelAccent": "#ff3409", "lastFew": false},
  {"name": "Quarry Road Chenin Blanc 2024", "was": "$35.00", "now": "$26.25", "tag": "Lo-fi / Natural", "kind": "burgundy", "glass": "#e6cf7a", "cap": "#8a5a1c", "label": "arch", "labelColor": "#f8a500", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Velvet Hour Gamay 2025", "was": "$32.00", "now": "$24.00", "tag": "Fresh Pick", "kind": "burgundy", "glass": "#2b1a1f", "cap": "#9b5de5", "label": "oval", "labelColor": "#9b5de5", "labelAccent": "#ffecbd", "lastFew": false},
  {"name": "Wild Fennel Blanc de Blancs NV", "was": "$72.00", "now": "$54.00", "tag": "Classic", "kind": "flute", "glass": "#2f3b22", "cap": "#e9e2c8", "label": "rect", "labelColor": "#f6efe0", "labelAccent": "#2f3b22", "lastFew": true},
  {"name": "Dusty Boots Tempranillo 2023", "was": "$27.00", "now": "$20.25", "tag": "Classic", "kind": "bordeaux", "glass": "#1d1a17", "cap": "#b5561d", "label": "band", "labelColor": "#b5561d", "labelAccent": "#ffecbd", "lastFew": false},
  {"name": "Seaglass Albariño 2025", "was": "$31.00", "now": "$23.25", "tag": "Fresh Pick", "kind": "hock", "glass": "#dcd98e", "cap": "#5ab0c8", "label": "circle", "labelColor": "#5ab0c8", "labelAccent": "#ffffff", "lastFew": false},
  {"name": "Moth & Lantern Syrah 2024", "was": "$39.00", "now": "$29.25", "tag": "Lo-fi / Natural", "kind": "burgundy", "glass": "#1d1a17", "cap": "#f8a500", "label": "diamond", "labelColor": "#1a1a1a", "labelAccent": "#f8a500", "lastFew": false},
  {"name": "Coral Bay Rosé 2025", "was": "$22.00", "now": "$16.50", "tag": "Fresh Pick", "kind": "bordeaux", "glass": "#f4a294", "cap": "#ff3409", "label": "oval", "labelColor": "#ffffff", "labelAccent": "#ff3409", "lastFew": false},
  {"name": "High Meadow Grüner Veltliner 2025", "was": "$34.00", "now": "$25.50", "tag": "Classic", "kind": "hock", "glass": "#e2dc90", "cap": "#1a1a1a", "label": "rect", "labelColor": "#cce499", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Tin Roof Montepulciano 2024", "was": "$25.00", "now": "$18.75", "tag": "Fresh Pick", "kind": "bordeaux", "glass": "#2b1a1f", "cap": "#9aa3a8", "label": "band", "labelColor": "#9aa3a8", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Honeycomb Late Harvest Semillon 2023", "was": "$30.00", "now": "$22.50", "tag": "Classic", "kind": "hock", "glass": "#d99a2b", "cap": "#f8a500", "label": "arch", "labelColor": "#ffecbd", "labelAccent": "#d99a2b", "lastFew": false},
  {"name": "Pepperberry Sangiovese 2024", "was": "$33.00", "now": "$24.75", "tag": "Lo-fi / Natural", "kind": "burgundy", "glass": "#2b1a1f", "cap": "#d72d1f", "label": "circle", "labelColor": "#ffecbd", "labelAccent": "#d72d1f", "lastFew": false},
  {"name": "Blood Orange Soda 4-Pack", "was": "$16.00", "now": "$12.00", "tag": "Zero-Proof", "kind": "can", "glass": "#ff7a1a", "cap": "#ffffff", "label": "band", "labelColor": "#ffecbd", "labelAccent": "#7a1020", "lastFew": false},
  {"name": "Bright Side Prosecco NV", "was": "$24.00", "now": "$18.00", "tag": "Fresh Pick", "kind": "flute", "glass": "#2f3b22", "cap": "#f8a500", "label": "oval", "labelColor": "#f8a500", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Cinder Cone Mencía 2023", "was": "$41.00", "now": "$30.75", "tag": "Lo-fi / Natural", "kind": "bordeaux", "glass": "#1d1a17", "cap": "#1a1a1a", "label": "diamond", "labelColor": "#ff3409", "labelAccent": "#1a1a1a", "lastFew": false},
  {"name": "Pale Moon Pinot Blanc 2025", "was": "$29.00", "now": "$21.75", "tag": "Fresh Pick", "kind": "burgundy", "glass": "#ece0a0", "cap": "#cfd6e6", "label": "circle", "labelColor": "#14213d", "labelAccent": "#ffecbd", "lastFew": false},
  {"name": "Old Fence Mataro 2022", "was": "$46.00", "now": "$34.50", "tag": "Classic", "kind": "bordeaux", "glass": "#1d1a17", "cap": "#5a3a1a", "label": "rect", "labelColor": "#e9d8b4", "labelAccent": "#5a3a1a", "lastFew": false},
  {"name": "Cloudline Riesling 2024", "was": "$27.00", "now": "$20.25", "tag": "Classic", "kind": "hock", "glass": "#e6dc8a", "cap": "#5ab0c8", "label": "band", "labelColor": "#ffffff", "labelAccent": "#5ab0c8", "lastFew": false},
  {"name": "Kingfisher Chilled Red 2025", "was": "$28.00", "now": "$21.00", "tag": "Lo-fi / Natural", "kind": "burgundy", "glass": "#3a1a22", "cap": "#2f9d8f", "label": "arch", "labelColor": "#2f9d8f", "labelAccent": "#ffecbd", "lastFew": false},
  {"name": "Lighthouse Crémant Rosé NV", "was": "$54.00", "now": "$40.50", "tag": "Classic", "kind": "flute", "glass": "#f2a08a", "cap": "#f6efe0", "label": "oval", "labelColor": "#ffffff", "labelAccent": "#e63946", "lastFew": false},
  {"name": "Field Day Zero-Alc Sparkling NV", "was": "$20.00", "now": "$15.00", "tag": "Zero-Proof", "kind": "flute", "glass": "#2f3b22", "cap": "#cce499", "label": "rect", "labelColor": "#cce499", "labelAccent": "#2f3b22", "lastFew": false}
]
```

14. Newsletter (`<section className="flex flex-col border-b border-black lg:flex-row">`):
- Left `border-b border-black p-3 lg:w-1/2 lg:border-b-0 lg:border-r lg:p-5`: coffee photo in `Reveal`, `aspect-square w-full rounded-[20px] object-cover`, alt "Coffee cup on a red table".
- Right `p-3 lg:w-1/2 lg:p-5`: `<h2 className="text-[45px] font-medium leading-none tracking-[-0.02em] lg:text-[60px]">Stay in the loop!</h2>`; `<h3 className="mt-6 text-[15px] font-medium uppercase leading-[1.05] lg:text-[25px]">JOIN OUR LIST FOR FIRST DIBS ON NEW RELEASES, SMALL-BATCH ALLOCATIONS, TASTING NIGHTS AND THE ODD BOTTLE WE CAN'T STOP TALKING ABOUT.</h3>`; form `mt-6 flex flex-col gap-4`: email input placeholder "Your email" (`h-[47px] rounded-[40px] border border-black bg-transparent px-5 text-[15px] placeholder:text-black/50 lg:h-[62px] lg:text-[20px]`) and button "Sign Me Up!" (`h-[47px] rounded-[40px] bg-[#eba900] text-[15px] transition-colors duration-300 hover:bg-[#d29700] lg:h-[62px] lg:text-[20px]`); `<p className="mt-4 text-[15px] lg:text-[20px]">One email a week, tops. Unsubscribe anytime and we'll still be friends.</p>`.
- Animation: photo fades in; button hover only.

15. FAQ (`<section className="px-3 pb-5 pt-3 text-center text-[#1a1a1a] lg:px-5">`):
- `<h2 className="text-[32px] font-medium leading-[1.2]">FAQs</h2>`, list `mt-5 flex flex-col gap-3 text-left`.
- Each row `rounded-[20px] border border-black bg-[#eba900]`, question button `flex h-[62px] w-full items-center justify-between gap-4 px-5 text-left text-[15px] font-medium lg:text-[16px]` with `aria-expanded` and lucide `ChevronDown` 20 (strokeWidth 2.5, `transition-transform duration-300`, `rotate-180` when open); answer `<p className="px-5 pb-5 text-[15px] leading-[1.4] lg:text-[17px]">` rendered only when open; one row open at a time.
- Questions and answers:
  - How does the mix-six deal work? — Add any six bottles to your cart and 25% comes off automatically at checkout. Mix reds, whites and bubbles however you like.
  - Do I need a discount code? — Nope. The discount applies on its own once six bottles are in your cart.
  - Can I combine it with other offers? — The mix-six deal can't be stacked with other codes, but it does work with free shipping over $99.
  - Will sold-out bottles come back? — Some do. Hit the heart on a bottle to save it and we'll email you when the next allocation lands.
  - How long does delivery take? — Most orders ship within one business day and arrive in 2–4 business days, depending on where you are.
  - What if I need my order sooner? — Email us before 11am and we'll do our best to get it on the same-day courier in metro areas.

16. Footer (`<footer className="border-t border-black px-5 py-10 text-center text-[#1a1a1a] lg:px-10">`, inner `mx-auto w-full max-w-[1420px]`):
- Links `<ul className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[14px] lg:text-[15px]">`: About, Shipping & Delivery, Contact, The Club, Wine Index, Account, Privacy, Gift Cards, Instagram, Terms, Careers (`hover:underline`).
- `<p className="mt-8 font-serif text-[16px]">© 2026 Now & Often</p>`
- `mt-8 space-y-1 text-[14px] leading-[1.45]` with four paragraphs: "Now & Often supports the responsible service of alcohol." / "It is against the law to sell or supply alcohol to, or to obtain alcohol on behalf of, a person under the age of 18 years." / "Liquor licence no. 00000000 (placeholder)." / "We accept all major cards and digital wallets."

17. Cart Drawer and Chat button:
- Backdrop `fixed inset-0 z-40 bg-[rgba(89,97,29,0.5)] transition-opacity duration-300`, `opacity-0 pointer-events-none` when closed; click closes.
- Drawer `<aside className="fixed right-0 top-0 z-50 flex h-full w-[92vw] max-w-[400px] flex-col border-l border-black bg-[#ffecbd] transition-transform duration-300">`, `translate-x-full` when closed. Header row `flex items-center justify-between border-b border-black px-5 py-4`: "Your Cart (count)" `text-[25px] font-medium leading-none` + close button lucide `X` 24 (aria-label "Close cart"). Then "Six bottles unlocks 25% off. Keep adding!" (`px-5 py-4 text-[16px]`), a progress track `mx-5 h-[10px] overflow-hidden rounded-full border border-black` with `bg-[#ff3409]` fill at `min(100, count/6*100)%`, "Pair it with" (`mt-6 px-5 pb-2 text-[16px] font-medium uppercase`), five rows `flex items-center gap-3 border-t border-black px-5 py-3` (48px bottle, name + price `text-[15px]`, button "Add" `h-[31px] w-[120px] border border-[#eba900] bg-[#eba900] text-[15px] hover:bg-[#d29700]` calling `add()`): Picnic Rosé Can $9.00 (`bordeaux #f2a08a cap #f6efe0 circle #ffffff + #ff3409`), Ginger Fizz Soda $6.00 (`hock #e9d27c cap #1a1a1a band #f8a500 + #1a1a1a`), House Red 1L $22.00 (`burgundy #2b1a1f cap #d72d1f rect #f6efe0 + #d72d1f`), Olive Oil Crisps $7.50 (`flute #4f5f2a cap #cce499 oval #cce499 + #1a1a1a`), Tinned Sardines $12.00 (`bordeaux #5ab0c8 cap #1a1a1a diamond #ffecbd + #1a1a1a`). Footer `border-t border-black p-5`: "Subtotal" / "$0.00" row and "Checkout →" button `h-[48px] w-full rounded-full bg-[#eb6e15] text-[18px] text-[#ffecbd]`.
- Chat button `fixed bottom-5 right-5 z-30 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#eb6e15] text-[#ffecbd] shadow-[0_8px_24px_rgba(0,0,0,0.16)]`, lucide `MessageCircle` 26, aria-label "Chat with us".

18. Language (EN / 中文):
- In the header's right cell row: `<div role="group" aria-label="Language" className="lang flex items-center gap-1 border-l border-black px-2 lg:px-3">` with `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>` using `aria-pressed` for the active one (styles in section 2). Visible at every width.
- Default `en`; store the choice in `localStorage.lang` (wrap reads and writes in try/catch); set `<html lang>` to `en` or `zh-CN`.
- `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, `aria-label`, `alt` and `placeholder` goes through `t()`. Prices, "25%", "EN", "中文" and the brand "Now & Often" stay as they are.
- Chinese dictionary, must be exactly this:
```json
{
  "Now & Often, an independent online wine shop": "Now & Often 独立葡萄酒网店",
  "Now & Often — Independent Wine Shop": "Now & Often — 独立葡萄酒网店",
  "Spring Release": "春季新酒",
  "Red": "红葡萄",
  "White": "白葡萄",
  "Orange": "橙酒",
  "Rosé": "桃红",
  "Sparkling": "起泡",
  "Zero-Proof": "无醇",
  "Mixed Sixes": "任选六瓶",
  "Journal": "酒志",
  "Account": "账户",
  "Search": "搜索",
  "Wishlist": "心愿单",
  "Cart": "购物车",
  "Language": "语言",
  "Menu": "菜单",
  "Free shipping on every order over $99, Australia-wide*": "全澳订单满 $99 免运费*",
  "SPRING": "春季",
  "RELEASE": "新酒",
  "Party": "派对",
  "Shop the New Release": "选购春季新酒",
  "OFF": "立减",
  "ANY SIX": "任选六瓶",
  "OVER 900 BOTTLES": "900 多款酒",
  "NEW DROPS EVERY FRIDAY": "每周五上新",
  "MIX ANY SIX, SAVE 25%": "任选六瓶享七五折",
  "FREE TASTING NOTES": "附赠品鉴笔记",
  "SMALL GROWERS FIRST": "小农酒庄优先",
  "PICKED BY HUMANS": "真人挑选",
  "SHIPPED IN 2–4 DAYS": "2–4 天送达",
  "LOCAL & IMPORTED": "本地与进口",
  "TASTING BAR OPEN THURSDAYS": "周四品鉴吧开放",
  "NO CODE NEEDED": "无需优惠码",
  "RED": "红",
  "WHITE": "白",
  "ROSÉ": "桃红",
  "BUBBLY": "起泡",
  "RED WINE": "红葡萄酒",
  "WHITE WINE": "白葡萄酒",
  "ROSÉ WINE": "桃红葡萄酒",
  "SPARKLING WINE": "起泡酒",
  "CULT": "收藏级",
  "PICKS": "精选",
  "UNDER": "低于",
  "ORGANIC": "有机",
  "CULT PICKS": "收藏级精选",
  "WINES → UNDER FIFTY": "五十元以内的酒",
  "WINES → UNDER THIRTY": "三十元以内的酒",
  "ORGANIC WINES": "有机葡萄酒",
  "SHOP NOW": "去逛逛",
  "Best Sellers This Week": "本周热卖",
  "Lo-fi / Natural": "低干预 / 自然",
  "Classic": "经典",
  "Fresh Pick": "新鲜精选",
  "Last few!": "最后几瓶！",
  "Add to Cart": "加入购物车",
  "Save to wishlist": "收藏",
  "Stay in the loop!": "别错过！",
  "JOIN OUR LIST FOR FIRST DIBS ON NEW RELEASES, SMALL-BATCH ALLOCATIONS, TASTING NIGHTS AND THE ODD BOTTLE WE CAN'T STOP TALKING ABOUT.": "加入我们的邮件名单，抢先拿到新酒发布、小批量配额和品鉴夜邀请，还有那些让我们念念不忘的怪酒。",
  "Your email": "你的邮箱",
  "Sign Me Up!": "帮我订阅！",
  "One email a week, tops. Unsubscribe anytime and we'll still be friends.": "每周最多一封，随时退订，我们依然是朋友。",
  "Coffee cup on a red table": "红色桌面上的一杯咖啡",
  "FAQs": "常见问题",
  "How does the mix-six deal work?": "任选六瓶优惠怎么算？",
  "Add any six bottles to your cart and 25% comes off automatically at checkout. Mix reds, whites and bubbles however you like.": "购物车里放满任意六瓶，结账时自动减 25%。红、白、起泡随你搭配。",
  "Do I need a discount code?": "需要优惠码吗？",
  "Nope. The discount applies on its own once six bottles are in your cart.": "不需要。购物车凑满六瓶，折扣会自动生效。",
  "Can I combine it with other offers?": "能和其他优惠叠加吗？",
  "The mix-six deal can't be stacked with other codes, but it does work with free shipping over $99.": "任选六瓶不能和其他优惠码叠加，但满 $99 免运费照样有效。",
  "Will sold-out bottles come back?": "售罄的酒还会补货吗？",
  "Some do. Hit the heart on a bottle to save it and we'll email you when the next allocation lands.": "有些会。点酒款上的爱心收藏，下一批到货时我们发邮件告诉你。",
  "How long does delivery take?": "多久能送到？",
  "Most orders ship within one business day and arrive in 2–4 business days, depending on where you are.": "大多数订单一个工作日内发货，2–4 个工作日送达，具体看你所在的地区。",
  "What if I need my order sooner?": "急着要怎么办？",
  "Email us before 11am and we'll do our best to get it on the same-day courier in metro areas.": "上午 11 点前发邮件给我们，市区订单我们会尽量安排当日快递。",
  "About": "关于我们",
  "Shipping & Delivery": "配送说明",
  "Contact": "联系我们",
  "The Club": "会员俱乐部",
  "Wine Index": "酒款索引",
  "Privacy": "隐私政策",
  "Gift Cards": "礼品卡",
  "Terms": "条款",
  "Careers": "加入我们",
  "Now & Often supports the responsible service of alcohol.": "Now & Often 支持负责任地提供酒类。",
  "It is against the law to sell or supply alcohol to, or to obtain alcohol on behalf of, a person under the age of 18 years.": "向未满 18 岁的人出售或提供酒类，或替其购买酒类，均属违法。",
  "Liquor licence no. 00000000 (placeholder).": "酒类经营许可证号 00000000（占位）。",
  "We accept all major cards and digital wallets.": "支持主流银行卡和电子钱包付款。",
  "Your Cart": "购物车",
  "Close cart": "关闭购物车",
  "Six bottles unlocks 25% off. Keep adding!": "凑满六瓶立减 25%，继续加吧！",
  "Pair it with": "搭配推荐",
  "Add": "添加",
  "Subtotal": "小计",
  "Checkout →": "去结账 →",
  "Chat with us": "联系我们",
  "Paddock Lane Skin-Contact Riesling 2025": "帕多克巷 浸皮雷司令 2025",
  "Copperhill Adelaide Hills Chardonnay 2024": "铜丘 阿德莱德山 霞多丽 2024",
  "Little Comet Sparkling Brut NV": "小彗星 干型起泡酒 无年份",
  "Tidewater Pinot Noir 2025": "潮水 黑皮诺 2025",
  "Juniper Row Grenache Rosé 2025": "杜松小径 歌海娜桃红 2025",
  "Mossgate Field Blend 2024": "苔门 田间混酿 2024",
  "Sundial Fiano 2025": "日晷 菲亚诺 2025",
  "Hollow Oak Shiraz 2023": "空心橡木 西拉 2023",
  "Bluebell Pét-Nat Rosé 2025": "蓝铃花 自然起泡桃红 2025",
  "Stonefruit Club Sauvignon Blanc 2025": "核果俱乐部 长相思 2025",
  "Marigold Orange Pinot Gris 2025": "金盏花 橙酒灰皮诺 2025",
  "Night Heron Nebbiolo 2022": "夜鹭 内比奥罗 2022",
  "Ferris Wheel Lambrusco NV": "摩天轮 蓝布鲁斯科 无年份",
  "Saltbush Vermentino 2025": "滨藜 维蒙蒂诺 2025",
  "Red Kite Cabernet Sauvignon 2022": "红鸢 赤霞珠 2022",
  "Lemon Grove Spritz Can 4-Pack": "柠檬园 气泡酒罐装 四连包",
  "Quarry Road Chenin Blanc 2024": "采石路 白诗南 2024",
  "Velvet Hour Gamay 2025": "丝绒时刻 佳美 2025",
  "Wild Fennel Blanc de Blancs NV": "野茴香 白中白 无年份",
  "Dusty Boots Tempranillo 2023": "旧靴子 丹魄 2023",
  "Seaglass Albariño 2025": "海玻璃 阿尔巴利诺 2025",
  "Moth & Lantern Syrah 2024": "飞蛾与灯笼 西拉 2024",
  "Coral Bay Rosé 2025": "珊瑚湾 桃红 2025",
  "High Meadow Grüner Veltliner 2025": "高地草甸 绿维特利纳 2025",
  "Tin Roof Montepulciano 2024": "铁皮屋顶 蒙特布查诺 2024",
  "Honeycomb Late Harvest Semillon 2023": "蜂巢 晚收赛美蓉 2023",
  "Pepperberry Sangiovese 2024": "胡椒莓 桑娇维塞 2024",
  "Blood Orange Soda 4-Pack": "血橙苏打 四连包",
  "Bright Side Prosecco NV": "向阳面 普罗塞克 无年份",
  "Cinder Cone Mencía 2023": "火山锥 门西亚 2023",
  "Pale Moon Pinot Blanc 2025": "淡月 白皮诺 2025",
  "Old Fence Mataro 2022": "老篱笆 马塔罗 2022",
  "Cloudline Riesling 2024": "云线 雷司令 2024",
  "Kingfisher Chilled Red 2025": "翠鸟 冰镇红 2025",
  "Lighthouse Crémant Rosé NV": "灯塔 克雷芒桃红 无年份",
  "Field Day Zero-Alc Sparkling NV": "田野日 无醇起泡 无年份",
  "Picnic Rosé Can": "野餐桃红罐装",
  "Ginger Fizz Soda": "姜汁气泡苏打",
  "House Red 1L": "招牌红酒 1 升装",
  "Olive Oil Crisps": "橄榄油薯片",
  "Tinned Sardines": "罐装沙丁鱼"
}
```

19. Responsive Notes:
- Below `lg` (1024px): nav links hidden, Search hidden, "Menu" text button shown; promo bar 12px; hero 480px tall (desktop 580–724px) with 56px / 96px lettering; categories become a 2 × 2 grid; big cards and newsletter stack to one column; product grid 2 per row with 400px cards; buttons become 47px tall with 30px radius and 15px text; body copy 15px.
- Respect `prefers-reduced-motion` (section 2 rule) and render reveals without motion.

20. Design Constraints (do not deviate):
- Use only these colours: cream `#ffecbd`, tomato `#ff3409`, marigold `#f8a500`, honey `#eba900` (hover `#d29700`), sofa orange `#f37121`, chat orange `#eb6e15`, ink `#000000` / `#1a1a1a`, nav red `#e63946`, wood tint `#b4581f`, table yellow `#f2d21b`, panel cream `#fcecc2`, pale green `#cce499`, olive backdrop `rgba(89,97,29,0.5)`, plus the listed lettering and bottle colours.
- Every divider is a 1px solid black line; rows and columns meet edge to edge with no gaps or gutters between them.
- Only one box-shadow on the page: the chat button. Cards, photos and buttons have no shadows; depth on lettering comes only from the stacked `text-shadow` classes.
- Corner radius is 20px for all art frames and FAQ rows, 40px (30px mobile) for the cart / form buttons, fully round for the hero button, tag pills and the language switch; the drawer's "Add" buttons are square.
- Body and heading weights are only 400 and 500; all display lettering uses Bowlby One or Leckerli One, never a bold sans.
- No photographs of products: every bottle, can, sticker and the sofa is drawn as specified.
- Do not add sections, carousels, badges, icons or copy that are not listed above.
