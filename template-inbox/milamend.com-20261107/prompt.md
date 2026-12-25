Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a women's supplement brand site with rotating rounded colour blocks (blue, cream, peach, rust, lime, forest green), a drawn product pouch, an ingredient pill marquee, conic-gradient stat rings and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet:
`https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Fraunces:opsz,wght@9..144,500&family=Noto+Sans+SC:wght@400;500&family=Outfit:wght@400;500&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Outfit", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "DM Mono", "Noto Sans SC", ui-monospace, monospace;
  --font-serif: "Fraunces", "Noto Sans SC", ui-serif, Georgia, serif;
  --color-cream: #fffbea;
  --color-lime: #ecffc9;
  --color-sprout: #def7b0;
  --color-leaf: #a8e06c;
  --color-forest: #00403a;
  --color-rust: #be4300;
  --color-rust-dark: #863d14;
  --color-ocean: #3e68a3;
  --color-butter: #fff4ca;
}
html { background: #fffbea; color: #00403a; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
body { margin: 0; background: #fffbea; font-family: var(--font-sans); font-weight: 500; }
h1, h2, h3 { font-weight: 500; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { line-height: 1.3 !important; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2, html[lang="zh-CN"] .display { text-wrap: balance; }
html[lang="zh-CN"] p { text-wrap: pretty; }
```

2. Custom CSS Effects:
Add this exact CSS (section washes, marquee, pulsing pill dot, enter and reveal animations, stat ring and bar, language buttons, reduced motion):
```css
.essential-wash { background-image: linear-gradient(to left top, rgba(255,106,25,.2) 15%, rgba(236,255,201,.2) 80%, #fffbea 100%); }
.ritual-photo { display: block; aspect-ratio: 300 / 520; height: auto; object-fit: cover; border-radius: 28px; }
.peach-card { background-image: linear-gradient(135deg, #ffd3b0 0%, #fbe3b8 100%); }
.lime-fade { background-color: #ecffc9; background-image: linear-gradient(#fffbea, #ecffc9 22%); }
.card-shade { background-image: linear-gradient(rgba(0,0,0,0) 10%, rgba(0,0,0,.4) 65%); }
@keyframes marquee { to { transform: translateX(-50%); } }
.marquee-track { animation: marquee 50s linear infinite; }
@keyframes pill-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .35; } }
.pill-dot { animation: pill-pulse 3s ease-in-out infinite; }
@keyframes rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.rise { animation: rise .7s cubic-bezier(0,0,.2,1) both; }
.reveal { opacity: 0; transition: opacity .8s cubic-bezier(0,0,.2,1); }
.reveal.in { opacity: 1; }
@property --fill { syntax: "<number>"; inherits: false; initial-value: 0; }
.stat-ring { --fill: 0; border-radius: 9999px; background: conic-gradient(#a8e06c calc(var(--fill) * 1turn), rgba(168,224,108,.3) 0); transition: --fill 1.4s cubic-bezier(.22,1,.36,1); }
.stat-ring::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(circle at 32% 28%, rgba(255,255,255,.55), rgba(255,255,255,0) 55%); }
.stat-hole { -webkit-mask: radial-gradient(circle, transparent 52%, #000 53%); mask: radial-gradient(circle, transparent 52%, #000 53%); }
.in .stat-ring { --fill: var(--to); }
.bar-fill { transform-origin: left center; transform: scaleX(0); transition: transform 1.4s cubic-bezier(.22,1,.36,1); }
.in .bar-fill { transform: scaleX(var(--to)); }
.lang-btn { height: 28px; padding: 0 9px; border-radius: 9999px; font-family: "DM Mono", "Noto Sans SC", monospace; font-size: 12px; font-weight: 500; color: rgba(255,255,255,.75); transition: background-color .3s, color .3s; }
.lang-btn[aria-pressed="true"] { background: #fff4ca; color: #00403a; }
@media (prefers-reduced-motion: reduce) {
  .marquee-track, .pill-dot, .rise { animation: none !important; }
  .reveal { opacity: 1; transition: none; }
  .stat-ring, .bar-fill { transition: none; }
}
```

3. Main App Structure (`App.tsx`):
- Wrap everything in a `LangProvider` (section 18), then a `<main>` with exactly these classes: `relative min-h-screen bg-cream font-sans font-medium text-forest`.
- No page-level background layer: every block carries its own colour. Photos are Unsplash direct links (`https://images.unsplash.com/photo-…`, must be exactly the URLs given in each section). There is no packaging shot: the hero, the Essentials block and the hormone card show healthy-breakfast and herbal-tea photos (the `RitualPhoto` component below). No videos.
- Ritual photos (must be exactly these URLs): `HERO_PHOTO = "https://images.unsplash.com/photo-1621797350488-fb28c9217e3b?w=640&h=1110&q=80&auto=format&fit=crop"` (pink smoothie bowls topped with berries, hero), `CARD_PHOTO = "https://images.unsplash.com/photo-1504855328839-2f4baf9e0fd7?w=640&h=1110&q=80&auto=format&fit=crop"` (strawberry smoothie bowl with fresh flowers, hormone card) and `TEA_PHOTO = "https://images.unsplash.com/photo-1758221052535-8119e3a816b7?w=640&h=1110&q=80&auto=format&fit=crop"` (herbal tea steeping in a glass pot, decorative photo in the Essentials block).
- `RitualPhoto` component (`({ src, alt, className }: { src: string; alt: string; className?: string })`): `` <img src={src} alt={t(alt)} className={`ritual-photo ${className ?? ""}`} /> ``. `.ritual-photo` (section 2) keeps a tall 300:520 frame with `object-fit: cover` and 28px corners. Alts: "Pink smoothie bowls topped with berries", "Strawberry smoothie bowl with fresh flowers", "Herbal tea steeping in a glass pot".
- `Logo` mark (`size-7`, `currentColor`), exactly this SVG: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="18" r="10" stroke="currentColor" stroke-width="2.4"/><path d="M16 8c0-3.6 2.8-6 6.6-6-.3 3.8-3 6-6.6 6z" fill="currentColor"/></svg>`.
- Scroll reveal everywhere below the hero: `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: "easeOut" }}` (opacity only, no translate). Call this "Reveal" below.
- Enter animation for the nav and hero children: `initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut", delay }}`. Call this "Rise" below.

