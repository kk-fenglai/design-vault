Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a natural-wine shop page with a full-bleed vineyard video hero, outlined product cards, a sand wine-club panel, four portrait collection cards, a standards accordion, a journal grid, a newsletter footer, an age-confirmation dialog and an EN / 中文 switch.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load these two stylesheets:
`https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&family=Newsreader:opsz,wght@6..72,500;6..72,600&family=DM+Mono:wght@500&display=swap`
`https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css`
```css
@import "tailwindcss";
@theme inline {
  --font-display: "Fraunces", "LXGW WenKai", serif;
  --font-serif: "Newsreader", "LXGW WenKai", serif;
  --font-mono: "DM Mono", "LXGW WenKai", monospace;
  --color-background: #f9f5ee;
  --color-sand: #f4ebde;
  --color-foreground: #3a6443;
  --color-accent: #29a45a;
  --color-rose: #f8d1b2;
  --color-sunshine: #f1e776;
}
html { background: #f9f5ee; color: #3a6443; -webkit-font-smoothing: antialiased; }
html, body { overflow-x: clip; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .font-display { line-height: 1.3; }
```

2. The "hero-tint" and "site-header" CSS:
Add this exact custom CSS for the video tint and the header colour change:
```css
.hero-tint { position: absolute; inset: 0; background: rgba(58, 100, 67, 0.35); mix-blend-mode: multiply; pointer-events: none; }
.site-header { background: transparent; color: #f9f5ee; transition: background-color 0.3s ease-in-out, color 0.3s ease-in-out; }
.site-header.is-scrolled { background: #f9f5ee; color: #3a6443; }
.lang-switch [aria-pressed="true"] { background: currentColor; }
.lang-switch [aria-pressed="true"] span { color: #3a6443; }
.site-header.is-scrolled .lang-switch [aria-pressed="true"] span { color: #f9f5ee; }
@media (max-width: 767px) { .site-header { background: #f9f5ee; color: #3a6443; } .lang-switch [aria-pressed="true"] span { color: #f9f5ee; } }
.acc-panel { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s ease-in-out; }
.acc-panel.open { grid-template-rows: 1fr; }
.acc-panel > div { overflow: hidden; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
```

3. Main App Structure (`App.tsx`):
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-serif`.
- Background layer: the page background is the flat colour `#f9f5ee` from `html`; there is no page-level image, gradient or pattern. The only video is inside the Hero section (section 6) and must be exactly this URL: `https://assets.mixkit.co/videos/8292/8292-720.mp4` with poster `https://assets.mixkit.co/videos/8292/8292-thumb-720-0.jpg`, played with `autoPlay loop muted playsInline`.
- Mount the Age gate dialog (section 14) as the first child of `<main>`; it covers everything until "Yes" is clicked.

4. Content Wrapper:
Directly inside `<main>` (no max-width container; the page runs edge to edge with a 14px gutter), place the blocks in this exact order: Header, Hero, Favourites heading row, Favourites, Quiz banner, Wine club panel, Collections heading row, Collections, Standards, Journal, Footer. The two heading rows are plain `<div>`s that sit as siblings before their `<section>` (not inside it). Every block except the Hero uses `px-[14px]` for its horizontal gutter.

