Create a React frontend using Tailwind CSS v4, the `motion/react` library for animations, and `lucide-react` for icons. I want to build an outerwear storefront page with seven pinned full-bleed photo scenes under 17vw white headlines, a four-card product rail, two two-up photo panels, a campaign video scene, a footer that ends in a viewport-wide wordmark, and an EN / 中文 switch in the nav.

Please follow these exact specifications:

1. Global CSS & Fonts (`index.css`):
Load this exact Google Fonts stylesheet and set it as the root Tailwind `--font-sans`:
`https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Noto+Sans+SC:wght@400;700&display=swap`
```css
@import "tailwindcss";
@theme inline {
  --font-sans: "Inter", "Noto Sans SC", ui-sans-serif, system-ui, sans-serif;
  --color-background: #ffffff;
  --color-surface: #efefef;
  --color-foreground: #10100f;
  --color-muted: #555554;
  --color-button: #26292a;
}
html, body { overflow-x: clip; }
html { background: #ffffff; color: #10100f; -webkit-font-smoothing: antialiased; }
html[lang="zh-CN"] [class*="tracking-"] { letter-spacing: 0; }
html[lang="zh-CN"] .scene-title { font-weight: 700; line-height: 1.15; }
html[lang="zh-CN"] .scene-sub, html[lang="zh-CN"] .panel-label { font-weight: 700; }
```

2. The "pin-track" CSS:
Add this exact custom CSS for the pinned scenes (a tall photo scrolls behind a text stage that stays stuck to the top of the viewport for one full screen):
```css
.pin-track { position: relative; height: 177.78vw; }
@media (min-width: 1024px) { .pin-track { height: 200vh; } }
.pin-track.pin-track--video { height: auto; aspect-ratio: 16 / 9; }
.pin-media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.pin-overlay { position: absolute; top: 0; bottom: 0; left: 16px; right: 16px; }
.pin-stage { position: sticky; top: 0; z-index: 10; height: 100%; max-height: 100vh; display: flex; flex-direction: column; justify-content: flex-end; padding-bottom: 56px; }
@media (min-width: 1024px) { .pin-stage { padding-bottom: 64px; } }
.pill { background: rgba(227, 227, 227, 0.52); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-radius: 9999px; }
.reveal { opacity: 0; transition: opacity 1s ease; }
.reveal.in { opacity: 1; }
.rail { scrollbar-width: none; scroll-snap-type: x mandatory; }
.rail::-webkit-scrollbar { display: none; }
.lang-group { display: inline-flex; height: 36px; align-items: center; padding: 0 4px; }
.lang-group button { height: 28px; padding: 0 8px; border-radius: 9999px; font: 600 12px/1 "Inter", "Noto Sans SC", sans-serif; color: #10100f; background: transparent; cursor: pointer; transition: background-color 0.2s, color 0.2s; }
.lang-group button[aria-pressed="true"] { background: #26292a; color: #ffffff; }
.menu-button[aria-expanded="true"] { background: #26292a; color: #ffffff; }
@media (max-width: 1023.98px) {
  .site-nav.open { position: absolute; top: 52px; left: 8px; right: 8px; display: flex; flex-direction: column; align-items: stretch; gap: 0; height: auto; padding: 8px 16px; background: #ffffff; backdrop-filter: none; -webkit-backdrop-filter: none; border-radius: 0; }
  .site-nav.open a { padding: 8px 0; font-size: 24px; line-height: 28px; font-weight: 600; }
}
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transition: none; } }
```
Add this exact "fit-title" behaviour (the `vw` size on each `.scene-title` is a cap; when the text is wider than its stage the font shrinks so the headline spans exactly the stage width, never clipping). Run it on load, after `document.fonts.ready`, on `resize`, and after every language switch; in React implement it as a `useLayoutEffect` with a ref on each headline, re-run when `lang` changes:
```js
function fitTitles() {
  document.querySelectorAll(".scene-title").forEach((el) => {
    el.style.fontSize = "";
    const cap = parseFloat(getComputedStyle(el).fontSize);
    const w = el.parentElement.clientWidth;
    const tw = el.scrollWidth;
    if (tw > w) el.style.fontSize = Math.floor((cap * w / tw) * 100) / 100 + "px";
  });
}
```