4. Content Wrapper:
No max-width wrapper around the page. Inside `<main>` place these blocks as direct children, in this exact order: Promo bar, Header, Hero, Essentials, Hormone card, Why block, Stats, Community, Trust, Final CTA, Footer.

5. The Promo bar (`<div>`):
- Container: `flex h-10 items-center justify-center gap-3 bg-lime px-4 text-[15px] text-forest md:h-10`.
- Animation: none.
- Content: text "Free shipping + a free tasting kit" and a link `<a href="#shop" className="inline-flex h-7 items-center gap-1.5 rounded-full border border-rust/20 bg-butter px-3.5 text-[#003b17] transition-opacity duration-150 hover:opacity-90">` holding a `size-1.5 rounded-full bg-[#003b17]` dot and `<small className="font-mono text-[12px] font-medium">Claim offer</small>`.

6. The Header (`<header>`):
- Container: `sticky top-0 z-50 -mb-[66px] h-[74px] md:-mb-[88px] md:h-24` (no background on the header itself).
- Animation: Rise with delay 0 on the nav pill.
- Layout: `<nav className="mx-auto flex h-full max-w-[984px] items-center px-3 py-2.5 md:px-8 md:py-4">` holding the pill `flex h-full w-full items-center justify-between rounded-full border border-white/15 bg-black/40 pl-5 pr-1.5 text-white backdrop-blur-[12px] md:pl-6 md:pr-1`.
- Content (left to right):
  - Logo link `<a href="#top" aria-label="Ovelle home" className="flex items-center gap-2">`: Logo mark (`hidden md:block`) and the wordmark "OVELLE" (`font-serif text-[22px] tracking-[0.06em] md:text-[30px]`).
  - Links `hidden lg:flex items-center gap-6 font-mono text-[16px]`: Shop, Ingredients, Journal, Our story. Each link `transition-colors duration-300 hover:text-lime`.
  - Actions `flex items-center gap-1.5 md:gap-2`:
    - Account `<button type="button" aria-label="Account" className="hidden size-11 place-items-center rounded-full text-[18px] font-medium transition-colors duration-300 hover:text-lime lg:grid">` with lucide `User` size 22 strokeWidth 1.5.
    - Language switch `<div role="group" aria-label="Language" className="flex items-center rounded-full border border-white/15 p-0.5">` with `<button type="button" data-lang="en" className="lang-btn">EN</button>` and `<button type="button" data-lang="zh" className="lang-btn">中文</button>`, `aria-pressed` on the active one.
    - Cart `<a href="#shop" className="inline-flex h-12 items-center gap-2 rounded-full bg-rust px-4 font-mono text-[16px] font-medium text-white transition-colors duration-500 hover:bg-rust-dark md:h-14 md:px-5">` with `<span className="hidden lg:inline">Cart (0)</span>`, `<span className="lg:hidden">(0)</span>` and lucide `ShoppingBag` size 20 strokeWidth 1.5.
    - Below `lg`: `<button type="button" aria-label="Open menu" aria-expanded={open} className="grid size-11 place-items-center rounded-full bg-white/10 lg:hidden">` with lucide `Menu` size 20 (`X` when open, aria-label "Close menu"). Open panel: `absolute inset-x-3 top-[calc(100%-4px)] rounded-[24px] bg-forest p-5 text-lime lg:hidden` listing Shop, Ingredients, Journal, Our story (`block py-2.5 font-mono text-[16px]`); clicking a link closes it.

7. The Hero (`<section id="top">`):
- Container: `relative mx-2 flex flex-col overflow-hidden rounded-[24px] bg-ocean px-5 pt-[104px] pb-10 text-white md:rounded-[40px] md:px-16 md:pt-[136px] md:pb-16 xl:h-[844px] xl:flex-row xl:items-center xl:px-[max(120px,calc((100%_-_1200px)/2))] xl:py-0`.
- Animation: Rise on the headline (delay 0.1), paragraph (0.2) and button (0.3). The hero photo moves with scroll: `y = useTransform(scrollY, [0, 600], [0, 180])` and `rotate = useTransform(scrollY, [0, 600], [4, -6])`, both clamped (use `[0, 0]` / `[4, 4]` under reduced motion).
- Layout: text column `relative z-10 max-w-[600px]`; the hero photo sits `mx-auto mt-8 w-[180px] md:w-[300px] xl:absolute xl:right-[max(200px,calc((100%_-_1040px)/2))] xl:top-[150px] xl:mt-0`.
- Content:
  - `<h1 className="display text-[28px] leading-[1.08] md:text-[54px]">`: "Your daily ritual for feeling at home in yourself."
  - `<p className="mt-5 max-w-[440px] text-[18px] leading-[1.375] text-white/80 md:mt-6 md:text-[21px]">`: "A hibiscus-berry drink mix with eleven researched ingredients, made to slot into the mornings of busy women."
  - Button `<a href="#shop" className="mt-8 inline-flex h-[52px] items-center gap-2 rounded-full bg-rust px-5 font-mono text-[16px] font-medium text-white transition-colors duration-500 hover:bg-rust-dark md:mt-12">`: "Shop now" + lucide `ChevronRight` size 16.
  - `motion.div` with the photo: `<RitualPhoto src={HERO_PHOTO} alt="Pink smoothie bowls topped with berries" className="w-full drop-shadow-none" />`.
  - Floating portrait: `<img src="https://images.unsplash.com/photo-1536914629078-6fda32a00cd2?w=400&h=280&q=80&auto=format&fit=crop&crop=faces" alt="Portrait of a woman" className="absolute bottom-4 right-4 hidden h-[140px] w-[200px] rounded-full object-cover md:block" />`.