5. The Header (`<header>`):
- Container: `site-header sticky top-0 z-40 h-[60px] px-[14px] md:h-20` plus the class `is-scrolled` whenever `window.scrollY > 40` (add a `scroll` listener; remove the class when back above 40). On `md` and up, while not scrolled the header sits over the hero video in cream text; once scrolled it becomes `#f9f5ee` with `#3a6443` text. Below `md` the header is always `#f9f5ee` / `#3a6443` (the media query in section 2) and the hero starts below it.
- Animation: none on load. Links: `transition-colors duration-300 ease-in-out` (no colour change on hover).
- Layout: `flex h-full items-center justify-between` on desktop with three groups: left logo, centred links, right group (language switch + cart). Below `lg` (1024px, tablets included): a `Menu` icon button (`lucide Menu size={24}`, `aria-label="Open menu"`) on the left, the logo centred, cart on the right; the links move into a full-screen panel `fixed inset-0 z-50 bg-background text-foreground flex flex-col items-center justify-center gap-8 font-mono text-sm uppercase tracking-[0.02em]` that opens on the Menu button and closes with an `X` icon button (`lucide X size={24}`, `aria-label="Close menu"`) placed `absolute right-[14px] top-4`.
- Content:
  - Logo: an `<a href="#">` with `flex items-center gap-2`, containing this exact SVG with classes `size-8 shrink-0` (`fill="currentColor"`):
    `<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><g><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(0 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(30 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(60 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(90 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(120 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(150 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(180 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(210 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(240 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(270 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(300 16 16)"/><ellipse cx="16" cy="8" rx="2.6" ry="8" transform="rotate(330 16 16)"/></g></svg>`
    followed by the wordmark "Fernglass" as the page `<h1>` (`font-display text-[18px] font-medium italic leading-none tracking-[-0.02em] md:text-[26px]`). The page has no other `<h1>`; every section headline is an `<h2>`.
  - Links (desktop only): "Wine clubs", "Bottle shop", "About", "Journal" in a `hidden lg:flex items-center gap-[60px] xl:gap-[120px] font-mono text-sm font-medium uppercase tracking-[0.02em]`, each link `transition-colors duration-300 ease-in-out`.
  - Language switch: a `<div role="group" aria-label="Language">` with classes `lang-switch flex items-center gap-1 font-mono text-sm font-medium uppercase tracking-[0.02em]` holding two buttons `<button data-lang="en"><span>EN</span></button>` and `<button data-lang="zh"><span>中文</span></button>`, each `h-7 whitespace-nowrap rounded-[100%] border border-current px-3 transition-colors duration-300 ease-in-out max-[389px]:px-2` with `aria-pressed="true"` on the active one; the `.lang-switch [aria-pressed="true"]` CSS in section 2 fills the active pill with `currentColor` and draws its label in the header's opposite colour. The right-hand group is `flex items-center gap-4 md:gap-6` (switch + cart). On mobile this group stays visible next to the cart.
  - Cart: "Cart (0)" (`whitespace-nowrap font-mono text-sm font-medium uppercase tracking-[0.02em]`).

6. The Hero (`<section>`):
- Container: `relative -mt-[60px] grid min-h-[480px] place-items-center overflow-hidden text-background max-md:mx-[14px] max-md:mt-0 max-md:rounded-[20px] max-md:py-5 md:-mt-20 md:min-h-screen`: on mobile the video block is inset by the gutter like a 20px-radius card and sits below the header; on desktop it bleeds edge to edge under the transparent header.
- Animation: the video fades in once loaded (`initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: "easeInOut" }}`); no text animation. Buttons: `transition-[background-color,color,border-color] duration-300 ease-in-out`.
- Layout: the video fills the section (`absolute inset-0 size-full object-cover`), the tint layer `<div class="hero-tint">` sits above it, and a `relative z-10 mx-auto flex max-w-[900px] flex-col items-center px-4 text-center md:px-6` column holds the text.
- Content:
  - Video: `<video autoPlay loop muted playsInline poster="https://assets.mixkit.co/videos/8292/8292-thumb-720-0.jpg" src="https://assets.mixkit.co/videos/8292/8292-720.mp4">` — must be exactly this URL.
  - Eyebrow: "Welcome to Fernglass" (`font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]`).
  - Headline (`<h2>`): "Natural wine and botanical drinks that are kind to the land and kinder to you" (`font-display mt-10 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]`).
  - Buttons in a `mt-16 flex w-full flex-wrap items-center justify-center gap-3 md:gap-4`:
    "Shop bottles" (`inline-flex h-20 items-center justify-center rounded-[100%] border border-accent bg-accent px-6 md:px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-background transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-background hover:bg-background hover:text-foreground`)
    and "Shop clubs" (`inline-flex h-20 items-center justify-center rounded-[100%] border border-background bg-background px-6 md:px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-foreground transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-accent hover:bg-accent hover:text-background`).

