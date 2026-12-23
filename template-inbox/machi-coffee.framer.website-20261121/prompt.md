Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build a cold brew café page with a full-bleed sky photo hero under a faded scrolling headline, four pastel drink cards, a pale-blue story band, a photo CTA, a visit block with address, phone and hours, a giant wordmark footer and an EN / 中文 switch.

The text, prices, address, phone and hours below are samples for a made-up shop. If I give you my own shop details or photos, use mine in their place, add any block I ask for in the same style, and keep the rest of the design. My details win over anything below. If I give you none, build the sample as written.

Please follow these exact specifications:

## Scene and scale
- Reference viewports: 1440×900 and 390×844. A wide layout starts at 1470px.
- Hero, Story band and Photo CTA span the viewport. Content is at most 1350px wide and keeps at least 20px on both sides at every width (32px from 768px up).

## 1. Global CSS and fonts (`index.css`)
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+SC:wght@400;500;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-ink: #0c0e0f;
  --color-muted: #5a5f66;
  --color-accent: #0a7cc4;
  --color-sky: #ddf2fd;
  --color-field: #f4f5f6;
  --color-peach: #f6e1d0;
  --color-sage: #e3ead2;
  --color-butter: #fbedcb;
  --color-blush: #f6dcdd;
}
html, body { overflow-x: clip; }
html { background: #ffffff; color: #0c0e0f; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] h1, html[lang="zh-CN"] h2 { line-height: 1.3; }
@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
```
Font rules: every heading, paragraph, button and link is Inter. Weights used: 400 (paragraphs, links), 500 (nav links), 600 (buttons, h3, stats, CTA headline), 700 (h1, h2, logo, ticker, footer wordmark). Chinese text falls back to Noto Sans SC at the same weights.

## 2. Custom CSS effects

The "ticker" CSS (the faded headline line that slides across the hero; the track holds the phrase twice and moves left by half its width, linear, forever):
```css
.ticker-track { display: flex; width: max-content; animation: ticker 36s linear infinite; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .ticker-track { animation: none; } }
```

The pill buttons (every button except the newsletter "Subscribe" and the language switch). Keep the class strings in three constants:
```ts
const BTN = "group inline-flex h-[62px] w-fit items-center rounded-[99px] px-10 text-base font-semibold transition-colors duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]";
const BTN_DARK = `${BTN} bg-ink text-white hover:bg-accent`;   // on white or light-blue fills; hover turns #0a7cc4
const BTN_LIGHT = `${BTN} bg-white text-ink hover:bg-field`;   // on photos or pastel fills; hover turns #f4f5f6
```
Inside every pill button the label rolls up on hover. Render the label with this `Roll` component (the label is written twice; the second copy is `aria-hidden`):
```tsx
<span className="block h-[19px] overflow-hidden leading-[19px]">
  <span className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] group-hover:-translate-y-1/2">
    <span>{label}</span>
    <span aria-hidden="true">{label}</span>
  </span>
</span>
```

The wide breakpoint: at `min-[1470px]:` the page switches to a wide layout (larger type, split hero, two-column story, three-column footer). Every `min-[1470px]:` class below belongs to it.

## 3. Main app structure (`App.tsx`)
- Wrap the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-ink font-sans`.
- No page-level background layer; color comes from the photos and the section fills below.
- Order: Hero (with the Nav as its first child), Products, Story, Photo CTA, Visit, Footer.
- Every link goes somewhere: `#top`, `#menu`, `#drink-1` to `#drink-4`, `#story`, `#sourcing`, `#visit`, a `tel:` link, or a social page. No `href="#"`.
- Photos: render every `<img>` through one `Photo` component that sets `visibility: hidden` on error, so the fill behind it shows. The fills are `bg-accent` (Hero, Photo CTA), `bg-white` (Story image) and the card colors.
- `Wordmark` component (used in the Story image and the Footer): an `aria-hidden` SVG holding the shop name in Inter 700 with Noto Sans SC as fallback, `viewBox` width 1000. Measure the name with canvas `measureText` at 100px, scale it to `Math.min(980 / inkWidth, 276 / inkHeight)`, center it, and set the `viewBox` height to the ink height + 14. Measure again after `document.fonts.load` and when the name changes. A four-letter Latin name fills the width; Chinese and long names are never cut off.