8. The Essentials (`<section>`):
- Container: `essential-wash relative overflow-hidden py-16 md:py-[112px]`.
- Animation: Reveal on the heading block; the marquee runs `marquee-track` (50s linear infinite, translateX 0 → -50%); each pill dot pulses with `pill-dot` (3s).
- Layout: heading block `relative z-10 px-5 md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))]`; a decorative photo `<RitualPhoto src={TEA_PHOTO} alt="Herbal tea steeping in a glass pot" …>` with `pointer-events-none absolute right-[max(180px,calc((100%_-_1080px)/2))] top-[40px] hidden w-[300px] -rotate-[8deg] opacity-90 xl:block`; then the marquee `relative z-10 mt-12 overflow-hidden md:mt-16`.
- Content:
  - `<h2 className="display max-w-[640px] text-[36px] leading-[1.08] text-rust md:text-[54px]">`: "One simple, research-led formula for every stage of life"
  - `<p className="mt-6 max-w-[440px] text-[18px] leading-[1.375] text-black/60 md:text-[21px]">`: "Ovelle gives women in every season of life a simple daily routine for the days when hormones make things harder."
  - Marquee: `<div className="marquee-track flex w-max">` with two identical groups `flex shrink-0 items-center gap-2 pr-2` (the second has `aria-hidden="true"`). Each group, in order: pills "Hibiscus flower", "Myo-inositol", "Magnesium glycinate", photo A, pills "Vitamin B6", "Chromium", "Cinnamon bark", "Spearmint leaf", "Vitamin D3", photo B, pills "Zinc", "Folate", "Tart cherry".
  - Pill: `<div className="flex h-16 min-w-[168px] shrink-0 items-center justify-center gap-3 rounded-full border border-rust/40 bg-cream/10 px-6 text-[18px] text-rust backdrop-blur-[24px] md:h-[92px] md:px-[30px] md:text-[21px]">` containing `<span className="pill-dot h-2.5 w-1.5 rounded-full bg-rust" />` and `<span>{name}</span>`.
  - Photo A: `https://images.unsplash.com/photo-1530983820165-35b7aa38a105?w=320&h=240&q=80&auto=format&fit=crop`, alt "Fresh raspberries"; photo B: `https://images.unsplash.com/photo-1775807554280-c56902eda335?w=320&h=240&q=80&auto=format&fit=crop`, alt "Hibiscus flower in bloom"; both `h-[84px] w-[112px] shrink-0 rounded-full object-cover shadow-[0_8px_20px_rgba(190,67,0,0.2)] md:h-[120px] md:w-[160px]`.

9. The Hormone card (`<div>`):
- Container: `peach-card relative mx-2 mt-14 grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[24px] px-5 py-12 md:mx-10 md:mt-20 md:h-[700px] md:grid-cols-2 md:rounded-[40px] md:px-16 md:py-0 lg:mx-[max(120px,calc((100%_-_1200px)/2))]`.
- Animation: Reveal on the whole card. Hover only on the button.
- Layout: two columns, text left, photo right.
- Content:
  - Heading `<p role="heading" aria-level={2} className="display text-[36px] leading-[1.08] text-rust md:text-[54px]">`: "Hormone care, made simple"
  - Rating row `mt-6 flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase text-rust`: five lucide `Star` size 16 `fill="currentColor" strokeWidth={0}` inside `<span className="flex" aria-label="Rated 4.8 out of 5">`, then `<a href="#reviews" className="underline underline-offset-2">4.8</a>`, a `size-1 rounded-full bg-rust` dot, `<a href="#reviews" className="underline underline-offset-2">Loved by 60,000+ members</a>`.
  - Button `<a href="#shop" className="mt-9 inline-flex h-[52px] items-center gap-2 rounded-full bg-rust px-5 font-mono text-[16px] font-medium text-white transition-colors duration-500 hover:bg-rust-dark">`: "Shop now" + `ChevronRight` size 16.
  - Right: `<RitualPhoto src={CARD_PHOTO} alt="Strawberry smoothie bowl with fresh flowers" className="mx-auto w-[200px] rotate-[-3deg] md:w-[320px]" />`.