7. The Favourites (heading `<div>` + `<section>`):
- Container: first a heading row `<div class="mb-6 mt-16 flex items-end justify-between px-[14px] md:mt-[154px]">`, then, as its sibling, `<section class="px-[14px] pb-14">` holding only the card row.
- Animation: each card image `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`; no text animation; card buttons `transition-[background-color,color,border-color] duration-300 ease-in-out`; cards have no hover effect.
- Layout: the card row is `flex gap-4 overflow-x-auto scroll-smooth snap-x [scrollbar-width:none]` with eight cards, each `w-[80vw] shrink-0 snap-start md:w-[calc((100vw-28px-48px)/4)]` so exactly four cards are visible on desktop and the remaining four scroll horizontally.
- Content:
  - Heading row left: eyebrow "Bottle shop" (`font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]`) and `<h2>` "What we are pouring" (`font-display mt-6 text-[32px] font-medium leading-[0.9] tracking-[-0.02em]`). Right (`hidden md:flex items-center gap-2`): two buttons (`aria-label="Previous"` / `"Next"`) each `grid size-10 place-items-center transition-colors duration-300 ease-in-out hover:text-accent` with no CSS border; the circle is part of the icon: `<svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="20" cy="20" r="19"/><path d="M26 20H14"/><path d="m19 15-5 5 5 5"/></svg>` for Previous and the same with `<path d="M14 20h12"/><path d="m21 15 5 5-5 5"/>` for Next; clicking scrolls the row by one card width plus the 16px gap.
  - Cards, each `flex flex-col rounded-[20px] border border-foreground p-[18px_16px] text-center`:
    - Image box: `mx-auto aspect-[0.9/1] w-[80%] overflow-hidden rounded-[20px]`.
      Card 1 shows this exact photo: `<img src="https://picsum.photos/id/674/540/600" alt="Hands holding a bunch of dark grapes" class="size-full object-cover">` — must be exactly this URL.
      Cards 2–8 show these exact photos, each `<img … class="size-full object-cover">` with the given alt; each must be exactly this URL: card 2 `https://images.unsplash.com/photo-1616186560838-d08a27a023e7?w=540&h=600&fit=crop&q=80` alt "Two bottles of rosé on a concrete stool beside a palm"; card 3 `https://images.unsplash.com/photo-1592119748016-a61c40a44320?w=540&h=600&fit=crop&q=80` alt "Green wine bottle with a magenta label on a wooden table"; card 4 `https://images.unsplash.com/photo-1592361557595-f5f00f8e0ecb?w=540&h=600&fit=crop&q=80` alt "Wine bottle with a yellow label on a marble board"; card 5 `https://images.unsplash.com/photo-1676024461918-ecf0b55674c7?w=540&h=600&fit=crop&q=80` alt "Bottle of light red wine on a sandy rock by the sea"; card 6 `https://images.unsplash.com/photo-1577996947118-d820138a697e?w=540&h=600&fit=crop&q=80` alt "Dark bottle beside a stone cup and a glass of red"; card 7 `https://images.unsplash.com/photo-1553703189-2f8ce8a11bcc?w=540&h=600&fit=crop&q=80` alt "Close-up of a dark bottle with a white label"; card 8 `https://images.unsplash.com/photo-1786282667688-742dd35b3747?w=540&h=600&fit=crop&q=80` alt "Amber glass demijohn on a wooden shelf".
    - Name (`<h3>`, `font-serif mt-5 text-2xl font-semibold leading-[0.95] tracking-[-0.02em]`), maker (`font-serif mt-3 text-base font-medium leading-[1.14]`), price (`mt-1 font-mono text-xs font-medium uppercase tracking-[0.02em]`), and a full-width button "Add to cart" (`mt-5 inline-flex h-[60px] w-full items-center justify-center rounded-lg border border-accent bg-accent px-5 font-mono text-sm font-medium uppercase tracking-[0.02em] text-background transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-foreground hover:bg-background hover:text-foreground`); card 1's button reads "Select options".
    - The eight cards, in order (name / maker / price): "The Low & No Club" / "Unwind without the hangover" / "$125.00"; "Pét-Nat Rosé 2024" / "Hillside Sisters" / "$54.00"; "Field Blend 2023" / "Stone Terrace" / "$87.00"; "Skin Contact 2023" / "Orchard Row" / "$44.00"; "Chilled Red 2024" / "River Bend" / "$39.00"; "Herbal Tonic No. 2" / "Fernglass Botanicals" / "$28.00"; "Village White 2023" / "Old Mill" / "$46.00"; "Amber Dry 2022" / "Quiet Vale" / "$61.00".

8. The Quiz banner (`<section>`):
- Container: `px-[14px] pb-14`.
- Animation: none; the arrow `<span>` is `grid size-10 shrink-0 place-items-center text-foreground transition-colors duration-300 ease-in-out group-hover:text-accent`.
- Layout: an `<a href="#">` with classes `group flex min-h-[60px] items-center justify-between rounded-[20px] border border-foreground px-6`.
- Content: a `<span>` (not a heading) "Not sure where to begin? Take the taste quiz" (`block font-display text-[32px] font-medium leading-[0.9] tracking-[-0.02em] max-md:text-[clamp(20px,calc(100vw-368px),22px)]`) and the arrow span holding the same 40px circle-arrow SVG as the "Next" button of section 7.