## 4. Content wrapper
Full-bleed sections (Hero, Story band, Photo CTA) span the viewport. Inside them, and for Products and Visit, content sits in `mx-auto w-full max-w-[1414px] px-5 md:px-8`. Vertical rhythm between Products, Story and CTA is 100px (`pt-[100px]`, 120px in the wide layout).

## 5. Navigation
- Place: `<header>`, the first child inside the Hero `<section>`, in normal flow above the absolutely positioned photo.
- Container: `relative z-30 flex h-[72px] md:h-[88px] items-center justify-between gap-3 px-5 md:px-8 min-[1470px]:px-[60px] text-white`
- Animation: `initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.44, 0, 0.56, 1] }}`
- Layout: logo left; links absolutely centered (`absolute left-1/2 -translate-x-1/2 hidden lg:flex gap-6`); right group `flex shrink-0 items-center gap-3`.
- Content:
  - Logo: an `<a href="#top">` with `flex min-w-0 items-center gap-2 lg:max-w-[26vw]`, this exact SVG (`size-7 shrink-0`, `fill="currentColor"`): `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 24a6 6 0 0 1-.6-11.97A8 8 0 0 1 23.6 10.2 7 7 0 0 1 23 24H9z"/></svg>` followed by the shop name (`truncate text-[30px] font-bold leading-[1.3] tracking-[-0.04em]`).
  - Links: "Menu" → `#menu`, "Our story" → `#story`, "Sourcing" → `#sourcing` (`text-base font-medium text-white transition-opacity duration-200 ease-[cubic-bezier(0.44,0,0.56,1)] hover:opacity-70`).
  - Language switch (see section 13) before the CTA.
  - CTA: "Find a cafe" → `#visit`, `BTN_LIGHT` plus `hidden md:inline-flex`.
  - Below `lg`: a `Menu` icon button (`lucide Menu size={24}`, `lg:hidden grid size-10 place-items-center text-white`) with `aria-expanded`, `aria-controls="mobile-menu"` and an `aria-label` that changes between "Open menu" and "Close menu". It toggles the panel that follows it in the DOM: `<div id="mobile-menu">` with `lg:hidden absolute inset-x-5 top-full rounded-[28px] bg-white p-4 text-ink md:left-auto md:right-8 md:w-[320px]`, holding the three links and "Find a cafe" (`block px-4 py-3 text-lg font-semibold`). The panel has the `hidden` attribute while closed. Choosing a link closes it; Escape closes it and moves focus back to the button.

## 6. Hero (`<section id="top">`)
- Container: `relative h-[844px] md:h-screen md:max-h-[900px] md:min-h-[700px] min-[1470px]:max-h-none overflow-hidden bg-accent` (full viewport height in the wide layout).
- Background photo: `<img>` with `absolute inset-0 size-full object-cover object-[50%_45%]`, alt "Two hands clinking iced drinks against a blue sky". URL for the sample: `https://images.pexels.com/photos/8679624/pexels-photo-8679624.jpeg?auto=compress&cs=tinysrgb&w=1920`
- Scrim: `absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/55 to-transparent` (keeps the black headline readable).
- Ticker: `absolute inset-x-0 top-[15%] md:top-[21%] min-[1470px]:top-[33%] overflow-hidden pointer-events-none select-none` containing a `ticker-track` with two identical `<p>`s (`whitespace-nowrap pr-8 text-[56px] md:text-[100px] min-[1470px]:text-[180px] font-bold uppercase leading-none tracking-[-0.04em] text-ink/10`), each reading "Slow steeped overnight • Poured over clear ice •". Mark the track `aria-hidden="true"`.
- Copy block: `absolute inset-x-0 bottom-0 px-5 pb-10 md:px-8 md:pb-[60px] min-[1470px]:flex min-[1470px]:items-end min-[1470px]:justify-between min-[1470px]:px-[60px]`, parent `initial="hidden" animate="show"` with `variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}`; its two children each `variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.44, 0, 0.56, 1] } } }}`.
  - Headline `<h1>` (`text-5xl md:text-[72px] min-[1470px]:text-[96px] font-bold leading-none tracking-[-0.04em] text-ink`): "Cold cups." `<br />` "Warm afternoons."
  - A `<div class="min-[1470px]:w-[520px]">` (sits bottom-right in the wide layout) holding:
    - Paragraph (`mt-6 max-w-[440px] text-lg leading-[1.5] text-ink min-[1470px]:mt-0 min-[1470px]:max-w-none min-[1470px]:text-xl`): "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are."
    - Button: "See the menu" → `#menu`, `BTN_DARK` plus `mt-8 min-[1470px]:mt-6`.