10. The Why block (`<section>`):
- Container: `relative z-10 mt-14 rounded-[24px] bg-rust px-3 py-12 text-center md:mt-20 md:rounded-[40px] md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:py-16`.
- Animation: Reveal on the heading block and on each card (stagger 0.08s). Card faces cross-fade (`transition-opacity duration-500`). Hover: `+` and `×` buttons `hover:bg-white/20 transition-colors duration-300`.
- Layout: heading block `px-2`, then `mt-10 grid grid-cols-1 gap-2 md:mt-12 md:grid-cols-3`.
- Content:
  - `<h2 className="display text-[36px] leading-[1.08] text-butter md:text-[54px]">`: "Why women stay with Ovelle"
  - `<p className="mx-auto mt-5 max-w-[680px] text-[18px] leading-[1.375] text-butter/80 md:text-[21px]">`: "One glass a day, a short list of things to like. We test every batch with independent labs and print exactly what goes into each scoop, so nothing about your routine is a guess."
  - Three cards. Each card is a wrapper `relative h-[480px] text-left md:h-[560px]` holding two sibling faces:
    - Front `absolute inset-0 overflow-hidden rounded-[24px] bg-lime/10`: the photo `absolute inset-0 size-full object-cover`, a `card-shade absolute inset-0` overlay, a number badge `absolute left-8 top-8 grid size-6 place-items-center rounded-full border border-white font-mono text-[12px] text-white`, the title `<h3 className="absolute inset-x-8 bottom-24 text-center text-[28px] leading-[1.08] text-white md:text-[34px]">` and a button `<button type="button" aria-label="Show details" className="absolute bottom-8 right-8 grid h-11 w-14 place-items-center rounded-full border border-white/15 bg-white/[0.07] text-white backdrop-blur-[8px] transition-colors duration-300 hover:bg-white/20">` with lucide `Plus` size 16.
    - Back `absolute inset-0 rounded-[24px] bg-forest p-8 transition-opacity duration-500` with `opacity-0 pointer-events-none` when closed and `opacity-100` when open; holds `<h3 className="text-[28px] leading-[1.08] text-lime md:text-[34px]">` (same title), `<p className="mt-5 text-[18px] leading-[1.375] text-lime/80">` and a close button with the same classes as the `+` button, aria-label "Hide details", lucide `X` size 16. The front's `+` opens the back; the back's `×` closes it.
  - Card 1: badge "1", photo `https://images.unsplash.com/photo-1728320807529-ec4a80b5f33f?w=800&h=1200&q=80&auto=format&fit=crop` alt "Herbal tea in a glass pot", title "Tested, then tested again", back text "Every batch is checked by an independent lab for purity and heavy metals before it ships. Results for each lot are published, and you can look yours up with the code on the pouch."
  - Card 2: badge "2", photo `https://images.unsplash.com/photo-1545386673-7723f55e5490?w=800&h=1200&q=80&auto=format&fit=crop` alt "Woman with a mug by the window", title "Built for real routines", back text "Ovelle was designed with dietitians to fit a normal morning: stir into cold water, sip it on the way out, done. No pills to count and no extra steps on the busy days."
  - Card 3: badge "3", photo `https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=800&h=1200&q=80&auto=format&fit=crop` alt "Iced hibiscus drinks with mint", title "One scoop, many ways", back text "Mix it with sparkling water, blend it into a smoothie or pour it over ice. The hibiscus and berry flavour holds up to all three, and every pouch carries thirty servings."

11. The Stats (`<section>`):
- Container: `-mt-10 bg-lime px-5 pt-24 pb-16 text-center md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:pt-[128px] md:pb-[88px]`.
- Animation: Reveal on the heading block and the card row. When the card row is in view (motion `useInView`, once) add the class `in` to it: the stat rings fill to `--to` and the bar scales to `--to` over 1.4s `cubic-bezier(.22,1,.36,1)`.
- Layout: `mt-10 flex gap-2 overflow-x-auto md:mt-14 md:grid md:grid-cols-3 md:overflow-visible` (horizontal scroll on phones, three columns from `md`).
- Content:
  - `<h2 className="display text-[36px] leading-[1.08] text-forest md:text-[54px]">`: "The numbers behind the ritual"
  - `<p className="mx-auto mt-5 max-w-[640px] text-[18px] leading-[1.375] text-forest/80 md:text-[21px]">`: "From a twelve-week survey of 412 Ovelle members aged 21 to 48. Self-reported answers, not a clinical study."
  - Card `relative h-[320px] w-[85%] shrink-0 overflow-hidden rounded-[20px] bg-sprout p-6 text-left md:h-[420px] md:w-auto`: `<p className="text-[44px] leading-none text-forest md:text-[54px]">{value}</p>`, `<p className="mt-2 max-w-[240px] text-[18px] leading-[1.375] text-forest/80">{label}</p>` and a visual pinned `absolute bottom-6 right-6`.
  - Card 1: "91%" / "said the ritual was easy to keep up every day"; visual: pie `stat-ring relative size-[150px] md:size-[220px]` with `style={{ "--to": 0.91 }}`.
  - Card 2: "84%" / "enjoyed the taste with no added sugar"; visual: `w-[200px] md:w-[240px] space-y-3` holding two tracks `h-12 overflow-hidden rounded-2xl bg-leaf/30 md:h-16`, each with a fill `bar-fill h-full rounded-2xl bg-leaf` (`--to` 0.84 and 0.62).
  - Card 3: "79%" / "reordered after finishing their first pouch"; visual: donut `stat-ring stat-hole relative size-[150px] md:size-[220px]` with `--to` 0.79.