9. The Wine club panel (`<section>`):
- Container: `px-[14px] pb-14`; inner panel `rounded-[20px] bg-sand px-6 py-16 text-center md:py-[100px]`.
- Animation: the illustration row `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`; text has no animation; button hover as written in its classes.
- Layout: `mx-auto flex max-w-[520px] flex-col items-center`.
- Content:
  - Eyebrow: "Wine club" (`font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]`).
  - Headline (`<h2>`): "Chosen by hand, shipped every month" (`font-display mt-6 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]`).
  - Illustration row `mt-10 flex items-end justify-center gap-10 text-accent`: three inline SVGs, each `h-[180px] w-auto` with `fill="currentColor"`:
    sprout `<svg viewBox="0 0 110 180"><path d="M52 180h8V72h-8Z"/><path d="M56 70c-30-4-46-26-40-52 26 2 44 20 40 52Z"/><path d="M58 112c4-26 24-40 48-36-4 24-22 38-48 36Z"/><path d="M50 150c-6-24-24-36-46-34 4 22 20 34 46 34Z"/></svg>`,
    bottle `<svg viewBox="0 0 60 180"><path d="M22 0h16v34c0 6 4 10 8 16 6 8 10 18 10 30v86c0 8-6 14-14 14H18c-8 0-14-6-14-14V80c0-12 4-22 10-30 4-6 8-10 8-16Z"/></svg>`,
    bird-leaf `<svg viewBox="0 0 150 180"><path d="M8 62c40-30 92-24 134 10-18 10-40 14-62 10 12 18 26 36 44 50-30 2-62-8-84-30 4 18 12 36 24 52C34 142 10 112 4 76c-2-6 0-10 4-14Z"/></svg>`.
  - Paragraph: "Every month we pick three bottles from growers we have visited ourselves, pack them with tasting notes, a recipe and one idea for a slow evening." (`font-serif mt-10 text-base font-medium leading-[1.14] tracking-[-0.02em] md:text-2xl md:leading-8`).
  - Button "Join the club" (`mt-10 inline-flex h-20 items-center justify-center rounded-[100%] border border-accent bg-accent px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-background transition-[background-color,color,border-color] duration-300 ease-in-out hover:border-foreground hover:bg-background hover:text-foreground`).

10. The Collections (heading `<div>` + `<section>`):
- Container: a heading row `<div class="mb-6 flex items-end justify-between px-[14px]">`, then, as its sibling, `<section class="px-[14px] pb-14">` holding only the card row.
- Animation: each card image `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`; cards have no hover effect; the arrow buttons hover as in section 7.
- Layout: heading row with eyebrow "Browse collections" + `<h2>` "Sips for any evening" (same classes as section 7) and the same two circle-arrow buttons on the right; the row is `flex gap-4 overflow-x-auto scroll-smooth snap-x [scrollbar-width:none]` with six `<a href="#">` cards `relative aspect-[0.72/1] w-[80vw] shrink-0 snap-start overflow-hidden rounded-[20px] md:w-[calc((100vw-28px-48px)/4)]` (four visible on desktop, two more scroll in).
- Content: each card holds an `<img class="absolute inset-0 size-full object-cover">` with the alt text given below and a centred overlay `absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-background` with a title (`font-display text-[44px] font-medium leading-[0.9] tracking-[-0.02em]`) and a caption (`mt-6 font-mono text-xs font-medium uppercase leading-[1.3] tracking-[0.02em]`). Images must be exactly these URLs, in order:
  1. `https://picsum.photos/id/835/520/720` (alt "Cookies and daffodils on a dark table") — "Slow Sunday" / "Soft reds and gentle finishes"
  2. `https://picsum.photos/id/225/520/720` (alt "Glass teapot and a yellow flower") — "Garden Party" / "Bright whites and cool coolers"
  3. `https://picsum.photos/id/292/520/720` (alt "Red onion and herbs on a chopping board") — "Long Table" / "Earthy reds for sharing plates"
  4. `https://picsum.photos/id/102/520/720` (alt "Raspberries on a ledge in warm light") — "Golden Hour" / "Herbal tonics and low-alcohol sips"
  5. `https://picsum.photos/id/1080/520/720` (alt "Crates of fresh strawberries") — "Picnic Blanket" / "Chillable reds and fizzy pét-nats"
  6. `https://picsum.photos/id/425/520/720` (alt "Roasted coffee beans on a wooden board") — "Late Night" / "Amber wines and digestif pours"