## 7. Products (`<section id="menu">`)
- Container: `pt-[100px] min-[1470px]:pt-[120px]`, inner wrapper `mx-auto w-full max-w-[1414px] px-5 md:px-8`.
- Heading row: `flex items-end justify-between gap-6`, scroll reveal `initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1] }}`.
  - `<h2>` (`text-[40px] md:text-[52px] min-[1470px]:text-[64px] font-bold leading-[1.05] tracking-[-0.03em]`): "Four cold cups," `<br />` "made to share"
  - Button: "Hours and address" → `#visit`, `BTN_LIGHT` plus `hidden sm:inline-flex shadow-[inset_0_0_0_1px_rgba(12,14,15,0.1)]`.
- Grid: `mt-12 grid gap-8 md:grid-cols-2`. Each card has its own scroll reveal `initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.8, ease: [0.44, 0, 0.56, 1], delay: (index % 2) * 0.1 }}`.
- Card: `relative flex h-[560px] md:h-[640px] min-[1470px]:h-[760px] flex-col overflow-hidden rounded-[28px] px-8 pt-9 min-[1470px]:px-12 min-[1470px]:pt-12 scroll-mt-6`, `id="drink-1"` to `id="drink-4"`, with the background below; no border, no shadow, no hover effect on the card itself.
  - A row `flex items-baseline justify-between gap-4` with the `<h3>` and the price (`shrink-0 text-lg min-[1470px]:text-xl font-semibold`, sample "$0.00" / "¥00").
  - `<h3>` (`text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold leading-[1.2] tracking-[-0.01em]`)
  - `<p>` (`mt-4 max-w-[360px] min-[1470px]:max-w-[400px] text-base leading-[1.55] text-ink`)
  - Button: "Find a cafe" → `#visit`, `BTN_LIGHT` plus `mt-8`.
  - Photo frame: `mt-auto mx-auto h-[300px] md:h-[330px] min-[1470px]:h-[420px] w-[240px] md:w-[260px] min-[1470px]:w-[300px] overflow-hidden rounded-t-[20px]` with an `<img class="size-full object-cover" loading="lazy">`.
- The four cards, in order:
  1. `bg-peach`, "Iced oat latte", "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.", image `https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80&auto=format&fit=crop`, alt "Iced latte in a tall glass"
  2. `bg-sage`, "Iced matcha cloud", "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.", image `https://images.unsplash.com/photo-1749280447307-31a68eb38673?w=800&q=80&auto=format&fit=crop`, alt "Layered iced matcha with a black straw"
  3. `bg-butter`, "Mango cold cream", "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.", image `https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800&q=80&auto=format&fit=crop`, alt "Mango drink with a striped straw"
  4. `bg-blush`, "Hibiscus berry fizz", "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.", image `https://images.unsplash.com/photo-1560351520-48e05f3d7d16?w=800&q=80&auto=format&fit=crop`, alt "Red berry drink with ice and a straw"
  Keep these URLs for the sample; swap in the shop's own photos when there are any. Host the photos with the site before going live, because these load from Unsplash and Pexels.