12. The Community (`<section id="reviews">`):
- Container: `bg-cream px-0 pt-16 pb-14 md:pt-[140px] md:pb-[120px]`.
- Animation: Reveal on the heading and the slide row. Slides resize with `transition-[width,height,opacity] duration-500 ease-out`. Arrow buttons `hover:bg-rust hover:text-white transition-colors duration-300`.
- Layout: heading, then the slide row `mt-8 flex h-[380px] items-center justify-center gap-2 overflow-hidden md:mt-[60px] md:h-[562px]`, then the control row `mx-auto mt-4 flex w-[min(422px,calc(100%-40px))] items-center justify-between md:mt-6`.
- Content:
  - `<h2 className="display mx-auto max-w-[984px] px-5 text-center text-[36px] leading-[1.08] text-rust md:text-[54px]">`: "None of this would exist without the women who shaped it"
  - Five slides, shown in rotated order so the active one is in the middle (`order = [i-2, i-1, i, i+1, i+2] mod 5`, start `i = 2`). Active slide size `h-[380px] w-[280px] md:h-[562px] md:w-[422px]`, other slides `h-[300px] w-[180px] opacity-90 md:h-[470px] md:w-[330px]`; every slide `relative shrink-0 overflow-hidden rounded-[24px]`.
  - Photo slide: `<img className="absolute inset-0 size-full object-cover">` and the caption `<p className="absolute inset-x-4 top-6 text-center text-[18px] leading-tight text-white md:top-8 md:text-[24px]">`.
    - "Maya R.": `https://images.unsplash.com/photo-1604082196743-b651e6c3c83e?w=844&h=1124&q=80&auto=format&fit=crop`, alt "Woman holding a glass of red drink", caption "Week 6 of my morning glass"
    - "Priya N.": `https://images.unsplash.com/photo-1512767549576-fec05bcc5305?w=844&h=1124&q=80&auto=format&fit=crop`, alt "Woman sipping from a mug", caption "My desk-drawer staple"
    - "Jo L.": `https://images.unsplash.com/photo-1613279060105-b851f33ca66b?w=844&h=1124&q=80&auto=format&fit=crop`, alt "Hand holding an iced pink drink by the sea", caption "Iced, with lots of mint"
    - "Camille D.": `https://images.unsplash.com/photo-1762222378422-f0e3a236bc4a?w=844&h=1124&q=80&auto=format&fit=crop`, alt "Woman in sunglasses at golden hour", caption "The one pouch I always reorder"
  - Note slide ("Ines", second in the list): `bg-butter p-5 md:p-6` with `<img src="https://images.unsplash.com/photo-1461468611824-46457c0e11fd?w=1120&h=744&q=80&auto=format&fit=crop" alt="Person looking out over the sea" className="aspect-[3/2] w-full rounded-[12px] object-cover" />`, then `mt-4 space-y-3 text-[13px] leading-snug text-rust md:text-[14px]`: a lucide `Quote` size 14, "We started Ovelle with a few hundred women who were tired of choosing between being brushed off and taking something they could not stand.", "We wanted the in-between option to finally exist.", and `absolute bottom-5 left-5 text-[13px] text-rust md:bottom-6 md:left-6` "— Ines, founder".
  - Slide order in the list: Maya R., Ines (note), Priya N., Jo L., Camille D.
  - Control row: previous `<button type="button" aria-label="Previous" className="grid h-[68px] w-11 place-items-center rounded-full border border-rust text-rust transition-colors duration-300 hover:bg-rust hover:text-white">` with `ChevronLeft` size 16; centre `text-center`: `<p className="text-[24px] text-rust md:text-[30px]">{active name}</p>` and `<p className="mt-1 flex items-center justify-center gap-1.5 text-[15px] text-rust">` with lucide `BadgeCheck` size 14 and "Verified Ovelle member" ("Founder" for Ines); next button with the same classes, aria-label "Next", `ChevronRight` size 16.

13. The Trust (`<section>`):
- Container: `lime-fade px-2 py-10 md:px-10 lg:px-[max(120px,calc((100%_-_1200px)/2))] md:py-[112px]`.
- Animation: Reveal on each card. Hover only on the "How we test" button.
- Layout: `grid grid-cols-1 gap-2 xl:grid-cols-2`.
- Content:
  - Card A `flex flex-col items-center rounded-[24px] bg-forest px-5 py-10 text-center text-lime md:min-h-[765px] md:px-16`:
    - `<h2 className="display text-[32px] leading-[1.08] md:text-[48px]">`: "Reviewed by registered dietitians"
    - `<img src="https://images.unsplash.com/photo-1582079768381-0e81b88db423?w=750&h=520&q=80&auto=format&fit=crop" alt="Woman reading at a table" className="mt-9 h-[200px] w-[290px] rounded-[50%] object-cover md:h-[260px] md:w-[375px]" />`
    - `<p className="mt-9 max-w-[460px] text-[18px] leading-[1.55]">`: "“Ovelle is one of the few blends I have seen that thinks about the whole day, not a single ingredient.”"
    - `<p className="mt-6 font-mono text-[12px]">Dana Whitcombe, RD</p>` and `<p className="mt-1 font-mono text-[12px] text-lime/60">Nutrition advisor</p>`
    - Badge `mt-8 flex items-center gap-2`: lucide `Leaf` size 22 (mirrored with `-scale-x-100`), `<span className="font-serif text-[20px] leading-none">Dietitian pick</span>`, `Leaf` size 22; then `<p className="mt-2 flex items-center gap-1.5 text-[15px] text-lime/80">` "Chosen by 800+ practitioners" + `CircleCheck` size 16.
  - Card B `flex flex-col items-center rounded-[24px] border border-forest px-5 py-10 text-center text-forest md:min-h-[765px] md:px-16`:
    - `<h2 className="display text-[32px] leading-[1.08] md:text-[48px]">`: "Made with care at every step"
    - Oval `relative mt-9 h-[200px] w-[290px] overflow-hidden rounded-[50%] md:h-[260px] md:w-[375px]` with `<img src="https://images.unsplash.com/photo-1757399905602-2ba223fffdba?w=750&h=520&q=80&auto=format&fit=crop" alt="A cup of hibiscus tea with a flower" className="size-full object-cover" />` and a chip `absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 px-4 py-2 text-[14px] text-white backdrop-blur-[16px]` "Third-party tested".
    - `<p className="mt-9 max-w-[500px] text-[18px] leading-[1.375] md:text-[21px]">`: "From choosing suppliers who share their test results to checking every finished batch in an independent lab, we look closely at each stage so you never have to wonder what is in the pouch."
    - Button `<a href="#science" className="mt-9 inline-flex h-[53px] items-center gap-2 rounded-full bg-forest px-5 font-mono text-[16px] text-lime transition-colors duration-300 hover:bg-[#002b27]">`: "How we test" + `ChevronRight` size 16.