11. The Standards (`<section>`):
- Container: `px-[14px] pb-14`.
- Animation: the image `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`; accordion panels open with the `acc-panel` CSS from section 2 and the plus icon rotates 45° (`transition-transform duration-300` → `rotate-45` when open); the button hover as in its classes.
- Layout: `flex flex-col gap-10 lg:flex-row lg:gap-16`; left column `flex flex-col justify-center px-2 py-6 lg:w-[57%] lg:px-[100px] lg:py-[60px]`; right column `hidden aspect-[0.79/1] overflow-hidden rounded-[20px] bg-sand lg:block lg:w-[43%]` (the image is desktop-only; below `lg` the section is text only).
- Content:
  - Eyebrow: "Our standards" (`font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]`).
  - Headline (`<h2>`): "Low intervention. High spirits." (`font-display mt-6 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]`).
  - Accordion `mt-10 flex flex-col`: four rows, each a `<button aria-expanded="false">` `flex w-full items-center justify-between border-b border-foreground py-5 text-left` with the title (`font-display text-[32px] font-medium leading-[0.9] tracking-[-0.02em] max-md:text-[24px]`) and a `grid size-9 shrink-0 place-items-center rounded-full border border-foreground` circle holding `Plus size={16}`; below each button an `acc-panel` whose inner `<div>` holds a paragraph `font-serif pb-5 text-base font-medium leading-[1.3] tracking-[-0.02em]`. Only one row is open at a time; none is open initially. Rows:
    "Nothing added" — "No commercial yeasts, no fining agents, no added sulphur beyond a trace at bottling."
    "Family growers" — "Every bottle comes from a farm we have walked, run by people we can call."
    "Organic fruit" — "Vineyards farmed without synthetic sprays, most of them certified organic or biodynamic."
    "Made slowly" — "Wild ferments, long lees ageing and bottling when the wine says so."
  - Button "Learn more" (`mt-10 inline-flex h-[60px] w-fit items-center justify-center rounded-[100%] border border-foreground bg-background px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-foreground transition-[background-color,color] duration-300 ease-in-out hover:bg-foreground hover:text-background`).
  - Image: `<img src="https://picsum.photos/id/429/560/710" alt="A cup of raspberries on a wooden table" class="size-full object-cover">` — must be exactly this URL.

12. The Journal (`<section>`):
- Container: `px-[14px] pb-20 pt-6 text-center`.
- Animation: each post image `initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`; no hover on posts; the button hover as in its classes.
- Layout: eyebrow and headline centred; `mt-12 grid gap-8 text-left md:grid-cols-3` with two posts (the third column stays empty); the button centred below in `mt-12`.
- Content:
  - Eyebrow: "The journal" (`font-mono text-xs font-medium uppercase leading-none tracking-[0.02em]`).
  - Headline (`<h2>`): "New reads and recipes" (`font-display mt-6 text-[44px] font-medium leading-[0.9] tracking-[-0.02em] md:text-[64px]`).
  - Posts, each `<article>` with an image box `aspect-[1.47/1]` holding `<img class="size-full rounded-[20px] object-cover">` (the radius is on the image itself; no box background), a tag row `mt-6 flex items-center gap-4 font-mono text-xs font-medium uppercase tracking-[0.02em]` holding a chip (`px-3 py-2`) and the read time, and a title (`<h3>`, `font-display mt-5 text-[32px] font-medium leading-[0.9] tracking-[-0.02em]`):
    1. image `https://picsum.photos/id/493/660/450` (alt "Yoghurt bowl with strawberries"), chip "Grower spotlight" with `bg-sunshine`, "1 min read", title "Meet the two sisters farming our favourite hillside"
    2. image `https://picsum.photos/id/312/660/450` (alt "Honey dripping into a ceramic cup"), chip "News & updates" with `bg-rose`, "2 min read", title "Introducing the Low & No club"
    Both image URLs must be exactly as written.
  - Button "Read more" (`inline-flex h-[60px] items-center justify-center rounded-[100%] border border-foreground bg-background px-11 font-mono text-sm font-medium uppercase tracking-[0.02em] text-foreground transition-[background-color,color] duration-300 ease-in-out hover:bg-foreground hover:text-background`).