## 8. Story (`<section id="story">`)
- Container: `mt-[100px] bg-sky py-[60px] md:py-[100px]`, inner wrapper `mx-auto w-full max-w-[1414px] px-5 md:px-8 min-[1470px]:grid min-[1470px]:grid-cols-2 min-[1470px]:items-center min-[1470px]:gap-24` (image and text stack; side by side in the wide layout).
- Image card: `relative aspect-[1.3/1] md:aspect-[2.41/1] min-[1470px]:aspect-auto min-[1470px]:h-[760px] overflow-hidden rounded-[28px] bg-white`, scroll reveal `initial={{ opacity: 0, y: 40 }}` (same whileInView / viewport / transition as section 7). Inside:
  - `<img class="absolute inset-0 size-full object-cover" loading="lazy">`, alt "A tall iced drink on a ledge above the sea". URL for the sample: `https://images.pexels.com/photos/12652901/pexels-photo-12652901.jpeg?auto=compress&cs=tinysrgb&w=1800`
  - Shop name: `absolute inset-0 grid place-items-center pointer-events-none select-none` holding a `Wordmark` with `block h-auto w-[78%] max-w-[600px] fill-ink/10`.
- Text block: a full-width `<div class="mt-12 min-[1470px]:mt-0">` holding the copy column, the divider, the stats and the button below.
- Copy column: `max-w-[520px] min-[1470px]:max-w-none` (paragraphs keep `max-w-[520px]`), scroll reveal `initial={{ opacity: 0, y: 80 }}`.
  - Eyebrow (`text-xs min-[1470px]:text-[13px] font-semibold uppercase tracking-[0.12em] text-muted`): "Our story"
  - `<h2>` (`mt-3 text-[40px] md:text-[52px] min-[1470px]:text-[64px] font-bold leading-[1.05] tracking-[-0.03em]`): "Steeped slowly," `<br />` "poured for sunshine"
  - Paragraph 1 (`mt-6 max-w-[520px] text-lg min-[1470px]:text-xl leading-[1.5] text-muted`): "{brand} began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet."
  - Paragraph 2 (`id="sourcing"`, `mt-4 max-w-[520px] scroll-mt-8 text-lg min-[1470px]:text-xl leading-[1.5] text-muted`): "We work with three small farms and roast in short runs, keeping the list of ingredients short too."
- Divider: `mt-12 h-px bg-accent/35`.
- Stats: `mt-8 grid grid-cols-3 gap-4 md:gap-8`, scroll reveal `initial={{ opacity: 0, y: 60 }}`. Each stat: number (`text-[32px] md:text-[40px] font-semibold leading-none tracking-[-0.02em]`) and label (`mt-2 text-sm text-muted`):
  - "16h" / "Cold steep, every batch"
  - "3" / "Partner farms we visit"
  - "0g" / "Added sugar in black brew"
- Button: "See the menu" → `#menu`, `BTN_DARK` plus `mt-10`.

## 9. Photo CTA (`<section>`)
- Container: `relative h-[560px] md:h-[640px] min-[1470px]:h-[820px] overflow-hidden bg-accent`
- Photo: `<img class="absolute inset-0 size-full object-cover object-[50%_73%]" loading="lazy">`, alt "Iced milk coffee with a straw on a sunlit wooden table outdoors". URL for the sample: `https://images.pexels.com/photos/34710476/pexels-photo-34710476.jpeg?auto=compress&cs=tinysrgb&w=1920`
- Scrim, dark behind the text and clear over the glass: `absolute inset-0` with `background: linear-gradient(160deg, rgba(12,14,15,0.5) 0%, rgba(12,14,15,0.36) 38%, rgba(12,14,15,0) 58%)`.
- Copy: `relative mx-auto w-full max-w-[1414px] px-5 pt-12 md:px-8 md:pt-14 min-[1470px]:pt-[72px]`, scroll reveal `initial={{ opacity: 0, y: 80 }}` (same whileInView / viewport / transition as section 7).
  - `<h2>` (`max-w-[560px] min-[1470px]:max-w-[640px] text-[32px] md:text-[40px] min-[1470px]:text-[48px] font-semibold leading-[1.1] tracking-[-0.025em] text-white`): "Clear ice. Honest beans." `<br />` "A better cold brew."
  - Button: "Find a cafe" → `#visit`, `BTN_LIGHT` plus `mt-8`.