3. Main App Structure (`App.tsx`):
- The fixed `<header>` (section 5) is the first child of `<body>`; after it, wrap the rest of the page in a `<main>` with exactly these classes: `relative min-h-screen bg-background text-foreground font-sans`.
- Background layer: the page background is the flat colour `#ffffff` set on `html`; there is no separate background element, gradient, pattern or video behind the page. Photos and the campaign video live inside their own scenes (sections 6, 9 and 12 below).

4. Content Wrapper:
Inside `<main>` there is no max-width container: every block is full-bleed, and non-scene blocks use `px-4` (16px gutters) to reach the 1408px content width at 1440. Sections appear in this exact order: Nav, Scene 1, Product Rail, Two-up Categories, Scene 2, Scene 3, Bags Two-up, Video Scene, Scene 4, Scene 5, Scene 6, Scene 7, Footer. Between non-scene blocks use `py-14` (56px); scenes touch each other with no gap.

5. The Navigation (`<header>`):
- Container: `<header class="fixed inset-x-0 top-0 z-50 h-[52px] p-2">` holding one row `<div class="flex w-full items-center justify-between gap-1 lg:gap-2">`; the header background is transparent (no bar, no border).
- Animation: none (the header renders immediately, no entrance animation).
- Layout: left group `flex items-center gap-2`, right group `flex items-center gap-2`.
- Content:
  - Logo pill: `<a href="#" class="pill inline-flex h-9 items-center gap-1.5 px-3 lg:px-4">` holding this exact SVG (`size-4`): `<svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5 3 6.5v8h10v-8L8 1.5Z" stroke="#10100f" stroke-width="1.5" stroke-linejoin="round"/><path d="M5.5 14.5v-4h5v4" stroke="#10100f" stroke-width="1.5"/></svg>` followed by the wordmark "GALEWARD" (`text-sm font-bold tracking-tight`).
  - Links pill (`<nav id="site-nav">`, `site-nav hidden lg:flex pill h-9 items-center gap-8 px-4`), eight links with these exact labels: New In, Women, Men, Bags, Footwear, Accessories, Home, Journal, each `text-sm font-normal uppercase tracking-tight transition-all duration-200 hover:underline hover:underline-offset-2`.
  - Menu pill, mobile only (`<button type="button" aria-controls="site-nav">`, `menu-button lg:hidden pill inline-flex h-9 items-center px-3 text-sm uppercase`): the text "Menu". It toggles class `open` on the links `<nav>` and its own `aria-expanded`. Open, the same eight links become a white square-cornered panel under the header, one per row in 24px / 600, and the pill turns `#26292a` with white text (CSS in section 2). Opening moves focus to the first link. The pill, a click on a link, or Escape closes the panel; Escape also returns focus to the pill. No animation.
  - Search pill: `<button type="button" class="pill inline-flex h-9 items-center gap-2 px-3 text-base font-bold lg:px-4">` with `Search size={16}` and the text "Search" wrapped in `<span class="hidden lg:inline">`.
  - Cart pill: `<button type="button" class="pill inline-flex h-9 items-center gap-2 px-3 text-base font-bold lg:px-4">` with `ShoppingBag size={16}` and the text "Cart (0)" wrapped in `<span class="hidden lg:inline">`.
  - Language pill: `<div role="group" aria-label="Language" class="pill lang-group">` with two buttons `<button data-lang="en">EN</button><button data-lang="zh">中文</button>`; the active one gets `aria-pressed="true"`. It is visible at every width.