13. The Footer (`<footer>`):
- Container: `px-[14px] pt-[72px] pb-6`.
- Animation: the logo mark fades in when scrolled into view (`initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, ease: "easeInOut" }}`); the submit circle `transition-colors duration-300 ease-in-out hover:bg-foreground`; links `transition-colors duration-300 ease-in-out`.
- Layout: the logo mark (the section 5 SVG with `size-20 text-foreground`) centred in a `flex justify-center`; below it `mt-12 grid gap-10 lg:grid-cols-12`: column A `lg:col-span-3`, column B `lg:col-span-4 lg:col-start-5`, column C `lg:col-span-3 lg:col-start-10`; then a bottom bar `mt-12 flex flex-col gap-3 border-t border-foreground pt-4 font-mono text-xs font-medium uppercase tracking-[0.02em] md:flex-row md:items-center md:justify-between`.
- Content:
  - Column A: "hello@fernglass.example" (`font-mono text-sm font-medium uppercase tracking-[0.02em]`) and, after a normal space, an `Instagram size={18}` icon link (`mt-4 inline-block`, `aria-label="Instagram"`) that sits beside the address and wraps under it when the column is too narrow.
  - Column B: two lists (`grid gap-8 text-center md:grid-cols-2 font-mono text-sm font-medium uppercase tracking-[0.02em]`, each list `flex flex-col gap-3`): first "The journal", "About", "FAQ"; second "Bottle shop", "People".
  - Column C: a `<label>` "Subscribe to our newsletter" (`font-mono text-sm font-medium uppercase tracking-[0.02em]`), then a `mt-4 flex items-center gap-3` row with `<input type="email" placeholder="you@example.com">` (`h-12 w-full rounded-lg border border-foreground bg-transparent px-4 font-mono text-xs uppercase tracking-[0.02em] placeholder:text-foreground/70 focus:outline-none`) and a submit button (`aria-label="Submit email"`, `grid size-10 shrink-0 place-items-center rounded-full bg-accent text-background transition-colors duration-300 ease-in-out hover:bg-foreground`) with `ArrowRight size={18}`.
  - Bottom bar: "© 2026 Fernglass. All rights reserved." on the left and the links "Privacy policy", "Terms of service", "Shipping policy", "Manage subscription" in a `flex flex-wrap gap-6` on the right.

14. The Age gate (`<div role="dialog">`):
- Container: `fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(42,64,46,0.78)] px-4` with `aria-modal="true"` and `aria-labelledby` pointing at the question; rendered while React state `open` is `true` (initially `true`). While open, set `document.body.style.overflow = "hidden"`.
- Animation: none; buttons `transition-colors duration-300 ease-in-out hover:bg-foreground hover:text-white`.
- Layout: a card `w-full max-w-[400px] bg-white p-8 text-center text-foreground`.
- Content:
  - A `mx-auto grid aspect-square w-full max-w-[300px] place-items-center bg-accent` square holding the section 5 logo SVG with `size-56 text-background`.
  - Question (`<p id="age-q">`): "Are you 21 years of age or older?" (`font-serif mt-8 text-base font-medium leading-[1.14] tracking-[-0.02em]`).
  - Buttons in a `mt-5 flex justify-center gap-5`: "Yes" and "No", each `h-10 w-[157px] border border-foreground bg-white font-serif text-base font-medium text-foreground transition-colors duration-300 ease-in-out hover:bg-foreground hover:text-white`. "Yes" sets `open` to `false` and restores body scrolling; "No" keeps the dialog open and shows the note "Sorry, you must be 21 or older to enter." (`mt-4 font-mono text-xs uppercase tracking-[0.02em] text-accent`) under the buttons.
  - Legal line: "By entering this site you are agreeing to the Terms of Use and Privacy Policy." (`font-serif mt-6 text-[11px] font-medium leading-[1.4]`).