14. The Final CTA (`<section>`):
- Container: `relative grid h-[420px] place-items-center overflow-hidden rounded-t-[24px] bg-forest px-5 text-center md:h-[480px] md:rounded-t-[40px]`.
- Animation: Reveal on the text block. Hover on the button.
- Content:
  - `<img src="https://images.unsplash.com/photo-1780298481643-bbab539236aa?w=1920&h=640&q=80&auto=format&fit=crop" alt="Woman gathering plants in a sunny field" className="absolute inset-0 size-full object-cover brightness-[0.7]" />` (the brightness filter replaces an overlay layer).
  - Text block `relative z-10 max-w-[440px]`: `<h2 className="display text-[24px] leading-[1.25] text-white md:text-[32px]">` "Start your own morning ritual", `<p className="mt-4 text-[18px] leading-[1.55] text-white/80">` "Join thousands of women who made one small habit part of their day.", and `<a href="#shop" className="btn-glass mt-8 inline-flex h-[53px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-5 font-mono text-[16px] text-white backdrop-blur-[12px] transition-colors duration-300 hover:bg-white/20">` "Shop now" + `ChevronRight` size 16.

15. The Footer (`<footer>`):
- Container: `relative -mt-6 grid grid-cols-1 rounded-t-[24px] bg-forest text-lime lg:-mt-10 lg:grid-cols-2 lg:rounded-t-[40px]`.
- Animation: Reveal on both columns. Links `hover:text-white transition-colors duration-300`.
- Layout: left column `flex flex-col justify-between gap-10 px-6 pt-12 pb-8 md:px-[62px] md:pt-16 lg:border-r lg:border-white/15`; right column `px-6 pb-10 md:px-[62px] lg:px-10 lg:pt-14`; a bottom bar `grid gap-3 border-t border-white/15 px-6 py-6 text-[15px] md:grid-cols-2 md:px-[62px] lg:col-span-2`.
- Content:
  - Left: Logo mark at `size-[110px] text-lime`; below it `flex flex-wrap items-center gap-6`: a tile strip `whitespace-nowrap` with three `inline-block size-[72px] overflow-hidden rounded-[8px] align-middle md:size-[86px]` tiles (`mr-2` between) holding `https://images.unsplash.com/photo-1577069861033-55d04cec4ef5?w=344&h=344&q=80&auto=format&fit=crop` (alt "Fresh raspberries up close"), `https://images.unsplash.com/photo-1563636680-28d36aeb83a4?w=344&h=344&q=80&auto=format&fit=crop` (alt "A cup of red tea"), `https://images.unsplash.com/photo-1523909693274-b57f4aea34cc?w=344&h=344&q=80&auto=format&fit=crop` (alt "Coral flowers in bloom") and a fourth tile `bg-rust/70` showing the Instagram glyph at size 18 over "+99" (`text-[20px]`); then `flex items-center gap-4` with Instagram, YouTube and Facebook glyphs (size 20, links with aria-labels "Instagram", "YouTube", "Facebook"). Current lucide-react has no brand icons, so draw them with a `SocialIcon` component: `<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">` holding exactly these paths — Instagram: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>`; YouTube: `<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>`; Facebook: `<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>`.
  - Right: link grid `grid grid-cols-2 gap-8 md:grid-cols-3`, each column a heading `font-mono text-[12px] uppercase tracking-[0.06em] text-lime/60` and a list `mt-6 space-y-4 text-[15px]`: Shop → Daily Balance; Learn → Ingredients, Our story, Journal, FAQ, Wholesale; Account → Log in, Help center, Contact.
  - Disclaimer `mt-8 rounded-[8px] bg-white/[0.04] p-3 text-[14px] leading-[1.45] text-lime/70`: "*Ovelle is a food supplement. It is not intended to diagnose, treat, cure or prevent any condition. Talk to your clinician before starting a new supplement."
  - Newsletter `mt-10 border-t border-white/15 pt-10`: `<h3 className="text-[21px]">Get the Ovelle letter</h3>`, `<p className="mt-4 max-w-[520px] text-[14px] leading-[1.45] text-lime/60">` "Recipes, ingredient deep-dives and early access to new flavours. Unsubscribe whenever you like.", form `mt-6 flex h-[54px] max-w-[500px] items-center rounded-full border border-white/15 bg-white/[0.04] pl-5 pr-1` with `<input type="email" placeholder="Enter your email" aria-label="Email address" className="min-w-0 flex-1 bg-transparent text-[15px] text-lime placeholder:text-lime/50 outline-none" />` and `<button type="submit" className="inline-flex h-[46px] items-center gap-1.5 rounded-full border border-white/15 px-4 font-mono text-[14px] transition-colors duration-300 hover:bg-white/10">` "Subscribe" + `ChevronRight` size 14. Submitting prevents default and clears the field.
  - Bottom bar: left `<a href="#affiliate" className="inline-flex items-center gap-1">Affiliate program <ArrowUpRight size={14} /></a>`; right `flex flex-wrap items-center gap-x-6 gap-y-2 md:justify-end`: "Privacy", "Terms", `<span className="text-lime/70">© 2026 Ovelle Inc. All rights reserved.</span>`.

16. Responsive Notes:
- Below `xl` (1280px): the hero stacks text over the photo (300px wide, 180px below `md`), the tea photo beside the second headline is hidden, and the dietitian and process cards stack; at these widths there is no room for the photos beside 54px headlines.
- Below `lg` (1024px): the header shows only the wordmark, the EN / 中文 switch, the cart pill and the Menu button; the 120px side padding becomes 40px; the footer stacks.
- Below `md`: header is 74px tall; h1 28px, h2 36px; the Why cards stack (480px tall); the stat cards scroll horizontally (85% wide each); slides shrink to 180 / 280px wide; the footer link grid has two columns.
- Wide screens: the colour panels stay full-bleed, but their content keeps a 1200px measure (`max(120px, calc((100% - 1200px) / 2))` side padding / margin, written as Tailwind arbitrary values with `_` for spaces), and the hero pouch stays 1040px from centre-aligned edges, so at 1920 and 2560 the text and pouch sit together in the middle.
- Respect `prefers-reduced-motion`: the marquee, pill pulse and Rise stop, reveals show immediately, the hero photo does not move with scroll (CSS block in section 2 plus `useReducedMotion`).

17. Language (EN / 中文):
- Default language is English. `type Lang = "en" | "zh"`. `LangContext` holds `{ lang, setLang }`; the initial value reads `localStorage.lang` inside try/catch (`"zh"` → zh, otherwise en); `setLang` writes `localStorage.lang` in try/catch and sets `document.documentElement.lang` to `en` or `zh-CN`, and `document.title` to "Ovelle · Daily hormone-balance drink for women" or its Chinese entry.
- `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `aria-label`, `alt` and placeholder goes through `t()`; module-level copy arrays are functions of `t`. Brand and person names (Ovelle, OVELLE, Daily Balance, Maya R., Priya N., Jo L., Camille D., Ines, Dana Whitcombe, RD), platform names (Instagram, YouTube, Facebook) and numbers stay English.
- The switch lives in the nav pill (section 6) and is visible at every width; buttons use `.lang-btn` with `aria-pressed`. In Chinese the body font falls back to Noto Sans SC 400 / 500 from the same stylesheet, letter-spacing on `tracking-*` resets to 0, and h1 / h2 / `.display` use line-height 1.3.
- The Chinese dictionary must be exactly this:
```json
{
  "Ovelle · Daily hormone-balance drink for women": "Ovelle · 女性每日平衡饮",
  "Free shipping + a free tasting kit": "免运费，再送一份试饮装",
  "Claim offer": "领取优惠",
  "Ovelle home": "Ovelle 首页",
  "Shop": "选购",
  "Ingredients": "成分",
  "Journal": "专栏",
  "Our story": "品牌故事",
  "Account": "账户",
  "Language": "语言",
  "Cart (0)": "购物车 (0)",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Your daily ritual for feeling at home in yourself.": "每天一杯，找回自在的自己。",
  "A hibiscus-berry drink mix with eleven researched ingredients, made to slot into the mornings of busy women.": "洛神花莓果风味冲饮，含十一种有研究依据的成分，轻松放进忙碌女性的每个早晨。",
  "Shop now": "立即选购",
  "Portrait of a woman": "女性肖像",
  "Pink smoothie bowls topped with berries": "铺满莓果的粉色奶昔碗",
  "Strawberry smoothie bowl with fresh flowers": "点缀鲜花的草莓奶昔碗",
  "Herbal tea steeping in a glass pot": "玻璃壶里正在泡的花草茶",
  "One simple, research-led formula for every stage of life": "一份简单、有研究依据的配方，陪你走过每个阶段",
  "Ovelle gives women in every season of life a simple daily routine for the days when hormones make things harder.": "无论处在人生哪个阶段，Ovelle 都给你一套简单的日常习惯，陪你度过激素让人不好过的日子。",
  "Hibiscus flower": "洛神花",
  "Myo-inositol": "肌醇",
  "Magnesium glycinate": "甘氨酸镁",
  "Vitamin B6": "维生素 B6",
  "Chromium": "铬",
  "Cinnamon bark": "肉桂皮",
  "Spearmint leaf": "留兰香叶",
  "Vitamin D3": "维生素 D3",
  "Zinc": "锌",
  "Folate": "叶酸",
  "Tart cherry": "酸樱桃",
  "Fresh raspberries": "新鲜覆盆子",
  "Hibiscus flower in bloom": "盛开的木槿花",
  "Hormone care, made simple": "激素养护，其实很简单",
  "Rated 4.8 out of 5": "评分 4.8 / 5",
  "Loved by 60,000+ members": "60,000+ 位会员的选择",
  "Why women stay with Ovelle": "她们为什么留在 Ovelle",
  "One glass a day, a short list of things to like. We test every batch with independent labs and print exactly what goes into each scoop, so nothing about your routine is a guess.": "每天一杯，喜欢的理由却不少。每一批都送独立实验室检测，每一勺放了什么都印得清清楚楚，你的日常不用靠猜。",
  "Show details": "查看详情",
  "Hide details": "收起详情",
  "Herbal tea in a glass pot": "玻璃壶里的花草茶",
  "Tested, then tested again": "检测，再检测",
  "Every batch is checked by an independent lab for purity and heavy metals before it ships. Results for each lot are published, and you can look yours up with the code on the pouch.": "每一批出厂前都由独立实验室检测纯度和重金属。各批次结果全部公开，用袋子上的批号就能查到你手里这一袋。",
  "Woman with a mug by the window": "窗边端着杯子的女人",
  "Built for real routines": "为真实的日常而设计",
  "Ovelle was designed with dietitians to fit a normal morning: stir into cold water, sip it on the way out, done. No pills to count and no extra steps on the busy days.": "Ovelle 和营养师一起设计，刚好放进普通的早晨：倒进凉水搅一搅，出门路上喝完就好。不用数药片，忙的日子也不多一道步骤。",
  "Iced hibiscus drinks with mint": "加了薄荷的冰镇洛神花饮",
  "One scoop, many ways": "一勺，多种喝法",
  "Mix it with sparkling water, blend it into a smoothie or pour it over ice. The hibiscus and berry flavour holds up to all three, and every pouch carries thirty servings.": "兑气泡水、打进奶昔或者直接加冰都行。洛神花和莓果的味道三种喝法都站得住，每袋三十份。",
  "The numbers behind the ritual": "这份习惯背后的数字",
  "From a twelve-week survey of 412 Ovelle members aged 21 to 48. Self-reported answers, not a clinical study.": "数据来自 412 位 21–48 岁会员为期十二周的问卷，均为自我报告，并非临床研究。",
  "said the ritual was easy to keep up every day": "表示这个习惯每天都能轻松坚持",
  "enjoyed the taste with no added sugar": "喜欢它不加糖的味道",
  "reordered after finishing their first pouch": "喝完第一袋后选择回购",
  "None of this would exist without the women who shaped it": "没有一路参与的她们，就没有今天的 Ovelle",
  "Woman holding a glass of red drink": "端着一杯红色饮品的女人",
  "Week 6 of my morning glass": "早晨一杯，第 6 周",
  "Person looking out over the sea": "眺望大海的人",
  "We started Ovelle with a few hundred women who were tired of choosing between being brushed off and taking something they could not stand.": "我们和几百位女性一起创办了 Ovelle。她们受够了只有两条路：要么被一句“没事”打发，要么吃自己根本受不了的东西。",
  "We wanted the in-between option to finally exist.": "我们想让中间那条路终于出现。",
  "— Ines, founder": "— Ines，创始人",
  "Woman sipping from a mug": "捧着杯子小口喝的女人",
  "My desk-drawer staple": "办公桌抽屉常备",
  "Hand holding an iced pink drink by the sea": "海边手里的一杯冰粉色饮品",
  "Iced, with lots of mint": "加冰，多放薄荷",
  "Woman in sunglasses at golden hour": "夕阳下戴墨镜的女人",
  "The one pouch I always reorder": "唯一一直回购的那一袋",
  "Previous": "上一位",
  "Next": "下一位",
  "Verified Ovelle member": "Ovelle 认证会员",
  "Founder": "创始人",
  "Reviewed by registered dietitians": "由注册营养师把关",
  "Woman reading at a table": "伏案阅读的女性",
  "“Ovelle is one of the few blends I have seen that thinks about the whole day, not a single ingredient.”": "“在我见过的配方里，Ovelle 是少数考虑一整天、而不只盯着某一种成分的。”",
  "Nutrition advisor": "营养顾问",
  "Dietitian pick": "营养师之选",
  "Chosen by 800+ practitioners": "800+ 位从业者推荐",
  "Made with care at every step": "每一步都用心",
  "A cup of hibiscus tea with a flower": "一杯点缀着小花的洛神花茶",
  "Third-party tested": "第三方检测",
  "From choosing suppliers who share their test results to checking every finished batch in an independent lab, we look closely at each stage so you never have to wonder what is in the pouch.": "从挑选愿意公开检测结果的供应商，到把每一批成品送进独立实验室，每个环节我们都盯得很紧，你永远不必猜袋子里装了什么。",
  "How we test": "检测流程",
  "Woman gathering plants in a sunny field": "在阳光田野里采草的女人",
  "Start your own morning ritual": "开始属于你的早晨习惯",
  "Join thousands of women who made one small habit part of their day.": "加入成千上万位女性，把一个小习惯放进每一天。",
  "Fresh raspberries up close": "新鲜覆盆子特写",
  "A cup of red tea": "一杯红色花草茶",
  "Coral flowers in bloom": "盛开的珊瑚色花朵",
  "Learn": "了解",
  "FAQ": "常见问题",
  "Wholesale": "批发合作",
  "Log in": "登录",
  "Help center": "帮助中心",
  "Contact": "联系我们",
  "*Ovelle is a food supplement. It is not intended to diagnose, treat, cure or prevent any condition. Talk to your clinician before starting a new supplement.": "*Ovelle 是膳食补充剂，不用于诊断、治疗、治愈或预防任何疾病。开始服用新的补充剂前，请先咨询你的医生。",
  "Get the Ovelle letter": "订阅 Ovelle 来信",
  "Recipes, ingredient deep-dives and early access to new flavours. Unsubscribe whenever you like.": "食谱、成分深度解读，新口味抢先尝。随时可以退订。",
  "Enter your email": "输入你的邮箱",
  "Email address": "邮箱地址",
  "Subscribe": "订阅",
  "Affiliate program": "推广合作",
  "Privacy": "隐私政策",
  "Terms": "服务条款",
  "© 2026 Ovelle Inc. All rights reserved.": "© 2026 Ovelle Inc. 保留所有权利。"
}
```