## 10. Visit (`<section id="visit">`)
- Container: `py-[80px] md:py-[100px]`, inner wrapper `mx-auto grid w-full max-w-[1414px] gap-12 px-5 md:grid-cols-2 md:px-8`.
- Left column, scroll reveal `initial={{ opacity: 0, y: 80 }}` (same whileInView / viewport / transition as section 7):
  - `<h2>` with the section 7 heading classes: "Come by," `<br />` "stay for a cold one"
  - Note (`mt-6 max-w-[440px] text-base leading-[1.55] text-muted`), rendered only while its text is not empty: "Sample details. Replace the address, phone, hours and prices before you publish."
  - Button: "Call the shop" → `tel:` plus the digits of the phone number, `BTN_DARK` plus `mt-8`.
- Right column: a `<dl>` (`text-lg leading-[1.5] min-[1470px]:text-xl`), scroll reveal `initial={{ opacity: 0, y: 60 }}`, three rows of `border-t border-ink/10 py-6`. Each has a `<dt>` (`text-sm text-muted`) and a `<dd>` (`mt-2 font-semibold`):
  - "Address" / "123 Sample Street, Your City"
  - "Phone" / "000 0000 0000" as a `tel:` link
  - "Hours" / two lines of `flex flex-wrap justify-between gap-x-6`: "Monday to Friday" with "00:00 – 00:00", "Saturday and Sunday" with "00:00 – 00:00"