6. Scene 1 — Season hero (`<section class="pin-track">`):
- Container: `pin-track` (200vh on desktop, 177.78vw on mobile).
- Animation: none on the text; the photo has no reveal (it is above the fold). The text stage is `position: sticky` and stays pinned for one viewport while the photo scrolls behind it. Buttons: `hover:bg-white hover:text-foreground transition-colors duration-200`.
- Layout: `<img class="pin-media">` first, then `<div class="pin-overlay"><div class="pin-stage">…</div></div>`; stage content is left-aligned, `max-w-none`.
- Content:
  - Photo: `https://picsum.photos/id/550/1440/1800` (must be exactly this URL), `alt="Figure looking over a city at dusk"`, `loading="eager"`.
  - Headline: "Storm Season" (`scene-title text-[14.1vw] lg:text-[15vw] font-semibold leading-[1.02] text-white whitespace-nowrap`; the fit-title rule from section 2 shrinks it to the stage width, about 208px at 1440).
  - Sub line: "A collection built for whatever the weather brings." (`scene-sub mt-5 text-2xl lg:text-5xl font-semibold leading-none text-white`).
  - Buttons: "Shop Women's Shell Jackets" and "Shop Men's Shell Jackets", each `inline-flex h-10 items-center justify-center rounded-full bg-button px-8 text-base font-bold text-white transition-colors duration-200 hover:bg-white hover:text-foreground`, in a `mt-6 flex flex-col gap-2 lg:flex-row lg:gap-4` (on mobile each button is `w-full lg:w-auto`).

7. The Product Rail (`<section>`):
- Container: `relative py-14`.
- Animation: each product image has class `reveal` and fades `opacity 0 → 1` over `1s ease` when it enters the viewport (`whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeInOut" }}`). No hover effect on cards.
- Layout: `rail flex overflow-x-auto` with six items each `w-1/2 shrink-0 snap-start lg:w-1/4` (four visible at `lg`, the rail scrolls horizontally for the rest); two arrow buttons `absolute left-0 right-0 top-0 flex h-[540px] items-center justify-between px-4 pointer-events-none` holding `ChevronLeft size={20}` and `ChevronRight size={20}` inside `pointer-events-auto flex size-9 items-center justify-center rounded-full bg-white/80 text-foreground`.
- Content, six cards in this order (image `aspect-[2/3] w-full object-cover`, then a `flex items-center justify-between px-4 pt-4 text-base font-semibold` row with name left and price right, then a `flex gap-2 px-4 pt-2` row of `size-2.5 rounded-full` swatch dots; the first dot of every card is the selected colour and gets the ring `shadow-[0_0_0_1px_#ffffff,0_0_0_2px_rgba(16,16,15,0.2)]`):
  - Card 1: image `https://picsum.photos/id/758/600/900` (must be exactly this URL), name "Fjord Puffer Jacket", price "€389", swatches `#26292a #283344 #3d4a3a #0a7a5a`.
  - Card 2: image `https://picsum.photos/id/260/600/900` (must be exactly this URL), name "Fjord Puffer W Jacket", price "€389", swatches `#6b4a4d #bca596`.
  - Card 3: image `https://picsum.photos/id/591/600/900` (must be exactly this URL), name "Dune Bomber Puffer", price "€369", swatches `#bca596 #26292a`.
  - Card 4: image `https://picsum.photos/id/607/600/900` (must be exactly this URL), name "Dune Long Puffer", price "€399", swatches `#6b4a4d #26292a #283344 #3d4a3a #bca596`.
  - Card 5: image `https://picsum.photos/id/806/600/900` (must be exactly this URL), name "Vale Rain Parka", price "€259", swatches `#283344 #26292a #bca596`.
  - Card 6: image `https://picsum.photos/id/873/600/900` (must be exactly this URL), name "Vale Rain Parka W", price "€259", swatches `#3d4a3a #26292a`.
  - Each image `alt` is the product name.