18. Design Constraints (do not deviate):
- Use exactly these colours: #fffbea, #ecffc9, #def7b0, #a8e06c, #00403a, #002b27, #be4300, #863d14, #3e68a3, #fff4ca, #003b17, white and black (with the opacities given), plus the section washes in section 2. Rust #be4300 is the only button colour on cream, blue and peach blocks.
- Every block is a large rounded colour panel (40px on desktop, 24px on phones); buttons, pills, tags and the nav are full pills (`rounded-full`); photos inside cards use 24px or `rounded-[50%]` ovals. No square corners on any panel.
- Only one box-shadow exists on the page: the 0 8px 20px rgba(190,67,0,0.2) shadow on the two marquee photos. Do not add shadows anywhere else.
- Headings use weight 500 only (no 600 / 700); every label, nav link and button text is DM Mono, everything else Outfit.
- Reveals are opacity-only (0 → 1, 0.8s); do not add slide, scale or blur reveals. Only the hero (and nav) use the y 24 → 0 Rise.
- Never show packaging (no blank or branded pouches, no drawn SVG pouch); the three tall photos are always the breakfast and tea shots above. Do not add videos, autoplay media or extra sections, badges, icons or copy beyond those listed above.
- Copy must not promise medical outcomes: keep the footer disclaimer and the "Self-reported answers, not a clinical study." line.