## 11. Footer (`<footer>`)
- Container: `bg-white px-5 pt-16 pb-7 md:px-8 min-[1470px]:px-[60px] min-[1470px]:pt-20`.
- Top part: one `<div class="min-[1470px]:grid min-[1470px]:grid-cols-2">` with scroll reveal `initial={{ opacity: 0, y: 60 }}` (same whileInView / viewport / transition as section 7), holding a left `<div>` (blurb + newsletter) and the link columns:
  - Blurb `<h3>` (`max-w-[400px] min-[1470px]:max-w-[380px] text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold leading-[1.2] tracking-[-0.01em]`): "Cold brew made slowly, inspired by long summer afternoons"
  - Newsletter: label (`mt-12 min-[1470px]:mt-9 text-sm`): "Newsletter"; below it a `<form>` (`mt-3 flex h-[52px] w-full max-w-[400px] items-center rounded-[99px] bg-field p-1 pl-5`) with an email `<input>` (`min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted outline-none`, placeholder "you@example.com", `aria-label="Email address"`) and a submit button (`h-full rounded-[99px] bg-white px-6 text-base font-semibold text-ink`): "Subscribe". The input has `name="email"` and `required`. With `CONTENT.newsletterUrl` set, the form posts to that address. While it is empty, submitting shows "Sign-up is not connected yet, so nothing was sent." in a `<p role="status">` (`mt-3 max-w-[400px] text-sm`) under the form. Never show a success message that is not true.
  - Link columns: `mt-14 min-[1470px]:mt-0 grid gap-12 md:grid-cols-2`. Column heading `text-2xl md:text-[28px] min-[1470px]:text-[32px] font-semibold tracking-[-0.01em]`; list `mt-6 flex flex-col gap-4 text-base`, links `transition-opacity duration-200 hover:opacity-70`.
    - "Drinks": the four drink names from `CONTENT.drinks`, linking to `#drink-1` to `#drink-4`
    - "Company": Our story → `#story`, Sourcing → `#sourcing`, Contact → `#visit`; then label (`mt-8 text-sm`): "Follow" and three round icon links (`mt-3 flex gap-2`; each `grid size-10 place-items-center rounded-full bg-field text-ink`) with aria-labels "Instagram", "Facebook", "YouTube", linking to `CONTENT.social` in a new tab; an empty address hides its icon. Each holds an inline `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` (current lucide-react no longer ships brand icons) with exactly these children:
      - Instagram: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>`
      - Facebook: `<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>`
      - YouTube: `<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>`
- Shop name: a `Wordmark` with `mt-16 md:mt-20 block h-auto w-full select-none fill-ink`.
- Bottom bar: `mt-10 flex items-center justify-between text-sm`: "© 2026 {brand}" and "Brewed in small batches".

## 12. Responsive
- Below `lg` (1024px): nav links hide and the Menu button shows. Below `md` the "Find a cafe" CTA hides too and the nav is 72px high. The language switch is always visible.
- h1 drops to `text-5xl` (48px), section h2s to 40px, card titles to 24px, cards to 560px tall; the products grid becomes one column; stats stay three columns with `gap-4`.
- From 1470px wide: hero fills the viewport with the paragraph and button bottom-right, h1 96px, ticker 180px, section h2s 64px, card titles 32px and cards 760px tall, story becomes image left / text right, CTA copy aligns to the 1350px container with a 48px headline, footer becomes blurb left / two link columns right.
- Respect `prefers-reduced-motion`: disable the enter and scroll animations and the ticker.

## 13. Language (EN / 中文)
- The switch is `<div role="group" aria-label="Language" class="flex items-center rounded-[99px] bg-white/20 p-1 backdrop-blur-[2px]">` with two buttons `<button type="button" data-lang="en">EN</button>` and `<button type="button" data-lang="zh">中文</button>` (`h-8 rounded-[99px] px-3 text-sm font-semibold text-white`); the active one has `aria-pressed="true"` and becomes `bg-white text-ink`. It sits in the nav right group before the CTA and stays visible below `md`.
- Order of choice: `?lang=en|zh` in the address, then `localStorage.lang` (saved only when a visitor presses the switch; wrap reads and writes in try/catch), then `CONTENT.defaultLang`. Switching sets `<html lang>` to `en` or `zh-CN` and `document.title` to `pageTitle`.
- All text lives in one `CONTENT` object at the top of the file, English and Chinese side by side, so changing one language cannot break the other. In React keep `{ lang, setLang }` in a `LangContext`; `useT()` returns a function that takes a `{ en, zh }` entry (or a plain string that both languages share), picks the language and replaces `{brand}` with the shop name. Every visible string, `alt` and `aria-label` goes through it. Do not use the English text as a lookup key.
- "Instagram", "Facebook", "YouTube" and the email placeholder stay in English. Start from this object:
```ts
const CONTENT = {
  // Language shown first when the visitor has not picked one: "en" or "zh".
  defaultLang: "en",
  // The shop name. Every {brand} below, the logo and the large wordmarks follow it.
  brand: { en: "kumo", zh: "kumo" },
  // Text on the browser tab.
  pageTitle: { en: "{brand} · Slow-steeped cold brew", zh: "{brand} · 慢萃冷咖啡" },
  // Sample number. The call button and the phone link both use it.
  phone: "000 0000 0000",
  // Form address from your newsletter service. While it is "", Subscribe says that nothing was sent.
  newsletterUrl: "",
  // Your own pages. Set one to "" to hide its icon.
  social: {
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    youtube: "https://www.youtube.com/",
  },
  nav: {
    menu: { en: "Menu", zh: "饮品" },
    story: { en: "Our story", zh: "品牌故事" },
    sourcing: { en: "Sourcing", zh: "原料产地" },
    visit: { en: "Find a cafe", zh: "查找门店" },
    open: { en: "Open menu", zh: "打开菜单" },
    close: { en: "Close menu", zh: "关闭菜单" },
    language: { en: "Language", zh: "语言" },
  },
  hero: {
    photoAlt: { en: "Two hands clinking iced drinks against a blue sky", zh: "蓝天下两只手碰杯的冰饮" },
    ticker: { en: "Slow steeped overnight • Poured over clear ice •", zh: "整夜慢萃 • 倒在透亮冰块上 •" },
    title1: { en: "Cold cups.", zh: "冰凉一杯，" },
    title2: { en: "Warm afternoons.", zh: "暖暖午后。" },
    text: {
      en: "Single-origin beans, steeped for a full night and served over clear ice. Smooth, bright and ready when you are.",
      zh: "单一产地咖啡豆，整夜冷萃，倒在透亮的冰块上。顺滑、明亮，随时等你来一杯。",
    },
    button: { en: "See the menu", zh: "查看饮品" },
  },
  menu: {
    title1: { en: "Four cold cups,", zh: "四杯冰饮，" },
    title2: { en: "made to share", zh: "适合分享" },
    button: { en: "Hours and address", zh: "营业时间和地址" },
  },
  // Prices are samples.
  drinks: [
    {
      name: { en: "Iced oat latte", zh: "冰燕麦拿铁" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Double espresso over creamy oat milk and big ice. Toasty, round and easy to love.",
        zh: "双份浓缩倒进绵密燕麦奶和大冰块。带一点烘烤香，圆润好入口。",
      },
      photoAlt: { en: "Iced latte in a tall glass", zh: "高玻璃杯里的冰拿铁" },
    },
    {
      name: { en: "Iced matcha cloud", zh: "冰抹茶云朵" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Ceremonial matcha whisked smooth and poured over cold milk. Calm, grassy focus.",
        zh: "礼仪级抹茶细细打匀，倒在冰牛奶上。清新草本，安静提神。",
      },
      photoAlt: { en: "Layered iced matcha with a black straw", zh: "插着黑吸管的分层冰抹茶" },
    },
    {
      name: { en: "Mango cold cream", zh: "芒果冰奶霜" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Sun-ripe mango folded into chilled cream. Sweet, thick and a little bit tropical.",
        zh: "熟透的芒果拌进冰凉奶霜。香甜浓稠，带一点热带风味。",
      },
      photoAlt: { en: "Mango drink with a striped straw", zh: "插着条纹吸管的芒果饮" },
    },
    {
      name: { en: "Hibiscus berry fizz", zh: "洛神莓果气泡" },
      price: { en: "$0.00", zh: "¥00" },
      text: {
        en: "Tart hibiscus and crushed berries topped with sparkling water. Bright and zippy.",
        zh: "微酸洛神花配碾碎莓果，再加一层气泡水。明亮又爽口。",
      },
      photoAlt: { en: "Red berry drink with ice and a straw", zh: "加冰插吸管的红色莓果饮" },
    },
  ],
  story: {
    photoAlt: { en: "A tall iced drink on a ledge above the sea", zh: "海边矮墙上的一杯冰饮" },
    title1: { en: "Steeped slowly,", zh: "慢慢浸泡，" },
    title2: { en: "poured for sunshine", zh: "为晴天而倒" },
    text1: {
      en: "{brand} began on a hot balcony with one jar and a long wait. We still steep every batch cold and slow, so each glass comes out smooth, low in bitterness and gently sweet.",
      zh: "{brand}起步于一个炎热的阳台：一个玻璃罐，一夜的等待。现在每一批依然低温慢萃，所以每一杯都顺滑、少苦涩，带着自然的回甘。",
    },
    text2: {
      en: "We work with three small farms and roast in short runs, keeping the list of ingredients short too.",
      zh: "我们只和三家小农场合作，小批量烘焙，配料表也一样短。",
    },
    stats: [
      { value: "16h", label: { en: "Cold steep, every batch", zh: "每批冷萃时长" } },
      { value: "3", label: { en: "Partner farms we visit", zh: "定期拜访的合作农场" } },
      { value: "0g", label: { en: "Added sugar in black brew", zh: "黑咖啡里的添加糖" } },
    ],
  },
  cta: {
    photoAlt: { en: "Iced milk coffee with a straw on a sunlit wooden table outdoors", zh: "户外木桌上插着吸管的冰奶咖啡，阳光斜照" },
    title1: { en: "Clear ice. Honest beans.", zh: "透亮冰块，诚实好豆，" },
    title2: { en: "A better cold brew.", zh: "一杯更好的冷萃。" },
  },
  // Sample address and hours. Replace them, then set both languages of note to "" to hide it.
  visit: {
    title1: { en: "Come by,", zh: "来坐坐，" },
    title2: { en: "stay for a cold one", zh: "喝杯冰的" },
    note: {
      en: "Sample details. Replace the address, phone, hours and prices before you publish.",
      zh: "示例信息。发布前请换成你自己的地址、电话、营业时间和价格。",
    },
    button: { en: "Call the shop", zh: "打电话给门店" },
    addressLabel: { en: "Address", zh: "地址" },
    address: { en: "123 Sample Street, Your City", zh: "你的城市，示例路 123 号" },
    phoneLabel: { en: "Phone", zh: "电话" },
    hoursLabel: { en: "Hours", zh: "营业时间" },
    hours: [
      { days: { en: "Monday to Friday", zh: "周一至周五" }, time: "00:00 – 00:00" },
      { days: { en: "Saturday and Sunday", zh: "周六、周日" }, time: "00:00 – 00:00" },
    ],
  },
  footer: {
    text: { en: "Cold brew made slowly, inspired by long summer afternoons", zh: "慢慢做的冷萃，灵感来自漫长的夏日午后" },
    newsletter: { en: "Newsletter", zh: "订阅通讯" },
    email: { en: "Email address", zh: "邮箱地址" },
    subscribe: { en: "Subscribe", zh: "订阅" },
    notConnected: {
      en: "Sign-up is not connected yet, so nothing was sent.",
      zh: "订阅还没有接通，邮箱没有发送出去。",
    },
    drinks: { en: "Drinks", zh: "饮品" },
    company: { en: "Company", zh: "关于我们" },
    contact: { en: "Contact", zh: "联系我们" },
    follow: { en: "Follow", zh: "关注我们" },
    copyright: { en: "© 2026 {brand}", zh: "© 2026 {brand}" },
    tagline: { en: "Brewed in small batches", zh: "小批量酿造" },
  },
};
```

## 14. Design constraints
- Use exactly these colors and no others: #ffffff, #0c0e0f, #5a5f66, #0a7cc4, #ddf2fd, #f4f5f6, #f6e1d0, #e3ead2, #fbedcb, #f6dcdd, plus the opacities written above. #0a7cc4 appears only on the story divider, the dark buttons' hover fill and behind the Hero and Photo CTA photos.
- Do not add box-shadows or borders to cards or images; the only ring on the page is the inset 1px `rgba(12,14,15,0.1)` shadow on "Hours and address", and the only rules are the 1px lines in Story and Visit.
- Every button is a pill (`rounded-[99px]`); white buttons sit on photos or colored fills, black buttons sit on white or light-blue fills.
- Cards and image frames use `rounded-[28px]` (the product photo frames `rounded-t-[20px]`); the hero and CTA photos are full-bleed with no radius.
- Cards never lift, scale or change color. Pill buttons only change background (dark → #0a7cc4, white → #f4f5f6) and roll their label; nav and footer links fade to 70% opacity.
- The ticker is the only looping animation. Do not add parallax, cursor effects or smooth-scroll libraries.
- Do not add sections, badges, icons or copy that are neither listed above nor asked for by me.

## 15. Acceptance check
- 1440×900: the hero shows the nav, the faded ticker, both glasses, the two-line headline and one black button. Headings and cards below start 45px from the left edge.
- 1024 to 1440 wide: no heading, card or button is closer than 20px to the screen edge.
- 390×844: the Menu button opens a white panel with four links; a link closes it and scrolls to its block; Escape closes it.
- Pressing 中文 changes every sentence and the browser tab title; pressing EN restores them.
- Changing `brand` once changes the logo, the story sentence, both large wordmarks, the copyright line and the tab title. A four-character Chinese name is not cut off.
- With the photos blocked, the nav and the headline are still readable on the blue fill.
- Subscribe with a valid address says that nothing was sent while `newsletterUrl` is empty.