15. Language (EN / 中文):
- The switch is the `role="group"` in the header (section 5). Default language is `en`; store the choice in `localStorage.lang` (wrap every read and write in `try/catch`) and set `document.documentElement.lang` to `en` or `zh-CN` on every change.
- Keep a `LangContext` holding `{ lang, setLang }`; `useT()` returns `t = (s) => lang === "zh" ? ZH[s] ?? s : s`. Every visible string, `alt`, `placeholder` and `aria-label` goes through `t()`. Module-level copy arrays become functions that take `t`.
- Brand name "Fernglass", maker names, prices and the email address stay in English in both languages.
- The dictionary `ZH` must be exactly this:
```json
{
  "Wine clubs": "酒友会",
  "Bottle shop": "瓶装酒铺",
  "About": "关于我们",
  "Journal": "手记",
  "Cart (0)": "购物车（0）",
  "Open menu": "打开菜单",
  "Close menu": "关闭菜单",
  "Welcome to Fernglass": "欢迎来到 Fernglass",
  "Natural wine and botanical drinks that are kind to the land and kinder to you": "善待土地、也善待你的自然酒与草本饮品",
  "Shop bottles": "选购单瓶",
  "Shop clubs": "加入酒友会",
  "What we are pouring": "本周我们在倒什么",
  "Previous": "上一组",
  "Next": "下一组",
  "Hands holding a bunch of dark grapes": "双手捧着一串深色葡萄",
  "Two bottles of rosé on a concrete stool beside a palm": "棕榈旁混凝土凳上的两瓶桃红酒",
  "Green wine bottle with a magenta label on a wooden table": "木桌上贴着洋红标签的绿色酒瓶",
  "Wine bottle with a yellow label on a marble board": "大理石托盘上贴黄色标签的酒瓶",
  "Bottle of light red wine on a sandy rock by the sea": "海边沙石上的一瓶淡红酒",
  "Dark bottle beside a stone cup and a glass of red": "深色酒瓶，旁边是石杯和一杯红酒",
  "Close-up of a dark bottle with a white label": "贴白色标签的深色酒瓶特写",
  "Amber glass demijohn on a wooden shelf": "木格架上的琥珀色大玻璃酒瓶",
  "The Low & No Club": "低酒精 & 无酒精俱乐部",
  "Unwind without the hangover": "放松，不留宿醉",
  "Pét-Nat Rosé 2024": "2024 自然起泡桃红",
  "Field Blend 2023": "2023 田野混酿",
  "Skin Contact 2023": "2023 橙酒",
  "Chilled Red 2024": "2024 冰镇红",
  "Herbal Tonic No. 2": "草本汤力 2 号",
  "Village White 2023": "2023 村庄白",
  "Amber Dry 2022": "2022 琥珀干型",
  "Select options": "选择规格",
  "Add to cart": "加入购物车",
  "Not sure where to begin? Take the taste quiz": "不知从何开始？做个口味小测",
  "Wine club": "酒友会",
  "Chosen by hand, shipped every month": "亲手挑选，月月送",
  "Every month we pick three bottles from growers we have visited ourselves, pack them with tasting notes, a recipe and one idea for a slow evening.": "每个月，我们从亲自走访过的酒农那里挑出三瓶，附上品鉴笔记、一道食谱，和一个慢慢度过夜晚的点子。",
  "Join the club": "加入酒友会",
  "Browse collections": "按场合挑选",
  "Sips for any evening": "每个夜晚都有一瓶",
  "Cookies and daffodils on a dark table": "深色桌面上的饼干与水仙花",
  "Glass teapot and a yellow flower": "玻璃茶壶与一朵黄花",
  "Red onion and herbs on a chopping board": "砧板上的紫洋葱与香草",
  "Raspberries on a ledge in warm light": "暖光下窗台上的树莓",
  "Crates of fresh strawberries": "一箱箱新鲜草莓",
  "Roasted coffee beans on a wooden board": "木板上的烘焙咖啡豆",
  "Picnic Blanket": "野餐毯",
  "Chillable reds and fizzy pét-nats": "可冰镇的红酒与起泡自然酒",
  "Late Night": "深夜",
  "Amber wines and digestif pours": "琥珀酒与餐后一杯",
  "Slow Sunday": "慢周日",
  "Soft reds and gentle finishes": "柔和红酒与温润尾韵",
  "Garden Party": "花园聚会",
  "Bright whites and cool coolers": "明亮白酒与清爽冷饮",
  "Long Table": "长桌晚餐",
  "Earthy reds for sharing plates": "适合分享餐的土壤系红酒",
  "Golden Hour": "黄昏时分",
  "Herbal tonics and low-alcohol sips": "草本汤力与低酒精小酌",
  "Our standards": "我们的标准",
  "Low intervention. High spirits.": "低干预，高兴致。",
  "Nothing added": "不添加",
  "No commercial yeasts, no fining agents, no added sulphur beyond a trace at bottling.": "不用商业酵母、不下胶，装瓶时除微量二氧化硫外不再添加。",
  "Family growers": "家庭酒农",
  "Every bottle comes from a farm we have walked, run by people we can call.": "每一瓶都来自我们走过的农场，打个电话就能找到人。",
  "Organic fruit": "有机果实",
  "Vineyards farmed without synthetic sprays, most of them certified organic or biodynamic.": "葡萄园不打化学农药，大多数已获有机或生物动力认证。",
  "Made slowly": "慢慢酿",
  "Wild ferments, long lees ageing and bottling when the wine says so.": "野生发酵、长时间带酒泥陈酿，等酒自己说可以了再装瓶。",
  "Learn more": "了解更多",
  "A cup of raspberries on a wooden table": "木桌上的一杯树莓",
  "The journal": "手记",
  "New reads and recipes": "新文章与食谱",
  "Yoghurt bowl with strawberries": "放了草莓的酸奶碗",
  "Honey dripping into a ceramic cup": "蜂蜜滴入陶杯",
  "Grower spotlight": "酒农故事",
  "1 min read": "1 分钟阅读",
  "Meet the two sisters farming our favourite hillside": "认识一下打理我们最爱那片山坡的两姐妹",
  "News & updates": "新闻与动态",
  "2 min read": "2 分钟阅读",
  "Introducing the Low & No club": "低酒精 & 无酒精俱乐部上线",
  "Read more": "阅读更多",
  "Instagram": "Instagram",
  "FAQ": "常见问题",
  "People": "团队",
  "Subscribe to our newsletter": "订阅我们的通讯",
  "you@example.com": "you@example.com",
  "Submit email": "提交邮箱",
  "© 2026 Fernglass. All rights reserved.": "© 2026 Fernglass 保留所有权利。",
  "Privacy policy": "隐私政策",
  "Terms of service": "服务条款",
  "Shipping policy": "配送政策",
  "Manage subscription": "管理订阅",
  "Are you 21 years of age or older?": "你已年满 21 岁了吗？",
  "Yes": "是",
  "No": "否",
  "Sorry, you must be 21 or older to enter.": "抱歉，需年满 21 岁才能进入。",
  "By entering this site you are agreeing to the Terms of Use and Privacy Policy.": "进入本站即表示你同意使用条款与隐私政策。",
  "Language": "语言"
}
```