8. The Two-up Categories (`<section>`):
- Container: `py-14`.
- Animation: both images `reveal` (same 1s opacity fade as section 7). No hover.
- Layout: `flex flex-wrap`; two `<a>` panels each `relative block w-full h-[75vh] lg:h-screen lg:flex-1`.
- Content:
  - Panel 1: `<img class="absolute inset-0 h-full w-full object-cover">` from `https://picsum.photos/id/978/700/900` (must be exactly this URL), `alt="Woman behind a rain-streaked window"`; label "Shop Women" (`panel-label absolute left-4 top-1/2 -translate-y-1/2 text-5xl font-semibold text-white`).
  - Panel 2: image `https://picsum.photos/id/1009/700/900` (must be exactly this URL), `alt="Man facing the sea"`; label "Shop Men" (same classes).

9. Scene 2 — Raincoats (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: photo has class `reveal` (1s opacity fade on first view); text stage is sticky; buttons hover as in section 6.
- Layout: identical structure to section 6 (`img.pin-media` → `.pin-overlay` → `.pin-stage`).
- Content:
  - Photo: `https://picsum.photos/id/842/1440/1800` (must be exactly this URL), `alt="Wooden pier in rain and fog"`, `loading="lazy"`.
  - Headline: "Raincoats" (`scene-title text-[15.4vw] lg:text-[17vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "Where the story began." (`scene-sub mt-5 text-2xl lg:text-5xl font-semibold leading-none text-white`).
  - Buttons: "Shop Women's Raincoats" and "Shop Men's Raincoats" (same button classes and wrapper as section 6).

10. Scene 3 — Daypacks (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: as section 9.
- Layout: as section 6.
- Content:
  - Photo: `https://picsum.photos/id/735/1440/1800` (must be exactly this URL), `alt="Mist in a mountain gorge"`, `loading="lazy"`.
  - Headline: "Daypacks" (`scene-title text-[15.4vw] lg:text-[17vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "Carry the city, rain or shine." (same sub classes).
  - Button: one button "Shop All Daypacks" (same button classes, wrapper `mt-6 flex flex-col gap-2 lg:flex-row lg:gap-4`).

11. The Bags Two-up (`<section>`):
- Container: `px-4 py-14`.
- Animation: both images `reveal` (1s opacity fade). No hover.
- Layout: `grid grid-cols-1 gap-2 lg:grid-cols-2`; each cell `relative`.
- Content:
  - Cell 1: `<img class="aspect-[4/5] w-full object-cover">` from `https://picsum.photos/id/682/700/875` (must be exactly this URL), `alt="Concrete curves against the sky"`; label "Shop Weekend Bags" (`absolute bottom-4 left-4 text-base font-bold text-white`).
  - Cell 2: image `https://picsum.photos/id/1042/700/875` (must be exactly this URL), `alt="Long-exposure night sky"`; label "Shop Cabin Luggage" (same classes).

12. The Video Scene (`<section class="pin-track pin-track--video">`):
- Container: `pin-track pin-track--video bg-foreground` (height follows a 16:9 aspect ratio; `#10100f` shows behind the video until it loads; the stage is as tall as the section).
- Animation: the video autoplays; text stage sticky; buttons hover as in section 6.
- Layout: `<video class="pin-media" autoPlay loop muted playsInline poster="https://assets.mixkit.co/videos/2846/2846-thumb-1080-0.jpg">` with `<source src="https://assets.mixkit.co/videos/2846/2846-720.mp4" type="video/mp4">` (both must be exactly these URLs), then `.pin-overlay` → `.pin-stage`.
- Content:
  - Headline: "Harbour Sessions" (`scene-title text-[10.2vw] lg:text-[10.9vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "Featuring Elin Mørk & The Quiet Tide." (`scene-sub mt-4 text-2xl lg:text-5xl font-semibold leading-none text-white`).
  - Buttons: "Watch the campaign" and "Shop the look" (same button classes and wrapper as section 6).

13. Scene 4 — Rain Boots (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: as section 9.
- Layout: as section 6.
- Content:
  - Photo: `https://picsum.photos/id/57/1440/1800` (must be exactly this URL), `alt="Wet cobblestone street between brick buildings"`, `loading="lazy"`.
  - Headline: "Rain Boots" (`scene-title text-[15.4vw] lg:text-[17vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "The boot after the rain." (same sub classes).
  - Buttons: "Shop Women's Boots" and "Shop Men's Boots".

14. Scene 5 — Layering (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: as section 9.
- Layout: as section 6.
- Content:
  - Photo: `https://picsum.photos/id/1027/1440/1800` (must be exactly this URL), `alt="Portrait of a woman in soft light"`, `loading="lazy"`.
  - Headline: "Layering" (`scene-title text-[14.9vw] lg:text-[15.9vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "For the days in between." (same sub classes).
  - Buttons: "Shop Women's Everyday" and "Shop Men's Everyday".

15. Scene 6 — Homewares, dark type on a light photo (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: as section 9.
- Layout: as section 6.
- Content:
  - Photo: `https://picsum.photos/id/728/1440/1800` (must be exactly this URL), `alt="Small house under an overcast sky"`, `loading="lazy"`.
  - Headline: "AT HOME" (`scene-title text-[15.4vw] lg:text-[17vw] font-semibold leading-[1.02] text-foreground whitespace-nowrap`) — this scene's text is `#10100f`, not white.
  - Sub line: "The kitchen, the Galeward way." (`scene-sub mt-5 text-2xl lg:text-5xl font-semibold leading-none text-foreground`).
  - Buttons: "Explore the campaign" and "Shop the collection" (same button classes as section 6).

16. Scene 7 — Stores (`<section class="pin-track">`):
- Container: `pin-track`.
- Animation: as section 9.
- Layout: as section 6.
- Content:
  - Photo: `https://picsum.photos/id/1065/1440/1800` (must be exactly this URL), `alt="Narrow alley opening onto the sea"`, `loading="lazy"`.
  - Headline: "Our Stores" (`scene-title text-[15.4vw] lg:text-[17vw] font-semibold leading-[1.02] text-white whitespace-nowrap`).
  - Sub line: "Step into the urban outdoors." (same sub classes).
  - Button: one button "Find a store near you".

17. The Footer (`<footer>`):
- Container: `mt-20 px-4 pb-4`.
- Animation: none; link hover `hover:underline hover:underline-offset-2 transition-all duration-200`.
- Layout: top `grid grid-cols-1 gap-12 lg:grid-cols-3`; column 1 is the newsletter block, columns 2–3 together hold a `grid grid-cols-2 gap-8 lg:grid-cols-4` of link lists; then a `mt-16 flex flex-wrap items-center gap-x-4 gap-y-2 border-t-0 text-xs` bottom bar; then the wordmark.
- Content:
  - Column 1: three lines "All orders ship within 24 hours.", "2-year product warranty", "30-day free returns" each `text-xl font-semibold leading-tight`; then "Get the weekly Galeward letter." (`mt-8 text-base font-semibold`); then "Early access, new drops, member offers and store events, straight to your inbox." (`mt-2 max-w-md text-sm text-muted`); then a button "Sign up" (`mt-5 inline-flex h-10 items-center justify-center rounded-full bg-button px-8 text-base font-bold text-white transition-colors duration-200 hover:bg-white hover:text-foreground`).
  - Link lists (heading `text-sm font-semibold`, items `mt-4 flex flex-col gap-3 text-sm`): Service: Contact, Shipping, Returns, Warranty, Store locator, Size guide, Gift cards; Company: About, Careers, Press, Sustainability; Social: Instagram, Facebook, Pinterest, TikTok, YouTube; Shipping to: one link "Rest of the World" with `Globe size={14}` before it (`inline-flex items-center gap-1.5 underline underline-offset-2`).
  - Bottom bar: "© 2026 Galeward ApS. All rights reserved." followed by the links Terms & Conditions, Privacy Policy, Cookie Policy, Accessibility, Sitemap, Support (each `text-xs text-muted`).
  - Wordmark: "GALEWARD" in a `mt-6 text-[16vw] lg:text-[17vw] font-bold leading-[0.8] tracking-[-0.04em] text-foreground whitespace-nowrap overflow-hidden` block, so the letters span the full content width.

18. Language (EN / 中文):
- The page defaults to English. The `.lang-group` pill in the nav (section 5) holds `<button data-lang="en">EN</button>` and `<button data-lang="zh">中文</button>`; the active one has `aria-pressed="true"` (`#26292a` background, white text).
- Store the choice in `localStorage.lang` (wrap reads and writes in try/catch) and set `<html lang>` to `en` or `zh-CN`.
- Implement `LangContext` with `{ lang, setLang }` and a `useT()` hook returning `t = (s) => lang === "zh" ? ZH[s] ?? s : s`; pass every visible string (including `alt`, `aria-label` and the document title) through `t()`. Keep the brand name "Galeward" / "GALEWARD" and the person name "Elin Mørk" untranslated.
- Chinese headlines use Noto Sans SC 700 with line-height 1.15 (see `html[lang="zh-CN"] .scene-title` in section 1); re-run the fit-title rule from section 2 after every switch.
- The dictionary must be exactly this:
```json
{
  "Galeward · Giant-Type Pinned Outerwear Store": "Galeward · 巨型字钉屏外套商店",
  "New In": "新品",
  "Women": "女装",
  "Men": "男装",
  "Bags": "包袋",
  "Footwear": "鞋履",
  "Accessories": "配饰",
  "Home": "家居",
  "Journal": "日志",
  "Menu": "菜单",
  "Search": "搜索",
  "Cart (0)": "购物袋（0）",
  "Language": "语言",
  "Figure looking over a city at dusk": "黄昏时俯瞰城市的身影",
  "Storm Season": "风暴季",
  "A collection built for whatever the weather brings.": "为天气而生的系列。",
  "Shop Women's Shell Jackets": "选购女款硬壳夹克",
  "Shop Men's Shell Jackets": "选购男款硬壳夹克",
  "Previous products": "上一组",
  "Next products": "下一组",
  "Fjord Puffer Jacket": "Fjord 羽绒夹克",
  "Fjord Puffer W Jacket": "Fjord 女款羽绒夹克",
  "Dune Bomber Puffer": "Dune 飞行员羽绒服",
  "Dune Long Puffer": "Dune 长款羽绒服",
  "Vale Rain Parka": "Vale 防雨派克",
  "Vale Rain Parka W": "Vale 女款防雨派克",
  "Woman behind a rain-streaked window": "雨痕玻璃后的女子",
  "Man facing the sea": "面向大海的男子",
  "Shop Women": "女装专区",
  "Shop Men": "男装专区",
  "Wooden pier in rain and fog": "雨雾中的木栈桥",
  "Raincoats": "雨衣",
  "Where the story began.": "一切从这里开始。",
  "Shop Women's Raincoats": "选购女款雨衣",
  "Shop Men's Raincoats": "选购男款雨衣",
  "Mist in a mountain gorge": "山谷里的雾气",
  "Daypacks": "日用背包",
  "Carry the city, rain or shine.": "晴雨无阻，装下整座城。",
  "Shop All Daypacks": "选购全部背包",
  "Concrete curves against the sky": "天空下的混凝土弧线",
  "Long-exposure night sky": "长曝光的夜空",
  "Shop Weekend Bags": "选购周末旅行包",
  "Shop Cabin Luggage": "选购登机箱",
  "Harbour Sessions": "港口现场",
  "Featuring Elin Mørk & The Quiet Tide.": "主演 Elin Mørk 与 The Quiet Tide 乐队。",
  "Watch the campaign": "观看大片",
  "Shop the look": "选购同款",
  "Wet cobblestone street between brick buildings": "砖楼之间湿漉漉的石板街",
  "Rain Boots": "雨靴",
  "The boot after the rain.": "雨后登场的靴子。",
  "Shop Women's Boots": "选购女款靴子",
  "Shop Men's Boots": "选购男款靴子",
  "Portrait of a woman in soft light": "柔光里的女子肖像",
  "Layering": "叠穿",
  "For the days in between.": "给寻常的每一天。",
  "Shop Women's Everyday": "选购女款日常系列",
  "Shop Men's Everyday": "选购男款日常系列",
  "Small house under an overcast sky": "阴天下的小屋",
  "AT HOME": "居家",
  "The kitchen, the Galeward way.": "Galeward 式的厨房日常。",
  "Explore the campaign": "探索企划",
  "Shop the collection": "选购系列",
  "Narrow alley opening onto the sea": "通向大海的窄巷",
  "Our Stores": "门店",
  "Step into the urban outdoors.": "走进城市里的户外。",
  "Find a store near you": "查找附近门店",
  "All orders ship within 24 hours.": "所有订单 24 小时内发货。",
  "2-year product warranty": "两年产品质保",
  "30-day free returns": "30 天免费退货",
  "Get the weekly Galeward letter.": "订阅 Galeward 每周来信。",
  "Early access, new drops, member offers and store events, straight to your inbox.": "抢先购买、新品上架、会员优惠与门店活动，直接送到你的收件箱。",
  "Sign up": "订阅",
  "Service": "服务",
  "Contact": "联系我们",
  "Shipping": "配送",
  "Returns": "退货",
  "Warranty": "质保",
  "Store locator": "门店查询",
  "Size guide": "尺码指南",
  "Gift cards": "礼品卡",
  "Company": "公司",
  "About": "关于",
  "Careers": "招聘",
  "Press": "媒体",
  "Sustainability": "可持续",
  "Social": "社交媒体",
  "Shipping to": "配送至",
  "Rest of the World": "其他国家与地区",
  "© 2026 Galeward ApS. All rights reserved.": "© 2026 Galeward ApS 版权所有。",
  "Terms & Conditions": "条款与条件",
  "Privacy Policy": "隐私政策",
  "Cookie Policy": "Cookie 政策",
  "Accessibility": "无障碍",
  "Sitemap": "网站地图",
  "Support": "帮助"
}
```

19. Responsive Notes:
- Below `lg`: the links pill is replaced by the "Menu" pill, which opens the links as a panel (section 5); Search and Cart pills show only their icons; the language pill stays visible.
- Scene tracks are `177.78vw` tall; headlines use the mobile `vw` sizes listed per scene (60px at 390); sub lines are `text-2xl`; buttons stack vertically and stretch full width.
- Product rail shows two of the six cards per viewport and scrolls horizontally; the two-up panels stack at `75vh` each; the bags grid becomes one column; the footer columns stack and the wordmark stays `23vw`.
- Respect `prefers-reduced-motion`: images render fully opaque with no fade.

20. Design Constraints (do not deviate):
- Use exactly these colours and no others: `#ffffff`, `#efefef`, `#10100f`, `#555554`, `#26292a`, `rgba(227,227,227,0.52)`, `rgba(255,255,255,0.8)` (arrow buttons), plus the swatch dots listed in section 7. Do not introduce an accent colour.
- Do not put gradients, scrims, tints or shadows over any photo or video; the 17vw headline sits directly on the image.
- Do not add box-shadows, borders or background cards anywhere except the selected-swatch ring in section 7; product cards are image + text only, with 0 border-radius.
- The only rounded elements are the pills and buttons (`rounded-full`); images, panels and the footer have square corners.
- Use only font weights 400, 600 and 700; no italics, no letter-spacing changes except the wordmark's `-0.04em`.
- The only animations are the 1s opacity fade on images, the 0.2s button colour inversion and the nav-link underline; no entrance slides, no parallax, no marquee.
- Do not add sections, badges, icons, overlays, cookie bars, region modals or copy that are not listed above.
