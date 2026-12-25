Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cream-and-orange shop for engraved wooden race trophies: a rounded photo hero with a price sticker, a six-card gift guide, a ten-product grid, a dark four-step block, an orange CTA, photo cards, review and photo carousels, an FAQ and a dark footer, with an EN / 中文 language switch in the header.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet: `https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700&family=Plus+Jakarta+Sans:wght@800&family=Noto+Sans+SC:wght@400;500;700;900&display=swap`. Manrope is the body font (`--font-sans`), Plus Jakarta Sans 800 is the display font for every big heading (`--font-display`), Noto Sans SC is the Chinese fallback in both stacks.
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Manrope", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Plus Jakarta Sans", "Noto Sans SC", ui-sans-serif, sans-serif;
  --color-cream: #fff5e9;
  --color-peach: #ffe7d2;
  --color-ink: #201100;
  --color-orange: #ff6500;
  --color-line: #ededed;
  --color-mist: #d9d9d9;
  --color-muted: #7a7a7a;
}
html, body { overflow-x: clip; }
html { background: #fff5e9; color: #201100; -webkit-font-smoothing: antialiased; }
```

2. Custom CSS Effects:
Add this exact CSS for the marquee strips, the language switch, the Chinese typography rules and reduced motion:
```css
.marquee-track { animation: marquee 20s linear infinite; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.lang-switch { display: inline-flex; height: 40px; align-items: center; gap: 2px; border-radius: 5px; border: 1px solid rgba(32,17,0,0.15); padding: 3px; }
.lang-switch button { height: 32px; min-width: 34px; border-radius: 3px; padding: 0 6px; font-size: 12px; font-weight: 700; color: #201100; white-space: nowrap; transition: background-color .15s, color .15s; }
.lang-switch button[aria-pressed="true"] { background: #201100; color: #ffffff; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] .h-display { line-height: 1.3; font-weight: 900; }
html[lang="zh-CN"] h1 { word-break: keep-all; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<div>` with exactly `min-h-screen bg-cream font-sans text-ink`. It holds the `<header>` (absolutely positioned) and a `<main className="pt-[100px] xl:pt-[130px]">` with the sections in this exact order: Hero, Countdown bar, Gift guide, Products, Steps, Orange CTA, Why order, Reviews heading, Reviews carousel, Photo carousel, FAQ, Our story, Footer.
- No background image or video behind the page; the page background is the flat cream `#fff5e9`.
- Shared class strings (use them exactly wherever this prompt names them):
  - `BTN_INK` = `btn inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[5px] px-[15px] text-[14px] font-bold bg-ink text-white transition-colors duration-150 hover:bg-orange`
  - `BTN_ORANGE` = `btn inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[5px] px-[15px] text-[14px] font-bold bg-orange text-white transition-colors duration-150 hover:bg-[#3b2208]`
  - `BTN_WHITE` = `btn inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[5px] px-[15px] text-[14px] font-bold border border-mist bg-white text-ink shadow-[inset_0_0_0_0_rgba(32,17,0,0)] transition-[box-shadow] duration-150 hover:shadow-[inset_0_0_0_2px_#201100]`
  - `H2` = `font-display text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] h-display`
  - `EYEBROW` = `text-[13px] font-bold leading-[18px]`
  - `GRID` = `mx-auto grid max-w-[1680px] grid-cols-24 gap-x-[15px]` (a 24-column grid; every section below places its children with `col-span-*` / `col-start-*` on it)
  - `PAD` = `px-[15px] md:px-[45px]`
- Every photo fades in with motion: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.1, ease: "easeOut" }}` (a small `FadeImg` wrapper around `motion.img`). There are no other entrance or scroll-reveal animations on the page.

4. Self-drawn graphics and photos:
- Every photo on the page is an Unsplash URL of the form `https://images.unsplash.com/photo-{id}?w={w}&h={h}&q=80&auto=format&fit=crop` (a helper `U(id, w, h)` builds it). The URLs are written out in full in each section below and must be used exactly; there are no drawn product or step illustrations.
- `starburst(cx, cy, r1, r2, n)` returns the `points` string of a 2n-point star: for `i` in `0..2n-1`, radius `r1` when `i` is even and `r2` when odd, angle `PI * i / n - PI / 2`, each point `x.toFixed(1),y.toFixed(1)` joined with spaces.
- Logo mark (`viewBox="0 0 32 32"`): `<rect width="32" height="32" rx="8" fill="#ff6500"/><polyline points="7,22 12,14 17,18 21,9 25,13" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, followed by the lowercase wordmark "burlwood" in a `<span>`.

5. Marquee strip (used inside the Hero and the Footer):
- Container: `flex h-[69px] items-center overflow-hidden bg-orange` plus `rounded-b-[10px]` (Hero) or `rounded-t-[10px]` (Footer).
- Track: `marquee-track flex w-max` holding the five items twice (second copy `aria-hidden`).
- Item: `flex shrink-0 items-center gap-[12px] pr-[24px]` = lucide icon `size={26} className="text-ink"` + `<span className="text-[14px] font-bold text-ink">` text + a second span "•" with the same classes. Items: Heart "1% of every sale funds trail restoration"; TreePine "Wood from sustainably managed forests"; ScanLine "Precision laser engraving"; Hammer "Designed and made in our own workshop"; Truck "Shipped in 72 working hours".
- Animation: the 20s linear infinite marquee from section 2. No hover effect.

6. The Header (`<header>`):
- Container: `absolute inset-x-0 top-0 z-30`. Animation: none. Not sticky.
- Promo bar: `flex h-[30px] items-center justify-center gap-[6px] bg-ink px-[15px] text-white` with lucide `Rocket size={14} className="shrink-0 text-orange"` and `<p className="truncate text-[12px] font-medium leading-[16.8px] tracking-[-0.01em]">Launch offer: every engraved trophy 49 € instead of 59 €</p>`.
- Main row: `<div className={PAD}>` > `GRID` + `h-[70px] items-center xl:h-[100px]`, three zones:
  - Left (`col-span-9 hidden items-center gap-[15px] xl:flex`): `<a className={BTN_ORANGE}>Make a trophy</a>`, then links "Trophies" and "Our story" (`text-[15px] font-bold text-ink transition-colors duration-150 hover:text-orange`).
  - Centre (`col-span-9 flex items-center gap-[6px] xl:col-span-6 xl:justify-center`, `aria-label="Burlwood home"`): logo mark `size-[24px] xl:size-[36px]` + wordmark `font-display text-[22px] font-extrabold leading-none tracking-[-0.05em] text-ink xl:text-[40px]`.
  - Right (`col-span-15 flex items-center justify-end gap-[5px] xl:col-span-9 xl:gap-[15px]`): links "Questions?" (`CircleHelp size={16}`) and "Search" (`Search size={16}`) with `hidden items-center gap-[6px] text-[14px] font-bold text-ink transition-colors duration-150 hover:text-orange xl:inline-flex`; mobile-only buttons `inline-flex size-10 items-center justify-center rounded-[5px] xl:hidden` — one `bg-orange text-white` with `AlignJustify size={20}` (`aria-label="Shop categories"`, toggles the drawer, `aria-expanded`) and one `bg-ink text-white` with `Search size={18}` (`aria-label="Search"`); the cart link `BTN_INK` + `gap-[6px] max-xl:w-10 max-xl:px-0` containing `ShoppingBag size={16}`, `<span className="hidden xl:inline">Cart</span>` and `<sup className="hidden text-[10px] xl:inline">(0)</sup>`; then the language switch `<div role="group" aria-label="Language" className="lang-switch">` with two buttons "EN" and "中文".
- Drawer (below `xl`, shown when the orange button is open): `<nav className="mx-[15px] rounded-[10px] bg-white p-[15px] xl:hidden">` with links Make a trophy, Trophies, Our story, Questions? (`block py-[10px] text-[15px] font-bold text-ink`). Clicking a link closes the drawer.

7. The Hero (`<section className={PAD}>` > `mx-auto max-w-[1680px]`):
- Animation: no entrance animation; the photo uses the FadeImg fade; buttons hover per their class strings.
- Inner `relative` wrapper holding, in this DOM order:
  - Text block: `relative z-10 flex flex-col items-center px-[5px] pb-[20px] pt-[10px] text-center text-ink md:absolute md:inset-x-0 md:bottom-[76px] md:p-0 md:text-white` (above the photo on mobile, overlaid on the photo bottom from `md`).
    - `<h1 className="font-display text-[30px] font-extrabold leading-[36px] tracking-[-0.02em] h-display md:max-w-[560px]">This year, give them their race — every kilometre, engraved in wood</h1>`
    - `<p className="mt-[16px] max-w-[440px] text-[14px] font-medium leading-[20px]">Their route, their finish time and your note on a trophy made by hand. Order by 19 December and it is under the tree.</p>`
    - Buttons row `mt-[20px] flex w-full flex-col items-center gap-[10px] md:flex-row md:justify-center`: "Design a custom trophy" (`BTN_ORANGE`) and "Browse official races" (`BTN_WHITE`).
  - Photo box `relative h-[380px] overflow-hidden rounded-t-[10px] md:h-[max(650px,calc(100vh-250px))]`:
    - Image (must be exactly this URL): `https://images.unsplash.com/photo-1682686578615-39549501dd08?w=1600&h=800&q=80&auto=format&fit=crop&crop=bottom`, alt "A hiker crossing a ridge in front of an orange sunrise", `absolute inset-0 size-full object-cover`.
    - Scrim `absolute inset-0 bg-ink/30` (flat colour, not a gradient).
    - Price sticker `<svg viewBox="0 0 130 120" className="absolute bottom-[110px] left-[24px] w-[110px] -rotate-[8deg] md:bottom-auto md:left-[64%] md:top-[130px] md:w-[96px]">`: orange polygon `starburst(72, 66, 50, 41, 18)`, text "49 €" (x 72, y 77, middle, Plus Jakarta Sans 800, 30, white), ink polygon `starburst(30, 26, 25, 20, 14)`, text "59 €" (x 30, y 31, 13, white) and a strike line `x1=16 y1=34 x2=44 y2=20 stroke="#ff6500" stroke-width="2.5"`.
    - `<p className="absolute inset-x-0 bottom-[30px] text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white">Works with any GPX file</p>`
- Below the photo box: the Marquee strip with `rounded-b-[10px]`.

8. The Countdown bar:
- Container: `<div className="px-[15px] md:px-[45px] pb-[2px] pt-[15px]">` > `mx-auto max-w-[1680px]` > `flex flex-col gap-[12px] rounded-[10px] bg-ink px-[20px] py-[16px] text-white xl:h-[57px] xl:flex-row xl:items-center xl:justify-between xl:px-[30px] xl:py-0`. Animation: none.
- Left: `<p className="flex flex-wrap items-center gap-[8px] font-display text-[20px] font-extrabold leading-[28px] tracking-[-0.02em] h-display md:text-[24px]">` with spans "Delivered before the holidays: only", "42d" and "11h" (both `rounded-[5px] bg-orange px-[8px]`), "left to order". The numbers are static text.
- Right `flex gap-[10px]`: two chips `inline-flex items-center gap-[6px] rounded-[5px] bg-white/10 px-[12px] py-[6px] text-[12px] font-bold` — `Package size={14}` "Ships in 72 h" and `Gift size={14}` "Free gift wrap".

9. The Gift guide (`<div className={PAD}>` > `<div id="create" className={GRID + " py-[60px]"}>`):
- Eyebrow `col-span-24 text-center` + EYEBROW: "The gift guide". Heading `col-span-24 mx-auto mb-[45px] mt-[8px] max-w-[600px] text-center` + H2: "Find the trophy that fits them".
- Six `<article>` cards `relative col-span-24 mt-[15px] rounded-[10px] p-[30px] transition-transform duration-300 hover:-translate-y-[5px] md:col-span-12 lg:col-span-8` (two per row from `md`, three from `lg`), light cards `bg-white text-ink`, the third card `bg-ink text-white`.
- Card content: icon circle `flex size-[56px] items-center justify-center rounded-[50%] text-orange` (`bg-peach`, dark card `bg-white/10`) with a lucide icon `size={26}`; `<h3 className="mt-[20px] max-w-[300px] font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display">`; `<p className="mt-[10px] min-h-[40px] text-[14px] font-medium leading-[20px]">` (`text-ink`, dark card `text-white/80`); row `mt-[30px] flex items-center justify-between` with the price `whitespace-nowrap font-display text-[24px] font-extrabold text-orange` and a button (`BTN_INK`, dark card `BTN_ORANGE`).
- Cards (icon / title / text / price / button):
  1. Footprints / "For the ones who eat up kilometres" / "Marathon, half, 10K: harbour cities, capitals, lakeshores… the official route is already loaded." / "49 €" / "See marathon routes →"
  2. Mountain / "For the ones who live for elevation" / "Trail and ultra: every metre of climbing engraved in wood, for good." / "49 €" / "See trail routes →"
  3. Sparkles / "For the ones who have everything" / "Their ride, their GPX file, any race at all: a trophy that exists only once." / "49 €" / "Design from scratch →" — dark card with a badge `<svg viewBox="0 0 100 100" className="absolute -right-[12px] -top-[16px] w-[92px] rotate-[12deg]">`: orange polygon `starburst(50, 50, 48, 40, 18)` and two white texts "Best" (y 47) and "seller" (y 64), x 50, middle, Plus Jakarta Sans 800, 15.
  4. Bike / "For the ones who collect climbs" / "Legendary passes and long rides, traced line by line." / "49 €" / "See rides →"
  5. Backpack / "For the ones who head off on adventures" / "A long-distance hike or a traverse of their own, stage by stage." / "49 €" / "See hikes →"
  6. Gift / "For the ones who keep their races secret" / "No idea which race? Send a gift card and they design their own trophy." / "from" (`mr-[4px] text-[13px] font-bold text-ink`) + "30 €" / "Gift a card →"
- Animation: no entrance; card hover lifts 5px in 300ms; button hovers per class strings.

10. The Products (`<div className={PAD}>` > `<div id="trophies" className={GRID + " py-[60px]"}>`):
- Heading block `col-span-24 text-center md:col-span-12 md:col-start-7`: EYEBROW "Sport trophies, fully personalised"; `<h2 className={"mt-[8px] " + H2}>Official races with the route already loaded, ready in two minutes</h2>`; `<p className="mx-auto mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]">Route, finish time, details and message: you decide what goes on your trophy.</p>`. Then a spacer `col-span-24 h-[40px]`.
- Ten `<article className="group col-span-24 mt-[20px] text-center md:col-span-6">` (four per row from `md`):
  - Image box `relative flex aspect-[0.93] items-center justify-center overflow-hidden rounded-[10px] bg-white` with the product photo (`absolute inset-0 size-full object-cover`, FadeImg, URL and alt from the list below) and a `BTN_WHITE` link "Personalise" with `invisible absolute bottom-[20px] group-hover:visible` (appears on card hover).
  - Chips `mt-[15px] flex flex-wrap justify-center gap-[5px]`: `rounded-full px-[8px] py-[2px] text-[11px] font-bold text-white`, first chip `bg-ink`, the rest `bg-orange`.
  - `<h3 className="mx-auto mt-[8px] max-w-[280px] font-display text-[20px] font-extrabold leading-[24px] tracking-[-0.02em] h-display">`, meta `<p className="mt-[4px] text-[14px] font-medium text-muted">`, price `<p className="mt-[8px] text-[14px] font-bold"><s className="mr-[6px] font-medium">49 €</s><span className="sr-only">now</span> 39 €</p>`, colour dots `mt-[8px] flex justify-center gap-[6px]` of four `size-[14px] rounded-[50%] border border-mist` filled #ff6500, #201100, #ffffff, #f4a7d8.
  - Products (title / chips / meta / photo, must be exactly this URL / alt):
    1. "Custom trophy with your own GPX route" / Run, Trail, Ride, Hike, Any route / "Any sport · Upload your file" / `https://images.unsplash.com/photo-1670876639828-7658ec6257ab?w=700&h=752&q=80&auto=format&fit=crop` / "A road winding through green forest, seen from above"
    2. "Harbour City Marathon & Half finisher" / Road race, Official 2026 / "Harbourside · Marathon / Half" / `https://images.unsplash.com/photo-1721448288613-7ae076ab03d7?w=700&h=752&q=80&auto=format&fit=crop` / "A runner on a palm-lined waterfront promenade"
    3. "Ridgeback Ultra Trail finisher" / Trail, Ultra, 4 distances, Official 2026 / "Highlands · 92 km / 56 km / 31 km / 18 km" / `https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?w=700&h=752&q=80&auto=format&fit=crop` / "A hiker on a grassy ridge at golden hour"
    4. "River Loop Run finisher" / Road race, Official 2026 / "Riverside · 10K / Half" / `https://images.unsplash.com/photo-1724839257410-2bcb69f0c54f?w=700&h=752&q=80&auto=format&fit=crop` / "Runners on a riverside path below a stone bridge"
    5. "Northgate Marathon finisher" / Road race, Official 2026 / "Northgate · Marathon" / `https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=700&h=752&q=80&auto=format&fit=crop` / "Marathon runners filling a tree-lined avenue"
    6. "Canyon Rim Ultra finisher" / Trail, Official 2026 / "Red Canyon · 100 km / 80 km / 50 km" / `https://images.unsplash.com/photo-1511389571644-a2550b195566?w=700&h=752&q=80&auto=format&fit=crop` / "Two trail runners climbing out of a red canyon"
    7. "Lakeshore Marathon finisher" / Road race, Official 2026 / "Lakeshore · Marathon" / `https://images.unsplash.com/photo-1639137063075-8cb2411a98d1?w=700&h=752&q=80&auto=format&fit=crop` / "A runner beside the water under a wide sky"
    8. "Volcano Island Ultra finisher" / Trail, Official 2026 / "Island loop · 165 km / 110 km" / `https://images.unsplash.com/photo-1673219498597-45ae8b13cc9a?w=700&h=752&q=80&auto=format&fit=crop` / "A footpath crossing red volcanic slopes below a peak"
    9. "Old Town Night Run finisher" / Road race, Official 2026 / "Old Town · Marathon / Half" / `https://images.unsplash.com/photo-1617703007251-41a597e1a711?w=700&h=752&q=80&auto=format&fit=crop` / "A lit archway in an old-town alley at night"
    10. "Capital Marathon finisher" / Road race, Official 2026 / "Capital · Marathon" / `https://images.unsplash.com/photo-1759674915081-b38844dbb613?w=700&h=752&q=80&auto=format&fit=crop` / "Runners in motion on a city street"
- Footer of the block: `col-span-24 mt-[40px] flex justify-center` with `BTN_ORANGE` "See all products".
- Animation: image fade only; the "Personalise" button appears on hover.

11. The Steps (`<div className="bg-ink text-white px-[15px] md:px-[45px]">` > `GRID` + `py-[60px]`):
- EYEBROW `col-span-24 text-center` "How do I make one?"; H2 `col-span-24 mt-[8px] text-center` "Ready in under two minutes"; `<p className="col-span-24 mx-auto mt-[12px] max-w-[480px] text-center text-[14px] font-medium leading-[20px]">Our builder turns a race or an adventure into a keepsake in a few clicks.</p>`.
- Four steps `col-span-24 mt-[60px] flex flex-col items-center text-center md:col-span-6`: number `text-[13px] font-bold` ("01"–"04"), step photo (`mt-[20px] aspect-[0.91] w-[245px] rounded-[10px] object-cover`, alt "", FadeImg), `<h3 className="mt-[20px] max-w-[240px] text-[18px] font-bold leading-[22px]">`: "Pick the race you want, or upload your GPX file", "Adjust the stats and the details", "Add a message or your own artwork", "Choose the colour of the base". Step photos (must be exactly these URLs): 01 `https://images.unsplash.com/photo-1628918098760-471c0fad230c?w=500&h=550&q=80&auto=format&fit=crop`; 02 `https://images.unsplash.com/photo-1692261080237-f09795811d7c?w=500&h=550&q=80&auto=format&fit=crop`; 03 `https://images.unsplash.com/photo-1659930087003-2d64e33181f7?w=500&h=550&q=80&auto=format&fit=crop`; 04 `https://images.unsplash.com/photo-1554757388-29a2a86ef02f?w=500&h=550&q=80&auto=format&fit=crop&crop=focalpoint&fp-x=0.4&fp-y=0.5`.
- `col-span-24 mt-[40px] flex justify-center` with `BTN_ORANGE` "Start building your trophy".
- Animation: image fade only.

12. The Orange CTA (`<div className="bg-orange text-white px-[15px] md:px-[45px]">` > `GRID` + `py-[60px]`):
- EYEBROW "Their sport, their challenge, their trophy"; H2 `mt-[8px]` "Ready to build your trophy?"; `<p className="col-span-24 mt-[12px] text-center text-[14px] font-medium">49 € · Ships within 72 working hours · Portugal, Spain, France, Belgium, UK</p>` (all `col-span-24 text-center`).
- Two link cards `col-span-24 flex h-[198px] items-center justify-center rounded-[10px] bg-ink px-[30px] text-center transition-colors duration-150 hover:bg-[#c24d00] md:col-span-6`, the first also `mt-[70px] md:col-start-7`, the second `mt-[15px] md:mt-[70px]`, each with `<h3 className="font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display">`: "Browse official races", "Design your own".
- Animation: none except the card hover colour.

13. Why order (`<div className={PAD}>` > `GRID` + `py-[60px]`):
- Heading block `col-span-24 text-center md:col-span-12 md:col-start-7`: EYEBROW "The perfect gift for an athlete"; H2 `mx-auto mt-[8px] max-w-[420px]` "Why order a personalised trophy?"; p `mx-auto mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]` "To remember road races, half marathons, marathons, trails, hikes or long bike rides."
- Three photo cards `relative col-span-24 mt-[60px] aspect-[0.86] overflow-hidden rounded-[10px] md:col-span-7`, first also `md:col-start-2`; image `absolute inset-0 size-full object-cover`; overlay `absolute inset-0 flex flex-col items-center justify-center bg-ink/25 px-[30px] text-center text-white` with `<p className="text-[13px] font-bold">01</p>` and `<p className="mt-[4px] font-display text-[24px] font-extrabold leading-[29px] tracking-[-0.02em] h-display">`.
- Images (must be exactly these URLs): 01 "Remember a big effort" `https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=800&h=930&q=80&auto=format&fit=crop` (alt "A hiker on a ridge path above a mountain lake"); 02 "Make a piece for the shelf" `https://images.unsplash.com/photo-1612152661182-8d6c5e568c94?w=800&h=930&q=80&auto=format&fit=crop` (alt "A clay jug and a woven fan on a wooden shelf"); 03 "Give a gift that sticks" `https://images.unsplash.com/photo-1764764138818-0b22ab4d4023?w=800&h=930&q=80&auto=format&fit=crop` (alt "A kraft gift box tied with string and a green sprig").
- Animation: image fade only.

14. Reviews heading (`<div className={PAD}>` > `GRID` + `py-[60px]`): EYEBROW "Customer reviews"; H2 `mt-[8px]` "Rated 4.8/5 by our customers"; `<p className="col-span-24 mt-[12px] text-center text-[14px] font-medium">1,240 verified reviews, 91% of them five stars. <a className="ml-[6px] text-[12px] font-bold underline-offset-2 hover:underline">Read all reviews</a></p>` (all `col-span-24 text-center`). Animation: none.

15. Reviews carousel:
- Container `relative overflow-hidden pb-[25px]` (full width, no side padding). Track `motion.div` `flex gap-[10px]` animated with `animate={{ x: -88 - (i - 0) * 325 }} transition={{ duration: 0.5, ease: "easeOut" }}` where `i` is the active index (starts at 0).
- Eleven cards `flex h-[307px] w-[315px] shrink-0 flex-col items-center justify-center rounded-[10px] px-[30px] text-center`. Stars row `flex justify-center gap-[3px]` (`aria-label="5 stars"`) of five `inline-flex size-[20px] items-center justify-center text-[13px] leading-none text-white` squares containing the character "★" (`bg-orange`; on the summary card `bg-ink`).
- White review cards `bg-white text-ink`: `<h2 className="mt-[14px] text-[20px] font-bold leading-[24px]">`, `<p className="mt-[10px] text-[12px] font-medium leading-[17px]">`, `<p className="mt-[14px] text-[12px] font-bold">`.
- The third card is the summary card `bg-orange text-white`: `<h2 className="mt-[14px] font-display text-[40px] font-extrabold leading-[48px] tracking-[-0.02em] h-display">Excellent</h2>`, `<p className="mt-[6px] text-[20px] font-bold">4.8 out of 5</p>`, `<p className="mt-[6px] text-[12px] font-bold">Based on 1,240 reviews</p>`.
- Review cards in order (title / text / author): "A gift that landed" / "Unique piece, lovely to look at and it made his week!" / "Yann B. — Apr 2026"; "Flawless from start to finish" / "Ordering was simple and the finish is spotless. Highly recommended!" / "Greta D. — Feb 2026"; [summary card]; "Excellent" / "We found Burlwood after the harbour marathon. A great way to keep a memory of the race: solid wood, well made and fully personalised. My partner loved it!" / "Estelle A. — Apr 2026"; "Really good" / "It was a present for my brother after his first marathon. He was thrilled with his little trophy, the details are spot on." / "Ade — Apr 2026"; "Great experience, great keepsake" / "The route preview made it easy to check every detail before ordering." / "Marco T. — Mar 2026"; "A very cool trophy" / "Arrived quickly, nicely wrapped, and the engraving is crisp." / "Lena K. — Mar 2026"; "Super" / "Exactly as shown on the site. It now sits on the bookshelf." / "Hugo P. — Jan 2026"; "Proud on the shelf" / "My daughter's first trail race, now engraved for good. Thank you!" / "Claire M. — Jan 2026"; "Lovely object" / "The grain looks great and the base colour matches our living room." / "Tomás R. — Dec 2025"; "Perfect gift" / "Ordered on a Monday, it was ready for his birthday that Friday." / "Ines V. — Dec 2025".
- Arrows `absolute top-1/2 z-10 -mt-[12px] inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-orange text-white transition-colors duration-150 hover:bg-[#3b2208]` at `left-[15px]` (`ChevronLeft size={20}`, "Previous review") and `right-[15px]` (`ChevronRight size={20}`, "Next review"); they move the active index by one and wrap around.
- Dots `mt-[25px] flex justify-center gap-[6px]`: eleven buttons `h-[2px] w-[24px] transition-colors duration-150`, active `bg-orange`, others `bg-mist`, `aria-label="Go to slide N"`.

16. Photo carousel (`<section className="relative overflow-hidden py-[60px]">`):
- Same mechanics as the reviews carousel with 13 items, step 428px, start offset -361px and the active index starting at 1 (`x = -361 - (i - 1) * 428`), arrows "Previous photo" / "Next photo", 13 dots.
- Images `aspect-[1.01] w-[418px] shrink-0 rounded-[10px] object-cover`, `loading="lazy"`, fade in; these exact URLs and alts: `https://images.unsplash.com/photo-1498581444814-7e44d2fbe0e2?w=840&h=830&q=80&auto=format&fit=crop` "A trail runner below snowy peaks"; `https://images.unsplash.com/photo-1687860910109-fb6c7a6c8a6b?w=840&h=830&q=80&auto=format&fit=crop` "A cyclist on a wet mountain road"; `https://images.unsplash.com/photo-1573072738379-7c640e17ac4e?w=840&h=830&q=80&auto=format&fit=crop` "Two hikers looking over a misty valley"; `https://images.unsplash.com/photo-1578592391689-0e3d1a1b52b9?w=840&h=830&q=80&auto=format&fit=crop` "Hikers on a summit against the sun"; `https://images.unsplash.com/photo-1665502089396-0f5b9864bf1d?w=840&h=830&q=80&auto=format&fit=crop` "A runner crossing pale desert hills"; `https://images.unsplash.com/photo-1710170600984-54bedde3bd04?w=840&h=830&q=80&auto=format&fit=crop` "A cyclist on a mountain road at sunrise"; `https://images.unsplash.com/photo-1605548109944-9040d0972bf5?w=840&h=830&q=80&auto=format&fit=crop` "Two climbers on a rocky ridge"; `https://images.unsplash.com/photo-1560354892-75d8f5d0b5e9?w=840&h=830&q=80&auto=format&fit=crop` "A runner in a flowering alpine meadow"; `https://images.unsplash.com/photo-1632050592122-6b730e1ac63f?w=840&h=830&q=80&auto=format&fit=crop` "A cyclist on a gravel road through pine forest"; `https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=840&h=830&q=80&auto=format&fit=crop` "A hiker on a rock above green valleys"; `https://images.unsplash.com/photo-1530143311094-34d807799e8f?w=840&h=830&q=80&auto=format&fit=crop` "A runner on a grassy ridge above the haze"; `https://images.unsplash.com/photo-1615845522846-02f89af04c2e?w=840&h=830&q=80&auto=format&fit=crop` "Two cyclists leaning into a sunlit bend"; `https://images.unsplash.com/photo-1504025468847-0e438279542c?w=840&h=830&q=80&auto=format&fit=crop` "A trail runner on a path facing a snowy mountain".

17. The FAQ (`<div className={PAD}>` > `<div id="faq" className={GRID + " py-[60px]"}>`):
- Heading block `col-span-24 text-center md:col-span-14 md:col-start-6`: EYEBROW "Frequently asked questions"; H2 `mx-auto mt-[8px] max-w-[560px]` "We can't run the race for you, but we can answer your questions."
- Panel `col-span-24 mt-[45px] rounded-[10px] bg-white px-[20px] py-[15px] md:col-span-14 md:col-start-6 md:px-[35px]`; seven rows, each wrapped in `border-b border-line` except the last; question `<button aria-expanded className="flex w-full items-center justify-between gap-[20px] py-[24px] text-left text-[14px] font-bold">` with `Plus size={18}` (`shrink-0 transition-transform duration-200`, `rotate-45` when open); answer `<p className="pb-[24px] pr-[40px] text-[14px] font-medium leading-[20px]">` shown only when open (one open at a time).
- Q / A: "Who is Burlwood for?" / "For anyone who wants to keep a big day: runners, trail lovers, cyclists, hikers, and everyone who buys them presents." · "Is it only for marathons?" / "Not at all. Any route works: a 10K, an ultra, a mountain pass, a weekend hike or a ride with friends." · "How does it work?" / "Pick an official race or upload your GPX file, adjust the details and the message, choose the base colour and order." · "Which data do you take from my GPX file?" / "Only the trace, the distance and the elevation. You can edit or hide every number before it is engraved." · "What if I don't track my runs?" / "Choose an official race: the route is already loaded. You can also draw a route on the map in the builder." · "Can I give it as a gift?" / "Yes. Every trophy ships in gift packaging, and the gift card lets them design their own trophy later." · "Isn't it a bit pricey?" / "Each piece is cut, engraved and finished by hand in our workshop from responsibly sourced solid wood."
- `col-span-24 mt-[45px] flex justify-center` with `BTN_INK` "Explore the full FAQ". Animation: icon rotation only.

18. Our story (`<section id="story" className="grid bg-white md:h-[540px] md:w-[85%] md:grid-cols-2">`, left-aligned, it does not span the full width from `md`):
- Text column `flex flex-col items-center justify-center px-[30px] py-[60px] text-center md:px-[60px]`: EYEBROW "Our story"; H2 `mt-[8px] max-w-[320px]` "Burlwood, makers of keepsakes"; p `mt-[12px] max-w-[440px] text-[14px] font-medium leading-[20px]` "Burlwood began where a love of sport met a woodworking bench: we wanted a simple object to hold the memory of a big day."; `BTN_ORANGE` + `mt-[20px]` "Discover the workshop".
- Image (must be exactly this URL) `https://images.unsplash.com/photo-1788296817269-8df0458ab799?w=1210&h=1070&q=80&auto=format&fit=crop`, alt "Woodworking tools on a workbench by a sunlit window", `aspect-[1.13] w-full object-cover md:aspect-auto md:h-full`. Animation: image fade only.

19. The Footer (`<footer className={GRID + " " + PAD + " text-[10px] leading-[15px]"}>`):
- Reassurance row `col-span-24 grid grid-cols-2 gap-y-[30px] py-[50px] lg:grid-cols-4`: items `flex flex-col items-center text-center` with a lucide icon `size={40} strokeWidth={1.5} className="text-orange"` and `<span className="mt-[12px] max-w-[200px] text-[14px] font-bold leading-[18px] text-ink">`: CreditCard "Secure payment with 3D Secure", Package "Careful packaging, ready to gift", Timer "Made fast, shipped in 72 working hours", MessageCircle "Customer care that actually answers".
- `col-span-24` Marquee strip with `rounded-t-[10px]`.
- Dark panel `col-span-24 rounded-b-[10px] bg-ink px-[20px] py-[50px] text-white md:px-[45px]`:
  - Top row `flex flex-col gap-[20px] md:flex-row md:items-center md:justify-between`: logo (mark `size-[32px]`, wordmark `font-display text-[36px] font-extrabold leading-none tracking-[-0.05em] text-[#fff5e9]`); social group `flex items-center gap-[10px]` = "Follow us on" (`text-[12px] font-bold`) + four `inline-flex size-10 items-center justify-center rounded-full bg-orange text-white transition-colors duration-150 hover:bg-[#c24d00]` links with icons `size={18}`: Camera ("Photo channel"), CirclePlay ("Video channel"), AtSign ("Community"), Mail ("Newsletter").
  - Link columns `mt-[40px] grid grid-cols-2 gap-[30px] md:grid-cols-5`: heading `text-[13px] font-bold`, list `mt-[12px] space-y-[8px]`, links `text-[12px] font-medium text-white/80 transition-colors duration-150 hover:text-orange`. Our products: Custom trophy, Gift card, Official races · Sports: Running, Trail, Cycling, Hiking · Collections: Marathon, Half marathon, Ultra trail, Legendary climbs, Big city marathons, Island races · Information: Our story, Shipping & delivery, Become a partner · Help: Help / FAQ, Find my GPX file, Contact, My account, Track my order.
  - `mt-[50px] flex items-center justify-end gap-[8px] text-[10px] font-bold uppercase tracking-[0.18em]`: `Route size={16} className="text-orange"` + "Works with any GPX file".
  - Bottom bar `mt-[30px] flex flex-col gap-[20px] border-t border-white/10 pt-[20px] md:flex-row md:items-center md:justify-between`: `flex flex-wrap gap-x-[16px] gap-y-[6px] text-[11px] font-medium text-white/80` with links "Legal notice", "Terms of sale", "Privacy policy", text "© 2026 Burlwood. All rights reserved.", link "Credits" (links `hover:text-orange`); payment badges `flex gap-[6px]` of four `inline-flex h-[24px] w-[38px] items-center justify-center rounded-[2px] bg-white text-ink` with icons `size={14}`: CreditCard ("Card"), Wallet ("Wallet"), Smartphone ("Mobile pay"), Landmark ("Bank transfer").
- Animation: the marquee only.

20. Language (EN / 中文):
- The header switch (section 6) has two buttons "EN" and "中文" inside `role="group"`; the active one has `aria-pressed="true"` (ink background, white text, from the `.lang-switch` CSS). It is visible at every width.
- Default language is English. Read and write the choice in `localStorage.lang` (wrap both in try/catch). On change set `<html lang>` to `en` or `zh-CN` and swap `document.title` between "Burlwood · Engraved wooden race trophies" and its Chinese entry.
- Keep `{ lang, setLang }` in a `LangContext`; `useT()` returns `t(s) => lang === "zh" ? ZH[s] ?? s : s`; every visible string, alt, aria-label and title goes through `t()`. Brand names ("burlwood", "Burlwood"), people's names and "GPX" stay in English.
- In Chinese the `[class*="tracking-"]` letter-spacing resets to 0, display headings (`h-display`) use line-height 1.3 and weight 900, and the h1 uses `word-break: keep-all` (section 2).
- The Chinese dictionary must be exactly this:
```json
{
  "Burlwood · Engraved wooden race trophies": "Burlwood · 雕刻木质赛事奖杯",
  "Launch offer: every engraved trophy 49 € instead of 59 €": "上新优惠：每座雕刻奖杯只要 49 €，原价 59 €",
  "Make a trophy": "定制奖杯",
  "Trophies": "奖杯",
  "Our story": "品牌故事",
  "Questions?": "有疑问？",
  "Search": "搜索",
  "Cart": "购物车",
  "This year, give them their race — every kilometre, engraved in wood": "今年，把 TA 跑过的每一公里，刻进一块木头里",
  "Their route, their finish time and your note on a trophy made by hand. Order by 19 December and it is under the tree.": "路线、完赛成绩，再加一句你的话，刻在手工制作的奖杯上。12 月 19 日前下单，节前就能送到。",
  "Design a custom trophy": "设计专属奖杯",
  "Browse official races": "浏览官方赛事",
  "Works with any GPX file": "支持任意 GPX 文件",
  "1% of every sale funds trail restoration": "每笔订单的 1% 用于修复山野步道",
  "Wood from sustainably managed forests": "木材来自可持续经营的森林",
  "Precision laser engraving": "高精度激光雕刻",
  "Designed and made in our own workshop": "自家工坊设计、自家工坊制作",
  "Shipped in 72 working hours": "72 个工作小时内发货",
  "Delivered before the holidays: only": "节前送达：截单倒计时",
  "42d": "42 天",
  "11h": "11 小时",
  "left to order": "抓紧下单",
  "Ships in 72 h": "72 小时发货",
  "Free gift wrap": "免费礼品包装",
  "The gift guide": "送礼指南",
  "Find the trophy that fits them": "挑一座最像 TA 的奖杯",
  "For the ones who eat up kilometres": "送给把公里数当饭吃的人",
  "Marathon, half, 10K: harbour cities, capitals, lakeshores… the official route is already loaded.": "全马、半马、10 公里：港口城市、首都、湖畔赛道……官方路线都已备好。",
  "See marathon routes →": "查看马拉松路线 →",
  "For the ones who live for elevation": "送给为爬升而活的人",
  "Trail and ultra: every metre of climbing engraved in wood, for good.": "越野跑、超级越野：每一米爬升都永远刻在木头上。",
  "See trail routes →": "查看越野路线 →",
  "Best": "销量",
  "seller": "第一",
  "For the ones who have everything": "送给什么都不缺的人",
  "Their ride, their GPX file, any race at all: a trophy that exists only once.": "一次骑行、一份 GPX、任何一场比赛：独一无二的那一座。",
  "Design from scratch →": "从零开始设计 →",
  "For the ones who collect climbs": "送给专门收集爬坡的人",
  "Legendary passes and long rides, traced line by line.": "传奇山口与长距离骑行，一笔一笔描出来。",
  "See rides →": "查看骑行 →",
  "For the ones who head off on adventures": "送给说走就走去冒险的人",
  "A long-distance hike or a traverse of their own, stage by stage.": "长距离徒步，或自己规划的穿越，一段一段记下来。",
  "See hikes →": "查看徒步 →",
  "For the ones who keep their races secret": "送给不肯透露比赛的人",
  "No idea which race? Send a gift card and they design their own trophy.": "不知道 TA 跑了哪场？送一张礼品卡，让 TA 自己设计。",
  "from": "低至",
  "Gift a card →": "送礼品卡 →",
  "Sport trophies, fully personalised": "运动奖杯，全部可定制",
  "Official races with the route already loaded, ready in two minutes": "官方赛事路线已内置，两分钟就能定制完成",
  "Route, finish time, details and message: you decide what goes on your trophy.": "路线、成绩、细节和留言：奖杯上刻什么，由你决定。",
  "Personalise": "开始定制",
  "Run": "跑步",
  "Trail": "越野",
  "Ride": "骑行",
  "Hike": "徒步",
  "Any route": "任意路线",
  "Custom trophy with your own GPX route": "上传自己的 GPX 路线定制奖杯",
  "Any sport · Upload your file": "不限运动 · 上传你的文件",
  "now": "现价",
  "Road race": "路跑",
  "Official 2026": "2026 官方",
  "Harbour City Marathon & Half finisher": "港城马拉松与半马完赛奖杯",
  "Harbourside · Marathon / Half": "港湾区 · 全马 / 半马",
  "Ultra": "超越野",
  "4 distances": "4 个距离",
  "Ridgeback Ultra Trail finisher": "山脊超级越野完赛奖杯",
  "Highlands · 92 km / 56 km / 31 km / 18 km": "高地 · 92 km / 56 km / 31 km / 18 km",
  "River Loop Run finisher": "环河跑完赛奖杯",
  "Riverside · 10K / Half": "河畔 · 10 公里 / 半马",
  "Northgate Marathon finisher": "北门马拉松完赛奖杯",
  "Northgate · Marathon": "北门 · 全马",
  "Canyon Rim Ultra finisher": "峡谷边缘超越野完赛奖杯",
  "Red Canyon · 100 km / 80 km / 50 km": "红峡谷 · 100 km / 80 km / 50 km",
  "Lakeshore Marathon finisher": "湖岸马拉松完赛奖杯",
  "Lakeshore · Marathon": "湖岸 · 全马",
  "Volcano Island Ultra finisher": "火山岛超越野完赛奖杯",
  "Island loop · 165 km / 110 km": "环岛 · 165 km / 110 km",
  "Old Town Night Run finisher": "老城夜跑完赛奖杯",
  "Old Town · Marathon / Half": "老城 · 全马 / 半马",
  "Capital Marathon finisher": "首都马拉松完赛奖杯",
  "Capital · Marathon": "首都 · 全马",
  "See all products": "查看全部商品",
  "How do I make one?": "怎么定制一座？",
  "Ready in under two minutes": "不到两分钟就搞定",
  "Our builder turns a race or an adventure into a keepsake in a few clicks.": "点几下，定制器就能把一场比赛或一次冒险变成纪念品。",
  "Pick the race you want, or upload your GPX file": "选一场比赛，或上传你的 GPX 文件",
  "Adjust the stats and the details": "调整数据和细节",
  "Add a message or your own artwork": "加一句留言或自己的图案",
  "Choose the colour of the base": "选底座颜色",
  "Start building your trophy": "开始定制你的奖杯",
  "Their sport, their challenge, their trophy": "TA 的运动，TA 的挑战，TA 的奖杯",
  "Ready to build your trophy?": "准备好定制你的奖杯了吗？",
  "49 € · Ships within 72 working hours · Portugal, Spain, France, Belgium, UK": "49 € · 72 个工作小时内发货 · 葡萄牙、西班牙、法国、比利时、英国",
  "Design your own": "自己设计",
  "The perfect gift for an athlete": "送给运动员的理想礼物",
  "Why order a personalised trophy?": "为什么要定制一座奖杯？",
  "To remember road races, half marathons, marathons, trails, hikes or long bike rides.": "记住每一场路跑、半马、全马、越野、徒步或长途骑行。",
  "Remember a big effort": "记住一次全力以赴",
  "Make a piece for the shelf": "给书架添一件摆设",
  "Give a gift that sticks": "送一份留得住的礼物",
  "Customer reviews": "顾客评价",
  "Rated 4.8/5 by our customers": "顾客评分 4.8/5",
  "1,240 verified reviews, 91% of them five stars.": "1,240 条真实评价，91% 是五星。",
  "Read all reviews": "查看全部评价",
  "A gift that landed": "送到心坎上",
  "Unique piece, lovely to look at and it made his week!": "独一无二，好看极了，他开心了一整周！",
  "Flawless from start to finish": "从下单到收货都挑不出毛病",
  "Ordering was simple and the finish is spotless. Highly recommended!": "下单简单，做工无可挑剔，强烈推荐！",
  "Excellent": "非常棒",
  "4.8 out of 5": "4.8 分（满分 5 分）",
  "Based on 1,240 reviews": "基于 1,240 条评价",
  "We found Burlwood after the harbour marathon. A great way to keep a memory of the race: solid wood, well made and fully personalised. My partner loved it!": "跑完港城马拉松后发现了 Burlwood。用来纪念比赛再合适不过：实木、做工扎实、完全定制。另一半爱不释手！",
  "Really good": "真的很好",
  "It was a present for my brother after his first marathon. He was thrilled with his little trophy, the details are spot on.": "弟弟跑完第一个全马，我送了他这个。他特别喜欢这座小奖杯，细节都很到位。",
  "Great experience, great keepsake": "体验好，纪念品也好",
  "The route preview made it easy to check every detail before ordering.": "有路线预览，下单前每个细节都能核对清楚。",
  "A very cool trophy": "很酷的一座奖杯",
  "Arrived quickly, nicely wrapped, and the engraving is crisp.": "到得很快，包装用心，雕刻也很清晰。",
  "Super": "超赞",
  "Exactly as shown on the site. It now sits on the bookshelf.": "和网站上一模一样，现在摆在书架上。",
  "Proud on the shelf": "摆在架上很骄傲",
  "My daughter's first trail race, now engraved for good. Thank you!": "女儿的第一场越野赛，从此刻在木头上了。谢谢！",
  "Lovely object": "很美的物件",
  "The grain looks great and the base colour matches our living room.": "木纹很漂亮，底座颜色和客厅也很搭。",
  "Perfect gift": "完美的礼物",
  "Ordered on a Monday, it was ready for his birthday that Friday.": "周一下单，周五他生日时就送到了。",
  "Frequently asked questions": "常见问题",
  "We can't run the race for you, but we can answer your questions.": "比赛得你自己跑，问题我们来回答。",
  "Who is Burlwood for?": "Burlwood 适合谁？",
  "For anyone who wants to keep a big day: runners, trail lovers, cyclists, hikers, and everyone who buys them presents.": "适合每个想留住重要一天的人：跑者、越野爱好者、骑行者、徒步者，以及给他们挑礼物的人。",
  "Is it only for marathons?": "只能做马拉松吗？",
  "Not at all. Any route works: a 10K, an ultra, a mountain pass, a weekend hike or a ride with friends.": "完全不是。任何路线都行：10 公里、超级越野、山口、周末徒步，或和朋友的一次骑行。",
  "How does it work?": "怎么定制？",
  "Pick an official race or upload your GPX file, adjust the details and the message, choose the base colour and order.": "选一场官方赛事或上传 GPX 文件，调整细节和留言，选好底座颜色就能下单。",
  "Which data do you take from my GPX file?": "会从我的 GPX 文件读取哪些数据？",
  "Only the trace, the distance and the elevation. You can edit or hide every number before it is engraved.": "只读取轨迹、距离和海拔。雕刻前每个数字都可以修改或隐藏。",
  "What if I don't track my runs?": "我平时不记录运动怎么办？",
  "Choose an official race: the route is already loaded. You can also draw a route on the map in the builder.": "选官方赛事就行，路线已经备好。也可以在定制器的地图上自己画一条。",
  "Can I give it as a gift?": "可以拿来送礼吗？",
  "Yes. Every trophy ships in gift packaging, and the gift card lets them design their own trophy later.": "可以。每座奖杯都用礼品包装寄出；送礼品卡的话，对方之后可以自己设计。",
  "Isn't it a bit pricey?": "是不是有点贵？",
  "Each piece is cut, engraved and finished by hand in our workshop from responsibly sourced solid wood.": "每一座都在我们的工坊里，用来源可靠的实木手工切割、雕刻和打磨。",
  "Explore the full FAQ": "查看全部问答",
  "Burlwood, makers of keepsakes": "Burlwood，做纪念品的手艺人",
  "Burlwood began where a love of sport met a woodworking bench: we wanted a simple object to hold the memory of a big day.": "Burlwood 诞生在运动热情和木工台相遇的地方：我们想用一件简单的物件，留住重要的一天。",
  "Discover the workshop": "走进工坊",
  "Secure payment with 3D Secure": "3D Secure 安全支付",
  "Careful packaging, ready to gift": "用心包装，拿到就能送",
  "Made fast, shipped in 72 working hours": "快速制作，72 小时内发货",
  "Customer care that actually answers": "客服真的会回复你",
  "Follow us on": "关注我们",
  "Our products": "我们的商品",
  "Custom trophy": "定制奖杯",
  "Gift card": "礼品卡",
  "Official races": "官方赛事",
  "Sports": "运动",
  "Running": "跑步",
  "Cycling": "骑行",
  "Hiking": "徒步",
  "Collections": "系列",
  "Marathon": "全程马拉松",
  "Half marathon": "半程马拉松",
  "Ultra trail": "超级越野",
  "Legendary climbs": "传奇爬坡",
  "Big city marathons": "大城市马拉松",
  "Island races": "海岛赛事",
  "Information": "信息",
  "Shipping & delivery": "配送与物流",
  "Become a partner": "成为合作伙伴",
  "Help": "帮助",
  "Help / FAQ": "帮助 / 常见问题",
  "Find my GPX file": "如何找到我的 GPX 文件",
  "Contact": "联系我们",
  "My account": "我的账户",
  "Track my order": "查询订单",
  "Legal notice": "法律声明",
  "Terms of sale": "销售条款",
  "Privacy policy": "隐私政策",
  "© 2026 Burlwood. All rights reserved.": "© 2026 Burlwood. 保留所有权利。",
  "Credits": "致谢",
  "Burlwood home": "Burlwood 首页",
  "Shop categories": "商品分类",
  "Language": "语言",
  "A hiker crossing a ridge in front of an orange sunrise": "橙色晨光里，一位徒步者走过山脊",
  "A road winding through green forest, seen from above": "俯瞰穿过绿色森林的蜿蜒公路",
  "A runner on a palm-lined waterfront promenade": "棕榈树下的海滨步道上有人在跑步",
  "A hiker on a grassy ridge at golden hour": "金色阳光下走在草坡山脊上的徒步者",
  "Runners on a riverside path below a stone bridge": "石桥下的河岸小路上有人在跑步",
  "Marathon runners filling a tree-lined avenue": "马拉松跑者跑满林荫大道",
  "Two trail runners climbing out of a red canyon": "两位越野跑者从红色峡谷里跑上来",
  "A runner beside the water under a wide sky": "开阔天空下沿着水边跑步的人",
  "A footpath crossing red volcanic slopes below a peak": "山峰下穿过红色火山坡的小路",
  "A lit archway in an old-town alley at night": "夜晚老城小巷里亮着灯的拱门",
  "Runners in motion on a city street": "城市街道上奔跑的人群",
  "A hiker on a ridge path above a mountain lake": "走在山脊小路上的徒步者，脚下是高山湖",
  "A clay jug and a woven fan on a wooden shelf": "木搁板上的陶罐和编织扇",
  "A kraft gift box tied with string and a green sprig": "系着棉绳、别着绿枝的牛皮纸礼盒",
  "5 stars": "5 星",
  "Previous review": "上一条评价",
  "Next review": "下一条评价",
  "A trail runner below snowy peaks": "雪山下的越野跑者",
  "A cyclist on a wet mountain road": "雨后山路上的骑行者",
  "Two hikers looking over a misty valley": "两位徒步者望着雾气弥漫的山谷",
  "Hikers on a summit against the sun": "逆光站在山顶的徒步者",
  "A runner crossing pale desert hills": "跑过浅色荒漠山丘的人",
  "A cyclist on a mountain road at sunrise": "日出时山路上的骑行者",
  "Two climbers on a rocky ridge": "岩石山脊上的两位攀登者",
  "A runner in a flowering alpine meadow": "开满花的高山草甸上的跑者",
  "A cyclist on a gravel road through pine forest": "松林碎石路上的骑行者",
  "A hiker on a rock above green valleys": "站在岩石上俯瞰绿色山谷的徒步者",
  "A runner on a grassy ridge above the haze": "薄雾之上草坡山脊的跑者",
  "Two cyclists leaning into a sunlit bend": "阳光下压弯过弯的两位骑行者",
  "A trail runner on a path facing a snowy mountain": "面朝雪山跑在小路上的越野跑者",
  "Previous photo": "上一张照片",
  "Next photo": "下一张照片",
  "Woodworking tools on a workbench by a sunlit window": "窗边阳光下摆着木工工具的工作台",
  "Photo channel": "图片频道",
  "Video channel": "视频频道",
  "Community": "社区",
  "Newsletter": "订阅通讯",
  "Card": "银行卡",
  "Wallet": "电子钱包",
  "Mobile pay": "手机支付",
  "Bank transfer": "银行转账",
  "Go to slide 1": "跳到第 1 张",
  "Go to slide 2": "跳到第 2 张",
  "Go to slide 3": "跳到第 3 张",
  "Go to slide 4": "跳到第 4 张",
  "Go to slide 5": "跳到第 5 张",
  "Go to slide 6": "跳到第 6 张",
  "Go to slide 7": "跳到第 7 张",
  "Go to slide 8": "跳到第 8 张",
  "Go to slide 9": "跳到第 9 张",
  "Go to slide 10": "跳到第 10 张",
  "Go to slide 11": "跳到第 11 张",
  "Go to slide 12": "跳到第 12 张",
  "Go to slide 13": "跳到第 13 张",
  "Yann B. — Apr 2026": "Yann B. — 2026 年 4 月",
  "Greta D. — Feb 2026": "Greta D. — 2026 年 2 月",
  "Estelle A. — Apr 2026": "Estelle A. — 2026 年 4 月",
  "Ade — Apr 2026": "Ade — 2026 年 4 月",
  "Marco T. — Mar 2026": "Marco T. — 2026 年 3 月",
  "Lena K. — Mar 2026": "Lena K. — 2026 年 3 月",
  "Hugo P. — Jan 2026": "Hugo P. — 2026 年 1 月",
  "Claire M. — Jan 2026": "Claire M. — 2026 年 1 月",
  "Tomás R. — Dec 2025": "Tomás R. — 2025 年 12 月",
  "Ines V. — Dec 2025": "Ines V. — 2025 年 12 月"
}
```

21. Responsive Notes:
- Between 768 and 1279 the header keeps the phone version (logo, category button, search button, icon-only cart, language switch) and the countdown bar stacks its title above the chips: the full header needs about 1160px before the links stop running into the wordmark. Gift cards sit two per row and the reassurance row is 2×2 until `lg` (1024px).
- Below `md` (768px): the header shows the logo, the orange category button, the search button, the icon-only cart and the language switch; the left links and the "Questions?" / "Search" links are hidden. The hero text block sits above the photo in ink text, the buttons stack vertically, the photo is 380px tall (from `md` it is `max(650px, 100vh − 250px)` tall) and the sticker sits at the lower left. All 24-column children use `col-span-24`: gift cards, products, steps, photo cards and CTA cards stack in one column. The countdown bar stacks its title above the chips. The story block becomes one column with the photo below. Footer reassurance uses two columns and the link columns use two columns. Carousels keep their fixed card widths and are moved with the arrows.
- Headings keep 30px on mobile (h1 30px / 36px).
- Respect `prefers-reduced-motion` with the rule in section 2 (the marquee stops, image fades are instant).

22. Design Constraints (do not deviate):
- Use exactly these colours and no others: #fff5e9, #ffe7d2, #201100, #ff6500, #ffffff, #ededed, #d9d9d9, #7a7a7a, the hover colours #3b2208 and #c24d00, and the pink colour dot #f4a7d8. Orange #ff6500 is the only accent.
- Depth comes only from colour blocks: do not add drop shadows; the only `box-shadow` on the page is the inset ring on `BTN_WHITE` (transparent at rest, 2px ink on hover).
- Do not add gradients anywhere: the hero scrim and photo overlays are flat `bg-ink/30` and `bg-ink/25`.
- Corners: 10px for every card, panel, image and photo box; 5px for every button and chip-like tag in the header and countdown; fully rounded only for product chips, carousel arrows and social buttons; `rounded-[50%]` only for icon circles and colour dots.
- Section rhythm: every content section uses `py-[60px]`; the cream, ink and orange blocks alternate as listed in section 3 with no divider lines between sections.
- Headings use only Plus Jakarta Sans 800; body text uses Manrope 500 and 700 only.
- Do not add entrance, scroll-reveal or parallax animations beyond the image fade, the marquee, the card lift and the carousel slide described above.
- Do not add sections, badges, icons or copy that are not listed above, and do not swap the photos: every image is one of the Unsplash URLs listed above, with no drawn product or step illustrations.