16. Responsive Notes:
- Below `lg` (1024px, tablets included): the header shows Menu / logo / language switch + Cart, and the footer columns stack (its two link lists stay side by side from `md`).
- Below `md`: the header is 60px and always cream; the hero is inset by the 14px gutter with 20px corners, `min-h-[480px]` and 20px of padding above and below the copy; the 64px headlines drop to 44px; the 24px paragraph drops to 16px; the favourites and collections rows keep scrolling horizontally with 80vw cards and their arrow buttons are hidden; the standards section stacks to one column and hides its image below `lg`; the footer stacks to one column; the favourites heading row uses `mt-16`.
- Below 390px: the language buttons and the gaps of the header's right group tighten so "中文" and "购物车（0）" stay on one line; the quiz banner text is 20px on two lines and the banner grows with it.
- Respect `prefers-reduced-motion`: the CSS in section 2 disables transitions and the image fades render fully opaque.

17. Design Constraints (do not deviate):
- Use exactly these colours and no others: `#f9f5ee` (background), `#f4ebde` (sand panels), `#3a6443` (text, borders), `#29a45a` (the only accent, used for filled buttons, the age-gate square and the green glyphs), `#f8d1b2` (the "News & updates" chip), `#f1e776` (the "Grower spotlight" chip), `#ffffff` (age-gate card only), plus the overlay `rgba(42,64,46,0.78)` and the tint `rgba(58,100,67,0.35)`. Do not introduce additional accent colours.
- Do not add box-shadows anywhere; depth comes only from 1px `#3a6443` borders and the sand `#f4ebde` fills.
- Do not add gradients, blurs, glows, noise or background patterns; the only overlay is the `hero-tint` layer on the video.
- Do not animate text: the only scroll animation is the 0.3s opacity fade on images and the club illustration; there is no enter animation, parallax, marquee or smooth-scroll library.
- Use only Fraunces 500 for display text, Newsreader 500 / 600 for serif text and DM Mono 500 (uppercase, +0.02em) for every label, button and footer link.
- Every card, panel, image box and the quiz banner uses a 20px radius; filled card buttons use 8px; standalone CTAs are 100% ellipses; the age-gate buttons are square-cornered.
- Do not add sections, badges, icons or copy that are not listed above.
